/**
 * MBBS Resource Library - Core Application Script
 * Vanilla JavaScript - Zero Dependencies, Lightweight & Fast
 */

(function () {
  "use strict";

  // Application State
  const state = {
    selectedSubject: "all",
    selectedSubSubject: "all",
    selectedCategory: "all",
    searchQuery: "",
    sortBy: "updated-desc", // Default: Newest updated date to oldest
    favorites: new Set(),
    activeModalResource: null,
    // Lazy loading & pagination state
    filteredResources: [],
    displayedCount: 0,
    batchSize: 8,
    gridObserver: null
  };

  // PDF Viewer State
  const pdfState = {
    pdfDoc: null,
    pageNum: 1,
    pageRendering: false,
    pageNumPending: null,
    scale: "fit",
    currentScaleValue: 1.0,
    renderTask: null,
    loadingTask: null,
    touchStartX: 0,
    touchStartY: 0,
    layout: "continuous", // 'continuous' (scroll) or 'single' (pages)
    renderedPages: new Set(),
    activeRenderTasks: new Map(),
    intersectionObserver: null,
    activePageObserver: null,
    pageAspectRatios: new Map()
  };

  // Dynamic On-Demand PDF.js Engine Loader (PageSpeed Optimization)
  let pdfJsLoadingPromise = null;

  function ensurePdfJsLoaded() {
    if (typeof window !== "undefined" && window.pdfjsLib) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = "js/vendor/pdf.worker.min.js";
      return Promise.resolve(window.pdfjsLib);
    }
    if (pdfJsLoadingPromise) {
      return pdfJsLoadingPromise;
    }
    pdfJsLoadingPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "js/vendor/pdf.min.js";
      script.async = true;
      script.onload = () => {
        if (window.pdfjsLib) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = "js/vendor/pdf.worker.min.js";
          resolve(window.pdfjsLib);
        } else {
          pdfJsLoadingPromise = null;
          reject(new Error("pdfjsLib not found on window"));
        }
      };
      script.onerror = (err) => {
        pdfJsLoadingPromise = null;
        reject(err);
      };
      document.head.appendChild(script);
    });
    return pdfJsLoadingPromise;
  }

  // DOM Elements
  const DOM = {
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    searchForm: document.getElementById("search-form"),
    subjectFilters: document.getElementById("subject-filters"),
    categoryFilters: document.getElementById("category-filters"),
    resourcesGrid: document.getElementById("resources-grid"),
    resultsCount: document.getElementById("results-count"),
    activeFiltersContainer: document.getElementById("active-filters"),
    mobileToggle: document.getElementById("mobile-toggle"),
    navLinks: document.getElementById("nav-links"),
    pdfModal: document.getElementById("pdf-modal"),
    pdfToolbar: document.getElementById("pdf-toolbar"),
    pdfViewerContainer: document.getElementById("pdf-viewer-container"),
    pdfSinglePageView: document.getElementById("pdf-single-page-view"),
    pdfPagesStack: document.getElementById("pdf-pages-stack"),
    pdfCanvas: document.getElementById("pdf-canvas"),
    pdfPrevBtn: document.getElementById("pdf-prev-btn"),
    pdfNextBtn: document.getElementById("pdf-next-btn"),
    pdfFloatPrevBtn: document.getElementById("pdf-float-prev-btn"),
    pdfFloatNextBtn: document.getElementById("pdf-float-next-btn"),
    pdfModeToggleBtn: document.getElementById("pdf-mode-toggle-btn"),
    pdfModeIcon: document.getElementById("pdf-mode-icon"),
    pdfModeLabel: document.getElementById("pdf-mode-label"),
    pdfPageInput: document.getElementById("pdf-page-input"),
    pdfTotalPages: document.getElementById("pdf-total-pages"),
    pdfZoomInBtn: document.getElementById("pdf-zoom-in-btn"),
    pdfZoomOutBtn: document.getElementById("pdf-zoom-out-btn"),
    pdfZoomFitBtn: document.getElementById("pdf-zoom-fit-btn"),
    pdfScaleIndicator: document.getElementById("pdf-scale-indicator"),
    pdfLoadingOverlay: document.getElementById("pdf-loading-overlay"),
    pdfLoadingText: document.getElementById("pdf-loading-text"),
    pdfProgressBar: document.getElementById("pdf-progress-bar"),
    pdfErrorOverlay: document.getElementById("pdf-error-overlay"),
    pdfErrorOpenBtn: document.getElementById("pdf-error-open-btn"),
    modalTitle: document.getElementById("modal-title"),
    modalSubject: document.getElementById("modal-subject"),
    modalBreadcrumb: document.getElementById("modal-breadcrumb"),
    modalContainer: document.getElementById("modal-container"),
    modalSheetHandleZone: document.getElementById("modal-sheet-handle-zone"),
    modalDownloadBtn: document.getElementById("modal-download-btn"),
    modalNewTabBtn: document.getElementById("modal-newtab-btn"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    statTotal: document.getElementById("stat-total"),
    statAnatomy: document.getElementById("stat-anatomy"),
    statPhysiology: document.getElementById("stat-physiology"),
    statBiochem: document.getElementById("stat-biochem"),
    // Sorting controls
    sortSelect: document.getElementById("sort-select"),
    modalSortSelect: document.getElementById("modal-sort-select"),
    // Filter Modal & Toggle Elements
    filterToggleBtn: document.getElementById("filter-toggle-btn"),
    filterBadge: document.getElementById("filter-badge"),
    activeFilterChips: document.getElementById("active-filter-chips"),
    filterModal: document.getElementById("filter-modal"),
    filterModalBackdrop: document.getElementById("filter-modal-backdrop"),
    filterModalClose: document.getElementById("filter-modal-close"),
    filterClearAllBtn: document.getElementById("filter-clear-all-btn"),
    filterApplyBtn: document.getElementById("filter-apply-btn"),
    modalSubjectFilters: document.getElementById("modal-subject-filters"),
    modalSubSubjectFilters: document.getElementById("modal-subsubject-filters"),
    modalSubSubjectGroup: document.getElementById("modal-subsubject-group"),
    modalCategoryFilters: document.getElementById("modal-category-filters"),
    subSubjectFilters: document.getElementById("subsubject-filters"),
    anatomySubSubjectRow: document.getElementById("anatomy-subsubject-row"),
    // Request PDF Modal Elements
    requestModal: document.getElementById("request-pdf-modal"),
    requestModalBackdrop: document.getElementById("request-modal-backdrop"),
    requestModalClose: document.getElementById("request-modal-close"),
    requestCancelBtn: document.getElementById("request-cancel-btn"),
    requestDoneBtn: document.getElementById("request-done-btn"),
    requestForm: document.getElementById("request-pdf-form"),
    requestTopic: document.getElementById("request-topic"),
    requestTopicError: document.getElementById("request-topic-error"),
    requestSubject: document.getElementById("request-subject"),
    requestCategory: document.getElementById("request-category"),
    requestName: document.getElementById("request-name"),
    requestContact: document.getElementById("request-contact"),
    requestNotes: document.getElementById("request-notes"),
    requestStatusBanner: document.getElementById("request-status-banner"),
    requestSubmitBtn: document.getElementById("request-submit-btn"),
    requestSpinner: document.getElementById("request-spinner"),
    requestSuccessView: document.getElementById("request-success-view"),
    requestSuccessMsg: document.getElementById("request-success-msg"),
    requestDirectMailBtn: document.getElementById("request-direct-mail-btn"),
    navRequestBtn: document.getElementById("nav-request-btn")
  };

  // SVG Icons helper
  const ICONS = {
    notes: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>`,
    assignments: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><path d="m9 14 2 2 4-4"></path></svg>`,
    sdls: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>`,
    practicals: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2v14a6 6 0 0 0 12 0V2"></path><line x1="6" y1="6" x2="18" y2="6"></line><line x1="6" y1="10" x2="18" y2="10"></line></svg>`,
    other: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`,
    view: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`,
    download: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>`,
    file: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><polyline points="13 2 13 9 20 9"></polyline></svg>`,
    calendar: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`,
    share: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>`
  };

  // Get epoch timestamp (ms) for document date sorting
  function getResourceUpdatedTime(item) {
    if (!item) return 0;
    if (typeof item.updatedAt === "number") {
      return item.updatedAt > 1e11 ? item.updatedAt : item.updatedAt * 1000;
    }
    if (item.updatedAt) {
      const parsed = Date.parse(item.updatedAt);
      if (!isNaN(parsed) && parsed > 0) return parsed;
    }
    if (item.date) {
      const parsed = Date.parse(item.date);
      if (!isNaN(parsed) && parsed > 0) return parsed;
    }
    return 0;
  }

  // Sort resources by chosen criteria (Default: Newest updated date to oldest)
  function sortResources(list, sortBy = state.sortBy || "updated-desc") {
    return [...list].sort((a, b) => {
      if (sortBy === "updated-desc") {
        const timeA = getResourceUpdatedTime(a);
        const timeB = getResourceUpdatedTime(b);
        if (timeB !== timeA) return timeB - timeA; // Newest first
        return (a.title || "").localeCompare(b.title || "");
      }
      if (sortBy === "updated-asc") {
        const timeA = getResourceUpdatedTime(a);
        const timeB = getResourceUpdatedTime(b);
        if (timeA !== timeB) return timeA - timeB; // Oldest first
        return (a.title || "").localeCompare(b.title || "");
      }
      if (sortBy === "title-asc") {
        return (a.title || "").localeCompare(b.title || "");
      }
      if (sortBy === "title-desc") {
        return (b.title || "").localeCompare(a.title || "");
      }
      return 0;
    });
  }

  // Initialize
  function init() {
    loadFavorites();
    if (typeof MBBS_RESOURCES !== "undefined" && Array.isArray(MBBS_RESOURCES)) {
      MBBS_RESOURCES.sort((a, b) => {
        const timeA = getResourceUpdatedTime(a);
        const timeB = getResourceUpdatedTime(b);
        if (timeB !== timeA) return timeB - timeA;
        return (a.title || "").localeCompare(b.title || "");
      });
    }
    parseUrlParameters();
    renderSubjectPills();
    renderSubSubjectPills();
    renderCategoryPills();
    updateStatsCounters();
    applyFilterAndRender();
    setupEventListeners();
    setupFilterModal();
    setupRequestModal();
  }

  // Load Saved Favorites from localStorage
  function loadFavorites() {
    try {
      const saved = localStorage.getItem("mbbs_library_starred");
      if (saved) {
        state.favorites = new Set(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("LocalStorage access restricted:", e);
    }
  }

  // Save Favorites
  function saveFavorites() {
    try {
      localStorage.setItem("mbbs_library_starred", JSON.stringify(Array.from(state.favorites)));
    } catch (e) {
      console.warn("Could not save to localStorage:", e);
    }
  }

  // Slugify helper
  function toSlug(str) {
    if (!str) return "";
    return str.toLowerCase().trim().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  }

  // Capitalize & clean name helper
  function formatName(str) {
    if (!str) return "";
    const lower = str.toLowerCase().trim();
    if (lower === "sdl" || lower === "sdls") return "SDL";
    if (lower === "aetcom") return "AETCOM";
    if (lower === "ece") return "ECE";
    if (lower === "pyq" || lower === "pyqs") return "PYQs";
    if (lower === "assignments" || lower === "assignment") return "Assignments";
    if (lower === "practicals" || lower === "practical") return "Practicals";
    if (lower === "diagrams" || lower === "diagram") return "Diagrams";
    if (lower === "books" || lower === "book") return "Books";
    if (lower === "notes" || lower === "note") return "Notes";
    if (lower === "homework") return "Homework";
    if (lower === "project" || lower === "projects") return "Project";
    if (lower === "other" || lower === "others") return "Other Resources";
    if (lower === "community_medicine" || lower === "community medicine" || lower === "community") return "Community Medicine";
    return str.replace(/[_\-]+/g, " ")
              .replace(/\b\w/g, char => char.toUpperCase());
  }

  // Format resource date info:
  // If uploaded or updated less than 24 hours ago: "Updated X hours ago" (or mins/just now)
  // Otherwise: "DD MMM YYYY" (e.g. "07 Nov 2026")
  function formatResourceDateInfo(rawDate, rawUpdatedAt) {
    let dateStr = rawDate;
    let updatedAtVal = rawUpdatedAt;

    if (rawDate && typeof rawDate === "object") {
      dateStr = rawDate.date;
      updatedAtVal = rawDate.updatedAt;
    }

    // Extract exact standard calendar date (e.g. "07 Nov 2026")
    let standardDate = "Date unavailable";
    if (dateStr && typeof dateStr === "string") {
      const trimmed = dateStr.trim();
      const dmyMatch = trimmed.match(/^(\d{1,2})\s+([A-Za-z]{3,9})\s+(\d{4})$/);
      if (dmyMatch) {
        const day = dmyMatch[1].padStart(2, "0");
        const monthStr = dmyMatch[2].substring(0, 3);
        const cleanMonth = monthStr.charAt(0).toUpperCase() + monthStr.slice(1).toLowerCase();
        standardDate = `${day} ${cleanMonth} ${dmyMatch[3]}`;
      } else if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
        const parsed = new Date(trimmed);
        if (!isNaN(parsed.getTime())) {
          const day = String(parsed.getDate()).padStart(2, "0");
          const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          const month = months[parsed.getMonth()];
          const year = parsed.getFullYear();
          standardDate = `${day} ${month} ${year}`;
        }
      }
    }

    // Check epoch time in milliseconds
    let epochMs = 0;
    if (typeof updatedAtVal === "number" && updatedAtVal > 0) {
      epochMs = updatedAtVal > 1e11 ? updatedAtVal : updatedAtVal * 1000;
    } else if (updatedAtVal) {
      const parsed = Date.parse(updatedAtVal);
      if (!isNaN(parsed) && parsed > 0) epochMs = parsed;
    }

    if (!epochMs && standardDate !== "Date unavailable") {
      const parsed = Date.parse(standardDate);
      if (!isNaN(parsed) && parsed > 0) epochMs = parsed;
    }

    if (epochMs > 0) {
      const now = Date.now();
      const diffMs = now - epochMs;
      // If within 24 hours (with tolerance for minor clock skew)
      if (diffMs >= -60000 && diffMs < 24 * 60 * 60 * 1000) {
        const diffMinutes = Math.floor(diffMs / (60 * 1000));
        let relText = "";
        if (diffMinutes < 1) {
          relText = "Updated just now";
        } else if (diffMinutes < 60) {
          relText = `Updated ${diffMinutes} min${diffMinutes === 1 ? "" : "s"} ago`;
        } else {
          const diffHours = Math.floor(diffMinutes / 60);
          relText = `Updated ${diffHours} hour${diffHours === 1 ? "" : "s"} ago`;
        }
        return {
          text: relText,
          isRecent: true,
          fullDate: standardDate,
          tooltip: standardDate !== "Date unavailable"
            ? `Uploaded / Updated on ${standardDate} (${relText})`
            : relText
        };
      }
    }

    return {
      text: standardDate,
      isRecent: false,
      fullDate: standardDate,
      tooltip: standardDate !== "Date unavailable"
        ? `Added on ${standardDate}`
        : "Date unavailable"
    };
  }

  function formatResourceDate(rawDate, rawUpdatedAt) {
    return formatResourceDateInfo(rawDate, rawUpdatedAt).text;
  }

  // Parse file size string into numeric Megabytes (e.g. "41.3 MB" -> 41.3, "960 KB" -> 0.94)
  function parseFileSizeMB(rawSize) {
    if (!rawSize) return 0;
    const s = String(rawSize).trim();
    const match = s.match(/^([\d\.]+)\s*([a-zA-Z]+)?$/);
    if (!match) {
      const val = parseFloat(s);
      return isNaN(val) ? 0 : val;
    }
    const val = parseFloat(match[1]);
    const unit = (match[2] || "mb").toLowerCase();
    if (unit === "gb") return val * 1024;
    if (unit === "kb") return val / 1024;
    if (unit === "b" || unit === "bytes") return val / (1024 * 1024);
    return isNaN(val) ? 0 : val;
  }

  // Parse Initial URL State (Hash or Query string)
  function parseUrlParameters() {
    const params = new URLSearchParams(window.location.search);
    const hash = window.location.hash.replace("#", "").toLowerCase();

    // Subject page detection from body class
    if (document.body.classList.contains("page-anatomy")) {
      state.selectedSubject = "anatomy";
    } else if (document.body.classList.contains("page-physiology")) {
      state.selectedSubject = "physiology";
    } else if (document.body.classList.contains("page-biochemistry")) {
      state.selectedSubject = "biochemistry";
    }

    const subjectParam = params.get("subject") || hash;
    if (subjectParam) {
      state.selectedSubject = subjectParam;
    }

    const categoryParam = params.get("category");
    if (categoryParam) {
      state.selectedCategory = categoryParam.toLowerCase();
    }

    const subSubjectParam = params.get("subsubject") || params.get("sub_subject") || params.get("branch") || params.get("module");
    if (subSubjectParam) {
      state.selectedSubSubject = toSlug(subSubjectParam);
      if (state.selectedSubject === "all") {
        state.selectedSubject = "anatomy";
      }
    }

    const searchParam = params.get("q");
    if (searchParam) {
      state.searchQuery = searchParam;
      if (DOM.searchInput) DOM.searchInput.value = searchParam;
      if (DOM.searchClear) DOM.searchClear.style.display = "flex";
    }

    const viewParam = params.get("view") || params.get("id");
    if (viewParam) {
      setTimeout(() => {
        openPdfModal(viewParam);
      }, 150);
    }
  }

  // Render Subject Filter Buttons (Dynamically discovered from resources; no empty subjects!)
  function renderSubjectPills() {
    const containers = [DOM.subjectFilters, DOM.modalSubjectFilters].filter(Boolean);
    if (!containers.length) return;

    // Count how many resources exist per subject
    const subjectCounts = {};
    MBBS_RESOURCES.forEach(r => {
      if (r.subject) {
        const sub = r.subject.toLowerCase().trim();
        subjectCounts[sub] = (subjectCounts[sub] || 0) + 1;
      }
    });

    // Only include subjects that have at least 1 resource (never show empty subjects!)
    const activeSubjects = Object.keys(subjectCounts).filter(sub => subjectCounts[sub] > 0);

    const ordered = [];
    if (MBBS_RESOURCES.length > 0) {
      ordered.push("all");
    }

    // Preferred order for main subjects
    ["anatomy", "physiology", "biochemistry"].forEach(s => {
      if (activeSubjects.includes(s)) ordered.push(s);
    });
    // Dynamically append any other subject that has resources (e.g. 'community_medicine', 'pathology', etc.)
    const otherSubjects = activeSubjects
      .filter(s => !["anatomy", "physiology", "biochemistry"].includes(s))
      .sort((a, b) => (SUBJECT_INFO[a]?.name || formatName(a)).localeCompare(SUBJECT_INFO[b]?.name || formatName(b)));
    otherSubjects.forEach(s => {
      if (!ordered.includes(s)) ordered.push(s);
    });

    // If current selected subject doesn't exist, revert to 'all'
    if (state.selectedSubject !== "all" && !activeSubjects.includes(state.selectedSubject)) {
      state.selectedSubject = "all";
    }

    containers.forEach(container => {
      container.innerHTML = ordered.map(subId => {
        const label = subId === "all" ? "All Subjects" : (SUBJECT_INFO[subId]?.name || formatName(subId));
        const count = subId === "all" ? MBBS_RESOURCES.length : (subjectCounts[subId] || 0);
        const isActive = state.selectedSubject === subId ? "active" : "";

        return `
          <button type="button" class="filter-pill ${isActive}" data-subject="${subId}">
            ${label}
            <span class="pill-count">${count}</span>
          </button>
        `;
      }).join("");

      container.querySelectorAll(".filter-pill").forEach(btn => {
        btn.addEventListener("click", () => {
          const subId = btn.dataset.subject;
          if (state.selectedSubject === subId && subId !== "all") {
            state.selectedSubject = "all";
            state.selectedSubSubject = "all";
          } else {
            state.selectedSubject = subId;
            if (subId !== "anatomy") {
              state.selectedSubSubject = "all";
            }
          }
          renderSubjectPills();
          renderSubSubjectPills();
          renderCategoryPills(); // Keep content formats in sync with the subject!
          applyFilterAndRender();
          updateHash();
        });
      });
    });
  }

  // Metadata/system tags to ignore when generating folder/tag filter pills
  const SYSTEM_FILTER_TAGS_LOWER = new Set(["mobile upload", "large book", "1st year mbbs", "textbook", "document"]);

  // Anatomy Curriculum Sub-Subjects / Branches
  const ANATOMY_SUB_SUBJECTS = {
    general_anatomy: {
      id: "general_anatomy",
      label: "General Anatomy",
      icon: "🦴"
    },
    gross_anatomy: {
      id: "gross_anatomy",
      label: "Gross Anatomy",
      icon: "🫀"
    },
    histology: {
      id: "histology",
      label: "Histology",
      icon: "🔬"
    },
    embryology: {
      id: "embryology",
      label: "Embryology",
      icon: "🌱"
    },
    neuroanatomy: {
      id: "neuroanatomy",
      label: "Neuroanatomy",
      icon: "🧠"
    },
    genetics: {
      id: "genetics",
      label: "Genetics",
      icon: "🧬"
    }
  };

  // Known sub-subject keys to exclude from Content Format pills
  const SUB_SUBJECT_KEYS_SET = new Set([
    "general_anatomy", "gross_anatomy", "histology", "embryology", "neuroanatomy", "genetics",
    "general anatomy", "gross anatomy"
  ]);

  // Check if a resource matches an Anatomy sub-subject branch
  function resourceMatchesSubSubject(item, subKey) {
    if (!item) return false;
    if (!subKey || subKey === "all") return true;

    const hay = [
      item.category || "",
      ...(item.subcategories || []),
      ...(item.tags || []),
      item.title || "",
      item.code || "",
      item.description || ""
    ].map(s => (s || "").toLowerCase());

    if (subKey === "general_anatomy") {
      return hay.some(h => h === "general_anatomy" || h === "general anatomy" || h.includes("general anat") || h.includes("general_anat"));
    }
    if (subKey === "gross_anatomy") {
      return hay.some(h => h === "gross_anatomy" || h === "gross anatomy" || h.includes("gross") ||
        h.includes("upper limb") || h.includes("lower limb") || h.includes("thorax") ||
        h.includes("abdomen") || h.includes("pelvis") || h.includes("head and neck") ||
        h.includes("head & neck") || h.includes("cunningham") || h.includes("bdc") || h.includes("dissection"));
    }
    if (subKey === "histology") {
      return hay.some(h => h === "histology" || h.includes("histo"));
    }
    if (subKey === "embryology") {
      return hay.some(h => h === "embryology" || h.includes("embryo"));
    }
    if (subKey === "neuroanatomy") {
      return hay.some(h => h === "neuroanatomy" || h.includes("neuro"));
    }
    if (subKey === "genetics") {
      return hay.some(h => h === "genetics" || h.includes("genetic"));
    }
    return false;
  }

  // Check if a resource matches a genuine Content Format (Notes, Books, Practicals, SDL, PYQs, etc.)
  function resourceMatchesFormat(item, formatSlug) {
    if (!item) return false;
    const target = (formatSlug || "").toLowerCase().trim();
    if (target === "all") return true;

    // Direct match against category or subcategories (as long as it's not a sub-subject key)
    if (!SUB_SUBJECT_KEYS_SET.has(target)) {
      if (item.category && item.category.toLowerCase().trim() === target) {
        return true;
      }
      if (item.subcategories && Array.isArray(item.subcategories)) {
        if (item.subcategories.some(s => s.toLowerCase().trim() === target)) {
          return true;
        }
      }
    }

    const hay = [
      item.category || "",
      ...(item.subcategories || []),
      ...(item.tags || []),
      item.title || "",
      item.description || ""
    ].map(s => (s || "").toLowerCase());

    if (target === "notes" || target === "note") {
      return hay.some(h => h === "notes" || h === "note" || h.includes("note") || h.includes("johari") || h.includes("bajrang") || h.includes("lecture"));
    }
    if (target === "books" || target === "book") {
      return hay.some(h => h === "books" || h === "book" || h.includes("book") || h.includes("textbook") || h.includes("atlas") || h.includes("manual") || h.includes("edition") || h.includes("bdc"));
    }
    if (target === "practicals" || target === "practical") {
      return hay.some(h => h === "practicals" || h === "practical" || h.includes("practical") || h.includes("spotter") || h.includes("dissection") || h.includes("cunningham"));
    }
    if (target === "assignments" || target === "assignment" || target === "homework") {
      return hay.some(h => h === "assignments" || h === "assignment" || h.includes("assignment") || h.includes("homework") || h.includes("worksheet"));
    }
    if (target === "sdl" || target === "sdls") {
      return hay.some(h => h === "sdl" || h === "sdls" || h.includes("sdl") || h.includes("self-directed"));
    }
    if (target === "diagrams" || target === "diagram") {
      return hay.some(h => h === "diagrams" || h === "diagram" || h.includes("diagram"));
    }
    if (target === "pyq" || target === "pyqs") {
      return hay.some(h => h === "pyq" || h === "pyqs" || h.includes("pyq") || h.includes("question paper"));
    }
    if (target === "project" || target === "projects") {
      return hay.some(h => h === "project" || h === "projects" || h.includes("project"));
    }
    if (target === "other" || target === "others") {
      return hay.some(h => h === "other" || h === "others" || h.includes("imp topic") || h.includes("reasoning"));
    }

    // Fallback: check tags
    if (item.tags && Array.isArray(item.tags)) {
      if (item.tags.some(t => toSlug(t) === target || t.toLowerCase().trim() === target)) {
        return true;
      }
    }
    return false;
  }

  // Alias for backward compatibility
  const resourceMatchesFilter = resourceMatchesFormat;

  // Render Sub-Subject / Anatomy Branches (Dynamically visible when Anatomy is selected)
  function renderSubSubjectPills() {
    const containers = [DOM.subSubjectFilters, DOM.modalSubSubjectFilters].filter(Boolean);
    const modalGroup = DOM.modalSubSubjectGroup;
    const anatRow = DOM.anatomySubSubjectRow;

    // Show only when Anatomy is selected
    const isAnatomy = state.selectedSubject === "anatomy";

    if (modalGroup) {
      modalGroup.style.display = isAnatomy ? "block" : "none";
    }
    if (anatRow) {
      anatRow.style.display = isAnatomy ? "flex" : "none";
    }

    if (!isAnatomy) {
      state.selectedSubSubject = "all";
      containers.forEach(c => c.innerHTML = "");
      return;
    }

    if (!containers.length) return;

    // Anatomy resources
    const anatResources = MBBS_RESOURCES.filter(r => r.subject === "anatomy");

    const preferredSubKeys = [
      "general_anatomy", "gross_anatomy", "histology", "embryology", "neuroanatomy", "genetics"
    ];

    const subCounts = {};
    preferredSubKeys.forEach(k => {
      let count = 0;
      anatResources.forEach(r => {
        if (resourceMatchesSubSubject(r, k)) count++;
      });
      if (count > 0) {
        subCounts[k] = count;
      }
    });

    const activeSubKeys = Object.keys(subCounts);
    const ordered = ["all", ...activeSubKeys];

    // If current selected subsubject doesn't exist, revert to all
    if (state.selectedSubSubject !== "all" && !activeSubKeys.includes(state.selectedSubSubject)) {
      state.selectedSubSubject = "all";
    }

    containers.forEach(container => {
      container.innerHTML = ordered.map(subKey => {
        const meta = ANATOMY_SUB_SUBJECTS[subKey] || { label: formatName(subKey), icon: "📚" };
        const label = subKey === "all" ? "All Anatomy" : meta.label;
        const icon = subKey === "all" ? "🦴" : (meta.icon || "🧬");
        const count = subKey === "all" ? anatResources.length : subCounts[subKey];
        const isActive = state.selectedSubSubject === subKey ? "active" : "";

        return `
          <button type="button" class="filter-pill subsubject-pill ${isActive}" data-subsubject="${subKey}">
            <span class="subsubject-pill-icon" aria-hidden="true">${icon}</span>
            <span>${label}</span>
            <span class="pill-count">${count}</span>
          </button>
        `;
      }).join("");

      container.querySelectorAll(".filter-pill").forEach(btn => {
        btn.addEventListener("click", () => {
          const subKey = btn.dataset.subsubject;
          if (state.selectedSubSubject === subKey && subKey !== "all") {
            state.selectedSubSubject = "all";
          } else {
            state.selectedSubSubject = subKey;
          }
          renderSubSubjectPills();
          renderCategoryPills();
          applyFilterAndRender();
        });
      });
    });
  }

  // Render Content Format Filter Buttons (Notes, Books, Practicals, SDL, PYQs, etc.)
  function renderCategoryPills() {
    const containers = [DOM.categoryFilters, DOM.modalCategoryFilters].filter(Boolean);
    if (!containers.length) return;

    // Filter resources based on currently selected subject and sub-subject
    let scopeResources = MBBS_RESOURCES;
    if (state.selectedSubject !== "all") {
      scopeResources = scopeResources.filter(r => r.subject === state.selectedSubject);
    }
    if (state.selectedSubject === "anatomy" && state.selectedSubSubject !== "all") {
      scopeResources = scopeResources.filter(r => resourceMatchesSubSubject(r, state.selectedSubSubject));
    }

    // Standard format keys in preferred order
    const standardFormats = [
      "notes", "books", "practicals", "assignments", "sdl", "diagrams", "pyq", "other"
    ];

    const formatCounts = {};
    standardFormats.forEach(fmtKey => {
      let count = 0;
      scopeResources.forEach(r => {
        if (resourceMatchesFormat(r, fmtKey)) count++;
      });
      if (count > 0) {
        formatCounts[fmtKey] = count;
      }
    });

    const activeFormatKeys = Object.keys(formatCounts);
    const ordered = [];
    if (scopeResources.length > 0) {
      ordered.push("all");
    }
    activeFormatKeys.forEach(k => ordered.push(k));

    // If current selected category doesn't exist in current scope, revert to 'all'
    if (state.selectedCategory !== "all" && !activeFormatKeys.includes(state.selectedCategory)) {
      state.selectedCategory = "all";
    }

    containers.forEach(container => {
      if (ordered.length === 0) {
        container.innerHTML = `<span class="empty-filter-hint" style="font-size:0.85rem; color:#6B7280; padding:0.5rem 0.2rem;">No formats available for this selection</span>`;
        return;
      }

      container.innerHTML = ordered.map(catId => {
        const meta = CATEGORY_INFO[catId] || { label: formatName(catId) };
        const label = catId === "all" ? (state.selectedSubject === "all" ? "All Resources" : "All Formats") : meta.label;
        const count = catId === "all"
          ? scopeResources.length
          : (formatCounts[catId] || 0);
        const isActive = state.selectedCategory === catId ? "active" : "";

        return `
          <button type="button" class="filter-pill ${isActive}" data-category="${catId}">
            ${label}
            <span class="pill-count">${count}</span>
          </button>
        `;
      }).join("");

      container.querySelectorAll(".filter-pill").forEach(btn => {
        btn.addEventListener("click", () => {
          const catId = btn.dataset.category;
          if (state.selectedCategory === catId && catId !== "all") {
            state.selectedCategory = "all";
          } else {
            state.selectedCategory = catId;
          }
          renderCategoryPills();
          applyFilterAndRender();
        });
      });
    });
  }

  // Update Hero Statistics
  function updateStatsCounters() {
    const total = MBBS_RESOURCES.length;
    const anatCount = MBBS_RESOURCES.filter(r => r.subject === "anatomy").length;
    const physCount = MBBS_RESOURCES.filter(r => r.subject === "physiology").length;
    const biocCount = MBBS_RESOURCES.filter(r => r.subject === "biochemistry").length;

    if (DOM.statTotal) DOM.statTotal.textContent = total;
    if (DOM.statAnatomy) DOM.statAnatomy.textContent = anatCount;
    if (DOM.statPhysiology) DOM.statPhysiology.textContent = physCount;
    if (DOM.statBiochem) DOM.statBiochem.textContent = biocCount;
  }

  // Filter Logic and Rendering
  function applyFilterAndRender() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = MBBS_RESOURCES.filter(item => {
      // Subject match
      if (state.selectedSubject !== "all" && item.subject !== state.selectedSubject) {
        return false;
      }

      // Sub-Subject match (When Anatomy branch is selected)
      if (state.selectedSubject === "anatomy" && state.selectedSubSubject !== "all" && !resourceMatchesSubSubject(item, state.selectedSubSubject)) {
        return false;
      }

      // Content Format match
      if (state.selectedCategory !== "all" && !resourceMatchesFormat(item, state.selectedCategory)) {
        return false;
      }

      // Search query match
      if (query) {
        const titleMatch = item.title.toLowerCase().includes(query);
        const descMatch = item.description.toLowerCase().includes(query);
        const codeMatch = item.code.toLowerCase().includes(query);
        const tagsMatch = item.tags.some(tag => tag.toLowerCase().includes(query));
        const authorMatch = item.author.toLowerCase().includes(query);

        if (!titleMatch && !descMatch && !codeMatch && !tagsMatch && !authorMatch) {
          return false;
        }
      }

      return true;
    });

    state.filteredResources = sortResources(filtered, state.sortBy);
    state.displayedCount = 0;

    initLazyGrid();
    renderActiveFilterTags(filtered.length);
    renderActiveFilterChips();

    if (query && window.Analytics && typeof window.Analytics.trackSearchDebounced === "function") {
      window.Analytics.trackSearchDebounced(state.searchQuery, filtered.length);
    }
  }

  // Initialize Lazy-Loaded Grid
  function initLazyGrid() {
    if (!DOM.resourcesGrid) return;

    // Disconnect any active observer
    if (state.gridObserver) {
      state.gridObserver.disconnect();
      state.gridObserver = null;
    }

    // Handle Empty State
    if (state.filteredResources.length === 0) {
      DOM.resourcesGrid.innerHTML = `
        <div class="empty-state">
          <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            <line x1="8" y1="11" x2="14" y2="11"></line>
          </svg>
          <h3>No matching resources found</h3>
          <p>We couldn't find any documents matching your current search or category filter. Try refining your keywords or request this document below.</p>
          <div class="empty-state-actions">
            <button type="button" class="empty-request-pdf-btn" id="empty-request-pdf-btn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-right: 4px; vertical-align: -1px;">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="12" y1="18" x2="12" y2="12"></line>
                <line x1="9" y1="15" x2="15" y2="15"></line>
              </svg>
              <span>Request this Resource</span>
            </button>
            <button type="button" class="empty-reset-filters-btn" id="reset-filters-btn">
              Reset All Filters
            </button>
          </div>
        </div>
      `;

      updateResultsCountDisplay();
      hideLazyControls();

      const emptyRequestBtn = document.getElementById("empty-request-pdf-btn");
      if (emptyRequestBtn) {
        emptyRequestBtn.addEventListener("click", () => {
          openRequestModal({
            topic: state.searchQuery || "",
            subject: state.selectedSubject !== "all" ? state.selectedSubject : null
          });
        });
      }

      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", resetAllFilters);
      }
      return;
    }

    // Clear grid for fresh filtered list
    DOM.resourcesGrid.innerHTML = "";
    hideLazyControls();

    // Render initial batch
    renderNextCardBatch();

    // Setup IntersectionObserver for subsequent batches
    setupLazyObserver();
  }

  // Generate HTML for a single resource card
  function createCardHtml(item) {
    const catMeta = CATEGORY_INFO[item.category] || { label: formatName(item.category), badgeClass: "badge-other", icon: "other" };
    const subMeta = SUBJECT_INFO[item.subject] || { name: formatName(item.subject) };
    
    const subjectEmojis = {
      anatomy: "🦴",
      physiology: "🫀",
      biochemistry: "🧪",
      community_medicine: "🏥",
      aetcom: "🩺",
      ece: "🩺",
      foundation: "🏛️",
      pathology: "🔬",
      pharmacology: "💊",
      microbiology: "🧫",
      forensic_medicine: "⚖️"
    };
    const emoji = subjectEmojis[item.subject] || "📚";
    const sizeMB = parseFileSizeMB(item.fileSize);
    // Documents larger than 95MB trigger direct download to prevent browser OOM
    const isLarge = Boolean(item.isLargeFile || item.storage === "github-release" || sizeMB > 95);

    let pagesDisplay = "Document";
    if (item.pages) {
      const pStr = String(item.pages).trim();
      if (/^\d+$/.test(pStr)) {
        const num = parseInt(pStr, 10);
        pagesDisplay = `${num} Page${num === 1 ? '' : 's'}`;
      } else {
        pagesDisplay = pStr;
      }
    } else if (isLarge) {
      pagesDisplay = "Textbook";
    }

    const dateInfo = formatResourceDateInfo(item);

    // Format badge label with subfolder hierarchy if present (e.g. Notes • Johari)
    let formatBadgeLabel = catMeta.label;
    if (item.subcategories && item.subcategories.length > 1) {
      const subNames = item.subcategories.map(s => (CATEGORY_INFO[s]?.label || formatName(s)));
      formatBadgeLabel = subNames.join(" • ");
    } else if (item.code && item.code.includes(" / ")) {
      const parts = item.code.split(" / ").slice(1);
      if (parts.length > 1) {
        formatBadgeLabel = parts.join(" • ");
      }
    }

    return `
      <article class="resource-card subject-${item.subject}" data-id="${item.id}" data-subject="${item.subject}">
        <div class="card-header">
          <span class="subject-badge ${item.subject}">
            <span class="subject-badge-icon" aria-hidden="true">${emoji}</span>
            <span class="subject-badge-name">${subMeta.name}</span>
          </span>
          <span class="category-badge ${catMeta.badgeClass}" data-category="${toSlug(item.category)}" title="Organized in ${escapeHtml(formatBadgeLabel)}">
            ${formatBadgeLabel}
          </span>
        </div>

        <h3 class="card-title">${highlightQuery(item.title, state.searchQuery)}</h3>
        <p class="card-desc">${highlightQuery(item.description, state.searchQuery)}</p>

        <div class="card-meta">
          <span class="meta-item">📄 ${pagesDisplay}</span>
          <span class="meta-bullet">•</span>
          <span class="meta-item">💾 ${item.fileSize}</span>
          <span class="meta-bullet">•</span>
          <span class="meta-item ${dateInfo.isRecent ? 'meta-recent' : ''}" title="${escapeHtml(dateInfo.tooltip)}">🗓️ ${dateInfo.text}</span>
          ${isLarge ? '<span class="meta-bullet">•</span><span class="meta-item meta-large-asset" title="Large document – direct download available">⚡ Direct Download</span>' : ''}
        </div>

        <div class="card-actions">
          ${isLarge ? `
            <button type="button" class="btn-read btn-large-dl" data-action="download" data-id="${item.id}" aria-label="Direct Download ${escapeHtml(item.title)}">
              <span>Direct Download</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            </button>
          ` : `
            <button type="button" class="btn-read" data-action="view" data-id="${item.id}" aria-label="Read ${escapeHtml(item.title)}">
              <span>Read PDF</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </button>
            <a href="${getResourceDownloadUrl(item)}" download="${escapeHtml(item.title)}.pdf" data-action="download" data-id="${item.id}" class="btn-download-action" aria-label="Download ${escapeHtml(item.title)}" title="Download PDF">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            </a>
          `}
        </div>
      </article>
    `;
  }

  // Render Next Batch of Resource Cards
  function renderNextCardBatch() {
    if (!DOM.resourcesGrid) return;
    const total = state.filteredResources.length;
    if (state.displayedCount >= total) return;

    const nextBatch = state.filteredResources.slice(state.displayedCount, state.displayedCount + state.batchSize);
    if (nextBatch.length === 0) return;

    const cardsHtml = nextBatch.map(createCardHtml).join("");
    DOM.resourcesGrid.insertAdjacentHTML("beforeend", cardsHtml);

    state.displayedCount += nextBatch.length;
    updateResultsCountDisplay();

    if (state.displayedCount >= total) {
      if (state.gridObserver) {
        state.gridObserver.disconnect();
        state.gridObserver = null;
      }
      hideLazyControls();
    }
  }

  // Setup Intersection Observer for Infinite Scroll Lazy Loading
  function setupLazyObserver() {
    const total = state.filteredResources.length;
    if (state.displayedCount >= total) {
      hideLazyControls();
      return;
    }

    const container = getLazyContainer();
    const sentinel = document.getElementById("grid-sentinel");
    const loader = document.getElementById("grid-lazy-loader");
    const loadMoreBtn = document.getElementById("grid-load-more-btn");

    if ("IntersectionObserver" in window && sentinel) {
      if (loadMoreBtn) loadMoreBtn.style.display = "none";

      let isLoading = false;

      state.gridObserver = new IntersectionObserver((entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting && !isLoading) {
          if (state.displayedCount >= state.filteredResources.length) {
            if (state.gridObserver) {
              state.gridObserver.disconnect();
              state.gridObserver = null;
            }
            hideLazyControls();
            return;
          }

          isLoading = true;
          if (loader) loader.style.display = "inline-flex";

          setTimeout(() => {
            renderNextCardBatch();
            if (loader) loader.style.display = "none";
            isLoading = false;
          }, 100);
        }
      }, {
        root: null,
        rootMargin: "300px 0px",
        threshold: 0.01
      });

      state.gridObserver.observe(sentinel);
    } else {
      if (loadMoreBtn) {
        loadMoreBtn.style.display = "inline-flex";
      }
    }
  }

  // Helper to ensure Lazy Loading Container exists
  function getLazyContainer() {
    let container = document.getElementById("grid-lazy-container");
    if (!container && DOM.resourcesGrid) {
      container = document.createElement("div");
      container.id = "grid-lazy-container";
      container.className = "grid-lazy-container";
      container.innerHTML = `
        <div class="grid-sentinel" id="grid-sentinel" aria-hidden="true"></div>
        <div class="grid-lazy-loader" id="grid-lazy-loader" style="display: none;">
          <div class="grid-lazy-spinner"></div>
          <span class="grid-lazy-text">Loading more documents...</span>
        </div>
        <button type="button" class="grid-load-more-btn" id="grid-load-more-btn" style="display: none;">
          <span>Load More Documents</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>
        </button>
      `;
      DOM.resourcesGrid.parentNode.insertBefore(container, DOM.resourcesGrid.nextSibling);

      const btn = container.querySelector("#grid-load-more-btn");
      if (btn) {
        btn.addEventListener("click", () => {
          renderNextCardBatch();
          if (state.displayedCount >= state.filteredResources.length) {
            btn.style.display = "none";
            hideLazyControls();
          }
        });
      }
    }
    return container;
  }

  function hideLazyControls() {
    const loader = document.getElementById("grid-lazy-loader");
    const loadMoreBtn = document.getElementById("grid-load-more-btn");

    if (loader) loader.style.display = "none";
    if (loadMoreBtn) loadMoreBtn.style.display = "none";
  }

  // Update Results Counter Text with Lazy Loading Progress
  function updateResultsCountDisplay() {
    if (!DOM.resultsCount) return;
    const total = state.filteredResources.length;
    const allTotal = MBBS_RESOURCES.length;

    if (total === 0) {
      DOM.resultsCount.innerHTML = `Showing <strong>0</strong> resources`;
      return;
    }

    if (state.displayedCount >= total) {
      if (total === allTotal) {
        DOM.resultsCount.innerHTML = `Showing all <strong>${total}</strong> MBBS study resources`;
      } else {
        DOM.resultsCount.innerHTML = `Showing all <strong>${total}</strong> matching resources`;
      }
    } else {
      DOM.resultsCount.innerHTML = `Showing <strong>${state.displayedCount}</strong> of <strong>${total}</strong> study resources <span class="lazy-scroll-hint">• scroll for more</span>`;
    }
  }

  // Backwards-compatible Render Cards Helper
  function renderCards(list) {
    const rawList = Array.isArray(list) ? list : MBBS_RESOURCES;
    state.filteredResources = sortResources(rawList, state.sortBy);
    state.displayedCount = 0;
    initLazyGrid();
  }

  // Render Active Filter Tags & Count
  function renderActiveFilterTags(count) {
    updateResultsCountDisplay();

    if (!DOM.activeFiltersContainer) return;

    const tags = [];

    if (state.selectedSubject !== "all") {
      const subName = SUBJECT_INFO[state.selectedSubject]?.name || formatName(state.selectedSubject);
      tags.push(`
        <span class="filter-tag">
          Subject: ${subName}
          <button type="button" class="filter-tag-remove" data-clear="subject" aria-label="Clear subject filter">×</button>
        </span>
      `);
    }

    if (state.selectedSubject === "anatomy" && state.selectedSubSubject !== "all") {
      const subMeta = ANATOMY_SUB_SUBJECTS[state.selectedSubSubject] || { label: formatName(state.selectedSubSubject) };
      tags.push(`
        <span class="filter-tag">
          Branch: ${subMeta.label}
          <button type="button" class="filter-tag-remove" data-clear="subsubject" aria-label="Clear sub-subject filter">×</button>
        </span>
      `);
    }

    if (state.selectedCategory !== "all") {
      const catName = CATEGORY_INFO[state.selectedCategory]?.label || formatName(state.selectedCategory);
      tags.push(`
        <span class="filter-tag">
          Type: ${catName}
          <button type="button" class="filter-tag-remove" data-clear="category" aria-label="Clear category filter">×</button>
        </span>
      `);
    }

    if (state.searchQuery.trim()) {
      tags.push(`
        <span class="filter-tag">
          Keyword: "${escapeHtml(state.searchQuery)}"
          <button type="button" class="filter-tag-remove" data-clear="search" aria-label="Clear search filter">×</button>
        </span>
      `);
    }

    if (tags.length > 0) {
      tags.push(`<button type="button" class="clear-all-btn" id="clear-all-tags-btn">Clear All</button>`);
      DOM.activeFiltersContainer.innerHTML = tags.join("");

      DOM.activeFiltersContainer.querySelectorAll(".filter-tag-remove").forEach(btn => {
        btn.addEventListener("click", () => {
          const type = btn.dataset.clear;
          if (type === "subject") {
            state.selectedSubject = "all";
            state.selectedSubSubject = "all";
            renderSubjectPills();
            renderSubSubjectPills();
          } else if (type === "subsubject") {
            state.selectedSubSubject = "all";
            renderSubSubjectPills();
          } else if (type === "category") {
            state.selectedCategory = "all";
          } else if (type === "search") {
            state.searchQuery = "";
            if (DOM.searchInput) DOM.searchInput.value = "";
            if (DOM.searchClear) DOM.searchClear.style.display = "none";
          }
          renderCategoryPills();
          applyFilterAndRender();
        });
      });

      const clearAll = document.getElementById("clear-all-tags-btn");
      if (clearAll) {
        clearAll.addEventListener("click", resetAllFilters);
      }
    } else {
      DOM.activeFiltersContainer.innerHTML = "";
    }
  }

  // Reset All Filters
  function resetAllFilters() {
    state.selectedSubject = "all";
    state.selectedSubSubject = "all";
    state.selectedCategory = "all";
    state.searchQuery = "";
    if (DOM.searchInput) DOM.searchInput.value = "";
    if (DOM.searchClear) DOM.searchClear.style.display = "none";
    renderSubjectPills();
    renderSubSubjectPills();
    renderCategoryPills();
    applyFilterAndRender();
    updateHash();
  }

  // Update URL hash cleanly
  function updateHash() {
    if (document.body.classList.contains("page-anatomy") ||
        document.body.classList.contains("page-physiology") ||
        document.body.classList.contains("page-biochemistry")) {
      return; // Keep clean dedicated URL on subject pages
    }
    if (state.selectedSubject !== "all") {
      window.history.replaceState(null, null, `#${state.selectedSubject}`);
    } else {
      window.history.replaceState(null, null, window.location.pathname);
    }
  }

  // Update Filter Toggle Button Badge
  function updateFilterBadge() {
    let count = 0;
    if (state.selectedSubject !== "all") count++;
    if (state.selectedSubject === "anatomy" && state.selectedSubSubject !== "all") count++;
    if (state.selectedCategory !== "all") count++;

    if (DOM.filterBadge) {
      if (count > 0) {
        DOM.filterBadge.textContent = count;
        DOM.filterBadge.style.display = "flex";
      } else {
        DOM.filterBadge.style.display = "none";
      }
    }

    if (DOM.filterToggleBtn) {
      if (count > 0) {
        DOM.filterToggleBtn.classList.add("has-active");
      } else {
        DOM.filterToggleBtn.classList.remove("has-active");
      }
    }
  }

  // Render Removable Chips Below Search Bar
  function renderActiveFilterChips() {
    updateFilterBadge();

    if (!DOM.activeFilterChips) return;

    const chips = [];

    const subjectEmojis = {
      anatomy: "🦴",
      physiology: "🫀",
      biochemistry: "🧪",
      community_medicine: "🏥",
      aetcom: "🩺"
    };

    if (state.selectedSubject !== "all") {
      const emoji = subjectEmojis[state.selectedSubject] || "📚";
      const subName = SUBJECT_INFO[state.selectedSubject]?.name || formatName(state.selectedSubject);
      chips.push(`
        <span class="active-chip active-chip-${state.selectedSubject}">
          <span>${emoji} ${subName}</span>
          <button type="button" class="active-chip-remove" data-clear="subject" aria-label="Remove ${subName} filter">✕</button>
        </span>
      `);
    }

    if (state.selectedSubject === "anatomy" && state.selectedSubSubject !== "all") {
      const subMeta = ANATOMY_SUB_SUBJECTS[state.selectedSubSubject] || { label: formatName(state.selectedSubSubject) };
      chips.push(`
        <span class="active-chip active-chip-subsubject">
          <span>🧬 ${subMeta.label}</span>
          <button type="button" class="active-chip-remove" data-clear="subsubject" aria-label="Remove ${subMeta.label} filter">✕</button>
        </span>
      `);
    }

    if (state.selectedCategory !== "all") {
      const catMeta = CATEGORY_INFO[state.selectedCategory] || { label: formatName(state.selectedCategory) };
      chips.push(`
        <span class="active-chip">
          <span>📁 ${catMeta.label}</span>
          <button type="button" class="active-chip-remove" data-clear="category" aria-label="Remove ${catMeta.label} filter">✕</button>
        </span>
      `);
    }

    if (chips.length > 0) {
      chips.push(`<button type="button" class="active-chip-clear" id="active-chip-clear-all" aria-label="Clear all active filters">Clear all</button>`);
      DOM.activeFilterChips.innerHTML = chips.join("");
      DOM.activeFilterChips.style.display = "flex";

      DOM.activeFilterChips.querySelectorAll(".active-chip-remove").forEach(btn => {
        btn.addEventListener("click", () => {
          const type = btn.dataset.clear;
          if (type === "subject") {
            state.selectedSubject = "all";
            state.selectedSubSubject = "all";
            updateHash();
          } else if (type === "subsubject") {
            state.selectedSubSubject = "all";
          } else if (type === "category") {
            state.selectedCategory = "all";
          }
          renderSubjectPills();
          renderSubSubjectPills();
          renderCategoryPills();
          applyFilterAndRender();
        });
      });

      const clearAllBtn = document.getElementById("active-chip-clear-all");
      if (clearAllBtn) {
        clearAllBtn.addEventListener("click", () => {
          state.selectedSubject = "all";
          state.selectedSubSubject = "all";
          state.selectedCategory = "all";
          renderSubjectPills();
          renderSubSubjectPills();
          renderCategoryPills();
          applyFilterAndRender();
          updateHash();
        });
      }
    } else {
      DOM.activeFilterChips.innerHTML = "";
      DOM.activeFilterChips.style.display = "none";
    }
  }

  // Filter Modal Controls (Bottom Sheet on Mobile, Centered Modal on Desktop)
  function openFilterModal() {
    if (!DOM.filterModal) return;
    DOM.filterModal.classList.add("open");
    DOM.filterModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    document.documentElement.classList.add("modal-open");
    document.body.style.overflow = "hidden";
  }

  function closeFilterModal() {
    if (!DOM.filterModal) return;
    DOM.filterModal.classList.remove("open");
    DOM.filterModal.setAttribute("aria-hidden", "true");
    if (!DOM.pdfModal || !DOM.pdfModal.classList.contains("active")) {
      document.body.classList.remove("modal-open");
      document.documentElement.classList.remove("modal-open");
      document.body.style.overflow = "";
    }
  }

  function setupFilterModal() {
    if (DOM.filterToggleBtn) {
      DOM.filterToggleBtn.addEventListener("click", openFilterModal);
    }
    if (DOM.filterModalClose) {
      DOM.filterModalClose.addEventListener("click", closeFilterModal);
    }
    if (DOM.filterModalBackdrop) {
      DOM.filterModalBackdrop.addEventListener("click", closeFilterModal);
    }
    if (DOM.filterApplyBtn) {
      DOM.filterApplyBtn.addEventListener("click", () => {
        closeFilterModal();
      });
    }
    if (DOM.filterClearAllBtn) {
      DOM.filterClearAllBtn.addEventListener("click", () => {
        state.selectedSubject = "all";
        state.selectedSubSubject = "all";
        state.selectedCategory = "all";
        renderSubjectPills();
        renderSubSubjectPills();
        renderCategoryPills();
        applyFilterAndRender();
        updateHash();
      });
    }

    // Escape key listener for filter modal
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && DOM.filterModal && DOM.filterModal.classList.contains("open")) {
        closeFilterModal();
      }
    });
  }

  // Request PDF Modal Controls & Form Logic
  function openRequestModal(options = {}) {
    if (!DOM.requestModal) return;

    // Reset views and error states
    if (DOM.requestSuccessView) DOM.requestSuccessView.style.display = "none";
    if (DOM.requestForm) {
      DOM.requestForm.style.display = "block";
      const group = DOM.requestTopic ? DOM.requestTopic.closest(".request-form-group") : null;
      if (group) group.classList.remove("has-error");
    }
    if (DOM.requestStatusBanner) {
      DOM.requestStatusBanner.style.display = "none";
      DOM.requestStatusBanner.textContent = "";
    }

    // Auto-prefill topic if passed
    if (options.topic && DOM.requestTopic) {
      DOM.requestTopic.value = options.topic;
    }

    // Auto-detect subject if passed or from current page
    let defaultSubj = options.subject;
    if (!defaultSubj) {
      const path = window.location.pathname.toLowerCase();
      if (path.includes("anatomy")) defaultSubj = "anatomy";
      else if (path.includes("physio")) defaultSubj = "physiology";
      else if (path.includes("biochem")) defaultSubj = "biochemistry";
      else if (state.selectedSubject && state.selectedSubject !== "all") {
        defaultSubj = state.selectedSubject;
      }
    }
    if (defaultSubj && DOM.requestSubject) {
      DOM.requestSubject.value = defaultSubj;
    }

    DOM.requestModal.classList.add("open");
    DOM.requestModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    document.documentElement.classList.add("modal-open");
    document.body.style.overflow = "hidden";

    // Close mobile nav drawer if open
    if (DOM.navLinks && DOM.navLinks.classList.contains("show")) {
      DOM.navLinks.classList.remove("show");
      if (DOM.mobileToggle) DOM.mobileToggle.setAttribute("aria-expanded", "false");
    }

    setTimeout(() => {
      if (DOM.requestTopic && !DOM.requestTopic.value) {
        DOM.requestTopic.focus();
      }
    }, 150);
  }

  function closeRequestModal() {
    if (!DOM.requestModal) return;
    DOM.requestModal.classList.remove("open");
    DOM.requestModal.setAttribute("aria-hidden", "true");

    const isPdfActive = DOM.pdfModal && DOM.pdfModal.classList.contains("active");
    const isFilterOpen = DOM.filterModal && DOM.filterModal.classList.contains("open");
    if (!isPdfActive && !isFilterOpen) {
      document.body.classList.remove("modal-open");
      document.documentElement.classList.remove("modal-open");
      document.body.style.overflow = "";
    }
  }

  async function handleRequestFormSubmit(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (!DOM.requestTopic) return;

    const topicVal = DOM.requestTopic.value.trim();
    const group = DOM.requestTopic.closest(".request-form-group");

    if (!topicVal) {
      if (group) group.classList.add("has-error");
      DOM.requestTopic.focus();
      return;
    } else {
      if (group) group.classList.remove("has-error");
    }

    // Set Loading State
    if (DOM.requestSubmitBtn) {
      DOM.requestSubmitBtn.disabled = true;
      const textSpan = DOM.requestSubmitBtn.querySelector(".btn-submit-text");
      if (textSpan) textSpan.textContent = "Sending...";
    }
    if (DOM.requestSpinner) DOM.requestSpinner.style.display = "inline-block";
    if (DOM.requestStatusBanner) DOM.requestStatusBanner.style.display = "none";

    const nameVal = (DOM.requestName && DOM.requestName.value.trim()) || "Anonymous Student";
    const contactVal = (DOM.requestContact && DOM.requestContact.value.trim()) || "Not provided";
    const subjectVal = (DOM.requestSubject && DOM.requestSubject.value) || "General";
    const categoryVal = (DOM.requestCategory && DOM.requestCategory.value) || "Resource";
    const notesVal = (DOM.requestNotes && DOM.requestNotes.value.trim()) || "None";
    const pageName = window.location.pathname.split("/").pop() || "index.html";
    const emailSubject = `🩺 [Harsh's Library] PDF Request: ${topicVal} from ${nameVal}`;

    // Update hidden inputs for native iframe submission
    const hiddenSubj = document.getElementById("request-hidden-subject");
    if (hiddenSubj) hiddenSubj.value = emailSubject;

    const payload = {
      "Student Name": nameVal,
      "Contact Info": contactVal,
      "Subject": subjectVal.toUpperCase(),
      "Resource Type": categoryVal,
      "Requested Topic / Book": topicVal,
      "Additional Details": notesVal,
      "Submitted From Page": pageName,
      "Search Context": state.searchQuery || "(Direct Button)",
      "_subject": emailSubject,
      "_template": "table",
      "_captcha": "false"
    };

    if (window.Analytics && typeof window.Analytics.trackRequestSubmit === "function") {
      window.Analytics.trackRequestSubmit(topicVal, subjectVal, categoryVal);
    }

    const mailtoUrl = `mailto:harshsaw01@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(
      `Hi Harsh,\n\nI would like to request the following study resource for the MBBS Library:\n\n• Topic: ${topicVal}\n• Subject: ${subjectVal}\n• Type: ${categoryVal}\n• Name: ${nameVal}\n• Contact: ${contactVal}\n• Notes: ${notesVal}\n\nThank you!`
    )}`;

    let submittedSuccessfully = false;

    // Dual-Engine Attempt 1: Fetch with 5-second timeout
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      const response = await fetch("https://formsubmit.co/ajax/harshsaw01@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.json().catch(() => ({ success: "true" }));
        if (data && data.success !== "false") {
          submittedSuccessfully = true;
        }
      }
    } catch (fetchErr) {
      console.warn("[MBBS Library] AJAX fetch attempt did not complete, switching to native iframe:", fetchErr);
    }

    // Dual-Engine Attempt 2: Native form submission to hidden iframe (bypasses CORS, adblockers, Cloudflare challenge)
    if (!submittedSuccessfully && DOM.requestForm) {
      try {
        DOM.requestForm.action = "https://formsubmit.co/harshsaw01@gmail.com";
        DOM.requestForm.target = "request_hidden_iframe";
        DOM.requestForm.submit();
        submittedSuccessfully = true;
      } catch (submitErr) {
        console.error("[MBBS Library] Native iframe submission error:", submitErr);
      }
    }

    // Handle Result
    if (submittedSuccessfully) {
      if (DOM.requestForm) DOM.requestForm.style.display = "none";
      if (DOM.requestSuccessView) {
        DOM.requestSuccessView.style.display = "flex";
        if (DOM.requestSuccessMsg) {
          DOM.requestSuccessMsg.innerHTML = `Your request for <strong>"${escapeHtml(topicVal)}"</strong> was sent directly to Harsh! We'll search for this resource and notify subscribers once it's uploaded.`;
        }
        if (DOM.requestDirectMailBtn) {
          DOM.requestDirectMailBtn.href = mailtoUrl;
          DOM.requestDirectMailBtn.style.display = "inline-flex";
        }
      }

      DOM.requestForm.reset();
      showToast(`✅ Request sent for "${topicVal}"!`);
    } else {
      if (DOM.requestStatusBanner) {
        DOM.requestStatusBanner.style.display = "block";
        DOM.requestStatusBanner.innerHTML = `⚠️ Network connection issue. <a href="${mailtoUrl}" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline;font-weight:700;">Tap here to email Harsh directly</a>.`;
      }
    }

    // Always reset button state and spinner
    if (DOM.requestSubmitBtn) {
      DOM.requestSubmitBtn.disabled = false;
      const textSpan = DOM.requestSubmitBtn.querySelector(".btn-submit-text");
      if (textSpan) textSpan.textContent = "Send Request";
    }
    if (DOM.requestSpinner) DOM.requestSpinner.style.display = "none";
  }

  function setupRequestModal() {
    // Triggers
    if (DOM.navRequestBtn) {
      DOM.navRequestBtn.addEventListener("click", () => openRequestModal());
    }

    // Modal Close handlers
    if (DOM.requestModalClose) {
      DOM.requestModalClose.addEventListener("click", closeRequestModal);
    }
    if (DOM.requestModalBackdrop) {
      DOM.requestModalBackdrop.addEventListener("click", closeRequestModal);
    }
    if (DOM.requestCancelBtn) {
      DOM.requestCancelBtn.addEventListener("click", closeRequestModal);
    }
    if (DOM.requestDoneBtn) {
      DOM.requestDoneBtn.addEventListener("click", closeRequestModal);
    }

    // Form submission
    if (DOM.requestForm) {
      DOM.requestForm.addEventListener("submit", handleRequestFormSubmit);
    }

    // Escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && DOM.requestModal && DOM.requestModal.classList.contains("open")) {
        closeRequestModal();
      }
    });

    // Touch swipe down on handle zone to dismiss (bottom-sheet gesture)
    const handle = DOM.requestModal ? DOM.requestModal.querySelector(".request-sheet-handle") : null;
    if (handle) {
      let startY = 0;
      handle.addEventListener("touchstart", (e) => {
        startY = e.touches[0].clientY;
      }, { passive: true });
      handle.addEventListener("touchend", (e) => {
        const delta = e.changedTouches[0].clientY - startY;
        if (delta > 40) {
          closeRequestModal();
        }
      }, { passive: true });
    }
  }

  function showToast(msg) {
    let toast = document.getElementById("mbbs-push-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "mbbs-push-toast";
      toast.className = "mbbs-push-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("is-visible");
    setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 4000);
  }

  // Open PDF Modal Viewer
  function openPdfModal(id) {
    const item = MBBS_RESOURCES.find(r => r.id === id);
    if (!item || !DOM.pdfModal) return;

    if (window.Analytics && typeof window.Analytics.trackResourceView === "function") {
      window.Analytics.trackResourceView(item);
    }

    const sizeMB = parseFileSizeMB(item.fileSize);
    // Large documents (>95MB) or GitHub Release assets trigger direct download
    const isLarge = Boolean(item.isLargeFile || item.storage === "github-release" || sizeMB > 95);
    if (isLarge) {
      triggerDirectDownload(item.id);
      return;
    }

    resetPdfViewer();
    state.activeModalResource = item;

    // Actual folder hierarchy breadcrumb (e.g. Anatomy / Notes / Johari)
    const subName = SUBJECT_INFO[item.subject]?.name || formatName(item.subject);
    const catLabel = CATEGORY_INFO[item.category]?.label || formatName(item.category);
    const breadcrumb = item.code || ((subName && catLabel) ? `${subName} / ${catLabel}` : (subName || "Library"));

    const breadcrumbEl = DOM.modalBreadcrumb || DOM.modalSubject;
    if (breadcrumbEl) {
      breadcrumbEl.textContent = breadcrumb;
    }

    if (DOM.modalTitle) {
      DOM.modalTitle.textContent = item.title || "Document";
      DOM.modalTitle.setAttribute("title", item.title || "Document");
    }

    if (DOM.modalDownloadBtn) {
      const safeTitle = (item.title || "document").replace(/[^\w\s\-\.]/g, "").trim();
      DOM.modalDownloadBtn.setAttribute("href", getResourceDownloadUrl(item));
      DOM.modalDownloadBtn.setAttribute("download", `${safeTitle}.pdf`);
      DOM.modalDownloadBtn.setAttribute("data-id", item.id);
      DOM.modalDownloadBtn.onclick = (e) => {
        e.preventDefault();
        triggerDirectDownload(item.id);
      };
    }

    if (DOM.modalNewTabBtn) {
      DOM.modalNewTabBtn.setAttribute("href", item.fileUrl);
      DOM.modalNewTabBtn.setAttribute("target", "_blank");
      DOM.modalNewTabBtn.setAttribute("rel", "noopener noreferrer");
      DOM.modalNewTabBtn.onclick = null;
    }
    if (DOM.pdfErrorOpenBtn) {
      DOM.pdfErrorOpenBtn.setAttribute("href", item.fileUrl);
    }

    DOM.pdfModal.classList.add("active");
    DOM.pdfModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    document.documentElement.classList.add("modal-open");
    document.body.style.overflow = "hidden";

    const isExternalHttp = Boolean(
      item.fileUrl && (item.fileUrl.startsWith("http://") || item.fileUrl.startsWith("https://"))
    );

    if (DOM.pdfToolbar) {
      DOM.pdfToolbar.style.display = "none";
    }
    if (DOM.pdfSinglePageView) DOM.pdfSinglePageView.style.display = "none";
    if (DOM.pdfPagesStack) DOM.pdfPagesStack.style.display = "none";
    if (DOM.pdfFloatPrevBtn) DOM.pdfFloatPrevBtn.style.display = "none";
    if (DOM.pdfFloatNextBtn) DOM.pdfFloatNextBtn.style.display = "none";

    // Google embedded viewer rejects >20MB PDFs (returning 204/download prompt or error).
    // Present the reliable reader card directly so it never triggers a broken viewer download.
    if (isExternalHttp && sizeMB > 20) {
      if (DOM.pdfViewerContainer) {
        DOM.pdfViewerContainer.classList.remove("mode-embedded");
      }
      renderPdfReaderCard(item, { isOversizeForEmbed: true });
      return;
    }

    // Immediate loading progress indicator & enable embedded viewer styling
    showPdfLoading("Opening document on website...", 25);
    if (DOM.pdfViewerContainer) {
      DOM.pdfViewerContainer.classList.add("mode-embedded");
    }

    const cardContainer = document.getElementById("pdf-reader-card-container");
    if (cardContainer) {
      cardContainer.style.display = "none";
    }

    // Wait for modal transition and layout dimensions to settle before loading
    openModalDelayTimer = setTimeout(() => {
      openModalDelayTimer = null;
      if (
        !DOM.pdfModal ||
        !DOM.pdfModal.classList.contains("active") ||
        !state.activeModalResource ||
        state.activeModalResource.id !== item.id
      ) {
        return;
      }
      loadPdfDocument(item.fileUrl, item);
    }, 160);
  }

  // Render In-Modal High-Yield Document Reader Experience (Zero White Square)
  function renderPdfReaderCard(item, options = {}) {
    clearEmbeddedTimers();
    stopSmoothPdfProgress();
    hidePdfLoading();

    if (!item || !DOM.pdfViewerContainer) return;

    resetEmbeddedFrameElement(document.getElementById("pdf-embedded-frame"));
    DOM.pdfViewerContainer.classList.remove("mode-embedded");

    let cardContainer = document.getElementById("pdf-reader-card-container");
    if (!cardContainer) {
      cardContainer = document.createElement("div");
      cardContainer.id = "pdf-reader-card-container";
      cardContainer.className = "pdf-reader-card-container";
      DOM.pdfViewerContainer.appendChild(cardContainer);
    }

    const subName = SUBJECT_INFO[item.subject]?.name || formatName(item.subject);
    const catLabel = CATEGORY_INFO[item.category]?.label || formatName(item.category);
    const safeTitle = escapeHtml(item.title || "Document");
    const subjectEmojis = {
      anatomy: "🫀",
      physiology: "🧠",
      biochemistry: "🧪",
      pathology: "🔬",
      pharmacology: "💊",
      microbiology: "🧫",
      forensic_medicine: "⚖️"
    };
    const emoji = subjectEmojis[item.subject] || "📚";
    const pagesText = item.pages ? `${item.pages} pages` : "Verified High-Yield PDF";
    const dateText = item.date ? formatResourceDate(item.date) : "Academic Session";

    const statusPillText = options.isFallback
      ? "⚠️ In-App Preview Unavailable"
      : (options.isOversizeForEmbed ? "⚡ Direct Cloud Stream (>20 MB)" : "⚡ High-Speed Cloud Stream");

    const descText = options.isFallback
      ? "The embedded preview did not respond or was interrupted. Open it directly in your browser's Fullscreen Reader, retry in-app view, or download it offline."
      : (options.isOversizeForEmbed
        ? "This document exceeds the 20 MB embedded preview limit. Open it directly in Fullscreen Reader for instant hardware-accelerated streaming, or download it."
        : "Optimized for online study with instant page streaming, hardware acceleration, and full pinch-to-zoom.");

    const retryButtonHtml = options.showRetry ? `
            <button type="button" class="reader-btn-secondary" id="reader-retry-embed-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>
              <span>Retry In-App View</span>
            </button>` : "";

    cardContainer.innerHTML = `
      <div class="pdf-reader-card-wrapper">
        <div class="pdf-reader-card">
          <div class="reader-badge-wrap">
            <span class="reader-subject-pill subject-pill-${escapeHtml(item.subject || 'anatomy')}">
              <span class="reader-subject-icon">${emoji}</span>
              <span>${escapeHtml(subName)} • ${escapeHtml(catLabel)}</span>
            </span>
            <span class="reader-stream-pill">${statusPillText}</span>
          </div>

          <h3 class="reader-doc-title">${safeTitle}</h3>

          <div class="reader-meta-row">
            <span class="reader-meta-chip">💾 ${escapeHtml(item.fileSize || "PDF")}</span>
            <span class="reader-meta-bullet">•</span>
            <span class="reader-meta-chip">📄 ${escapeHtml(pagesText)}</span>
            <span class="reader-meta-bullet">•</span>
            <span class="reader-meta-chip">📅 ${escapeHtml(dateText)}</span>
          </div>

          <p class="reader-desc">
            ${escapeHtml(descText)}
          </p>

          <div class="reader-actions-row">
            <a href="${item.fileUrl}" target="_blank" rel="noopener noreferrer" class="reader-btn-primary" id="reader-launch-fullscreen-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 1-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
              <span>Open Fullscreen Reader</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            </a>
            ${retryButtonHtml}
            <button type="button" class="reader-btn-secondary" id="reader-download-doc-btn">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              <span>Download PDF</span>
            </button>
          </div>

          <div class="reader-highlights-grid">
            <div class="reader-highlight-item">
              <span>⚡ Instant 0ms Load</span>
            </div>
            <div class="reader-highlight-item">
              <span>🔍 Search & Pinch-Zoom</span>
            </div>
            <div class="reader-highlight-item">
              <span>📱 Mobile Touch Friendly</span>
            </div>
          </div>
        </div>
      </div>
    `;
    cardContainer.style.display = "block";

    const retryBtn = cardContainer.querySelector("#reader-retry-embed-btn");
    if (retryBtn) {
      retryBtn.onclick = (e) => {
        e.preventDefault();
        showPdfLoading("Retrying in-app viewer...", 20);
        loadPdfDocument(item.fileUrl, item, { forceReload: true });
      };
    }

    const dlBtn = cardContainer.querySelector("#reader-download-doc-btn");
    if (dlBtn) {
      dlBtn.onclick = (e) => {
        e.preventDefault();
        triggerDirectDownload(item.id);
      };
    }
  }

  // Progressive Byte-Range Loading State & Progress Controller
  let pdfProgressTimer = null;
  let currentPdfProgress = 0;
  let loadingOverlayToken = 0;
  let embeddedLoadToken = 0;
  let openModalDelayTimer = null;
  let embeddedSwapTimer = null;
  let embeddedWatchdogTimer = null;
  let embeddedFailTimer = null;

  function clearEmbeddedTimers() {
    if (openModalDelayTimer) {
      clearTimeout(openModalDelayTimer);
      openModalDelayTimer = null;
    }
    if (embeddedSwapTimer) {
      clearTimeout(embeddedSwapTimer);
      embeddedSwapTimer = null;
    }
    if (embeddedWatchdogTimer) {
      clearTimeout(embeddedWatchdogTimer);
      embeddedWatchdogTimer = null;
    }
    if (embeddedFailTimer) {
      clearTimeout(embeddedFailTimer);
      embeddedFailTimer = null;
    }
  }

  function isSameOriginBlankFrame(frame) {
    if (!frame) return true;
    try {
      const doc = frame.contentDocument || (frame.contentWindow && frame.contentWindow.document);
      if (!doc) return false;
      const href = doc.location && doc.location.href;
      const isBlankUrl = !href || href === "about:blank";
      const isEmptyBody = !doc.body || doc.body.childElementCount === 0;
      return isBlankUrl && isEmptyBody;
    } catch (err) {
      // Cross-origin frame (Google Viewer) throws SecurityError once external page loads
      return false;
    }
  }

  function resetEmbeddedFrameElement(frame) {
    if (!frame) return;
    frame.onload = null;
    frame.onerror = null;
    frame.removeAttribute("data-loaded-url");
    frame.removeAttribute("data-loaded-ok");
    frame.style.display = "none";
    try {
      if (frame.getAttribute("src") !== "about:blank" && frame.src !== "about:blank") {
        frame.src = "about:blank";
      }
    } catch (e) {}
  }

  function setPdfProgress(targetPercent) {
    currentPdfProgress = Math.max(5, Math.min(100, Math.round(targetPercent)));
    if (DOM.pdfProgressBar) {
      DOM.pdfProgressBar.style.width = `${currentPdfProgress}%`;
    }
    if (DOM.pdfLoadingText) {
      DOM.pdfLoadingText.textContent = `Rendering (${currentPdfProgress}%)...`;
    }
  }

  function startSmoothPdfProgress() {
    stopSmoothPdfProgress();
    showPdfLoading("Rendering (15%)...", 15);
    currentPdfProgress = 15;

    // Smoothly step progress while range chunks are streamed
    pdfProgressTimer = setInterval(() => {
      if (currentPdfProgress < 60) {
        setPdfProgress(currentPdfProgress + 3);
      } else if (currentPdfProgress < 85 && pdfState.pdfDoc) {
        setPdfProgress(currentPdfProgress + 2);
      }
    }, 120);
  }

  function stopSmoothPdfProgress() {
    if (pdfProgressTimer) {
      clearInterval(pdfProgressTimer);
      pdfProgressTimer = null;
    }
  }

  function completePdfLoading() {
    const token = loadingOverlayToken;
    stopSmoothPdfProgress();
    setPdfProgress(100);
    setTimeout(() => {
      if (token === loadingOverlayToken) {
        hidePdfLoading();
      }
    }, 140);
  }

  // Load PDF Document via in-app embedded viewer or PDF.js streaming engine
  function loadPdfDocument(url, item, options = {}) {
    item = item || state.activeModalResource || MBBS_RESOURCES.find(r => r.fileUrl === url);
    startSmoothPdfProgress();

    // In-App Website Document Reader for cloud resources
    if (url && (url.startsWith("http://") || url.startsWith("https://"))) {
      const token = ++embeddedLoadToken;
      clearEmbeddedTimers();

      let frame = document.getElementById("pdf-embedded-frame");
      if (!frame && DOM.pdfViewerContainer) {
        frame = document.createElement("iframe");
        frame.id = "pdf-embedded-frame";
        frame.className = "pdf-embedded-frame";
        frame.setAttribute("allowfullscreen", "true");
        frame.setAttribute("allow", "fullscreen");
        DOM.pdfViewerContainer.appendChild(frame);
      } else if (frame) {
        frame.removeAttribute("sandbox");
        frame.setAttribute("allowfullscreen", "true");
        frame.setAttribute("allow", "fullscreen");
      }

      if (DOM.pdfViewerContainer) {
        DOM.pdfViewerContainer.classList.add("mode-embedded");
      }
      if (DOM.pdfSinglePageView) DOM.pdfSinglePageView.style.display = "none";
      if (DOM.pdfPagesStack) DOM.pdfPagesStack.style.display = "none";
      if (DOM.pdfToolbar) DOM.pdfToolbar.style.display = "none";
      if (DOM.pdfFloatPrevBtn) DOM.pdfFloatPrevBtn.style.display = "none";
      if (DOM.pdfFloatNextBtn) DOM.pdfFloatNextBtn.style.display = "none";

      const cardContainer = document.getElementById("pdf-reader-card-container");
      if (cardContainer) {
        cardContainer.style.display = "none";
      }

      if (frame) {
        const viewerUrl = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(url)}`;

        // Reuse already-loaded frame only if it genuinely completed previously
        if (
          !options.forceReload &&
          frame.getAttribute("data-loaded-url") === url &&
          frame.getAttribute("data-loaded-ok") === "1" &&
          frame.src &&
          frame.src !== "about:blank"
        ) {
          frame.style.display = "block";
          try { window.dispatchEvent(new Event("resize")); } catch (e) {}
          setTimeout(() => completePdfLoading(), 100);
          return;
        }

        let loadCompleted = false;

        const markDone = () => {
          if (loadCompleted || token !== embeddedLoadToken) return;
          loadCompleted = true;
          clearEmbeddedTimers();
          frame.setAttribute("data-loaded-url", url);
          frame.setAttribute("data-loaded-ok", "1");
          try { window.dispatchEvent(new Event("resize")); } catch (e) {}
          completePdfLoading();
        };

        const handleEmbeddedFallback = () => {
          if (loadCompleted || token !== embeddedLoadToken) return;
          loadCompleted = true;
          clearEmbeddedTimers();
          resetEmbeddedFrameElement(frame);
          if (item) {
            renderPdfReaderCard(item, { isFallback: true, showRetry: true });
          } else {
            if (DOM.pdfViewerContainer) {
              DOM.pdfViewerContainer.classList.remove("mode-embedded");
            }
            showPdfError("Could not load PDF in view mode. Please use External view.");
          }
        };

        // Reset to about:blank first so cancelled/204 loads never reuse stale frames
        resetEmbeddedFrameElement(frame);

        embeddedSwapTimer = setTimeout(() => {
          embeddedSwapTimer = null;
          if (token !== embeddedLoadToken || loadCompleted) return;

          frame.style.display = "block";

          frame.onload = () => {
            if (token !== embeddedLoadToken || loadCompleted) return;
            // Ignore synchronous/aborted about:blank loads (e.g. when a 204 or cancelled download occurs)
            if (isSameOriginBlankFrame(frame)) {
              return;
            }
            setTimeout(() => {
              if (token !== embeddedLoadToken || loadCompleted) return;
              try { window.dispatchEvent(new Event("resize")); } catch (e) {}
            }, 150);

            setTimeout(() => {
              markDone();
            }, 350);
          };

          frame.onerror = () => {
            handleEmbeddedFallback();
          };

          frame.setAttribute("data-loaded-url", url);
          frame.src = viewerUrl;

          // Reliability watchdog: nudge layout calibration during slow loads
          embeddedWatchdogTimer = setTimeout(() => {
            embeddedWatchdogTimer = null;
            if (!loadCompleted && token === embeddedLoadToken && frame) {
              try {
                window.dispatchEvent(new Event("resize"));
              } catch (e) {}
            }
          }, 1800);

          // Safety timeout: if embedded viewer fails/returns 204/download is cancelled,
          // never expose a white blank frame—switch cleanly to the interactive reader card.
          embeddedFailTimer = setTimeout(() => {
            embeddedFailTimer = null;
            handleEmbeddedFallback();
          }, 8500);
        }, 30);
      }
      return;
    }

    startSmoothPdfProgress();

    if (pdfState.loadingTask) {
      try { pdfState.loadingTask.destroy(); } catch (e) {}
      pdfState.loadingTask = null;
    }

    ensurePdfJsLoaded()
      .then(function (pdfjsLib) {
        // Force HTTP Byte-Range requests (206 Partial Content) for instant on-demand page streaming
        // disableAutoFetch: true ensures PDF.js NEVER downloads the whole file in the background
        // disableStream: true forces Range header requests for exact byte slices instead of full body stream
        const loadingTask = pdfjsLib.getDocument({
          url: url,
          rangeChunkSize: 65536,
          disableAutoFetch: true,
          disableStream: true,
          disableRange: false
        });

        pdfState.loadingTask = loadingTask;

        loadingTask.onProgress = function (progress) {
          if (progress.loaded > 0) {
            // Map initial range chunk byte arrivals (0-300KB) to 25% - 65% progress
            const chunkPct = Math.min(65, 20 + Math.round((progress.loaded / 300000) * 45));
            if (chunkPct > currentPdfProgress) {
              setPdfProgress(chunkPct);
            }
          }
        };

        return loadingTask.promise;
      })
      .then(function (pdf) {
        pdfState.pdfDoc = pdf;
        pdfState.pageNum = 1;
        if (DOM.pdfTotalPages) DOM.pdfTotalPages.textContent = pdf.numPages;
        if (DOM.pdfPageInput) {
          DOM.pdfPageInput.max = pdf.numPages;
          DOM.pdfPageInput.value = 1;
        }
        updateNavButtons();

        if (currentPdfProgress < 75) {
          setPdfProgress(75);
        }

        // Check device-specific view mode preference or use responsive defaults:
        // Mobile (< 768px): Scroll option ('continuous')
        // Desktop (>= 768px): Pages option ('single')
        const preferredMode = getPreferredViewMode();
        applyLayoutMode(preferredMode, 1);

        // Safety timeout: dismiss loading overlay if not completed within 4.5s
        setTimeout(() => {
          if (DOM.pdfLoadingOverlay && !DOM.pdfLoadingOverlay.classList.contains("hidden")) {
            completePdfLoading();
          }
        }, 4500);
      })
      .catch(function (error) {
        console.error("PDF loading error:", error);
        stopSmoothPdfProgress();
        if (error && error.name === "RenderingCancelledException") return;
        showPdfError("Could not load PDF in view mode. Please use External view.");
      });
  }

  // Helper: Detect mobile screen breakpoint (< 768px)
  function isMobileLayout() {
    return window.innerWidth < 768;
  }

  // Determine view mode: 'continuous' (Scroll) default for mobile, 'single' (Pages) default for desktop
  function getPreferredViewMode() {
    const isMobile = isMobileLayout();
    const storageKey = isMobile ? "mbbs_pdf_mode_mobile" : "mbbs_pdf_mode_desktop";
    try {
      // Clean up legacy single-key preference to ensure new defaults apply cleanly
      localStorage.removeItem("mbbs_pdf_view_mode");
      const saved = localStorage.getItem(storageKey);
      if (saved === "continuous" || saved === "single") {
        return saved;
      }
    } catch (e) {}
    return isMobile ? "continuous" : "single";
  }

  // Update View Mode Toggle Button UI (icon, text, title & floating arrows)
  function updateModeToggleButton(mode) {
    if (!DOM.pdfModeToggleBtn) return;
    const isContinuous = (mode === "continuous");

    if (DOM.pdfModeLabel) {
      DOM.pdfModeLabel.textContent = isContinuous ? "Page" : "Scroll";
    }

    if (DOM.pdfModeIcon) {
      DOM.pdfModeIcon.innerHTML = isContinuous
        ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`
        : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4"/></svg>`;
    }

    const titleText = isContinuous ? "Switch to Page Turn Mode" : "Switch to Scroll Page Mode";
    DOM.pdfModeToggleBtn.setAttribute("title", titleText);
    DOM.pdfModeToggleBtn.setAttribute("aria-label", titleText);

    // Hide floating arrows in continuous scroll mode to prevent clutter
    if (DOM.pdfFloatPrevBtn) {
      DOM.pdfFloatPrevBtn.style.display = isContinuous ? "none" : "";
    }
    if (DOM.pdfFloatNextBtn) {
      DOM.pdfFloatNextBtn.style.display = isContinuous ? "none" : "";
    }
  }

  // Toggle between Single Page (Page turn) and Continuous (Scroll page) mode
  function togglePdfViewMode() {
    const newMode = (pdfState.layout === "continuous") ? "single" : "continuous";
    const isMobile = isMobileLayout();
    const storageKey = isMobile ? "mbbs_pdf_mode_mobile" : "mbbs_pdf_mode_desktop";
    try {
      localStorage.setItem(storageKey, newMode);
      localStorage.removeItem("mbbs_pdf_view_mode");
    } catch (e) {}
    applyLayoutMode(newMode, pdfState.pageNum);
  }

  // Switch between Single Page Mode (1 page at a time) and Continuous Mode
  function applyLayoutMode(mode, targetPage) {
    pdfState.layout = mode;
    const pageToFocus = targetPage || pdfState.pageNum || 1;

    if (DOM.pdfViewerContainer) {
      DOM.pdfViewerContainer.classList.remove("mode-single", "mode-continuous", "mode-desktop", "mode-mobile");
      DOM.pdfViewerContainer.classList.add(mode === "continuous" ? "mode-continuous" : "mode-single");
    }

    updateModeToggleButton(mode);

    if (mode === "continuous") {
      if (DOM.pdfSinglePageView) DOM.pdfSinglePageView.style.display = "none";
      if (DOM.pdfPagesStack) DOM.pdfPagesStack.style.display = "flex";
      setupMobileContinuousStack(pageToFocus);
    } else {
      if (DOM.pdfPagesStack) DOM.pdfPagesStack.style.display = "none";
      if (DOM.pdfSinglePageView) DOM.pdfSinglePageView.style.display = "flex";
      teardownMobileObservers();
      renderSinglePage(pageToFocus);
    }
  }

  // =========================================================================
  // Desktop Layout: Single Page View (One Page Visible Horizontally)
  // =========================================================================
  function renderSinglePage(num) {
    if (!pdfState.pdfDoc) return;

    if (pdfState.pageRendering) {
      pdfState.pageNumPending = num;
      return;
    }
    pdfState.pageRendering = true;

    pdfState.pdfDoc.getPage(num).then(function (page) {
      const container = DOM.pdfViewerContainer;
      const canvas = DOM.pdfCanvas;
      if (!canvas || !container) {
        pdfState.pageRendering = false;
        return;
      }
      const ctx = canvas.getContext("2d", { alpha: false });

      // Determine viewport scale for single-page desktop view
      const unscaledViewport = page.getViewport({ scale: 1.0 });
      let computedScale;

      if (pdfState.scale === "fit") {
        const isMobile = window.innerWidth < 768;
        const containerPadding = isMobile ? 12 : 36;
        const availableWidth = Math.max(220, container.clientWidth - containerPadding);
        computedScale = availableWidth / unscaledViewport.width;
        computedScale = Math.min(Math.max(computedScale, 0.35), 3.0);
      } else {
        computedScale = Number(pdfState.scale) || 1.0;
      }
      pdfState.currentScaleValue = computedScale;

      const dpr = Math.max(window.devicePixelRatio || 1, 1);
      const viewport = page.getViewport({ scale: computedScale * dpr });

      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
      canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

      const renderContext = {
        canvasContext: ctx,
        viewport: viewport
      };

      if (pdfState.renderTask) {
        try { pdfState.renderTask.cancel(); } catch (e) {}
      }

      const renderTask = page.render(renderContext);
      pdfState.renderTask = renderTask;

      renderTask.promise.then(function () {
        pdfState.pageRendering = false;
        if (canvas) canvas.classList.add("has-content");
        completePdfLoading();

        if (pdfState.pageNumPending !== null) {
          const next = pdfState.pageNumPending;
          pdfState.pageNumPending = null;
          renderSinglePage(next);
        }
      }).catch(function (err) {
        pdfState.pageRendering = false;
        if (err && err.name === "RenderingCancelledException") {
          if (pdfState.pageNumPending !== null) {
            const next = pdfState.pageNumPending;
            pdfState.pageNumPending = null;
            renderSinglePage(next);
          }
          return;
        }
        console.error("Single page render error:", err);
      });

      if (DOM.pdfPageInput) DOM.pdfPageInput.value = num;
      if (DOM.pdfScaleIndicator) {
        const pct = Math.round(computedScale * 100);
        DOM.pdfScaleIndicator.textContent = `${pct}%`;
      }
      updateNavButtons();
    }).catch(function (err) {
      pdfState.pageRendering = false;
      console.error("Get page error:", err);
    });
  }

  function queueRenderSinglePage(num) {
    if (!pdfState.pdfDoc) return;
    num = Math.max(1, Math.min(num, pdfState.pdfDoc.numPages));
    pdfState.pageNum = num;
    if (pdfState.pageRendering) {
      pdfState.pageNumPending = num;
    } else {
      renderSinglePage(num);
    }
  }

  // =========================================================================
  // Mobile Layout: Vertical Continuous Scrolling Stack
  // =========================================================================
  function setupMobileContinuousStack(initialPage) {
    if (!pdfState.pdfDoc || !DOM.pdfPagesStack) return;

    teardownMobileObservers();
    DOM.pdfPagesStack.innerHTML = "";
    pdfState.renderedPages.clear();
    pdfState.activeRenderTasks.clear();

    const numPages = pdfState.pdfDoc.numPages;

    pdfState.pdfDoc.getPage(1).then(function (p1) {
      const unscaled = p1.getViewport({ scale: 1.0 });
      const defaultAspect = unscaled.height / unscaled.width;
      pdfState.pageAspectRatios.set(1, defaultAspect);

      const containerPadding = 16;
      const containerWidth = (DOM.pdfViewerContainer && DOM.pdfViewerContainer.clientWidth) || window.innerWidth;
      const availableWidth = Math.max(240, containerWidth - containerPadding);
      let targetWidth = availableWidth;

      if (pdfState.scale !== "fit") {
        targetWidth = Math.max(160, Math.floor(availableWidth * (Number(pdfState.scale) || 1.0)));
      }
      const targetMinHeight = Math.floor(targetWidth * defaultAspect);

      const frag = document.createDocumentFragment();
      for (let i = 1; i <= numPages; i++) {
        const wrapper = document.createElement("div");
        wrapper.className = "pdf-page-wrapper loading";
        wrapper.id = `pdf-page-${i}`;
        wrapper.dataset.pageNum = String(i);
        wrapper.style.width = `${targetWidth}px`;
        wrapper.style.minHeight = `${targetMinHeight}px`;

        wrapper.innerHTML = `
          <div class="pdf-page-skeleton" id="pdf-skeleton-${i}">
            <div class="pdf-page-skeleton-spinner"></div>
            <span>Page ${i}</span>
          </div>
          <canvas class="pdf-page-canvas" id="pdf-canvas-${i}"></canvas>
          <span class="pdf-page-badge">${i} / ${numPages}</span>
        `;
        frag.appendChild(wrapper);
      }

      DOM.pdfPagesStack.appendChild(frag);

      // Lazy viewport observer to render pages on the fly
      setupMobileRenderObserver();

      // Active scroll position observer to update toolbar page number
      setupMobileActivePageObserver();

      // Render the start page immediately
      const startPage = initialPage || 1;
      renderMobilePage(startPage, () => {
        completePdfLoading();
      });

      if (DOM.pdfScaleIndicator) {
        if (pdfState.scale === "fit") {
          DOM.pdfScaleIndicator.textContent = "100%";
        } else {
          DOM.pdfScaleIndicator.textContent = `${Math.round((Number(pdfState.scale) || 1.0) * 100)}%`;
        }
      }

      if (startPage > 1) {
        setTimeout(() => {
          scrollToMobilePage(startPage, false);
        }, 80);
      }
    }).catch(function (err) {
      console.error("Failed to setup mobile stack:", err);
      hidePdfLoading();
    });
  }

  // Setup Lazy Rendering Intersection Observer for mobile pages
  function setupMobileRenderObserver() {
    if (typeof IntersectionObserver === "undefined") {
      for (let i = 1; i <= pdfState.pdfDoc.numPages; i++) {
        renderMobilePage(i);
      }
      return;
    }

    if (pdfState.intersectionObserver) {
      pdfState.intersectionObserver.disconnect();
    }

    pdfState.intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const pageNum = parseInt(entry.target.dataset.pageNum, 10);
          if (!pdfState.renderedPages.has(pageNum)) {
            renderMobilePage(pageNum);
          }
        }
      });
    }, {
      root: DOM.pdfViewerContainer,
      rootMargin: "500px 0px 500px 0px"
    });

    const wrappers = DOM.pdfPagesStack.querySelectorAll(".pdf-page-wrapper");
    wrappers.forEach(w => pdfState.intersectionObserver.observe(w));
  }

  // Setup Active Page Tracking Observer for updating toolbar indicator
  function setupMobileActivePageObserver() {
    if (typeof IntersectionObserver === "undefined") return;

    if (pdfState.activePageObserver) {
      pdfState.activePageObserver.disconnect();
    }

    pdfState.activePageObserver = new IntersectionObserver((entries) => {
      let maxRatio = 0;
      let mostVisiblePage = null;

      entries.forEach(entry => {
        if (entry.intersectionRatio > maxRatio) {
          maxRatio = entry.intersectionRatio;
          mostVisiblePage = parseInt(entry.target.dataset.pageNum, 10);
        }
      });

      if (mostVisiblePage && maxRatio > 0.25) {
        pdfState.pageNum = mostVisiblePage;
        if (DOM.pdfPageInput) DOM.pdfPageInput.value = mostVisiblePage;
        updateNavButtons();
      }
    }, {
      root: DOM.pdfViewerContainer,
      threshold: [0.1, 0.3, 0.6, 0.9]
    });

    const wrappers = DOM.pdfPagesStack.querySelectorAll(".pdf-page-wrapper");
    wrappers.forEach(w => pdfState.activePageObserver.observe(w));
  }

  // Render a specific page canvas in the mobile continuous stack
  function renderMobilePage(num, onComplete) {
    if (!pdfState.pdfDoc || num < 1 || num > pdfState.pdfDoc.numPages) {
      if (typeof onComplete === "function") onComplete();
      return;
    }
    const canvas = document.getElementById(`pdf-canvas-${num}`);
    const wrapper = document.getElementById(`pdf-page-${num}`);
    const skeleton = document.getElementById(`pdf-skeleton-${num}`);
    if (!canvas || !wrapper) {
      if (typeof onComplete === "function") onComplete();
      return;
    }

    if (pdfState.activeRenderTasks.has(num)) {
      if (typeof onComplete === "function") onComplete();
      return;
    }

    pdfState.pdfDoc.getPage(num).then(function (page) {
      const unscaledViewport = page.getViewport({ scale: 1.0 });
      const aspect = unscaledViewport.height / unscaledViewport.width;
      pdfState.pageAspectRatios.set(num, aspect);

      const containerPadding = 16;
      const containerWidth = (DOM.pdfViewerContainer && DOM.pdfViewerContainer.clientWidth) || window.innerWidth;
      const availableWidth = Math.max(240, containerWidth - containerPadding);
      let targetDisplayWidth;

      if (pdfState.scale === "fit") {
        targetDisplayWidth = availableWidth;
      } else {
        targetDisplayWidth = Math.max(160, Math.floor(availableWidth * (Number(pdfState.scale) || 1.0)));
      }

      const dpr = Math.max(window.devicePixelRatio || 1, 1);
      const computedScale = targetDisplayWidth / unscaledViewport.width;
      const viewport = page.getViewport({ scale: computedScale * dpr });

      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
      canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

      wrapper.style.width = `${Math.floor(viewport.width / dpr)}px`;
      wrapper.style.minHeight = `${Math.floor(viewport.height / dpr)}px`;

      const ctx = canvas.getContext("2d", { alpha: false });
      const renderTask = page.render({
        canvasContext: ctx,
        viewport: viewport
      });

      pdfState.activeRenderTasks.set(num, renderTask);

      renderTask.promise.then(function () {
        pdfState.activeRenderTasks.delete(num);
        pdfState.renderedPages.add(num);
        wrapper.classList.remove("loading");
        if (skeleton) skeleton.style.display = "none";
        if (typeof onComplete === "function") onComplete();
      }).catch(function (err) {
        pdfState.activeRenderTasks.delete(num);
        if (err && err.name === "RenderingCancelledException") {
          if (typeof onComplete === "function") onComplete();
          return;
        }
        console.error(`Page ${num} render error:`, err);
        if (typeof onComplete === "function") onComplete();
      });
    }).catch(function (err) {
      console.error(`Get page ${num} error:`, err);
      if (typeof onComplete === "function") onComplete();
    });
  }

  // Smoothly scroll to a specific page in mobile continuous mode
  function scrollToMobilePage(num, smooth = true) {
    if (!pdfState.pdfDoc) return;
    num = Math.max(1, Math.min(num, pdfState.pdfDoc.numPages));
    pdfState.pageNum = num;
    if (DOM.pdfPageInput) DOM.pdfPageInput.value = num;
    updateNavButtons();

    const wrapper = document.getElementById(`pdf-page-${num}`);
    if (wrapper) {
      wrapper.scrollIntoView({
        behavior: smooth ? "smooth" : "auto",
        block: "start"
      });
      if (!pdfState.renderedPages.has(num)) {
        renderMobilePage(num);
      }
    }
  }

  // Apply zoom / scale update across mobile stack
  function applyMobileZoom() {
    if (!pdfState.pdfDoc || !DOM.pdfPagesStack) return;

    const containerPadding = 16;
    const containerWidth = (DOM.pdfViewerContainer && DOM.pdfViewerContainer.clientWidth) || window.innerWidth;
    const availableWidth = Math.max(240, containerWidth - containerPadding);
    let targetWidth;

    if (pdfState.scale === "fit") {
      targetWidth = availableWidth;
      if (DOM.pdfScaleIndicator) DOM.pdfScaleIndicator.textContent = "100%";
    } else {
      const zoomFactor = Number(pdfState.scale) || 1.0;
      targetWidth = Math.max(160, Math.floor(availableWidth * zoomFactor));
      if (DOM.pdfScaleIndicator) {
        DOM.pdfScaleIndicator.textContent = `${Math.round(zoomFactor * 100)}%`;
      }
    }

    pdfState.activeRenderTasks.forEach(task => {
      try { task.cancel(); } catch (e) {}
    });
    pdfState.activeRenderTasks.clear();
    pdfState.renderedPages.clear();

    const wrappers = DOM.pdfPagesStack.querySelectorAll(".pdf-page-wrapper");
    wrappers.forEach(w => {
      const pageNum = parseInt(w.dataset.pageNum, 10);
      const aspect = pdfState.pageAspectRatios.get(pageNum) || 1.414;
      w.style.width = `${targetWidth}px`;
      w.style.minHeight = `${Math.floor(targetWidth * aspect)}px`;
      w.classList.add("loading");
      const skeleton = document.getElementById(`pdf-skeleton-${pageNum}`);
      if (skeleton) skeleton.style.display = "flex";
    });

    // Schedule visibility render on next animation frame to eliminate forced reflow / layout thrashing
    requestAnimationFrame(() => {
      if (!DOM.pdfViewerContainer) return;
      const containerRect = DOM.pdfViewerContainer.getBoundingClientRect();
      wrappers.forEach(w => {
        const rect = w.getBoundingClientRect();
        if (rect.bottom >= containerRect.top - 400 && rect.top <= containerRect.bottom + 400) {
          const pageNum = parseInt(w.dataset.pageNum, 10);
          renderMobilePage(pageNum);
        }
      });
    });
  }

  // =========================================================================
  // Unified Navigation & Zoom Controls (Works Across Desktop & Mobile)
  // =========================================================================
  function jumpToPage(num) {
    if (!pdfState.pdfDoc) return;
    num = Math.max(1, Math.min(num, pdfState.pdfDoc.numPages));
    if (pdfState.layout === "continuous") {
      scrollToMobilePage(num, true);
    } else {
      queueRenderSinglePage(num);
    }
  }

  function prevPdfPage() {
    if (!pdfState.pdfDoc || pdfState.pageNum <= 1) return;
    const target = pdfState.pageNum - 1;
    if (pdfState.layout === "continuous") {
      scrollToMobilePage(target, true);
    } else {
      queueRenderSinglePage(target);
    }
  }

  function nextPdfPage() {
    if (!pdfState.pdfDoc || pdfState.pageNum >= pdfState.pdfDoc.numPages) return;
    const target = pdfState.pageNum + 1;
    if (pdfState.layout === "continuous") {
      scrollToMobilePage(target, true);
    } else {
      queueRenderSinglePage(target);
    }
  }

  function updateNavButtons() {
    if (!pdfState.pdfDoc) return;
    const isFirst = (pdfState.pageNum <= 1);
    const isLast = (pdfState.pageNum >= pdfState.pdfDoc.numPages);
    if (DOM.pdfPrevBtn) DOM.pdfPrevBtn.disabled = isFirst;
    if (DOM.pdfNextBtn) DOM.pdfNextBtn.disabled = isLast;
    if (DOM.pdfFloatPrevBtn) DOM.pdfFloatPrevBtn.disabled = isFirst;
    if (DOM.pdfFloatNextBtn) DOM.pdfFloatNextBtn.disabled = isLast;
  }

  function zoomInPdf() {
    if (pdfState.layout === "continuous") {
      const current = (pdfState.scale === "fit") ? 1.0 : (Number(pdfState.scale) || 1.0);
      pdfState.scale = Math.min(current * 1.25, 3.0);
      applyMobileZoom();
    } else {
      const current = pdfState.currentScaleValue || 1.0;
      pdfState.scale = Math.min(current * 1.25, 3.5);
      renderSinglePage(pdfState.pageNum);
    }
  }

  function zoomOutPdf() {
    if (pdfState.layout === "continuous") {
      const current = (pdfState.scale === "fit") ? 1.0 : (Number(pdfState.scale) || 1.0);
      pdfState.scale = Math.max(current * 0.8, 0.5);
      applyMobileZoom();
    } else {
      const current = pdfState.currentScaleValue || 1.0;
      pdfState.scale = Math.max(current * 0.8, 0.4);
      renderSinglePage(pdfState.pageNum);
    }
  }

  function zoomFitPdf() {
    pdfState.scale = "fit";
    if (pdfState.layout === "continuous") {
      applyMobileZoom();
    } else {
      renderSinglePage(pdfState.pageNum);
    }
  }

  // Teardown Mobile Observers & Render Tasks
  function teardownMobileObservers() {
    if (pdfState.intersectionObserver) {
      pdfState.intersectionObserver.disconnect();
      pdfState.intersectionObserver = null;
    }
    if (pdfState.activePageObserver) {
      pdfState.activePageObserver.disconnect();
      pdfState.activePageObserver = null;
    }
    pdfState.activeRenderTasks.forEach(task => {
      try { task.cancel(); } catch (e) {}
    });
    pdfState.activeRenderTasks.clear();
    pdfState.renderedPages.clear();
  }

  // Close PDF Modal
  function closePdfModal() {
    if (!DOM.pdfModal) return;
    DOM.pdfModal.classList.remove("active");
    DOM.pdfModal.setAttribute("aria-hidden", "true");
    if (!DOM.filterModal || !DOM.filterModal.classList.contains("open")) {
      document.body.classList.remove("modal-open");
      document.documentElement.classList.remove("modal-open");
      document.body.style.overflow = "";
    }

    resetPdfViewer();
    state.activeModalResource = null;
  }

  function resetPdfViewer() {
    embeddedLoadToken++;
    clearEmbeddedTimers();
    stopSmoothPdfProgress();
    resetEmbeddedFrameElement(document.getElementById("pdf-embedded-frame"));
    const cardContainer = document.getElementById("pdf-reader-card-container");
    if (cardContainer) {
      cardContainer.innerHTML = "";
      cardContainer.style.display = "none";
    }
    if (DOM.pdfViewerContainer) {
      DOM.pdfViewerContainer.classList.remove("mode-embedded");
    }
    if (DOM.pdfSinglePageView) DOM.pdfSinglePageView.style.display = "none";
    if (DOM.pdfToolbar) DOM.pdfToolbar.style.display = "none";

    if (pdfState.renderTask) {
      try { pdfState.renderTask.cancel(); } catch (e) {}
      pdfState.renderTask = null;
    }
    if (pdfState.loadingTask) {
      try { pdfState.loadingTask.destroy(); } catch (e) {}
      pdfState.loadingTask = null;
    }
    teardownMobileObservers();

    if (pdfState.pdfDoc) {
      try { pdfState.pdfDoc.destroy(); } catch (e) {}
      pdfState.pdfDoc = null;
    }
    pdfState.pageNum = 1;
    pdfState.pageRendering = false;
    pdfState.pageNumPending = null;
    pdfState.scale = "fit";
    pdfState.pageAspectRatios.clear();

    if (DOM.pdfPagesStack) {
      DOM.pdfPagesStack.innerHTML = "";
    }

    if (DOM.pdfCanvas) {
      DOM.pdfCanvas.classList.remove("has-content");
      const ctx = DOM.pdfCanvas.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, DOM.pdfCanvas.width, DOM.pdfCanvas.height);
      DOM.pdfCanvas.width = 0;
      DOM.pdfCanvas.height = 0;
      DOM.pdfCanvas.style.width = "";
      DOM.pdfCanvas.style.height = "";
    }
    if (DOM.pdfPageInput) DOM.pdfPageInput.value = 1;
    if (DOM.pdfTotalPages) DOM.pdfTotalPages.textContent = "-";
    if (DOM.pdfScaleIndicator) DOM.pdfScaleIndicator.textContent = "100%";
    if (DOM.pdfErrorOverlay) DOM.pdfErrorOverlay.style.display = "none";
  }

  function showPdfLoading(text, percent) {
    loadingOverlayToken++;
    if (DOM.pdfLoadingOverlay) {
      DOM.pdfLoadingOverlay.classList.remove("hidden");
    }
    if (DOM.pdfErrorOverlay) {
      DOM.pdfErrorOverlay.style.display = "none";
    }
    updatePdfProgress(percent || 15, text || "Rendering...");
  }

  function updatePdfProgress(percent, text) {
    if (DOM.pdfProgressBar) {
      DOM.pdfProgressBar.style.width = `${Math.max(5, Math.min(100, percent))}%`;
    }
    if (DOM.pdfLoadingText && text) {
      DOM.pdfLoadingText.textContent = text;
    }
  }

  function hidePdfLoading() {
    stopSmoothPdfProgress();
    if (DOM.pdfLoadingOverlay) {
      DOM.pdfLoadingOverlay.classList.add("hidden");
    }
  }

  function showPdfError(msg) {
    hidePdfLoading();
    if (DOM.pdfErrorOverlay) {
      DOM.pdfErrorOverlay.style.display = "flex";
      const msgEl = DOM.pdfErrorOverlay.querySelector(".pdf-error-message");
      if (msgEl && msg) msgEl.textContent = msg;
    }
  }

  // Draggable Bottom-Sheet Drag-to-Dismiss Controller
  function setupBottomSheetDragToDismiss() {
    const handleZone = document.getElementById("modal-sheet-handle-zone");
    const container = document.getElementById("modal-container") || (DOM.pdfModal && DOM.pdfModal.querySelector(".modal-container"));
    if (!handleZone || !container || !DOM.pdfModal) return;

    let startY = 0;
    let currentY = 0;
    let isDragging = false;
    let startTime = 0;
    let dragRaf = null;

    function handleStart(clientY) {
      if (window.innerWidth >= 768) return;
      if (dragRaf) { cancelAnimationFrame(dragRaf); dragRaf = null; }
      isDragging = true;
      startY = clientY;
      currentY = clientY;
      startTime = Date.now();
      container.style.transition = "none";
      handleZone.classList.add("dragging");
    }

    function handleMove(clientY) {
      if (!isDragging) return;
      currentY = clientY;
      if (!dragRaf) {
        dragRaf = requestAnimationFrame(() => {
          dragRaf = null;
          if (!isDragging) return;
          const deltaY = currentY - startY;

          if (deltaY > 0) {
            // Dragging downward: move sheet with finger
            container.style.transform = `translateY(${deltaY}px)`;
            const progress = Math.min(deltaY / 320, 1);
            DOM.pdfModal.style.backgroundColor = `rgba(17, 24, 39, ${0.72 * (1 - progress * 0.45)})`;
          } else {
            // Dragging upward: apply heavy rubber-band resistance
            container.style.transform = `translateY(${deltaY * 0.16}px)`;
          }
        });
      }
    }

    function handleEnd() {
      if (dragRaf) { cancelAnimationFrame(dragRaf); dragRaf = null; }
      if (!isDragging) return;
      isDragging = false;
      handleZone.classList.remove("dragging");

      const deltaY = currentY - startY;
      const elapsed = Math.max(1, Date.now() - startTime);
      const velocityY = deltaY / elapsed;

      // Restore smooth spring cubic-bezier transition
      container.style.transition = "transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)";
      DOM.pdfModal.style.backgroundColor = "";

      // Dismiss if dragged down > 100px or quick downward flick (> 0.4 px/ms with > 30px drag)
      if (deltaY > 100 || (velocityY > 0.4 && deltaY > 30)) {
        container.style.transform = "translateY(100%)";
        setTimeout(() => {
          closePdfModal();
          container.style.transform = "";
          container.style.transition = "";
        }, 260);
      } else {
        // Smoothly snap back into place
        container.style.transform = "translateY(0)";
        setTimeout(() => {
          container.style.transform = "";
          container.style.transition = "";
        }, 280);
      }
    }

    if (window.PointerEvent) {
      handleZone.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        handleStart(e.clientY);
        try { handleZone.setPointerCapture(e.pointerId); } catch (err) {}
      }, { passive: true });

      handleZone.addEventListener("pointermove", (e) => {
        handleMove(e.clientY);
      }, { passive: true });

      handleZone.addEventListener("pointerup", (e) => {
        try { handleZone.releasePointerCapture(e.pointerId); } catch (err) {}
        handleEnd();
      }, { passive: true });

      handleZone.addEventListener("pointercancel", (e) => {
        try { handleZone.releasePointerCapture(e.pointerId); } catch (err) {}
        handleEnd();
      }, { passive: true });
    } else {
      handleZone.addEventListener("touchstart", (e) => {
        if (e.touches.length === 1) handleStart(e.touches[0].clientY);
      }, { passive: true });

      handleZone.addEventListener("touchmove", (e) => {
        if (e.touches.length === 1) handleMove(e.touches[0].clientY);
      }, { passive: true });

      handleZone.addEventListener("touchend", () => {
        handleEnd();
      }, { passive: true });

      handleZone.addEventListener("touchcancel", () => {
        handleEnd();
      }, { passive: true });
    }
  }

  // Dedicated Direct Download Controller
  /**
   * Resolve the direct download URL for a resource, appending a version query
   * parameter on GitHub Release URLs so browser caches never serve stale files.
   */
  function getResourceDownloadUrl(item) {
    if (!item) return "#";
    const baseUrl = item.downloadUrl || item.fileUrl || "#";
    if (
      item.updatedAt &&
      baseUrl.includes("releases/download/") &&
      !baseUrl.includes("?")
    ) {
      return `${baseUrl}?v=${encodeURIComponent(item.updatedAt)}`;
    }
    return baseUrl;
  }

  // Dedicated Direct Download Controller
  function triggerDirectDownload(id) {
    const item = MBBS_RESOURCES.find(r => r.id === id);
    if (!item) return;

    if (window.Analytics && typeof window.Analytics.trackDownload === "function") {
      window.Analytics.trackDownload(item);
    }

    const safeTitle = (item.title || "document").replace(/[^\w\s\-\.]/g, "").trim();
    const filename = `${safeTitle}.pdf`;
    const targetUrl = getResourceDownloadUrl(item);

    // Trigger native direct download via invisible anchor (target="_blank" protects SPA context)
    const a = document.createElement("a");
    a.href = targetUrl;
    a.setAttribute("download", filename);
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener noreferrer");
    document.body.appendChild(a);
    a.click();
    setTimeout(() => a.remove(), 100);
  }

  // Setup Global Event Listeners
  function setupEventListeners() {
    // Delegated click handler on resources grid (View / Read PDF & Direct Download)
    if (DOM.resourcesGrid) {
      DOM.resourcesGrid.addEventListener("click", (e) => {
        const dlBtn = e.target.closest('.btn-download-action, [data-action="download"], .btn-large-dl');
        if (dlBtn) {
          e.preventDefault();
          const id = dlBtn.dataset.id;
          if (id) {
            triggerDirectDownload(id);
          }
          return;
        }

        const viewBtn = e.target.closest('[data-action="view"]');
        if (viewBtn) {
          e.preventDefault();
          const id = viewBtn.dataset.id;
          if (id) {
            openPdfModal(id);
          }
          return;
        }
      });
    }

    // Preload PDF.js on pointer hover of any Read PDF button for zero perceived latency
    document.addEventListener("pointerover", (e) => {
      if (e.target && e.target.closest && e.target.closest('[data-action="view"]')) {
        ensurePdfJsLoaded();
      }
    }, { passive: true });

    // Connect Load More fallback button
    const initialLoadMoreBtn = document.getElementById("grid-load-more-btn");
    if (initialLoadMoreBtn) {
      initialLoadMoreBtn.addEventListener("click", () => {
        renderNextCardBatch();
        if (state.displayedCount >= state.filteredResources.length) {
          initialLoadMoreBtn.style.display = "none";
          hideLazyControls();
        }
      });
    }

    // Search input live filtering
    if (DOM.searchInput) {
      DOM.searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        if (DOM.searchClear) {
          DOM.searchClear.style.display = state.searchQuery ? "flex" : "none";
        }
        applyFilterAndRender();
      });

      // Clear on Escape key
      DOM.searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && state.searchQuery) {
          state.searchQuery = "";
          DOM.searchInput.value = "";
          if (DOM.searchClear) DOM.searchClear.style.display = "none";
          applyFilterAndRender();
        }
      });

      // Handle native clear / search event fallback
      DOM.searchInput.addEventListener("search", () => {
        if (!DOM.searchInput.value) {
          state.searchQuery = "";
          if (DOM.searchClear) DOM.searchClear.style.display = "none";
          applyFilterAndRender();
        }
      });
    }

    // Clear search button
    if (DOM.searchClear) {
      DOM.searchClear.addEventListener("click", () => {
        state.searchQuery = "";
        DOM.searchInput.value = "";
        DOM.searchClear.style.display = "none";
        DOM.searchInput.focus();
        applyFilterAndRender();
      });
    }

    // Search form submission prevention
    if (DOM.searchForm) {
      DOM.searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        applyFilterAndRender();
      });
    }

    // Mobile nav hamburger toggle with smooth accessible micro-interaction
    if (DOM.mobileToggle && DOM.navLinks) {
      DOM.mobileToggle.addEventListener("click", () => {
        const isExpanded = DOM.navLinks.classList.toggle("show");
        DOM.mobileToggle.setAttribute("aria-expanded", isExpanded ? "true" : "false");
      });

      // Close mobile menu when clicking nav item
      DOM.navLinks.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
          DOM.navLinks.classList.remove("show");
          DOM.mobileToggle.setAttribute("aria-expanded", "false");
        });
      });

      // Close mobile menu when clicking outside
      document.addEventListener("click", (e) => {
        if (!DOM.mobileToggle.contains(e.target) && !DOM.navLinks.contains(e.target)) {
          if (DOM.navLinks.classList.contains("show")) {
            DOM.navLinks.classList.remove("show");
            DOM.mobileToggle.setAttribute("aria-expanded", "false");
          }
        }
      });
    }

    // Quick Search Chips click
    document.querySelectorAll(".quick-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        const query = chip.dataset.search || chip.textContent.replace(/[^\w\s]/gi, "").trim();
        state.searchQuery = query;
        if (DOM.searchInput) {
          DOM.searchInput.value = query;
        }
        if (DOM.searchClear) {
          DOM.searchClear.style.display = "flex";
        }
        applyFilterAndRender();

        const catalog = document.getElementById("catalog-section");
        if (catalog) {
          catalog.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    // Sorting controls (Desktop & Mobile toolbar + Filter modal)
    if (DOM.sortSelect) {
      DOM.sortSelect.value = state.sortBy;
      DOM.sortSelect.addEventListener("change", (e) => {
        state.sortBy = e.target.value;
        if (DOM.modalSortSelect) DOM.modalSortSelect.value = state.sortBy;
        applyFilterAndRender();
      });
    }

    if (DOM.modalSortSelect) {
      DOM.modalSortSelect.value = state.sortBy;
      DOM.modalSortSelect.addEventListener("change", (e) => {
        state.sortBy = e.target.value;
        if (DOM.sortSelect) DOM.sortSelect.value = state.sortBy;
        applyFilterAndRender();
      });
    }

    // Subject quick cards click (in Hero / Showcase section)
    document.querySelectorAll("[data-navigate-subject]").forEach(elem => {
      elem.addEventListener("click", (e) => {
        e.preventDefault();
        const subject = elem.dataset.navigateSubject;
        state.selectedSubject = subject;
        renderSubjectPills();
        renderCategoryPills();
        applyFilterAndRender();
        updateHash();

        // Scroll down to resources section smoothly
        const catalog = document.getElementById("catalog-section");
        if (catalog) {
          catalog.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    // Modal Close button
    if (DOM.modalCloseBtn) {
      DOM.modalCloseBtn.addEventListener("click", closePdfModal);
    }

    // Draggable Bottom-Sheet Drag-to-Dismiss Handler
    setupBottomSheetDragToDismiss();

    // Close modal on click outside content
    if (DOM.pdfModal) {
      DOM.pdfModal.addEventListener("click", (e) => {
        if (e.target === DOM.pdfModal) {
          closePdfModal();
        }
      });
    }

    // PDF Navigation Buttons (Toolbar and Floating Arrows)
    if (DOM.pdfPrevBtn) {
      DOM.pdfPrevBtn.addEventListener("click", prevPdfPage);
    }
    if (DOM.pdfNextBtn) {
      DOM.pdfNextBtn.addEventListener("click", nextPdfPage);
    }
    if (DOM.pdfFloatPrevBtn) {
      DOM.pdfFloatPrevBtn.addEventListener("click", prevPdfPage);
    }
    if (DOM.pdfFloatNextBtn) {
      DOM.pdfFloatNextBtn.addEventListener("click", nextPdfPage);
    }

    // PDF View Mode Switch Button (Page Turn ⇄ Continuous Scroll)
    if (DOM.pdfModeToggleBtn) {
      DOM.pdfModeToggleBtn.addEventListener("click", togglePdfViewMode);
    }

    // PDF Direct Page Jump Input
    if (DOM.pdfPageInput) {
      DOM.pdfPageInput.addEventListener("change", (e) => {
        const val = parseInt(e.target.value, 10);
        if (!isNaN(val)) jumpToPage(val);
      });
      DOM.pdfPageInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const val = parseInt(e.target.value, 10);
          if (!isNaN(val)) jumpToPage(val);
          DOM.pdfPageInput.blur();
        }
      });
    }

    // PDF Zoom Controls
    if (DOM.pdfZoomInBtn) {
      DOM.pdfZoomInBtn.addEventListener("click", zoomInPdf);
    }
    if (DOM.pdfZoomOutBtn) {
      DOM.pdfZoomOutBtn.addEventListener("click", zoomOutPdf);
    }
    if (DOM.pdfZoomFitBtn) {
      DOM.pdfZoomFitBtn.addEventListener("click", zoomFitPdf);
    }

    // PDF Touch Swipe Support (Instant page-by-page turning on touch devices)
    if (DOM.pdfViewerContainer) {
      DOM.pdfViewerContainer.addEventListener("touchstart", (e) => {
        if (e.touches.length === 1) {
          pdfState.touchStartX = e.touches[0].clientX;
          pdfState.touchStartY = e.touches[0].clientY;
        }
      }, { passive: true });

      DOM.pdfViewerContainer.addEventListener("touchend", (e) => {
        if (!pdfState.pdfDoc || e.changedTouches.length === 0) return;
        if (pdfState.layout === "continuous") return;

        const diffX = e.changedTouches[0].clientX - pdfState.touchStartX;
        const diffY = e.changedTouches[0].clientY - pdfState.touchStartY;

        // Detect horizontal swipe gesture (>40px horizontal, <65px vertical)
        if (Math.abs(diffX) > 40 && Math.abs(diffY) < 65) {
          if (diffX < 0) {
            nextPdfPage(); // Swipe Left -> Next Page
          } else {
            prevPdfPage(); // Swipe Right -> Previous Page
          }
        }
      }, { passive: true });
    }

    // Keyboard navigation when PDF modal is open
    document.addEventListener("keydown", (e) => {
      if (!DOM.pdfModal || !DOM.pdfModal.classList.contains("active")) return;

      if (e.key === "Escape") {
        closePdfModal();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prevPdfPage();
      } else if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        nextPdfPage();
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        zoomInPdf();
      } else if (e.key === "-") {
        e.preventDefault();
        zoomOutPdf();
      } else if (e.key === "0") {
        e.preventDefault();
        zoomFitPdf();
      }
    });

    // Responsive Breakpoint & Orientation Change Listener
    let resizeTimer = null;
    let lastIsMobile = isMobileLayout();
    window.addEventListener("resize", () => {
      if (!DOM.pdfModal || !DOM.pdfModal.classList.contains("active") || !pdfState.pdfDoc) return;

      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const currentIsMobile = isMobileLayout();
        if (currentIsMobile !== lastIsMobile) {
          lastIsMobile = currentIsMobile;
          const newMode = getPreferredViewMode();
          if (newMode !== pdfState.layout) {
            applyLayoutMode(newMode, pdfState.pageNum);
            return;
          }
        }
        if (pdfState.scale === "fit") {
          if (pdfState.layout === "continuous") {
            applyMobileZoom();
          } else {
            renderSinglePage(pdfState.pageNum);
          }
        }
      }, 150);
    });

    // Hash change listener
    window.addEventListener("hashchange", () => {
      const hash = window.location.hash.replace("#", "").toLowerCase();
      if (["anatomy", "physiology", "biochemistry"].includes(hash)) {
        state.selectedSubject = hash;
        renderSubjectPills();
        renderCategoryPills();
        applyFilterAndRender();
      }
    });
  }

  // Utilities
  function highlightQuery(text, query) {
    if (!query || !query.trim()) return escapeHtml(text);
    const escapedText = escapeHtml(text);
    const regex = new RegExp(`(${escapeRegex(query.trim())})`, "gi");
    return escapedText.replace(regex, `<mark class="search-highlight" style="background-color: #F9E88A; color: #151B2B; padding: 0.1em 0.25em; border-radius: 3px;">$1</mark>`);
  }

  function escapeHtml(string) {
    return String(string)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // Expose PDF Modal Viewer & Request Modal globally for notifications & deep-links
  window.openPdfModal = openPdfModal;
  window.openRequestModal = openRequestModal;

  // Auto-boot on DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
