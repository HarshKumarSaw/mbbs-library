#!/data/data/com.termux/files/usr/bin/bash
# ==============================================================================
# MBBS Resource Library - Bulletproof Two-Way Auto-Sync & Optimization Engine
# 
# 1. CONCURRENCY: Uses kernel flock to ensure exactly ONE sync process runs.
# 2. STEP FEEDBACK: Clear 5-step numbered progress with live terminal indicators.
# 3. PDF OPTIMIZATION: Adaptive Ghostscript + qpdf compression for PDFs > 24 MB
#    (preserving original quality <= 24 MB, targeting best quality < 25 MB,
#    and applying 150 DPI /ebook fallback for very large PDFs).
# 4. TWO-WAY SYNC: Phone ⇄ Website synchronization with automatic categorization.
# 5. INTEGRITY: Audits unpushed commits and never gives false "fully synced"
#    status when changes are pending upload.
# 6. TRANSPARENT PUSH: Real-time Git push progress with clear error diagnostics.
# ==============================================================================

set -euo pipefail

# ANSI color codes
BOLD="\033[1m"
GREEN="\033[0;32m"
BLUE="\033[0;34m"
CYAN="\033[0;36m"
YELLOW="\033[1;33m"
RED="\033[0;31m"
PURPLE="\033[0;35m"
DIM="\033[2m"
RESET="\033[0m"

ON_STARTUP=0
FORCE_SYNC=0
FORCE_OPTIMIZE=0
for arg in "$@"; do
    case "$arg" in
        --on-startup|-q) ON_STARTUP=1 ;;
        --force|-f) FORCE_SYNC=1 ;;
        --recompress|--force-optimize|-r) FORCE_OPTIMIZE=1; FORCE_SYNC=1 ;;
    esac
done

PHONE_DIR="/storage/emulated/0/mbbs-library"
REPO_DIR="/data/data/com.termux/files/home/mbbs-resource-library"
DATA_FILE="$REPO_DIR/js/data.js"
MANIFEST_FILE="$REPO_DIR/.mbbs_sync_manifest"
LOG_FILE="$REPO_DIR/PROJECT_LOG.md"
ONESIGNAL_APP_ID="54db441e-edff-4024-8e24-87bacea1d5fe"
ONESIGNAL_API_KEY="${ONESIGNAL_API_KEY:-}"
if [ -z "$ONESIGNAL_API_KEY" ]; then
    if [ -f "$REPO_DIR/.onesignal_key" ]; then
        ONESIGNAL_API_KEY="$(cat "$REPO_DIR/.onesignal_key" | tr -d ' \t\r\n')"
    elif [ -f "$HOME/.onesignal_key" ]; then
        ONESIGNAL_API_KEY="$(cat "$HOME/.onesignal_key" | tr -d ' \t\r\n')"
    fi
fi
TMP_DIR="${TMPDIR:-/data/data/com.termux/files/usr/tmp}"
mkdir -p "$TMP_DIR"
LOCK_FILE="$TMP_DIR/mbbs_sync.lock"

# Concurrency Control: Exactly one sync process allowed at a time
exec 200>"$LOCK_FILE"
if ! flock -n 200; then
    other_pid=$(cat "$LOCK_FILE" 2>/dev/null || echo "unknown")
    if [ "$ON_STARTUP" -eq 1 ]; then
        echo -e "${YELLOW}ℹ️  [MBBS Sync] Auto-sync already active in background (PID $other_pid).${RESET}"
        exit 0
    else
        echo -e "${YELLOW}⚠️  [MBBS Sync] Another sync process (PID $other_pid) is currently running.${RESET}"
        echo -e "   Run 'ps -ef | grep mbbs' to inspect or wait for it to complete."
        exit 0
    fi
fi
echo "$$" > "$LOCK_FILE"

cleanup() {
    rm -f "$LOCK_FILE" "$TMP_DIR"/mbbs_*_$$* "$TMP_DIR"/gs_*_$$* "$TMP_DIR"/lin_*_$$* 2>/dev/null || true
}
trap cleanup EXIT INT TERM

# Startup vs Interactive Banner
if [ "$ON_STARTUP" -eq 0 ]; then
    echo -e "${BLUE}${BOLD}╔════════════════════════════════════════════════════════════════╗${RESET}"
    echo -e "${BLUE}${BOLD}║               🩺 MBBS RESOURCE LIBRARY SYNC ENGINE              ║${RESET}"
    echo -e "${BLUE}${BOLD}╚════════════════════════════════════════════════════════════════╝${RESET}"
fi

# Verify repository exists
if [ ! -d "$REPO_DIR" ]; then
    echo -e "${RED}⚠️  [MBBS Library] Repository not found at $REPO_DIR${RESET}"
    exit 1
fi

setup_git_merge_driver() {
    cd "$REPO_DIR"
    git config merge.timetable_resolver.name "Automated Timetable JSON Merge Resolver" 2>/dev/null || true
    git config merge.timetable_resolver.driver "python3 scripts/merge_timetable.py %O %A %B" 2>/dev/null || true
}

sync_remote_repository() {
    [ -d "$REPO_DIR/.git" ] || return 0
    cd "$REPO_DIR"
    setup_git_merge_driver

    # Only attempt if internet is reachable
    if ! curl -s --connect-timeout 4 -I https://github.com >/dev/null 2>&1; then
        return 0
    fi

    # Fetch origin
    if ! git fetch origin main >/dev/null 2>&1; then
        return 0
    fi

    local behind
    behind=$(git rev-list --count HEAD..origin/main 2>/dev/null || echo 0)
    if [ "$behind" -eq 0 ]; then
        return 0
    fi

    [ "$ON_STARTUP" -eq 0 ] && echo -e "🔄 ${CYAN}[Git] Synchronizing $behind remote update(s) from GitHub...${RESET}"

    local has_unstaged=0
    if [ -n "$(git status --porcelain 2>/dev/null)" ]; then
        has_unstaged=1
        git stash push -q -m "mbbs-sync-auto-stash" 2>/dev/null || true
    fi

    if ! git rebase origin/main >/dev/null 2>&1; then
        if [ -f "$REPO_DIR/scripts/merge_timetable.py" ]; then
            python3 "$REPO_DIR/scripts/merge_timetable.py" >/dev/null 2>&1 || true
            git add assets/data/timetable_college.json 2>/dev/null || true
        fi
        GIT_EDITOR=: git rebase --continue >/dev/null 2>&1 || git rebase --abort >/dev/null 2>&1 || true
    fi

    if [ "$has_unstaged" -eq 1 ]; then
        git stash pop -q 2>/dev/null || true
    fi
}

sync_remote_repository

# Fallback for phone directory if /storage/emulated/0 is mapped via Termux storage
if [ ! -d "$PHONE_DIR" ]; then
    if [ -d "$HOME/storage/shared/mbbs-library" ]; then
        PHONE_DIR="$HOME/storage/shared/mbbs-library"
    else
        mkdir -p "$PHONE_DIR" 2>/dev/null || true
    fi
fi

if [ ! -d "$PHONE_DIR" ]; then
    if [ "$ON_STARTUP" -eq 0 ]; then
        echo -e "${YELLOW}⚠️  [MBBS Library] Phone storage not accessible. Run 'termux-setup-storage'.${RESET}"
    fi
    exit 0
fi

mkdir -p "$PHONE_DIR" 2>/dev/null || true

# Helper string functions
send_onesignal_notification() {
    local title="$1"
    local message="$2"
    local url="https://harshkumarsaw.github.io/mbbs-library/"

    if [ -z "$ONESIGNAL_API_KEY" ] || [ -z "$ONESIGNAL_APP_ID" ]; then
        return 0
    fi

    echo -e "🔔 ${CYAN}Dispatching OneSignal Web Push to subscribers...${RESET}"
    python3 -c "
import urllib.request, json, sys

api_key = sys.argv[1]
app_id = sys.argv[2]
title = sys.argv[3]
msg = sys.argv[4]
target_url = sys.argv[5]
logo_url = 'https://harshkumarsaw.github.io/mbbs-library/assets/icons/logo-256x256.png'

active_ids = []
try:
    req_players = urllib.request.Request(
        f'https://api.onesignal.com/players?app_id={app_id}&limit=300',
        headers={'Authorization': f'Basic {api_key}'}
    )
    with urllib.request.urlopen(req_players, timeout=6) as resp:
        players = json.loads(resp.read().decode()).get('players', [])
    active_ids = [p['id'] for p in players if not p.get('invalid_identifier')]
except Exception:
    pass

payload = {
    'app_id': app_id,
    'priority': 10,
    'headings': {'en': title},
    'contents': {'en': msg},
    'url': target_url,
    'chrome_web_icon': logo_url,
    'firefox_icon': logo_url
}

if active_ids:
    payload['include_player_ids'] = active_ids
else:
    payload['included_segments'] = ['Total Subscriptions', 'Active Subscriptions']

try:
    req = urllib.request.Request(
        'https://api.onesignal.com/notifications',
        headers={
            'Authorization': f'Basic {api_key}',
            'Content-Type': 'application/json; charset=utf-8'
        },
        data=json.dumps(payload).encode('utf-8')
    )
    with urllib.request.urlopen(req, timeout=8) as resp:
        res = json.loads(resp.read().decode())
        print(f'   ✅ Push notification delivered to {len(active_ids)} device(s)!')
except Exception as e:
    print(f'   ⚠️ Push notice: {e}')
" "$ONESIGNAL_API_KEY" "$ONESIGNAL_APP_ID" "$title" "$message" "$url"
}

dispatch_smart_push_notification() {
    if [ -z "$ONESIGNAL_API_KEY" ] || [ -z "$ONESIGNAL_APP_ID" ]; then
        return 0
    fi

    echo -e "🔔 ${CYAN}Dispatching OneSignal Web Push to subscribers...${RESET}"
    python3 -c "
import subprocess, re, urllib.request, json, sys

api_key = sys.argv[1]
app_id = sys.argv[2]
repo_dir = sys.argv[3]
target_url = 'https://harshkumarsaw.github.io/mbbs-library/'
logo_url = 'https://harshkumarsaw.github.io/mbbs-library/assets/icons/logo-256x256.png'

titles = []
subjects = []

# 1. Inspect newly added resources in Git commit diff
try:
    diff_out = subprocess.check_output(['git', 'diff', 'HEAD~1', 'js/data.js'], cwd=repo_dir).decode('utf-8', errors='ignore')
    for line in diff_out.splitlines():
        if line.startswith('+') and not line.startswith('+++'):
            m_t = re.search(r'title:\s*\"([^\"]+)\"', line)
            if m_t:
                t_val = m_t.group(1).strip()
                if t_val and t_val not in titles:
                    titles.append(t_val)
            m_s = re.search(r'subject:\s*\"([^\"]+)\"', line)
            if m_s:
                s_val = m_s.group(1).strip().title()
                if s_val and s_val not in subjects:
                    subjects.append(s_val)
except Exception:
    pass

# 2. Fallback to latest auto-synced resources from js/data.js
if not titles:
    try:
        with open(f'{repo_dir}/js/data.js', 'r', encoding='utf-8') as f:
            content = f.read()
        if '__AUTO_RESOURCES_START__' in content:
            auto_part = content.split('__AUTO_RESOURCES_START__')[1].split('__AUTO_RESOURCES_END__')[0]
            found = re.findall(r'title:\s*\"([^\"]+)\"', auto_part)
            subj_found = re.findall(r'subject:\s*\"([^\"]+)\"', auto_part)
            if found:
                titles = found[:2]
            if subj_found:
                subjects = [s.strip().title() for s in subj_found[:2]]
    except Exception:
        pass

# 3. Clean up and format subject and message
clean_subjects = [s for s in subjects if s.lower() not in ('other', 'general')]
if len(clean_subjects) == 1:
    heading = f\"Harsh's Library: {clean_subjects[0]} 🩺\"
else:
    heading = \"Harsh's Library 🩺\"

if len(titles) == 1:
    msg = f'New: \"{titles[0]}\"! Tap to view & download.'
elif len(titles) == 2:
    msg = f'New: \"{titles[0]}\" & \"{titles[1]}\"! Tap to view & download.'
elif len(titles) == 3:
    msg = f'New: \"{titles[0]}\", \"{titles[1]}\" & \"{titles[2]}\"! Tap to view.'
elif len(titles) > 3:
    msg = f'New: \"{titles[0]}\", \"{titles[1]}\" (+{len(titles) - 2} more)! Tap to view.'
else:
    msg = 'New study resources uploaded! Tap to view & download.'

# 4. Resolve active subscriber player IDs
active_ids = []
try:
    req_players = urllib.request.Request(
        f'https://api.onesignal.com/players?app_id={app_id}&limit=300',
        headers={'Authorization': f'Basic {api_key}'}
    )
    with urllib.request.urlopen(req_players, timeout=6) as resp:
        players = json.loads(resp.read().decode()).get('players', [])
    active_ids = [p['id'] for p in players if not p.get('invalid_identifier')]
except Exception:
    pass

payload = {
    'app_id': app_id,
    'priority': 10,
    'headings': {'en': heading},
    'contents': {'en': msg},
    'url': target_url,
    'chrome_web_icon': logo_url,
    'firefox_icon': logo_url
}

if active_ids:
    payload['include_player_ids'] = active_ids
else:
    payload['included_segments'] = ['Total Subscriptions', 'Active Subscriptions']

try:
    req = urllib.request.Request(
        'https://api.onesignal.com/notifications',
        headers={
            'Authorization': f'Basic {api_key}',
            'Content-Type': 'application/json; charset=utf-8'
        },
        data=json.dumps(payload).encode('utf-8')
    )
    with urllib.request.urlopen(req, timeout=8) as resp:
        res = json.loads(resp.read().decode())
        print(f'   ✅ Push notification delivered to {len(active_ids)} device(s)!')
        print(f'   📢 [{heading}] {msg}')
except Exception as e:
    print(f'   ⚠️ Push notice: {e}')
" "$ONESIGNAL_API_KEY" "$ONESIGNAL_APP_ID" "$REPO_DIR"
}

to_safe_id() {
    echo "$1" | tr '[:upper:]' '[:lower:]' | tr -cs 'a-z0-9' '_' | sed 's/__*/_/g; s/^_//; s/_$//'
}

get_canonical_name() {
    local full_name="$1"
    local ext="${full_name##*.}"
    local name_no_ext="${full_name%.*}"

    local cleaned="$name_no_ext"
    shopt -s extglob
    while :; do
        local prev="$cleaned"
        cleaned="${cleaned%%+([[:space:]])\([0-9]+\)}"
        cleaned="${cleaned%%_[0-9]+}"
        cleaned="${cleaned%%+([[:space:]])-[[:space:]][Cc]opy}"
        [ "$cleaned" = "$prev" ] && break
    done

    echo "${cleaned}.${ext}"
}

format_display() {
    local lower=$(echo "$1" | tr '[:upper:]' '[:lower:]' | tr -d ' ')
    if [ "$lower" = "sdl" ] || [ "$lower" = "sdls" ]; then
        echo "SDL"
        return
    fi
    if [ "$lower" = "aetcom" ]; then
        echo "AETCOM"
        return
    fi
    if [ "$lower" = "ece" ]; then
        echo "ECE"
        return
    fi
    echo "$1" | sed -E 's/[_\-]+/ /g; s/\.[^.]+$//; s/\s+/ /g; s/^\s+|\s+$//' | awk '{
        for (i=1; i<=NF; i++) {
            $i = toupper(substr($i,1,1)) tolower(substr($i,2))
        }
        print
    }'
}

format_file_size() {
    local bytes="$1"
    if [ "$bytes" -ge 1048576 ]; then
        awk "BEGIN {printf \"%.1f MB\", $bytes/1048576}"
    elif [ "$bytes" -ge 1024 ]; then
        awk "BEGIN {printf \"%.0f KB\", $bytes/1024}"
    else
        echo "${bytes} B"
    fi
}

format_safe_filename() {
    local base="$1"
    local ext="${base##*.}"
    local name_no_ext="${base%.*}"
    local safe
    safe=$(echo "$name_no_ext" | tr '[:upper:]' '[:lower:]' | tr -cs 'a-z0-9._-' '_' | sed 's/__*/_/g; s/^_//; s/_$//')
    echo "${safe}.${ext,,}"
}

get_phone_subject_name() {
    local subj="$1"
    local lower
    lower=$(echo "$subj" | tr '[:upper:]' '[:lower:]')
    if [[ "$lower" =~ anat ]]; then
        echo "Anatomy"
    elif [[ "$lower" =~ physio ]]; then
        echo "Physiology"
    elif [[ "$lower" =~ biochem ]]; then
        echo "Biochemistry"
    elif [[ "$lower" =~ community ]]; then
        echo "Community Medicine"
    elif [[ "$lower" =~ aetcom ]]; then
        echo "AETCOM"
    elif [[ "$lower" =~ ece ]]; then
        echo "ECE (Early Clinical Exposure)"
    elif [[ "$lower" =~ foundation ]]; then
        echo "Foundation Course"
    else
        format_display "$subj"
    fi
}

get_repo_subject_id() {
    local top="$1"
    local top_l
    top_l=$(echo "$top" | tr '[:upper:]' '[:lower:]')
    if [[ "$top_l" =~ anatomy|anat ]]; then
        echo "anatomy"
    elif [[ "$top_l" =~ physiology|physio ]]; then
        echo "physiology"
    elif [[ "$top_l" =~ biochemistry|biochem ]]; then
        echo "biochemistry"
    elif [[ "$top_l" =~ community ]]; then
        echo "community_medicine"
    elif [[ "$top_l" =~ aetcom ]]; then
        echo "aetcom"
    elif [[ "$top_l" =~ ece ]]; then
        echo "ece"
    elif [[ "$top_l" =~ foundation ]]; then
        echo "foundation"
    else
        to_safe_id "$top"
    fi
}

phone_to_repo_url() {
    local rel_path="$1"
    IFS='/' read -r -a parts <<< "$rel_path"
    local num=${#parts[@]}
    if [ "$num" -eq 0 ]; then
        echo "assets/docs/other/unknown.pdf"
        return
    fi
    local subj
    subj=$(get_repo_subject_id "${parts[0]}")
    local fname
    fname=$(format_safe_filename "${parts[$((num - 1))]}")

    if [ "$num" -gt 2 ]; then
        local sub_parts=()
        for ((i=1; i<num-1; i++)); do
            sub_parts+=("$(to_safe_id "${parts[i]}")")
        done
        local sub_path
        sub_path=$(IFS='/'; echo "${sub_parts[*]}")
        echo "assets/docs/$subj/$sub_path/$fname"
    elif [ "$num" -eq 2 ]; then
        echo "assets/docs/$subj/$fname"
    else
        echo "assets/docs/other/$fname"
    fi
}

repo_to_phone_path() {
    local repo_url="$1"
    local doc_path="${repo_url#assets/docs/}"
    IFS='/' read -r -a parts <<< "$doc_path"
    local num=${#parts[@]}
    if [ "$num" -eq 0 ]; then
        echo "Other/unknown.pdf"
        return
    fi
    local phone_subj
    phone_subj=$(get_phone_subject_name "${parts[0]}")
    local raw_base="${parts[$((num - 1))]}"
    local phone_fname
    phone_fname="$(format_display "$raw_base")"
    [[ "$phone_fname" != *.pdf ]] && phone_fname="${phone_fname}.pdf"

    if [ "$num" -gt 2 ]; then
        local sub_parts=()
        for ((i=1; i<num-1; i++)); do
            sub_parts+=("$(format_display "${parts[i]}")")
        done
        local sub_path
        sub_path=$(IFS='/'; echo "${sub_parts[*]}")
        echo "$phone_subj/$sub_path/$phone_fname"
    elif [ "$num" -eq 2 ]; then
        echo "$phone_subj/$phone_fname"
    else
        echo "Other/$phone_fname"
    fi
}

detect_category_from_name() {
    local lower="$1"
    if [[ "$lower" =~ sdl ]]; then
        echo "sdl"
    elif [[ "$lower" =~ note|lecture|slide|theory|summary|class|concept|review|handout ]]; then
        echo "notes"
    elif [[ "$lower" =~ homework ]]; then
        echo "homework"
    elif [[ "$lower" =~ project ]]; then
        echo "project"
    elif [[ "$lower" =~ assign|case|problem|worksheet|task|vignette ]]; then
        echo "assignments"
    elif [[ "$lower" =~ histo ]]; then
        echo "histology"
    elif [[ "$lower" =~ pract|lab|manual|spotter|dissect|diagram|sketch|specimen|chart ]]; then
        echo "practicals"
    else
        echo "other"
    fi
}

find_matching_subfolder() {
    local parent_dir="$1"
    local word="$2"
    [ -d "$parent_dir" ] || return 1
    local word_l
    word_l=$(echo "$word" | tr '[:upper:]' '[:lower:]')
    local stem="${word_l%s}"

    for d in "$parent_dir"/*/; do
        [ -d "$d" ] || continue
        [ -n "$(find "$d" -type f ! -name ".*" -print -quit 2>/dev/null)" ] || continue
        local trimmed_d="${d%/}"
        local dname="${trimmed_d##*/}"
        local dname_l="${dname,,}"
        if [ "$dname_l" = "$word_l" ]; then
            echo "$dname"
            return 0
        fi
    done

    for d in "$parent_dir"/*/; do
        [ -d "$d" ] || continue
        [ -n "$(find "$d" -type f ! -name ".*" -print -quit 2>/dev/null)" ] || continue
        local trimmed_d="${d%/}"
        local dname="${trimmed_d##*/}"
        local dname_l="${dname,,}"
        local d_stem="${dname_l%s}"
        if [ -n "$stem" ] && [ "$d_stem" = "$stem" ]; then
            echo "$dname"
            return 0
        fi
    done

    return 1
}

get_target_phone_rel_path() {
    local fname="$1"
    local canonical
    canonical=$(get_canonical_name "$fname")
    local name_no_ext="${canonical%.*}"
    local ext="${canonical##*.}"

    local clean_name="${name_no_ext//[_-]/ }"
    local first_word="" second_word=""
    read -r first_word second_word _ <<< "$clean_name"

    local subj_dir=""
    local sub_dir=""

    if [ -n "$first_word" ]; then
        local first_l="${first_word,,}"
        if [[ "$first_l" =~ ^anat ]]; then
            subj_dir="Anatomy"
        elif [[ "$first_l" =~ ^physio ]]; then
            subj_dir="Physiology"
        elif [[ "$first_l" =~ ^biochem ]]; then
            subj_dir="Biochemistry"
        elif [[ "$first_l" =~ ^community|psm ]]; then
            subj_dir="Community Medicine"
        elif [[ "$first_l" =~ ^aetcom ]]; then
            subj_dir="AETCOM"
        elif [[ "$first_l" =~ ^ece ]]; then
            subj_dir="ECE (Early Clinical Exposure)"
        elif [[ "$first_l" =~ ^foundation ]]; then
            subj_dir="Foundation Course"
        fi
    fi

    if [ -n "$subj_dir" ] && [ -n "$second_word" ]; then
        sub_dir=$(find_matching_subfolder "$PHONE_DIR/$subj_dir" "$second_word" || echo "")
        if [ -z "$sub_dir" ]; then
            sub_dir=$(format_display "$second_word")
        fi
        echo "$subj_dir/$sub_dir/$canonical"
        return
    fi

    if [ -n "$subj_dir" ] && [ -z "$second_word" ]; then
        echo "$subj_dir/$canonical"
        return
    fi

    local lower_name="${canonical,,}"
    if [[ "$lower_name" =~ histo ]]; then
        echo "Anatomy/Histology/$canonical"
    elif [[ "$lower_name" =~ embryo ]]; then
        echo "Anatomy/Embryology/$canonical"
    elif [[ "$lower_name" =~ neuroanat ]]; then
        echo "Anatomy/Neuroanatomy/$canonical"
    elif [[ "$lower_name" =~ gross ]]; then
        echo "Anatomy/Gross Anatomy/$canonical"
    elif [[ "$lower_name" =~ aetcom ]]; then
        echo "AETCOM/$canonical"
    elif [[ "$lower_name" =~ ece ]]; then
        echo "ECE (Early Clinical Exposure)/$canonical"
    elif [[ "$lower_name" =~ community|psm ]]; then
        echo "Community Medicine/$canonical"
    elif [[ "$lower_name" =~ foundation ]]; then
        echo "Foundation Course/$canonical"
    elif [[ "$lower_name" =~ hemato|blood ]]; then
        echo "Physiology/Hematology/$canonical"
    elif [[ "$lower_name" =~ cardio|heart|ecg ]]; then
        echo "Physiology/Cardiovascular/$canonical"
    elif [[ "$lower_name" =~ respirat|lung ]]; then
        echo "Physiology/Respiratory/$canonical"
    elif [[ "$lower_name" =~ renal|kidney ]]; then
        echo "Physiology/Renal/$canonical"
    elif [[ "$lower_name" =~ physiology|physio ]]; then
        echo "Physiology/$canonical"
    elif [[ "$lower_name" =~ enzym|protein|metabol|biochem ]]; then
        echo "Biochemistry/$canonical"
    elif [[ "$lower_name" =~ anat|bone ]]; then
        echo "Anatomy/$canonical"
    else
        echo "Other/$canonical"
    fi
}

remove_resource_by_url() {
    local target_url="$1"
    local tmp_data="${DATA_FILE}.tmp.$$"
    awk -v target="$target_url" '
    BEGIN { in_obj = 0; obj_buf = "" }
    /^[[:space:]]*\{/ {
        in_obj = 1
        obj_buf = $0 "\n"
        has_target = 0
        next
    }
    in_obj {
        obj_buf = obj_buf $0 "\n"
        if (index($0, target) > 0) {
            has_target = 1
        }
        if ($0 ~ /^[[:space:]]*\},?[[:space:]]*$/) {
            if (!has_target) {
                printf "%s", obj_buf
            }
            in_obj = 0
            obj_buf = ""
        }
        next
    }
    { print }
    ' "$DATA_FILE" > "$tmp_data" && mv "$tmp_data" "$DATA_FILE"
}

# ==============================================================================
# PERSISTENT PDF OPTIMIZATION CACHE (FAST IN-MEMORY VERIFICATION)
# ==============================================================================
OPT_CACHE_FILE="$REPO_DIR/.mbbs_opt_cache"
[ -f "$OPT_CACHE_FILE" ] || touch "$OPT_CACHE_FILE"

declare -A CACHED_OPTS=()
load_opt_cache() {
    CACHED_OPTS=()
    [ -f "$OPT_CACHE_FILE" ] || return 0
    while IFS='|' read -r c_path c_size c_mtime; do
        [ -n "$c_path" ] && CACHED_OPTS["$c_path"]="$c_size|$c_mtime"
    done < "$OPT_CACHE_FILE"
}

save_opt_cache_entry() {
    local rel_name="$1"
    local f_size="$2"
    local f_mtime="$3"
    CACHED_OPTS["$rel_name"]="$f_size|$f_mtime"
    local tmp_cache="$TMP_DIR/opt_cache_$$.tmp"
    grep -v -F "$rel_name|" "$OPT_CACHE_FILE" 2>/dev/null > "$tmp_cache" || true
    echo "$rel_name|$f_size|$f_mtime" >> "$tmp_cache"
    mv -f "$tmp_cache" "$OPT_CACHE_FILE"
}

is_pdf_already_optimized() {
    [ "$FORCE_OPTIMIZE" -eq 1 ] && return 1
    local pdf_file="$1"
    [ -f "$pdf_file" ] || return 0
    local rel_name="${pdf_file#$PHONE_DIR/}"
    local f_size
    f_size=$(stat -c %s "$pdf_file" 2>/dev/null || wc -c < "$pdf_file")
    local f_mtime
    f_mtime=$(stat -c %Y "$pdf_file" 2>/dev/null || echo 0)

    # Fast in-memory check against verified cache (exact size and modification time)
    if [ "${CACHED_OPTS[$rel_name]:-}" = "$f_size|$f_mtime" ]; then
        return 0
    fi

    return 1
}

# ==============================================================================
# ADAPTIVE PDF OPTIMIZATION (>24 MB ONLY, BEST QUALITY <25 MB, 150 DPI FLOOR)
# ==============================================================================
PDF_MIN_COMPRESS_BYTES=25165824   # 24 MB (24 * 1024 * 1024)
PDF_TARGET_MAX_BYTES=26214400     # 25 MB (25 * 1024 * 1024)
LAST_OPT_CHANGED=0

_verify_pdf_integrity() {
    local input_pdf="$1"
    local output_pdf="$2"
    local expected_pages="$3"

    local out_pages
    out_pages=$(qpdf --show-npages "$output_pdf" 2>/dev/null || echo 0)
    if [ "$out_pages" -ne "$expected_pages" ]; then
        echo -e "      ${YELLOW}⚠️  Verification failed: page count mismatch (${out_pages}/${expected_pages}).${RESET}"
        return 1
    fi

    if ! python3 - "$input_pdf" "$output_pdf" << 'PYEOF'
import json, subprocess, sys

def inspect(path):
    p = subprocess.run(
        ["qpdf", "--json", "--json-stream-data=none", path],
        capture_output=True, text=True
    )
    if p.returncode not in (0, 3):
        return None
    d = json.loads(p.stdout)
    objs = d["qpdf"][1]
    pages = d["pages"]
    xobj_pages = 0
    for pg in pages:
        res = objs.get("obj:" + pg["object"], {}).get("value", {}).get("/Resources", {})
        if isinstance(res, str):
            res = objs.get("obj:" + res, {}).get("value", {})
        if "/XObject" in res:
            xobj_pages += 1
    img_objs = 0
    for v in objs.values():
        if isinstance(v, dict):
            sd = v.get("stream", {}).get("dict")
            if isinstance(sd, dict) and sd.get("/Subtype") == "/Image":
                img_objs += 1
    return len(pages), xobj_pages, img_objs

inp = inspect(sys.argv[1])
out = inspect(sys.argv[2])
if inp is None or out is None:
    sys.exit(0)
in_p, in_x, in_i = inp
out_p, out_x, out_i = out
if in_i > 0 and out_i == 0:
    print(f"All {in_i} embedded image(s) were stripped.", file=sys.stderr)
    sys.exit(1)
if in_x >= 3 and in_i > 0 and out_x * 100 < in_x * 90:
    print(f"XObject pages dropped from {in_x}/{in_p} to {out_x}/{out_p}.", file=sys.stderr)
    sys.exit(1)
PYEOF
    then
        echo -e "      ${YELLOW}⚠️  Verification failed: output PDF appears to have lost page images/content.${RESET}"
        return 1
    fi
    return 0
}

_run_gs_tier() {
    local input_pdf="$1"
    local output_pdf="$2"
    local total_pages="$3"
    local tier_label="$4"
    local pdf_settings="$5"
    local color_dpi="$6"
    local mono_dpi="$7"
    local extra_arg="${8:-}"

    local tmp_gs="$TMP_DIR/gs_opt_$$.pdf"
    local tmp_lin="$TMP_DIR/lin_opt_$$.pdf"
    local tmp_err="$TMP_DIR/gs_err_$$.log"
    rm -f "$tmp_gs" "$tmp_lin" "$tmp_err" "$output_pdf"

    local -a gs_args=(
        -sDEVICE=pdfwrite
        -dCompatibilityLevel=1.5
        "-dPDFSETTINGS=$pdf_settings"
        -dColorConversionStrategy=/RGB
        -dDownsampleColorImages=true
        -dColorImageDownsampleType=/Bicubic
        "-dColorImageResolution=$color_dpi"
        -dDownsampleGrayImages=true
        -dGrayImageDownsampleType=/Bicubic
        "-dGrayImageResolution=$color_dpi"
        -dDownsampleMonoImages=true
        -dMonoImageDownsampleType=/Subsample
        "-dMonoImageResolution=$mono_dpi"
        -dDetectDuplicateImages=true
        -dDoThumbnails=false
        -dNOPAUSE
        -dBATCH
    )
    if [ -n "$extra_arg" ]; then
        gs_args+=("$extra_arg")
    fi

    local start_time
    start_time=$(date +%s)
    local last_sec=0
    local gs_ok=1

    if ! (
        gs "${gs_args[@]}" -sOutputFile="$tmp_gs" "$input_pdf" 2>"$tmp_err" | while read -r line; do
            if [[ "$line" =~ ^Page\ ([0-9]+) ]]; then
                curr="${BASH_REMATCH[1]}"
                now=$(date +%s)
                if [ $((now - last_sec)) -ge 1 ] || [ "$curr" -eq "$total_pages" ]; then
                    last_sec=$now
                    pct=$((curr * 100 / total_pages))
                    bar_filled=$((pct * 20 / 100))
                    bar_empty=$((20 - bar_filled))
                    fill_str=""
                    for ((b=0; b<bar_filled; b++)); do fill_str="${fill_str}█"; done
                    empty_str=""
                    for ((b=0; b<bar_empty; b++)); do empty_str="${empty_str}░"; done
                    elapsed=$((now - start_time))
                    if [ "$curr" -gt 0 ]; then
                        eta=$(( (elapsed * (total_pages - curr)) / curr ))
                    else
                        eta=0
                    fi
                    printf "\r      ⏳ [%s%s] %3d%% (%d/%d • %s) • %ds • ETA: %ds" "$fill_str" "$empty_str" "$pct" "$curr" "$total_pages" "$tier_label" "$elapsed" "$eta"
                fi
            fi
        done
    ); then
        gs_ok=0
    fi
    printf "\r%96s\r" ""

    if [ "$gs_ok" -eq 1 ] && [ -s "$tmp_err" ]; then
        if grep -qiE "Cannot use DeviceIndependentColor|Cannot use /Managed or /Simple replacement strategy|error executing PDF token|Unrecoverable error" "$tmp_err"; then
            echo -e "      ${YELLOW}⚠️  Ghostscript reported a content/color error during ${tier_label}; discarding unsafe output.${RESET}"
            gs_ok=0
        fi
    fi

    if [ "$gs_ok" -eq 1 ] && [ -s "$tmp_gs" ]; then
        if ! _verify_pdf_integrity "$input_pdf" "$tmp_gs" "$total_pages"; then
            gs_ok=0
        fi
    fi

    if [ "$gs_ok" -eq 1 ] && [ -s "$tmp_gs" ]; then
        if qpdf --linearize "$tmp_gs" "$tmp_lin" 2>/dev/null && [ -s "$tmp_lin" ]; then
            mv -f "$tmp_lin" "$output_pdf"
            rm -f "$tmp_gs" "$tmp_err"
        else
            mv -f "$tmp_gs" "$output_pdf"
            rm -f "$tmp_lin" "$tmp_err"
        fi
        return 0
    fi

    rm -f "$tmp_gs" "$tmp_lin" "$tmp_err"
    return 1
}

_apply_optimized_pdf() {
    local src_pdf="$1"
    local target_abs="$2"
    local orig_file="$3"
    mv -f "$src_pdf" "$target_abs"
    if [ -n "$orig_file" ] && [ -f "$orig_file" ]; then
        cp -p "$target_abs" "$orig_file" 2>/dev/null || true
    fi
    LAST_OPT_CHANGED=1
}

optimize_pdf_file() {
    local target_abs="$1"
    local display_name="${2:-${target_abs##*/}}"
    local orig_file="${3:-}"
    LAST_OPT_CHANGED=0

    command -v gs >/dev/null 2>&1 || return 0
    command -v qpdf >/dev/null 2>&1 || return 0
    [ -f "$target_abs" ] || return 0

    local orig_bytes
    orig_bytes=$(wc -c < "$target_abs")
    local orig_display
    orig_display=$(format_file_size "$orig_bytes")

    # Never compress PDFs <= 24 MB
    if [ "$orig_bytes" -le "$PDF_MIN_COMPRESS_BYTES" ]; then
        local final_mtime
        final_mtime=$(stat -c %Y "$target_abs" 2>/dev/null || echo 0)
        save_opt_cache_entry "${target_abs#$PHONE_DIR/}" "$orig_bytes" "$final_mtime"
        return 0
    fi

    local total_pages
    total_pages=$(qpdf --show-npages "$target_abs" 2>/dev/null || echo 0)
    [ "$total_pages" -gt 0 ] || return 0

    echo -e "   ⚡ ${BOLD}Optimizing PDF:${RESET} ${CYAN}$display_name${RESET} (${orig_display}, ${total_pages} pages)"

    local tmp_qpdf="$TMP_DIR/lin_qpdf_$$.pdf"
    local tmp_tier="$TMP_DIR/gs_tier_$$.pdf"
    rm -f "$tmp_qpdf" "$tmp_tier"

    local qpdf_bytes=0
    local applied=0

    # Tier 1: Lossless structural & stream optimization (always tried for 24-35 MB, or 24-25 MB)
    if [ "$orig_bytes" -le 36700160 ]; then # <= 35 MB
        if qpdf --linearize --compress-streams=y --recompress-flate --object-streams=generate "$target_abs" "$tmp_qpdf" 2>/dev/null && [ -s "$tmp_qpdf" ]; then
            local qpdf_pages
            qpdf_pages=$(qpdf --show-npages "$tmp_qpdf" 2>/dev/null || echo 0)
            if [ "$qpdf_pages" -eq "$total_pages" ]; then
                qpdf_bytes=$(wc -c < "$tmp_qpdf")
                if [ "$orig_bytes" -lt "$PDF_TARGET_MAX_BYTES" ]; then
                    # Already < 25 MB: keep lossless only if strictly smaller, otherwise keep untouched
                    if [ "$qpdf_bytes" -lt "$orig_bytes" ]; then
                        _apply_optimized_pdf "$tmp_qpdf" "$target_abs" "$orig_file"
                        local saved_pct=$(( (orig_bytes - qpdf_bytes) * 100 / orig_bytes ))
                        echo -e "      ${GREEN}✔ Losslessly Optimized (<25 MB):${RESET} $orig_display ➔ ${BOLD}$(format_file_size "$qpdf_bytes")${RESET} (${saved_pct}% saved, 100% original quality)"
                    else
                        echo -e "      ${GREEN}✔ Preserved Original (<25 MB):${RESET} $orig_display (100% original quality)"
                    fi
                    applied=1
                elif [ "$qpdf_bytes" -lt "$PDF_TARGET_MAX_BYTES" ]; then
                    _apply_optimized_pdf "$tmp_qpdf" "$target_abs" "$orig_file"
                    local saved_pct=$(( (orig_bytes - qpdf_bytes) * 100 / orig_bytes ))
                    echo -e "      ${GREEN}✔ Losslessly Optimized (<25 MB):${RESET} $orig_display ➔ ${BOLD}$(format_file_size "$qpdf_bytes")${RESET} (${saved_pct}% saved, 100% original quality)"
                    applied=1
                fi
            else
                rm -f "$tmp_qpdf"
            fi
        else
            rm -f "$tmp_qpdf"
        fi
    fi

    # If file was between 24 MB and 25 MB and lossless didn't error, we're already done
    if [ "$applied" -eq 0 ] && [ "$orig_bytes" -lt "$PDF_TARGET_MAX_BYTES" ]; then
        echo -e "      ${GREEN}✔ Preserved Original (<25 MB):${RESET} $orig_display (100% original quality)"
        applied=1
    fi

    # Tier 2: High-quality /printer preset (240 DPI color/gray, 400 DPI mono) for files <= 60 MB
    if [ "$applied" -eq 0 ] && [ "$orig_bytes" -le 62914560 ]; then
        if _run_gs_tier "$target_abs" "$tmp_tier" "$total_pages" "Light 240 DPI" "/printer" 240 400 "-dAutoRotatePages=/None"; then
            local t2_bytes
            t2_bytes=$(wc -c < "$tmp_tier")
            if [ "$t2_bytes" -lt "$PDF_TARGET_MAX_BYTES" ]; then
                _apply_optimized_pdf "$tmp_tier" "$target_abs" "$orig_file"
                local saved_pct=$(( (orig_bytes - t2_bytes) * 100 / orig_bytes ))
                echo -e "      ${GREEN}✔ Lightly Compressed (240 DPI, <25 MB):${RESET} $orig_display ➔ ${BOLD}$(format_file_size "$t2_bytes")${RESET} (${saved_pct}% saved, Fast Web View enabled)"
                applied=1
            fi
        fi
    fi

    # Tier 3: Balanced /ebook preset (180 DPI color/gray, 250 DPI mono) for files <= 85 MB
    if [ "$applied" -eq 0 ] && [ "$orig_bytes" -le 89128960 ]; then
        if _run_gs_tier "$target_abs" "$tmp_tier" "$total_pages" "Balanced 180 DPI" "/ebook" 180 250; then
            local t3_bytes
            t3_bytes=$(wc -c < "$tmp_tier")
            if [ "$t3_bytes" -lt "$PDF_TARGET_MAX_BYTES" ]; then
                _apply_optimized_pdf "$tmp_tier" "$target_abs" "$orig_file"
                local saved_pct=$(( (orig_bytes - t3_bytes) * 100 / orig_bytes ))
                echo -e "      ${GREEN}✔ Balanced Compressed (180 DPI, <25 MB):${RESET} $orig_display ➔ ${BOLD}$(format_file_size "$t3_bytes")${RESET} (${saved_pct}% saved, Fast Web View enabled)"
                applied=1
            fi
        fi
    fi

    # Tier 4: Current setup fallback (150 DPI /ebook, 200 DPI mono) — never compress below this floor
    if [ "$applied" -eq 0 ]; then
        if [ "$orig_bytes" -gt 89128960 ]; then
            echo -e "      ${DIM}ℹ️  Very large PDF (>85 MB) — applying standard 150 DPI optimization to preserve legibility.${RESET}"
        fi
        if _run_gs_tier "$target_abs" "$tmp_tier" "$total_pages" "Standard 150 DPI" "/ebook" 150 200; then
            local t4_bytes
            t4_bytes=$(wc -c < "$tmp_tier")
            if [ "$t4_bytes" -lt "$orig_bytes" ]; then
                _apply_optimized_pdf "$tmp_tier" "$target_abs" "$orig_file"
                local saved_pct=$(( (orig_bytes - t4_bytes) * 100 / orig_bytes ))
                echo -e "      ${GREEN}✔ Optimized & Linearized (150 DPI):${RESET} $orig_display ➔ ${BOLD}$(format_file_size "$t4_bytes")${RESET} (${saved_pct}% saved, Fast Web View enabled)"
                applied=1
            fi
        fi
    fi

    # Fallback if Tier 4 did not reduce size: use lossless qpdf if it shrunk the file, else keep original
    if [ "$applied" -eq 0 ]; then
        if [ -s "$tmp_qpdf" ] && [ "$qpdf_bytes" -gt 0 ] && [ "$qpdf_bytes" -lt "$orig_bytes" ]; then
            _apply_optimized_pdf "$tmp_qpdf" "$target_abs" "$orig_file"
            local saved_pct=$(( (orig_bytes - qpdf_bytes) * 100 / orig_bytes ))
            echo -e "      ${GREEN}✔ Losslessly Linearized:${RESET} $orig_display ➔ ${BOLD}$(format_file_size "$qpdf_bytes")${RESET} (${saved_pct}% saved)"
        else
            echo -e "      ${GREEN}✔ Preserved Original:${RESET} $orig_display (already optimal at standard quality)"
        fi
    fi

    # 25MB Large Document Guard: Inform user of direct CDN streaming while preserving visual clarity
    local final_bytes
    final_bytes=$(wc -c < "$target_abs")
    if [ "$final_bytes" -gt "$PDF_TARGET_MAX_BYTES" ]; then # > 25 MB
        local final_disp
        final_disp=$(format_file_size "$final_bytes")
        echo -e "      ${PURPLE}📦 [Large Asset Detected]:${RESET} File is ${BOLD}$final_disp${RESET} (>25MB) after optimization."
        echo -e "         ${GREEN}✔ Preserved crystal-clear visual quality${RESET} for textbook study."
        echo -e "         ${CYAN}✔ Routed directly to GitHub Releases (v1.0.0-assets)${RESET} for direct device download."
    fi

    # Record in persistent optimization cache so it is never re-compressed unless --recompress is used
    local final_mtime
    final_mtime=$(stat -c %Y "$target_abs" 2>/dev/null || echo 0)
    save_opt_cache_entry "${target_abs#$PHONE_DIR/}" "$final_bytes" "$final_mtime"

    rm -f "$tmp_qpdf" "$tmp_tier"
}

# ==============================================================================
# PHASE 1: Version Normalization & Organization
# ==============================================================================
[ "$ON_STARTUP" -eq 0 ] && echo -e "\n🔍 ${BOLD}[1/5] Auditing phone storage and library structure...${RESET}"

get_effective_ts() {
    local f="$1"
    local mtime ctime
    mtime=$(stat -c %Y "$f" 2>/dev/null || echo 0)
    ctime=$(stat -c %Z "$f" 2>/dev/null || echo 0)
    if [ "$ctime" -gt "$mtime" ]; then
        echo "$ctime"
    else
        echo "$mtime"
    fi
}

is_in_phone_root() {
    local f="$1"
    [ "${f%/*}" = "$PHONE_DIR" ]
}

get_file_md5() {
    local f="$1"
    md5sum "$f" 2>/dev/null | awk '{print $1}' || echo ""
}

TOUCHED_ROOT_FILES=()
record_touched_root_file() {
    local name="$1"
    [ -n "$name" ] || return 0
    local existing
    if [ "${#TOUCHED_ROOT_FILES[@]}" -gt 0 ]; then
        for existing in "${TOUCHED_ROOT_FILES[@]}"; do
            [ "$existing" = "$name" ] && return 0
        done
    fi
    TOUCHED_ROOT_FILES+=("$name")
}

ALL_PHONE_FILES=()
while IFS= read -r -d '' f; do
    ALL_PHONE_FILES+=("$f")
done < <(find "$PHONE_DIR" -type f ! -name ".*" -print0)

DEDUP_SUMMARY=()
for file in "${ALL_PHONE_FILES[@]}"; do
    [ -f "$file" ] || continue
    base_name="${file##*/}"
    dir_name="${file%/*}"
    canonical_name=$(get_canonical_name "$base_name")

    if [ "$base_name" != "$canonical_name" ]; then
        target_path="$dir_name/$canonical_name"
        if [ ! -f "$target_path" ]; then
            rel_dir="${dir_name#$PHONE_DIR}"
            rel_dir="${rel_dir#/}"
            IFS='/' read -r -a dir_parts <<< "$rel_dir"
            if [ "${#dir_parts[@]}" -lt 2 ]; then
                for pf in "${ALL_PHONE_FILES[@]}"; do
                    if [ "${pf##*/}" = "$canonical_name" ] && [ -f "$pf" ]; then
                        target_path="$pf"
                        break
                    fi
                done
            fi
        fi

        if [ -f "$target_path" ] && [ "$file" != "$target_path" ]; then
            file_mtime=$(stat -c %Y "$file" 2>/dev/null || echo 0)
            target_mtime=$(stat -c %Y "$target_path" 2>/dev/null || echo 0)
            file_eff=$(get_effective_ts "$file")
            target_eff=$(get_effective_ts "$target_path")

            take_new=0
            if [ "$file_mtime" -ge "$target_mtime" ]; then
                take_new=1
            elif is_in_phone_root "$file" && [ "$file_eff" -ge "$target_eff" ]; then
                take_new=1
            fi

            if [ "$take_new" -eq 1 ]; then
                mv -f "$file" "$target_path"
                touch "$target_path" 2>/dev/null || true
                DEDUP_SUMMARY+=("Updated $canonical_name (kept newer version, replaced $base_name)")
                is_in_phone_root "$file" && record_touched_root_file "$canonical_name"
            else
                rm -f "$file"
                DEDUP_SUMMARY+=("Removed older duplicate $base_name (kept $canonical_name)")
            fi
        else
            local_from_root=0
            is_in_phone_root "$file" && local_from_root=1
            mv "$file" "$target_path"
            if [ "$local_from_root" -eq 1 ]; then
                f_mt=$(stat -c %Y "$target_path" 2>/dev/null || echo 0)
                f_ct=$(stat -c %Z "$target_path" 2>/dev/null || echo 0)
                [ "$f_mt" -lt $((f_ct - 60)) ] && touch "$target_path" 2>/dev/null || true
                record_touched_root_file "$canonical_name"
            fi
            DEDUP_SUMMARY+=("Renamed $base_name ➔ $canonical_name")
        fi
    fi
done

ORGANIZED_COUNT=0
ORGANIZED_SUMMARY=()

ALL_PHONE_FILES=()
while IFS= read -r -d '' f; do
    ALL_PHONE_FILES+=("$f")
done < <(find "$PHONE_DIR" -type f ! -name ".*" -print0)

declare -A SEEN_CANONICAL=()
declare -A FILE_INSTANCES=()

# Pre-group instances by canonical name in a single pass
for cand in "${ALL_PHONE_FILES[@]}"; do
    [ -f "$cand" ] || continue
    cand_base="${cand##*/}"
    cand_canonical=$(get_canonical_name "$cand_base")
    if [ -n "${FILE_INSTANCES[$cand_canonical]:-}" ]; then
        FILE_INSTANCES["$cand_canonical"]="${FILE_INSTANCES[$cand_canonical]}|$cand"
    else
        FILE_INSTANCES["$cand_canonical"]="$cand"
    fi
done

for file in "${ALL_PHONE_FILES[@]}"; do
    [ -f "$file" ] || continue
    base_name="${file##*/}"
    canonical_name=$(get_canonical_name "$base_name")

    [ "${SEEN_CANONICAL[$canonical_name]:-0}" -eq 1 ] && continue
    SEEN_CANONICAL[$canonical_name]=1

    IFS='|' read -r -a matching_instances <<< "${FILE_INSTANCES[$canonical_name]}"

    target_rel=$(get_target_phone_rel_path "$canonical_name")
    target_dest="$PHONE_DIR/$target_rel"

    if [ "${#matching_instances[@]}" -gt 1 ]; then
        preferred_subfolder_inst=""
        for inst in "${matching_instances[@]}"; do
            rel_inst="${inst#$PHONE_DIR/}"
            IFS='/' read -r -a p_inst <<< "$rel_inst"
            if [ "${#p_inst[@]}" -ge 3 ]; then
                if [ "$inst" = "$PHONE_DIR/$target_rel" ]; then
                    preferred_subfolder_inst="$inst"
                    break
                elif [ -z "$preferred_subfolder_inst" ]; then
                    preferred_subfolder_inst="$inst"
                fi
            fi
        done

        if [ -n "$preferred_subfolder_inst" ]; then
            target_dest="$preferred_subfolder_inst"
            target_rel="${target_dest#$PHONE_DIR/}"
        fi
        mkdir -p "${target_dest%/*}"

        has_root_inst=0
        root_inst_file=""
        for inst in "${matching_instances[@]}"; do
            if is_in_phone_root "$inst"; then
                has_root_inst=1
                root_inst_file="$inst"
                break
            fi
        done

        best_file=""
        best_eff=-1
        best_mtime=-1
        best_size=0

        for inst in "${matching_instances[@]}"; do
            [ -f "$inst" ] || continue
            mtime=$(stat -c %Y "$inst" 2>/dev/null || echo 0)
            eff_ts=$(get_effective_ts "$inst")
            fsize=$(stat -c %s "$inst" 2>/dev/null || echo 0)
            if [ "$eff_ts" -gt "$best_eff" ]; then
                best_file="$inst"
                best_eff="$eff_ts"
                best_mtime="$mtime"
                best_size="$fsize"
            elif [ "$eff_ts" -eq "$best_eff" ]; then
                if is_in_phone_root "$inst" && [ -f "$target_dest" ]; then
                    inst_md5=$(get_file_md5 "$inst")
                    dest_md5=$(get_file_md5 "$target_dest")
                    if [ "$inst_md5" != "$dest_md5" ]; then
                        best_file="$inst"
                        best_mtime="$mtime"
                        best_size="$fsize"
                    fi
                elif [ "$inst" = "$target_dest" ]; then
                    best_file="$inst"
                    best_mtime="$mtime"
                elif [ "$best_file" != "$target_dest" ] && [ "$fsize" -gt "$best_size" ]; then
                    best_file="$inst"
                    best_mtime="$mtime"
                    best_size="$fsize"
                fi
            fi
        done

        if [ -n "$best_file" ] && [ "$best_file" != "$target_dest" ]; then
            mv -f "$best_file" "$target_dest"
            touch "$target_dest" 2>/dev/null || true
            ORGANIZED_COUNT=$((ORGANIZED_COUNT + 1))
            ORGANIZED_SUMMARY+=("$canonical_name ➔ ${target_rel%/*}/")
            record_touched_root_file "$canonical_name"
        elif [ "$has_root_inst" -eq 1 ]; then
            # Root duplicate kept target_dest (e.g. identical bytes); refresh timestamp if root was newly placed
            root_eff=$(get_effective_ts "$root_inst_file")
            dest_mtime=$(stat -c %Y "$target_dest" 2>/dev/null || echo 0)
            [ "$root_eff" -ge "$dest_mtime" ] && touch "$target_dest" 2>/dev/null || true
            record_touched_root_file "$canonical_name"
        fi

        for inst in "${matching_instances[@]}"; do
            if [ "$inst" != "$target_dest" ] && [ -f "$inst" ]; then
                rm -f "$inst"
                DEDUP_SUMMARY+=("Removed duplicate: ${inst#$PHONE_DIR/} (kept latest in $target_rel)")
            fi
        done
    else
        single_file="${matching_instances[0]}"
        rel_single="${single_file#$PHONE_DIR/}"
        IFS='/' read -r -a p_single <<< "$rel_single"

        # If file is already inside a subject folder or deeper (>= 2 parts), preserve user's structure!
        if [ "${#p_single[@]}" -ge 2 ]; then
            continue
        fi

        mkdir -p "${target_dest%/*}"
        if [ "$single_file" != "$target_dest" ]; then
            if [ -f "$target_dest" ]; then
                file_eff=$(get_effective_ts "$single_file")
                target_eff=$(get_effective_ts "$target_dest")
                if [ "$file_eff" -ge "$target_eff" ]; then
                    mv -f "$single_file" "$target_dest"
                    touch "$target_dest" 2>/dev/null || true
                else
                    rm -f "$single_file"
                fi
            else
                mv "$single_file" "$target_dest"
                f_mt=$(stat -c %Y "$target_dest" 2>/dev/null || echo 0)
                f_ct=$(stat -c %Z "$target_dest" 2>/dev/null || echo 0)
                [ "$f_mt" -lt $((f_ct - 60)) ] && touch "$target_dest" 2>/dev/null || true
            fi
            ORGANIZED_COUNT=$((ORGANIZED_COUNT + 1))
            ORGANIZED_SUMMARY+=("$canonical_name ➔ ${target_rel%/*}/")
            record_touched_root_file "$canonical_name"
        fi
    fi
done

if [ "${#DEDUP_SUMMARY[@]}" -gt 0 ]; then
    echo -e "${CYAN}🔄 [MBBS Library] Resolved ${#DEDUP_SUMMARY[@]} file duplicate(s) / version(s):${RESET}"
    for item in "${DEDUP_SUMMARY[@]}"; do
        echo -e "   ${GREEN}✔${RESET} $item"
    done
fi

if [ "$ORGANIZED_COUNT" -gt 0 ]; then
    echo -e "${CYAN}📁 [MBBS Library] Organized $ORGANIZED_COUNT file(s) into subfolders on phone:${RESET}"
    for item in "${ORGANIZED_SUMMARY[@]}"; do
        echo -e "   ${GREEN}✔${RESET} $item"
    done
fi

ALL_PHONE_FILES=()
while IFS= read -r -d '' f; do
    ALL_PHONE_FILES+=("$f")
done < <(find "$PHONE_DIR" -type f ! -name ".*" -print0)

# ==============================================================================
# PHASE 2: Phone Deletions & State Audit
# ==============================================================================
[ "$ON_STARTUP" -eq 0 ] && echo -e "🔄 ${BOLD}[2/5] Auditing phone documents and state...${RESET}"

NEW_FILES_PROCESSED=0
PROCESSED_NAMES=()
DELETED_SUMMARY=()
SEED_SUMMARY=()

TMP_MANIFEST="$TMP_DIR/mbbs_manifest_$$.tmp"
rm -f "$TMP_MANIFEST"
touch "$TMP_MANIFEST"

for pf in "${ALL_PHONE_FILES[@]}"; do
    [ -f "$pf" ] || continue
    echo "${pf#$PHONE_DIR/}" >> "$TMP_MANIFEST"
done
if [ -s "$TMP_MANIFEST" ]; then
    sort -u "$TMP_MANIFEST" > "$MANIFEST_FILE"
fi
rm -f "$TMP_MANIFEST"

# ==============================================================================
# PHASE 3: Cloud Upload & SteadyLink / GitHub Releases Synchronization
# ==============================================================================
[ "$ON_STARTUP" -eq 0 ] && echo -e "⚡ ${BOLD}[3/5] Synchronizing phone resources with SteadyLink CDN & GitHub Releases...${RESET}"

load_opt_cache

OPT_COUNT=0
SKIPPED_SMALL_COUNT=0
for pf in "${ALL_PHONE_FILES[@]}"; do
    [ -f "$pf" ] || continue
    [[ "${pf,,}" == *.pdf ]] || continue

    pf_size=$(stat -c %s "$pf" 2>/dev/null || wc -c < "$pf")
    if [ "$pf_size" -le "$PDF_MIN_COMPRESS_BYTES" ]; then
        SKIPPED_SMALL_COUNT=$((SKIPPED_SMALL_COUNT + 1))
        rel_pf="${pf#$PHONE_DIR/}"
        pf_mtime=$(stat -c %Y "$pf" 2>/dev/null || echo 0)
        if [ "${CACHED_OPTS[$rel_pf]:-}" != "$pf_size|$pf_mtime" ]; then
            [ "$ON_STARTUP" -eq 0 ] && echo -e "   ${DIM}⏩ Skipping compression (≤ 24 MB): ${pf##*/} ($(format_file_size "$pf_size"))${RESET}"
            save_opt_cache_entry "$rel_pf" "$pf_size" "$pf_mtime"
        fi
        continue
    fi

    if ! is_pdf_already_optimized "$pf"; then
        optimize_pdf_file "$pf" "${pf##*/}"
        if [ "${LAST_OPT_CHANGED:-0}" -eq 1 ]; then
            OPT_COUNT=$((OPT_COUNT + 1))
        fi
    fi
done

if [ "$OPT_COUNT" -gt 0 ]; then
    echo -e "   ${GREEN}✔ Optimized $OPT_COUNT new/updated document(s) (> 24 MB).${RESET}"
elif [ "$ON_STARTUP" -eq 0 ]; then
    echo -e "   ${DIM}✔ All phone PDFs verified (${SKIPPED_SMALL_COUNT} ≤ 24 MB kept uncompressed; > 24 MB optimized).${RESET}"
fi

PRE_DATA_COUNT=$(grep -c "id:" "$DATA_FILE" 2>/dev/null || echo 0)
PRE_DATA_HASH=$(md5sum "$DATA_FILE" 2>/dev/null | awk '{print $1}' || echo "")

TOUCHED_LIST_FILE="$TMP_DIR/mbbs_touched_$$.txt"
MIGRATE_STATUS_FILE="$TMP_DIR/mbbs_migrate_status_$$.txt"
rm -f "$TOUCHED_LIST_FILE" "$MIGRATE_STATUS_FILE"
if [ "${#TOUCHED_ROOT_FILES[@]}" -gt 0 ]; then
    printf "%s\n" "${TOUCHED_ROOT_FILES[@]}" > "$TOUCHED_LIST_FILE"
fi

py_args=()
[ "$ON_STARTUP" -eq 1 ] && py_args+=("-q")
MBBS_TOUCHED_FILES_FILE="$TOUCHED_LIST_FILE" MBBS_MIGRATE_STATUS_FILE="$MIGRATE_STATUS_FILE" \
    python3 "$REPO_DIR/scripts/migrate_to_steadylink.py" "${py_args[@]}"

UPLOADED_COUNT=0
FAILED_UPLOAD_COUNT=0
DATA_JS_UPDATED=0
if [ -f "$MIGRATE_STATUS_FILE" ]; then
    while IFS='=' read -r k v; do
        case "$k" in
            uploaded) UPLOADED_COUNT="${v:-0}" ;;
            failed) FAILED_UPLOAD_COUNT="${v:-0}" ;;
            data_changed) DATA_JS_UPDATED="${v:-0}" ;;
        esac
    done < "$MIGRATE_STATUS_FILE"
fi

POST_DATA_COUNT=$(grep -c "id:" "$DATA_FILE" 2>/dev/null || echo 0)
POST_DATA_HASH=$(md5sum "$DATA_FILE" 2>/dev/null | awk '{print $1}' || echo "")
NEW_RES_COUNT=$((POST_DATA_COUNT - PRE_DATA_COUNT))
[ "$NEW_RES_COUNT" -lt 0 ] && NEW_RES_COUNT=0
NEW_FILES_PROCESSED="$UPLOADED_COUNT"
DATA_CHANGED=0
if [ "$PRE_DATA_HASH" != "$POST_DATA_HASH" ] || [ "$UPLOADED_COUNT" -gt 0 ] || [ "$NEW_RES_COUNT" -gt 0 ] || [ "$DATA_JS_UPDATED" -eq 1 ]; then
    DATA_CHANGED=1
fi

if [ "$FAILED_UPLOAD_COUNT" -gt 0 ]; then
    echo -e "${RED}⚠️  [MBBS Library] $FAILED_UPLOAD_COUNT PDF(s) failed to upload to cloud CDN! Run 'mbbs-upload' to retry.${RESET}"
fi

# Enforce zero local PDF binaries in Git repository
rm -rf "$REPO_DIR/assets/docs" 2>/dev/null || true
TOTAL_OFFLINE_FILES="${#ALL_PHONE_FILES[@]}"

# ==============================================================================
# PHASE 5: Integrity Audit & Live Deployment
# ==============================================================================
cd "$REPO_DIR"

# Enforce zero local PDF binaries in Git repo
rm -rf "$REPO_DIR/assets/docs" 2>/dev/null || true
find "$REPO_DIR" -maxdepth 3 -name "*.pdf" -delete 2>/dev/null || true

# Refresh college timetable cache from Google Calendar
TIMETABLE_PRE_HASH=$(git hash-object "$REPO_DIR/assets/data/timetable_college.json" 2>/dev/null || echo "")
if [ -f "$REPO_DIR/scripts/sync_timetable.py" ]; then
    [ "$ON_STARTUP" -eq 0 ] && echo -e "📅 ${CYAN}[Timetable] Checking Google Calendar for updates...${RESET}"
    python3 "$REPO_DIR/scripts/sync_timetable.py" 2>/dev/null || true
fi
TIMETABLE_POST_HASH=$(git hash-object "$REPO_DIR/assets/data/timetable_college.json" 2>/dev/null || echo "")
TIMETABLE_UPDATED=0
if [ "$TIMETABLE_PRE_HASH" != "$TIMETABLE_POST_HASH" ]; then
    TIMETABLE_UPDATED=1
    [ "$ON_STARTUP" -eq 0 ] && echo -e "   ${GREEN}➜${RESET} Detected latest Google Calendar updates! Incorporating into release."
fi

CHANGES=$(git status --porcelain)
UNPUSHED=$(git rev-list --count origin/main..HEAD 2>/dev/null || echo 0)

if [ -z "$CHANGES" ] && [ "$UNPUSHED" -eq 0 ] && [ "$FORCE_SYNC" -eq 0 ]; then
    if [ "$FAILED_UPLOAD_COUNT" -gt 0 ]; then
        exit 1
    fi
    if [ "$ON_STARTUP" -eq 1 ]; then
        if [ "$ORGANIZED_COUNT" -eq 0 ] && [ "${#DEDUP_SUMMARY[@]}" -eq 0 ] && [ "${#DELETED_SUMMARY[@]}" -eq 0 ] && [ "${#SEED_SUMMARY[@]}" -eq 0 ]; then
            echo -e "${GREEN}📚 MBBS Library:${RESET} in full two-way sync with phone ($TOTAL_OFFLINE_FILES files offline & online)."
        fi
    else
        echo -e "${GREEN}${BOLD}✨ [MBBS Library] Complete two-way sync verified!${RESET}"
        echo -e "   All $TOTAL_OFFLINE_FILES files are synchronized across phone & live website."
        echo -e "   🌐 Live site: ${CYAN}https://harshkumarsaw.github.io/mbbs-library/${RESET}"
    fi
    exit 0
fi

if [ "$UNPUSHED" -gt 0 ] && [ -z "$CHANGES" ]; then
    echo -e "${YELLOW}📤 [MBBS Library] $UNPUSHED commit(s) pending upload to GitHub Pages.${RESET}"
fi

if [ -n "$CHANGES" ]; then
    if [ "$NEW_FILES_PROCESSED" -gt 0 ]; then
        echo -e "${BLUE}${BOLD}═══════════════════════════════════════════════════════════${RESET}"
        echo -e "${CYAN}${BOLD}📥 [MBBS Library] Uploading $NEW_FILES_PROCESSED new/updated file(s) to website!${RESET}"
        echo -e "${BLUE}───────────────────────────────────────────────────────────${RESET}"
    fi

    # Minify CSS and JS while preserving readable source files
    python3 "$REPO_DIR/scripts/minify.py" 2>/dev/null || true

    # Update cache-busting version query across all HTML pages
    CACHE_BUST_VER=$(date +%s)
    for h_file in "$REPO_DIR"/*.html; do
        sed -i -E "s/(data\.js|app\.min\.js|app\.js|style\.min\.css|style\.css|timetable\.min\.js|timetable\.js|timetable\.min\.css|timetable\.css)(\?v=[0-9]+)?/\1?v=$CACHE_BUST_VER/g" "$h_file"
    done

    COMMIT_PARTS=()
    [ "${#DELETED_SUMMARY[@]}" -gt 0 ] && COMMIT_PARTS+=("synced ${#DELETED_SUMMARY[@]} deletion(s)")
    [ "$ORGANIZED_COUNT" -gt 0 ] && COMMIT_PARTS+=("organized $ORGANIZED_COUNT file(s)")
    [ "$OPT_COUNT" -gt 0 ] && COMMIT_PARTS+=("optimized $OPT_COUNT new PDF(s)")
    [ "$UPLOADED_COUNT" -gt 0 ] && COMMIT_PARTS+=("uploaded $UPLOADED_COUNT PDF(s) to CDN")
    [ "$DATA_CHANGED" -eq 1 ] && [ "$UPLOADED_COUNT" -eq 0 ] && COMMIT_PARTS+=("updated website catalog")
    [ "$TIMETABLE_UPDATED" -eq 1 ] && COMMIT_PARTS+=("auto-synced college timetable")

    COMMIT_MSG="feat(sync): $(IFS=', '; echo "${COMMIT_PARTS[*]}")"
    if [ -z "$COMMIT_MSG" ] || [ "$COMMIT_MSG" = "feat(sync): " ]; then
        if [ "$TIMETABLE_UPDATED" -eq 1 ]; then
            COMMIT_MSG="chore(timetable): auto-sync academic timetable with latest Google Calendar"
        else
            COMMIT_MSG="feat(sync): sync library resources with SteadyLink CDN"
        fi
    fi

    # Append activity record to PROJECT_LOG.md BEFORE git commit
    TIMESTAMP=$(date -u +"%Y-%m-%d %H:%M:%S UTC")
    cat << EOF >> "$LOG_FILE"

### Two-Way Auto-Sync: $TIMESTAMP
- **Phone Deduplication**: Resolved ${#DEDUP_SUMMARY[@]} duplicate(s)
- **Phone Organization**: Organized $ORGANIZED_COUNT root file(s)
- **Phone Deletions Synced to Website**: ${#DELETED_SUMMARY[@]} file(s)
- **New PDFs Optimized**: $OPT_COUNT
- **Total In-Sync Files**: $TOTAL_OFFLINE_FILES
EOF
    for item in "${DELETED_SUMMARY[@]}"; do
        echo "  - $item" >> "$LOG_FILE"
    done

    # Single Atomic Commit (No amend, clean Git tree)
    git add -A
    git commit -m "$COMMIT_MSG" >/dev/null
fi

# ==============================================================================
# PHASE 6: Deploy Live to GitHub Pages
# ==============================================================================
echo -e "🚀 ${BOLD}[5/5] Deploying live to GitHub Pages...${RESET}"

if curl -s --connect-timeout 5 -I https://github.com >/dev/null 2>&1; then
    PUSH_LOG="$TMP_DIR/git_push_$$.log"

    render_push_progress() {
        local pct="$1"
        local stage="$2"
        local elapsed="$3"
        local eta="$4"
        local bar_len=20
        local bar_filled=$((pct * bar_len / 100))
        local bar_empty=$((bar_len - bar_filled))
        local fill_str=""
        for ((b=0; b<bar_filled; b++)); do fill_str="${fill_str}█"; done
        local empty_str=""
        for ((b=0; b<bar_empty; b++)); do empty_str="${empty_str}░"; done
        local eta_str=""
        if [ -n "$eta" ] && [ "$eta" -gt 0 ]; then
            if [ "$eta" -ge 3600 ]; then
                eta_str=" • ETA: $((eta / 3600))h$(( (eta % 3600) / 60 ))m"
            elif [ "$eta" -ge 60 ]; then
                eta_str=" • ETA: $((eta / 60))m$((eta % 60))s"
            else
                eta_str=" • ETA: ${eta}s"
            fi
        fi
        printf "\r   ⏳ [%s%s] %3d%% (%s) • %ds%s\033[K" "$fill_str" "$empty_str" "$pct" "$stage" "$elapsed" "$eta_str"
    }

    MAX_PUSH_RETRIES=3
    push_attempt=1
    push_success=0

    while [ "$push_attempt" -le "$MAX_PUSH_RETRIES" ]; do
        if [ "$push_attempt" -gt 1 ]; then
            echo -e "${YELLOW}🔄 [Git] Remote was updated (e.g. calendar sync). Re-syncing branch (attempt $push_attempt/$MAX_PUSH_RETRIES)...${RESET}"
            git fetch origin main >/dev/null 2>&1 || true
            setup_git_merge_driver
            if ! git rebase origin/main >/dev/null 2>&1; then
                if [ -f "$REPO_DIR/scripts/merge_timetable.py" ]; then
                    python3 "$REPO_DIR/scripts/merge_timetable.py" >/dev/null 2>&1 || true
                    git add assets/data/timetable_college.json 2>/dev/null || true
                fi
                GIT_EDITOR=: git rebase --continue >/dev/null 2>&1 || git rebase --abort >/dev/null 2>&1 || true
            fi
        fi

        push_start=$(date +%s)
        last_sec=0
        last_pct=-1

        render_push_progress 0 "Connecting to GitHub..." 0 ""

        push_ok=1
        if ! (
            git push --progress origin main 2>&1 | tr '\r' '\n' | tee "$PUSH_LOG" | while IFS= read -r line; do
                [ -z "$line" ] && continue
                now=$(date +%s)
                elapsed=$((now - push_start))

                if [[ "$line" =~ Writing[[:space:]]+objects:[[:space:]]*([0-9]+)%[[:space:]]*\(([0-9]+)\/([0-9]+)\)(,[[:space:]]*([^|,]+))?([[:space:]]*\|[[:space:]]*([^,]+))? ]]; then
                    pct="${BASH_REMATCH[1]}"
                    curr="${BASH_REMATCH[2]}"
                    total="${BASH_REMATCH[3]}"
                    bytes=$(echo "${BASH_REMATCH[5]:-}" | sed -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//')
                    speed=$(echo "${BASH_REMATCH[7]:-}" | sed -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//')

                    eta=""
                    if [ "$pct" -gt 0 ] && [ "$pct" -lt 100 ] && [ "$elapsed" -ge 1 ]; then
                        eta=$(( (elapsed * (100 - pct)) / pct ))
                    fi

                    detail="Uploading $curr/$total obj"
                    if [ -n "$bytes" ]; then
                        detail="$detail • $bytes"
                    fi
                    if [ -n "$speed" ]; then
                        detail="$detail @ $speed"
                    fi

                    if [ "$pct" -ne "$last_pct" ] || [ "$now" -ne "$last_sec" ]; then
                        last_pct=$pct
                        last_sec=$now
                        render_push_progress "$pct" "$detail" "$elapsed" "$eta"
                    fi
                elif [[ "$line" =~ Compressing[[:space:]]+objects:[[:space:]]*([0-9]+)%[[:space:]]*\(([0-9]+)\/([0-9]+)\) ]]; then
                    pct="${BASH_REMATCH[1]}"
                    curr="${BASH_REMATCH[2]}"
                    total="${BASH_REMATCH[3]}"
                    if [ "$now" -ne "$last_sec" ]; then
                        last_sec=$now
                        render_push_progress 0 "Compressing objects $curr/$total" "$elapsed" ""
                    fi
                elif [[ "$line" =~ Counting[[:space:]]+objects:[[:space:]]*([0-9]+)% ]]; then
                    if [ "$now" -ne "$last_sec" ]; then
                        last_sec=$now
                        render_push_progress 0 "Counting objects..." "$elapsed" ""
                    fi
                elif [[ "$line" =~ remote:[[:space:]]*Resolving[[:space:]]+deltas:[[:space:]]*([0-9]+)% ]]; then
                    if [ "$now" -ne "$last_sec" ]; then
                        last_sec=$now
                        render_push_progress 100 "Finalizing on GitHub Pages..." "$elapsed" ""
                    fi
                elif [[ "$line" =~ Everything[[:space:]]+up-to-date ]]; then
                    render_push_progress 100 "Everything up-to-date" "$elapsed" ""
                fi
            done
        ); then
            push_ok=0
        fi

        # Clear progress bar line
        printf "\r\033[K"

        if [ "$push_ok" -eq 1 ]; then
            push_success=1
            break
        fi

        # Check if error is retryable (non-fast-forward / rejected / remote ahead)
        if grep -qE "\[rejected\]|fetch first|non-fast-forward|Updates were rejected" "$PUSH_LOG" 2>/dev/null; then
            push_attempt=$((push_attempt + 1))
            sleep 1
        else
            break
        fi
    done

    if [ "$push_success" -eq 1 ]; then
        echo -e "${GREEN}${BOLD}✅ Successfully synchronized with GitHub Pages!${RESET}"
        echo -e "   🌐 Live site: ${CYAN}https://harshkumarsaw.github.io/mbbs-library/${RESET}"
        rm -f "$PUSH_LOG"

        DATA_WAS_PUSHED=0
        if [ "$DATA_CHANGED" -eq 1 ] || git diff-tree --no-commit-id --name-only -r HEAD 2>/dev/null | grep -q -E '(js/data\.js|steadylink_manifest\.json)'; then
            DATA_WAS_PUSHED=1
        fi

        if [ "$DATA_WAS_PUSHED" -eq 1 ]; then
            dispatch_smart_push_notification
        fi

        TIMETABLE_WAS_PUSHED=0
        if [ "$TIMETABLE_UPDATED" -eq 1 ] || git diff-tree --no-commit-id --name-only -r HEAD 2>/dev/null | grep -q 'assets/data/timetable_college\.json'; then
            TIMETABLE_WAS_PUSHED=1
        fi

        if [ "$TIMETABLE_WAS_PUSHED" -eq 1 ]; then
            python3 "$REPO_DIR/scripts/notify_daily_schedule.py" --mode upcoming >/dev/null 2>&1 || true
        fi
    else
        echo -e "${RED}${BOLD}❌ Git push failed!${RESET}"
        echo -e "${YELLOW}Detailed reason from GitHub:${RESET}"
        filtered_err=$(grep -vE '^(Counting|Compressing|Writing|Enumerating)[[:space:]]+objects' "$PUSH_LOG" 2>/dev/null | grep -v '^[[:space:]]*$' || true)
        if [ -n "$filtered_err" ]; then
            echo "$filtered_err" | sed 's/^/   /'
        else
            cat "$PUSH_LOG" | sed 's/^/   /'
        fi
        echo -e "\n${YELLOW}💡 Changes remain saved locally in Git. You can retry anytime by running 'mbbs-upload'.${RESET}"
        rm -f "$PUSH_LOG"
    fi
else
    echo -e "${YELLOW}📡 Offline mode: No internet connection detected.${RESET}"
    echo -e "   Changes are saved locally in Git and will push automatically when you reconnect."
fi

echo -e "${BLUE}${BOLD}═══════════════════════════════════════════════════════════${RESET}\n"
