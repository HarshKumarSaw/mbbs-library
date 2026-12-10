/**
 * MBBS Resource Library - College Timetable Engine
 * Vanilla JavaScript • Zero Dependencies • Asia/Kolkata Timezone (IST)
 * 
 * Sources:
 *  1. /api/timetable (Local/Server-side secure proxy)
 *  2. assets/data/timetable_college.json (Sanitized build/phone-sync cache)
 *  3. Google Calendar Public Feed via CORS proxy (fallback)
 *  4. LocalStorage offline cache (instant 0ms launch)
 */

(function () {
  "use strict";

  const PUBLIC_ICAL_URL = "https://calendar.google.com/calendar/ical/harshsaw01%40gmail.com/public/basic.ics";
  const CACHE_STORAGE_KEY = "mbbs_timetable_cache_v2";
  const SETTINGS_STORAGE_KEY = "mbbs_timetable_settings_v2";
  const BOOKMARKS_STORAGE_KEY = "mbbs_timetable_bookmarks_v2";
  const NOTES_STORAGE_KEY = "mbbs_timetable_notes_v2";
  const REFRESH_INTERVAL_MS = 15 * 60 * 1000; // 15 minutes auto-refresh

  // Default filtering keywords
  const DEFAULT_EXCLUDE_KEYWORDS = [
    "birthday", "anniversary", "marriage", "sleep", "routine", "dinner", "reading", "exercise",
    "water plants", "journaling", "brush", "freshen up", "meditation", "meditate", "planning", "eat something",
    "study session", "power hour", "revise", "revision", "canva", "times prime", "vehicle registration",
    "shopping", "groceries", "haircut", "workout", "gym", "make bed", "listen articles", "drop school",
    "growth 365", "study psychology", "study time",
    "demon slayer", "spider", "animal (a)", "animal", "stree 2", "shaitan", "movie", "netflix", "youtube", "cinema",
    "crowdsource", "aptitude test", "contrarian investing", "harsh और",
    "coaching", "🧑🏻‍🏫 coaching",
    "botany |", "chemistry |", "physics |", "zoology |",
    "aiats", "cst", "nbts", "pst", "fts", "ft-", "project phoenix", "pre-neet", "pre neet", "test darwin", "test :", "test-", "mock", "neet form",
    "bus trip", "train trip", "flight"
  ];

  const DEFAULT_COLLEGE_SUBJECTS = [
    "anatomy", "physiology", "biochemistry", "aetcom", "ece", "psm", "community medicine",
    "forensic", "pathology", "pharmacology", "microbiology", "sports & eca", "college"
  ];

  // Application State
  const state = {
    activeView: "today",       // 'today', 'tomorrow', or 'upcoming'
    userHasManuallySelectedView: false,
    selectedSubject: "all",
    selectedSessionType: "all",
    searchQuery: "",
    allCollegeSessions: [],
    lastSyncTime: null,
    isSynced: false,
    isLoading: false,
    errorMessage: null,
    manualExcludedUids: new Set(),
    customIncludeWords: [],
    customExcludeWords: [],
    strictCollegeFilter: true,
    bookmarks: new Set(),
    notes: {},
    activeSessionForModal: null,
    filtersExpandedOnMobile: false
  };

  // Helper: Unique session key
  function getSessionKey(s) {
    if (!s) return "";
    return `${s.uid}_${s.startIso || s.startDate.toISOString()}`;
  }

  // Bookmarks & Private Notes Storage Helpers
  function loadUserBookmarks() {
    try {
      const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      if (raw) return new Set(JSON.parse(raw));
    } catch (e) {
      console.warn("Could not load bookmarks", e);
    }
    return new Set();
  }

  function saveUserBookmarks() {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(Array.from(state.bookmarks)));
    } catch (e) {}
  }

  function loadUserNotes() {
    try {
      const raw = localStorage.getItem(NOTES_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.warn("Could not load notes", e);
    }
    return {};
  }

  function saveUserNote(sessionKey, text) {
    if (!sessionKey) return;
    if (!state.notes) state.notes = {};
    if (text && text.trim()) {
      state.notes[sessionKey] = text.trim();
    } else {
      delete state.notes[sessionKey];
    }
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(state.notes));
    } catch (e) {}
  }

  // DOM Elements cache
  let DOM = {};

  function initDOM() {
    DOM = {
      currentTimeBadge: document.getElementById("current-time-badge"),
      lastSyncedText: document.getElementById("last-synced-text"),
      syncUpToDateBadge: document.getElementById("sync-uptodate-badge"),
      floatingTodayBtn: document.getElementById("btn-floating-today"),
      filterPillsScroll: document.querySelector(".filter-pills-scroll"),
      filterPillsContainer: document.querySelector(".filter-pills-container"),
      refreshBtn: document.getElementById("btn-refresh-timetable"),
      filterSettingsBtn: document.getElementById("btn-filter-settings"),
      viewTabs: document.querySelectorAll(".timetable-nav-tabs .tab-btn"),
      tabTodayCount: document.getElementById("tab-count-today"),
      tabTomorrowCount: document.getElementById("tab-count-tomorrow"),
      tabUpcomingCount: document.getElementById("tab-count-upcoming"),
      subjectPills: document.querySelectorAll(".filter-pills-scroll .sub-pill"),
      typeSelect: document.getElementById("session-type-select"),
      searchInput: document.getElementById("timetable-search-input"),
      searchClear: document.getElementById("timetable-search-clear"),
      timelineContainer: document.getElementById("timetable-timeline-container"),
      nowBannerContainer: document.getElementById("now-banner-container"),
      loadingState: document.getElementById("timetable-loading-state"),
      emptyState: document.getElementById("timetable-empty-state"),
      emptyActionBtn: document.getElementById("btn-empty-view-upcoming"),
      errorState: document.getElementById("timetable-error-state"),
      errorDetailsText: document.getElementById("error-details-text"),
      retryBtn: document.getElementById("btn-retry-fetch"),
      // Filter expansion on mobile
      mobileFilterToggleBtn: document.getElementById("mobile-filter-toggle-btn"),
      filterActiveCount: document.getElementById("filter-active-count"),
      secondaryFiltersGroup: document.getElementById("timetable-secondary-filters"),
      // Jump bar
      jumpBar: document.getElementById("timetable-jump-bar"),
      jumpDatePicker: document.getElementById("timetable-jump-date-input"),
      jumpPillBtns: document.querySelectorAll(".jump-pill-btn"),
      // Modals
      detailsModal: document.getElementById("session-details-modal"),
      detailsCloseBtn: document.getElementById("session-details-close"),
      detailsTitle: document.getElementById("modal-session-title"),
      detailsTime: document.getElementById("modal-session-time"),
      detailsSubjectBadge: document.getElementById("modal-subject-badge"),
      detailsTypeBadge: document.getElementById("modal-type-badge"),
      detailsFaculty: document.getElementById("modal-session-faculty"),
      detailsCompetency: document.getElementById("modal-session-competency"),
      detailsLocation: document.getElementById("modal-session-location"),
      detailsDescription: document.getElementById("modal-session-description"),
      detailsExportIcsBtn: document.getElementById("modal-export-ics-btn"),
      modalPrivateNoteInput: document.getElementById("modal-private-note-input"),
      modalNoteSavedStatus: document.getElementById("modal-note-saved-status"),
      modalBookmarkBtn: document.getElementById("modal-bookmark-btn"),
      modalBookmarkLabel: document.getElementById("modal-bookmark-label"),
      // Settings Modal
      settingsModal: document.getElementById("timetable-settings-modal"),
      settingsCloseBtn: document.getElementById("settings-modal-close"),
      strictFilterToggle: document.getElementById("toggle-strict-filter"),
      customIncludeInput: document.getElementById("settings-custom-include"),
      customExcludeInput: document.getElementById("settings-custom-exclude"),
      settingsSaveBtn: document.getElementById("btn-save-settings"),
      settingsResetBtn: document.getElementById("btn-reset-settings")
    };
  }

  // --- Date & Timezone Helpers (Strict Asia/Kolkata IST) ---
  function getNowInKolkata() {
    // Current time shifted to Asia/Kolkata
    const now = new Date();
    const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
    const kolkataOffsetMs = 5.5 * 3600000; // UTC +5:30
    return new Date(utcTime + kolkataOffsetMs);
  }

  function getTomorrowDateObj(now) {
    return new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
  }

  function shouldAutoShowTomorrow(now, sessions) {
    const todayY = now.getFullYear();
    const todayM = now.getMonth();
    const todayD = now.getDate();

    const todaySessions = (sessions || []).filter((s) => {
      const d = s.startDate;
      return d.getFullYear() === todayY && d.getMonth() === todayM && d.getDate() === todayD;
    });

    const teachingToday = todaySessions.filter(
      (s) => s.subject !== "holiday" && s.sessionType !== "holiday" && s.subject !== "break"
    );
    const isHoliday = todaySessions.some(
      (s) => s.subject === "holiday" || s.sessionType === "holiday"
    );
    const isSunday = now.getDay() === 0;

    // 1. If someone is looking at the timetable after 5:00 PM (17:00 IST onwards)
    const isAfter5PM = now.getHours() >= 17;

    // 2. Today is a holiday
    // 3. Today has no classes (e.g. Sunday, vacation, or non-scheduled day)
    return isAfter5PM || isHoliday || isSunday || (sessions.length > 0 && teachingToday.length === 0);
  }

  function formatTimeAMPM(dateObj) {
    let hours = dateObj.getHours();
    let minutes = dateObj.getMinutes();
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;
    const strMinutes = minutes < 10 ? "0" + minutes : minutes;
    const strHours = hours < 10 ? "0" + hours : hours;
    return `${strHours}:${strMinutes} ${ampm}`;
  }

  function formatDateHuman(dateObj) {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${days[dateObj.getDay()]}, ${dateObj.getDate()} ${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
  }

  function formatRelativeDay(targetDate, todayDate) {
    const targetMid = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());
    const todayMid = new Date(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate());
    const diffDays = Math.round((targetMid - todayMid) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Tomorrow";
    if (diffDays === -1) return "Yesterday";
    if (diffDays > 1 && diffDays <= 6) return `In ${diffDays} days`;
    return "";
  }

  function formatDateKey(dateObj) {
    if (!dateObj) return "";
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function parseIcsDate(dtStr) {
    if (!dtStr) return null;
    const isUtc = dtStr.endsWith("Z");
    const clean = dtStr.replace("Z", "");
    let year, month, day, hour = 0, minute = 0, second = 0;

    if (clean.includes("T")) {
      const parts = clean.split("T");
      year = parseInt(parts[0].substr(0, 4), 10);
      month = parseInt(parts[0].substr(4, 2), 10) - 1;
      day = parseInt(parts[0].substr(6, 2), 10);
      hour = parseInt(parts[1].substr(0, 2), 10);
      minute = parseInt(parts[1].substr(2, 2), 10);
      second = parseInt(parts[1].substr(4, 2), 10);
    } else {
      year = parseInt(clean.substr(0, 4), 10);
      month = parseInt(clean.substr(4, 2), 10) - 1;
      day = parseInt(clean.substr(6, 2), 10);
    }

    if (isUtc) {
      // Add 5h 30m to convert UTC to IST
      const d = new Date(Date.UTC(year, month, day, hour, minute, second));
      d.setUTCMinutes(d.getUTCMinutes() + 330);
      return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds());
    } else {
      // Already floating/IST
      return new Date(year, month, day, hour, minute, second);
    }
  }

  // --- Filtering & Heuristics ---
  function isCollegeEvent(summary, desc, loc, startDt, endDt) {
    if (!summary) return false;
    const sLow = summary.toLowerCase().trim();
    const dLow = (desc || "").toLowerCase();
    const lLow = (loc || "").toLowerCase();
    const fullText = `${sLow} ${dLow} ${lLow}`;

    // Custom include override
    for (const inc of state.customIncludeWords) {
      if (inc && sLow.includes(inc)) return true;
    }

    // Custom exclude override
    for (const exc of state.customExcludeWords) {
      if (exc && sLow.includes(exc)) return false;
    }

    if (state.strictCollegeFilter) {
      // 1. Check default exclusion keywords
      for (const exc of DEFAULT_EXCLUDE_KEYWORDS) {
        if (sLow.includes(exc)) return false;
      }

      // 2. Skip broad 8h umbrella block
      if (summary === "🏫 College" || summary === "College") {
        if (startDt && endDt) {
          const durationHrs = (endDt.getTime() - startDt.getTime()) / (1000 * 60 * 60);
          if (durationHrs >= 6 || (startDt.getHours() <= 9 && endDt.getHours() >= 17)) {
            return false;
          }
        } else if (sLow === "college") {
          return false;
        }
      }

      // 3. Check positive college & holiday indicators
      const collegeKeywords = [
        "anatomy", "physiology", "biochemistry", "pathology", "pharmacology", "microbiology",
        "community medicine", "psm", "forensic", "aetcom", "ece", "sports & eca", "sports", "holiday",
        "medical college", "dissection", "doap", "sgt", "histology", "sdl", "recess", "lunch"
      ];
      for (const subj of collegeKeywords) {
        if (fullText.includes(subj)) return true;
      }

      // 4. Mon-Sat 9:00 AM - 5:00 PM college timing check (future-proof inclusion)
      if (startDt) {
        const day = startDt.getDay();
        if (day >= 1 && day <= 6) {
          // Starts between 08:30 and 16:59
          const hr = startDt.getHours();
          if (hr >= 8 && hr < 17) {
            return true;
          }
        }
      }

      return false;
    }

    return true;
  }

  function isActualExam(title, desc) {
    const t = (title || "").trim();
    const d = (desc || "").trim();
    const lowerT = t.toLowerCase();

    // Exclude medical diagnostics and patient examinations:
    if (/\b(function test|test for|tests for|benedict|molisch|heat coagulation|examination of|physical examination|clinical examination|microscopic examination)\b/i.test(lowerT)) {
      return false;
    }

    // Positive matches for student tests/exams:
    // PCT (Part Completion Test)
    if (/\b(pct|part completion test)\b/i.test(lowerT)) {
      return true;
    }
    // Class / Histology / Unit / Weekly / MCQ Test
    if (/\b(class|histology|unit|weekly|monthly|surprise|mcq|spotter|spotting)\s*test\b/i.test(lowerT)) {
      return true;
    }
    // Internal Assessment / Term Exams / OSPE / OSCE / Viva
    if (/\b(internal assessment|term exam|terminal exam|semester exam|preliminary exam|send-up exam|final exam|university exam|prof exam|ospe|osce|spotting exam|theory exam|practical exam|viva\s*voce)\b/i.test(lowerT)) {
      return true;
    }

    return false;
  }

  function isExamSession(s) {
    if (!s) return false;
    return s.sessionType === "test_exam" || isActualExam(s.title, s.cleanDesc || s.description);
  }

  function detectSubject(summary, desc, loc) {
    const t = (summary || "").trim();
    const d = (desc || "").trim();
    const l = (loc || "").trim();
    const titleLow = t.toLowerCase();
    const fullText = `${t} ${d} ${l}`.toLowerCase();

    // 1. Break / Lunch
    if (titleLow.includes("lunch") || titleLow.includes("break") || titleLow.includes("recess")) {
      return "break";
    }

    // 2. Holiday
    if (titleLow.includes("holiday") || titleLow.includes("vacation") || titleLow.includes("dussehra") || titleLow.includes("diwali") || titleLow.includes("closed")) {
      return "holiday";
    }

    // 3. Sports & ECA
    if (titleLow.includes("sports") || titleLow.includes("eca")) {
      return "sports";
    }

    // 4. Community Medicine
    if (titleLow.includes("community medicine") || /\b(psm|cm\s*\d)\b/i.test(fullText)) {
      return "community";
    }

    // 5. Core Departments by Title or Competency Code
    // Anatomy (AN xx.x, dissection, histology, osteo, vertebra, ribs, etc.)
    if (/\b(anatomy|dissection|histology|osteo|embryology)\b/i.test(titleLow) || /\ban\s*\d/i.test(fullText)) {
      return "anatomy";
    }
    // Physiology (PY xx.x, hematology, etc.)
    if (/\b(physiology|hematology|haematology)\b/i.test(titleLow) || /\bpy\s*\d/i.test(fullText)) {
      return "physiology";
    }
    // Biochemistry (BC xx.x, etc.)
    if (/\b(biochemistry)\b/i.test(titleLow) || /\bbc\s*\d/i.test(fullText)) {
      return "biochemistry";
    }

    // 6. Specific Anatomical structures in osteology/DOAP
    if (/\b(vertebra|rib|sternum|joint|fossa|muscle|nerve|artery|bone|skull|thorax|upper limb|lower limb|abdomen|pelvis)\b/i.test(fullText)) {
      return "anatomy";
    }

    // 7. Heuristic keywords in full text
    if (/\b(biochemistry|urine sample|lipid|protein|carbohydrate|vitamins|minerals|enzymes)\b/i.test(fullText)) {
      return "biochemistry";
    }
    if (/\b(physiology|ecg|blood pressure|cranial nerve|git disorders|salivary|pancreas|colon)\b/i.test(fullText)) {
      return "physiology";
    }
    if (/\b(anatomy|dissection|histology|pericardium|mediastinum|heart|lungs|atrium)\b/i.test(fullText)) {
      return "anatomy";
    }

    return "general";
  }

  function detectSessionType(summary, desc) {
    const title = (summary || "").trim();
    const d = (desc || "").trim();
    const lowerT = title.toLowerCase();
    const fullText = `${title} ${d}`.toLowerCase();

    if (lowerT.includes("lunch") || lowerT.includes("break") || lowerT.includes("recess")) {
      return "break";
    }
    if (lowerT.includes("holiday") || lowerT.includes("vacation")) {
      return "holiday";
    }
    if (isActualExam(title, desc)) {
      return "test_exam";
    }
    if (lowerT.includes("(dh)") || lowerT.includes("dissection")) {
      return "dissection";
    }
    if (lowerT.includes("practical") || fullText.includes("(practical)")) {
      return "practical";
    }
    if (lowerT.includes("(l)") || lowerT.includes("lecture") || lowerT.includes("(l):") || lowerT.startsWith("l:")) {
      return "lecture";
    }
    if (lowerT.includes("(sgt)") || lowerT.includes("doap") || lowerT.includes("tutorial")) {
      return "sgt_doap";
    }
    if (lowerT.includes("sdl") || lowerT.includes("self-directed")) {
      return "sdl";
    }
    if (lowerT.includes("aetcom")) {
      return "aetcom";
    }
    if (lowerT.includes("ece") || lowerT.includes("early clinical exposure")) {
      return "ece";
    }
    if (lowerT.includes("sports") || lowerT.includes("eca")) {
      return "sports";
    }

    // Context in description if title didn't specify
    if (fullText.includes("(dh)") || fullText.includes("dissection")) {
      return "dissection";
    }
    if (fullText.includes("practical")) {
      return "practical";
    }
    if (fullText.includes("(sgt)") || fullText.includes("doap") || fullText.includes("tutorial")) {
      return "sgt_doap";
    }
    if (fullText.includes("sdl")) {
      return "sdl";
    }
    if (fullText.includes("(l)") || fullText.includes("lecture")) {
      return "lecture";
    }

    return "lecture";
  }

  function extractMetadata(title, desc, subject) {
    let faculty = "";
    let competency = "";
    const cleanLines = [];

    const normalizedDesc = (desc || "")
      .replace(/\\n/g, "\n")
      .replace(/\\,/g, ",")
      .replace(/\\;/g, ";");

    const lines = normalizedDesc.split("\n");
    for (const rawLine of lines) {
      const line = rawLine.trim();
      const lower = line.toLowerCase();
      if (lower.startsWith("faculty:") || lower.includes("| faculty:")) {
        const parts = line.split(/faculty:/i);
        faculty = parts[parts.length - 1].trim();
        faculty = faculty.split(/department:|special class:|practical preparation:/i)[0].trim().replace(/^\(|\)$/g, "").trim();
      } else if (lower.startsWith("competency:")) {
        competency = line.substring(11).trim();
      } else {
        cleanLines.push(line);
      }
    }

    // Check competency in title if not in description, e.g. (AN 13.3) or (BC 5.1)
    if (!competency && title) {
      const compMatch = title.match(/\b(AN|BC|PY)\s*\d+(\.\d+)?(-\d+(\.\d+)?)?\b/i);
      if (compMatch) {
        competency = compMatch[0].toUpperCase();
      }
    }

    // Check teacher initials in title
    if (!faculty && title) {
      const initialsMap = {
        BNK: "Dr. Bakhshilal Kumar (BNK)",
        HBS: "Dr. Hemlata B. Sheik (HBS)",
        SD: "Dr. Shreya Dhurandher (SD)",
        R: "Dr. Ritika (R)",
        AR: "Dr. Anantika Rai (AR)",
        FKK: "Dr. Firoj Kumar Khare (FKK)",
        FK: "Dr. Firoj Kumar Khare (FK)"
      };
      for (const [init, name] of Object.entries(initialsMap)) {
        if (new RegExp(`\\b${init}\\b`).test(title)) {
          faculty = name;
          break;
        }
      }
    }

    // Fallback if no specific teacher name
    if (!faculty) {
      if (subject === "anatomy") faculty = "Anatomy Faculty";
      else if (subject === "physiology") faculty = "Physiology Faculty";
      else if (subject === "biochemistry") faculty = "Biochemistry Faculty";
      else if (subject === "aetcom") faculty = "AETCOM Faculty";
      else if (subject === "ece") faculty = "ECE Faculty";
      else if (subject === "break") faculty = "Lunch Break";
      else if (subject === "holiday") faculty = "College Holiday";
      else faculty = "Department Faculty";
    }

    return {
      faculty,
      competency,
      cleanDesc: cleanLines.filter(Boolean).join("\n")
    };
  }

  // --- iCal Feed Parser & Recurrence Engine ---
  function parseIcalString(rawIcs) {
    // Unfold lines
    const unfolded = rawIcs.replace(/\r?\n[ \t]/g, "");
    const rawEvents = unfolded.split("BEGIN:VEVENT");

    const baseRecurring = [];
    const overrides = {};
    const exdates = {};
    const standalone = [];

    for (let i = 1; i < rawEvents.length; i++) {
      const ev = rawEvents[i];
      const uidMatch = ev.match(/UID:(.*)/);
      const sumMatch = ev.match(/SUMMARY:(.*)/);
      const startMatch = ev.match(/DTSTART(?:;[^:]+)?:([0-9TZ]+)/);

      if (!uidMatch || !sumMatch || !startMatch) continue;

      const uid = uidMatch[1].trim();
      const summary = sumMatch[1].replace(/\\,/g, ",").replace(/\\;/g, ";").trim();
      const descMatch = ev.match(/DESCRIPTION:(.*)/);
      const desc = descMatch ? descMatch[1].replace(/\\n/g, "\n").replace(/\\,/g, ",").trim() : "";
      const locMatch = ev.match(/LOCATION:(.*)/);
      const loc = locMatch ? locMatch[1].replace(/\\,/g, ",").trim() : "";
      const statusMatch = ev.match(/STATUS:(.*)/);
      const status = statusMatch ? statusMatch[1].trim() : "CONFIRMED";

      if (status.toUpperCase() === "CANCELLED") continue;
      if (state.manualExcludedUids.has(uid)) continue;

      const startDt = parseIcsDate(startMatch[1].trim());
      if (!startDt) continue;

      const endMatch = ev.match(/DTEND(?:;[^:]+)?:([0-9TZ]+)/);
      let endDt = endMatch ? parseIcsDate(endMatch[1].trim()) : new Date(startDt.getTime() + 60 * 60 * 1000);

      if (!isCollegeEvent(summary, desc, loc, startDt, endDt)) continue;

      // Parse EXDATE
      const exRegex = /EXDATE(?:;[^:]+)?:([0-9TZ,]+)/g;
      let exMatch;
      while ((exMatch = exRegex.exec(ev)) !== null) {
        const parts = exMatch[1].split(",");
        for (const p of parts) {
          const exDt = parseIcsDate(p.trim());
          if (exDt) {
            const exKey = `${exDt.getFullYear()}${String(exDt.getMonth() + 1).padStart(2, "0")}${String(exDt.getDate()).padStart(2, "0")}`;
            if (!exdates[uid]) exdates[uid] = new Set();
            exdates[uid].add(exKey);
          }
        }
      }

      const rruleMatch = ev.match(/RRULE:(.*)/);
      const recidMatch = ev.match(/RECURRENCE-ID(?:;[^:]+)?:([0-9TZ]+)/);
      const subject = detectSubject(summary, desc, loc);
      const meta = extractMetadata(summary, desc, subject);

      let finalTitle = summary;
      let finalFaculty = meta.faculty;
      if (subject === "break") {
        finalTitle = "Lunch Break";
        finalFaculty = "Recess / Lunch";
      }

      const isAllDay = !startMatch[1].includes("T") || (startDt.getHours() === 0 && startDt.getMinutes() === 0 && endDt.getHours() === 0 && endDt.getMinutes() === 0 && (endDt.getTime() - startDt.getTime() >= 86400000));

      const eventObj = {
        uid,
        title: finalTitle,
        description: desc,
        cleanDesc: meta.cleanDesc,
        faculty: finalFaculty,
        competency: meta.competency,
        location: loc || "Lt. BRKM Govt. Medical College, Jagdalpur",
        startDate: startDt,
        endDate: endDt,
        startIso: startDt.toISOString(),
        endIso: endDt.toISOString(),
        allDay: isAllDay,
        subject: subject,
        sessionType: detectSessionType(summary, desc),
        rawRrule: rruleMatch ? rruleMatch[1].trim() : null
      };

      if (recidMatch) {
        const recDt = parseIcsDate(recidMatch[1].trim());
        if (recDt) {
          const recKey = `${recDt.getFullYear()}${String(recDt.getMonth() + 1).padStart(2, "0")}${String(recDt.getDate()).padStart(2, "0")}_${String(recDt.getHours()).padStart(2, "0")}${String(recDt.getMinutes()).padStart(2, "0")}`;
          overrides[`${uid}_${recKey}`] = eventObj;
        }
      } else if (rruleMatch) {
        baseRecurring.push(eventObj);
      } else {
        standalone.push(eventObj);
      }
    }

    // Expand recurrence for semester window (4 weeks past to 26 weeks future)
    const now = getNowInKolkata();
    const windowStart = new Date(now.getTime() - (28 * 24 * 60 * 60 * 1000));
    const windowEnd = new Date(now.getTime() + (182 * 24 * 60 * 60 * 1000));

    const expandedList = [];

    // Add standalone
    for (const ev of standalone) {
      if (ev.startDate >= windowStart && ev.startDate < windowEnd) {
        expandedList.push(ev);
      }
    }

    const dayCodeMap = { MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6, SU: 0 };

    // Expand recurring
    for (const rev of baseRecurring) {
      const rule = rev.rawRrule || "";
      const durationMs = rev.endDate.getTime() - rev.startDate.getTime();
      const parts = {};
      rule.split(";").forEach((p) => {
        const idx = p.indexOf("=");
        if (idx > 0) parts[p.substring(0, idx).trim().toUpperCase()] = p.substring(idx + 1).trim();
      });

      const freq = parts.FREQ || "WEEKLY";
      const interval = parseInt(parts.INTERVAL || "1", 10) || 1;
      const count = parseInt(parts.COUNT || "999999", 10) || 999999;
      let untilDt = null;
      if (parts.UNTIL) {
        untilDt = parseIcsDate(parts.UNTIL);
      }

      const bydaysRaw = parts.BYDAY || "";
      const bydays = bydaysRaw.split(",").map((d) => dayCodeMap[d.trim().substr(0, 2).toUpperCase()]).filter((d) => d !== undefined);

      let generated = 0;
      const uid = rev.uid;

      const addInstance = (dtStart) => {
        const dKey = `${dtStart.getFullYear()}${String(dtStart.getMonth() + 1).padStart(2, "0")}${String(dtStart.getDate()).padStart(2, "0")}`;
        const dtKey = `${dKey}_${String(dtStart.getHours()).padStart(2, "0")}${String(dtStart.getMinutes()).padStart(2, "0")}`;

        if (exdates[uid] && exdates[uid].has(dKey)) return;
        if (overrides[`${uid}_${dtKey}`]) {
          expandedList.push(overrides[`${uid}_${dtKey}`]);
          return;
        }

        const inst = Object.assign({}, rev);
        inst.startDate = new Date(dtStart.getTime());
        inst.endDate = new Date(dtStart.getTime() + durationMs);
        inst.startIso = inst.startDate.toISOString();
        inst.endIso = inst.endDate.toISOString();
        expandedList.push(inst);
      };

      if (bydays.length > 0 && freq === "WEEKLY") {
        const dayOfWeek = rev.startDate.getDay();
        const diffToMonday = (dayOfWeek + 6) % 7;
        const startMonday = new Date(rev.startDate.getTime() - (diffToMonday * 24 * 60 * 60 * 1000));
        let curWeek = new Date(startMonday.getTime());

        while (curWeek < windowEnd && generated < count) {
          for (let dOffset = 0; dOffset < 7; dOffset++) {
            const dayDt = new Date(curWeek.getTime() + (dOffset * 24 * 60 * 60 * 1000));
            dayDt.setHours(rev.startDate.getHours(), rev.startDate.getMinutes(), rev.startDate.getSeconds(), 0);

            if (dayDt < rev.startDate) continue;
            if (untilDt && dayDt > untilDt) break;

            if (bydays.includes(dayDt.getDay())) {
              if (dayDt >= windowStart && dayDt < windowEnd) {
                addInstance(dayDt);
              }
              generated++;
              if (generated >= count) break;
            }
          }
          curWeek.setDate(curWeek.getDate() + (7 * interval));
        }
      } else {
        let cur = new Date(rev.startDate.getTime());
        while (cur < windowEnd && generated < count) {
          if (untilDt && cur > untilDt) break;
          if (cur >= windowStart) {
            addInstance(cur);
          }
          generated++;
          if (freq === "WEEKLY") {
            cur.setDate(cur.getDate() + (7 * interval));
          } else {
            cur.setDate(cur.getDate() + interval);
          }
        }
      }
    }

    // Sort chronologically
    expandedList.sort((a, b) => a.startDate.getTime() - b.startDate.getTime());

    // Deduplicate overlapping generic sessions
    let deduplicated = [];
    const timeSlotMap = new Map();

    for (const ev of expandedList) {
      // Exclude umbrella full-day 9AM-5PM College block
      if (ev.title === "🏫 College" && ev.startDate.getHours() === 9 && ev.endDate.getHours() === 17) {
        continue;
      }

      const slotKey = `${ev.startDate.toDateString()}_${ev.startDate.getHours()}:${ev.startDate.getMinutes()}_${ev.subject}`;
      if (timeSlotMap.has(slotKey)) {
        const existing = timeSlotMap.get(slotKey);
        // If current has specific topic (colon or dash) and existing is generic (e.g. Anatomy (L))
        if ((ev.title.includes(":") || ev.title.includes("–")) && !existing.title.includes(":")) {
          timeSlotMap.set(slotKey, ev);
        }
      } else {
        timeSlotMap.set(slotKey, ev);
      }
    }

    timeSlotMap.forEach((ev) => deduplicated.push(ev));

    // Auto-inject standard Lunch Break (01:00 PM – 02:00 PM) for college days lacking lunch break
    const byDateMap = new Map();
    for (const ev of deduplicated) {
      const dStr = ev.startDate.toDateString();
      if (!byDateMap.has(dStr)) byDateMap.set(dStr, []);
      byDateMap.get(dStr).push(ev);
    }

    byDateMap.forEach((dayEvents, dStr) => {
      const firstEv = dayEvents[0];
      const dayOfWeek = firstEv.startDate.getDay();
      if (dayOfWeek === 0) return; // Skip Sunday

      // Only inject on active college days with classes (not solely an all-day holiday)
      const isHoliday = dayEvents.some((e) => e.subject === "holiday");
      if (isHoliday) return;

      const hasClasses = dayEvents.some((e) => e.subject !== "break");
      if (!hasClasses) return;

      const hasLunch = dayEvents.some((e) => e.startDate.getHours() === 13);
      if (!hasLunch) {
        const d = firstEv.startDate;
        const lunchStart = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 13, 0, 0);
        const lunchEnd = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 14, 0, 0);
        const ymd = `${lunchStart.getFullYear()}-${String(lunchStart.getMonth() + 1).padStart(2, "0")}-${String(lunchStart.getDate()).padStart(2, "0")}`;

        deduplicated.push({
          uid: `college_lunch_${ymd}`,
          title: "Lunch Break",
          description: "Daily college lunch recess (01:00 PM – 02:00 PM).",
          cleanDesc: "Daily college lunch recess (01:00 PM – 02:00 PM).",
          faculty: "Recess / Lunch",
          competency: "",
          location: "College Campus / Cafeteria",
          startDate: lunchStart,
          endDate: lunchEnd,
          startIso: lunchStart.toISOString(),
          endIso: lunchEnd.toISOString(),
          subject: "break",
          sessionType: "break",
          rawRrule: null
        });
      }
    });

    // Clean up any break on a day that has a holiday
    const holidayDates = new Set(deduplicated.filter((e) => e.subject === "holiday").map((e) => e.startDate.toDateString()));
    deduplicated = deduplicated.filter((e) => !(holidayDates.has(e.startDate.toDateString()) && e.subject === "break"));

    deduplicated.sort((a, b) => a.startDate.getTime() - b.startDate.getTime());

    return deduplicated;
  }

  // --- Network Fetch Pipeline ---
  async function fetchTimetableData(forceRefresh = false) {
    setLoading(true);
    state.errorMessage = null;

    // 1. Try local / server-side proxy endpoint first
    try {
      const proxyUrl = forceRefresh ? "/api/timetable?refresh=1" : "/api/timetable";
      const resp = await fetch(proxyUrl, { cache: forceRefresh ? "reload" : "default" });
      if (resp.ok) {
        const icsText = await resp.text();
        if (icsText && icsText.includes("BEGIN:VCALENDAR")) {
          const sessions = parseIcalString(icsText);
          onFetchSuccess(sessions, "proxy");
          return;
        }
      }
    } catch (_) {
      // Proxy not running (e.g. running statically on GitHub Pages)
    }

    // 2. Try pre-synced college JSON cache
    try {
      const jsonUrl = `assets/data/timetable_college.json?t=${Date.now()}`;
      const jsonResp = await fetch(jsonUrl, { cache: forceRefresh ? "reload" : "no-cache" });
      if (jsonResp.ok) {
        const data = await jsonResp.json();
        if (data && Array.isArray(data.events) && data.events.length > 0) {
          const parsed = data.events.map((e) => {
            const startDt = new Date(e.start.replace(" ", "T"));
            const endDt = new Date(e.end.replace(" ", "T"));
            const sub = e.subject || detectSubject(e.title, e.description, e.location);
            const meta = extractMetadata(e.title, e.description, sub);
            const isAllDay = Boolean(e.all_day || (startDt.getHours() === 0 && startDt.getMinutes() === 0 && endDt.getHours() === 0 && endDt.getMinutes() === 0 && (endDt.getTime() - startDt.getTime() >= 86400000)));
            return {
              uid: e.uid,
              title: e.title,
              description: e.description,
              cleanDesc: meta.cleanDesc,
              faculty: e.faculty || meta.faculty,
              competency: e.competency || meta.competency,
              location: e.location || "Lt. BRKM Govt. Medical College, Jagdalpur",
              startDate: startDt,
              endDate: endDt,
              startIso: startDt.toISOString(),
              endIso: endDt.toISOString(),
              allDay: isAllDay,
              subject: sub,
              sessionType: e.session_type || detectSessionType(e.title, e.description)
            };
          });
          onFetchSuccess(parsed, "pre_synced");
          return;
        }
      }
    } catch (_) {}

    // 3. Fallback: Public feed via CORS Proxy (Only uses public URL; never leaks private token)
    try {
      const corsProxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(PUBLIC_ICAL_URL)}`;
      const pubResp = await fetch(corsProxyUrl);
      if (pubResp.ok) {
        const icsText = await pubResp.text();
        if (icsText && icsText.includes("BEGIN:VCALENDAR")) {
          const sessions = parseIcalString(icsText);
          onFetchSuccess(sessions, "cors_public");
          return;
        }
      }
    } catch (_) {}

    // 4. Fallback to localStorage offline cache
    const cached = loadFromLocalStorage();
    if (cached && cached.length > 0) {
      onFetchSuccess(cached, "offline_cache");
      return;
    }

    // All failed
    setLoading(false);
    showError("Could not load timetable feed. Please check your internet connection or verify the proxy server is running.");
  }

  function onFetchSuccess(sessions, sourceMode) {
    state.allCollegeSessions = sessions;
    state.lastSyncTime = new Date();
    state.isSynced = (sourceMode === "proxy" || sourceMode === "college_json" || sourceMode === "direct_ical");
    setLoading(false);
    saveToLocalStorage(sessions);
    updateLastSyncedDisplay();

    // Smart default view: show Tomorrow instead of Today after 5 PM, or if today is holiday / no classes
    if (!state.userHasManuallySelectedView) {
      const now = getNowInKolkata();
      const autoTomorrow = shouldAutoShowTomorrow(now, sessions);
      state.activeView = autoTomorrow ? "tomorrow" : "today";
      if (DOM.viewTabs) {
        DOM.viewTabs.forEach((tab) => {
          const isActive = tab.getAttribute("data-view") === state.activeView;
          tab.classList.toggle("active", isActive);
          tab.setAttribute("aria-selected", isActive ? "true" : "false");
        });
      }
    }

    renderAll();
  }

  function saveToLocalStorage(sessions) {
    try {
      const lightweight = sessions.slice(0, 400).map((s) => ({
        uid: s.uid,
        title: s.title,
        description: s.description,
        cleanDesc: s.cleanDesc,
        faculty: s.faculty,
        competency: s.competency,
        location: s.location,
        startIso: s.startIso,
        endIso: s.endIso,
        subject: s.subject,
        sessionType: s.sessionType
      }));
      localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify({
        timestamp: Date.now(),
        sessions: lightweight
      }));
    } catch (_) {}
  }

  function loadFromLocalStorage() {
    try {
      const raw = localStorage.getItem(CACHE_STORAGE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (data && Array.isArray(data.sessions)) {
        return data.sessions.map((s) => ({
          uid: s.uid,
          title: s.title,
          description: s.description,
          cleanDesc: s.cleanDesc,
          faculty: s.faculty,
          competency: s.competency,
          location: s.location,
          startDate: new Date(s.startIso),
          endDate: new Date(s.endIso),
          startIso: s.startIso,
          endIso: s.endIso,
          subject: s.subject,
          sessionType: s.sessionType
        }));
      }
    } catch (_) {}
    return null;
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (raw) {
        const obj = JSON.parse(raw);
        state.strictCollegeFilter = obj.strictCollegeFilter !== false;
        state.customIncludeWords = Array.isArray(obj.customIncludeWords) ? obj.customIncludeWords : [];
        state.customExcludeWords = Array.isArray(obj.customExcludeWords) ? obj.customExcludeWords : [];
        state.manualExcludedUids = new Set(Array.isArray(obj.manualExcludedUids) ? obj.manualExcludedUids : []);
      }
    } catch (_) {}
  }

  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify({
        strictCollegeFilter: state.strictCollegeFilter,
        customIncludeWords: state.customIncludeWords,
        customExcludeWords: state.customExcludeWords,
        manualExcludedUids: Array.from(state.manualExcludedUids)
      }));
    } catch (_) {}
  }

  // --- UI Renderers ---
  function renderAll() {
    updateCounts();
    renderHappeningNowBanner();
    renderTimeline();
    updateActiveFilterCount();
  }

  function getFilteredSessions() {
    let list = state.allCollegeSessions.slice();

    // Subject Filter (including personal bookmarks & exams quick-filter)
    if (state.selectedSubject === "bookmarks") {
      list = list.filter((s) => state.bookmarks.has(getSessionKey(s)));
    } else if (state.selectedSubject === "exams") {
      list = list.filter((s) => isExamSession(s));
    } else if (state.selectedSubject !== "all") {
      list = list.filter((s) => s.subject === state.selectedSubject);
    }

    // Session Type Filter
    if (state.selectedSessionType !== "all") {
      list = list.filter((s) => {
        if (state.selectedSessionType === "test_exam") {
          return isExamSession(s);
        }
        return s.sessionType === state.selectedSessionType;
      });
    }

    // Search Query
    if (state.searchQuery.trim()) {
      const q = state.searchQuery.toLowerCase().trim();
      list = list.filter((s) => {
        return (
          s.title.toLowerCase().includes(q) ||
          (s.faculty && s.faculty.toLowerCase().includes(q)) ||
          (s.competency && s.competency.toLowerCase().includes(q)) ||
          (s.location && s.location.toLowerCase().includes(q)) ||
          (s.description && s.description.toLowerCase().includes(q))
        );
      });
    }

    return list;
  }

  function updateActiveFilterCount() {
    let count = 0;
    if (state.selectedSubject !== "all") count++;
    if (state.selectedSessionType !== "all") count++;
    if (state.searchQuery.trim()) count++;

    if (DOM.filterActiveCount) {
      if (count > 0) {
        DOM.filterActiveCount.textContent = count;
        DOM.filterActiveCount.style.display = "inline-flex";
        if (DOM.mobileFilterToggleBtn) DOM.mobileFilterToggleBtn.classList.add("has-active");
      } else {
        DOM.filterActiveCount.style.display = "none";
        if (DOM.mobileFilterToggleBtn) DOM.mobileFilterToggleBtn.classList.remove("has-active");
      }
    }
  }

  function updateCounts() {
    const now = getNowInKolkata();
    const todayY = now.getFullYear();
    const todayM = now.getMonth();
    const todayD = now.getDate();

    const todaySessions = state.allCollegeSessions.filter((s) => {
      const d = s.startDate;
      return d.getFullYear() === todayY && d.getMonth() === todayM && d.getDate() === todayD;
    });
    const todayTeaching = todaySessions.filter((s) => s.subject !== "break" && s.subject !== "holiday");
    if (DOM.tabTodayCount) DOM.tabTodayCount.textContent = todayTeaching.length;

    // Tomorrow sessions
    const tomDate = getTomorrowDateObj(now);
    const tomY = tomDate.getFullYear();
    const tomM = tomDate.getMonth();
    const tomD = tomDate.getDate();
    const tomorrowSessions = state.allCollegeSessions.filter((s) => {
      const d = s.startDate;
      return d.getFullYear() === tomY && d.getMonth() === tomM && d.getDate() === tomD;
    });
    const tomorrowTeaching = tomorrowSessions.filter((s) => s.subject !== "break" && s.subject !== "holiday");
    if (DOM.tabTomorrowCount) DOM.tabTomorrowCount.textContent = tomorrowTeaching.length;

    // Upcoming sessions (next 14 days)
    const upcomingEnd = new Date(now.getTime() + (14 * 24 * 60 * 60 * 1000));
    const upcomingSessions = state.allCollegeSessions.filter((s) => {
      return s.startDate >= now && s.startDate < upcomingEnd;
    });
    const upcomingTeaching = upcomingSessions.filter((s) => s.subject !== "break" && s.subject !== "holiday");
    if (DOM.tabUpcomingCount) DOM.tabUpcomingCount.textContent = upcomingTeaching.length;
  }

  function formatCountdown(ms) {
    if (ms <= 0) return "starting now";
    const totalMinutes = Math.max(1, Math.round(ms / 60000));
    if (totalMinutes < 60) {
      return `in ${totalMinutes} min${totalMinutes === 1 ? "" : "s"}`;
    }
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    return `in ${hours}h${mins ? ` ${mins}m` : ""}`;
  }

  function renderHappeningNowBanner() {
    if (!DOM.nowBannerContainer) return;
    const now = getNowInKolkata();
    const todayStr = now.toDateString();

    // In upcoming view, keep layout uncluttered so student focuses on date jumps
    if (state.activeView === "upcoming") {
      DOM.nowBannerContainer.innerHTML = "";
      DOM.nowBannerContainer.style.display = "none";
      return;
    }

    // Tomorrow view banner
    if (state.activeView === "tomorrow") {
      const tomDate = getTomorrowDateObj(now);
      const tomY = tomDate.getFullYear();
      const tomM = tomDate.getMonth();
      const tomD = tomDate.getDate();
      const tomorrowSessions = state.allCollegeSessions.filter((s) => {
        const d = s.startDate;
        return d.getFullYear() === tomY && d.getMonth() === tomM && d.getDate() === tomD;
      });
      const tomorrowTeaching = tomorrowSessions
        .filter((s) => s.subject !== "holiday" && s.sessionType !== "holiday" && s.subject !== "break")
        .sort((a, b) => a.startDate - b.startDate);
      const tomorrowHoliday = tomorrowSessions.find((s) => s.subject === "holiday" || s.sessionType === "holiday");
      const isSunTomorrow = tomDate.getDay() === 0;

      const isAfter5 = now.getHours() >= 17;
      const todaySessions = state.allCollegeSessions.filter((s) => s.startDate.toDateString() === todayStr);
      const teachingToday = todaySessions.filter((s) => s.subject !== "holiday" && s.sessionType !== "holiday" && s.subject !== "break");
      const isHolidayToday = todaySessions.some((s) => s.subject === "holiday" || s.sessionType === "holiday");
      const isSunToday = now.getDay() === 0;

      let reason = "";
      if (isAfter5 && teachingToday.length > 0) {
        reason = "College classes for today concluded at 05:00 PM.";
      } else if (isHolidayToday) {
        reason = "Today is a college holiday.";
      } else if (isSunToday || teachingToday.length === 0) {
        reason = isSunToday ? "College is closed today (Sunday)." : "No classes scheduled today.";
      }

      if (tomorrowHoliday && tomorrowTeaching.length === 0) {
        DOM.nowBannerContainer.innerHTML = `
          <div class="day-status-banner holiday-banner">
            <div class="day-status-icon">🎉</div>
            <div class="day-status-body">
              <h4 class="day-status-title">Tomorrow is a College Holiday • ${escapeHtml(tomorrowHoliday.title)}</h4>
              <p class="day-status-desc">${reason ? reason + " " : ""}Enjoy your rest and revision!</p>
            </div>
          </div>
        `;
        DOM.nowBannerContainer.style.display = "block";
        return;
      }

      if (isSunTomorrow || tomorrowSessions.length === 0) {
        DOM.nowBannerContainer.innerHTML = `
          <div class="day-status-banner sunday-banner">
            <div class="day-status-icon">🎉</div>
            <div class="day-status-body">
              <h4 class="day-status-title">${isSunTomorrow ? "Tomorrow is Sunday • College Closed" : "No Classes Scheduled Tomorrow"}</h4>
              <p class="day-status-desc">${reason ? reason + " " : ""}Self-study & revision day.</p>
            </div>
          </div>
        `;
        DOM.nowBannerContainer.style.display = "block";
        return;
      }

      if (tomorrowTeaching.length > 0) {
        const firstClass = tomorrowTeaching[0];
        DOM.nowBannerContainer.innerHTML = `
          <div class="day-status-banner tomorrow-preview-banner">
            <div class="day-status-icon">🌅</div>
            <div class="day-status-body">
              <h4 class="day-status-title">Tomorrow's Schedule • Preview</h4>
              <p class="day-status-desc">
                ${reason ? reason + " " : ""}First session tomorrow is <strong>${escapeHtml(firstClass.title)}</strong> at <strong>${formatTimeAMPM(firstClass.startDate)}</strong>.
              </p>
            </div>
          </div>
        `;
        DOM.nowBannerContainer.style.display = "block";
        return;
      }

      DOM.nowBannerContainer.innerHTML = "";
      DOM.nowBannerContainer.style.display = "none";
      return;
    }

    const todaySessions = state.allCollegeSessions.filter(
      (s) => s.startDate.toDateString() === todayStr
    );

    // 1. Genuinely ongoing timed session (not all-day)
    const activeTimed = todaySessions.find(
      (s) => !s.allDay && now >= s.startDate && now < s.endDate && s.subject !== "holiday"
    );

    if (activeTimed) {
      const totalDuration = Math.max(1, activeTimed.endDate.getTime() - activeTimed.startDate.getTime());
      const elapsed = Math.max(0, now.getTime() - activeTimed.startDate.getTime());
      const percent = Math.min(100, Math.max(0, Math.round((elapsed / totalDuration) * 100)));
      const remainingMs = Math.max(0, activeTimed.endDate.getTime() - now.getTime());
      const remMins = Math.max(1, Math.round(remainingMs / 60000));
      const remText = remMins < 60 ? `${remMins}m left` : `${Math.floor(remMins / 60)}h ${remMins % 60}m left`;

      DOM.nowBannerContainer.innerHTML = `
        <div class="live-session-banner subject-${activeTimed.subject}" data-session-uid="${escapeHtml(activeTimed.uid)}" data-session-start="${escapeHtml(activeTimed.startIso)}" title="Click to view details">
          <div class="live-banner-top">
            <div class="live-badge-group">
              <span class="live-badge-pulse">
                <span class="timetable-pulse-dot" aria-hidden="true"></span>
                <span>LIVE NOW</span>
              </span>
              <span class="badge-subject subject-badge-${activeTimed.subject}">${escapeHtml(formatSubjectName(activeTimed.subject))}</span>
            </div>
            <div class="live-time-group">
              <span class="live-time-chip">${formatTimeAMPM(activeTimed.startDate)} – ${formatTimeAMPM(activeTimed.endDate)}</span>
              <span class="live-remaining-pill">${remText}</span>
            </div>
          </div>
          <div class="live-banner-content">
            <h3 class="live-banner-title">${escapeHtml(activeTimed.title)}</h3>
          </div>
          <div class="live-banner-meta">
            <span class="live-meta-item">👨‍🏫 ${escapeHtml(activeTimed.faculty || "Department Faculty")}</span>
            ${activeTimed.location ? `<span class="live-meta-item">🏛️ ${escapeHtml(activeTimed.location)}</span>` : ""}
          </div>
          <div class="live-progress-bar" title="${percent}% of session completed">
            <div class="live-progress-fill" style="width: ${percent}%;"></div>
          </div>
        </div>
      `;
      DOM.nowBannerContainer.style.display = "block";
      attachBannerClick(activeTimed);
      return;
    }

    // 2. Upcoming timed session today with next-class countdown
    const upcomingTimed = todaySessions
      .filter((s) => !s.allDay && s.startDate > now && s.subject !== "holiday" && s.subject !== "break")
      .sort((a, b) => a.startDate - b.startDate);

    if (upcomingTimed.length > 0) {
      const nextSession = upcomingTimed[0];
      const diffMs = nextSession.startDate.getTime() - now.getTime();
      const countdownStr = formatCountdown(diffMs);

      DOM.nowBannerContainer.innerHTML = `
        <div class="next-session-banner subject-${nextSession.subject}" data-session-uid="${escapeHtml(nextSession.uid)}" data-session-start="${escapeHtml(nextSession.startIso)}" title="Click to view details">
          <div class="next-banner-top">
            <div class="next-badge-group">
              <span class="next-badge">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                <span>UP NEXT • ${countdownStr}</span>
              </span>
              <span class="badge-subject subject-badge-${nextSession.subject}">${escapeHtml(formatSubjectName(nextSession.subject))}</span>
            </div>
            <span class="next-time-chip">${formatTimeAMPM(nextSession.startDate)} – ${formatTimeAMPM(nextSession.endDate)}</span>
          </div>
          <div class="next-banner-content">
            <h3 class="next-banner-title">${escapeHtml(nextSession.title)}</h3>
          </div>
          <div class="next-banner-meta">
            <span class="next-meta-item">👨‍🏫 ${escapeHtml(nextSession.faculty || "Department Faculty")}</span>
            ${nextSession.competency ? `<span class="next-meta-item">📋 ${escapeHtml(nextSession.competency)}</span>` : ""}
          </div>
        </div>
      `;
      DOM.nowBannerContainer.style.display = "block";
      attachBannerClick(nextSession);
      return;
    }

    // 3. Today is a Holiday / All-Day event (and no teaching classes running)
    const holidaysToday = todaySessions.filter((s) => s.subject === "holiday" || s.sessionType === "holiday" || s.allDay);
    const teachingToday = todaySessions.filter((s) => s.subject !== "holiday" && s.sessionType !== "holiday" && s.subject !== "break");

    if (holidaysToday.length > 0 && teachingToday.length === 0) {
      const hol = holidaysToday[0];
      DOM.nowBannerContainer.innerHTML = `
        <div class="day-status-banner holiday-banner">
          <div class="day-status-icon">🎉</div>
          <div class="day-status-body">
            <h4 class="day-status-title">College Holiday • ${escapeHtml(hol.title)}</h4>
            <p class="day-status-desc">
              No academic sessions scheduled today. Enjoy your revision and rest!
              <button type="button" class="btn-banner-action" id="btn-banner-view-tomorrow">View Tomorrow's Schedule →</button>
            </p>
          </div>
        </div>
      `;
      DOM.nowBannerContainer.style.display = "block";
      const btn = document.getElementById("btn-banner-view-tomorrow");
      if (btn) btn.addEventListener("click", () => switchView("tomorrow", true));
      return;
    }

    // 4. Sunday / Day with no classes
    if (todaySessions.length === 0) {
      const isSun = now.getDay() === 0;
      DOM.nowBannerContainer.innerHTML = `
        <div class="day-status-banner sunday-banner">
          <div class="day-status-icon">🎉</div>
          <div class="day-status-body">
            <h4 class="day-status-title">${isSun ? "Sunday • College Closed" : "No Classes Scheduled Today"}</h4>
            <p class="day-status-desc">
              Rest, self-study and revision day.
              <button type="button" class="btn-banner-action" id="btn-banner-view-tomorrow">View Tomorrow's Schedule →</button>
            </p>
          </div>
        </div>
      `;
      DOM.nowBannerContainer.style.display = "block";
      const btn = document.getElementById("btn-banner-view-tomorrow");
      if (btn) btn.addEventListener("click", () => switchView("tomorrow", true));
      return;
    }

    // 5. All classes today are finished
    if (teachingToday.length > 0) {
      DOM.nowBannerContainer.innerHTML = `
        <div class="day-status-banner completed-banner">
          <div class="day-status-icon">✅</div>
          <div class="day-status-body">
            <h4 class="day-status-title">All Classes Completed for Today</h4>
            <p class="day-status-desc">
              All ${teachingToday.length} sessions for today have concluded. Great work!
              <button type="button" class="btn-banner-action" id="btn-banner-view-tomorrow">View Tomorrow's Schedule →</button>
            </p>
          </div>
        </div>
      `;
      DOM.nowBannerContainer.style.display = "block";
      const btn = document.getElementById("btn-banner-view-tomorrow");
      if (btn) btn.addEventListener("click", () => switchView("tomorrow", true));
      return;
    }

    DOM.nowBannerContainer.innerHTML = "";
    DOM.nowBannerContainer.style.display = "none";
  }

  function attachBannerClick(session) {
    if (!DOM.nowBannerContainer) return;
    const banner = DOM.nowBannerContainer.querySelector(".live-session-banner, .next-session-banner");
    if (banner) {
      banner.style.cursor = "pointer";
      banner.addEventListener("click", () => openDetailsModal(session));
    }
  }


  function getDayCategory(groupSessions, dateObj) {
    const holidays = groupSessions.filter((s) => s.subject === "holiday" || s.sessionType === "holiday");
    const breaks = groupSessions.filter((s) => s.subject === "break");
    const teaching = groupSessions.filter((s) => s.subject !== "holiday" && s.sessionType !== "holiday" && s.subject !== "break");
    const optional = teaching.filter((s) => s.subject === "sports" || s.sessionType === "sports" || s.sessionType === "eca" || s.sessionType === "sdl");

    if (holidays.length > 0 && teaching.length === 0) {
      return { type: "holiday", label: "Holiday • No Classes", badgeClass: "is-holiday" };
    }
    if (holidays.length > 0) {
      const classWord = teaching.length === 1 ? "class" : "classes";
      return { type: "partial-holiday", label: `${teaching.length} ${classWord} • Holiday`, badgeClass: "is-holiday" };
    }
    if (teaching.length === 0) {
      const isSun = dateObj && dateObj.getDay() === 0;
      return { type: "free", label: isSun ? "Sunday • Free Day" : "Free Day • No Classes", badgeClass: "is-free" };
    }
    if (optional.length === teaching.length && optional.length > 0) {
      const actWord = optional.length === 1 ? "activity" : "activities";
      return { type: "optional-only", label: `Optional Activities (${optional.length} ${actWord})`, badgeClass: "is-optional" };
    }
    const classWord = teaching.length === 1 ? "class" : "classes";
    return { type: "standard", label: `${teaching.length} ${classWord}`, badgeClass: "" };
  }

  function switchView(viewName, isManual = false) {
    if (isManual) {
      state.userHasManuallySelectedView = true;
      if (window.Analytics && typeof window.Analytics.trackTimetable === "function") {
        window.Analytics.trackTimetable("view_switch", { view: viewName });
      }
    }
    state.activeView = viewName;
    if (DOM.viewTabs) {
      DOM.viewTabs.forEach((tab) => {
        const matches = tab.getAttribute("data-view") === viewName;
        tab.classList.toggle("active", matches);
        tab.setAttribute("aria-selected", matches ? "true" : "false");
      });
    }
    renderHappeningNowBanner();
    renderTimeline();
    if (DOM.floatingTodayBtn) {
      const shouldShow = (state.activeView === "upcoming" && window.scrollY > 200) || (window.scrollY > 400);
      DOM.floatingTodayBtn.classList.toggle("is-visible", shouldShow);
    }
  }

  function isExamFilterSelected() {
    return state.selectedSubject === "exams" || state.selectedSessionType === "test_exam";
  }

  function getEmptyExamAction(filtered, now) {
    const upcomingExamCount = filtered.filter((s) => s.endDate >= now).length;
    if (upcomingExamCount <= 0) return null;
    return {
      label: `View Upcoming Exams (${upcomingExamCount}) →`,
      onClick: () => switchView("upcoming", true)
    };
  }

  function renderTimeline() {
    if (!DOM.timelineContainer) return;
    const now = getNowInKolkata();
    const filtered = getFilteredSessions();

    // Toggle Jump Bar visibility based on view
    if (DOM.jumpBar) {
      DOM.jumpBar.style.display = state.activeView === "upcoming" ? "block" : "none";
    }

    if (state.activeView === "today") {
      const todayStr = now.toDateString();
      const sessionsToRender = filtered.filter((s) => s.startDate.toDateString() === todayStr);

      if (sessionsToRender.length === 0) {
        if (state.selectedSubject === "bookmarks") {
          showEmpty("No bookmarked classes for today. Tap the bookmark star on any class to save it here!");
        } else if (isExamFilterSelected()) {
          showEmpty("No tests or exams scheduled for today.", getEmptyExamAction(filtered, now));
        } else {
          const isSunday = now.getDay() === 0;
          showEmpty(isSunday ? "Sunday • College Closed • Rest & Revision Day 🎉" : "No college classes scheduled for today.");
        }
        return;
      }
      hideEmpty();

      const dayCat = getDayCategory(sessionsToRender, now);
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const dayName = days[now.getDay()];
      const dateStr = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;

      DOM.timelineContainer.innerHTML = `
        <div class="date-divider-header is-today-header" id="date-heading-today">
          <div class="date-header-left">
            <span class="date-weekday">${dayName}</span>
            <span class="date-calendar">${dateStr}</span>
            <span class="date-badge-today">TODAY</span>
          </div>
          <div class="date-header-right">
            <span class="date-count-badge ${dayCat.badgeClass}">${dayCat.label}</span>
          </div>
        </div>
        ${sessionsToRender.map((s) => createSessionCardHtml(s, now)).join("")}
      `;
    } else if (state.activeView === "tomorrow") {
      const tomDate = getTomorrowDateObj(now);
      const tomY = tomDate.getFullYear();
      const tomM = tomDate.getMonth();
      const tomD = tomDate.getDate();

      const sessionsToRender = filtered.filter((s) => {
        const d = s.startDate;
        return d.getFullYear() === tomY && d.getMonth() === tomM && d.getDate() === tomD;
      });

      if (sessionsToRender.length === 0) {
        if (state.selectedSubject === "bookmarks") {
          showEmpty("No bookmarked classes for tomorrow. Tap the bookmark star on any class to save it here!");
        } else if (isExamFilterSelected()) {
          showEmpty("No tests or exams scheduled for tomorrow.", getEmptyExamAction(filtered, now));
        } else {
          const isSunday = tomDate.getDay() === 0;
          showEmpty(isSunday ? "Sunday • College Closed • Rest & Revision Day 🎉" : "No college classes scheduled for tomorrow.");
        }
        return;
      }
      hideEmpty();

      const dayCat = getDayCategory(sessionsToRender, tomDate);
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const dayName = days[tomDate.getDay()];
      const dateStr = `${tomDate.getDate()} ${months[tomDate.getMonth()]} ${tomDate.getFullYear()}`;

      DOM.timelineContainer.innerHTML = `
        <div class="date-divider-header is-tomorrow-header" id="date-heading-tomorrow">
          <div class="date-header-left">
            <span class="date-weekday">${dayName}</span>
            <span class="date-calendar">${dateStr}</span>
            <span class="date-badge-tomorrow">TOMORROW</span>
          </div>
          <div class="date-header-right">
            <span class="date-count-badge ${dayCat.badgeClass}">${dayCat.label}</span>
          </div>
        </div>
        ${sessionsToRender.map((s) => createSessionCardHtml(s, now)).join("")}
      `;
    } else if (state.activeView === "upcoming") {
      const examFilterActive = isExamFilterSelected();
      const upcomingEnd = new Date(now.getTime() + (14 * 24 * 60 * 60 * 1000));
      const sessionsToRender = filtered.filter((s) =>
        examFilterActive ? s.endDate >= now : (s.startDate >= now && s.startDate < upcomingEnd)
      );

      if (sessionsToRender.length === 0) {
        if (state.selectedSubject === "bookmarks") {
          showEmpty("No upcoming bookmarked classes found in the next 14 days.");
        } else if (examFilterActive) {
          showEmpty("No upcoming tests or exams scheduled.");
        } else {
          showEmpty("No upcoming classes scheduled in the next 14 days.");
        }
        return;
      }
      hideEmpty();

      // Group by calendar date
      const grouped = new Map();
      for (const s of sessionsToRender) {
        const dStr = s.startDate.toDateString();
        if (!grouped.has(dStr)) grouped.set(dStr, []);
        grouped.get(dStr).push(s);
      }

      let html = "";
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

      grouped.forEach((groupSessions, dStr) => {
        const first = groupSessions[0].startDate;
        const rel = formatRelativeDay(first, now);
        const dayCat = getDayCategory(groupSessions, first);
        const dayName = days[first.getDay()];
        const dateStr = `${first.getDate()} ${months[first.getMonth()]} ${first.getFullYear()}`;
        const dateAnchorId = `date-anchor-${first.getFullYear()}-${String(first.getMonth() + 1).padStart(2, "0")}-${String(first.getDate()).padStart(2, "0")}`;

        html += `
          <div class="date-divider-header ${rel === "Today" ? "is-today-header" : ""}" id="${dateAnchorId}">
            <div class="date-header-left">
              <span class="date-weekday">${dayName}</span>
              <span class="date-calendar">${dateStr}</span>
              ${rel === "Today" ? '<span class="date-badge-today">TODAY</span>' : ""}
              ${rel === "Tomorrow" ? '<span class="date-badge-tomorrow">TOMORROW</span>' : ""}
              ${rel && rel !== "Today" && rel !== "Tomorrow" ? `<span class="date-badge-rel">${rel}</span>` : ""}
            </div>
            <div class="date-header-right">
              <span class="date-count-badge ${dayCat.badgeClass}">${dayCat.label}</span>
            </div>
          </div>
          ${groupSessions.map((s) => createSessionCardHtml(s, now)).join("")}
        `;
      });

      DOM.timelineContainer.innerHTML = html;
    }

    // Attach click listeners to session cards and bookmarks
    attachCardListeners();
  }

  function attachCardListeners() {
    const cards = DOM.timelineContainer.querySelectorAll(".session-card");
    cards.forEach((card) => {
      card.addEventListener("click", (e) => {
        // If clicking bookmark button, do not open details modal
        if (e.target.closest(".btn-card-bookmark")) {
          e.stopPropagation();
          const bookmarkBtn = e.target.closest(".btn-card-bookmark");
          const key = bookmarkBtn.getAttribute("data-bookmark-key");
          toggleBookmark(key);
          return;
        }

        const uid = card.getAttribute("data-session-uid");
        const startIso = card.getAttribute("data-session-start");
        const session = state.allCollegeSessions.find((s) => s.uid === uid && s.startIso === startIso);
        if (session) openDetailsModal(session);
      });
    });
  }

  function toggleBookmark(key) {
    if (!key) return;
    if (state.bookmarks.has(key)) {
      state.bookmarks.delete(key);
    } else {
      state.bookmarks.add(key);
    }
    saveUserBookmarks();

    // If currently filtered by bookmarks, re-render timeline
    if (state.selectedSubject === "bookmarks") {
      renderTimeline();
    } else {
      // Update bookmark buttons in current DOM
      const cardBtns = document.querySelectorAll(`.btn-card-bookmark[data-bookmark-key="${key}"]`);
      const isBookmarked = state.bookmarks.has(key);
      cardBtns.forEach((btn) => {
        btn.classList.toggle("is-bookmarked", isBookmarked);
        btn.setAttribute("title", isBookmarked ? "Bookmarked" : "Bookmark this lecture");
        const svg = btn.querySelector("svg");
        if (svg) svg.setAttribute("fill", isBookmarked ? "currentColor" : "none");
      });
      // If modal is open for this session, update modal button too
      if (state.activeSessionForModal && getSessionKey(state.activeSessionForModal) === key) {
        updateModalBookmarkBtn(isBookmarked);
      }
    }
  }

  function jumpToDateAnchor(anchorKey) {
    const targetEl = document.getElementById(`date-anchor-${anchorKey}`);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      targetEl.classList.add("jump-target-active");
      setTimeout(() => targetEl.classList.remove("jump-target-active"), 1600);
    } else {
      // Find closest date if exact date has no classes
      const allAnchors = Array.from(document.querySelectorAll("[id^='date-anchor-']"));
      const match = allAnchors.find((el) => el.id >= `date-anchor-${anchorKey}`);
      if (match) {
        match.scrollIntoView({ behavior: "smooth", block: "start" });
        match.classList.add("jump-target-active");
        setTimeout(() => match.classList.remove("jump-target-active"), 1600);
      }
    }
  }

  function formatSubjectName(sub) {
    const map = {
      anatomy: "Anatomy",
      physiology: "Physiology",
      biochemistry: "Biochemistry",
      community: "Community Med",
      sports: "Sports & ECA",
      break: "Break",
      holiday: "Holiday",
      general: "College Event"
    };
    return map[sub] || (sub ? sub.charAt(0).toUpperCase() + sub.slice(1) : "Session");
  }

  function formatSessionTypeName(type) {
    const map = {
      lecture: "Lecture",
      dissection: "Dissection",
      practical: "Practical",
      sgt_doap: "SGT / DOAP",
      sdl: "SDL",
      test_exam: "Exam / PCT",
      aetcom: "AETCOM",
      ece: "ECE",
      sports: "Sports & ECA",
      holiday: "Holiday",
      break: "Break",
      other: "Lecture"
    };
    return map[type] || "Lecture";
  }

  function createSessionCardHtml(s, now) {
    const isOngoing = !s.allDay && now >= s.startDate && now < s.endDate && s.subject !== "holiday";
    const isAllDay = s.allDay || (s.startDate.getHours() === 0 && s.startDate.getMinutes() === 0 && s.endDate.getHours() === 0 && s.endDate.getMinutes() === 0 && (s.endDate.getTime() - s.startDate.getTime() >= 86400000));
    const timeFormatted = isAllDay ? "ALL DAY" : `${formatTimeAMPM(s.startDate)} – ${formatTimeAMPM(s.endDate)}`;
    const durationMinutes = Math.round((s.endDate.getTime() - s.startDate.getTime()) / 60000);
    const durationLabel = isAllDay ? "All Day" : (durationMinutes >= 60 ? `${Math.floor(durationMinutes / 60)}h${durationMinutes % 60 ? ` ${durationMinutes % 60}m` : ""}` : `${durationMinutes}m`);

    const isExam = isExamSession(s);
    const sessionKey = getSessionKey(s);
    const isBookmarked = state.bookmarks.has(sessionKey);
    const hasNote = Boolean(state.notes && state.notes[sessionKey]);

    const examIconSvg = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;

    return `
      <article class="session-card subject-${s.subject} ${isOngoing ? "is-active-session" : ""} ${isAllDay ? "is-allday-card" : ""} ${isExam ? "is-exam-session" : ""}" data-session-uid="${escapeHtml(s.uid)}" data-session-start="${escapeHtml(s.startIso)}" data-session-key="${escapeHtml(sessionKey)}">
        <div class="session-color-strip"></div>
        <div class="session-card-body">
          <div class="session-card-top">
            <span class="session-time-chip ${isAllDay ? "is-allday-chip" : ""}">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                ${isAllDay ? `
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                ` : `
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                `}
              </svg>
              <span>${timeFormatted}</span>
              ${!isAllDay ? `<span class="session-duration-tag">${durationLabel}</span>` : ""}
            </span>
            <div class="session-top-actions">
              <div class="session-badges-group">
                <span class="badge-subject subject-badge-${s.subject}">${escapeHtml(formatSubjectName(s.subject))}</span>
                ${s.subject !== "break" && s.subject !== "holiday" ? `
                  <span class="badge-type type-${isExam ? "test_exam" : s.sessionType}">
                    ${isExam ? examIconSvg + " " : ""}${escapeHtml(isExam ? "Exam / PCT" : formatSessionTypeName(s.sessionType))}
                  </span>
                ` : ""}
                ${hasNote ? '<span class="session-note-pill" title="Has private preparation notes">📝 Note</span>' : ""}
                ${isOngoing ? '<span class="session-live-tag">Live</span>' : ""}
              </div>
              <button type="button" class="btn-card-bookmark ${isBookmarked ? "is-bookmarked" : ""}" data-bookmark-key="${escapeHtml(sessionKey)}" aria-label="${isBookmarked ? "Remove bookmark" : "Bookmark lecture"}" title="${isBookmarked ? "Bookmarked" : "Bookmark this lecture"}">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="${isBookmarked ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                </svg>
              </button>
            </div>
          </div>
          <h3 class="session-title">${escapeHtml(s.title)}</h3>
          <div class="session-metadata-row">
            ${s.competency ? `<span class="session-competency-pill">${escapeHtml(s.competency)}</span>` : ""}
            <span class="meta-item faculty-item">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <span>${escapeHtml(s.faculty || "Department Faculty")}</span>
            </span>
            ${s.location ? `
              <span class="meta-item location-item">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>${escapeHtml(s.location.split(",")[0])}</span>
              </span>
            ` : ""}
          </div>
        </div>
      </article>
    `;
  }

  // --- Modals ---
  function openDetailsModal(s) {
    if (!DOM.detailsModal) return;
    state.activeSessionForModal = s;
    const sessionKey = getSessionKey(s);

    DOM.detailsTitle.textContent = s.title;
    const isAllDay = s.allDay || (s.startDate.getHours() === 0 && s.startDate.getMinutes() === 0 && s.endDate.getHours() === 0 && s.endDate.getMinutes() === 0 && (s.endDate.getTime() - s.startDate.getTime() >= 86400000));
    DOM.detailsTime.textContent = isAllDay
      ? `${formatDateHuman(s.startDate)} • ALL DAY`
      : `${formatDateHuman(s.startDate)} • ${formatTimeAMPM(s.startDate)} – ${formatTimeAMPM(s.endDate)}`;

    DOM.detailsSubjectBadge.textContent = formatSubjectName(s.subject);
    DOM.detailsSubjectBadge.className = `badge-subject subject-badge-${s.subject}`;

    const isExamModal = isExamSession(s);
    DOM.detailsTypeBadge.textContent = isExamModal ? "Exam / PCT" : formatSessionTypeName(s.sessionType);
    DOM.detailsTypeBadge.className = `badge-type type-${isExamModal ? "test_exam" : s.sessionType}`;

    if (s.faculty && DOM.detailsFaculty) {
      DOM.detailsFaculty.textContent = `Faculty: ${s.faculty}`;
      DOM.detailsFaculty.style.display = "block";
    } else if (DOM.detailsFaculty) {
      DOM.detailsFaculty.style.display = "none";
    }

    if (s.competency && DOM.detailsCompetency) {
      DOM.detailsCompetency.textContent = `Competency: ${s.competency}`;
      DOM.detailsCompetency.style.display = "block";
    } else if (DOM.detailsCompetency) {
      DOM.detailsCompetency.style.display = "none";
    }

    if (DOM.detailsLocation) DOM.detailsLocation.textContent = s.location;
    if (DOM.detailsDescription) DOM.detailsDescription.textContent = s.cleanDesc || s.description || "Official college academic session.";

    // Private Notes
    if (DOM.modalPrivateNoteInput) {
      DOM.modalPrivateNoteInput.value = (state.notes && state.notes[sessionKey]) || "";
    }
    if (DOM.modalNoteSavedStatus) {
      DOM.modalNoteSavedStatus.textContent = state.notes && state.notes[sessionKey] ? "Saved on this device ✓" : "Private • Saved on this device";
    }

    // Modal Bookmark Button State
    const isBookmarked = state.bookmarks.has(sessionKey);
    updateModalBookmarkBtn(isBookmarked);

    if (DOM.detailsExportIcsBtn) {
      DOM.detailsExportIcsBtn.onclick = () => exportSingleEventIcs(s);
    }

    DOM.detailsModal.classList.add("active");
  }

  function updateModalBookmarkBtn(isBookmarked) {
    if (!DOM.modalBookmarkBtn) return;
    DOM.modalBookmarkBtn.classList.toggle("is-bookmarked", isBookmarked);
    if (DOM.modalBookmarkLabel) {
      DOM.modalBookmarkLabel.textContent = isBookmarked ? "★ Bookmarked" : "☆ Bookmark Lecture";
    }
    const svg = DOM.modalBookmarkBtn.querySelector("svg");
    if (svg) svg.setAttribute("fill", isBookmarked ? "currentColor" : "none");
  }

  function closeDetailsModal() {
    if (DOM.detailsModal) DOM.detailsModal.classList.remove("active");
  }

  function openSettingsModal() {
    if (!DOM.settingsModal) return;
    if (DOM.strictFilterToggle) DOM.strictFilterToggle.checked = state.strictCollegeFilter;
    if (DOM.customIncludeInput) DOM.customIncludeInput.value = state.customIncludeWords.join(", ");
    if (DOM.customExcludeInput) DOM.customExcludeInput.value = state.customExcludeWords.join(", ");
    DOM.settingsModal.classList.add("active");
  }

  function closeSettingsModal() {
    if (DOM.settingsModal) DOM.settingsModal.classList.remove("active");
  }

  function exportSingleEventIcs(s) {
    const formatIcsDt = (d) => {
      return d.getUTCFullYear() +
        String(d.getUTCMonth() + 1).padStart(2, "0") +
        String(d.getUTCDate()).padStart(2, "0") + "T" +
        String(d.getUTCHours()).padStart(2, "0") +
        String(d.getUTCMinutes()).padStart(2, "0") +
        String(d.getUTCSeconds()).padStart(2, "0") + "Z";
    };

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Harsh's Library//MBBS College Timetable//EN",
      "BEGIN:VEVENT",
      `UID:${s.uid}`,
      `DTSTAMP:${formatIcsDt(new Date())}`,
      `DTSTART:${formatIcsDt(s.startDate)}`,
      `DTEND:${formatIcsDt(s.endDate)}`,
      `SUMMARY:${s.title.replace(/,/g, "\\,")}`,
      `DESCRIPTION:${(s.cleanDesc || s.title).replace(/\n/g, "\\n").replace(/,/g, "\\,")}`,
      `LOCATION:${s.location.replace(/,/g, "\\,")}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${s.title.replace(/[^a-zA-Z0-9_-]/g, "_")}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // --- UI State Toggles ---
  function setLoading(loading) {
    state.isLoading = loading;
    if (DOM.loadingState) DOM.loadingState.style.display = loading ? "block" : "none";
    if (DOM.refreshBtn) {
      if (loading) DOM.refreshBtn.classList.add("spinning");
      else DOM.refreshBtn.classList.remove("spinning");
    }
  }

  function showEmpty(msg, actionOpts = null) {
    if (DOM.emptyState) {
      const descEl = DOM.emptyState.querySelector(".timetable-state-desc");
      if (descEl) descEl.textContent = msg;
      if (DOM.emptyActionBtn) {
        if (actionOpts && actionOpts.label && typeof actionOpts.onClick === "function") {
          DOM.emptyActionBtn.textContent = actionOpts.label;
          DOM.emptyActionBtn.onclick = actionOpts.onClick;
          DOM.emptyActionBtn.style.display = "inline-flex";
        } else {
          DOM.emptyActionBtn.style.display = "none";
          DOM.emptyActionBtn.onclick = null;
        }
      }
      DOM.emptyState.style.display = "block";
    }
    if (DOM.timelineContainer) DOM.timelineContainer.innerHTML = "";
  }

  function hideEmpty() {
    if (DOM.emptyState) DOM.emptyState.style.display = "none";
  }

  function showError(msg) {
    if (DOM.errorState) {
      if (DOM.errorDetailsText) DOM.errorDetailsText.textContent = msg;
      DOM.errorState.style.display = "block";
    }
    if (DOM.timelineContainer) DOM.timelineContainer.innerHTML = "";
  }

  function hideError() {
    if (DOM.errorState) DOM.errorState.style.display = "none";
  }

  function updateClockDisplay() {
    if (!DOM.currentTimeBadge) return;
    const now = getNowInKolkata();
    DOM.currentTimeBadge.textContent = `${formatTimeAMPM(now)} IST`;
  }

  function updateLastSyncedDisplay() {
    if (DOM.refreshBtn && state.lastSyncTime) {
      DOM.refreshBtn.title = `Last synced: ${formatTimeAMPM(state.lastSyncTime)}`;
    }
    if (!DOM.lastSyncedText) return;
    if (state.isSynced && state.lastSyncTime) {
      DOM.lastSyncedText.textContent = `Synced: ${formatTimeAMPM(state.lastSyncTime)}`;
      if (DOM.syncUpToDateBadge) DOM.syncUpToDateBadge.style.display = "inline-flex";
    } else {
      DOM.lastSyncedText.textContent = state.lastSyncTime ? `Cached: ${formatTimeAMPM(state.lastSyncTime)}` : "Syncing...";
      if (DOM.syncUpToDateBadge) DOM.syncUpToDateBadge.style.display = "none";
    }
  }

  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // --- Event Listeners Setup ---
  function setupEventListeners() {
    // Refresh button
    if (DOM.refreshBtn) {
      DOM.refreshBtn.addEventListener("click", () => {
        fetchTimetableData(true);
      });
    }

    // Retry button
    if (DOM.retryBtn) {
      DOM.retryBtn.addEventListener("click", () => {
        hideError();
        fetchTimetableData(true);
      });
    }

    // Filter Settings Button
    if (DOM.filterSettingsBtn) {
      DOM.filterSettingsBtn.addEventListener("click", openSettingsModal);
    }
    if (DOM.settingsCloseBtn) {
      DOM.settingsCloseBtn.addEventListener("click", closeSettingsModal);
    }
    if (DOM.settingsModal) {
      DOM.settingsModal.addEventListener("click", (e) => {
        if (e.target === DOM.settingsModal) closeSettingsModal();
      });
    }

    // Save Settings
    if (DOM.settingsSaveBtn) {
      DOM.settingsSaveBtn.addEventListener("click", () => {
        state.strictCollegeFilter = DOM.strictFilterToggle ? DOM.strictFilterToggle.checked : true;
        state.customIncludeWords = DOM.customIncludeInput ? DOM.customIncludeInput.value.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean) : [];
        state.customExcludeWords = DOM.customExcludeInput ? DOM.customExcludeInput.value.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean) : [];
        saveSettings();
        closeSettingsModal();
        fetchTimetableData(false);
      });
    }

    // Reset Settings
    if (DOM.settingsResetBtn) {
      DOM.settingsResetBtn.addEventListener("click", () => {
        state.strictCollegeFilter = true;
        state.customIncludeWords = [];
        state.customExcludeWords = [];
        state.manualExcludedUids.clear();
        saveSettings();
        closeSettingsModal();
        fetchTimetableData(false);
      });
    }

    // View tabs
    if (DOM.viewTabs) {
      DOM.viewTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          const view = tab.getAttribute("data-view");
          if (view) switchView(view, true);
        });
      });
    }

    // Floating Quick-Return Today Button
    if (DOM.floatingTodayBtn) {
      window.addEventListener("scroll", () => {
        const shouldShow = (state.activeView === "upcoming" && window.scrollY > 200) || (window.scrollY > 400);
        DOM.floatingTodayBtn.classList.toggle("is-visible", shouldShow);
      }, { passive: true });

      DOM.floatingTodayBtn.addEventListener("click", () => {
        if (state.activeView === "upcoming") {
          const todayHeader = document.querySelector(".date-divider-header .is-today");
          if (todayHeader) {
            const target = todayHeader.closest(".date-divider-header") || todayHeader;
            target.scrollIntoView({ behavior: "smooth", block: "start" });
            return;
          }
        }
        // Switch to Today tab
        const todayTab = document.querySelector('.tab-btn[data-view="today"]');
        if (todayTab) {
          todayTab.click();
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Subject filter horizontal scroll indicators
    if (DOM.filterPillsScroll && DOM.filterPillsContainer) {
      const updateScrollIndicators = () => {
        const atEnd = DOM.filterPillsScroll.scrollWidth - DOM.filterPillsScroll.scrollLeft <= DOM.filterPillsScroll.clientWidth + 4;
        DOM.filterPillsContainer.classList.toggle("is-scrolled-end", atEnd);
        const atStart = DOM.filterPillsScroll.scrollLeft <= 4;
        DOM.filterPillsContainer.classList.toggle("is-scrolled-start", atStart);
      };
      DOM.filterPillsScroll.addEventListener("scroll", updateScrollIndicators, { passive: true });
      updateScrollIndicators();
    }

    // Mobile Filter Collapse Toggle
    if (DOM.mobileFilterToggleBtn && DOM.secondaryFiltersGroup) {
      DOM.mobileFilterToggleBtn.addEventListener("click", () => {
        state.filtersExpandedOnMobile = !state.filtersExpandedOnMobile;
        DOM.secondaryFiltersGroup.classList.toggle("is-expanded", state.filtersExpandedOnMobile);
        DOM.mobileFilterToggleBtn.setAttribute("aria-expanded", state.filtersExpandedOnMobile ? "true" : "false");
        const icon = DOM.mobileFilterToggleBtn.querySelector(".filter-toggle-icon");
        if (icon) {
          icon.textContent = state.filtersExpandedOnMobile ? "▲" : "▼";
        }
      });
    }

    // Subject Pills
    if (DOM.subjectPills) {
      DOM.subjectPills.forEach((pill) => {
        pill.addEventListener("click", () => {
          DOM.subjectPills.forEach((p) => p.classList.remove("active"));
          pill.classList.add("active");
          const nextSubject = pill.getAttribute("data-subject");
          state.selectedSubject = nextSubject;

          if (nextSubject === "exams") {
            if (state.selectedSessionType !== "all" && state.selectedSessionType !== "test_exam") {
              state.selectedSessionType = "all";
              if (DOM.typeSelect) DOM.typeSelect.value = "all";
            }
            if (state.activeView !== "upcoming") {
              const now = getNowInKolkata();
              const matching = getFilteredSessions();
              const targetDate = state.activeView === "tomorrow" ? getTomorrowDateObj(now) : now;
              const hasExamOnTargetDay = matching.some((s) =>
                s.startDate.getFullYear() === targetDate.getFullYear() &&
                s.startDate.getMonth() === targetDate.getMonth() &&
                s.startDate.getDate() === targetDate.getDate()
              );
              if (!hasExamOnTargetDay && matching.some((s) => s.endDate >= now)) {
                updateActiveFilterCount();
                switchView("upcoming", true);
                return;
              }
            }
          }

          updateActiveFilterCount();
          renderTimeline();
        });
      });
    }

    // Session Type Select
    if (DOM.typeSelect) {
      DOM.typeSelect.addEventListener("change", (e) => {
        state.selectedSessionType = e.target.value;
        updateActiveFilterCount();
        renderTimeline();
      });
    }

    // Search input
    if (DOM.searchInput) {
      DOM.searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        if (DOM.searchClear) DOM.searchClear.style.display = state.searchQuery ? "block" : "none";
        updateActiveFilterCount();
        renderTimeline();
      });
    }
    if (DOM.searchClear) {
      DOM.searchClear.addEventListener("click", () => {
        state.searchQuery = "";
        DOM.searchInput.value = "";
        DOM.searchClear.style.display = "none";
        updateActiveFilterCount();
        renderTimeline();
      });
    }

    // Jump-to-Date Controls
    if (DOM.jumpPillBtns) {
      DOM.jumpPillBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetKey = btn.getAttribute("data-jump") || btn.getAttribute("data-jump-target");
          const now = getNowInKolkata();
          if (targetKey === "tomorrow") {
            const tomorrow = new Date(now);
            tomorrow.setDate(tomorrow.getDate() + 1);
            jumpToDateAnchor(formatDateKey(tomorrow));
          } else if (targetKey === "next_monday" || targetKey === "next-monday") {
            const nextMon = new Date(now);
            const day = nextMon.getDay();
            const daysToAdd = day === 0 ? 1 : (8 - day);
            nextMon.setDate(nextMon.getDate() + daysToAdd);
            jumpToDateAnchor(formatDateKey(nextMon));
          }
        });
      });
    }

    if (DOM.jumpDatePicker) {
      DOM.jumpDatePicker.addEventListener("change", (e) => {
        const selectedDate = e.target.value;
        if (selectedDate) {
          jumpToDateAnchor(selectedDate);
        }
      });
    }

    // Details Modal Private Notes (debounced auto-save)
    let noteSaveTimeout = null;
    if (DOM.modalPrivateNoteInput) {
      DOM.modalPrivateNoteInput.addEventListener("input", (e) => {
        if (!state.activeSessionForModal) return;
        const key = getSessionKey(state.activeSessionForModal);
        if (!key) return;
        const noteText = e.target.value;
        if (DOM.modalNoteSavedStatus) {
          DOM.modalNoteSavedStatus.textContent = "Saving...";
        }
        if (noteSaveTimeout) clearTimeout(noteSaveTimeout);
        noteSaveTimeout = setTimeout(() => {
          saveUserNote(key, noteText);
          if (DOM.modalNoteSavedStatus) {
            DOM.modalNoteSavedStatus.textContent = "Saved on this device ✓";
          }
          renderTimeline();
        }, 400);
      });

      DOM.modalPrivateNoteInput.addEventListener("blur", (e) => {
        if (!state.activeSessionForModal) return;
        const key = getSessionKey(state.activeSessionForModal);
        if (!key) return;
        if (noteSaveTimeout) clearTimeout(noteSaveTimeout);
        saveUserNote(key, e.target.value);
        if (DOM.modalNoteSavedStatus) {
          DOM.modalNoteSavedStatus.textContent = "Saved on this device ✓";
        }
        renderTimeline();
      });
    }

    // Details Modal Bookmark Button
    if (DOM.modalBookmarkBtn) {
      DOM.modalBookmarkBtn.addEventListener("click", () => {
        if (!state.activeSessionForModal) return;
        const key = getSessionKey(state.activeSessionForModal);
        if (!key) return;
        toggleBookmark(key);
      });
    }

    // Details Modal Close
    if (DOM.detailsCloseBtn) {
      DOM.detailsCloseBtn.addEventListener("click", closeDetailsModal);
    }
    if (DOM.detailsModal) {
      DOM.detailsModal.addEventListener("click", (e) => {
        if (e.target === DOM.detailsModal) closeDetailsModal();
      });
    }

    // Global Keybindings (ESC to close modals)
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDetailsModal();
        closeSettingsModal();
      }
    });

    // Mobile slide-out nav drawer
    const mobileToggle = document.getElementById("mobile-toggle");
    const navLinks = document.getElementById("nav-links");
    if (mobileToggle && navLinks) {
      mobileToggle.addEventListener("click", () => {
        const isShown = navLinks.classList.toggle("show");
        navLinks.classList.toggle("open", isShown);
        mobileToggle.setAttribute("aria-expanded", isShown ? "true" : "false");
      });

      // Close mobile menu when clicking nav item
      navLinks.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("show");
          navLinks.classList.remove("open");
          mobileToggle.setAttribute("aria-expanded", "false");
        });
      });

      // Close mobile menu when clicking outside
      document.addEventListener("click", (e) => {
        if (!mobileToggle.contains(e.target) && !navLinks.contains(e.target)) {
          if (navLinks.classList.contains("show") || navLinks.classList.contains("open")) {
            navLinks.classList.remove("show");
            navLinks.classList.remove("open");
            mobileToggle.setAttribute("aria-expanded", "false");
          }
        }
      });
    }
  }

  // --- Initializer ---
  function init() {
    initDOM();
    loadSettings();
    state.bookmarks = loadUserBookmarks();
    state.notes = loadUserNotes();
    updateActiveFilterCount();
    setupEventListeners();

    // Update live clock every second if badge is present
    if (DOM.currentTimeBadge) {
      updateClockDisplay();
      setInterval(updateClockDisplay, 1000);
    }

    // Set initial active view if after 5 PM or Sunday before sessions arrive
    const initNow = getNowInKolkata();
    if (shouldAutoShowTomorrow(initNow, [])) {
      state.activeView = "tomorrow";
      if (DOM.viewTabs) {
        DOM.viewTabs.forEach((tab) => {
          const isActive = tab.getAttribute("data-view") === "tomorrow";
          tab.classList.toggle("active", isActive);
          tab.setAttribute("aria-selected", isActive ? "true" : "false");
        });
      }
    }

    // Update Happening Now banner every 15 seconds (for accurate countdown)
    setInterval(() => {
      // Auto-switch to tomorrow if clock crosses 5 PM while user hasn't manually selected view
      if (!state.userHasManuallySelectedView && state.activeView === "today") {
        const checkNow = getNowInKolkata();
        if (shouldAutoShowTomorrow(checkNow, state.allCollegeSessions)) {
          switchView("tomorrow", false);
          return;
        }
      }
      renderHappeningNowBanner();
    }, 15000);

    // Initial load: render cached data first if present, then fetch fresh
    const cached = loadFromLocalStorage();
    if (cached && cached.length > 0) {
      onFetchSuccess(cached, "init_cache");
    }

    // Background fetch fresh data
    fetchTimetableData(false);

    // Auto-refresh every 15 minutes
    setInterval(() => {
      fetchTimetableData(false);
    }, REFRESH_INTERVAL_MS);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
