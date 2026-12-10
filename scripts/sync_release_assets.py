#!/usr/bin/env python3
"""
Synchronizes GitHub Release (v1.0.0-assets) download attachments with active
SteadyLink CDN resources in js/data.js and steadylink_manifest.json.

Re-uploads an asset whenever it is missing, its byte size differs from the
manifest, or the manifest/resource timestamp is newer than the GitHub Release asset.
"""

import calendar
import json
import os
import re
import subprocess
import sys
import tempfile
import time

REPO = os.getenv("GITHUB_REPOSITORY", "HarshKumarSaw/mbbs-library")
RELEASE_TAG = "v1.0.0-assets"


def sanitize_github_asset_name(name):
    """Match GitHub Releases asset name sanitization."""
    clean = name.replace(" ", "_")
    clean = re.sub(r"[^a-zA-Z0-9_\-\.]", ".", clean)
    clean = re.sub(r"\.{2,}", ".", clean)
    return clean


def parse_iso_utc(ts_str):
    """Parse GitHub ISO-8601 UTC timestamp into epoch seconds."""
    if not ts_str:
        return 0
    try:
        return int(calendar.timegm(time.strptime(ts_str.strip(), "%Y-%m-%dT%H:%M:%SZ")))
    except Exception:
        return 0


def parse_manifest_ts(meta):
    """Extract latest upload epoch timestamp from a manifest entry."""
    if not isinstance(meta, dict):
        return 0
    ts = meta.get("uploaded_ts")
    if isinstance(ts, (int, float)) and ts > 0:
        return int(ts)
    ua = meta.get("uploaded_at")
    if isinstance(ua, str) and ua.strip():
        try:
            return int(calendar.timegm(time.strptime(ua.strip(), "%Y-%m-%d %H:%M:%S UTC")))
        except Exception:
            pass
    return 0


def load_active_cdn_resources(data_js_path, manifest):
    """Extract active SteadyLink-hosted resources that download via GitHub Releases."""
    url_to_meta = {
        v["url"]: (k, v)
        for k, v in manifest.items()
        if isinstance(v, dict) and v.get("url")
    }

    with open(data_js_path, "r", encoding="utf-8") as f:
        text = f.read()

    items = []
    for m in re.finditer(r"(\{\s*id:\s*\"([^\"]+)\"[^{}]*?\n\s*\})", text):
        block = m.group(1)
        furl_m = re.search(r'fileUrl:\s*"([^"]+)"', block)
        durl_m = re.search(r'downloadUrl:\s*"([^"]+)"', block)
        if not furl_m or not durl_m:
            continue

        file_url = furl_m.group(1)
        dl_url = durl_m.group(1)
        if "cdn.steadylink.io/" not in file_url:
            continue
        if "releases/download/v1.0.0-assets/" not in dl_url:
            continue

        raw_asset = dl_url.split("releases/download/v1.0.0-assets/", 1)[1].split("?", 1)[0]
        asset_name = sanitize_github_asset_name(raw_asset)
        _, meta = url_to_meta.get(file_url, (None, {}))
        expected_size = int(meta.get("size") or 0)
        if expected_size > 25 * 1024 * 1024:
            continue

        up_m = re.search(r"updatedAt:\s*(\d+)", block)
        data_ts = int(up_m.group(1)) if up_m else 0
        manifest_ts = max(parse_manifest_ts(meta), data_ts)

        items.append({
            "asset_name": asset_name,
            "file_url": file_url,
            "expected_size": expected_size,
            "manifest_ts": manifest_ts,
        })
    return items


def main():
    repo_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    data_js_path = os.path.join(repo_dir, "js", "data.js")
    manifest_path = os.path.join(repo_dir, "steadylink_manifest.json")

    with open(manifest_path, "r", encoding="utf-8") as f:
        manifest = json.load(f)

    resources = load_active_cdn_resources(data_js_path, manifest)

    release_info = json.loads(
        subprocess.check_output(
            ["gh", "release", "view", RELEASE_TAG, "--repo", REPO, "--json", "assets"]
        ).decode("utf-8")
    )
    existing_assets = {
        a["name"].lower(): a for a in release_info.get("assets", [])
    }

    print(
        f"Checking {len(resources)} active SteadyLink resource(s) against "
        f"{len(existing_assets)} existing release asset(s)..."
    )

    failures = 0
    updated = 0

    with tempfile.TemporaryDirectory() as tmpdir:
        for item in resources:
            asset_name = item["asset_name"]
            expected_size = item["expected_size"]
            manifest_ts = item["manifest_ts"]
            existing = existing_assets.get(asset_name.lower())

            reason = None
            if not existing:
                reason = "missing from release"
            elif expected_size > 0 and existing.get("size") != expected_size:
                reason = f"size mismatch (release={existing.get('size')} vs manifest={expected_size})"
            else:
                gh_ts = parse_iso_utc(existing.get("updatedAt"))
                if manifest_ts > 0 and gh_ts > 0 and manifest_ts > gh_ts + 5:
                    reason = f"newer version (manifest_ts={manifest_ts} > release_ts={gh_ts})"

            if not reason:
                continue

            print(f"🔄 Syncing {asset_name}: {reason}")
            tmp_path = os.path.join(tmpdir, asset_name)

            # Retry download briefly if CDN edge cache is still serving an older byte size
            downloaded_ok = False
            for attempt in range(1, 4):
                subprocess.run(
                    [
                        "curl", "-f", "-s", "-L", "--retry", "3",
                        "-H", "Cache-Control: no-cache",
                        "-A", "Mozilla/5.0",
                        "-o", tmp_path,
                        item["file_url"],
                    ],
                    check=True,
                )
                dl_size = os.path.getsize(tmp_path)
                if expected_size > 0 and dl_size != expected_size:
                    print(
                        f"   ⚠️ Attempt {attempt}: downloaded {dl_size} bytes, "
                        f"expected {expected_size} bytes from CDN."
                    )
                    if attempt < 3:
                        time.sleep(15)
                        continue
                else:
                    downloaded_ok = True
                    break

            if not downloaded_ok:
                print(f"❌ Skipping upload for {asset_name}: CDN size did not match manifest ({expected_size}).")
                failures += 1
                continue

            # Delete asset with mismatched casing before uploading if needed
            if existing and existing.get("name") != asset_name:
                subprocess.run(
                    ["gh", "release", "delete-asset", RELEASE_TAG, existing["name"], "--repo", REPO, "--yes"],
                    check=False,
                )

            print(f"⬆️ Uploading {asset_name} ({os.path.getsize(tmp_path)} bytes) to {RELEASE_TAG}...")
            uploaded_ok = False
            for up_attempt in range(1, 4):
                try:
                    subprocess.run(
                        ["gh", "release", "upload", RELEASE_TAG, tmp_path, "--clobber", "--repo", REPO],
                        check=True,
                    )
                    print(f"✅ Updated {asset_name}")
                    updated += 1
                    uploaded_ok = True
                    break
                except subprocess.CalledProcessError as err:
                    print(f"⚠️ Attempt {up_attempt} failed uploading {asset_name}: {err}")
                    if up_attempt < 3:
                        time.sleep(3)
            if not uploaded_ok:
                failures += 1

    print(f"Summary: updated={updated}, failures={failures}")
    return 1 if failures > 0 else 0


if __name__ == "__main__":
    sys.exit(main())
