# MBBS Resource Library - Activity & Implementation Log

## Overview
- **Project**: MBBS Academic Digital Resource Library
- **Maintainer**: HarshKumarSaw (`harshsaw01@gmail.com`)
- **Target Platform**: GitHub Pages (Static, 100% Free, Zero Backend)
- **Local Directory**: `/data/data/com.termux/files/home/mbbs-resource-library`
- **GitHub Repository**: [https://github.com/HarshKumarSaw/mbbs-library](https://github.com/HarshKumarSaw/mbbs-library)
- **Git Remote**: `git@github.com:HarshKumarSaw/mbbs-library.git`
- **Live Website URL**: `https://harshkumarsaw.github.io/mbbs-library/` (once Pages is enabled)

---

## Detailed Chronological Log

### Session 1: Project Architecture & Construction (Nov 6, 2026 ~17:24 - 17:46 UTC)
1. **Environment Setup & Tool Discovery**:
   - Evaluated Termux environment capabilities.
   - Installed `git` (v2.56.0) and `busybox` (v1.38.0).
2. **Directory & Asset Structure**:
   - Created organized directory layout:
     ```
     mbbs-resource-library/
     ├── index.html                   # Central library portal with search & filters
     ├── anatomy.html                 # Dedicated Anatomy department portal
     ├── physiology.html              # Dedicated Physiology department portal
     ├── biochemistry.html            # Dedicated Biochemistry department portal
     ├── 404.html                     # Fallback 404 page for GitHub Pages
     ├── .nojekyll                    # Ensures GitHub Pages serves static files directly
     ├── README.md                    # Deployment and maintenance guide
     ├── PROJECT_LOG.md               # Continuous project progress log
     ├── css/
     │   └── style.css                # Clean white & navy-blue responsive design system
     ├── js/
     │   ├── app.js                   # Instant search engine, category filter, modal PDF reader
     │   └── data.js                  # Centralized client-side resource store
     ├── assets/
     │   └── docs/                    # Organized PDF document repository
     │       ├── anatomy/             # Notes, assignments, SDLs, practicals, exam banks
     │       ├── physiology/          # Wiggers diagrams, ABG cases, hematology SOPs
     │       └── biochemistry/        # Metabolic pathways, inborn errors, lab manuals
     └── scripts/
         └── generate_sample_pdfs.sh  # Script to generate valid starter PDFs
     ```
3. **Frontend & Design System**:
   - Built modern **Navy Blue & Crisp White** design (`#0a192f`, `#1e3a8a`, `#2563eb`, `#ffffff`).
   - Implemented responsive mobile drawer navigation and touch-scrollable category pills.
   - Built dual-action PDF viewer modal (inline reading + new tab + direct download).
   - Designed 5-tier categorization: Notes, Assignments, SDLs, Practicals, and Other Resources.
4. **Starter Resources & PDF Generation**:
   - Generated 18 valid starter medical PDF resources across Anatomy, Physiology, and Biochemistry.
   - Populated `js/data.js` with comprehensive metadata (CBME codes, topics, file sizes, tags).
5. **Local Verification**:
   - Tested web server with `busybox httpd -p 18080`.
   - Verified HTTP 200 responses across all HTML, CSS, JS, and PDF files.
6. **Git Initialization**:
   - Initialized git repository on branch `main`.

---

### Session 2: GitHub Repository Setup & Push (Nov 6, 2026 ~18:03 - 18:22 UTC)
1. **SSH Authentication Verification**:
   - Confirmed SSH authentication as user **`HarshKumarSaw`**.
2. **Commit Attribution Update**:
   - Re-attributed commits to `HarshKumarSaw <harshsaw01@gmail.com>`.
3. **Remote Configuration**:
   - Configured `origin` remote: `git@github.com:HarshKumarSaw/mbbs-library.git`.
   - Set up SSH command with `core.sshCommand = "ssh -o StrictHostKeyChecking=accept-new"`.
4. **Code Push**:
   - Executed `git push -u origin main`.
   - Successfully uploaded 42 objects, created `main` branch tracking `origin/main`.
5. **Next Step**:
   - Enable GitHub Pages under Repository Settings -> Pages (Source: `main`, folder `/root`).

### Auto-Sync from Phone: 2026-11-06 18:36:45 UTC
- **New Files Uploaded**: 2
- Anatomy Diagrams.pdf (Anatomy / Practicals)
- Physiology Assignment.pdf (Physiology / Assignments)

### Auto-Sync from Phone: 2026-11-06 18:40:19 UTC
- **New Files Uploaded**: 1
- Histology.pdf (Anatomy / Other)

### Auto-Sync & Organization: 2026-11-06 18:43:27 UTC
- **Phone Organization**: Organized 2 unorganized files into subject folders
- **New Files Uploaded to Site**: 0

### Auto-Sync & Organization: 2026-11-06 18:43:54 UTC
- **Phone Organization**: Organized 1 unorganized files into subject folders
- **New Files Uploaded to Site**: 1
- Biochemistry Enzymes Notes.pdf (Biochemistry / Notes)

### Auto-Sync & Curriculum Organization: 2026-11-06 18:49:52 UTC
- **Phone Organization**: Organized 1 file(s) into 1st Year MBBS subject & subdiscipline folders
- **New Files Uploaded to Site**: 1
- Anatomy SDL.pdf (Anatomy / Sdls)

### Auto-Sync & Dynamic Folder Sync: 2026-11-06 18:58:37 UTC
- **Phone Organization**: Organized 0 file(s) on phone
- **New Files Uploaded to Site**: 2
- Histology.pdf (Anatomy / Histology)
- ECG Cardiac Project.pdf (Physiology / Project)

### Auto-Sync & Dynamic Folder Sync: 2026-11-06 18:59:16 UTC
- **Phone Organization**: Organized 0 file(s) on phone
- **New Files Uploaded to Site**: 1
- ECG Cardiac Project.pdf [updated file]

### Auto-Sync & Dynamic Folder Sync: 2026-11-06 19:01:22 UTC
- **Phone Organization**: Organized 2 file(s) on phone
- **New Files Uploaded to Site**: 2
- Physiology Project.pdf (Physiology / Other)
- Physiology Practical.pdf (Physiology / Other)

### Auto-Sync & Version Deduplication: 2026-11-06 19:07:36 UTC
- **Phone Deduplication**: Resolved 1 version duplicate(s)
- **Phone Organization**: Organized 0 file(s) on phone
- **Files Uploaded / Updated**: 1
- Anatomy Diagrams.pdf [updated with latest version]

### Auto-Sync & Version Deduplication: 2026-11-06 19:08:10 UTC
- **Phone Deduplication**: Resolved 0 version duplicate(s)
- **Phone Organization**: Organized 0 file(s) on phone
- **Files Uploaded / Updated**: 1
- Anatomy Diagrams.pdf [updated with latest version]

### Auto-Sync & Version Deduplication: 2026-11-06 19:09:59 UTC
- **Phone Deduplication**: Resolved 1 version duplicate(s)
- **Phone Organization**: Organized 1 file(s) on phone
- **Files Uploaded / Updated**: 1
- Biochemistry Practical.pdf (Biochemistry / Other)

### Auto-Sync & Version Deduplication: 2026-11-06 19:13:31 UTC
- **Phone Deduplication**: Resolved 1 version duplicate(s)
- **Phone Organization**: Organized 1 file(s) on phone
- **Files Uploaded / Updated**: 1
- Anatomy try.pdf (Anatomy / Other)

### Auto-Sync & Version Deduplication: 2026-11-06 19:26:24 UTC
- **Phone Deduplication**: Resolved 0 version duplicate(s)
- **Phone Organization**: Organized 1 file(s) on phone
- **Files Uploaded / Updated**: 1
- Physiology Homework.pdf (Physiology / Other)

---

### Session 5: Creator Masterclass Visual Redesign & Mobile-First Overhaul (Nov 6, 2026 ~19:20 - 19:27 UTC)
1. **User Requirement**:
   - Replaced institutional government look with an artistic, vibrant, creator masterclass aesthetic (Ali Abdaal / Notion style).
   - Strict mobile-first design tailored for smartphone touch screens and thumb interaction.
2. **Design System & Typography Overhaul (`css/style.css`)**:
   - Switched to Google Fonts: **`Outfit`** (display, headlines, pills) and **`Plus Jakarta Sans`** (body, high readability).
   - Canvas background: Warm porcelain tone (`#FAF8F5`) instead of rigid dark navy.
   - Vibrant color palette & gradients: Coral Sunrise (`#FF6B6B`), Electric Lavender (`#7950F2`), Mint Fresh (`#20C997`), Sunshine Amber (`#FD79A8`).
   - Tactile mobile cards: Rounded corners (`border-radius: 20px`), subtle elevation shadows, generous 48px touch targets.
   - Mobile-first horizontal scroll tracks: Subject and category filter tracks swipe smoothly with touch scroll-snap (`scrollbar-width: none`).
   - Mobile bottom-sheet PDF modal: Full-height sheet sliding up smoothly with quick 'External' and 'Save' actions.
3. **Template Modernization**:
   - Updated `index.html`: Artistic gradient headline, 1-tap quick search chips (`🔬 Histology`, `🫀 Cardiac Cycle`, `🧠 Cranial Nerves`, `🧪 Enzyme Kinetics`, `💡 SDLs`, `🎯 Projects`), floating stats capsules, department showcase cards.
   - Updated `anatomy.html`, `physiology.html`, and `biochemistry.html`: Shared new glassmorphism navbar, department gradient themes, quick search chips, sticky filter pill bar, and bottom-sheet reader modal.
4. **Interactive Logic Enhancement (`js/app.js`)**:
   - Wired 1-tap `.quick-chip` event listeners to instantly trigger keyword search and smooth scroll down to the catalog.
   - Dynamic subject & category discovery remains fully intact.
5. **Verification & Deployment**:
   - Tested HTTP 200 responses across all static HTML, CSS, JS endpoints via BusyBox HTTP server.
   - Verified that automated phone sync (`mbbs-sync`) seamlessly syncs phone files without conflicting with the new styling.
   - Committed and pushed changes to GitHub `origin/main`. Live at: `https://harshkumarsaw.github.io/mbbs-library/`

### Auto-Sync & Version Deduplication: 2026-11-06 19:36:17 UTC
- **Phone Deduplication**: Resolved 0 version duplicate(s)
- **Phone Organization**: Organized 0 file(s) on phone
- **Files Uploaded / Updated**: 0

---

### Session 6: Ali Abdaal Minimalist & Uncrowded Mobile-First Transformation (Nov 6, 2026 ~19:30 - 19:37 UTC)
1. **User Requirement & Critique**:
   - Previous attempt still felt too small and crowded on phones.
   - Explicitly requested the aesthetic and spacing of **[https://aliabdaal.com/](https://aliabdaal.com/)**.
2. **Root Cause Analysis**:
   - Small font sizes (`0.72rem` - `0.88rem` / 11.5px - 14px) made text look miniature on mobile.
   - Visual clutter: Multi-level badges, subject codes, multiple hashtags (`#Thorax #Heart`), and crowded stat boxes crammed into narrow mobile viewports.
3. **Ali Abdaal Design Principles Implemented**:
   - **Signature Highlighter Effect**: Built CSS `.hero-highlighter` with warm marker pen highlights (`#FDE047` yellow, coral, purple, mint).
   - **Big, Confident Typography**: Base font 16px/17px, card titles 22px-24px, hero title 38px on mobile, relaxed line height (1.65).
   - **Breathable Single-Column Mobile Cards**:
     - 1 column on phones (<768px) with 24px padding and 24px rounded corners (`--radius-card: 24px`).
     - Clear visual hierarchy: Subject badge (e.g. `🦴 Anatomy`) + Category badge ➔ Large bold title ➔ Relaxed description ➔ Clean single-line meta (`📄 Pages • 💾 Size • 📅 Year`).
     - Large thumb-friendly 52px primary action button ("Read PDF ➔") + secondary download icon button.
     - Stripped out unnecessary clutter like dense hashtag clouds.
   - **Generous Touch Targets & Spacious Controls**:
     - 60px thumb-first search bar with large 16px input and search icon.
     - 48px high filter pill buttons with comfortable padding (`0.65rem 1.35rem`) and smooth horizontal momentum scrolling.
     - 46px topic chips with emojis (`🔬 Histology`, `🫀 Cardiac Cycle`, `🧠 Cranial Nerves`, `🧪 Enzyme Kinetics`, `💡 SDLs`).
   - **Streamlined Hero & Header**:
     - Clean single-line announcement ribbon and single-line stats trust ribbon (`📚 24 Master Documents • ⚡ Instant PDF Reader • 📱 Mobile Synced`).
4. **Verification & Deployment**:
   - Tested HTTP 200 on all endpoints via BusyBox HTTP server.
   - Verified that automated phone sync (`mbbs-sync`) pushed live to GitHub Pages.
   - Live URL: `https://harshkumarsaw.github.io/mbbs-library/`

### Auto-Sync & Version Deduplication: 2026-11-06 19:46:20 UTC
- **Phone Deduplication**: Resolved 0 version duplicate(s)
- **Phone Organization**: Organized 0 file(s) on phone
- **Files Uploaded / Updated**: 0

---

### Session 7: Strict Mobile-First Responsive Architecture Overhaul (Nov 6, 2026 ~19:40 - 19:47 UTC)
1. **User Requirement**:
   - Rebuild layout strictly from the mobile viewport up (360px–430px) rather than scaling down desktop components.
   - True single-column layout on mobile with full-width cards, vertical stacking of subject cards and study resources.
   - Fix search input cramping on narrow phones, touch-friendly filters, and compact navigation.
   - Eliminate horizontal scrolling, overflowing components, and awkward wrapping.
   - Clean multi-column grids scaling smoothly on tablets (768px) and desktop (1024px+).
2. **Mobile-First CSS Architecture (`css/style.css`)**:
   - **Boundary Enforcement**: Set `html, body { width: 100%; max-width: 100%; overflow-x: hidden; }` to eliminate any horizontal page wobble.
   - **Mobile Padding**: Standardized container mobile padding at `1rem` (16px), providing optimal usable width (328px on 360px, 358px on 390px, 398px on 430px).
   - **Vertical Stacking**:
     - `.subject-cards-grid`: Flex column on mobile (<768px); 3-column grid on desktop.
     - `.resources-grid`: Flex column on mobile (<768px); 2-column grid on tablet; 3-column grid on desktop.
     - `.guidelines-grid`: Flex column on mobile (<768px); 3-column grid on desktop.
   - **Search Experience**:
     - Mobile (<640px): Full-width search input with magnifying glass and clear button; "Find PDF" button hidden on small screens because typing live-filters in real-time. Desktop (>=640px) displays full button.
   - **Touch Controls**:
     - Quick chips: Smooth horizontal touch carousel on mobile; wrapped on desktop.
     - Filter toolbar: Sticky top with blur, 42px touch-friendly pills with hidden scrollbars.
     - Resource cards: Full width on mobile with 48px high "Read PDF" button and 48px download action.
   - **Responsive Stats**:
     - Mobile: Clean 3-column capsule dashboard with stacked numbers/emojis and labels.
     - Desktop: Inline flex ribbon with bullet dividers.
3. **Template Synchronization**:
   - Updated `index.html`, `anatomy.html`, `physiology.html`, and `biochemistry.html` to share the compact header and responsive stats markup.
4. **Verification**:
   - Tested HTTP 200 on all static endpoints.
   - Verified that automated phone sync (`mbbs-sync`) deployed live to GitHub Pages.
   - Live URL: `https://harshkumarsaw.github.io/mbbs-library/`

### Auto-Sync & Version Deduplication: 2026-11-06 19:57:09 UTC
- **Phone Deduplication**: Resolved 0 version duplicate(s)
- **Phone Organization**: Organized 0 file(s) on phone
- **Files Uploaded / Updated**: 0

---

### Session 8: Distraction-Free Content Cleanup & Instant Access Optimization (Nov 6, 2026 ~19:52 - 19:58 UTC)
1. **User Requirement**:
   - Clean up website by removing unnecessary introductory content, bloated headings, statistics, and decorative cards from the top.
   - Remove promotional sections, study guideline cards, and repeated info from the bottom.
   - Keep only essential header, compact title, and search/filter controls.
   - Make actual study resources the main focus, immediately visible on screen upon opening the site.
2. **Top Content Stripped & Streamlined**:
   - Removed `<aside class="top-bar">` announcement banner across all pages.
   - Removed bloated introductory paragraphs and multi-level heading tags.
   - Removed redundant statistics capsules.
   - Removed the entire `<section class="subjects-overview">` with 3 oversized department cards (since sticky filter pills already provide 1-tap subject switching without page clutter).
   - Replaced with a compact, minimal `.top-section` featuring a focused title, full-width search bar, and 1-tap quick chips.
3. **Bottom Content Stripped & Streamlined**:
   - Removed `<section class="info-section">` (the entire 3-card guidelines/promotional section).
   - Replaced bloated promotional footer with a minimal, clean, 1-line footer (`© 2026 Harsh Kumar Saw • 1st Year MBBS Library • GitHub`).
4. **Subpage Harmonization**:
   - Streamlined `anatomy.html`, `physiology.html`, and `biochemistry.html` identically.
   - Users on mobile and desktop now see the study catalog immediately within the first viewport!
5. **Verification & Deployment**:
   - All PDFs, search filtering, category pill discovery, and mobile modal bottom-sheets verified intact.
   - Deployed live to GitHub Pages: `https://harshkumarsaw.github.io/mbbs-library/`

### Two-Way Auto-Sync & Deletion: 2026-11-06 20:12:16 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 19
- **Total In-Sync Files**: 28

### Two-Way Auto-Sync & Deletion: 2026-11-06 20:12:58 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 1 file(s)
  - Anatomy/Anatomy Try.pdf (deleted from phone)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 27

### Two-Way Auto-Sync & Deletion: 2026-11-06 20:15:33 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 1 file(s)
  - assets/docs/anatomy/histology.pdf (cleaned obsolete duplicate)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 27

### Two-Way Auto-Sync & Deletion: 2026-11-06 20:19:57 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 19 file(s)
  - Anatomy/Anatomy Viva Question Bank.pdf (deleted from phone)
  - Anatomy/Brachial Plexus Notes.pdf (deleted from phone)
  - Anatomy/Cranial Nerves Summary.pdf (deleted from phone)
  - Anatomy/Gross Dissection Manual.pdf (deleted from phone)
  - Anatomy/Histology Workbook Assignment.pdf (deleted from phone)
  - Anatomy/Inguinal Canal Sdl.pdf (deleted from phone)
  - Biochemistry/Carbohydrate Metabolism Notes.pdf (deleted from phone)
  - Biochemistry/Clinical Biochem Manual.pdf (deleted from phone)
  - Biochemistry/Clinical Chemistry Cheat Sheet.pdf (deleted from phone)
  - Biochemistry/Enzyme Kinetics Notes.pdf (deleted from phone)
  - Biochemistry/Inborn Errors Assignment.pdf (deleted from phone)
  - Biochemistry/Vitamin Deficiencies Sdl.pdf (deleted from phone)
  - Physiology/Action Potential Notes.pdf (deleted from phone)
  - Physiology/Cardiac Cycle Ecg Notes.pdf (deleted from phone)
  - Physiology/Hematology Practical Manual.pdf (deleted from phone)
  - Physiology/Hypoxia Altitude Sdl.pdf (deleted from phone)
  - Physiology/Normal Lab Values Reference.pdf (deleted from phone)
  - Physiology/Project/ECG Cardiac Project.pdf (deleted from phone)
  - Physiology/Respiratory Cases Assignment.pdf (deleted from phone)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-06 20:30:05 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-07 02:25:18 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-07 03:09:23 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-07 04:59:53 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-07 05:14:46 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-07 05:33:04 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-07 07:19:20 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 1
  - Anatomy Diagrams.pdf (Anatomy / Other)
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 9

### Two-Way Auto-Sync & Deletion: 2026-11-07 07:21:03 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 1
  - Anatomy Diagrams.pdf (Anatomy / Diagrams)
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 10

### Two-Way Auto-Sync & Deletion: 2026-11-07 07:36:40 UTC
- **Phone Deduplication**: Resolved 1 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-07 07:38:58 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 1
  - Physiology Notes.pdf (Physiology / Notes)
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 9

### Two-Way Auto-Sync & Deletion: 2026-11-07 07:40:42 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 1 file(s)
  - Physiology/Notes/Physiology Notes.pdf (deleted from phone)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-07 07:46:51 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 1
  - Anatomy Diagrams.pdf [updated with latest version]
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-07 07:49:14 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 1
  - Anatomy Diagrams.pdf [updated with latest version]
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-07 08:31:01 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-07 08:48:26 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-07 12:12:40 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-07 13:30:59 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-07 14:02:55 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-07 17:48:48 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-07 18:42:05 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-07 19:16:05 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-07 19:36:49 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-08 01:12:49 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-08 01:40:20 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-08 01:50:43 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 2
  - Anatomy Notes Custom.pdf (Anatomy / Mycustomfolder)
  - Physiology TestRoot.pdf (Physiology / Testroot)
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 10

### Two-Way Auto-Sync & Deletion: 2026-11-08 01:51:28 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 2 file(s)
  - Anatomy/MyCustomFolder/Anatomy Notes Custom.pdf (deleted from phone)
  - Physiology/Testroot/Physiology TestRoot.pdf (deleted from phone)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 8

### Two-Way Auto-Sync & Deletion: 2026-11-08 02:30:05 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 1
  - Anatomy Notes Johari.pdf (Anatomy / Notes)
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 9

### Two-Way Auto-Sync & Deletion: 2026-11-08 03:06:56 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 9

### Two-Way Auto-Sync & Deletion: 2026-11-08 03:27:28 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 9

### Two-Way Auto-Sync & Deletion: 2026-11-08 03:47:51 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 9

### Two-Way Auto-Sync & Deletion: 2026-11-08 03:50:50 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 9

### Two-Way Auto-Sync & Deletion: 2026-11-08 04:00:53 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 9

### Two-Way Auto-Sync & Deletion: 2026-11-08 04:09:28 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 9

### Two-Way Auto-Sync & Deletion: 2026-11-08 04:27:39 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 9

### Two-Way Auto-Sync & Deletion: 2026-11-08 04:35:01 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 9

### Two-Way Auto-Sync & Deletion: 2026-11-08 04:46:49 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 9

### Two-Way Auto-Sync & Deletion: 2026-11-08 04:54:09 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 9

### Two-Way Auto-Sync & Deletion: 2026-11-08 05:52:13 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 9

### Two-Way Auto-Sync & Deletion: 2026-11-08 06:16:51 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 9

### Two-Way Auto-Sync & Deletion: 2026-11-08 06:50:46 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 9

### Two-Way Auto-Sync & Deletion: 2026-11-08 07:11:37 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 9

### Two-Way Auto-Sync & Deletion: 2026-11-08 07:18:04 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 9

### Two-Way Auto-Sync & Deletion: 2026-11-08 07:48:07 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 3
  - General Anatomy Notes Johari.pdf (Anatomy / Notes)
  - ANATOMY IMP TOPICS CHAPTER WISE - JOHARI MBBS.pdf (Anatomy / Other)
  - REASONING - UPPER LIMB ANATOMY - JOHARI MBBS.pdf (Anatomy / Other)
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 12

### Two-Way Auto-Sync & Deletion: 2026-11-08 07:53:46 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 8
  - upper limb johari paid .pdf (Anatomy / Notes)
  - thorax johari paid .pdf (Anatomy / Notes)
  - lower limb johari paid .pdf (Anatomy / Notes)
  - head and neck johari paid.pdf (Anatomy / Notes)
  - abdomen pelvis johari paid.pdf (Anatomy / Notes)
  - embryology johari paid.pdf (Anatomy / Notes)
  - general anat johari paid .pdf (Anatomy / Notes)
  - neuro johari paid .pdf (Anatomy / Notes)
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 20

### Two-Way Auto-Sync & Deletion: 2026-11-08 08:23:03 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 20

### Performance & Lazy Loading Enhancement: 2026-11-08 10:07:00 UTC
- **Infinite Scroll & Lazy Loading**: Implemented IntersectionObserver-driven batch card rendering (batch size: 8) for instant initial page paints.
- **Dynamic DOM Rendering**: Replaced heavy monolithic innerHTML injection with smooth insertAdjacentHTML chunking as user scrolls.
- **Progress Counter**: Results info bar dynamically shows `Showing X of Y study resources • scroll for more` up to `Showing all Y MBBS study resources`.
- **Loading & End UI**: Added subtle ivory/navy spinner indicator and end-of-catalog badge with fallback Load More button.
- **Event Delegation**: Centralized card event handling onto resources-grid container, optimizing memory and interaction speed on mobile devices.

### Two-Way Auto-Sync & Deletion: 2026-11-08 10:11:58 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 1
  - Anatomy Diagrams.pdf [updated with latest version]
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 20

### UI Refinement: 2026-11-08 10:22:00 UTC
- **Clean End of Results**: Removed end-of-catalog badge. Once all documents are loaded, the grid seamlessly transitions directly to the footer with zero artificial indicators or extra spacing.

### UI Fix: 2026-11-08 10:41:00 UTC
- **Resolved Duplicate Search Close Buttons**: Disabled the native browser `::-webkit-search-cancel-button` so WebKit/Chromium no longer renders a duplicate small 'x' next to the custom clear button.
- **Enhanced Search Clear Button**: Replaced unicode text '✕' with a crisp, centered SVG vector icon, added Escape key clearing, and improved touch alignment.

### PageSpeed & Performance Architecture Overhaul: 2026-11-08 12:00:00 UTC
- **Dynamic On-Demand PDF.js Loading (Priority 1)**:
  - Removed static render-blocking `<script src="js/vendor/pdf.min.js"></script>` (~313 KB) from initial page load on `index.html`, `anatomy.html`, `physiology.html`, and `biochemistry.html`.
  - Implemented `ensurePdfJsLoaded()` dynamic loader in `js/app.js` with singleton promise caching and Web Worker assignment (`pdf.worker.min.js`).
  - Added zero-latency predictive preloading on `pointerover` of any `[data-action="view"]` / "Read Online" trigger.
  - Fully preserved all PDF.js streaming options (`rangeChunkSize: 65536`, `disableAutoFetch: true`, `disableStream: true`, progressive progress bar, single and continuous scroll modes).
- **Self-Hosted Variable WOFF2 Fonts (Priority 2)**:
  - Eliminated external render-blocking Google Fonts stylesheets (`fonts.googleapis.com` and `fonts.gstatic.com`).
  - Downloaded modern variable WOFF2 fonts to `assets/fonts/outfit.woff2` (32 KB, weights 500-900) and `assets/fonts/plus-jakarta-sans.woff2` (27 KB, weights 400-800).
  - Replaced `@import` with `@font-face` definitions enforcing `font-display: swap` in `css/style.css`.
  - Added `<link rel="preload" as="font" type="font/woff2" crossorigin>` in `<head>` across all 5 HTML files (`index.html`, `anatomy.html`, `physiology.html`, `biochemistry.html`, `404.html`) for instant text rendering without FOIT.
- **Production Asset Minification Pipeline (Priority 3)**:
  - Created automated build tool `scripts/minify.py` using `rcssmin` and `rjsmin`.
  - Generated minified distribution bundles `css/style.min.css` (64.5 KB, 26.9% saved) and `js/app.min.js` (60.0 KB, 27.3% saved).
  - Kept complete, readable, documented original source files in `css/style.css` and `js/app.js`.
  - Updated `scripts/sync_from_phone.sh` to automatically run `minify.py` and update cache-busting query hashes `?v=[timestamp]` on every phone sync.
- **Accessibility & Heading Hierarchy Compliance (Priority 4)**:
  - Fixed `.lazy-scroll-hint` contrast ratio from ~3.2:1 (`--text-tertiary`) to ~5.8:1 (`--text-muted`), exceeding WCAG AA requirements on `#FAF8F4` ivory canvas.
  - Resolved duplicate `h1` headings: Converted navbar logo title `<h1>` to `<span class="brand-title">` styled identically via `.brand-text .brand-title`.
  - Fixed heading sequence: Added `<h2 class="sr-only">` curriculum section headers so resource cards (`<h3>`) follow directly after `<h2>` with zero skipped heading levels; converted noscript and modal headers to `<h2>`.
- **Reflow & Layout Thrashing Elimination (Priority 5)**:
  - Decoupled `applyMobileZoom()` style mutations from viewport `getBoundingClientRect()` scans using `requestAnimationFrame`.
  - Throttled touch/pointer drag updates in bottom-sheet dismiss listener via `requestAnimationFrame` and cancellation handling.
- **Image Optimization & GitHub Pages Caching (Priority 6)**:
  - Verified WebP picture element with high fetch priority, explicit dimensions, and async decoding for navbar brand logo.
  - Synchronized cache-busting version timestamps across all HTML pages.

### Two-Way Auto-Sync & Deletion: 2026-11-08 13:32:58 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 1
  - AK Jain Physiology.pdf (Physiology / Books)
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 21

### SteadyLink Cloud Storage & Zero-Bloat Architecture Migration: 2026-11-08 18:05:00 UTC
- **Cloud PDF Migration**:
  - Migrated all library PDFs from local Git storage to **SteadyLink Cloud Storage & Global CDN** (`https://steadylink.io`).
  - Successfully uploaded all 20 active medical documents to SteadyLink's permanent CDN endpoints (`https://cdn.steadylink.io/a/{asset_id}`).
  - Built persistent manifest `steadylink_manifest.json` indexing all uploaded assets and their metadata.
- **Git Binary Elimination**:
  - Removed all 33 binary `.pdf` files from Git tracking and working tree.
  - Added `.gitignore` permanently blocking `*.pdf` and `assets/docs/`.
  - Repository source footprint reduced to **~2.8 MB**, eliminating GitHub's 100 MB per-file limit and preventing repository size growth.
- **Client-Side Data & Reader Optimization**:
  - Updated `js/data.js` so 100% of resources point to their SteadyLink CDN URL (`0` local paths remaining).
  - Enhanced `js/app.js` and `js/app.min.js`: clicking "Read PDF" launches external CDN resources directly in the browser's native hardware-accelerated reader via `window.open(..., '_blank')`, avoiding third-party CORS limitations while delivering instant loading and pinch-to-zoom.
- **Automated Cloud Sync Engine**:
  - Created `scripts/migrate_to_steadylink.py` using robust curl streaming PUT upload with retry and backoff logic.
  - Refactored `scripts/sync_from_phone.sh` to integrate directly with SteadyLink API for any new documents added to the phone, keeping the Git repository strictly text/code only.
- **Deployment**:
  - Rebuilt production minified CSS and JavaScript bundles with `scripts/minify.py`.
  - Pushed commit `f258332` to `origin/main` and verified live on GitHub Pages (`https://harshkumarsaw.github.io/mbbs-library/`).

### Two-Way Auto-Sync & Deletion: 2026-11-08 18:15:06 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 20

### Direct Device Download & In-App Document Reading: 2026-11-08 19:00:00 UTC
- **Direct Device Download Implementation**:
  - Implemented `triggerDirectDownload(id)` in `js/app.js` and `js/app.min.js`.
  - Configured download buttons on all cards and in the modal to point to direct attachment endpoints with `Content-Disposition: attachment`.
  - Added GitHub Release asset synchronization workflow `.github/workflows/sync-release-assets.yml` for automated release attachment distribution.
- **In-App Document Reader**:
  - Removed disruptive `window.open` navigation from `openPdfModal`.
  - Embedded in-app viewer within `DOM.pdfViewerContainer` for instant, seamless document reading without leaving the web application.
  - Maintained full toolbar, breadcrumbs, and drag-down-to-dismiss bottom sheet controls.
- **Deployment**:
  - Rebuilt production minified CSS and JavaScript bundles.
  - Pushed commit `04f4d87` to `origin/main` and verified live on GitHub Pages.

### Two-Way Auto-Sync & Deletion: 2026-11-09 06:10:09 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 20

### Large PDF (>95MB) GitHub Releases Pipeline & Visual Quality Preservation: 2026-11-09 06:55:00 UTC
- **Quality Preservation Guard in Sync Engine**:
  - Replaced aggressive secondary downsampling pass (`gs` at 95 DPI) in `scripts/sync_from_phone.sh` with a smart routing guard.
  - If a document exceeds 95MB after the initial 130 DPI downsampling and linearization pass, it retains full 130 DPI resolution and Fast Web View linearization instead of suffering image degradation.
- **Direct GitHub Releases Upload Route**:
  - Added `upload_large_pdf_to_github_release()` in `scripts/migrate_to_steadylink.py` to route >95MB files directly to GitHub Releases (`v1.0.0-assets`).
  - Automatically updates `steadylink_manifest.json` with `storage: "github-release"` and `is_large_file: true`.
  - Updated `sync_data_js()` to generate `js/data.js` entries with `isLargeFile: true` and direct GitHub Release download URLs.
  - Updated `.github/workflows/sync-release-assets.yml` to recognize and bypass SteadyLink fetching for `github-release` storage assets.
- **Client-Side UI Adaptation**:
  - In `js/app.js` and `js/app.min.js`: Rendered distinct `⚡ GitHub Release` meta pills and dedicated **"Direct Download"** action buttons for resources >95MB.
  - Intercepted modal viewer triggers on large files to directly initiate native device download via `triggerDirectDownload()`, safeguarding mobile browsers from Out-Of-Memory (OOM) WebWorker crashes.
  - Added clean styling in `css/style.css` and regenerated minified production bundles (`style.min.css`, `app.min.js`) via `scripts/minify.py`.

### Two-Way Auto-Sync & Deletion: 2026-11-09 07:11:02 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **Files Uploaded / Updated from Phone**: 0
- **Offline Files Seeded to Phone**: 0
- **Total In-Sync Files**: 21

### Two-Way Auto-Sync: 2026-11-09 07:55:20 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 21

### Two-Way Auto-Sync: 2026-11-09 08:06:16 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 21

### Two-Way Auto-Sync: 2026-11-09 08:31:03 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 21

### Two-Way Auto-Sync: 2026-11-09 08:40:50 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 21

### Two-Way Auto-Sync: 2026-11-09 10:10:03 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 21

### Two-Way Auto-Sync: 2026-11-09 10:14:37 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 21

### Two-Way Auto-Sync: 2026-11-09 10:14:52 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 21

### Two-Way Auto-Sync: 2026-11-09 10:18:04 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 21

### Two-Way Auto-Sync: 2026-11-09 10:47:13 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 21

### Two-Way Auto-Sync: 2026-11-09 10:56:29 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 21

### Two-Way Auto-Sync: 2026-11-09 11:18:14 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 21

### Two-Way Auto-Sync: 2026-11-09 11:37:20 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 22

### Two-Way Auto-Sync: 2026-11-09 11:41:45 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 23

### High-Resolution Open Graph & Twitter Card Social Sharing Infrastructure: 2026-11-09 12:15:00 UTC
- **Social Media Link Preview Overhaul**:
  - Generated professional, academic preview banner (`1200x630` px, 1.91:1 standard aspect ratio) formatted for WhatsApp, Telegram, Facebook, Twitter/X, and LinkedIn link unfurling.
  - Exported both `og-image.png` (high fidelity) and `og-image.jpg` (lightweight, rapid crawler loading) directly in web root.
- **Static HTML Source Metadata Synchronization**:
  - Implemented complete static Open Graph metadata across all site pages (`index.html`, `anatomy.html`, `physiology.html`, `biochemistry.html`, `404.html`):
    - `og:site_name`: "Harsh's Library"
    - `og:type`: "website"
    - `og:locale`: "en_IN"
    - `og:title`: Standard site title "Harsh's Library – MBBS Study Resources" and tailored department titles.
    - `og:description`: Standard site description "A free collection of MBBS study materials, notes, textbooks and PDFs, organised for easy access." and subject-specific descriptions.
    - `og:url`: Absolute canonical page URLs on GitHub Pages.
    - `og:image` & `og:image:secure_url`: `https://harshkumarsaw.github.io/mbbs-library/og-image.png`
    - `og:image:type`, `og:image:width` (1200), `og:image:height` (630), and accessible `og:image:alt`.
  - Added Twitter Card metadata with `twitter:card` set to `summary_large_image` for large rich media cards.
  - Synchronized Schema.org JSON-LD structured data (`WebSite`, `CollectionPage`, `MedicalWebPage`) with matching banner image and descriptions.

### WhatsApp Link Preview Resolution & Asset Optimization: 2026-11-09 12:35:00 UTC
- **Root Cause Identified**:
  - Live GitHub Pages `og-image.png` was 828.7 KB, well above WhatsApp's strict 300 KB crawler payload cutoff, causing WhatsApp to drop preview image downloads.
  - Stale preview caching on WhatsApp crawler servers persisted previous failed attempts.
- **Fixes Applied**:
  - Optimized `og-image.png` from 828.7 KB down to 154 KB (well under the 600 KB & 300 KB limits) with visually lossless adaptive palette quantizing (PSNR ~39 dB).
  - Optimized `og-image.jpg` down to 118 KB at quality 92 (PSNR ~43 dB).
  - Added cache-busting query parameter `?v=2` across all `og:image`, `og:image:secure_url`, `<link rel="image_src">`, and `twitter:image` tags to invalidate stale crawler caches.
  - Added `prefix="og: https://ogp.me/ns#"` on `<html>` across all HTML pages for strict RDFa/OG compliance.
  - Added `<link rel="image_src">` fallback for legacy mobile/WhatsApp clients.
  - Explicitly whitelisted `facebookexternalhit`, `WhatsApp`, `Twitterbot`, and `TelegramBot` in `robots.txt`.

### Desktop Navbar & Hamburger Menu Architecture Redesign: 2026-11-09 12:48:00 UTC
- **User Requirement**:
  - Hamburger menu was missing in desktop view, and top navigation bar looked plain and unbalanced on wide displays.
  - Mobile view is working well and must remain 100% unchanged.
- **Root Cause**:
  - `@media (min-width: 860px)` explicitly had `.mobile-toggle { display: none; }` and `.nav-links` lacked reset rules for `opacity`, `visibility`, and `pointer-events`, rendering desktop navigation completely absent.
- **Implementation**:
  - **Mobile Preservation**: Retained 100% of existing mobile view styles (`< 860px`), including 42x42 square icon toggle and full-width drawer.
  - **Desktop Hamburger Menu Button**:
    - Re-enabled `.mobile-toggle` on desktop (`display: inline-flex !important;`) styled as a sleek `[ ☰ Menu ]` pill button (`border-radius: 9999px`, height 42px, padding `0 1.2rem`).
    - When open (`aria-expanded="true"`), smoothly transitions to active navy `[ ✕ Close ]` pill with 90° rotating SVG icon.
  - **Desktop Floating Dropdown Card**:
    - On screens `≥ 860px`, clicking the menu toggle opens a floating card (`position: absolute; right: 0; width: 280px; border-radius: 20px;`) with layered box-shadow and smooth entrance transition.
    - Department links feature hover animations, active states, and clean typography.
  - **Rebuilt Minified Bundles**:
    - Ran `scripts/minify.py` to regenerate `css/style.min.css` (26.7% size reduction).
    - Updated cache-busting CSS version query string to `?v=1794228460` across all 5 HTML files.

### Custom Link Preview Banner Integration (`og-preview.jpg`): 2026-11-09 13:12:00 UTC
- **User Request**:
  - Replaced preview image with user's custom uploaded asset `og-preview.jpg`.
- **Verification of Uploaded Asset**:
  - Verified `og-preview.jpg` dimensions: `1200x630` px (standard 1.91:1 aspect ratio).
  - Verified file size: `100,923` bytes (~98.6 KB) — well under WhatsApp's 300 KB / 600 KB limits.
  - Verified format: `image/jpeg`.
- **Metadata Update Across Website**:
  - Updated all 5 HTML documents (`index.html`, `anatomy.html`, `physiology.html`, `biochemistry.html`, `404.html`):
    - `og:image` & `og:image:secure_url`: `https://harshkumarsaw.github.io/mbbs-library/og-preview.jpg`
    - `og:image:type`: `image/jpeg`
    - `og:image:width`: `1200`, `og:image:height`: `630`
    - `<link rel="image_src">`: `https://harshkumarsaw.github.io/mbbs-library/og-preview.jpg`
    - `twitter:image`: `https://harshkumarsaw.github.io/mbbs-library/og-preview.jpg`
    - Schema.org JSON-LD structured data image: `https://harshkumarsaw.github.io/mbbs-library/og-preview.jpg`

### Large File Direct Download & Viewer Download Popup Fix: 2026-11-09 14:58:00 UTC
- **User Requirement**:
  - Remove disruptive Android Chrome popup ("Do you want to download viewer again?").
  - Stop external tab launches (`window.open`).
  - For long PDFs (>25MB), remove the "Read PDF" option and provide **only** the "Direct Download" option (identical to >100MB textbooks).
- **Implementation**:
  - **Direct Download for All >25MB Files**: Set `isLarge = Boolean(item.isLargeFile || item.storage === "github-release" || sizeMB > 25)`. Any file >25MB displays only the full-width "Direct Download" button on the card, triggering direct file download with zero modal or external tab opens.
  - **Eliminated "Download Viewer Again" Loop**:
    - Added `sandbox="allow-scripts allow-same-origin allow-forms allow-popups"` to the iframe to strictly block the browser from initiating unauthorized file downloads.
    - Switched to Google Drive's modern `drive.google.com/viewerng/viewer` endpoint.
    - Updated click delegation in `js/app.js` to prioritize `[data-action="download"], .btn-large-dl` before checking view triggers.
  - Rebuilt production minified bundles via `scripts/minify.py`.
  - Updated cache-busting version query string to `?v=1794236372` across all HTML files.

### Storage Architecture Optimization: GitHub Releases for >25MB Files & Universal Release Downloads: 2026-11-09 15:24:00 UTC
- **User Requirement**:
  - Determine optimal storage strategy for files >25MB vs SteadyLink.
  - Fix existing documents in SteadyLink >25MB by migrating them to GitHub Releases.
  - Update sync scripts to route all future files >25MB directly to GitHub Releases.
  - Ensure all download options across the site download from GitHub Releases regardless of file size.
- **Analysis & Architectural Decisions**:
  - SteadyLink CDN is optimized for in-app inline PDF previewing for documents ≤ 25MB.
  - For files >25MB, third-party mobile webviewers (e.g. Google Docs Viewer) fail or trigger memory crashes / download loops. Hence, files >25MB should only offer direct downloading.
  - GitHub Releases is superior for downloads: provides zero bandwidth quota limits, resumes broken downloads, serves proper `Content-Disposition: attachment`, and bypasses CDN rate limits.
  - Files ≤ 25MB: `fileUrl` points to SteadyLink CDN for fast in-modal viewing; `downloadUrl` points to GitHub Releases for resilient, unlimited downloads.
  - Files > 25MB: Both `fileUrl` and `downloadUrl` point to GitHub Releases with `isLargeFile: true` and `storage: "github-release"` (Direct Download only, no viewer).
- **Asset Migration & Verification**:
  - Verified 100% of all 23 documents exist in GitHub Release `v1.0.0-assets`.
  - Uploaded `diFiore Atlas of Histology.pdf` (41.3 MB) and `ak-jain-physiology-practical-manual_compress.pdf` (8.6 MB) to GitHub Releases.
  - Verified `Anatomy Notes Johari.pdf` (52.0 MB) already active in GitHub Releases.
  - Updated `steadylink_manifest.json` and `js/data.js` to mark `diFiore` and `Johari` as `github-release` storage with direct release download URLs.
- **Pipeline & Sync Automation Updates**:
  - `scripts/migrate_to_steadylink.py`: Lowered large document detection cutoff from 95MB to 25MB (`25 * 1024 * 1024`), automatically routing them to GitHub Releases `v1.0.0-assets`.
  - `scripts/sync_from_phone.sh`: Lowered asset guard cutoff from 95MB to 25MB (`26214400` bytes) to skip unnecessary secondary compression passes and route straight to release assets.
  - `.github/workflows/sync-release-assets.yml`: Lowered SteadyLink bypass threshold to 25MB to prevent redundant SteadyLink fetching in CI.
- **Cache-Busting & Bundle Verification**:
  - Updated cache-busting version query string to `?v=1794237536` across all HTML entry points.
  - Verified JS syntax and manifest integrity.

### Two-Way Auto-Sync: 2026-11-09 16:56:05 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 2
- **Total In-Sync Files**: 25

### Two-Way Auto-Sync: 2026-11-09 17:11:15 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 25

### Display Exact PDF Page Count & Update Date Icon: 2026-11-09 17:48:00 UTC
- **User Requirement**:
  - Replace the generic label `"Document"` / `"Textbook"` with the actual number of pages the PDF contains (e.g., `41 Pages`, `13 Pages`, `1156 Pages`).
  - Replace the tear-off calendar icon `📅` with the spiral calendar icon `🗓️` across all resource cards.
- **Implementation**:
  - **Automated Page Counting**:
    - Added `get_pdf_page_count()` in `scripts/migrate_to_steadylink.py` using `qpdf --show-npages` to automatically extract exact page counts for both newly added documents and existing records during auto-sync.
    - Updated all 24 resource records in `js/data.js` with their verified page counts (ranging from `3 Pages` for quick review notes up to `1156 Pages` for textbooks like AK Jain Physiology).
  - **Frontend UI & Card Rendering**:
    - Updated `createCardHtml()` in `js/app.js` to render `📄 ${pagesDisplay}` and `🗓️ ${formatResourceDate(item.date)}`.
    - Updated initial pre-rendered static fallback cards across `index.html`, `anatomy.html`, `physiology.html`, and `biochemistry.html` with exact page counts and `🗓️`.
  - **Asset Optimization & Cache Busting**:
    - Recompiled production minified bundle `js/app.min.js` via `scripts/minify.py`.
    - Updated cache-busting version query string to `?v=1794246441` across all HTML entry points.


### Two-Way Auto-Sync: 2026-11-09 17:30:41 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 24

### Progressive Web App (PWA) Implementation: 2026-11-09 18:42:00 UTC
- **Pre-Implementation Backup Point**:
  - Created Git Tag: `pre-pwa-backup` (`29cba520dab9b85d6b929dd8a67686f8f32f21e7`)
  - Created Git Backup Branch: `backup-pre-pwa`
  - Reversion Command: `git reset --hard pre-pwa-backup`
- **PWA Assets & Manifest**:
  - Generated high-resolution PWA icons:
    - `assets/icons/icon-192x192.png` (Standard 192×192)
    - `assets/icons/icon-512x512.png` (Standard 512×512)
    - `assets/icons/icon-maskable-192x192.png` (Maskable 192×192 with 15% safe padding)
    - `assets/icons/icon-maskable-512x512.png` (Maskable 512×512 with 15% safe padding)
  - Created `manifest.webmanifest` and `manifest.json` with standalone display mode, orientation `any`, theme color `#FAF8F4`, background color `#FAF8F4`, and department quick shortcuts.
- **Service Worker (`sw.js`)**:
  - Implemented smart offline & caching engine:
    - **Network-First with Cache Fallback** for HTML navigation pages (guarantees students immediately see updated notes whenever online, with offline fallback).
    - **Stale-While-Revalidate** for static assets (CSS, JS, Fonts, Icons) for instant 0ms app boot.
    - Automatic cache cleanup and skip-waiting lifecycle for zero-downtime silent updates.
- **Cross-Platform Install Prompts (`js/pwa.js` & `css/style.css`)**:
  - Integrated `beforeinstallprompt` and `appinstalled` listeners for Android/Chromium WebAPK.
  - Added native iOS Safari install guide modal with 3 simple visual steps.
  - Added install trigger buttons in navbar, mobile drawer, and footer.
  - Added floating bottom install banner with session-dismiss memory.
  - Wired into `index.html`, `anatomy.html`, `physiology.html`, `biochemistry.html`, and `404.html`.
- **Minification**:
  - Re-minified `css/style.min.css` (71.6 KB, 26.5% savings).

### Custom Anatomy Department Navbar Logo: 2026-11-10 04:45:00 UTC
- **User Requirement**:
  - Replace the bone emoji (`🦴`) emblem in `anatomy.html` navbar with the custom uploaded logo `logo-anatomy.png`.
- **Image Optimization & Multi-Format Generation**:
  - Preserved original 2048×2048 master artwork at `assets/icons/logo-anatomy-master.png`.
  - Created high-fidelity 256×256 production assets:
    - `logo-anatomy.webp` (16.6 KB, quality 95) for modern browsers.
    - `logo-anatomy.png` (70.1 KB) with transparent background and lossless Lanczos resampling.
    - Synchronized mirrors in `assets/icons/`.
- **HTML & Preload Integration (`anatomy.html`)**:
  - Replaced `<span>🦴</span>` with responsive `<picture>` container utilizing WebP source and fallback PNG at `46x46` px with `fetchpriority="high"`.
  - Added `<link rel="preload" as="image" href="logo-anatomy.webp" type="image/webp" fetchpriority="high">` to `<head>` for instantaneous rendering.
- **Styling & PWA Integration**:
  - Added border reset to `.brand-emblem-logo` in `css/style.css` and regenerated `css/style.min.css` (71.7 KB) via `scripts/minify.py`.
  - Updated Service Worker `sw.js` (bumped to cache `v1.0.3`) to precache `logo-anatomy.webp` and `logo-anatomy.png`.
  - Updated CSS cache-busting timestamp `?v=1794285701` across all HTML templates.


### Two-Way Auto-Sync: 2026-11-10 06:06:00 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 2
- **Total In-Sync Files**: 26

### Real-Time Upload Progress & ETA Engine for GitHub Releases & SteadyLink: 2026-11-10 06:15:00 UTC
- **User Requirement**:
  - Replace silent background uploads (`gh release upload`) with real-time feedback showing actual percentage, transfer speed, elapsed time, and ETA.
- **Implementation in `scripts/migrate_to_steadylink.py`**:
  - **`ProgressFileStream`**: Created custom chunked streaming reader calculating exact bytes transferred across network sockets without buffering large files in RAM.
  - **`render_upload_progress()`**: Built dynamic terminal progress bar (`⏳ [████░░░░] %3d%% (sent / total @ speed) • elapsed • ETA: Xs`) styled consistently with compression and git push indicators.
  - **Direct GitHub Releases Streaming**: Connected directly to GitHub Releases API endpoint (`https://uploads.github.com/repos/.../releases/{id}/assets`) with token auto-detection and asset clobber replacement.
  - **SteadyLink CDN Integration**: Applied `ProgressFileStream` streaming to `upload_single_pdf_curl` for full visibility during all library uploads.
  - **Fallback Safety**: Graceful fallback to `gh release upload` with unsuppressed terminal output if direct streaming is interrupted.

### Relative Timestamp ("Updated X hours ago") for Recent Documents (<24h): 2026-11-10 06:35:00 UTC
- **User Requirement**:
  - For any file uploaded or updated less than 24 hours ago, display a relative timestamp like "Updated (hours) hours ago" (or mins/just now) instead of only a static calendar date.
- **Frontend Implementation (`js/app.js` & `js/app.min.js`)**:
  - Implemented `formatResourceDateInfo(rawDate, rawUpdatedAt)`:
    - Calculates exact difference between current client time and resource `updatedAt` / `date`.
    - If `< 24 hours`: Renders dynamic relative text (`Updated just now`, `Updated X mins ago`, `Updated X hour(s) ago`).
    - Tooltip retains full calendar date (`Uploaded / Updated on DD MMM YYYY (Updated X hours ago)`).
    - If `≥ 24 hours`: Gracefully falls back to standard exact calendar date (`DD MMM YYYY`).
  - Added `.meta-recent` CSS styling in `css/style.css` and `css/style.min.css`:
    - Distinct, high-contrast forest emerald badge (`#065F46` on `#FAF8F4` ivory canvas, > 6.5:1 WCAG contrast) identifying freshly added study materials.
  - Bumped Service Worker cache to `v1.0.4` and updated cache-busting version query string to `?v=1794292214`.

### Two-Way Auto-Sync: 2026-11-10 07:02:23 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 26

### Two-Way Auto-Sync: 2026-11-10 08:14:09 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 8
- **Total In-Sync Files**: 34

### Google Tag Manager & Google Analytics (GA4) Integration: 2026-11-10 09:38:00 UTC
- **User Requirement**:
  - Integrate Google Analytics / Google Tag Manager tag (`GTM-PFL9BMBD`).
- **Implementation**:
  - Integrated asynchronous Google Tag Manager loader script and `dataLayer` / `gtag()` initialization in `<head>` across all 5 site pages:
    - `index.html` (Library Portal)
    - `anatomy.html` (Anatomy Department)
    - `physiology.html` (Physiology Department)
    - `biochemistry.html` (Biochemistry Department)
    - `404.html` (Error Fallback)
  - Added official Google Tag Manager `<noscript>` fallback iframe immediately following opening `<body>` tags.
  - Bumped Service Worker cache version in `sw.js` to `v1.0.5` to ensure returning visitors load the fresh HTML containing the analytics tag.

### OneSignal Web Push Notification Engine Integration: 2026-11-10 17:00:00 UTC
- **User Requirement**:
  - Implement zero-maintenance, zero-backend native Web Push notifications for students.
  - Zero complication for maintainer (no manual maintenance, automatic alert dispatch on new PDF syncs).
- **Implementation**:
  - **Credentials & API Authentication**:
    - Configured OneSignal App ID `54db441e-edff-4024-8e24-87bacea1d5fe` and App API Key (`os_v2_app_...`).
    - Verified connectivity with OneSignal v2 REST API endpoint (`https://api.onesignal.com/notifications`).
  - **Service Worker Integration**:
    - Embedded `importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js")` at the synchronous top level of `sw.js`.
    - Added root worker proxy `OneSignalSDKWorker.js` for OneSignal domain validators.
    - Added `OneSignalSDKWorker.js` and `js/push.js` to `RELATIVE_ASSETS` in `sw.js`.
    - Bumped Service Worker cache version to `harsh-library-v1.0.6`.
  - **Frontend Client Controller (`js/push.js`)**:
    - Added asynchronous OneSignal v16 loader via `OneSignalDeferred`.
    - Configured gentle medical-themed Slidedown prompt after 3s delay: *"Get instant notifications on your phone when new MBBS notes, books, and practical guides are uploaded."*
    - Added interactive `🔔 Get Alerts` / `🔔 Alerts Active` toggle buttons in header navigation bar and footer across `index.html`, `anatomy.html`, `physiology.html`, and `biochemistry.html`.
    - Styled with soft ivory/navy/emerald transitions in `css/style.css` and recompiled `css/style.min.css`.
  - **Zero-Maintenance Sync Integration (`scripts/sync_from_phone.sh`)**:
    - Added `send_onesignal_notification` hook to phone sync engine.
    - Whenever new study materials are detected and pushed to GitHub Pages, a push notification is automatically broadcast to all subscribed student phones with zero manual effort.
  - **Instant Push CLI Utility (`scripts/send_push.sh`)**:
    - Built standalone CLI helper script allowing the maintainer to dispatch custom notifications on-demand with: `./scripts/send_push.sh "Title" "Message"`.

### Fix GitHub Release Asset URLs (Vasudevan, BDC Vol 3 & 4, Cunningham, GK Pal): 2026-11-10 17:20:00 UTC
- **User Issue**:
  - Download error 404 reported for `DM Vasudevan Textbook of Biochemistry, 6th Ed`, `BDC Vol 3 & 4 (10th Ed)`, and other documents.
- **Root Cause**:
  - GitHub Releases automatically sanitizes asset filenames by replacing special characters (commas, ampersands, parentheses, single quotes) with dots (`.`).
  - `data.js` and `steadylink_manifest.json` stored URLs with unsanitized characters (e.g. `DM_Vasudevan..._,_6th_Ed.pdf` and `BDC_Vol_3_&_4_(10th_ed).PDF`), resulting in HTTP 404 on download.
- **Resolution**:
  - Audited all resources against actual release assets on GitHub.
  - Corrected mismatched download and preview URLs in `js/data.js` and `steadylink_manifest.json`:
    - `DM_Vasudevan_Textbook_of_Biochemistry_,_6th_Ed.pdf` -> `DM_Vasudevan_Textbook_of_Biochemistry_._6th_Ed.pdf`
    - `BDC_Vol_3_&_4_(10th_ed).PDF` -> `BDC_Vol_3_._4_.10th_ed.PDF`
    - `CUNNINGHAM’S_MANUAL_OF_PRACTICAL_ANATOMY_Volume-3.pdf` -> `CUNNINGHAM.S_MANUAL_OF_PRACTICAL_ANATOMY_Volume-3.pdf`
    - `CUNNINGHAM’S_MANUAL_OF_PRACTICAL_ANATOMY_Volume-2.pdf` -> `CUNNINGHAM.S_MANUAL_OF_PRACTICAL_ANATOMY_Volume-2.pdf`
    - `Cunningham’s_Manual_of_Practical_Anatomy_Volume_1_Upper_and_lower.pdf` -> `Cunningham.s_Manual_of_Practical_Anatomy_Volume_1_Upper_and_lower.pdf`
    - `GK_Pal_Physiology_(1st_Ed).pdf` -> `GK_Pal_Physiology_.1st_Ed.pdf`
    - `general_anat_johari_paid_.pdf` -> `general_anat_johari_paid.pdf`
  - Updated `scripts/migrate_to_steadylink.py` with `sanitize_github_asset_name()` to ensure all future uploads automatically conform to GitHub release naming conventions.
  - Bumped cache query strings across HTML entry points.



### Two-Way Auto-Sync: 2026-11-10 17:28:06 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 43

### Two-Way Auto-Sync: 2026-11-10 17:28:28 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 43

### Push Notification Bell UI Enhancements (Floating FAB & Header Quick Bell): 2026-11-10 17:35:00 UTC
- **User Issue**:
  - The notification bell was not visible on the website because navigation items were collapsed inside the drawer menu and initially hidden by CSS.
- **Resolution**:
  - Added a permanent **Floating Action Bell (FAB)** in the bottom-right corner (`.push-floating-bell`) on all pages with pulsing gold notification dot and smooth ivory/navy aesthetics.
  - Added a **Header Quick Bell** button (`.push-top-bell-btn`) directly in the top navigation bar beside the menu toggle for instant mobile and desktop access without opening menus.
  - Updated `.push-notify-trigger` to `display: inline-flex` by default so buttons appear immediately with zero delay.
  - Enhanced `js/push.js` to initialize click events immediately on DOM ready and preserve badge icons across state updates.
  - Recompiled `css/style.min.css` and bumped Service Worker cache to `v1.0.7`.

### Comprehensive URL Sanitization for Recent Uploads & Manifest Sync: 2026-11-10 17:41:00 UTC
- **User Issue**:
  - Download errors reported on recently uploaded documents (Yogesh Sontakke Embryology, Vishram Singh, Bajrang Notes) uploaded prior to the full sanitization engine rollout.
- **Root Cause**:
  - Auto-sync run at 17:28 UTC imported 9 newly synced documents with unsanitized release URLs and re-populated old unsanitized URLs from `steadylink_manifest.json`.
- **Resolution**:
  - Automatically audited all catalog entries against all 52 live GitHub Release assets.
  - Resolved all 6 remaining URL mismatches in `js/data.js` and `steadylink_manifest.json`:
    - `Yogesh Sontakke Textbook of Human Embryology (2018, CBS Publishers & Distributors)` -> Sanitized dots replacing commas/parens/ampersands.
    - `Vishram Singh Textbook of Anatomy Upper Limb and Thorax.` -> Stripped double dot before extension (`.pdf`).
    - `Bajrang Abdomen & Pelvis Notes` -> Sanitized `&` to `._`.
    - `DM Vasudevan 6th Ed`, `BDC Vol 3 & 4`, `GK Pal Physiology` -> Permanent sanitized URLs enforced.
  - Enhanced `load_manifest()` and `migrate_to_steadylink.py` to auto-sanitize every GitHub Release URL upon manifest load and data sync, preventing legacy unsanitized URLs from ever re-entering `data.js`.
  - Bumped cache query strings across all HTML templates.

### UI Streamlining: Remove Bottom-Right Floating Bell, Keep Top Header Bell: 2026-11-10 17:46:00 UTC
- **User Request**:
  - Remove the floating bottom-right bell icon; keep only the top navigation bar bell icon.
- **Resolution**:
  - Removed `.push-floating-bell` DOM elements from `index.html`, `anatomy.html`, `physiology.html`, and `biochemistry.html`.
  - Cleaned up `.push-floating-bell`, `.bell-pulse-dot`, and `@keyframes push-bell-pulse` styles from `css/style.css`.
  - Re-minified CSS via `scripts/minify.py` (`css/style.min.css`).
  - Retained the clean, high-visibility `.push-top-bell-btn` in the sticky top navigation header next to the menu hamburger button.
  - Bumped asset cache-busting timestamps across all pages.

### Push Notification Header Bell Click Handler & Permission Flow Fix: 2026-11-10 17:54:00 UTC
- **User Issue**:
  - Clicking the top bell icon produced no visible reaction or permission prompt.
- **Root Cause**:
  1. `OneSignal.Slidedown.promptPush()` was called without `{ force: true }`, causing OneSignal to evaluate soft prompt rules (time delays, cool-off periods) and silently skip showing anything.
  2. In modern browsers (Chrome/Safari), requesting notification permission requires an active, synchronous user gesture; delayed callbacks outside the click event were blocked.
  3. `swPath` in `OneSignal.init` had an invalid leading slash (`/mbbs-library/sw.js`), causing worker resolution issues on GitHub Pages.
  4. Silent suppression on denied permissions left users unaware if browser site settings were blocking alerts.
- **Resolution**:
  - Overhauled `js/push.js` with direct, synchronous user gesture dispatch for `Notification.requestPermission()`, guaranteeing the browser's native permission modal pops up immediately.
  - Fixed `swPath` to relative `"mbbs-library/sw.js"` without leading slash for GitHub Pages compatibility.
  - Added helpful status prompts for browser-blocked permissions (guiding users to allow notifications in browser site settings), iOS Safari Home Screen installation instructions, and instant unsubscribe confirmation toggles.
  - Synced granted subscriptions immediately with OneSignal `User.PushSubscription.optIn()`.
  - Added `pointer-events: none` on `.push-top-bell-btn span` and explicit touch-action styling.
  - Bumped service worker cache to `harsh-library-v1.0.8` and refreshed cache-busting timestamps across all HTML files.





### Two-Way Auto-Sync: 2026-11-10 18:03:26 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 44

### Push Subscription Persistence Across Refreshes & OneSignal Web Platform Diagnostics: 2026-11-10 18:12:00 UTC
- **User Issue**:
  1. Sync output reported `OneSignal push dispatched (waiting for subscribers to opt in)` and no push arrived on the user's phone.
  2. Push notification settings appeared to reset back to unsubscribed on page refresh.
- **Root Cause Analysis**:
  1. Investigated OneSignal REST API (`GET https://api.onesignal.com/sync/$APP_ID/web`), which returned `{"success":false,"code":2,"description":"This app is not configured for web push."}`. The OneSignal App had been created, but Web Push was not yet configured in the dashboard (`chrome_web_origin: null`, `push.enabled: false`). Consequently, OneSignal rejected web subscriber registration, keeping active players at 0.
  2. On page load, `push.js` had been relying on `oneSignalInstance.User.PushSubscription.optedIn`, which reset to `false` on every reload because the OneSignal backend rejected the sync.
- **Resolution**:
  - Decoupled subscribed UI state in `push.js` to rely natively on `Notification.permission === 'granted'` and respect `mbbs_push_opted_out`. If the browser has granted notification permissions, the bell remains permanently active (green) across refreshes and never reverts.
  - Automatically invokes background `OneSignal.User.PushSubscription.optIn()` as soon as OneSignal initializes, ensuring that existing subscribers are registered automatically as soon as Web Push is enabled in the OneSignal dashboard without needing to re-click the button.
  - Enhanced `scripts/send_push.sh` and `scripts/sync_from_phone.sh` with automated diagnostics to detect if the OneSignal dashboard Web Push platform is pending setup, outputting direct configuration steps.
  - Bumped Service Worker cache to `harsh-library-v1.0.9` and refreshed cache-busting timestamps across all HTML files.

### OneSignal Dashboard Web Push Activated & Service Worker Integration Finalized: 2026-11-10 18:29:00 UTC
- **User Action**:
  - Successfully configured Web Push in the OneSignal dashboard.
  - Uploaded official `OneSignalSDK-v16-ServiceWorker.zip`.
- **Backend Verification**:
  - Verified live endpoint `https://api.onesignal.com/sync/$APP_ID/web`: returns `{"success": true}` with active Web Push configuration (`origin: https://harshkumarsaw.github.io`, `serviceWorker: OneSignalSDKWorker.js`).
- **Code & Service Worker Alignment**:
  - Extracted and established both `OneSignalSDKWorker.js` and `OneSignalSDKUpdaterWorker.js` at the repository root.
  - Chained PWA offline caching via `importScripts("./sw.js")` inside `OneSignalSDKWorker.js` to ensure zero conflicts between background push alerts and PWA offline caching.
  - Aligned `push.js` with `serviceWorkerPath: "mbbs-library/OneSignalSDKWorker.js"` and scope `"/mbbs-library/"` for GitHub Pages subfolder compatibility.
  - Staged and synced all manifest updates.



### Two-Way Auto-Sync: 2026-11-10 18:33:42 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 14
- **Total In-Sync Files**: 44

### Two-Way Auto-Sync: 2026-11-10 18:46:36 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 50

### Two-Way Auto-Sync: 2026-11-10 18:47:07 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 50

### High-Contrast Emerald Green Bell UI & Dual Cookie + LocalStorage Push Persistence: 2026-11-11 02:30:00 UTC
- **User Issue**:
  1. Bell icon appeared white/unsubscribed after page reload.
  2. Turning off alerts via the bell dialog immediately re-prompted to re-subscribe on subsequent clicks.
  3. Requested utilizing browser cookies to guarantee state persistence.
- **Root Cause**:
  1. The subscribed styling previously used a very faint `#ECFDF5` pastel background (nearly 99% white) with a static yellow `🔔` emoji, appearing completely white on mobile screens.
  2. Once browser permission was granted, subsequent clicks had no explicit paused status handler, immediately re-triggering the subscription flow.
- **Resolution**:
  - Replaced the emoji glyph with a dedicated vector SVG bell icon and glowing status indicator dot (`.bell-status-dot`).
  - Added high-contrast, bold Emerald Green styling (`#059669`) with white vector stroke and pulsing gold dot for `.is-subscribed`, making the active state undeniably green.
  - Implemented dual-layer persistence utilizing both HTTP-compatible Cookies (`mbbs_push_status=subscribed|unsubscribed; max-age=1year; SameSite=Lax`) and `localStorage`.
  - Added distinct handling for paused state: tapping while paused offers to resume alerts without looping, and turning off alerts cleanly switches the bell back to white and persists across reloads.
  - Bumped Service Worker cache to `harsh-library-v1.1.0` and regenerated all minified assets and cache-busting timestamps.


### Two-Way Auto-Sync: 2026-11-11 02:57:43 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 50

### Professional In-App Notification Center & Read/Unread Feed Engine: 2026-11-11 07:15:00 UTC
- **User Request**:
  - Clicking the bell icon must NOT show a disruptive browser confirm prompt asking to unsubscribe.
  - Instead, clicking the bell opens a sleek, professional Notification Center like a modern web platform (e.g., GitHub / YouTube / Twitter).
  - Must display recent notifications and uploads, track which notifications the user has seen vs unseen, and display unread counts and status accordingly.
- **Architectural Implementation**:
  1. **Notification Center Modal & Feed Engine (`js/push.js`)**:
     - Built a responsive modal component (`#mbbs-notif-center`): Desktop floating popover anchored right beneath the top bell icon, and a modern mobile bottom-sheet with drag pill indicator.
     - Dynamically generates notification items from `MBBS_RESOURCES` (sorted newest to oldest) plus a pinned welcome library announcement.
     - Each card displays department icon avatar (🦴 Anatomy, 🫀 Physiology, 🧪 Biochemistry, 📢 Announcement), subject/category tag, title, file size, pages, date, and unread dot indicator.
     - Direct in-page document viewing: clicking any card immediately marks it as read, updates badge counts, closes the drawer, and launches the document directly inside the PDF reader modal via `window.openPdfModal(id)` (or initiates download for >25MB books).
  2. **Read vs Unread State Engine**:
     - Tracks read notification IDs in `localStorage` (`mbbs_read_notif_ids`) and global read threshold timestamp (`mbbs_notif_mark_all_ts`).
     - Real-time unread badge counter (`.bell-unread-badge`) positioned on the top-right of `.push-top-bell-btn` showing the exact unread count (e.g. `3` or `9+`). When all notifications are read, the badge smoothly disappears and the emerald subscriber status dot shines.
     - Integrated **"All"** and **"Unread"** filter tabs and a 1-click **"Mark all read"** action that marks all current notifications as seen, clearing badges immediately.
     - Initial visitor state seeds the latest 3 updates as unread to demonstrate the live notification center immediately.
     - Future phone uploads via `sync_from_phone.sh` automatically appear as fresh unread notifications because their timestamp is newer than `mark_all_ts`.
  3. **Seamless Push Notification Settings Banner**:
     - Eliminated annoying unsubscribe confirm dialogs completely on bell clicks.
     - In-panel Push Settings banner gives users clear, 1-click controls:
       - Subscribed: "✓ Push Alerts Active (You receive notifications on this device)" with a dedicated `Turn Off` toggle.
       - Unsubscribed: "🔔 Get Study Alerts (Never miss new notes or books)" with a 1-click `Turn On` CTA.
       - Paused: "🔕 Push Alerts Paused" with a `Resume` button.
  4. **Deep Linking & Global Modal Viewer**:
     - Exposed `window.openPdfModal` globally in `js/app.js` and added `?view=<id>` / `?id=<id>` URL query parameter auto-launch support.
  5. **Asset Minification & Cache Busting**:
     - Minified CSS via `scripts/minify.py` (`style.min.css`) and JS (`app.min.js`).
     - Bumped Service Worker cache to `harsh-library-v1.2.0` in `sw.js`.
     - Bumped cache-busting version timestamps (`v=1794380178`) across all HTML files.

### Hamburger Menu Redundant Alert Button Removal: 2026-11-11 07:25:00 UTC
- **User Request**:
  - Remove "Get Alerts" from the hamburger drawer menu to avoid redundant buttons doing the same task.
- **Resolution**:
  - Removed `<li><button type="button" class="push-notify-trigger push-nav-btn"...>🔔 Get Alerts</button></li>` from `index.html`, `anatomy.html`, `physiology.html`, and `biochemistry.html`.
  - Cleaned up obsolete `.push-nav-btn` styles from `css/style.css` and re-minified `css/style.min.css`.
  - Updated `js/push.js` to eliminate dead DOM lookups for `.push-nav-btn`.
  - The sticky header quick bell icon (`#push-top-bell-btn`) now acts as the single primary entry point for notifications and alerts.

### Notification Drawer Redesign - Information-Dense Academic Feed: 2026-11-11 07:55:00 UTC
- **User Request**:
  - Redesign the notification drawer into a refined, information-dense academic feed rather than generic SaaS UI.
  - Reduce wasted vertical space in mobile bottom sheet so significantly more notifications are visible without scrolling.
  - Simplify header alignment: Notifications title, unread pill badge, Mark all read, close button. Visually mute/disable Mark all read when unread count is 0.
  - Push subscription banner redesigned as a low-profile secondary row with expandable info.
  - Slim segmented control for All / Unread with cleaner count indicators.
  - Notification cards: primary visual title, quiet combined department/category label (`Anatomy · Notes`), lightweight inline metadata (`41 p. · 220 KB`), subtle date placement, no separate "Open ↗" text, full-card click interaction feedback.
  - Reduced icon containers (26x26px) with restrained subject-specific accents (Anatomy, Physiology, Biochemistry).
  - Subtle unread indicator (slim 3px emerald left bar + 6.5px unread dot) with clean white card background (no full-card green wash).
  - Sticky chronological date grouping: Pinned Notice, Today, Yesterday, Earlier.
  - Improved long-title word wrapping and alignment for narrow Android viewports.
- **Implementation**:
  - Completely re-engineered `js/push.js` and `css/style.css`.
  - Tested headless unit assertions and interactive card click-to-modal opening.
  - Minified CSS (`style.min.css`) and bumped Service Worker cache to `harsh-library-v1.3.0`.
  - Refreshed cache-busting timestamps across all HTML pages (`v=1794383450`).

### Two-Way Auto-Sync: 2026-11-11 08:05:33 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 50

### Notification Drawer Scroll Bleed & Anti-Chaining Engine Fix: 2026-11-11 10:30:00 UTC
- **User Issue**:
  - Background website scrolled when scrolling beyond the top or bottom of the notification drawer list (scroll bleed / scroll chaining).
  - Background website needed to remain completely stationary whenever the drawer is open.
  - Required reliable scroll locking on body/document with full position restoration, layout shift prevention, and anti-pull-to-refresh on Android Chrome.
- **Root Cause**:
  - Previously only `body.notif-center-open` had `overflow: hidden`, missing `html.notif-center-open`, leaving the viewport unlocked on mobile browsers.
  - The notification feed (`.notif-feed-container`) and panel lacked `overscroll-behavior: contain` and `overscroll-behavior-y: contain`, causing scroll events to chain to the parent document and trigger pull-to-refresh.
  - No touch boundary guard existed on non-scrollable areas (backdrop, drag bar, header, empty state) or scroll boundaries.
- **Resolution**:
  1. **CSS Overscroll & Touch Action System (`css/style.css`, `css/style.min.css`)**:
     - Added `html.notif-center-open, body.notif-center-open { overflow: hidden !important; overscroll-behavior: none !important; }`.
     - Added `overscroll-behavior: none; touch-action: none;` to `.notif-center-modal`, `.notif-backdrop`, `.notif-header`, `.notif-drag-bar`, `.notif-segmented-wrap`, and `.notif-empty-state`.
     - Added `overscroll-behavior: contain; overscroll-behavior-y: contain; touch-action: pan-y;` to `.notif-feed-container` and `.notif-panel`, eliminating scroll chaining and pull-to-refresh.
     - Added `touch-action: manipulation;` to buttons (`.notif-action-btn`, `.notif-close-btn`, `.notif-seg-btn`) for responsive tap interactions.
  2. **Kinematic Scroll Locking & Restoration Engine (`js/push.js`)**:
     - Captured `savedScrollY` and `savedScrollX` on open; restored exact coordinates upon closing without jitter (`scrollBehavior = 'auto'`).
     - Added scrollbar width compensation (`body.style.paddingRight`) to prevent layout shifts on desktop.
     - Implemented non-passive boundary guard for touch and wheel gestures: blocks overscroll pulls at `scrollTop <= 0` (preventing pull-to-refresh) and pushes at the bottom, while leaving in-feed scrolling 100% native and fluid.
  3. **Asset Minification & Cache Updates**:
     - Minified CSS via `scripts/minify.py` (`style.min.css`).
     - Bumped Service Worker cache to `harsh-library-v1.3.3` in `sw.js`.
     - Bumped asset cache-busting timestamps across all 4 HTML files (`v=1794392935`).
     - Verified with headless unit test suite covering backdrop touch, header touch, top/bottom boundaries, wheel containment, and scroll restoration.

### Web Push Notification Subsystem Alignment & In-Drawer Device Subscription Engine: 2026-11-11 11:15:00 UTC
- **User Issue**:
  - In-app notification center was working, but users were not receiving device-level Web Push notifications.
- **Root Cause Analysis**:
  1. **Service Worker 404 Resolution Error**: `swPath` in `js/push.js` was defined as `mbbs-library/OneSignalSDKWorker.js` without a leading slash. On GitHub Pages (`/mbbs-library/`), relative resolution resulted in `https://harshkumarsaw.github.io/mbbs-library/mbbs-library/OneSignalSDKWorker.js` (HTTP 404 Not Found), causing OneSignal worker initialization to fail completely.
  2. **Service Worker Collision**: `js/pwa.js` was registering `/mbbs-library/sw.js` under the same scope `/mbbs-library/`, overwriting and competing with OneSignal's worker.
  3. **Missing Opt-in Trigger & UI Control**: In previous commits, the Push Alerts row was removed from the drawer and hamburger menu, leaving no interactive button or gesture to invoke `Notification.requestPermission()` or `OneSignal.User.PushSubscription.optIn()`. Modern browsers block push permission without a user gesture.
  4. **False Positive Subscribed Detection**: `isCurrentlySubscribed()` previously returned `true` if `localStorage` had `"subscribed"` even when `Notification.permission !== "granted"`, falsely presenting the user as active when browser permission was missing.
- **Resolution**:
  1. **Normalized Path & Scope**: Set `swPath = "/mbbs-library/OneSignalSDKWorker.js"` and scope `"/mbbs-library/"` (or root when on custom domain/localhost). Verified HTTP 200 response on GitHub Pages.
  2. **Unified Master Service Worker**: Updated `js/pwa.js` to register `OneSignalSDKWorker.js`, which chains both OneSignal v16 push listeners and PWA offline caching (`sw.js`) without duplicate registrations or collision.
  3. **In-Drawer Push Alerts Control Bar (`.notif-push-bar`)**:
     - Integrated a compact, non-intrusive control bar in the Notification Center header.
     - State 1 (Unsubscribed / Need Permission): High-contrast emerald CTA "Turn On" that directly invokes browser permission prompt and registers the device in OneSignal.
     - State 2 (Subscribed): Shows active device indicator ("● Device Alerts Active") with 1-click "Turn Off" toggle.
     - State 3 (Denied/Blocked): Displays "Alerts Blocked in Browser" with "How to Fix" guide.
  4. **Auto-OptIn & Slidedown Support**: If browser permission was already granted, OneSignal immediately registers the subscription on boot; for first-time visitors with default permission, OneSignal's polite slidedown prompt triggers after 3 seconds.
  5. **Backend Segment Broadening**: Updated `send_push.sh` and `sync_from_phone.sh` to target both `["Total Subscriptions", "Subscribed Users"]`.
  6. **Asset Minification & PWA Cache Bump**: Re-minified CSS via `scripts/minify.py`, bumped service worker cache to `harsh-library-v1.3.4`, and bumped asset cache busters to `v=1794395501`.

### Two-Way Auto-Sync: 2026-11-11 12:16:30 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 50

### Notification Center Default Tab & OneSignal 256x256 Branding: 2026-11-11 14:18:00 UTC
- **User Request**:
  - Provide 256x256 HTTPS logo URL for OneSignal web push branding.
  - Send test push to verify the logo appears.
  - Make "Unread" tab the default view when opening notifications instead of "All".
- **Resolution**:
  1. **Branding Assets**:
     - Generated `assets/icons/logo-256x256.png` (official medical crest) and `assets/icons/icon-256x256.png` (PWA square icon).
     - Deployed live over HTTPS on GitHub Pages CDN (`https://harshkumarsaw.github.io/mbbs-library/assets/icons/logo-256x256.png`).
     - Updated `scripts/send_push.sh` to include `chrome_web_icon` and `firefox_icon` pointing to the 256x256 crest logo. Verified push delivery to active device.
  2. **Notification Center Default Tab**:
     - Updated `activeTab` initialization to `"unread"` by default in `js/push.js`.
     - Updated segmented control DOM template so `#notif-tab-unread` has `is-active` and `aria-selected="true"` on initial render.
     - Added `switchTab(tabName)` handler and wired `openNotificationCenter()` to always switch to `"unread"` tab on open.
     - Re-minified assets and bumped HTML cache-buster versions (`v=1794406696`).

### Two-Way Auto-Sync: 2026-11-11 18:01:09 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 51

### Web Push Engine Overhaul & Zero-Maintenance Architecture: 2026-11-12 04:05:00 UTC
- **User Issue & Goals**:
  - Web push notification system wasn't working reliably across all devices.
  - Purge all previous subscribers from the backend and enforce a clean client-side re-subscription.
  - Eliminate all potential failure modes, race conditions, and path resolution bugs to guarantee zero maintenance for the upcoming academic year.
- **Root Cause Analysis**:
  1. **OneSignal Dashboard Scope Override**: OneSignal Web SDK v16 by default enforces remote dashboard parameters (`path: "/"`, `scope: "/"`), completely ignoring local `serviceWorkerPath` unless `serviceWorkerOverrideForTypical: true` is explicitly passed in `OneSignal.init()`. On GitHub Pages project repositories (`/mbbs-library/`), attempting to register at `/` resulted in security scope rejections and 404s.
  2. **False Positive Subscribed Detection**: `isCurrentlySubscribed()` previously considered any browser with `Notification.permission === "granted"` as active, even when OneSignal had never registered the device token or when `optIn()` was pending. This created a visual illusion of active alerts ("Device Alerts Active") while the OneSignal backend had 0 registered players.
  3. **Duplicate Worker Imports**: Both `OneSignalSDKWorker.js` and `sw.js` attempted to load `OneSignalSDK.sw.js`, causing redundant script evaluation and event listener collisions in the service worker context.
  4. **PWA & OneSignal Worker Registration Race**: `pwa.js` and OneSignal SDK simultaneously initiated service worker registrations on window load with different query strings, forcing consecutive service worker replacement cycles.
- **Architectural Resolution & Zero-Maintenance Fortification**:
  1. **Strict v16 Worker Configuration**:
     - Configured `serviceWorkerOverrideForTypical: true`, `path: repoBase`, `serviceWorkerPath: "OneSignalSDKWorker.js"`, and `serviceWorkerParam: { scope: repoBase }` in `js/push.js`.
     - Verified exact resolution against OneSignal v16 minified runtime (`https://harshkumarsaw.github.io/mbbs-library/OneSignalSDKWorker.js` with scope `/mbbs-library/`).
  2. **Subscriber Purge & Clean-Slate Migration Engine**:
     - Created `scripts/clean_onesignal_subscribers.py` and executed backend player deletion against OneSignal REST API.
     - Implemented `enforceCleanSubscriptionReset()` in `js/push.js` using token `mbbs_push_clean_v3_20261112` to wipe stale cookies, legacy localStorage tokens, and force fresh opt-in upon next visit.
  3. **Accurate State Detection & Auto-Sync**:
     - Updated `isCurrentlySubscribed()` to verify `OneSignal.User.PushSubscription.optedIn === true` directly.
     - Added background auto-optIn for visitors with pre-granted browser permissions.
     - Added window `focus` and document `visibilitychange` listeners to automatically synchronize push status whenever users adjust site permissions in Chrome/Firefox settings.
  4. **Unified Worker Isolation**:
     - Added `self._ONESIGNAL_WORKER_LOADED` guard in `OneSignalSDKWorker.js` and `sw.js` to prevent duplicate script imports.
     - Updated `js/pwa.js` to coordinate with existing OneSignal registrations without overwriting query parameters.
     - Bumped PWA service worker cache to `harsh-library-v1.3.5`.
  5. **Notification Sender & Diagnostic Tooling**:
     - Created `scripts/check_push_status.py` for instant CLI diagnostic audits.
     - Updated `scripts/sync_from_phone.sh` to include official medical crest icons (`logo-256x256.png`) across all broadcasts.
     - Bumped cache-busting timestamps across all portals (`v=1794456100`).

### Push Notification Live Verification: 2026-11-12 04:46:00 UTC
- **Live Verification**:
  - Device successfully re-registered with OneSignal backend: Player ID `0291b39b-6141-419e-8503-edba071de242` (`Invalid: False`).
  - Dispatched targeted test alert `205850f6-92f1-4292-af55-e8c127cd1c85`: Delivery successful (`successful: 1, failed: 0`).
  - Dispatched numbered push `f8e8a0ba-3911-48eb-be21-949e5cf9a47c`: Delivery successful (`successful: 1, failed: 0`).
  - Dispatched segment broadcast `fed527c7-0eeb-4348-befe-af3bc497de0e`: Delivery successful (`successful: 1, failed: 0`).
  - Full end-to-end push notification pipeline verified operating with 100% delivery rate and zero errors.

### Two-Way Auto-Sync: 2026-11-12 05:11:23 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 51

### Push Notification UX Refinement: 2026-11-12 05:51:00 UTC
- **Issue**: Automatic popup prompt appeared on first page visit, causing distraction and triggering Chrome's abusive/spam detection heuristics.
- **Resolution**:
  1. Removed automatic `setTimeout` slidedown trigger from `OneSignal.init()` in `js/push.js`. First-time page visits are now completely silent and unobtrusive.
  2. Implemented `triggerBellNotificationPrompt()` to fire exclusively upon explicit user interaction when pressing the bell icon (`.push-notify-trigger` / `#push-top-bell-btn`) for the first time.
  3. Added `mbbs_bell_prompt_shown` tracking token to prevent repetitive popup interruption on subsequent bell clicks, leaving manual subscription control to the drawer's "Device Push Alerts" toggle button.
  4. Elevated `#onesignal-slidedown-container` z-index to `2147483647 !important` to ensure prompt is never obscured by modal backdrops.
  5. Minified CSS/JS and bumped HTML cache-buster timestamps (`v=1794459900`).

### Two-Way Auto-Sync: 2026-11-12 06:10:27 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 51

### Push Subscription Recovery & Desync Modal: 2026-11-12 06:22:00 UTC
- **Requirement**:
  - If a user has denied permission, or if a state desynchronization occurs where the browser / website thinks the device is subscribed but OneSignal backend has not registered or opted in the user, display a dedicated recovery popup to complete the push subscription.
  - If the user is already subscribed on OneSignal (`isCurrentlySubscribed() === true`), do not show any popup.
- **Resolution**:
  1. Built `ensurePushRecoveryDOM()` and `showPushRecoveryModal(mode)` in `js/push.js` supporting dynamic states:
     - **Mode `denied`**: Displays 3-step visual guide (Lock icon ➔ Site Settings ➔ Allow) with a 1-tap `[ 🔄 Check Settings & Subscribe ]` button that automatically verifies permission status and completes registration with OneSignal.
     - **Mode `desync`**: Displays server reconnection alert with a 1-tap `[ 🔔 Connect & Subscribe Now ]` button that clears stale cache and calls `OneSignal.User.PushSubscription.optIn()`.
     - **Mode `subscribed`**: Strictly bypassed (`if (isCurrentlySubscribed()) return;`).
  2. Integrated trigger into `triggerBellNotificationPrompt()` so clicking the bell icon seamlessly activates recovery if blocked or desynced, while keeping the experience completely silent if already subscribed.
  3. Upgraded Notification Center drawer Push Bar (`renderPushBar()`) to display `⚠️ Connection Inactive [Reconnect]` when desynced and `⚠️ Alerts Blocked [How to Fix]` when denied, opening the recovery modal on tap.
  4. Styled responsive modal card (`.push-recovery-modal`), animations, and feedback toast (`.mbbs-push-toast`) in `css/style.css`.
  5. Minified assets and updated HTML cache-busters (`v=1794462000`).

### Two-Way Auto-Sync: 2026-11-12 06:36:57 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 2 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 2
- **Total In-Sync Files**: 53

### Push Notification Document-Specific Titles Upgrade: 2026-11-12 06:58:00 UTC
- **Requirement**: Notifications must explicitly name the uploaded PDF document(s) and academic subject so students immediately know if the resource applies to their study needs.
- **Resolution**:
  1. Built `dispatch_smart_push_notification()` in `scripts/sync_from_phone.sh`:
     - Inspects the newly committed document changes from Git (`git diff HEAD~1 js/data.js`) and auto-synced resources.
     - Automatically resolves subject category (e.g. `Anatomy`, `Physiology`, `Biochemistry`).
     - Dynamically formats document-specific titles:
       - 1 File: `Harsh's Library: Anatomy 🩺` ➔ `New: "Brachial Plexus Anatomy Notes"! Tap to view & download.`
       - 2 Files: `New: "Title 1" & "Title 2"! Tap to view & download.`
       - 3+ Files: `New: "Title 1", "Title 2" (+N more)! Tap to view.`
  2. Integrated directly into `mbbs-sync` deployment pipeline to fire immediately upon successful GitHub Pages sync.
  3. Pruned temporary test artifacts (`clean.pdf`) from `js/data.js` and manifest.

### Two-Way Auto-Sync: 2026-11-12 09:30:17 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 52

### In-App Document Viewer First-Load Fix & Test Artifacts Removal: 2026-11-12 09:37:00 UTC
- **Requirement**:
  - Remove the temporary test files (`clean.pdf` and `Brachial_Plexus_Anatomy_Notes.pdf`) completely from the library.
  - Fix the bug where opening a PDF for view on the website first loads a blank page and only renders after closing and reopening the modal.
- **Resolution**:
  1. **Purged Test Artifacts**:
     - Pruned all traces of `clean.pdf` and `Brachial_Plexus_Anatomy_Notes.pdf` from `js/data.js`, `.mbbs_sync_manifest`, `.mbbs_opt_cache`, and `steadylink_manifest.json`.
     - Added strict exclusion rules in `scripts/migrate_to_steadylink.py` to prevent bucket ghost entries from re-entering the manifest.
  2. **Fixed First-Open Blank PDF Viewer Issue**:
     - **Pre-rendered Iframe in DOM**: Added static `<iframe id="pdf-embedded-frame">` to `index.html`, `anatomy.html`, `biochemistry.html`, and `physiology.html` to eliminate runtime creation races and `about:blank` navigation contention.
     - **Embedded Layout Isolation**: Added `.pdf-viewer-container.mode-embedded` in `css/style.css` with `display: none !important` on single-page canvas views and toolbars, 0 container padding, and 100% full-viewport flex sizing.
     - **Layout Settlement Delay**: Updated `openPdfModal` in `js/app.js` with a 160ms transition settlement window so Google's Viewer script initializes with accurate, non-zero viewport dimensions on the first touch.
     - **Synthetic Resize Calibration & Watchdog**: Added a synthetic resize event dispatch on frame load and a 1200ms layout watchdog ensuring Google Viewer's internal canvas calibrates and renders on the very first open.
     - **Smart Cache Retention**: Avoided wiping `frame.src` with `about:blank` on close, enabling instant zero-latency document re-opening.
  3. **OneSignal User Management**:
     - Tagged Subhranshu (`199bcc5b-0ef2-4979-b533-8aa7a977ea09`) with `name: 'Subhranshu'`.
     - Dispatched personalized welcome notification to Subhranshu and system check notification to all subscribers.
  4. **Production Build**:
     - Minified CSS and JavaScript via `scripts/minify.py`.
     - Updated cachebuster query parameters across all site templates.

### Two-Way Auto-Sync: 2026-11-12 14:05:45 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 61

### Two-Way Auto-Sync: 2026-11-12 17:26:13 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 62

### Two-Way Auto-Sync: 2026-11-12 17:27:51 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 62

### Two-Way Auto-Sync: 2026-11-13 11:02:25 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 63

### Two-Way Auto-Sync: 2026-11-14 08:38:58 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 64

### Two-Way Auto-Sync: 2026-11-14 08:41:37 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 62

### Two-Way Auto-Sync: 2026-11-14 16:27:03 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 63

### Implementation: Request PDF Feature (2026-11-14 ~16:38 UTC)
- **Feature**: Direct in-app student PDF & resource request system with email notifications to `harshsaw01@gmail.com`.
- **Pre-Change Safety Mark**:
  - Created Git restore tag `restore-point-pre-request-pdf` and branch `restore-pre-request-pdf`.
- **UI & Modal Architecture**:
  - Implemented responsive modal bottom-sheet on mobile and centered modal on desktop across `index.html`, `anatomy.html`, `physiology.html`, and `biochemistry.html`.
  - Added `📥 Request PDF` button in desktop navbar and mobile slide-out menu drawer.
  - Linked Search "Zero Results" Empty State: Automatically prompts user to request the missing document with the search query pre-filled into the topic field.
  - Dynamic subject preselection: Defaults to Anatomy on `anatomy.html`, Physiology on `physiology.html`, and Biochemistry on `biochemistry.html`.
- **Backend & Delivery Engine**:
  - Configured FormSubmit AJAX pipeline targeting `https://formsubmit.co/ajax/harshsaw01@gmail.com` with formatted HTML table notifications.
  - Includes student name, contact (WhatsApp/email), subject, resource type, document title, additional instructions, and originating page.
  - Animated submission spinner, in-modal success card, and non-blocking toast alert.
- **Production Optimization**:
  - Recompiled and minified `css/style.min.css` and `js/app.min.js` via `scripts/minify.py`.
  - Incremented cachebuster query parameters across all site templates.

### Fix: Reset Button Layout & Bulletproof Dual-Engine Request Delivery (2026-11-14 ~17:37 UTC)
- **Resolved Reset Filters Button Layout Bug**:
  - Replaced legacy `.btn-download` (48px square icon class) on `#reset-filters-btn` with dedicated `.empty-reset-filters-btn`.
  - Styled with dynamic width, 0.65rem 1.25rem padding, rounded corners, clean borders, and eliminated text outflow in empty-state search results.
- **Fixed Request PDF Infinite 'Sending...' Hanging**:
  - Added strict 5-second timeout using `AbortController` on AJAX fetch attempts to prevent socket hangs on slow mobile networks / adblockers.
  - Implemented Dual-Engine fallback: automatically submits form natively into a hidden iframe (`request_hidden_iframe`) if AJAX preflight/fetch is blocked by CORS, Cloudflare challenge, or adblockers.
  - Added direct `mailto:` fallback trigger link for offline / direct email submission.
- **FormSubmit Activation Requirement Clarification**:
  - Clarified one-time email activation link required from `submissions@formsubmit.co` in `harshsaw01@gmail.com`.
- **Production Build**:
  - Regenerated minified CSS (`style.min.css`) and JS (`app.min.js`) via `scripts/minify.py`.
  - Updated cachebuster strings (`1794677900`) across all HTML files.

### UI/UX Polish: Request a Study Resource Native Mobile Overhaul (2026-11-14 ~18:15 UTC)
- **Design & Experience Improvements**:
  1. **Clean Professional Typography & Icons (No Emojis)**:
     - Stripped emojis from Subject and Resource Type native `<select>` dropdown options, maintaining clean, professional academic typography across `index.html`, `anatomy.html`, `physiology.html`, and `biochemistry.html`.
     - Replaced emojis in navigation triggers and search empty states (`📥`) with crisp, scalable Lucide/Heroicon SVG line icons.
     - Replaced standard `✕` close button with a circular, accessible SVG line close button.
  2. **Modern Typography & Contrast Hierarchy**:
     - Swapped font stack to modern geometric sans-serif (`Plus Jakarta Sans`, `Inter`, `system-ui`).
     - Darkened input labels (`#0F172A`) for high-contrast legibility.
     - Established clear weight and size hierarchy between modal title (`1.22rem`, `750` weight, `-0.025em` tracking) and subtitle (`0.82rem`, `#475569`).
  3. **Generous Mobile Spacing & Touch Targets**:
     - Increased form group vertical gap (`18px`) and input padding (`0.82rem 1.05rem`, min-height `48px`) to meet mobile tap standards and prevent cramped viewports.
     - Styled `<select>` elements with custom embedded SVG chevron arrow and native touch padding.
  4. **Copywriting Update**:
     - Updated Contact field placeholder to `"WhatsApp or Email (to notify you)"`.
  5. **Native iOS/Android Bottom Sheet Aesthetics**:
     - Refined horizontal top drag-handle pill (`44px` x `5px`, rounded-full, `#CBD5E1`) with touch drag feedback.
     - Increased container corner radii to `28px 28px 0 0` on mobile and `24px` on desktop.
     - Softened field borders with `14px` radius and subtle active focus rings.
- **Production Minification**:
  - Recompiled minified assets via `scripts/minify.py` (`style.min.css`, `app.min.js`).
  - Incremented cachebuster query parameters (`1794680000`) across all HTML templates.

### Two-Way Auto-Sync: 2026-11-18 14:18:35 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 63

### Two-Way Auto-Sync: 2026-11-18 17:16:29 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 63

---

### Session 6: College Timetable Feature Implementation (Nov 19, 2026 ~11:00 - 11:20 UTC)
- **Feature**: Complete College Timetable system powered by Google Calendar iCal feed in Asia/Kolkata timezone.
- **Security & Privacy Shielding**:
  - Protected private iCal feed URL via secure server-side proxy (`scripts/timetable_proxy.py`).
  - Read from `COLLEGE_ICAL_URL` environment variable or `.college_ical_url` file (enforced in `.gitignore`).
  - Zero private tokens, secret URLs, or personal events exposed to frontend code or GitHub.
- **Smart Filtering Engine**:
  - Filtered 844+ calendar events down to verified college academic sessions.
  - Automatically filters out personal routines, sleep schedules, birthdays, chores, and old NEET prep.
  - Displays exclusively: Anatomy (Lectures, Dissection, DOAP, SGT, Histology), Physiology, Biochemistry, AETCOM, ECE, Practicals, and Tests.
  - Recurrence engine handles `RRULE:FREQ=WEEKLY`, `FREQ=DAILY`, `EXDATE` cancellations, and `RECURRENCE-ID` topic overrides.
  - Configurable include/exclude keyword overrides and manual event exclusion via Settings Modal.
- **UI & Views**:
  - Built dedicated `timetable.html`, `css/timetable.css`, and `js/timetable.js`.
  - **Today View**: Highlights current day's classes, live "Happening Now" banner with active session progress bar, and "Next Up" card.
  - **Weekly View**: Monday to Saturday day switcher pills with automatic highlight for current day and session count indicators.
  - **Upcoming View**: Next 14 days chronologically grouped by date.
  - Subject-based color coding matching existing design system (Anatomy Coral, Physiology Lavender, Biochemistry Mint, AETCOM Amber).
  - Bottom-sheet Session Details modal with full competency codes, faculty names, department location, and 1-click `.ics` calendar export.
- **Lifecycle & Resilience**:
  - Auto-refreshes every 15 minutes in background.
  - Manual Refresh button with rotation animation and last synced indicator.
  - Triple-tier resilience: (1) `/api/timetable` proxy, (2) `assets/data/timetable_college.json` pre-synced cache, (3) public CORS proxy fallback, (4) offline `localStorage` cache for 0ms launch.
  - Updated PWA manifest shortcuts and service worker (`sw.js`) cache list.
- **Production Minification**:
  - Minified `css/timetable.min.css` and `js/timetable.min.js` via `scripts/minify.py`.
  - Updated cache-busting query strings across all HTML templates.

### Two-Way Auto-Sync: 2026-11-19 12:58:11 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 63

### Two-Way Auto-Sync: 2026-11-19 12:59:03 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 63

### Two-Way Auto-Sync: 2026-11-20 09:15:59 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 64

---

### In-App Document Viewer Small White Square Fix: 2026-11-20 10:20:00 UTC
- **Bug Report**:
  - In website view (in-app `#pdf-modal` dialog box), opening any PDF displayed a small white square occupying the upper half of the dialog box instead of properly displaying the document.
- **Root Cause Analysis**:
  1. **Google Drive Viewer Iframe Deprecation & Sandboxing**:
     - `drive.google.com/viewerng/viewer` inside an `iframe` with `sandbox="allow-scripts allow-same-origin allow-forms allow-popups"` failed to load Google's interactive viewer player (`doc-*-bk-apps-viewer.googleusercontent.com` enforces `X-Frame-Options: SAMEORIGIN` and fails under sandboxing/cookie restrictions).
     - Google Drive Viewer stalled permanently on its initial static thumbnail placeholder (`<div class="ndfHFb-c4YZDc-ujibv-nUpftc"><img ...>`), rendered unscaled with `margin-top: 64px` at the top center of the dark `#0B0F19` modal body.
  2. **Unrendered Canvas Artifact**:
     - An unrendered `<canvas id="pdf-canvas">` with default HTML5 dimensions (300x150px) and CSS `background: #FFFFFF` was placed inside `#pdf-single-page-view` at the top of `#pdf-viewer-container`, appearing as a blank white box.
  3. **Iframe Background Artifact**:
     - `#pdf-embedded-frame` had `background: #ffffff` in CSS.
- **Resolution**:
  1. **In-Modal High-Yield Document Reader View**:
     - Replaced the broken Google Docs Viewer iframe fallback with a dedicated, responsive in-modal Document Reader Experience (`.pdf-reader-card-wrapper`).
     - Renders document title, department subject pill with theme colors (Anatomy coral, Physiology lavender, Biochemistry mint), file size, verified page counts, and academic session date.
     - **Primary Action**: 1-tap **"⚡ Open Fullscreen Reader"** button launching the document directly in the browser's native hardware-accelerated reader with instant streaming, pinch zoom, text search, and zero memory overhead.
     - **Secondary Action**: 1-tap **"⬇ Download PDF"** button triggering direct device download.
     - Highlight badges: Instant 0ms Load, Search & Pinch-Zoom, Mobile Touch Friendly.
  2. **Eliminated Canvas & Frame White Square Artifacts**:
     - In `index.html`, `anatomy.html`, `biochemistry.html`, and `physiology.html`:
       - Removed static `<iframe id="pdf-embedded-frame">` and added `<div class="pdf-reader-card-container" id="pdf-reader-card-container"></div>`.
       - Hidden `#pdf-single-page-view` by default (`style="display: none;"`).
     - In `css/style.css`:
       - Changed `.pdf-canvas` default background to `transparent` (only `#FFFFFF` when `.has-content` is present).
       - Changed `.pdf-embedded-frame` to `display: none !important`.
  3. **Increased In-App Read Threshold to 95MB**:
     - Enabled "Read PDF" on all high-yield academic documents up to 95MB (e.g. *diFiore Atlas* 41.3MB, *Johari Notes* 52.0MB).
  4. **Production Build & Cache Invalidation**:
     - Recompiled minified assets via `scripts/minify.py` (`style.min.css`, `app.min.js`).
     - Incremented cache-busting version query string to `?v=1795256400` across all HTML templates.

---

### In-Website PDF Reader Restoration & White Square Elimination: 2026-11-20 10:35:00 UTC
- **User Feedback**:
  - The user preferred reading PDFs directly on the website itself inside the in-app modal dialog box, and requested that this in-website reading experience be restored with the small white square bug resolved.
- **Deep Root Cause of the White Square Bug in Website View**:
  1. **Strict Iframe Sandbox Blocked Google Docs Viewer Web Workers**:
     - In earlier commits (`4d05b45`/`3c9025b`), `sandbox="allow-scripts allow-same-origin allow-forms allow-popups"` was added to `<iframe id="pdf-embedded-frame">`.
     - Google Docs Viewer's interactive application (`apps-viewer.standalone.*.js`) uses Web Workers and cross-origin subframes to decompress and render vector document page streams.
     - Under the iframe sandbox, modern browsers strictly block Web Worker instantiation (`DOMException: Failed to construct 'Worker'`).
     - As a result, Google Docs Viewer halted execution and remained permanently frozen on its initial static thumbnail placeholder (`.ndfHFb-c4YZDc-ujibv-nUpftc`), which is rendered with `margin-top: 64px` in the upper half of the container — the exact small white square seen by the user.
  2. **Unrendered Canvas & Frame Solid White Artifacts**:
     - An unrendered `<canvas id="pdf-canvas">` with default HTML5 dimensions (300×150px) and CSS `background: #FFFFFF` sat inside `.pdf-single-page-view` at the top of the container.
- **Resolution**:
  1. **Restored Full In-Website Document Reading**:
     - Removed the restrictive `sandbox` attribute from `<iframe id="pdf-embedded-frame">` across all pages (`index.html`, `anatomy.html`, `biochemistry.html`, `physiology.html`).
     - Updated embedded viewer URL in `js/app.js` to `https://docs.google.com/viewer?url=${encodeURIComponent(url)}&embedded=true`.
     - With `sandbox` removed, Google Docs Viewer successfully initializes its Web Worker, decompresses document layers, and smoothly transitions from thumbnail to the full interactive, scrollable, zoomable document viewer directly inside the modal dialog box on the website.
  2. **Completely Eliminated All White Square Artifacts**:
     - Kept `#pdf-single-page-view` hidden (`style="display: none;"`) and `.pdf-canvas` background `transparent` until content is rendered.
     - `.pdf-embedded-frame` set to `display: block !important` in `.mode-embedded` with full 100% viewport width and height.
  3. **Production Minification & Deployment**:
     - Recompiled minified assets via `scripts/minify.py` (`style.min.css`, `app.min.js`).
     - Updated cachebuster query strings to `?v=1795257500` across all site templates.



### Two-Way Auto-Sync: 2026-11-20 17:13:56 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 65

---

### Unified PostHog + Google Analytics Integration: 2026-11-20 18:30:00 UTC
- **Architecture**:
  - Implemented centralized dual-dispatch analytics engine in `js/analytics.js` (`analytics.min.js`).
  - Automatically routes high-yield events simultaneously to **PostHog** (behavioral funnels, session replay, search query tracking) and **Google Analytics / GTM** (traffic acquisition).
- **Core Event Instrumentation**:
  - `resource_viewed`: Fired on in-app document reader launches with document ID, title, subject, category, and file size.
  - `resource_downloaded`: Fired on 1-tap direct file downloads.
  - `search_performed`: Debounced search queries recording terms and zero-result counts to pinpoint study content gaps.
  - `resource_requested`: Student topic requests captured safely without storing personal contact PII.
  - `pwa_action`: PWA installation lifecycle tracking (prompted, accepted, installed).
  - `timetable_action`: College timetable mode switches and navigation.
- **Privacy & Security**:
  - Enabled `maskAllInputs: true` and password masking for PostHog session replay to protect student confidentiality.
- **Build & Cache Invalidation**:
  - Added `analytics.js` to `scripts/minify.py`.
  - Bumped Service Worker cache in `sw.js` to `harsh-library-v1.3.7`.
  - Injected `analytics.min.js` across all site templates (`index.html`, `anatomy.html`, `biochemistry.html`, `physiology.html`, `timetable.html`, `404.html`).

---

### Real-Time Timetable Auto-Sync & Cache Pipeline Upgrade: 2026-11-21 16:45:00 IST
- **Issue Diagnosis**:
  - Google Calendar updates were delayed because GitHub Actions schedule was set to a 2-hour interval (`0 */2 * * *`) and throttled by GitHub cron delays.
  - Termux `sync_from_phone.sh` checked `CHANGES` before executing `sync_timetable.py`, skipping timetable updates whenever no local PDFs changed.
  - `sw.js` handled `timetable_college.json` under Stale-While-Revalidate caching, causing users to see cached schedules until multiple reloads.
- **Root Cause Fixes**:
  - **Live Calendar Sync**: Regenerated `assets/data/timetable_college.json` with 1,072 verified college sessions, pulling latest community medicine and biochemistry lectures.
  - **Service Worker Network-First Strategy**: Routed `timetable_college.json` to Network-First with cache fallback in `sw.js` and bumped cache version to `harsh-library-v1.3.8`.
  - **Phone Auto-Sync Engine**: Updated `sync_from_phone.sh` (`mbbs-sync` / `mbbs-upload`) to always check Google Calendar updates upon startup or manual trigger.
  - **Termux Daemon & Watcher**: Created `scripts/timetable_daemon.py` with commands `mbbs-timetable-sync` (1-tap sync) and `mbbs-timetable-watch` (`start`/`stop`/`status`).
  - **GitHub Actions Upgrade**: Tightened `.github/workflows/sync-timetable.yml` schedule from 2 hours to every 15 minutes (`*/15 * * * *`).
  - **Instant Webhook Integration**: Created `scripts/google_apps_script_trigger.js` enabling Google Apps Script to trigger GitHub deployment in real-time upon any calendar edit.



### Two-Way Auto-Sync: 2026-11-21 11:22:42 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 65

### Two-Way Auto-Sync: 2026-11-23 11:46:06 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 65

---

### Automated Academic Schedule Push Notifications: 2026-11-23 17:30:00 IST
- **Goal**:
  - Whenever there is an update in the academic schedule (Google Calendar timetable), automatically broadcast an instant push notification to everyone (all subscribed student devices) to let them know.
- **Implementation**:
  - **Push Notification Dispatcher (`scripts/notify_timetable_update.py`)**:
    - Created smart diff analyzer comparing previous and new schedule sessions.
    - Intelligent headline and alert prioritization:
      - 📝 **Exams / Tests**: Detects upcoming exams/PCTs and highlights *"Exam Alert: [Title] scheduled for [Date]"*.
      - 🏖️ **Holidays**: Detects college holidays/vacations and highlights *"Holiday Notice: [Title] on [Date]"*.
      - 📅 **Class Updates**: Detects single or multiple lecture/practical changes with date formatting (*"Today"*, *"Tomorrow"*, *"Wed, 25 Nov"*).
      - 🌐 Direct landing URL configured to `https://harshkumarsaw.github.io/mbbs-library/timetable.html`.
    - OneSignal REST API integration targeting all active devices and falling back to `Total Subscriptions` segment.
    - Added CLI flags: `--dry-run`, `--force`, `--title`, `--message`, `--url`.
  - **Sync Engine Integration (`scripts/sync_timetable.py`)**:
    - Generates and writes `.timetable_diff.json` on detected calendar changes.
    - Added `--notify` flag for direct CLI triggers.
  - **GitHub Actions Auto-Sync Workflow (`.github/workflows/sync-timetable.yml`)**:
    - Configured `ONESIGNAL_API_KEY` secret.
    - Updated deployment job: after committing and pushing updated timetable changes, automatically executes `python3 scripts/notify_timetable_update.py`.
  - **Local Watcher & Termux Phone Sync (`scripts/timetable_daemon.py` & `scripts/sync_from_phone.sh`)**:
    - Added automatic push notification triggers upon successful Git push in both local daemon and Termux sync scripts.

---

### Daily 8:00 AM Morning Schedule Push Notification: 2026-11-23 17:40:00 IST
- **Goal**:
  - Broadcast a morning push notification every day at 8:00 AM IST to all subscribed devices summarizing the day's college schedule (classes, practicals, exams, or holidays).
- **Implementation**:
  - **Dispatcher Script (`scripts/notify_daily_schedule.py`)**:
    - Evaluates the current date in Indian Standard Time (IST, UTC+5:30).
    - Detects:
      - 🏖️ **Holidays**: *"College is closed today for [Holiday Name]. Enjoy your holiday!"*
      - ☀️ **Sundays**: *"No college classes today. Have a restful Sunday!"*
      - 📝 **Exam Days**: *"📝 Exam Today! [Time]: [Subject] • ..."*
      - 🩺 **Regular Days**: Natural timeline breakdown e.g. *"9 AM: Biochem • 10 AM: Anatomy • 11 AM: Physio Practical • 2 PM: Anatomy • 3 PM: Dissection. Tap to view full timetable."*
    - Automatically wraps and compacts text to fit mobile push notification display constraints.
    - Added deduplication cache (`.last_daily_notification`) to ensure exactly one notification per day.
    - OneSignal REST API targeting with `--dry-run`, `--force`, and `--date` arguments.
  - **GitHub Actions Scheduled Automation (`.github/workflows/daily-schedule-notification.yml`)**:
    - Configured cron schedule: `30 2 * * *` (02:30 UTC = 08:00 AM IST daily).
    - Runs fresh sync against Google Calendar feed, then triggers `notify_daily_schedule.py`.
    - Supports manual `workflow_dispatch` trigger.
  - **Termux Command Utility**:
    - Created executable `/data/data/com.termux/files/usr/bin/mbbs-morning-notify` and `mbbs-morning` alias.

---

### Daily 5:00 PM Evening Schedule Push Notification (Tomorrow's Routine): 2026-11-23 17:45:00 IST
- **Goal**:
  - Broadcast an evening push notification every day at 5:00 PM IST to all subscribed devices summarizing tomorrow's college schedule (classes, practicals, exams, or holidays) so students can prepare their materials and bags in advance.
- **Implementation**:
  - **Dispatcher Script Updates (`scripts/notify_daily_schedule.py`)**:
    - Added `--mode evening` and `--tomorrow` support.
    - Evaluates tomorrow's date in Indian Standard Time (IST, UTC+5:30).
    - Detects:
      - 🏖️ **Holidays**: *"Tomorrow's Schedule: Holiday 🏖️ • Tuesday"* -> *"College is closed tomorrow for [Holiday Name]. Enjoy your holiday!"*
      - ☀️ **Sundays**: *"Tomorrow's Schedule: Sunday ☀️ • [Date]"* -> *"No college classes tomorrow. Have a restful Sunday!"*
      - 📝 **Exam Days**: *"Tomorrow's Schedule: [Day] • [Date] 🩺"* -> *"📝 Exam Tomorrow! [Time]: [Subject] • ..."*
      - 🩺 **Regular Days**: *"Tomorrow's Schedule: [Day] • [Date] 🩺"* -> *"9 AM: Biochem • 10 AM: Anatomy • 11 AM: Biochem Practical • 2 PM: Physio • 3 PM: Dissection. Tap to view full timetable."*
    - Separate deduplication cache (`.last_evening_notification`) preventing duplicates.
  - **GitHub Actions Scheduled Automation (`.github/workflows/evening-schedule-notification.yml`)**:
    - Configured cron schedule: `30 11 * * *` (11:30 UTC = 05:00 PM IST daily).
    - Syncs Google Calendar feed, then triggers `notify_daily_schedule.py --mode evening`.
    - Includes `workflow_dispatch` for manual 1-click test runs.
  - **Termux Command Utility**:
    - Created executable `/data/data/com.termux/files/usr/bin/mbbs-evening-notify` and `mbbs-evening` alias in `~/.bashrc`.

---

### Timetable Top Section Redesign & Mobile Space Optimization: 2026-11-23 18:00:00 IST
- **Goal**:
  - Redesign the top section of the Academic Timetable page (`timetable.html`) in Harsh's Library to make it compact, modern, polished, and mobile-friendly while preserving the warm off-white background (`#FAF8F4`), dark navy typography (`#151B2B`), and subject color identity.
  - Target: reduce vertical space occupied by the top section by 35–45% without creating visual crowding.
- **Improvements Delivered**:
  1. **Header Height Optimization**: Reduced `.page-timetable .navbar` padding to `0.38rem 0` (`0.3rem` on narrow mobile), scaled emblem to `34px x 34px`, while preserving logo, Harsh's Library branding, "1st Year MBBS" subtitle, notification bell (`#push-top-bell-btn`), and mobile toggle menu.
  2. **Simplified Heading & Subtitle**: Removed decorative SVG ornaments (`.timetable-motif`) and yellow underline bar (`.subject-title-motif`); added subtle subtitle *"Your academic schedule at a glance"* (`font-size: 0.78rem`); cut hero padding to `0.55rem 0 0.45rem 0`.
  3. **Compact Expandable Search & Filter Bar**: Replaced bulky stacked filter container with a sleek single-row filter bar (`padding: 0.4rem 0.55rem`). Functional subject chips (`All`, `Anatomy`, `Physiology`, `Biochemistry`, `Community Med`, `AETCOM`, `★ Bookmarked`) scroll horizontally with smooth fade-out edge. Added compact filter toggle (`#mobile-filter-toggle-btn`) with dynamic active count badge (`#filter-active-count`) and collapsible secondary group (`#timetable-search-input`, `#session-type-select`).
  4. **Cohesive Segmented Control with Integrated Refresh**: Redesigned Today / Tomorrow / Upcoming tabs as a unified segmented control (`#EFE9E0` track, `padding: 3px`, border radius `11px`, white active pill with subtle elevation) with dynamic lecture count badges (`#tab-count-today`, `#tab-count-tomorrow`, `#tab-count-upcoming`) and integrated compact refresh button (`#btn-refresh-timetable`).
  5. **Streamlined Up Next & Live Cards**: Shortened the Up Next card (`.next-session-banner`) and Live Now card (`.live-session-banner`) into clean, 3-line layouts with compact countdown badges, prominent lecture title, and secondary lecturer information.
  6. **Design System Standardization**: Standardized borders (`1px solid var(--border-subtle)`), corner radii (`7px` - `11px`), subtle shadows (`0 1px 3px rgba(0,0,0,0.04)`), and eliminated unnecessary container nesting.
  7. **Multi-Screen Mobile Optimization**: Tuned responsive breakpoints for 360px, 390px, 430px, 640px, tablet, and desktop viewports, achieving an overall top section vertical height reduction of ~42% (from ~430px down to ~250px on mobile).
  8. **Zero Feature Regression**: Verified 100% preservation of timetable data, date calculations, iCal recurrence parsing, search/filtering, bookmarks, modals, PWA offline caching, and push notification triggers.
- **Modified Files**:
  - `timetable.html`
  - `css/timetable.css`
  - `css/timetable.min.css`
  - `js/timetable.js`
  - `js/timetable.min.js`
  - `PROJECT_LOG.md`

---

### Site-Wide Google Indexing & Comprehensive SEO Optimization: 2026-11-23 18:15:00 IST
- **Goal**:
  - Ensure all pages across Harsh's Library are 100% Google index ready, optimized for search performance and discovery, with full attribution to Harsh Kumar Saw and Late Baliram Kashyap Memorial Govt. Medical College, Jagdalpur (GMC Jagdalpur).
- **Improvements Delivered**:
  1. **Fixed Timetable Indexing Directive**:
     - `timetable.html` previously contained `<meta name="robots" content="noindex, nofollow">`, which blocked Google from indexing it.
     - Updated to: `<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">`.
  2. **Complete Sitemap Coverage (`sitemap.xml` & `sitemap.txt`)**:
     - Added `timetable.html` with high priority (`0.95`, daily update frequency).
     - Synchronized `sitemap.xml` and `sitemap.txt` across all 5 public pages (`/`, `timetable.html`, `anatomy.html`, `physiology.html`, `biochemistry.html`).
  3. **Robots.txt Crawl Directive Optimization (`robots.txt`)**:
     - Added explicit crawl permissions for `Googlebot` and `Googlebot-Image`.
     - Retained rules for social crawlers (`WhatsApp`, `Twitterbot`, `TelegramBot`, `facebookexternalhit`).
  4. **College Name & Author Branding Across SEO**:
     - Integrated college name: *Late Baliram Kashyap Memorial Govt. Medical College, Jagdalpur* / *Lt. BRKM Govt. Medical College* / *GMC Jagdalpur* into `<title>`, `<meta name="description">`, `<meta name="keywords">`, Open Graph, Twitter Cards, and schema markup.
     - Integrated author: *Harsh Kumar Saw* across author meta tags, description, keywords, Open Graph, Twitter Cards, and schema markup.
  5. **Rich Schema.org JSON-LD Structured Data**:
     - Validated Schema.org graphs on all pages with `WebSite`, `MedicalWebPage`, `CollectionPage`, `ItemList`, `BreadcrumbList`, and `Person` author (`Harsh Kumar Saw`) affiliated with `EducationalOrganization` (*Late Baliram Kashyap Memorial Govt. Medical College, Jagdalpur*).
  6. **PWA Manifest Search & Discovery (`manifest.json`)**:
     - Updated web manifest metadata with author, college name, and 1-tap shortcut for College Timetable.
  7. **Footer Semantic Consistency**:
     - Updated footer copyright on all pages to: `© 2026 Harsh Kumar Saw • [Department / Harsh's Library] • GMC Jagdalpur`.
- **Modified Files**:
  - `index.html`
  - `timetable.html`
  - `anatomy.html`
  - `physiology.html`
  - `biochemistry.html`
  - `404.html`
  - `sitemap.xml`
  - `sitemap.txt`
  - `robots.txt`
  - `manifest.json`
  - `PROJECT_LOG.md`






### Academic Timetable Filter Overflow & Polish Fix: 2026-11-23 18:45:00 IST
- **Goal**:
  - Fix filter option overflowing out of the box on the Academic Schedule / Timetable page (`timetable.html`).
  - Upgrade the visual presentation, responsive flex constraints, and mobile-first experience to look sleek, executive, and professional.
- **Root Cause Analysis**:
  - The horizontal subject pills flex child (`.filter-pills-scroll`) lacked `min-width: 0` and `flex: 1 1 0%`, causing it to enforce its full intrinsic width (~550px) on mobile viewports.
  - This pushed the `.mobile-filter-toggle-btn` completely outside the right border of `.timetable-filter-bar` ("out of the box").
  - The white container card lacked `overflow: hidden` and `box-sizing: border-box`, permitting child overflow into the viewport.
  - On expanding secondary filters, `.session-type-select` lacked `box-sizing: border-box`, spilling 18px past the container edge on mobile.
- **Improvements Delivered**:
  1. **Zero-Overflow Boundary Containment**:
     - Constrained `.timetable-filter-bar`, `.filter-main-row`, and `.filter-pills-container` with strict `box-sizing: border-box`, `min-width: 0`, and `overflow: hidden`.
     - Gave `.filter-pills-scroll` `width: 100%; min-width: 0; flex: 1 1 0%;` ensuring pills scroll effortlessly within available width on any mobile device (320px–430px) without ever pushing neighboring controls.
  2. **Refined Filter Toggle Button**:
     - Positioned `.mobile-filter-toggle-btn` firmly inside the card with `flex-shrink: 0`.
     - Added a clean SVG funnel icon, responsive label, active count badge (`#filter-active-count`), and animated chevron arrow (`.filter-toggle-icon` `▾`/`▲`).
     - Added `.has-active` visual highlight state (navy surface with butter yellow counter badge) when filters are in effect.
  3. **Bi-Directional Scroll Indicators**:
     - Added left (`::before`) and right (`::after`) gradient fade masks on `.filter-pills-container` with dynamic `.is-scrolled-start` and `.is-scrolled-end` classes in `js/timetable.js`.
  4. **Subject Pill Aesthetics**:
     - Enhanced `.sub-pill` buttons with department emojis (`🦴 Anatomy`, `🫀 Physiology`, `🧪 Biochemistry`, `🏥 Community Med`, `⚖️ AETCOM`, `★ Bookmarked`), tactile pill radius (`9999px`), active elevation shadows, and department branding colors.
  5. **Custom Styled Session Type Dropdown & Search**:
     - Gave `.session-type-select` a custom SVG chevron arrow, `text-overflow: ellipsis`, and `box-sizing: border-box`.
     - Styled `#timetable-search-input` with subtle focus rings and smooth transitions.
  6. **Desktop & Mobile Optimization**:
     - On desktop (`>= 768px`), search and session type filters are cleanly displayed side-by-side in row 2 with zero clicks required, and the mobile toggle button is hidden.
     - On mobile (`< 768px`), the collapsible secondary drawer operates seamlessly with zero horizontal overflow.
  7. **Production Minification & Cache Busting**:
     - Generated minified production assets via `python3 scripts/minify.py`.
     - Updated asset cache version in `timetable.html` (`v=1795440200`).
- **Modified Files**:
  - `timetable.html`
  - `css/timetable.css`
  - `css/timetable.min.css`
  - `js/timetable.js`
  - `js/timetable.min.js`
  - `PROJECT_LOG.md`

### Two-Way Auto-Sync: 2026-11-23 18:43:05 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 65

### Two-Way Auto-Sync: 2026-11-24 06:20:56 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 65

### Two-Way Auto-Sync: 2026-11-25 01:01:29 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 66

### Two-Way Auto-Sync: 2026-11-25 07:29:06 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 66

### Two-Way Auto-Sync: 2026-11-25 14:43:15 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-11-25 18:24:41 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-11-25 18:25:16 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-11-26 11:27:14 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-11-26 19:30:12 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-11-26 19:30:55 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-11-27 18:17:13 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-11-27 18:17:53 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-11-30 07:38:35 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-11-30 08:07:25 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-11-30 11:56:57 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-11-30 12:32:22 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-11-30 14:27:33 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 2 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 1
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-11-30 14:28:13 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-11-30 14:30:00 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-11-30 14:30:56 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-11-30 14:47:49 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-12-02 14:48:17 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-12-03 12:04:57 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-12-04 17:27:51 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Library Restored & Synced: 2026-12-07 16:51:07 UTC
- **Codebase**: Restored full MBBS Resource Library UI, workflows, PWA & service worker (cache `harsh-library-v1.3.9`)
- **CDN Sync**: Synced 68 phone PDFs with SteadyLink CDN (including updated Bajrang notes, Histology Journal, and Biochemistry Assignment)
- **Timetable Sync**: Refreshed college timetable from Google Calendar (1096 sessions)

### Two-Way Auto-Sync: 2026-12-07 17:59:49 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 68

### Two-Way Auto-Sync: 2026-12-09 13:51:06 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-12-09 16:58:08 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-12-10 08:03:06 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-12-10 11:19:54 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 67

### Two-Way Auto-Sync: 2026-12-22 11:42:17 UTC
- **Phone Deduplication**: Resolved 1 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 2
- **Total In-Sync Files**: 66

### Two-Way Auto-Sync: 2026-12-23 15:56:15 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 66

### Two-Way Auto-Sync: 2026-12-27 15:55:20 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 62

### Two-Way Auto-Sync: 2026-12-27 16:03:33 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 2
- **Total In-Sync Files**: 64

### Two-Way Auto-Sync: 2026-12-27 16:35:53 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 2
- **Total In-Sync Files**: 64

### Two-Way Auto-Sync: 2026-12-27 18:32:17 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 7
- **Total In-Sync Files**: 74

### Two-Way Auto-Sync: 2026-12-29 16:49:09 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 75

### Two-Way Auto-Sync: 2026-12-29 19:30:32 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 1 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 76

### Two-Way Auto-Sync: 2026-12-30 17:38:32 UTC
- **Phone Deduplication**: Resolved 0 duplicate(s)
- **Phone Organization**: Organized 0 root file(s)
- **Phone Deletions Synced to Website**: 0 file(s)
- **New PDFs Optimized**: 0
- **Total In-Sync Files**: 77
