/**
 * The Buffett & Munger Archive — Application Engine
 * Zero-dependency Vanilla ES6 · Right-Side Year Scroller · Buffett TV Infinite YouTube Engine
 */

(function () {
  "use strict";

  const CATALOG = window.ARCHIVE_CATALOG || [];
  const SUPERINVESTORS_TV_META = window.ARCHIVE_SUPERINVESTORS_META || [];
  const YEARS = window.ARCHIVE_YEARS || [];
  const DISCIPLES = window.ARCHIVE_DISCIPLES || [];
  const STUDY_PATHS = window.ARCHIVE_STUDY_PATHS || [];
  const CASE_STUDIES = window.ARCHIVE_CASE_STUDIES || [];
  const MISJUDGMENT_25 = window.ARCHIVE_MISJUDGMENT_25 || [];
  const MAXIMS = window.ARCHIVE_MAXIMS || [];
  const GLOSSARY = window.ARCHIVE_GLOSSARY || [];
  const CHECKLIST_ITEMS = window.ARCHIVE_CHECKLIST_ITEMS || [];
  const PERFORMANCE = window.ARCHIVE_PERFORMANCE || [];
  const PERF_META = window.ARCHIVE_PERFORMANCE_META || {};
  const CORE_HOLDINGS_2025 = window.ARCHIVE_CORE_HOLDINGS_2025 || [];
  const PARTNERSHIP_META = window.ARCHIVE_PARTNERSHIP_META || {};
  const PARTNERSHIP_PERF = window.ARCHIVE_PARTNERSHIP_PERF || [];
  const PARTNERSHIP_BUCKETS = window.ARCHIVE_PARTNERSHIP_BUCKETS || [];
  const EMPIRE_META = window.ARCHIVE_EMPIRE_META || {};
  const FLOAT_HISTORY = window.ARCHIVE_FLOAT_HISTORY || [];
  const CASH_BUYBACKS = window.ARCHIVE_CASH_BUYBACKS || [];
  const PORTFOLIO_ERAS = window.ARCHIVE_PORTFOLIO_ERAS || [];
  const SEGMENTS_2025 = window.ARCHIVE_SEGMENTS_2025 || [];
  const SUBSIDIARIES = window.ARCHIVE_SUBSIDIARIES || [];
  const DOSSIERS = window.ARCHIVE_DOSSIERS || [];
  const REGIMES = window.ARCHIVE_REGIMES || [];
  const MARATHONS = window.ARCHIVE_MARATHONS || [];
  const SIMULATOR = window.ARCHIVE_SIMULATOR || [];
  const SUPERINVESTORS_1984 = window.ARCHIVE_SUPERINVESTORS_1984 || [];
  const EVOLUTION_TOPICS = window.ARCHIVE_EVOLUTION || [];
  const TEARDOWNS = window.ARCHIVE_TEARDOWNS || [];
  const SCRATCHPAD_PRESETS = window.ARCHIVE_SCRATCHPAD_PRESETS || [];
  const CIRCLE_SECTORS = window.ARCHIVE_CIRCLE_SECTORS || [];
  const DOJO_TIERS = window.ARCHIVE_DOJO_TIERS || [];
  const MENTAL_MODELS = window.ARCHIVE_MENTAL_MODELS || [];
  const FORENSICS = window.ARCHIVE_FORENSICS || [];
  const STRESS_SCENARIOS = window.ARCHIVE_STRESS_SCENARIOS || [];
  const CEO_CRITERIA = window.ARCHIVE_CEO_AUDIT_CRITERIA || [];
  const SCUTTLEBUTT_KIT = window.ARCHIVE_SCUTTLEBUTT_KIT || [];
  const FINANCIAL_LITERACY = window.ARCHIVE_FINANCIAL_LITERACY || null;
  const REAL_STATEMENTS = window.ARCHIVE_REAL_STATEMENTS || null;
  const SECTOR_PRIMERS = window.ARCHIVE_SECTOR_PRIMERS || null;
  const PRIMER_SECTORS = (SECTOR_PRIMERS && Array.isArray(SECTOR_PRIMERS.sectors)) ? SECTOR_PRIMERS.sectors : [];
  const MASTER_PRIMERS = (SECTOR_PRIMERS && Array.isArray(SECTOR_PRIMERS.masterPrimers)) ? SECTOR_PRIMERS.masterPrimers : [];

  const STORAGE_BOOKMARKS = "bm_archive_bookmarks_v1";
  const STORAGE_THEME = "bm_archive_theme_v1";
  const STORAGE_STUDY = "bm_archive_study_v1";
  const STORAGE_NOTES = "bm_archive_notes_v1";
  const STORAGE_CHECKLIST = "bm_archive_checklist_v1";
  const STORAGE_MASTERY = "bm_archive_mastery_v1";
  const STORAGE_TV_PROGRESS = "bm_archive_tv_progress_v1";
  const STORAGE_TV_NOTES = "bm_archive_tv_notes_v1";
  const STORAGE_SIM = "bm_archive_sim_v1";
  const STORAGE_MEMOS = "bm_archive_memos_v1";
  const STORAGE_DAILY = "bm_archive_daily_v1";
  const STORAGE_SRS = "bm_archive_srs_v1";
  const STORAGE_TEARDOWNS = "bm_archive_teardowns_v1";
  const STORAGE_PUNCHCARD = "bm_archive_punchcard_v1";
  const STORAGE_CIRCLE = "bm_archive_circle_v1";
  const STORAGE_BACKUP_META = "bm_archive_backup_meta_v1";
  const STORAGE_FORENSICS = "bm_archive_forensics_v1";
  const STORAGE_READING_LOG = "bm_archive_reading_log_v1";
  const STORAGE_SCUTTLEBUTT = "bm_archive_scuttlebutt_v1";
  const STORAGE_EXAM = "bm_archive_exam_v1";
  const STORAGE_STRESS = "bm_archive_stress_v1";
  const STORAGE_STUDIED_MODELS = "bm_archive_studied_models_v1";
  const STORAGE_STUDIED_PRIMERS = "bm_archive_studied_primers_v1";
  const STORAGE_LIT_QUIZ = "bm_archive_lit_quiz_v1";
  const STORAGE_LIT_LINES = "bm_archive_lit_lines_v1";
  const STORAGE_LIT_DRILLS = "bm_archive_lit_drills_v1";
  const STORAGE_EDGAR_PROXY = "bm_archive_edgar_proxy_v1";
  const STORAGE_ACTIVITY = "bm_archive_activity_v1";
  const STORAGE_CMD_RECENT = "bm_archive_cmd_recent_v1";
  const TV_SPEEDS = [1, 1.25, 1.5, 1.75, 2];

  // Build quick lookup maps
  const yearMetaMap = new Map(YEARS.map((y) => [y.year, y]));
  const allItemsById = new Map();
  CATALOG.forEach((item) => allItemsById.set(item.id, item));
  DISCIPLES.forEach((d) => {
    d.works.forEach((w) => {
      allItemsById.set(w.id, {
        ...w,
        author: d.name,
        isDiscipleWork: true,
        discipleId: d.id
      });
    });
  });

  // Collect every unique year represented in YEARS or CATALOG, sorted descending
  const yearSet = new Set(YEARS.map((y) => y.year));
  CATALOG.forEach((item) => {
    if (item.year >= 1951) yearSet.add(item.year);
  });
  const ALL_YEARS_DESC = Array.from(yearSet).sort((a, b) => b - a);

  // Legacy Clip-to-Full Broadcast Migration Map (v29)
  const LEGACY_CLIP_TO_FULL_VIDEO = {
    // Group 1: Berkshire AGM Clips & Redundant Split Sessions (14)
    "vid-brk-agm-2026-homage": "vid-brk-agm-2026-full",
    "vid-brk-agm-2026-morning": "vid-brk-agm-2026-full",
    "vid-brk-agm-2026-afternoon": "vid-brk-agm-2026-full",
    "vid-brk-agm-2025-critical": "vid-brk-agm-2025-full",
    "vid-brk-agm-2025-fiscal": "vid-brk-agm-2025-full",
    "vid-cnbc-happy-lives-longer-2025": "vid-brk-agm-2025-full",
    "vid-brk-agm-2025-morning": "vid-brk-agm-2025-full",
    "vid-brk-agm-2025-afternoon": "vid-brk-agm-2025-full",
    "vid-brk-agm-2024-tribute": "vid-brk-agm-2024-full",
    "vid-brk-100yr-vision-2023": "vid-brk-agm-2023-full",
    "vid-brk-agm-2022-open": "vid-brk-agm-2022-morning",
    "vid-brk-agm-2019-pm": "vid-brk-agm-2019-full",
    "vid-brk-agm-1994-afternoon": "vid-brk-agm-1994-full",
    "vid-brk-agm-1994-qa-ackman": "vid-brk-agm-1994-full",

    // Group 2: TV Interview Clips Whose Full Broadcast Is Already in Catalog (26)
    "vid-buffett-cnbc-may-2026": "vid-buffett-cnbc-2026",
    "vid-buffett-partners-2026": "vid-buffett-cnbc-2026",
    "vid-cnbc-tokyo-banking-2023": "vid-cnbc-tokyo-full-2023",
    "vid-cnbc-tokyo-diet-2023": "vid-cnbc-tokyo-full-2023",
    "vid-cnbc-tokyo-japan-2023": "vid-cnbc-tokyo-full-2023",
    "vid-munger-cnbc-rare-opps-2023": "vid-munger-final-cnbc-2023",
    "vid-munger-starting-out-2023": "vid-munger-final-cnbc-2023",
    "vid-munger-cnbc-built-2023": "vid-munger-final-cnbc-2023",
    "vid-cnbc-apple-best-biz-2020": "vid-buffett-cnbc-2020",
    "vid-cnbc-crypto-2020": "vid-buffett-cnbc-2020",
    "vid-cnbc-net-buyer-2020": "vid-buffett-cnbc-2020",
    "vid-cnbc-reach-yield-2020": "vid-buffett-cnbc-2020",
    "vid-cnbc-squawk-highlights-2020": "vid-buffett-cnbc-2020",
    "vid-yahoo-serwer-mar-2020": "vid-yahoo-serwer-apr-2020",
    "vid-cnbc-capitalism-2019": "vid-cnbc-buffett-munger-gates-2019",
    "vid-cnbc-coke-khc-2018": "vid-cnbc-post-agm-2018",
    "vid-cnbc-consumer-behavior-2018": "vid-cnbc-early-days-feb-2018",
    "vid-cnbc-apple-evolution-2018": "vid-cnbc-post-agm-2018",
    "vid-cnbc-lehman-call-2018": "vid-cnbc-2008-crisis-2018",
    "vid-cnbc-bought-apple-2017": "vid-cnbc-apple-airlines-feb-2017",
    "vid-cnbc-dont-mix-politics-2017": "vid-cnbc-apple-airlines-feb-2017",
    "vid-cnbc-2008-crisis-2016": "vid-cnbc-buffett-munger-may-2016",
    "vid-cnbc-earning-power-2016": "vid-cnbc-never-greater-feb-2016",
    "vid-cnbc-five-tips-2016": "vid-cnbc-never-greater-feb-2016",
    "vid-buffett-charlie-rose-taxes": "vid-charlie-rose-hour-2011",
    "vid-charlie-rose-2007-petrochina": "vid-charlie-rose-oct-2007",

    // Group 3: Duplicate Uploads & HBO Promo/Short Excerpts (9)
    "vid-munger-caltech-frenzy-2020": "vid-caltech-munger-2020",
    "vid-cnbc-gatehouse-stage-2019": "vid-cnbc-gatehouse-2019",
    "vid-buffett-gates-columbia-2009-full": "vid-columbia-2017-gates",
    "vid-buffett-gates-back-to-school": "vid-unl-gates-2005",
    "vid-hbo-trailer-2017": "vid-hbo-strategy-2021",
    "vid-hbo-legacy-2021": "vid-hbo-strategy-2021",
    "vid-hbo-partners-2021": "vid-hbo-strategy-2021",
    "vid-hbo-rule1-2021": "vid-hbo-strategy-2021",
    "vid-hbo-salomon-2021": "vid-salomon-testimony-1991"
  };

  function resolveCanonicalItemId(id) {
    if (typeof id !== "string" || !id) return id;
    let curr = id;
    const seen = new Set();
    while (LEGACY_CLIP_TO_FULL_VIDEO[curr] && !seen.has(curr)) {
      seen.add(curr);
      curr = LEGACY_CLIP_TO_FULL_VIDEO[curr];
    }
    return curr;
  }

  // Application State
  const state = {
    selectedYear: null, // null = All Years, or integer e.g. 1995
    searchQuery: "",
    typeFilter: "all",
    authorFilter: "all",
    topicFilter: "all",
    viewMode: "grid", // "grid" | "ledger"
    visibleLimit: 18,
    bookShelfFilter: "all",
    discipleGroup: "all",
    activeDiscipleId: DISCIPLES[0]?.id || null,
    discipleMediaFilter: "all",
    bookmarks: loadBookmarks(),
    drawerTab: "saved", // "saved" | "notebook"
    studyNotes: loadStudyNotes(),

    // Apprentice's Dojo, Forensics, Reading Log, Stress-Test & Exam
    dojoSubTab: "scorecard", // "scorecard" | "teardowns" | "punchcard" | "reviews" | "tracks"
    circleSubTab: "atlas", // "atlas" | "reading-log"
    tdMode: "blind", // "blind" | "forensics" | "scratchpad"
    tdTierFilter: "all",
    activeTdId: TEARDOWNS[0]?.id || null,
    tdResults: loadTeardownResults(),
    tdDraft: {},
    activeForensicId: FORENSICS[0]?.id || null,
    forensicResults: loadForensicResults(),
    forensicDraft: {},
    activeScratchPreset: SCRATCHPAD_PRESETS[0]?.id || "blank",
    tdScratch: buildScratchpadState(SCRATCHPAD_PRESETS[0] || null),
    punchCard: loadPunchCard(),
    pcMode: "card", // "card" | "oppcost" | "stress"
    pcComposerMode: null,
    pcSelectedMemoId: null,
    pcOpenAuditId: null,
    oppCost: {
      candName: "New Candidate Co.",
      candCagr: 15,
      candCert: 75,
      bestCagr: 12,
      bestCert: 90,
      tbillRate: 4.5,
      sp500Rate: 8.5,
      taxRate: 15
    },
    stressResults: loadStressResults(),
    activeStressId: STRESS_SCENARIOS[0]?.id || null,
    stressRoundIdx: 0,
    stressPicks: {},
    readingLog: loadReadingLog(),
    scuttlebuttData: loadScuttlebuttData(),
    examHistory: loadExamHistory(),
    examSession: null,
    examTimerId: null,
    circleMap: loadCircleMap(),
    srsData: loadSrsData(),
    srsMode: "queue", // "queue" | "exam"
    srsFilter: "due",
    srsFlipped: false,
    srsActiveCardId: null,
    backupMeta: loadBackupMeta(),
    dailySrsFlipped: false,
    activeStudyTrackId: STUDY_PATHS[0]?.id || null,
    completedStudySteps: loadStudyProgress(),
    activeDossierId: DOSSIERS[0]?.id || null,
    activeRegimeId: REGIMES[2]?.id || REGIMES[0]?.id || null,
    caseArchetypeFilter: "all",
    casesSubTab: "cases", // "cases" | "simulator"
    activeSimId: SIMULATOR[0]?.id || null,
    simAnswers: loadSimAnswers(),
    biasCategoryFilter: "all",
    biasSearchQuery: "",

    // Single-Section 6-Tab Navigation (Buffett TV, Mental Models, Dojo, Workshop, Cases, Library)
    activeSection: "buffett-tv",
    librarySubTab: "catalog", // "catalog" | "dossiers" | "books" | "disciples"
    dossiersSubTab: "dossiers", // "dossiers" | "regimes" | "evolution"

    // Analytical Workshop (3 Clean Suites · 11 Tools) & Mental Models
    workshopGroup: "valuation", // "valuation" | "research" | "data"
    activeWorkshopTool: "owner-earnings",
    checklistAnswers: loadChecklistAnswers(), // { [chkId]: "pass" | "unsure" | "fail" }
    trackDataset: "berkshire", // "berkshire" | "partnership"
    trackEra: "all", // "all" | "1965-1979" | "1980-1994" | "1995-2009" | "2010-2025"
    trackScale: "log", // "log" | "linear"
    trackStake: 10000, // 1000 | 10000
    memos: loadMemos(),
    activeMemoId: null,
    dailyBriefing: loadDailyBriefing(),
    dailyOpen: false,
    dailyOffset: 0,
    dailyQuizChoice: null,
    empireSector: "all",
    empireScale: "linear", // "linear" | "log"
    empireMetric: "earnings", // "earnings" | "revenue"
    empireSearchQuery: "",
    empirePortfolioYear: 2025,
    activeEvolutionId: EVOLUTION_TOPICS[0]?.id || null,
    fcDeck: "all", // "all" | "model" | "bias" | "glossary" | "case" | "maxim"
    fcMode: "cards", // "cards" | "quiz"
    fcUnmasteredOnly: false,
    fcOrder: [],
    fcIdx: 0,
    fcFlipped: false,
    fcQuizAnswered: null,
    fcQuizChoices: [],
    fcQuizScore: { correct: 0, total: 0, streak: 0 },
    masteredCards: loadMasteryProgress(),
    compareMode: "cases", // "cases" | "disciples" | "regimes"
    compareIdA: CASE_STUDIES[2]?.id || CASE_STUDIES[0]?.id || "",
    compareIdB: CASE_STUDIES[1]?.id || CASE_STUDIES[1]?.id || "",
    concordanceMode: "models",
    mmDiscipline: "all",
    mmSearchQuery: "",
    mmDensity: "index", // "index" | "expanded" | "compact"
    studiedModels: loadStudiedModels(),
    caseViewMode: "ledger", // "ledger" | "grid"
    caseSortBy: "year-desc", // "year-desc" | "year-asc" | "company" | "archetype"
    caseSearchQuery: "",
    casesShowAll: false,
    booksShowAll: false,
    maximsShowAll: false,
    glossaryShowAll: false,
    biasesShowAll: false,
    agmShowAll: false,
    agmSelectedYear: 2026,
    dossierOpen: false,
    dossierType: null, // "model" | "case"
    dossierList: [],
    dossierIdx: 0,
    activityLog: loadActivityLog(),
    spotlightMaximIdx: 0,
    maximAuthorFilter: "all",
    maximSearchQuery: "",
    glossaryCatFilter: "all",
    glossarySearchQuery: "",
    latticeTheme: "all",
    latticeSelectedId: "pillar:moats",

    // Global Command Palette
    cmdOpen: false,
    cmdQuery: "",
    cmdScope: "all",
    cmdActiveIdx: 0,
    cmdMatches: [],
    cmdRecentIds: loadCmdRecent(),

    // Buffett TV state
    tvSubTab: "studio", // "studio" | "agm" | "boxsets" | "superinvestors"
    tvChannel: "all", // "all" | "agm" | "charlie" | "interviews" | "lectures" | "documentaries" | "superinvestors"
    tvSuperinvestorFilter: "all",
    tvSuperinvestorQuery: "",
    tvMarathonId: null,
    tvQueue: [],
    tvQueueQuery: "",
    tvUnwatchedOnly: false,
    tvIndex: 0,
    tvSpeed: 1,
    tvRadioMode: false,
    tvShuffle: false,
    tvTheater: false,
    tvTunedIn: false,
    tvIsPlaying: false,
    tvSyncNote: "",
    tvCustomVideo: null, // when playing a disciple video or ad-hoc clip
    tvErrorStreak: 0,
    tvProgress: loadTvProgress(),
    tvNotes: loadTvNotes(),
    tvNoteDraftSec: 0,
    agmVaultDecade: "all",
    agmVaultSort: "desc",
    agmVaultQuery: "",

    // Financial Literacy 101 state
    literacySubTab: "simulator", // "simulator" | "income" | "balance" | "cashflow" | "mastery"
    litActiveEvents: new Set(["e1", "e2", "e3"]),
    litLastEventId: "e3",
    litCompanyId: "aapl",
    litPeriod: "annual", // "annual" | "quarterly"
    litEasyMode: true,
    litSelectedLine: {
      income: "grossProfit",
      balance: "cash",
      cashflow: "cfCfo"
    },
    litMasteredLines: loadLitMasteredLines(),
    litDrillAnswers: loadLitDrillAnswers(),
    litQuizAnswers: loadLitQuizAnswers(),
    litEdgarIndex: [],
    litEdgarIndexLoaded: false,
    litEdgarIndexLoading: false,
    litEdgarUpdatedAt: "",
    litEdgarCache: {},
    litEdgarLoading: false,
    litEdgarStatus: "",
    litProxyOpen: false,
    litProxyUrl: (() => { try { return localStorage.getItem(STORAGE_EDGAR_PROXY) || ""; } catch { return ""; } })(),
    litLiveTickersMap: null,

    // Sector Primer Encyclopedia & Economics Matrix state (v27/v28)
    primersCategory: "all",
    primersSearchQuery: "",
    primersDensity: "index", // "index" | "expanded" | "matrix"
    primersUnstudiedOnly: false,
    primersMatrixSort: { col: "roic", dir: "desc" },
    primersVerdictFilter: "all",
    masterPrimersOpen: true,
    studiedPrimers: loadStudiedPrimers()
  };

  // YouTube IFrame Player API references
  let ytPlayer = null;
  let ytApiLoaded = false;
  let ytApiReady = false;
  let pendingPlayVideoId = null;
  let pendingStartSeconds = 0;
  let ytProgressTimer = null;

  // DOM Elements
  const els = {
    html: document.documentElement,
    themeToggleBtn: document.getElementById("theme-toggle-btn"),
    quickSearchBtn: document.getElementById("quick-search-btn"),
    globalSearch: document.getElementById("global-search"),
    searchClearBtn: document.getElementById("search-clear-btn"),
    heroStats: document.getElementById("hero-stats"),

    // Year Scroller & Banner
    yearRailAll: document.getElementById("year-rail-all"),
    yearRailList: document.getElementById("year-rail-list"),
    yearRailTooltip: document.getElementById("year-rail-tooltip"),
    mobileYearTrack: document.getElementById("mobile-year-track"),
    yearBanner: document.getElementById("year-banner"),
    yearBannerNumeral: document.getElementById("year-banner-numeral"),
    yearBannerMilestone: document.getElementById("year-banner-milestone"),
    yearBannerCounts: document.getElementById("year-banner-counts"),
    yearPrevBtn: document.getElementById("year-prev-btn"),
    yearNextBtn: document.getElementById("year-next-btn"),
    yearCopyBtn: document.getElementById("year-copy-btn"),
    yearResetBtn: document.getElementById("year-reset-btn"),

    // Buffett TV
    tvSection: document.getElementById("buffett-tv"),
    tvDeck: document.getElementById("tv-deck"),
    tvChannels: document.getElementById("tv-channels"),
    tvFacade: document.getElementById("tv-facade"),
    tvFacadeChannel: document.getElementById("tv-facade-channel"),
    tvFacadeTitle: document.getElementById("tv-facade-title"),
    tvTuneInBtn: document.getElementById("tv-tune-in-btn"),
    tvRadioOverlay: document.getElementById("tv-radio-overlay"),
    tvRadioTitle: document.getElementById("tv-radio-title"),
    tvRadioSub: document.getElementById("tv-radio-sub"),
    tvRadioToggleBtn: document.getElementById("tv-radio-toggle-btn"),
    tvRadioExitBtn: document.getElementById("tv-radio-exit-btn"),
    tvNowYear: document.getElementById("tv-now-year"),
    tvNowAuthor: document.getElementById("tv-now-author"),
    tvSyncNote: document.getElementById("tv-sync-note"),
    tvResumeBadge: document.getElementById("tv-resume-badge"),
    tvNowTitle: document.getElementById("tv-now-title"),
    tvNowSource: document.getElementById("tv-now-source"),
    tvPrevBtn: document.getElementById("tv-prev-btn"),
    tvNextBtn: document.getElementById("tv-next-btn"),
    tvSpeedBtn: document.getElementById("tv-speed-btn"),
    tvShuffleBtn: document.getElementById("tv-shuffle-btn"),
    tvRadioBtn: document.getElementById("tv-radio-btn"),
    tvTheaterBtn: document.getElementById("tv-theater-btn"),
    tvNoteBtn: document.getElementById("tv-note-btn"),
    tvWatchedBtn: document.getElementById("tv-watched-btn"),
    tvNoteComposer: document.getElementById("tv-note-composer"),
    tvNoteTimeBadge: document.getElementById("tv-note-time-badge"),
    tvNoteInput: document.getElementById("tv-note-input"),
    tvNoteCancelBtn: document.getElementById("tv-note-cancel-btn"),
    tvUnwatchedToggle: document.getElementById("tv-unwatched-toggle"),
    tvContinueBanner: document.getElementById("tv-continue-banner"),
    tvContinueTitle: document.getElementById("tv-continue-title"),
    tvContinueTime: document.getElementById("tv-continue-time"),
    tvQueueCount: document.getElementById("tv-queue-count"),
    tvQueueSearch: document.getElementById("tv-queue-search"),
    tvQueueClear: document.getElementById("tv-queue-clear"),
    tvQueueList: document.getElementById("tv-queue-list"),
    tvMarathonsStrip: document.getElementById("tv-marathons-strip"),
    tvMarathonStatus: document.getElementById("tv-marathon-status"),
    tvMarathonExitBtn: document.getElementById("tv-marathon-exit-btn"),
    tvAgmJumpBtn: document.getElementById("tv-agm-jump-btn"),
    tvAgmVault: document.getElementById("tv-agm-vault"),
    tvAgmProgressPill: document.getElementById("tv-agm-progress-pill"),
    tvAgmTotalVideos: document.getElementById("tv-agm-total-videos"),
    tvAgmPlayAllBtn: document.getElementById("tv-agm-play-all-btn"),
    tvAgmSortBtn: document.getElementById("tv-agm-sort-btn"),
    tvAgmDecades: document.getElementById("tv-agm-decades"),
    tvAgmSearch: document.getElementById("tv-agm-search"),
    tvAgmVaultGrid: document.getElementById("tv-agm-vault-grid"),
    tvCompanionsGrid: document.getElementById("tv-companions-grid"),
    tvVideoNotesCount: document.getElementById("tv-video-notes-count"),
    tvVideoNotesList: document.getElementById("tv-video-notes-list"),
    tvExploreArchiveChip: document.getElementById("tv-explore-archive-chip"),
    deskVideoNotesWrap: document.getElementById("desk-video-notes-wrap"),
    deskVideoNotesCount: document.getElementById("desk-video-notes-count"),
    deskVideoNotesList: document.getElementById("desk-video-notes-list"),

    // Mini Player
    tvMiniBar: document.getElementById("tv-mini-bar"),
    tvMiniTitle: document.getElementById("tv-mini-title"),
    miniToggleBtn: document.getElementById("mini-toggle-btn"),
    miniNextBtn: document.getElementById("mini-next-btn"),
    miniReturnBtn: document.getElementById("mini-return-btn"),
    miniCloseBtn: document.getElementById("mini-close-btn"),

    // Catalog
    typeTabs: document.getElementById("type-tabs"),
    speakerToggle: document.getElementById("speaker-toggle"),
    topicChips: document.getElementById("topic-chips"),
    viewGridBtn: document.getElementById("view-grid-btn"),
    viewLedgerBtn: document.getElementById("view-ledger-btn"),
    catalogResultsMeta: document.getElementById("catalog-results-meta"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    catalogGrid: document.getElementById("catalog-grid"),
    catalogLedgerWrap: document.getElementById("catalog-ledger-wrap"),
    catalogLedgerBody: document.getElementById("catalog-ledger-body"),
    catalogPagination: document.getElementById("catalog-pagination"),
    loadMoreBtn: document.getElementById("load-more-btn"),

    // Apprentice's Dojo, Forensics, Reading Log, Stress-Test, Exam & Library
    librarySubTabs: document.getElementById("library-sub-tabs"),
    dojoSubTabs: document.getElementById("dojo-sub-tabs"),
    dojoDueBadge: document.getElementById("dojo-due-badge"),
    dojoScorecardStage: document.getElementById("dojo-scorecard-stage"),
    dojoCircleHeading: document.getElementById("dojo-circle-heading"),
    circleLogToggle: document.getElementById("circle-log-toggle"),
    dojoCircleStage: document.getElementById("dojo-circle-stage"),
    dojoReadingLogStage: document.getElementById("dojo-reading-log-stage"),
    dojoLaunchDailyBtn: document.getElementById("dojo-launch-daily-btn"),
    dojoExportPartnerTopBtn: document.getElementById("dojo-export-partner-top-btn"),
    tdProgressPill: document.getElementById("td-progress-pill"),
    tdModeToggle: document.getElementById("td-mode-toggle"),
    tdTierTabs: document.getElementById("td-tier-tabs"),
    tdBlindPanel: document.getElementById("td-blind-panel"),
    tdForensicsPanel: document.getElementById("td-forensics-panel"),
    tdScratchpadPanel: document.getElementById("td-scratchpad-panel"),
    tdRail: document.getElementById("td-rail"),
    tdStage: document.getElementById("td-stage"),
    frRail: document.getElementById("fr-rail"),
    frStage: document.getElementById("fr-stage"),
    pcRemainingPill: document.getElementById("pc-remaining-pill"),
    pcModeToggle: document.getElementById("pc-mode-toggle"),
    pcExportLetterBtn: document.getElementById("pc-export-letter-btn"),
    pcPrintLetterBtn: document.getElementById("pc-print-letter-btn"),
    pcStage: document.getElementById("pc-stage"),
    pcOppcostStage: document.getElementById("pc-oppcost-stage"),
    pcStressStage: document.getElementById("pc-stress-stage"),
    srsDuePill: document.getElementById("srs-due-pill"),
    srsModeToggle: document.getElementById("srs-mode-toggle"),
    srsOpenQuizBtn: document.getElementById("srs-open-quiz-btn"),
    srsStage: document.getElementById("srs-stage"),
    srsExamStage: document.getElementById("srs-exam-stage"),
    memoSendPunchcardBtn: document.getElementById("memo-send-punchcard-btn"),
    memoPacketBtn: document.getElementById("memo-packet-btn"),
    tvDojoRankBtn: document.getElementById("tv-dojo-rank-btn"),
    tvDojoRankLabel: document.getElementById("tv-dojo-rank-label"),
    studyOverallPill: document.getElementById("study-overall-pill"),
    printSyllabusBtn: document.getElementById("print-syllabus-btn"),
    studyTrackTabs: document.getElementById("study-track-tabs"),
    studyStage: document.getElementById("study-stage"),
    dossiersYearNote: document.getElementById("dossiers-year-note"),
    dossiersSelector: document.getElementById("dossiers-selector"),
    dossierStage: document.getElementById("dossier-stage"),
    regimesYearNote: document.getElementById("regimes-year-note"),
    regimesStrip: document.getElementById("regimes-strip"),
    regimeStage: document.getElementById("regime-stage"),
    caseFilterTabs: document.getElementById("case-filter-tabs"),
    casesGrid: document.getElementById("cases-grid"),
    biasCategoryTabs: document.getElementById("bias-category-tabs"),
    biasSearch: document.getElementById("bias-search"),
    biasGrid: document.getElementById("bias-grid"),

    // Analytical Workshop (3 Clean Suites · 11 Tools)
    workshopGroupTabs: document.getElementById("workshop-group-tabs"),
    workshopTabs: document.getElementById("workshop-tabs"),
    toolOwnerEarnings: document.getElementById("tool-owner-earnings"),
    toolCompounding: document.getElementById("tool-compounding"),
    toolChecklist: document.getElementById("tool-checklist"),
    toolTrackRecord: document.getElementById("tool-track-record"),
    toolEmpire: document.getElementById("tool-empire"),
    toolFlashcards: document.getElementById("tool-flashcards"),
    toolCompare: document.getElementById("tool-compare"),
    toolBuybacks: document.getElementById("tool-buybacks"),
    toolMemo: document.getElementById("tool-memo"),
    toolKelly: document.getElementById("tool-kelly"),
    toolScuttlebutt: document.getElementById("tool-scuttlebutt"),
    klProb: document.getElementById("kl-prob"),
    klUp: document.getElementById("kl-up"),
    klDown: document.getElementById("kl-down"),
    klFrac: document.getElementById("kl-frac"),
    klCap: document.getElementById("kl-cap"),
    klProbVal: document.getElementById("kl-prob-val"),
    klUpVal: document.getElementById("kl-up-val"),
    klDownVal: document.getElementById("kl-down-val"),
    klFracVal: document.getElementById("kl-frac-val"),
    klCapVal: document.getElementById("kl-cap-val"),
    klResults: document.getElementById("kl-results"),
    scuttlebuttStage: document.getElementById("scuttlebutt-stage"),
    trDatasetToggle: document.getElementById("tr-dataset-toggle"),
    trEraPills: document.getElementById("tr-era-pills"),
    trScaleToggle: document.getElementById("tr-scale-toggle"),
    trStakeToggle: document.getElementById("tr-stake-toggle"),
    trackRecordStage: document.getElementById("track-record-stage"),
    memoSelect: document.getElementById("memo-select"),
    memoNewBtn: document.getElementById("memo-new-btn"),
    memoLoadSeesBtn: document.getElementById("memo-load-sees-btn"),
    memoLoadAppleBtn: document.getElementById("memo-load-apple-btn"),
    memoDeleteBtn: document.getElementById("memo-delete-btn"),
    memoVerdictBadge: document.getElementById("memo-verdict-badge"),
    memoExportBtn: document.getElementById("memo-export-btn"),
    memoPrintBtn: document.getElementById("memo-print-btn"),
    memoAutosaveStatus: document.getElementById("memo-autosave-status"),
    memoPullLabsBtn: document.getElementById("memo-pull-labs-btn"),
    memoCompany: document.getElementById("memo-company"),
    memoTicker: document.getElementById("memo-ticker"),
    memoCircle: document.getElementById("memo-circle"),
    memoModel: document.getElementById("memo-model"),
    memoMoatRating: document.getElementById("memo-moat-rating"),
    memoMoatSource: document.getElementById("memo-moat-source"),
    memoMoatNotes: document.getElementById("memo-moat-notes"),
    memoPrice: document.getElementById("memo-price"),
    memoIv: document.getElementById("memo-iv"),
    memoMos: document.getElementById("memo-mos"),
    memoValNotes: document.getElementById("memo-val-notes"),
    memoMgmtRating: document.getElementById("memo-mgmt-rating"),
    memoAction: document.getElementById("memo-action"),
    memoMgmtNotes: document.getElementById("memo-mgmt-notes"),
    memoBiasCounter: document.getElementById("memo-bias-counter"),
    memoBiasPicker: document.getElementById("memo-bias-picker"),
    memoPremortem: document.getElementById("memo-premortem"),
    empireSectorPills: document.getElementById("empire-sector-pills"),
    empireScaleToggle: document.getElementById("empire-scale-toggle"),
    empireMetricToggle: document.getElementById("empire-metric-toggle"),
    empireOverviewStage: document.getElementById("empire-overview-stage"),
    empireSubsCount: document.getElementById("empire-subs-count"),
    empireSearch: document.getElementById("empire-search"),
    empireSubsGrid: document.getElementById("empire-subs-grid"),
    fcDeckPills: document.getElementById("fc-deck-pills"),
    fcModeToggle: document.getElementById("fc-mode-toggle"),
    fcUnmasteredBtn: document.getElementById("fc-unmastered-btn"),
    fcShuffleBtn: document.getElementById("fc-shuffle-btn"),
    flashcardsStage: document.getElementById("flashcards-stage"),
    cmpLensMode: document.getElementById("cmp-lens-mode"),
    cmpLensPresets: document.getElementById("cmp-lens-presets"),
    cmpSelectA: document.getElementById("cmp-select-a"),
    cmpSelectB: document.getElementById("cmp-select-b"),
    cmpSwapBtn: document.getElementById("cmp-swap-btn"),
    compareStage: document.getElementById("compare-stage"),
    bbIv: document.getElementById("bb-iv"),
    bbPrice: document.getElementById("bb-price"),
    bbShares: document.getElementById("bb-shares"),
    bbCash: document.getElementById("bb-cash"),
    bbEps: document.getElementById("bb-eps"),
    bbPayout: document.getElementById("bb-payout"),
    bbRoic: document.getElementById("bb-roic"),
    bbTax: document.getElementById("bb-tax"),
    bbResults: document.getElementById("bb-results"),
    oeNetIncome: document.getElementById("oe-net-income"),
    oeDa: document.getElementById("oe-da"),
    oeCapex: document.getElementById("oe-capex"),
    oeWc: document.getElementById("oe-wc"),
    oeGrowth: document.getElementById("oe-growth"),
    oeDiscount: document.getElementById("oe-discount"),
    oeTerminal: document.getElementById("oe-terminal"),
    oeMos: document.getElementById("oe-mos"),
    oeResults: document.getElementById("oe-results"),
    cmpInit: document.getElementById("cmp-init"),
    cmpContrib: document.getElementById("cmp-contrib"),
    cmpReturn: document.getElementById("cmp-return"),
    cmpFee: document.getElementById("cmp-fee"),
    cmpYears: document.getElementById("cmp-years"),
    cmpInitVal: document.getElementById("cmp-init-val"),
    cmpContribVal: document.getElementById("cmp-contrib-val"),
    cmpReturnVal: document.getElementById("cmp-return-val"),
    cmpFeeVal: document.getElementById("cmp-fee-val"),
    cmpYearsVal: document.getElementById("cmp-years-val"),
    cmpResults: document.getElementById("cmp-results"),
    checklistVerdict: document.getElementById("checklist-verdict"),
    checklistGrid: document.getElementById("checklist-grid"),

    // Wisdom Concordance, Berkshire Glossary & Munger's 25 Biases
    mainNav: document.getElementById("main-nav"),
    brandHome: document.getElementById("brand-home"),
    dossiersSubTabs: document.getElementById("dossiers-sub-tabs"),
    casesSubTabs: document.getElementById("cases-sub-tabs"),
    simProgressPill: document.getElementById("sim-progress-pill"),
    simResetBtn: document.getElementById("sim-reset-btn"),
    simScorecard: document.getElementById("sim-scorecard"),
    simRail: document.getElementById("sim-rail"),
    simStage: document.getElementById("sim-stage"),
    concordanceModeTabs: document.getElementById("concordance-mode-tabs"),
    wisdomKicker: document.getElementById("wisdom-kicker"),
    wisdomHeading: document.getElementById("wisdom-heading"),
    mmCountPill: document.getElementById("mm-count-pill"),
    mmDensityToggle: document.getElementById("mm-density-toggle"),
    concordanceModelsPanel: document.getElementById("concordance-models-panel"),
    mmDisciplineTabs: document.getElementById("mm-discipline-tabs"),
    mmSearch: document.getElementById("mm-search"),
    mmGrid: document.getElementById("mm-grid"),
    concordanceMaximsPanel: document.getElementById("concordance-maxims-panel"),
    concordanceGlossaryPanel: document.getElementById("concordance-glossary-panel"),
    concordanceBiasesPanel: document.getElementById("concordance-biases-panel"),
    concordanceLatticePanel: document.getElementById("concordance-lattice-panel"),
    latticeThemeTabs: document.getElementById("lattice-theme-tabs"),
    latticeSvgWrap: document.getElementById("lattice-svg-wrap"),
    latticeMobileNodes: document.getElementById("lattice-mobile-nodes"),
    latticeInspector: document.getElementById("lattice-inspector"),
    almanacSpotlight: document.getElementById("almanac-spotlight"),
    maximAuthorToggle: document.getElementById("maxim-author-toggle"),
    maximSearch: document.getElementById("maxim-search"),
    maximsGrid: document.getElementById("maxims-grid"),
    glossaryCatTabs: document.getElementById("glossary-cat-tabs"),
    glossarySearch: document.getElementById("glossary-search"),
    glossaryGrid: document.getElementById("glossary-grid"),

    // Books & Disciples
    bookShelfTabs: document.getElementById("book-shelf-tabs"),
    booksGrid: document.getElementById("books-grid"),
    discipleGroupTabs: document.getElementById("disciple-group-tabs"),
    disciplesDirectory: document.getElementById("disciples-directory"),
    discipleDossier: document.getElementById("disciple-dossier"),
    disciplesYearNote: document.getElementById("disciples-year-note"),

    // Personal Research Desk Drawer
    readingListBtn: document.getElementById("reading-list-btn"),
    bookmarkCount: document.getElementById("bookmark-count"),
    drawerBackdrop: document.getElementById("drawer-backdrop"),
    readingDrawer: document.getElementById("reading-drawer"),
    closeDrawerBtn: document.getElementById("close-drawer-btn"),
    drawerTabs: document.getElementById("drawer-tabs"),
    drawerSavedCount: document.getElementById("drawer-saved-count"),
    drawerBody: document.getElementById("drawer-body"),
    drawerNotebook: document.getElementById("drawer-notebook"),
    deskSummary: document.getElementById("desk-summary"),
    studyNotesInput: document.getElementById("study-notes-input"),
    studyNotesStatus: document.getElementById("study-notes-status"),
    deskBackupReminder: document.getElementById("desk-backup-reminder"),
    exportPartnerLetterBtn: document.getElementById("export-partner-letter-btn"),
    exportMdBtn: document.getElementById("export-md-btn"),
    deskPrintBtn: document.getElementById("desk-print-btn"),
    exportJsonBtn: document.getElementById("export-json-btn"),
    importJsonBtn: document.getElementById("import-json-btn"),
    importJsonInput: document.getElementById("import-json-input"),
    deskStatusMsg: document.getElementById("desk-status-msg"),
    clearBookmarksBtn: document.getElementById("clear-bookmarks-btn"),

    // Global Command Palette
    cmdBackdrop: document.getElementById("cmd-backdrop"),
    cmdModal: document.getElementById("cmd-modal"),
    cmdInput: document.getElementById("cmd-input"),
    cmdCloseBtn: document.getElementById("cmd-close-btn"),
    cmdScopes: document.getElementById("cmd-scopes"),
    cmdResults: document.getElementById("cmd-results"),
    cmdCount: document.getElementById("cmd-count"),

    // "Today from Omaha" Daily Briefing Modal
    dailyBriefingBtn: document.getElementById("daily-briefing-btn"),
    dailyTriggerStreak: document.getElementById("daily-trigger-streak"),
    dailyBackdrop: document.getElementById("daily-backdrop"),
    dailyModal: document.getElementById("daily-modal"),
    dailyDateLabel: document.getElementById("daily-date-label"),
    dailyStreakBadge: document.getElementById("daily-streak-badge"),
    dailyPreviewBtn: document.getElementById("daily-preview-btn"),
    dailyCloseBtn: document.getElementById("daily-close-btn"),
    dailyBody: document.getElementById("daily-body"),

    // v24 UX Neatness System (Ideas A–G)
    readingProgressFill: document.getElementById("reading-progress-fill"),
    tvSubviewBar: document.getElementById("tv-subview-bar"),
    tvSubTabs: document.getElementById("tv-sub-tabs"),
    tvSectionKicker: document.getElementById("tv-section-kicker"),
    tvSectionTitle: document.getElementById("tv-section-title"),
    tvMarathonsBar: document.getElementById("tv-marathons-bar"),
    tvStudyDock: document.getElementById("tv-study-dock"),
    tvAgmYearStrip: document.getElementById("tv-agm-year-strip"),
    tvAgmSpotlight: document.getElementById("tv-agm-spotlight"),
    tvAgmMoreWrap: document.getElementById("tv-agm-more-wrap"),
    tvSiVault: document.getElementById("tv-superinvestors-vault"),
    tvSiProgressPill: document.getElementById("tv-si-progress-pill"),
    tvSiPlayAllBtn: document.getElementById("tv-si-play-all-btn"),
    tvSiInvestorPills: document.getElementById("tv-si-investor-pills"),
    tvSiSpotlight: document.getElementById("tv-si-spotlight"),
    tvSiSearch: document.getElementById("tv-si-search"),
    tvSiCountBadge: document.getElementById("tv-si-count-badge"),
    tvSiGrid: document.getElementById("tv-si-grid"),
    dojoTodayStrip: document.getElementById("dojo-today-strip"),
    casesCountPill: document.getElementById("cases-count-pill"),
    caseViewToggle: document.getElementById("case-view-toggle"),
    caseSearch: document.getElementById("case-search"),
    caseSort: document.getElementById("case-sort"),
    casesLedgerWrap: document.getElementById("cases-ledger-wrap"),
    casesMoreWrap: document.getElementById("cases-more-wrap"),
    mmStudiedPill: document.getElementById("mm-studied-pill"),
    maximsMoreWrap: document.getElementById("maxims-more-wrap"),
    glossaryMoreWrap: document.getElementById("glossary-more-wrap"),
    biasesMoreWrap: document.getElementById("biases-more-wrap"),
    booksMoreWrap: document.getElementById("books-more-wrap"),
    dossierBackdrop: document.getElementById("dossier-backdrop"),
    dossierDrawer: document.getElementById("dossier-drawer"),
    dossierEyebrow: document.getElementById("dossier-eyebrow"),
    dossierCounter: document.getElementById("dossier-counter"),
    dossierCloseBtn: document.getElementById("dossier-close-btn"),
    dossierBody: document.getElementById("dossier-body"),
    dossierPrevBtn: document.getElementById("dossier-prev-btn"),
    dossierNextBtn: document.getElementById("dossier-next-btn"),
    literacySubTabs: document.getElementById("literacy-sub-tabs"),
    litCamerasGrid: document.getElementById("lit-cameras-grid"),
    litPanelSimulator: document.getElementById("lit-panel-simulator"),
    litPanelIncome: document.getElementById("lit-panel-income"),
    litPanelBalance: document.getElementById("lit-panel-balance"),
    litPanelCashflow: document.getElementById("lit-panel-cashflow"),
    litPanelMastery: document.getElementById("lit-panel-mastery"),
    litJump10kBtn: document.getElementById("lit-jump-10k-btn"),
    litJumpPrimersBtn: document.getElementById("lit-jump-primers-btn"),
    primersCatTabs: document.getElementById("primers-cat-tabs"),
    primersStudiedPill: document.getElementById("primers-studied-pill"),
    primersCountPill: document.getElementById("primers-count-pill"),
    primersDensityToggle: document.getElementById("primers-density-toggle"),
    masterPrimersWrap: document.getElementById("master-primers-wrap"),
    masterPrimersToggle: document.getElementById("master-primers-toggle"),
    masterPrimersGrid: document.getElementById("master-primers-grid"),
    primersSearch: document.getElementById("primers-search"),
    primersUnstudiedBtn: document.getElementById("primers-unstudied-btn"),
    primersJumpCircleBtn: document.getElementById("primers-jump-circle-btn"),
    primersGrid: document.getElementById("primers-grid")
  };

  /* ========================================================================
     Helpers
     ======================================================================== */
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadBookmarks() {
    try {
      const raw = localStorage.getItem(STORAGE_BOOKMARKS);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return new Set();
      let changed = false;
      const mapped = parsed.map((id) => {
        if (typeof id !== "string") return id;
        const canon = resolveCanonicalItemId(id);
        if (canon !== id) changed = true;
        return canon;
      });
      const set = new Set(mapped);
      if (changed) {
        try {
          localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(Array.from(set)));
        } catch {
          // Ignore storage quota errors
        }
      }
      return set;
    } catch {
      return new Set();
    }
  }

  function saveBookmarks() {
    try {
      localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(Array.from(state.bookmarks)));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadStudyProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_STUDY);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveStudyProgress() {
    try {
      localStorage.setItem(STORAGE_STUDY, JSON.stringify(Array.from(state.completedStudySteps)));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadStudyNotes() {
    try {
      return localStorage.getItem(STORAGE_NOTES) || "";
    } catch {
      return "";
    }
  }

  function saveStudyNotes() {
    try {
      localStorage.setItem(STORAGE_NOTES, state.studyNotes || "");
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadChecklistAnswers() {
    try {
      const raw = localStorage.getItem(STORAGE_CHECKLIST);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveChecklistAnswers() {
    try {
      localStorage.setItem(STORAGE_CHECKLIST, JSON.stringify(state.checklistAnswers || {}));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadMasteryProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_MASTERY);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveMasteryProgress() {
    try {
      localStorage.setItem(STORAGE_MASTERY, JSON.stringify(Array.from(state.masteredCards)));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadTvProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_TV_PROGRESS);
      const parsed = raw ? JSON.parse(raw) : {};
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
      const migrated = {};
      let changed = false;
      Object.entries(parsed).forEach(([k, v]) => {
        if (!v || typeof v !== "object") return;
        const canonId = resolveCanonicalItemId(k);
        if (canonId !== k) changed = true;
        const prev = migrated[canonId];
        if (prev) {
          changed = true;
          migrated[canonId] = {
            ...prev,
            ...v,
            time: Math.max(Number(prev.time) || 0, Number(v.time) || 0),
            duration: Math.max(Number(prev.duration) || 0, Number(v.duration) || 0),
            watched: Boolean(prev.watched || v.watched),
            updatedAt: Math.max(Number(prev.updatedAt) || 0, Number(v.updatedAt) || 0)
          };
        } else {
          migrated[canonId] = v;
        }
      });
      if (changed) {
        try {
          localStorage.setItem(STORAGE_TV_PROGRESS, JSON.stringify(migrated));
        } catch {
          // Ignore storage quota errors
        }
      }
      return migrated;
    } catch {
      return {};
    }
  }

  function saveTvProgress() {
    try {
      localStorage.setItem(STORAGE_TV_PROGRESS, JSON.stringify(state.tvProgress || {}));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadTvNotes() {
    try {
      const raw = localStorage.getItem(STORAGE_TV_NOTES);
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      let changed = false;
      const migrated = parsed.map((n) => {
        if (!n || typeof n !== "object" || typeof n.videoId !== "string") return n;
        const canonId = resolveCanonicalItemId(n.videoId);
        if (canonId !== n.videoId) {
          changed = true;
          return { ...n, videoId: canonId };
        }
        return n;
      });
      if (changed) {
        try {
          localStorage.setItem(STORAGE_TV_NOTES, JSON.stringify(migrated));
        } catch {
          // Ignore storage quota errors
        }
      }
      return migrated;
    } catch {
      return [];
    }
  }

  function saveTvNotes() {
    try {
      localStorage.setItem(STORAGE_TV_NOTES, JSON.stringify(state.tvNotes || []));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadSimAnswers() {
    try {
      const raw = localStorage.getItem(STORAGE_SIM);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveSimAnswers() {
    try {
      localStorage.setItem(STORAGE_SIM, JSON.stringify(state.simAnswers || {}));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadMemos() {
    try {
      const raw = localStorage.getItem(STORAGE_MEMOS);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveMemos() {
    try {
      localStorage.setItem(STORAGE_MEMOS, JSON.stringify(state.memos || []));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadDailyBriefing() {
    try {
      const raw = localStorage.getItem(STORAGE_DAILY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === "object") {
        return {
          completedDates: Array.isArray(parsed.completedDates) ? parsed.completedDates : [],
          lastCompleted: parsed.lastCompleted || null,
          bestStreak: Number(parsed.bestStreak) || 0
        };
      }
    } catch {}
    return { completedDates: [], lastCompleted: null, bestStreak: 0 };
  }

  function saveDailyBriefing() {
    try {
      localStorage.setItem(STORAGE_DAILY, JSON.stringify(state.dailyBriefing || { completedDates: [], lastCompleted: null, bestStreak: 0 }));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadTeardownResults() {
    try {
      const raw = localStorage.getItem(STORAGE_TEARDOWNS);
      const parsed = raw ? JSON.parse(raw) : null;
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveTeardownResults() {
    try {
      localStorage.setItem(STORAGE_TEARDOWNS, JSON.stringify(state.tdResults || {}));
    } catch {}
  }

  function loadPunchCard() {
    try {
      const raw = localStorage.getItem(STORAGE_PUNCHCARD);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === "object") {
        return {
          punches: Array.isArray(parsed.punches) ? parsed.punches : [],
          passes: Array.isArray(parsed.passes) ? parsed.passes : []
        };
      }
    } catch {}
    return { punches: [], passes: [] };
  }

  function savePunchCard() {
    try {
      localStorage.setItem(STORAGE_PUNCHCARD, JSON.stringify(state.punchCard || { punches: [], passes: [] }));
    } catch {}
  }

  function loadCircleMap() {
    try {
      const raw = localStorage.getItem(STORAGE_CIRCLE);
      const parsed = raw ? JSON.parse(raw) : null;
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveCircleMap() {
    try {
      localStorage.setItem(STORAGE_CIRCLE, JSON.stringify(state.circleMap || {}));
    } catch {}
  }

  function loadSrsData() {
    try {
      const raw = localStorage.getItem(STORAGE_SRS);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return parsed;
    } catch {}
    return {};
  }

  function saveSrsData() {
    try {
      localStorage.setItem(STORAGE_SRS, JSON.stringify(state.srsData || {}));
    } catch {}
  }

  function loadBackupMeta() {
    try {
      const raw = localStorage.getItem(STORAGE_BACKUP_META);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === "object") {
        return {
          lastExportAt: Number(parsed.lastExportAt) || 0,
          lastDecisionAt: Number(parsed.lastDecisionAt) || 0
        };
      }
    } catch {}
    return { lastExportAt: 0, lastDecisionAt: 0 };
  }

  function saveBackupMeta() {
    try {
      localStorage.setItem(STORAGE_BACKUP_META, JSON.stringify(state.backupMeta || { lastExportAt: 0, lastDecisionAt: 0 }));
    } catch {}
  }

  function loadForensicResults() {
    try {
      const raw = localStorage.getItem(STORAGE_FORENSICS);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch { return {}; }
  }
  function saveForensicResults() {
    try { localStorage.setItem(STORAGE_FORENSICS, JSON.stringify(state.forensicResults || {})); } catch {}
  }

  function loadReadingLog() {
    try {
      const raw = localStorage.getItem(STORAGE_READING_LOG);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  }
  function saveReadingLog() {
    try { localStorage.setItem(STORAGE_READING_LOG, JSON.stringify(state.readingLog || [])); } catch {}
  }

  function loadScuttlebuttData() {
    try {
      const raw = localStorage.getItem(STORAGE_SCUTTLEBUTT);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch { return {}; }
  }
  function saveScuttlebuttData() {
    try { localStorage.setItem(STORAGE_SCUTTLEBUTT, JSON.stringify(state.scuttlebuttData || {})); } catch {}
  }

  function loadExamHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_EXAM);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  }
  function saveExamHistory() {
    try { localStorage.setItem(STORAGE_EXAM, JSON.stringify(state.examHistory || [])); } catch {}
  }

  function loadStressResults() {
    try {
      const raw = localStorage.getItem(STORAGE_STRESS);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch { return {}; }
  }
  function saveStressResults() {
    try { localStorage.setItem(STORAGE_STRESS, JSON.stringify(state.stressResults || {})); } catch {}
  }

  function loadStudiedModels() {
    try {
      const raw = localStorage.getItem(STORAGE_STUDIED_MODELS);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch { return new Set(); }
  }
  function saveStudiedModels() {
    try { localStorage.setItem(STORAGE_STUDIED_MODELS, JSON.stringify(Array.from(state.studiedModels || []))); } catch {}
  }

  function loadStudiedPrimers() {
    try {
      const raw = localStorage.getItem(STORAGE_STUDIED_PRIMERS);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch { return new Set(); }
  }
  function saveStudiedPrimers() {
    try { localStorage.setItem(STORAGE_STUDIED_PRIMERS, JSON.stringify(Array.from(state.studiedPrimers || []))); } catch {}
  }

  function loadLitQuizAnswers() {
    try {
      const raw = localStorage.getItem(STORAGE_LIT_QUIZ);
      const parsed = raw ? JSON.parse(raw) : {};
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
      const cleaned = {};
      Object.entries(parsed).forEach(([k, v]) => {
        if (Number.isInteger(v) && v >= 0 && v <= 3) cleaned[k] = v;
      });
      return cleaned;
    } catch { return {}; }
  }
  function saveLitQuizAnswers() {
    try { localStorage.setItem(STORAGE_LIT_QUIZ, JSON.stringify(state.litQuizAnswers || {})); } catch {}
  }

  function loadLitMasteredLines() {
    try {
      const raw = localStorage.getItem(STORAGE_LIT_LINES);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? new Set(parsed.filter((x) => typeof x === "string")) : new Set();
    } catch { return new Set(); }
  }
  function saveLitMasteredLines() {
    try { localStorage.setItem(STORAGE_LIT_LINES, JSON.stringify(Array.from(state.litMasteredLines || []))); } catch {}
  }

  function loadLitDrillAnswers() {
    try {
      const raw = localStorage.getItem(STORAGE_LIT_DRILLS);
      const parsed = raw ? JSON.parse(raw) : {};
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
      const cleaned = {};
      Object.entries(parsed).forEach(([k, v]) => {
        if (Number.isInteger(v) && v >= 0 && v <= 3) cleaned[k] = v;
      });
      return cleaned;
    } catch { return {}; }
  }
  function saveLitDrillAnswers() {
    try { localStorage.setItem(STORAGE_LIT_DRILLS, JSON.stringify(state.litDrillAnswers || {})); } catch {}
  }

  function loadActivityLog() {
    try {
      const raw = localStorage.getItem(STORAGE_ACTIVITY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch { return {}; }
  }
  function saveActivityLog() {
    try { localStorage.setItem(STORAGE_ACTIVITY, JSON.stringify(state.activityLog || {})); } catch {}
  }

  function recordPracticeRep(count = 1) {
    const key = getDateKeyOffset(0);
    if (!state.activityLog || typeof state.activityLog !== "object") state.activityLog = {};
    state.activityLog[key] = (Number(state.activityLog[key]) || 0) + Math.max(1, Number(count) || 1);
    saveActivityLog();
    if (state.activeSection === "study" && state.dojoSubTab === "scorecard") {
      renderDojoTodayStrip();
    }
  }

  function loadCmdRecent() {
    try {
      const raw = localStorage.getItem(STORAGE_CMD_RECENT);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string").slice(0, 6) : [];
    } catch { return []; }
  }
  function saveCmdRecent() {
    try { localStorage.setItem(STORAGE_CMD_RECENT, JSON.stringify((state.cmdRecentIds || []).slice(0, 6))); } catch {}
  }
  function recordCmdRecent(entryId) {
    if (!entryId) return;
    const prev = Array.isArray(state.cmdRecentIds) ? state.cmdRecentIds : [];
    state.cmdRecentIds = [entryId, ...prev.filter((id) => id !== entryId)].slice(0, 6);
    saveCmdRecent();
  }

  function buildScratchpadState(preset) {
    if (preset && Array.isArray(preset.rows) && preset.rows.length > 0) {
      return {
        company: preset.company,
        ticker: preset.ticker || "",
        horizon: preset.horizon === 5 ? 5 : 10,
        startMarketCap: Number(preset.startMarketCap) || 1000,
        marketCap: Number(preset.marketCap) || 1000,
        cumDividends: Number(preset.cumDividends) || 0,
        rows: preset.rows.map((r) => ({ ...r }))
      };
    }
    return {
      company: "My 10-K Company",
      ticker: "",
      horizon: 5,
      startMarketCap: 550,
      marketCap: 1000,
      cumDividends: 45,
      rows: [
        { yr: "Yr 1", rev: 280, ni: 30, da: 11, capex: 12, wc: 3, equity: 140, shares: 55 },
        { yr: "Yr 2", rev: 310, ni: 34, da: 12, capex: 13, wc: 3, equity: 155, shares: 54 },
        { yr: "Yr 3", rev: 345, ni: 38, da: 13, capex: 14, wc: 4, equity: 172, shares: 53.5 },
        { yr: "Yr 4", rev: 380, ni: 43, da: 14, capex: 16, wc: 4, equity: 190, shares: 53 },
        { yr: "Yr 5", rev: 420, ni: 48, da: 16, capex: 18, wc: 5, equity: 210, shares: 52 },
        { yr: "Yr 6", rev: 465, ni: 55, da: 17, capex: 19, wc: 4, equity: 235, shares: 51 },
        { yr: "Yr 7", rev: 510, ni: 63, da: 18, capex: 20, wc: 6, equity: 262, shares: 50 },
        { yr: "Yr 8", rev: 560, ni: 72, da: 19, capex: 21, wc: 5, equity: 290, shares: 49 },
        { yr: "Yr 9", rev: 615, ni: 82, da: 20, capex: 22, wc: 4, equity: 320, shares: 48 },
        { yr: "Yr 10", rev: 680, ni: 94, da: 22, capex: 24, wc: 5, equity: 355, shares: 47 }
      ]
    };
  }

  function updateReadingProgressBar() {
    if (!els.readingProgressFill) return;
    const docEl = document.documentElement;
    const scrollable = Math.max(0, docEl.scrollHeight - window.innerHeight);
    const pct = scrollable > 24 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
    els.readingProgressFill.style.width = `${pct.toFixed(1)}%`;
  }

  function markDecisionLogged() {
    state.backupMeta.lastDecisionAt = Date.now();
    saveBackupMeta();
    updateBackupReminderUi();
    recordPracticeRep(1);
  }

  function updateBackupReminderUi() {
    if (!els.deskBackupReminder) return;
    const needsBackup =
      state.backupMeta.lastDecisionAt > 0 &&
      state.backupMeta.lastDecisionAt > state.backupMeta.lastExportAt;
    els.deskBackupReminder.hidden = !needsBackup;
  }

  function formatTimestamp(totalSeconds) {
    const s = Math.max(0, Math.floor(Number(totalSeconds) || 0));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${mins}:${pad(secs)}`;
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_THEME);
    } catch {}
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    els.html.setAttribute("data-theme", theme);
  }

  function toggleTheme() {
    const current = els.html.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    els.html.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_THEME, next);
    } catch {}
  }

  function countItemsForYear(year) {
    return CATALOG.filter((item) => item.year === year).length;
  }

  function bookmarkSvg(filled) {
    return filled
      ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`
      : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`;
  }

  /* ========================================================================
     Right-Side Year Scroller & Global Year Context
     ======================================================================== */
  function renderYearScrollers() {
    // Desktop Vertical Rail grouped by decade
    const frag = document.createDocumentFragment();
    let lastDecade = null;

    ALL_YEARS_DESC.forEach((year) => {
      const decade = Math.floor(year / 10) * 10;
      if (decade !== lastDecade) {
        const div = document.createElement("div");
        div.className = "year-decade-divider";
        div.textContent = `${decade}s`;
        frag.appendChild(div);
        lastDecade = decade;
      }

      const meta = yearMetaMap.get(year);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "year-tick" + (meta?.landmark ? " has-landmark" : "");
      btn.dataset.year = String(year);
      btn.textContent = String(year);
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", "false");

      btn.addEventListener("mouseenter", (e) => showYearTooltip(year, e.currentTarget));
      btn.addEventListener("focus", (e) => showYearTooltip(year, e.currentTarget));
      btn.addEventListener("mouseleave", hideYearTooltip);
      btn.addEventListener("blur", hideYearTooltip);
      btn.addEventListener("click", () => setSelectedYear(year));

      frag.appendChild(btn);
    });

    els.yearRailList.innerHTML = "";
    els.yearRailList.appendChild(frag);

    // Mobile Horizontal Bar
    const mFrag = document.createDocumentFragment();
    const allPill = document.createElement("button");
    allPill.type = "button";
    allPill.className = "mobile-year-pill active";
    allPill.dataset.year = "all";
    allPill.textContent = "All Years";
    allPill.addEventListener("click", () => setSelectedYear(null));
    mFrag.appendChild(allPill);

    ALL_YEARS_DESC.forEach((year) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "mobile-year-pill";
      pill.dataset.year = String(year);
      pill.textContent = String(year);
      pill.addEventListener("click", () => setSelectedYear(year));
      mFrag.appendChild(pill);
    });

    els.mobileYearTrack.innerHTML = "";
    els.mobileYearTrack.appendChild(mFrag);
  }

  function showYearTooltip(year, targetEl) {
    const meta = yearMetaMap.get(year);
    const count = countItemsForYear(year);
    const rect = targetEl.getBoundingClientRect();
    const tip = els.yearRailTooltip;

    tip.innerHTML = `<strong>${year} &middot; ${count} ${count === 1 ? "item" : "items"}</strong>${escapeHtml(
      meta?.milestone || "Berkshire Hathaway archival entries."
    )}`;
    tip.hidden = false;

    const top = Math.min(Math.max(rect.top - 10, 16), window.innerHeight - tip.offsetHeight - 16);
    tip.style.top = `${top}px`;
  }

  function hideYearTooltip() {
    els.yearRailTooltip.hidden = true;
  }

  function syncUrlYearHash(year) {
    try {
      const currentHash = window.location.hash || "";
      if (year !== null) {
        const nextHash = `#year=${year}`;
        if (currentHash !== nextHash) {
          window.history.replaceState(null, "", nextHash);
        }
      } else if (currentHash.startsWith("#year=")) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    } catch {
      // Ignore history API restrictions in sandboxed/file contexts
    }
  }

  function copyYearShareLink() {
    if (state.selectedYear === null || !els.yearCopyBtn) return;
    const shareUrl = `${window.location.origin}${window.location.pathname}#year=${state.selectedYear}`;
    const flashCopied = () => {
      els.yearCopyBtn.textContent = "Copied ✓";
      setTimeout(() => {
        if (els.yearCopyBtn) els.yearCopyBtn.textContent = "Copy Link";
      }, 1800);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(shareUrl).then(flashCopied).catch(() => {
        syncUrlYearHash(state.selectedYear);
        flashCopied();
      });
    } else {
      syncUrlYearHash(state.selectedYear);
      flashCopied();
    }
  }

  /* ========================================================================
     Single-Section Multi-View Navigation Controller (Idea 2: Buffett TV Landing)
     ======================================================================== */
  const VALID_SECTIONS = new Set([
    "buffett-tv",
    "wisdom",
    "literacy",
    "primers",
    "study",
    "workshop",
    "cases",
    "archive"
  ]);

  const SECTION_ALIASES = {
    top: "buffett-tv",
    "buffett-tv": "buffett-tv",
    // Library (Unified: Archive Catalog, Dossiers/Regimes/Evolution, Books, Disciples)
    library: "archive",
    archive: "archive",
    "archive-catalog": "archive",
    "official-vaults": "archive",
    dossiers: "archive",
    "topic-dossiers": "archive",
    regimes: "archive",
    "regime-explorer": "archive",
    evolution: "archive",
    "thinking-evolution": "archive",
    books: "archive",
    "books-shelf": "archive",
    disciples: "archive",
    "notable-disciples": "archive",
    // Financial Literacy 101
    literacy: "literacy",
    "financial-literacy": "literacy",
    accounting: "literacy",
    "income-statement": "literacy",
    "balance-sheet": "literacy",
    "cash-flow": "literacy",
    "three-statements": "literacy",
    // Sector Primer Encyclopedia (v27)
    primers: "primers",
    "sector-primers": "primers",
    "primer-encyclopedia": "primers",
    sectors: "primers",
    industries: "primers",
    "primers-matrix": "primers",
    "sector-matrix": "primers",
    // Apprentice's Dojo
    dojo: "study",
    scorecard: "study",
    circle: "study",
    "reading-log": "study",
    teardowns: "study",
    forensics: "study",
    punchcard: "study",
    oppcost: "study",
    stress: "study",
    reviews: "study",
    exam: "study",
    tracks: "study",
    study: "study",
    "study-paths": "study",
    // Workshop
    workshop: "workshop",
    kelly: "workshop",
    scuttlebutt: "workshop",
    // Cases
    cases: "cases",
    "case-studies": "cases",
    simulator: "cases",
    "case-simulator": "cases",
    chair: "cases",
    // Mental Models & Worldly Wisdom
    "mental-models": "wisdom",
    models: "wisdom",
    wisdom: "wisdom",
    concordance: "wisdom",
    maxims: "wisdom",
    glossary: "wisdom",
    biases: "wisdom",
    "misjudgment-atlas": "wisdom",
    lattice: "wisdom",
    latticework: "wisdom"
  };

  function setLiteracySubTab(sub) {
    const valid = new Set(["simulator", "income", "balance", "cashflow", "mastery"]);
    const normalized = valid.has(sub) ? sub : "simulator";
    state.literacySubTab = normalized;

    if (els.literacySubTabs) {
      els.literacySubTabs.querySelectorAll("[data-lit-sub]").forEach((btn) => {
        const active = btn.dataset.litSub === normalized;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
      });
    }

    document.querySelectorAll("[data-lit-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.litPanel !== normalized;
    });

    if (els.litCamerasGrid) {
      els.litCamerasGrid.querySelectorAll("[data-lit-camera]").forEach((card) => {
        card.classList.toggle("active", card.dataset.litCamera === normalized);
      });
    }
  }

  function setLibrarySubTab(sub) {
    const valid = new Set(["catalog", "dossiers", "books", "disciples"]);
    const normalized = valid.has(sub) ? sub : "catalog";
    state.librarySubTab = normalized;

    if (els.librarySubTabs) {
      els.librarySubTabs.querySelectorAll("[data-library-sub]").forEach((btn) => {
        const active = btn.dataset.librarySub === normalized;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
      });
    }

    if (state.activeSection === "archive") {
      document.querySelectorAll("[data-library-panel]").forEach((panel) => {
        const isMyLib = panel.dataset.libraryPanel === normalized;
        if (isMyLib && panel.dataset.dossiersPanel) {
          panel.classList.toggle("view-hidden", panel.dataset.dossiersPanel !== state.dossiersSubTab);
        } else {
          panel.classList.toggle("view-hidden", !isMyLib);
        }
      });
    }
  }

  function setDojoSubTab(sub) {
    const valid = new Set(["scorecard", "teardowns", "punchcard", "reviews", "tracks"]);
    const normalized = valid.has(sub) ? sub : "scorecard";
    state.dojoSubTab = normalized;

    if (els.dojoSubTabs) {
      els.dojoSubTabs.querySelectorAll("[data-dojo-sub]").forEach((btn) => {
        const active = btn.dataset.dojoSub === normalized;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
      });
    }

    if (state.activeSection === "study") {
      document.querySelectorAll("[data-dojo-panel]").forEach((panel) => {
        panel.classList.toggle("view-hidden", panel.dataset.dojoPanel !== normalized);
      });
    }

    if (normalized === "scorecard") {
      renderDojoScorecard();
      setCircleSubTab(state.circleSubTab);
    } else if (normalized === "teardowns") {
      renderTeardownLab();
    } else if (normalized === "punchcard") {
      renderPunchCardHub();
    } else if (normalized === "reviews") {
      renderSrsHub();
    } else if (normalized === "tracks") {
      renderStudyPaths();
    }
  }

  function setDossiersSubTab(sub) {
    const normalized =
      sub === "regimes" ? "regimes" : sub === "evolution" ? "evolution" : "dossiers";
    state.dossiersSubTab = normalized;

    if (els.dossiersSubTabs) {
      els.dossiersSubTabs.querySelectorAll("[data-dossiers-sub]").forEach((btn) => {
        const active = btn.dataset.dossiersSub === normalized;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
      });
    }

    if (state.activeSection === "archive" && state.librarySubTab === "dossiers") {
      document.querySelectorAll("[data-dossiers-panel]").forEach((panel) => {
        panel.classList.toggle("view-hidden", panel.dataset.dossiersPanel !== normalized);
      });
    }
  }

  function setCasesSubTab(sub) {
    const normalized = sub === "simulator" ? "simulator" : "cases";
    state.casesSubTab = normalized;

    if (els.casesSubTabs) {
      els.casesSubTabs.querySelectorAll("[data-cases-sub]").forEach((btn) => {
        const active = btn.dataset.casesSub === normalized;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
      });
    }

    if (state.activeSection === "cases") {
      document.querySelectorAll("[data-cases-panel]").forEach((panel) => {
        panel.classList.toggle("view-hidden", panel.dataset.casesPanel !== normalized);
      });
    }
  }

  function setConcordanceMode(mode) {
    const normalized = ["models", "maxims", "glossary", "biases", "lattice"].includes(mode)
      ? mode
      : "models";
    state.concordanceMode = normalized;

    if (els.concordanceModeTabs) {
      els.concordanceModeTabs.querySelectorAll(".filter-tab").forEach((b) => {
        const active = b.dataset.mode === normalized;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
    }
    if (els.concordanceModelsPanel) els.concordanceModelsPanel.hidden = normalized !== "models";
    if (els.concordanceMaximsPanel) els.concordanceMaximsPanel.hidden = normalized !== "maxims";
    if (els.concordanceGlossaryPanel) els.concordanceGlossaryPanel.hidden = normalized !== "glossary";
    if (els.concordanceBiasesPanel) els.concordanceBiasesPanel.hidden = normalized !== "biases";
    if (els.concordanceLatticePanel) els.concordanceLatticePanel.hidden = normalized !== "lattice";

    const titles = {
      models: {
        kicker: "CHARLIE MUNGER'S LATTICEWORK · 6 DISCIPLINES · EVERYDAY & BERKSHIRE EXAMPLES",
        heading: "60 Multidisciplinary Mental Models"
      },
      biases: {
        kicker: "POOR CHARLIE'S ALMANACK · TALK ELEVEN · PSYCHOLOGY OF HUMAN ERROR",
        heading: "Munger's 25 Tendencies of Human Misjudgment"
      },
      lattice: {
        kicker: "INTERACTIVE VISUAL CONSTELLATION · PILLARS, BIASES & BERKSHIRE EVIDENCE",
        heading: "Latticework of Mental Models Map"
      },
      maxims: {
        kicker: "SOURCE-CITED OMAHA PRINCIPLES · 38 BUFFETT · 37 MUNGER",
        heading: "75 Timeless Maxims Concordance"
      },
      glossary: {
        kicker: "OMAHA INVESTING DICTIONARY · VALUATION, MOATS, FLOAT & ACCOUNTING",
        heading: "52 Berkshire & Munger Glossary Terms"
      }
    };
    const meta = titles[normalized] || titles.models;
    if (els.wisdomKicker) els.wisdomKicker.textContent = meta.kicker;
    if (els.wisdomHeading) els.wisdomHeading.textContent = meta.heading;
    if (els.mmCountPill) els.mmCountPill.hidden = normalized !== "models";
    if (els.mmStudiedPill) els.mmStudiedPill.hidden = normalized !== "models";
    if (els.mmDensityToggle) els.mmDensityToggle.hidden = normalized !== "models";
  }

  function setTvSubTab(sub) {
    const valid = new Set(["studio", "agm", "boxsets", "superinvestors"]);
    const normalized = valid.has(sub) ? sub : "studio";
    state.tvSubTab = normalized;

    if (els.tvSubTabs) {
      els.tvSubTabs.querySelectorAll("[data-tv-sub]").forEach((btn) => {
        const active = btn.dataset.tvSub === normalized;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
      });
    }

    const tvMeta = {
      studio: {
        kicker: "OFFICIAL YOUTUBE CHANNELS ONLY · CONTINUOUS STREAM · 1951 – 2026",
        title: "Buffett TV"
      },
      agm: {
        kicker: "EVERY FILMED BERKSHIRE SHAREHOLDER MEETING · 1994 – 2026 · 33 CONSECUTIVE YEARS",
        title: "33-Year Berkshire AGM Vault"
      },
      boxsets: {
        kicker: "CURATED THEMED PLAYLISTS · ONE-CLICK CONTINUOUS MARATHONS",
        title: "9 Omaha Box Sets"
      },
      superinvestors: {
        kicker: "BUFFETT & MUNGER INNER CIRCLE · 13 LEGENDARY VALUE INVESTORS · FULL-LENGTH ONLY",
        title: "Other Great Value Investors"
      }
    };
    const meta = tvMeta[normalized] || tvMeta.studio;
    if (els.tvSectionKicker) els.tvSectionKicker.textContent = meta.kicker;
    if (els.tvSectionTitle) els.tvSectionTitle.textContent = meta.title;
    if (els.tvChannels) els.tvChannels.hidden = normalized !== "studio";

    document.querySelectorAll("[data-tv-panel]").forEach((panel) => {
      panel.classList.toggle("view-hidden", panel.dataset.tvPanel !== normalized);
    });

    if (normalized === "agm") {
      renderAgmVault();
    } else if (normalized === "boxsets") {
      renderMarathons();
    } else if (normalized === "superinvestors") {
      renderSuperinvestorsVault();
    }

    syncTvBackgroundDocking();
    updateReadingProgressBar();
  }

  function syncTvBackgroundDocking() {
    if (!els.tvSection) return;
    const isTvActive = state.activeSection === "buffett-tv";
    const isStudioVisible = isTvActive && state.tvSubTab === "studio";

    if (els.tvSubviewBar) {
      els.tvSubviewBar.classList.toggle("view-hidden", !isTvActive);
    }

    if (isTvActive) {
      els.tvSection.classList.remove("view-hidden", "tv-background-docked");
    } else if (state.tvTunedIn) {
      els.tvSection.classList.remove("view-hidden");
      els.tvSection.classList.add("tv-background-docked");
    } else {
      els.tvSection.classList.remove("tv-background-docked");
      els.tvSection.classList.add("view-hidden");
    }

    if (els.tvDeck) {
      if (isStudioVisible) {
        els.tvDeck.classList.remove("view-hidden", "tv-deck-docked");
      } else if (state.tvTunedIn) {
        els.tvDeck.classList.remove("view-hidden");
        els.tvDeck.classList.add("tv-deck-docked");
      } else {
        els.tvDeck.classList.remove("tv-deck-docked");
        els.tvDeck.classList.add("view-hidden");
      }
    }

    if (els.tvMiniBar) {
      if (!isStudioVisible && state.tvTunedIn) {
        els.tvMiniBar.hidden = false;
      } else if (!state.tvTunedIn) {
        els.tvMiniBar.hidden = true;
      } else {
        els.tvMiniBar.hidden = true;
      }
    }
  }

  function setActiveSection(rawKey, opts = {}) {
    const key = SECTION_ALIASES[rawKey] || (VALID_SECTIONS.has(rawKey) ? rawKey : "buffett-tv");
    state.activeSection = key;

    // Handle sub-tab hints from alias hashes
    if (rawKey === "scorecard" || rawKey === "circle" || rawKey === "dojo") {
      state.dojoSubTab = "scorecard";
      if (rawKey === "circle") state.circleSubTab = "atlas";
    } else if (rawKey === "reading-log") {
      state.dojoSubTab = "scorecard";
      state.circleSubTab = "reading-log";
    } else if (rawKey === "teardowns") {
      state.dojoSubTab = "teardowns";
      state.tdMode = "blind";
    } else if (rawKey === "forensics") {
      state.dojoSubTab = "teardowns";
      state.tdMode = "forensics";
    } else if (rawKey === "punchcard") {
      state.dojoSubTab = "punchcard";
      state.pcMode = "card";
    } else if (rawKey === "oppcost") {
      state.dojoSubTab = "punchcard";
      state.pcMode = "oppcost";
    } else if (rawKey === "stress") {
      state.dojoSubTab = "punchcard";
      state.pcMode = "stress";
    } else if (rawKey === "reviews") {
      state.dojoSubTab = "reviews";
      state.srsMode = "queue";
    } else if (rawKey === "exam") {
      state.dojoSubTab = "reviews";
      state.srsMode = "exam";
    } else if (rawKey === "study-paths" || rawKey === "tracks") {
      state.dojoSubTab = "tracks";
    } else if (rawKey === "archive-catalog" || rawKey === "official-vaults") {
      state.librarySubTab = "catalog";
    } else if (rawKey === "dossiers" || rawKey === "topic-dossiers") {
      state.librarySubTab = "dossiers";
      state.dossiersSubTab = "dossiers";
    } else if (rawKey === "regimes" || rawKey === "regime-explorer") {
      state.librarySubTab = "dossiers";
      state.dossiersSubTab = "regimes";
    } else if (rawKey === "evolution" || rawKey === "thinking-evolution") {
      state.librarySubTab = "dossiers";
      state.dossiersSubTab = "evolution";
    } else if (rawKey === "books" || rawKey === "books-shelf") {
      state.librarySubTab = "books";
    } else if (rawKey === "disciples" || rawKey === "notable-disciples") {
      state.librarySubTab = "disciples";
    } else if (rawKey === "kelly") {
      setWorkshopTool("kelly");
    } else if (rawKey === "scuttlebutt") {
      setWorkshopTool("scuttlebutt");
    } else if (rawKey === "simulator" || rawKey === "case-simulator" || rawKey === "chair") {
      state.casesSubTab = "simulator";
    } else if (rawKey === "case-studies") {
      state.casesSubTab = "cases";
    } else if (rawKey === "mental-models" || rawKey === "models") {
      setConcordanceMode("models");
    } else if (rawKey === "maxims") {
      setConcordanceMode("maxims");
    } else if (rawKey === "glossary") {
      setConcordanceMode("glossary");
    } else if (rawKey === "biases" || rawKey === "misjudgment-atlas") {
      setConcordanceMode("biases");
    } else if (rawKey === "lattice" || rawKey === "latticework") {
      setConcordanceMode("lattice");
    } else if (rawKey === "income-statement") {
      state.literacySubTab = "income";
    } else if (rawKey === "balance-sheet") {
      state.literacySubTab = "balance";
    } else if (rawKey === "cash-flow") {
      state.literacySubTab = "cashflow";
    } else if (rawKey === "three-statements") {
      state.literacySubTab = "simulator";
    } else if (rawKey === "primers-matrix" || rawKey === "sector-matrix") {
      state.primersDensity = "matrix";
      if (els.primersDensityToggle) {
        els.primersDensityToggle.querySelectorAll("[data-primers-density]").forEach((b) => {
          b.classList.toggle("active", b.dataset.primersDensity === "matrix");
        });
      }
    }

    // Toggle all single-section views cleanly
    document.querySelectorAll("[data-page-view]").forEach((el) => {
      const viewName = el.dataset.pageView;
      if (viewName === "buffett-tv") return;

      if (viewName === "study" && el.dataset.dojoPanel) {
        const show = key === "study" && el.dataset.dojoPanel === state.dojoSubTab;
        el.classList.toggle("view-hidden", !show);
      } else if (viewName === "archive" && el.dataset.libraryPanel) {
        let show = key === "archive" && el.dataset.libraryPanel === state.librarySubTab;
        if (show && el.dataset.dossiersPanel) {
          show = el.dataset.dossiersPanel === state.dossiersSubTab;
        }
        el.classList.toggle("view-hidden", !show);
      } else if (viewName === "cases" && el.dataset.casesPanel) {
        const show = key === "cases" && el.dataset.casesPanel === state.casesSubTab;
        el.classList.toggle("view-hidden", !show);
      } else {
        el.classList.toggle("view-hidden", viewName !== key);
      }
    });

    // Keep sub-tabs synced when entering Buffett TV, Dojo, Library, Cases, Mental Models, or Financial Literacy
    if (key === "buffett-tv") {
      setTvSubTab(state.tvSubTab);
    } else if (key === "study") {
      setDojoSubTab(state.dojoSubTab);
    } else if (key === "archive") {
      setLibrarySubTab(state.librarySubTab);
      if (state.librarySubTab === "dossiers") setDossiersSubTab(state.dossiersSubTab);
    } else if (key === "cases") {
      setCasesSubTab(state.casesSubTab);
    } else if (key === "wisdom") {
      setConcordanceMode(state.concordanceMode);
    } else if (key === "literacy") {
      setLiteracySubTab(state.literacySubTab);
    } else if (key === "primers") {
      renderSectorPrimers();
    }

    // Keep Buffett TV visible, docked off-screen (when tuned in), or hidden
    syncTvBackgroundDocking();

    // Update top navigation active highlight
    if (els.mainNav) {
      els.mainNav.querySelectorAll(".nav-link[data-section]").forEach((link) => {
        const active = link.dataset.section === key;
        link.classList.toggle("active", active);
        if (active) {
          link.setAttribute("aria-current", "page");
          if (!opts.skipNavScroll && window.innerWidth <= 980) {
            link.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
          }
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    if (!opts.skipHash && window.history && typeof window.history.replaceState === "function") {
      const targetHash = key === "wisdom" ? "#mental-models" : key === "archive" ? "#library" : key === "study" ? "#dojo" : `#${key}`;
      if (window.location.hash !== targetHash && !window.location.hash.includes("=")) {
        window.history.replaceState(null, "", targetHash);
      } else if (!opts.preserveParamHash && window.location.hash !== targetHash) {
        window.history.replaceState(null, "", targetHash);
      }
    }

    if (!opts.skipScroll) {
      window.scrollTo(0, 0);
    }
    updateReadingProgressBar();
  }

  function applyUrlHashState() {
    const raw = (window.location.hash || "").replace(/^#/, "").trim();
    if (!raw) {
      setActiveSection("buffett-tv", { skipHash: true, skipScroll: true, skipNavScroll: true });
      return;
    }

    if (!raw.includes("=")) {
      if (raw === "daily" || raw === "today") {
        setActiveSection("buffett-tv", { skipHash: true, skipScroll: true, skipNavScroll: true });
        openDailyBriefing();
        return;
      }
      if (raw === "agm-vault" || raw === "agms") {
        state.tvSubTab = "agm";
        setActiveSection("buffett-tv", { skipHash: true, skipNavScroll: true });
        return;
      }
      if (raw === "boxsets" || raw === "marathons") {
        state.tvSubTab = "boxsets";
        setActiveSection("buffett-tv", { skipHash: true, skipNavScroll: true });
        return;
      }
      if (raw === "other-investors" || raw === "superinvestors-tv" || raw === "superinvestors") {
        state.tvSubTab = "superinvestors";
        setActiveSection("buffett-tv", { skipHash: true, skipNavScroll: true });
        return;
      }
      if (raw.startsWith("wisdom/") || raw.startsWith("mental-models/")) {
        const slug = raw.split("/")[1] || "";
        const found = MENTAL_MODELS.find((m) => m.id === slug || m.id.includes(slug));
        setConcordanceMode("models");
        setActiveSection("wisdom", { skipHash: true });
        if (found) openModelDossier(found.id);
        return;
      }
      if (raw.startsWith("cases/")) {
        const slug = raw.split("/")[1] || "";
        const found = CASE_STUDIES.find((c) => c.id === slug || c.id.includes(slug));
        setCasesSubTab("cases");
        setActiveSection("cases", { skipHash: true });
        if (found) openCaseDossier(found.id);
        return;
      }
      if (raw.startsWith("primers/") || raw.startsWith("sector-primers/")) {
        const slug = raw.split("/")[1] || "";
        const found = PRIMER_SECTORS.find((s) => s.id === slug || s.id.includes(slug));
        setActiveSection("primers", { skipHash: true });
        if (found) openPrimerDossier(found.id);
        return;
      }
      if (SECTION_ALIASES[raw] || VALID_SECTIONS.has(raw)) {
        setActiveSection(raw, { skipHash: true });
      }
      return;
    }

    const params = new URLSearchParams(raw);
    const viewParam = params.get("view") || params.get("section");
    let activatedSection = false;

    if (viewParam && (SECTION_ALIASES[viewParam] || VALID_SECTIONS.has(viewParam))) {
      setActiveSection(viewParam, { skipHash: true, preserveParamHash: true });
      activatedSection = true;
    }

    const yrParam = params.get("year");
    if (yrParam) {
      const yr = parseInt(yrParam, 10);
      if (ALL_YEARS_DESC.includes(yr)) {
        setSelectedYear(yr, { skipHash: true });
      }
    }

    const toolParam = params.get("tool");
    if (
      toolParam &&
      ["owner-earnings", "compounding", "checklist", "track-record", "empire", "flashcards", "compare", "buybacks", "memo", "kelly", "scuttlebutt"].includes(toolParam)
    ) {
      if (params.get("era") === "partnership" && toolParam === "track-record") {
        state.trackDataset = "partnership";
        if (els.trDatasetToggle) {
          els.trDatasetToggle.querySelectorAll("[data-tr-dataset]").forEach((b) => {
            b.classList.toggle("active", b.dataset.trDataset === "partnership");
          });
        }
        if (els.trEraPills) els.trEraPills.hidden = true;
        renderTrackRecord();
      }
      setActiveSection("workshop", { skipHash: true, preserveParamHash: true });
      setWorkshopTool(toolParam);
      activatedSection = true;
    }

    const modelParam = params.get("model");
    if (modelParam && MENTAL_MODELS.some((m) => m.id === modelParam)) {
      state.mmDiscipline = "all";
      state.mmSearchQuery = "";
      if (els.mmSearch) els.mmSearch.value = "";
      setConcordanceMode("models");
      setActiveSection("wisdom", { skipHash: true, preserveParamHash: true });
      renderMentalModels();
      openModelDossier(modelParam);
      activatedSection = true;
    }

    const primerParam = params.get("primer") || params.get("sector");
    if (primerParam && PRIMER_SECTORS.some((s) => s.id === primerParam)) {
      state.primersCategory = "all";
      state.primersSearchQuery = "";
      if (els.primersSearch) els.primersSearch.value = "";
      setActiveSection("primers", { skipHash: true, preserveParamHash: true });
      renderSectorPrimers();
      openPrimerDossier(primerParam);
      activatedSection = true;
    }

    const caseParam = params.get("case");
    if (caseParam && CASE_STUDIES.some((c) => c.id === caseParam)) {
      setCasesSubTab("cases");
      setActiveSection("cases", { skipHash: true, preserveParamHash: true });
      renderCaseStudies();
      openCaseDossier(caseParam);
      activatedSection = true;
    }

    const frParam = params.get("fr");
    if (frParam && FORENSICS.some((f) => f.id === frParam)) {
      state.activeForensicId = frParam;
      state.tdMode = "forensics";
      state.dojoSubTab = "teardowns";
      setActiveSection("study", { skipHash: true, preserveParamHash: true });
      renderTeardownLab();
      activatedSection = true;
    }

    const dossierParam = params.get("dossier");
    if (dossierParam && DOSSIERS.some((d) => d.id === dossierParam)) {
      state.activeDossierId = dossierParam;
      state.librarySubTab = "dossiers";
      state.dossiersSubTab = "dossiers";
      setActiveSection("dossiers", { skipHash: true, preserveParamHash: true });
      renderDossiers();
      activatedSection = true;
    }

    const regimeParam = params.get("regime");
    if (regimeParam && REGIMES.some((r) => r.id === regimeParam)) {
      state.activeRegimeId = regimeParam;
      state.librarySubTab = "dossiers";
      state.dossiersSubTab = "regimes";
      setActiveSection("regimes", { skipHash: true, preserveParamHash: true });
      renderRegimes();
      activatedSection = true;
    }

    const evoParam = params.get("evo");
    if (evoParam && EVOLUTION_TOPICS.some((t) => t.id === evoParam)) {
      state.activeEvolutionId = evoParam;
      state.librarySubTab = "dossiers";
      state.dossiersSubTab = "evolution";
      setActiveSection("evolution", { skipHash: true, preserveParamHash: true });
      renderEvolution();
      activatedSection = true;
    }

    const simParam = params.get("sim");
    if (simParam && SIMULATOR.some((s) => s.id === simParam)) {
      state.activeSimId = simParam;
      setCasesSubTab("simulator");
      setActiveSection("cases", { skipHash: true, preserveParamHash: true });
      renderSimulator();
      activatedSection = true;
    }

    const discipleParam = params.get("disciple");
    if (discipleParam && DISCIPLES.some((d) => d.id === discipleParam)) {
      state.activeDiscipleId = discipleParam;
      state.librarySubTab = "disciples";
      setActiveSection("disciples", { skipHash: true, preserveParamHash: true });
      renderDisciples();
      activatedSection = true;
    }

    const trackParam = params.get("track");
    if (trackParam && STUDY_PATHS.some((t) => t.id === trackParam)) {
      state.activeStudyTrackId = trackParam;
      state.dojoSubTab = "tracks";
      setActiveSection("study", { skipHash: true, preserveParamHash: true });
      renderStudyPaths();
      activatedSection = true;
    }

    const tdParam = params.get("td");
    if (tdParam && TEARDOWNS.some((t) => t.id === tdParam)) {
      state.activeTdId = tdParam;
      state.tdMode = "blind";
      state.dojoSubTab = "teardowns";
      setActiveSection("study", { skipHash: true, preserveParamHash: true });
      renderTeardownLab();
      activatedSection = true;
    }

    const marathonParam = params.get("marathon");
    if (marathonParam && MARATHONS.some((m) => m.id === marathonParam)) {
      activateMarathon(marathonParam, { autoPlay: false });
      setActiveSection("buffett-tv", { skipHash: true, preserveParamHash: true });
      activatedSection = true;
    }

    const videoParam = params.get("video");
    if (videoParam && allItemsById.has(videoParam)) {
      const targetItem = allItemsById.get(videoParam);
      if (targetItem && targetItem.youtubeId) {
        const startSec = Math.max(0, parseInt(params.get("t") || "0", 10) || 0);
        selectVideoOnTv(targetItem, { autoPlay: false, startSeconds: startSec });
        setActiveSection("buffett-tv", { skipHash: true, preserveParamHash: true });
        activatedSection = true;
      }
    }

    if (!activatedSection) {
      setActiveSection(state.activeSection || "buffett-tv", { skipHash: true, skipScroll: true });
    }
  }

  function setSelectedYear(year, opts = {}) {
    state.selectedYear = year;
    state.visibleLimit = 18;
    state.tvCustomVideo = null;

    // Update desktop rail active state
    els.yearRailAll.classList.toggle("active", year === null);
    els.yearRailList.querySelectorAll(".year-tick").forEach((btn) => {
      const isMatch = year !== null && Number(btn.dataset.year) === year;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
      if (isMatch) {
        btn.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    });

    // Update mobile pills active state
    els.mobileYearTrack.querySelectorAll(".mobile-year-pill").forEach((pill) => {
      const isMatch =
        (year === null && pill.dataset.year === "all") ||
        (year !== null && Number(pill.dataset.year) === year);
      pill.classList.toggle("active", isMatch);
      if (isMatch) {
        pill.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
      }
    });

    if (!opts.skipHash) {
      syncUrlYearHash(year);
    }

    if (state.selectedYear !== null && PORTFOLIO_ERAS.length > 0) {
      let nearest = PORTFOLIO_ERAS[0];
      let bestDist = Math.abs(nearest.year - state.selectedYear);
      PORTFOLIO_ERAS.forEach((e) => {
        const d = Math.abs(e.year - state.selectedYear);
        if (d < bestDist) {
          bestDist = d;
          nearest = e;
        }
      });
      state.empirePortfolioYear = nearest.year;
    }

    renderYearBanner();
    rebuildTvQueue(true);
    renderAgmVault();
    renderCatalog();
    renderDossiers();
    renderRegimes();
    renderEvolution();
    renderTrackRecord();
    renderBerkshireEmpire();
    renderCaseStudies();
    renderMaxims();
    renderGlossary();
    renderBooksShelf();
    renderDisciples();
  }

  function stepSelectedYear(direction) {
    // direction: -1 = older (down the list), +1 = newer (up the list)
    if (state.selectedYear === null) {
      setSelectedYear(ALL_YEARS_DESC[0]);
      return;
    }
    const idx = ALL_YEARS_DESC.indexOf(state.selectedYear);
    if (idx === -1) return;
    const nextIdx = direction < 0 ? idx + 1 : idx - 1;
    if (nextIdx >= 0 && nextIdx < ALL_YEARS_DESC.length) {
      setSelectedYear(ALL_YEARS_DESC[nextIdx]);
    }
  }

  function renderYearBanner() {
    if (state.selectedYear === null) {
      els.yearBanner.hidden = true;
      return;
    }

    const year = state.selectedYear;
    const meta = yearMetaMap.get(year);
    const items = CATALOG.filter((i) => i.year === year);
    const letters = items.filter((i) => i.type === "letter").length;
    const videos = items.filter((i) => i.type === "video").length;
    const transcripts = items.filter((i) => i.type === "transcript").length;
    const other = items.length - letters - videos - transcripts;

    els.yearBannerNumeral.textContent = String(year);
    els.yearBannerMilestone.textContent =
      meta?.milestone || `Archived Berkshire Hathaway & Charlie Munger works from ${year}.`;
    els.yearBannerCounts.textContent = `${items.length} archived ${
      items.length === 1 ? "entry" : "entries"
    } (${letters} letter${letters === 1 ? "" : "s"} · ${videos} video${
      videos === 1 ? "" : "s"
    } · ${transcripts} transcript${transcripts === 1 ? "" : "s"}${
      other > 0 ? ` · ${other} more` : ""
    })`;

    const idx = ALL_YEARS_DESC.indexOf(year);
    els.yearPrevBtn.disabled = idx >= ALL_YEARS_DESC.length - 1;
    els.yearNextBtn.disabled = idx <= 0;

    els.yearBanner.hidden = false;
  }

  /* ========================================================================
     Buffett TV — Phase 1 Pro Study & Continuous Infinite Broadcast Studio
     ======================================================================== */
  function getChannelLabel(ch) {
    if (state.tvMarathonId) {
      if (state.tvMarathonId.startsWith("investor:")) {
        const invId = state.tvMarathonId.slice("investor:".length);
        const inv = SUPERINVESTORS_TV_META.find((x) => x.id === invId);
        if (inv) return `INVESTOR PLAYLIST · ${inv.name.toUpperCase()}`;
      }
      const m = MARATHONS.find((x) => x.id === state.tvMarathonId);
      if (m) return `${m.badge} · ${m.title.toUpperCase()}`;
    }
    const map = {
      all: "CH 01 · ALL CLASSICS",
      agm: "CH 02 · BERKSHIRE AGMS",
      charlie: "CH 03 · CHARLIE'S WISDOM",
      interviews: "CH 04 · TV INTERVIEWS",
      lectures: "CH 05 · LECTURES & HEARINGS",
      documentaries: "CH 06 · DOCS & PORTRAITS",
      superinvestors: "CH 07 · OTHER INVESTORS"
    };
    return map[ch] || "CH 01 · BUFFETT TV";
  }

  function getTvItemProgress(itemId) {
    return (state.tvProgress && itemId && state.tvProgress[itemId]) || null;
  }

  function isTvItemWatched(itemId) {
    const p = getTvItemProgress(itemId);
    return Boolean(p && p.watched);
  }

  function getResumeSeconds(itemId) {
    const p = getTvItemProgress(itemId);
    if (!p || p.watched || !p.time || p.time < 15) return 0;
    if (p.duration && p.duration - p.time < 15) return 0;
    return Math.floor(p.time);
  }

  function recordCurrentPlaybackProgress(forceWatched) {
    const item = getActiveTvItem();
    if (!item || !item.id) return;
    let time = 0;
    let duration = 0;
    if (ytPlayer && typeof ytPlayer.getCurrentTime === "function") {
      try {
        time = Math.floor(ytPlayer.getCurrentTime() || 0);
        duration = Math.floor(ytPlayer.getDuration() || 0);
      } catch {
        // Player not yet ready
      }
    }
    const prev = state.tvProgress[item.id] || {};
    const prevWatched = Boolean(prev.watched);
    const autoWatched = duration > 30 && time / duration >= 0.85;
    const watched = forceWatched === true ? true : forceWatched === false ? false : Boolean(prevWatched || autoWatched);
    state.tvProgress[item.id] = {
      time: watched && forceWatched === true ? duration || prev.duration || time : time || prev.time || 0,
      duration: duration || prev.duration || 0,
      watched,
      updatedAt: Date.now()
    };
    saveTvProgress();
    renderContinueWatchingBanner();
    if (watched !== prevWatched) {
      renderAgmVault();
    }
  }

  function startYtProgressPolling() {
    stopYtProgressPolling();
    ytProgressTimer = window.setInterval(() => {
      if (state.tvIsPlaying && ytPlayer && typeof ytPlayer.getCurrentTime === "function") {
        recordCurrentPlaybackProgress();
      }
    }, 5000);
  }

  function stopYtProgressPolling() {
    if (ytProgressTimer) {
      window.clearInterval(ytProgressTimer);
      ytProgressTimer = null;
    }
  }

  function updateMediaSession(item) {
    if (!item || !("mediaSession" in navigator) || typeof MediaMetadata === "undefined") return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: item.title,
        artist: item.author || "Warren Buffett & Charlie Munger",
        album: `${item.year} · The Buffett & Munger Archive`
      });
      navigator.mediaSession.setActionHandler("play", () => {
        if (ytPlayer && typeof ytPlayer.playVideo === "function") ytPlayer.playVideo();
      });
      navigator.mediaSession.setActionHandler("pause", () => {
        if (ytPlayer && typeof ytPlayer.pauseVideo === "function") ytPlayer.pauseVideo();
      });
      navigator.mediaSession.setActionHandler("previoustrack", () => advanceTv(-1));
      navigator.mediaSession.setActionHandler("nexttrack", () => advanceTv(1));
    } catch {
      // Ignore browser-specific MediaSession limitations
    }
  }

  function applyTvPlaybackRate() {
    if (els.tvSpeedBtn) {
      els.tvSpeedBtn.textContent = `${state.tvSpeed}×`;
    }
    if (ytPlayer && typeof ytPlayer.setPlaybackRate === "function") {
      try {
        ytPlayer.setPlaybackRate(state.tvSpeed);
      } catch {
        // Ignore if player is still initializing
      }
    }
  }

  function setTvRadioMode(enabled) {
    state.tvRadioMode = Boolean(enabled);
    if (els.tvRadioBtn) {
      els.tvRadioBtn.setAttribute("aria-pressed", String(state.tvRadioMode));
    }
    if (els.tvRadioOverlay) {
      els.tvRadioOverlay.hidden = !state.tvRadioMode;
    }
    const item = getActiveTvItem();
    if (state.tvRadioMode && item && !state.tvTunedIn) {
      tuneInAndPlay();
    }
  }

  function renderContinueWatchingBanner() {
    if (!els.tvContinueBanner) return;
    const entries = Object.entries(state.tvProgress || {})
      .filter(([id, p]) => p && !p.watched && p.time >= 15 && allItemsById.has(id))
      .sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0));

    const active = getActiveTvItem();
    const candidate = entries.find(([id]) => !active || !state.tvTunedIn || id !== active.id);
    if (!candidate) {
      els.tvContinueBanner.hidden = true;
      els.tvContinueBanner.dataset.videoId = "";
      return;
    }

    const [vidId, prog] = candidate;
    const item = allItemsById.get(vidId);
    if (!item || !item.youtubeId) {
      els.tvContinueBanner.hidden = true;
      return;
    }

    els.tvContinueBanner.dataset.videoId = vidId;
    els.tvContinueBanner.dataset.startSec = String(Math.floor(prog.time));
    if (els.tvContinueTitle) els.tvContinueTitle.textContent = `${item.year} · ${item.title}`;
    if (els.tvContinueTime) els.tvContinueTime.textContent = `Resume ${formatTimestamp(prog.time)}`;
    els.tvContinueBanner.hidden = false;
  }

  function renderMarathons() {
    if (!els.tvMarathonsStrip) return;
    const isAgmBinge = state.tvMarathonId === "all-agms-chronological";
    const activeM = MARATHONS.find((m) => m.id === state.tvMarathonId);
    if (els.tvMarathonStatus) {
      if (isAgmBinge) {
        const bingeList = getChronologicalAgmPlaylist();
        els.tvMarathonStatus.textContent = `Playing Chronological AGM Vault: 1994 → 2026 (33 Years · ${bingeList.length} Full Sessions)`;
      } else {
        els.tvMarathonStatus.textContent = activeM
          ? `Playing Box Set: ${activeM.title} (${activeM.videoIds.length} broadcasts)`
          : "Binge themed playlists without leaving Buffett TV";
      }
    }
    if (els.tvMarathonExitBtn) {
      els.tvMarathonExitBtn.hidden = !activeM && !isAgmBinge;
    }

    els.tvMarathonsStrip.innerHTML = MARATHONS.map((m) => {
      const isActive = state.tvMarathonId === m.id;
      const watchedInSet = m.videoIds.filter((id) => isTvItemWatched(id)).length;
      const pct = m.videoIds.length > 0 ? Math.round((watchedInSet / m.videoIds.length) * 100) : 0;
      return `
        <button type="button" class="tv-marathon-card ${isActive ? "active" : ""}" data-marathon-id="${escapeHtml(m.id)}">
          <div class="tv-marathon-top">
            <span class="tv-marathon-badge">${escapeHtml(m.badge)}</span>
            <span class="tv-marathon-count">${watchedInSet > 0 ? `${watchedInSet}/` : ""}${m.videoIds.length} videos</span>
          </div>
          <span class="tv-marathon-title">${escapeHtml(m.title)}</span>
          <span class="tv-marathon-desc">${escapeHtml(m.subtitle)}</span>
          <div class="tv-marathon-progress-track" aria-hidden="true">
            <div class="tv-marathon-progress-fill" style="width:${pct}%"></div>
          </div>
        </button>
      `;
    }).join("");

    els.tvMarathonsStrip.querySelectorAll(".tv-marathon-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.marathonId;
        if (state.tvMarathonId === id) {
          exitMarathon();
        } else {
          activateMarathon(id, { autoPlay: true });
        }
      });
    });
  }

  function activateMarathon(marathonId, opts = {}) {
    const m = MARATHONS.find((x) => x.id === marathonId);
    if (!m) return;
    state.tvMarathonId = m.id;
    state.tvCustomVideo = null;
    if (els.tvChannels) {
      els.tvChannels.querySelectorAll(".channel-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
    }
    rebuildTvQueue(false);
    renderMarathons();
    renderAgmVault();
    if (opts.autoPlay) {
      setTvSubTab("studio");
      tuneInAndPlay();
    }
  }

  function exitMarathon() {
    state.tvMarathonId = null;
    if (els.tvChannels) {
      els.tvChannels.querySelectorAll(".channel-btn").forEach((b) => {
        const active = b.dataset.channel === state.tvChannel;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
    }
    rebuildTvQueue(false);
    renderMarathons();
    renderAgmVault();
  }

  /* ========================================================================
     Complete Berkshire Hathaway Annual Meeting Video Vault (1994–2026)
     ======================================================================== */
  function classifyAgmSession(v) {
    const id = v.id || "";
    const t = (v.title || "").toLowerCase();
    if (id === "vid-brk-agm-2023-full" || id.endsWith("-morning") || t.includes("morning session")) {
      return { rank: 1, label: "Morning", isFullPart: true };
    }
    if (
      id.endsWith("-full") ||
      /^vid-brk-agm-(1997|1998|1999)$/.test(id) ||
      t.includes("full version") ||
      t.includes("full session") ||
      t.includes("virtual pandemic")
    ) {
      return { rank: 0, label: "Full Meeting", isFullPart: true };
    }
    if (id.endsWith("-afternoon") || id.endsWith("-pm") || t.includes("afternoon")) {
      return { rank: 2, label: "Afternoon", isFullPart: true };
    }
    if (id.includes("homage")) return { rank: 3, label: "Buffett Homage", isFullPart: false };
    if (id.includes("tribute")) return { rank: 3, label: "Munger Tribute", isFullPart: false };
    if (id.includes("open")) return { rank: 3, label: "Opening", isFullPart: false };
    if (id.includes("ackman")) return { rank: 3, label: "Ackman Q&A", isFullPart: false };
    if (id.includes("100yr")) return { rank: 3, label: "100-Yr Vision", isFullPart: false };
    if (id.includes("critical")) return { rank: 4, label: "Patience Clip", isFullPart: false };
    if (id.includes("fiscal")) return { rank: 4, label: "Fiscal Clip", isFullPart: false };
    return { rank: 5, label: "Highlight", isFullPart: false };
  }

  function getAgmVenueBadge(year) {
    if (year === 2026) return "Greg Abel · Omaha";
    if (year === 2025) return "Buffett's 60th & Final AGM as CEO";
    if (year === 2024) return "Buffett, Abel & Jain · Omaha";
    if (year === 2023) return "Munger's Final Joint AGM";
    if (year === 2022) return "Return to Omaha";
    if (year === 2021) return "Los Angeles Broadcast";
    if (year === 2020) return "Virtual Pandemic AGM";
    if (year === 2015) return "50th Anniversary · Omaha";
    if (year === 2008 || year === 2009) return "Financial Crisis · Omaha";
    if (year === 2000) return "Dot-Com Peak · Omaha";
    if (year === 1994) return "Earliest Filmed AGM";
    return "Buffett & Munger · Omaha";
  }

  function getAgmVaultData() {
    const agmVideos = CATALOG.filter(
      (item) => item.type === "video" && item.youtubeId && item.tvChannel === "agm"
    );
    const byYear = new Map();
    agmVideos.forEach((v) => {
      if (!byYear.has(v.year)) byYear.set(v.year, []);
      byYear.get(v.year).push(v);
    });

    const years = Array.from(byYear.keys()).sort((a, b) => b - a);
    const rows = years.map((yr) => {
      const sessions = byYear
        .get(yr)
        .map((v) => ({ video: v, meta: classifyAgmSession(v) }))
        .sort((a, b) => a.meta.rank - b.meta.rank);

      const transcript =
        allItemsById.get(`cnbc-agm-transcript-${yr}`) ||
        CATALOG.find((c) => c.type === "transcript" && c.year === yr);
      const letter =
        allItemsById.get(`brk-letter-${yr}`) ||
        CATALOG.find((c) => c.type === "letter" && c.year === yr);
      const yMeta = yearMetaMap.get(yr);

      return {
        year: yr,
        venue: getAgmVenueBadge(yr),
        milestone: yMeta ? yMeta.milestone : sessions[0].video.summary,
        sessions,
        primary: sessions[0].video,
        transcript,
        letter
      };
    });

    return { rows, totalVideos: agmVideos.length };
  }

  function getChronologicalAgmPlaylist() {
    const { rows } = getAgmVaultData();
    const asc = [...rows].sort((a, b) => a.year - b.year);
    const playlist = [];
    asc.forEach((row) => {
      const fullSingle = row.sessions.find((s) => s.meta.rank === 0);
      if (fullSingle) {
        playlist.push(fullSingle.video);
      } else {
        // Split-only years (2021, 2022, 2023): queue Morning then Afternoon so zero hours are skipped
        const parts = row.sessions.filter((s) => s.meta.rank === 1 || s.meta.rank === 2);
        if (parts.length > 0) {
          parts.forEach((p) => playlist.push(p.video));
        } else if (row.primary) {
          playlist.push(row.primary);
        }
      }
    });
    return playlist;
  }

  function startAllAgmsChronological() {
    state.tvMarathonId = "all-agms-chronological";
    state.tvCustomVideo = null;
    if (els.tvChannels) {
      els.tvChannels.querySelectorAll(".channel-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
    }
    rebuildTvQueue(false);
    renderMarathons();
    renderAgmVault();
    setTvSubTab("studio");
    tuneInAndPlay();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderAgmVault() {
    if (!els.tvAgmVaultGrid) return;
    const { rows, totalVideos } = getAgmVaultData();
    const active = getActiveTvItem();

    if (els.tvAgmTotalVideos) {
      els.tvAgmTotalVideos.textContent = String(totalVideos);
    }

    const watchedYearsCount = rows.filter((row) =>
      row.sessions.some((s) => isTvItemWatched(s.video.id))
    ).length;

    if (els.tvAgmProgressPill) {
      els.tvAgmProgressPill.textContent = `${watchedYearsCount} / ${rows.length} Years Watched`;
      els.tvAgmProgressPill.classList.toggle("is-complete", watchedYearsCount === rows.length && rows.length > 0);
    }

    if (els.tvAgmSortBtn) {
      els.tvAgmSortBtn.textContent =
        state.agmVaultSort === "asc" ? "Order: 1994 → 2026" : "Order: 2026 → 1994";
    }

    if (els.tvAgmPlayAllBtn) {
      const bingeActive = state.tvMarathonId === "all-agms-chronological";
      els.tvAgmPlayAllBtn.textContent = bingeActive
        ? "● Binging 1994 → 2026 (Active)"
        : "▶ Binge All 33 (1994 → 2026)";
      els.tvAgmPlayAllBtn.setAttribute("aria-pressed", String(bingeActive));
    }

    // Compact 33-Year Strip + Selected-Year Spotlight Card (Idea B)
    if (state.selectedYear !== null && rows.some((r) => r.year === state.selectedYear)) {
      state.agmSelectedYear = state.selectedYear;
    }
    const orderedForStrip = state.agmVaultSort === "asc" ? [...rows].sort((a, b) => a.year - b.year) : rows;
    const spotRow = rows.find((r) => r.year === state.agmSelectedYear) || rows[0];
    if (spotRow) state.agmSelectedYear = spotRow.year;

    if (els.tvAgmYearStrip) {
      els.tvAgmYearStrip.innerHTML = orderedForStrip
        .map((row) => {
          const watched = row.sessions.some((s) => isTvItemWatched(s.video.id));
          const isSel = spotRow && row.year === spotRow.year;
          return `<button type="button" class="tv-agm-yr-pill ${isSel ? "active" : ""} ${watched ? "is-watched" : ""}" role="tab" aria-selected="${isSel}" data-agm-pick-year="${row.year}" title="${row.year} Berkshire AGM (${row.sessions.length} ${row.sessions.length === 1 ? "video" : "videos"})">${row.year}</button>`;
        })
        .join("");
      els.tvAgmYearStrip.querySelectorAll("[data-agm-pick-year]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.agmSelectedYear = Number(btn.dataset.agmPickYear);
          renderAgmVault();
        });
      });
    }

    if (els.tvAgmSpotlight && spotRow) {
      const letterTarget =
        spotRow.year === 2026
          ? allItemsById.get("letter-thanksgiving-2026") || spotRow.letter
          : spotRow.letter;
      const letterLabel = spotRow.year === 2026 ? "2026 Final Letter" : `${spotRow.year} Shareholder Letter`;
      const spotSessionsHtml = spotRow.sessions
        .map((s) => {
          const isSubWatched = isTvItemWatched(s.video.id);
          const dur = s.video.duration ? ` · ${escapeHtml(s.video.duration)}` : "";
          return `
            <button type="button" class="tv-agm-spot-session-btn" data-agm-vid="${escapeHtml(s.video.id)}" title="${escapeHtml(s.video.title)}">
              <span>${isSubWatched ? "&#10003; " : "&#9654; "}<strong>${escapeHtml(s.meta.label)}</strong>${dur}</span>
              <span class="mono-tag">Play in Studio &rarr;</span>
            </button>
          `;
        })
        .join("");

      els.tvAgmSpotlight.innerHTML = `
        <div>
          <span class="mono-tag">SELECTED AGM &middot; ${escapeHtml(spotRow.venue)} &middot; ${spotRow.sessions.length} ${spotRow.sessions.length === 1 ? "BROADCAST" : "BROADCASTS"}</span>
          <h3 class="tv-agm-spot-year">${spotRow.year} Berkshire Hathaway Annual Meeting</h3>
          <p class="tv-agm-spot-milestone">${escapeHtml(spotRow.milestone)}</p>
          <div class="tv-agm-card-foot">
            ${spotRow.transcript ? `<a href="${escapeHtml(spotRow.transcript.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="tv-agm-ext-link">CNBC Searchable Transcript &#8599;</a>` : ""}
            ${letterTarget ? `<a href="${escapeHtml(letterTarget.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="tv-agm-ext-link">${escapeHtml(letterLabel)} &#8599;</a>` : ""}
            <a href="${escapeHtml(spotRow.sessions[0].video.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="tv-agm-ext-link">YouTube Source &#8599;</a>
          </div>
        </div>
        <div class="tv-agm-spot-sessions">
          ${spotSessionsHtml}
        </div>
      `;

      els.tvAgmSpotlight.querySelectorAll("[data-agm-vid]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const vid = allItemsById.get(btn.dataset.agmVid);
          if (!vid || !vid.youtubeId) return;
          setTvSubTab("studio");
          selectVideoOnTv(vid, { autoPlay: true });
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });
    }

    const q = (state.agmVaultQuery || "").trim().toLowerCase();
    let filtered = rows.filter((row) => {
      if (state.agmVaultDecade === "2020s" && row.year < 2020) return false;
      if (state.agmVaultDecade === "2010s" && (row.year < 2010 || row.year > 2019)) return false;
      if (state.agmVaultDecade === "2000s" && (row.year < 2000 || row.year > 2009)) return false;
      if (state.agmVaultDecade === "1990s" && row.year > 1999) return false;
      if (!q) return true;
      const hay = [
        String(row.year),
        row.venue,
        row.milestone,
        ...row.sessions.map((s) => `${s.video.title} ${s.video.summary || ""} ${(s.video.topics || []).join(" ")}`)
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (state.agmVaultSort === "asc") {
      filtered = [...filtered].sort((a, b) => a.year - b.year);
    }

    if (filtered.length === 0) {
      els.tvAgmVaultGrid.innerHTML = `
        <div class="tv-agm-empty">
          No Berkshire annual meetings match &ldquo;${escapeHtml(state.agmVaultQuery.trim())}&rdquo; in this decade range.
        </div>
      `;
      if (els.tvAgmMoreWrap) els.tvAgmMoreWrap.hidden = true;
      return;
    }

    const shouldCapAgm = !state.agmShowAll && !q && state.agmVaultDecade === "all" && filtered.length > 9;
    const displayRows = shouldCapAgm ? filtered.slice(0, 9) : filtered;

    els.tvAgmVaultGrid.innerHTML = displayRows
      .map((row) => {
        const isYearWatched = row.sessions.some((s) => isTvItemWatched(s.video.id));
        const isYearPlaying = Boolean(active && row.sessions.some((s) => s.video.id === active.id));
        const isYearSelected = state.selectedYear !== null && state.selectedYear === row.year;
        const primarySession = row.sessions[0];
        const extraSessions = row.sessions.slice(1);

        const statusBadge = isYearPlaying
          ? `<span class="tv-agm-status is-playing">● On Air</span>`
          : isYearWatched
          ? `<span class="tv-agm-status is-watched">&#10003; Watched</span>`
          : `<span class="tv-agm-status">${row.sessions.length > 1 ? `${row.sessions.length} videos` : escapeHtml(primarySession.video.duration || "Full")}</span>`;

        const primaryBtnLabel =
          primarySession.meta.label === "Morning" ? "Morning Session" : primarySession.meta.label;
        const durStr = primarySession.video.duration || "";
        const showDur =
          durStr &&
          !durStr.toLowerCase().includes(primarySession.meta.label.toLowerCase()) &&
          durStr.toLowerCase() !== primaryBtnLabel.toLowerCase();
        const primaryDur = showDur ? ` · ${escapeHtml(durStr)}` : "";

        const extraBtnsHtml =
          extraSessions.length > 0
            ? `<div class="tv-agm-extra-sessions">
                ${extraSessions
                  .map((s) => {
                    const isSubActive = active && active.id === s.video.id;
                    const isSubWatched = isTvItemWatched(s.video.id);
                    return `<button type="button" class="tv-agm-session-pill ${isSubActive ? "is-active" : ""} ${isSubWatched ? "is-watched" : ""}" data-agm-vid="${escapeHtml(s.video.id)}" title="${escapeHtml(s.video.title)}">${isSubWatched ? "&#10003; " : "&#9654; "}${escapeHtml(s.meta.label)}</button>`;
                  })
                  .join("")}
              </div>`
            : "";

        const transcriptLink = row.transcript
          ? `<a href="${escapeHtml(row.transcript.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="tv-agm-ext-link" title="Read official CNBC searchable transcript for ${row.year}">Transcript &#8599;</a>`
          : "";
        const letterTarget =
          row.year === 2026
            ? allItemsById.get("letter-thanksgiving-2026") || row.letter
            : row.letter;
        const letterLabel = row.year === 2026 ? "2026 Final Letter" : `${row.year} Letter`;
        const letterLink = letterTarget
          ? `<a href="${escapeHtml(letterTarget.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="tv-agm-ext-link" title="${escapeHtml(letterTarget.title)}">${escapeHtml(letterLabel)} &#8599;</a>`
          : "";
        const ytLink = `<a href="${escapeHtml(primarySession.video.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="tv-agm-ext-link" title="Open primary ${row.year} video on YouTube">YouTube &#8599;</a>`;

        return `
          <article class="tv-agm-card ${isYearPlaying ? "is-playing" : ""} ${isYearWatched ? "is-watched" : ""} ${isYearSelected ? "is-selected-year" : ""}" data-agm-year="${row.year}">
            <div class="tv-agm-card-top">
              <div class="tv-agm-year-group">
                <span class="tv-agm-year-num">${row.year}</span>
                <span class="tv-agm-venue">${escapeHtml(row.venue)}</span>
              </div>
              ${statusBadge}
            </div>
            <p class="tv-agm-milestone">${escapeHtml(row.milestone)}</p>
            <div class="tv-agm-play-row">
              <button type="button" class="tv-agm-play-btn ${active && active.id === primarySession.video.id ? "is-active" : ""}" data-agm-vid="${escapeHtml(primarySession.video.id)}" title="${escapeHtml(primarySession.video.title)}">
                &#9654; Watch ${escapeHtml(primaryBtnLabel)}${primaryDur}
              </button>
              ${extraBtnsHtml}
            </div>
            <div class="tv-agm-card-foot">
              ${transcriptLink}
              ${letterLink}
              ${ytLink}
            </div>
          </article>
        `;
      })
      .join("");

    if (els.tvAgmMoreWrap) {
      if (shouldCapAgm) {
        els.tvAgmMoreWrap.hidden = false;
        els.tvAgmMoreWrap.innerHTML = `<button type="button" class="section-more-btn" id="tv-agm-show-all-btn">Show all ${filtered.length} filmed annual meetings (${filtered.length - displayRows.length} more) &darr;</button>`;
        const btn = els.tvAgmMoreWrap.querySelector("#tv-agm-show-all-btn");
        if (btn) btn.addEventListener("click", () => { state.agmShowAll = true; renderAgmVault(); });
      } else if (state.agmShowAll && !q && state.agmVaultDecade === "all" && filtered.length > 9) {
        els.tvAgmMoreWrap.hidden = false;
        els.tvAgmMoreWrap.innerHTML = `<button type="button" class="section-more-btn" id="tv-agm-collapse-btn">Show compact 9-year view &uarr;</button>`;
        const btn = els.tvAgmMoreWrap.querySelector("#tv-agm-collapse-btn");
        if (btn) btn.addEventListener("click", () => { state.agmShowAll = false; renderAgmVault(); });
      } else {
        els.tvAgmMoreWrap.hidden = true;
      }
    }

    els.tvAgmVaultGrid.querySelectorAll("[data-agm-vid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const vid = allItemsById.get(btn.dataset.agmVid);
        if (!vid || !vid.youtubeId) return;
        setTvSubTab("studio");
        selectVideoOnTv(vid, { autoPlay: true });
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function getSuperinvestorsVideos(invId) {
    const all = CATALOG.filter(
      (item) =>
        item.type === "video" &&
        item.youtubeId &&
        (item.tvChannel === "superinvestors" || (Array.isArray(item.investorIds) && item.investorIds.length > 0))
    );
    const filtered =
      !invId || invId === "all"
        ? all.filter((v) => v.tvChannel === "superinvestors")
        : all.filter((v) => Array.isArray(v.investorIds) && v.investorIds.includes(invId));
    return filtered.sort((a, b) => b.year - a.year || (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }

  function playSuperinvestorPlaylist(invId) {
    if (!invId || invId === "all") {
      streamAllSuperinvestors();
      return;
    }
    state.tvCustomVideo = null;
    state.tvMarathonId = `investor:${invId}`;
    state.tvChannel = "superinvestors";
    if (els.tvChannels) {
      els.tvChannels.querySelectorAll(".channel-btn").forEach((b) => {
        const active = b.dataset.channel === "superinvestors";
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
    }
    setTvSubTab("studio");
    rebuildTvQueue(false);
    tuneInAndPlay();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function streamAllSuperinvestors() {
    state.tvCustomVideo = null;
    state.tvMarathonId = null;
    state.tvChannel = "superinvestors";
    if (els.tvChannels) {
      els.tvChannels.querySelectorAll(".channel-btn").forEach((b) => {
        const active = b.dataset.channel === "superinvestors";
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
    }
    setTvSubTab("studio");
    rebuildTvQueue(false);
    tuneInAndPlay();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderSuperinvestorsVault() {
    if (!els.tvSiGrid || !els.tvSiInvestorPills) return;

    const allSiVideos = getSuperinvestorsVideos("all");
    const watchedCount = allSiVideos.filter((v) => isTvItemWatched(v.id)).length;
    if (els.tvSiProgressPill) {
      els.tvSiProgressPill.textContent = `${watchedCount} / ${allSiVideos.length} Watched`;
    }

    // Investor filter pills
    const pillsHtml = [
      `<button type="button" class="tv-si-pill ${state.tvSuperinvestorFilter === "all" ? "active" : ""}" data-si-inv="all" role="tab" aria-selected="${state.tvSuperinvestorFilter === "all"}">All Investors <span class="tv-si-pill-cnt">${allSiVideos.length}</span></button>`,
      ...SUPERINVESTORS_TV_META.map((inv) => {
        const vids = getSuperinvestorsVideos(inv.id);
        const active = state.tvSuperinvestorFilter === inv.id;
        return `<button type="button" class="tv-si-pill ${active ? "active" : ""}" data-si-inv="${escapeHtml(inv.id)}" role="tab" aria-selected="${active}">${escapeHtml(inv.name)} <span class="tv-si-pill-cnt">${vids.length}</span></button>`;
      })
    ].join("");
    els.tvSiInvestorPills.innerHTML = pillsHtml;

    els.tvSiInvestorPills.querySelectorAll("[data-si-inv]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tvSuperinvestorFilter = btn.dataset.siInv || "all";
        renderSuperinvestorsVault();
      });
    });

    // Selected investor spotlight card
    const selectedInv =
      state.tvSuperinvestorFilter !== "all"
        ? SUPERINVESTORS_TV_META.find((x) => x.id === state.tvSuperinvestorFilter)
        : null;

    if (els.tvSiSpotlight) {
      if (selectedInv) {
        const invVids = getSuperinvestorsVideos(selectedInv.id);
        const invWatched = invVids.filter((v) => isTvItemWatched(v.id)).length;
        els.tvSiSpotlight.hidden = false;
        els.tvSiSpotlight.innerHTML = `
          <div class="tv-si-spotlight-inner">
            <div class="tv-si-spotlight-copy">
              <div class="tv-si-spotlight-eyebrow">
                <span class="mono-tag">${escapeHtml(selectedInv.firm.toUpperCase())}</span>
                <span class="tv-si-spotlight-prog">${invWatched} / ${invVids.length} watched</span>
              </div>
              <h3 class="tv-si-spotlight-name">${escapeHtml(selectedInv.name)}</h3>
              <p class="tv-si-spotlight-role">${escapeHtml(selectedInv.role)}</p>
              <p class="tv-si-spotlight-note"><strong>Buffett &amp; Munger Lineage:</strong> ${escapeHtml(selectedInv.buffettConnection)}</p>
              <p class="tv-si-spotlight-note"><strong>Signature Edge:</strong> ${escapeHtml(selectedInv.signatureEdge)}</p>
            </div>
            <div class="tv-si-spotlight-actions">
              <button type="button" class="btn-primary btn-sm" id="tv-si-play-inv-btn">&#9654; Play All ${invVids.length} by ${escapeHtml(selectedInv.name)}</button>
            </div>
          </div>
        `;
        const playInvBtn = document.getElementById("tv-si-play-inv-btn");
        if (playInvBtn) {
          playInvBtn.addEventListener("click", () => playSuperinvestorPlaylist(selectedInv.id));
        }
      } else {
        els.tvSiSpotlight.hidden = true;
        els.tvSiSpotlight.innerHTML = "";
      }
    }

    // Filter videos by selected investor + search query
    const q = (state.tvSuperinvestorQuery || "").trim().toLowerCase();
    const pool = getSuperinvestorsVideos(state.tvSuperinvestorFilter).filter((v) => {
      if (!q) return true;
      const hay = `${v.year} ${v.title} ${v.author} ${v.sourceName} ${(v.topics || []).join(" ")} ${v.summary || ""}`.toLowerCase();
      return hay.includes(q);
    });

    if (els.tvSiCountBadge) {
      els.tvSiCountBadge.textContent = `${pool.length} full broadcast${pool.length === 1 ? "" : "s"}`;
    }

    if (pool.length === 0) {
      els.tvSiGrid.innerHTML = `<div class="tv-queue-empty">No value investor interviews match &ldquo;${escapeHtml(state.tvSuperinvestorQuery.trim())}&rdquo;.</div>`;
      return;
    }

    const activeTv = getActiveTvItem();
    els.tvSiGrid.innerHTML = pool
      .map((vid) => {
        const watched = isTvItemWatched(vid.id);
        const isCurrent = activeTv && activeTv.id === vid.id;
        const topicsHtml = (vid.topics || [])
          .slice(0, 3)
          .map((t) => `<span class="tv-si-topic">${escapeHtml(t)}</span>`)
          .join("");
        return `
          <article class="tv-si-card ${watched ? "is-watched" : ""} ${isCurrent ? "is-playing" : ""}">
            <div class="tv-si-card-top">
              <div class="tv-si-card-badges">
                <span class="mono-tag">${vid.year}</span>
                <span class="tv-si-author-tag">${escapeHtml(vid.author)}</span>
              </div>
              <span class="tv-si-dur">${watched ? "✓ " : ""}${escapeHtml(vid.duration || "Full Interview")}</span>
            </div>
            <h3 class="tv-si-card-title">${escapeHtml(vid.title)}</h3>
            <p class="tv-si-card-source">${escapeHtml(vid.sourceName)}</p>
            <p class="tv-si-card-summary">${escapeHtml(vid.summary || "")}</p>
            <div class="tv-si-card-topics">${topicsHtml}</div>
            <div class="tv-si-card-actions">
              <button type="button" class="btn-primary btn-xs tv-si-watch-btn" data-si-vid="${escapeHtml(vid.id)}">
                ${isCurrent ? "&#9654; Now Playing" : "&#9654; Watch on Buffett TV"}
              </button>
              <a class="btn-outline btn-xs" href="${escapeHtml(vid.sourceUrl)}" target="_blank" rel="noopener noreferrer">YouTube &#8599;</a>
            </div>
          </article>
        `;
      })
      .join("");

    els.tvSiGrid.querySelectorAll("[data-si-vid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const vid = allItemsById.get(btn.dataset.siVid);
        if (!vid || !vid.youtubeId) return;
        setTvSubTab("studio");
        selectVideoOnTv(vid, { autoPlay: true });
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function renderTvCompanions(item) {
    if (!els.tvCompanionsGrid || !item) return;
    const topics = new Set(item.topics || []);

    // 1. Closest non-video primary entry (letter, transcript, speech, article)
    const primaryPool = CATALOG.filter((c) => c.type !== "video");
    let bestPrimary = primaryPool.find((c) => c.type === "letter" && c.year === item.year);
    if (!bestPrimary) {
      bestPrimary = [...primaryPool].sort((a, b) => {
        const aTopic = (a.topics || []).filter((t) => topics.has(t)).length;
        const bTopic = (b.topics || []).filter((t) => topics.has(t)).length;
        return Math.abs(a.year - item.year) - Math.abs(b.year - item.year) || bTopic - aTopic;
      })[0];
    }

    // 2. Closest Case Study by year & topic overlap
    const bestCase = [...CASE_STUDIES].sort((a, b) => {
      const aMatch = (a.topics || []).some((t) => topics.has(t)) ? -8 : 0;
      const bMatch = (b.topics || []).some((t) => topics.has(t)) ? -8 : 0;
      return (Math.abs(a.year - item.year) + aMatch) - (Math.abs(b.year - item.year) + bMatch);
    })[0];

    // 3. Matching Macro Regime (by year range) or Thematic Dossier (by topic)
    const bestRegime =
      REGIMES.find((r) => item.year >= r.startYear && item.year <= r.endYear) ||
      REGIMES[REGIMES.length - 1];

    const cards = [];
    if (bestPrimary) {
      cards.push(`
        <a class="tv-companion-card" href="${escapeHtml(bestPrimary.sourceUrl)}" target="_blank" rel="noopener noreferrer">
          <span class="tv-companion-kind">${escapeHtml(bestPrimary.type)} &middot; ${bestPrimary.year}</span>
          <span class="tv-companion-title">${escapeHtml(bestPrimary.title)}</span>
          <span class="tv-companion-meta">${escapeHtml(bestPrimary.sourceName)} &#8599;</span>
        </a>
      `);
    }
    if (bestCase) {
      const ARCHETYPE_LABELS = {
        moat: "Economic Moat",
        value: "Deep Value",
        turnaround: "Turnaround & Lesson",
        international: "International"
      };
      const archLabel = ARCHETYPE_LABELS[bestCase.archetype] || bestCase.archetype || "Landmark Deal";
      cards.push(`
        <button type="button" class="tv-companion-card" data-companion-case="${escapeHtml(bestCase.id)}">
          <span class="tv-companion-kind">Case Study &middot; ${bestCase.year}</span>
          <span class="tv-companion-title">${escapeHtml(bestCase.company)}</span>
          <span class="tv-companion-meta">${escapeHtml(archLabel)} &rarr;</span>
        </button>
      `);
    }
    if (bestRegime) {
      cards.push(`
        <button type="button" class="tv-companion-card" data-companion-regime="${escapeHtml(bestRegime.id)}">
          <span class="tv-companion-kind">Macro Era &middot; ${bestRegime.startYear}&ndash;${bestRegime.endYear}</span>
          <span class="tv-companion-title">${escapeHtml(bestRegime.title)}</span>
          <span class="tv-companion-meta">Open Macro Regime War Room &rarr;</span>
        </button>
      `);
    }

    els.tvCompanionsGrid.innerHTML = cards.join("");

    els.tvCompanionsGrid.querySelectorAll("[data-companion-case]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setCasesSubTab("cases");
        setActiveSection("cases");
        const target = document.querySelector(`.case-card[data-case-id="${btn.dataset.companionCase}"]`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });

    els.tvCompanionsGrid.querySelectorAll("[data-companion-regime]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeRegimeId = btn.dataset.companionRegime;
        setDossiersSubTab("regimes");
        setActiveSection("dossiers");
        renderRegimes();
      });
    });
  }

  function renderTvVideoNotes(item) {
    if (!els.tvVideoNotesList || !els.tvVideoNotesCount) return;
    const activeId = item ? item.id : null;
    const notesForVideo = (state.tvNotes || [])
      .filter((n) => n.videoId === activeId)
      .sort((a, b) => a.seconds - b.seconds);

    els.tvVideoNotesCount.textContent =
      notesForVideo.length === 1
        ? "1 note on this broadcast"
        : `${notesForVideo.length} notes on this broadcast`;

    if (notesForVideo.length === 0) {
      els.tvVideoNotesList.innerHTML = `
        <p class="tv-notes-empty">
          No timestamped notes on this broadcast yet. Click <strong>+ Note</strong> above while watching to pin a clickable timestamp to your Research Desk.
        </p>
      `;
      return;
    }

    els.tvVideoNotesList.innerHTML = notesForVideo
      .map(
        (n) => `
          <div class="tv-video-note-row">
            <button type="button" class="tv-note-ts-btn" data-jump-vid="${escapeHtml(n.videoId)}" data-jump-sec="${n.seconds}">
              ${formatTimestamp(n.seconds)}
            </button>
            <div class="tv-note-body">${escapeHtml(n.text)}</div>
            <button type="button" class="tv-note-del-btn" data-del-note="${escapeHtml(n.id)}" aria-label="Delete note">&times;</button>
          </div>
        `
      )
      .join("");

    els.tvVideoNotesList.querySelectorAll("[data-jump-vid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        jumpToVideoTimestamp(btn.dataset.jumpVid, Number(btn.dataset.jumpSec || 0));
      });
    });
    els.tvVideoNotesList.querySelectorAll("[data-del-note]").forEach((btn) => {
      btn.addEventListener("click", () => deleteVideoNote(btn.dataset.delNote));
    });
  }

  function renderDeskVideoNotes() {
    if (!els.deskVideoNotesWrap || !els.deskVideoNotesList || !els.deskVideoNotesCount) return;
    const allNotes = [...(state.tvNotes || [])].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    els.deskVideoNotesCount.textContent = `${allNotes.length} pinned`;
    if (allNotes.length === 0) {
      els.deskVideoNotesWrap.hidden = true;
      return;
    }
    els.deskVideoNotesWrap.hidden = false;
    els.deskVideoNotesList.innerHTML = allNotes
      .map(
        (n) => `
          <div class="tv-video-note-row">
            <button type="button" class="tv-note-ts-btn" data-desk-jump-vid="${escapeHtml(n.videoId)}" data-desk-jump-sec="${n.seconds}">
              ${formatTimestamp(n.seconds)}
            </button>
            <div class="tv-note-body">
              ${escapeHtml(n.text)}
              <span class="tv-note-video-ref">${n.year || ""} &middot; ${escapeHtml(n.videoTitle || n.videoId)}</span>
            </div>
            <button type="button" class="tv-note-del-btn" data-desk-del-note="${escapeHtml(n.id)}" aria-label="Delete note">&times;</button>
          </div>
        `
      )
      .join("");

    els.deskVideoNotesList.querySelectorAll("[data-desk-jump-vid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeDrawer();
        jumpToVideoTimestamp(btn.dataset.deskJumpVid, Number(btn.dataset.deskJumpSec || 0));
      });
    });
    els.deskVideoNotesList.querySelectorAll("[data-desk-del-note]").forEach((btn) => {
      btn.addEventListener("click", () => deleteVideoNote(btn.dataset.deskDelNote));
    });
  }

  function openNoteComposer() {
    const item = getActiveTvItem();
    if (!item || !els.tvNoteComposer) return;
    let sec = 0;
    if (ytPlayer && typeof ytPlayer.getCurrentTime === "function") {
      try {
        sec = Math.floor(ytPlayer.getCurrentTime() || 0);
      } catch {
        sec = 0;
      }
    }
    if (!sec) sec = getResumeSeconds(item.id);
    state.tvNoteDraftSec = sec;
    if (els.tvNoteTimeBadge) els.tvNoteTimeBadge.textContent = `AT ${formatTimestamp(sec)}`;
    els.tvNoteComposer.hidden = false;
    if (els.tvNoteInput) els.tvNoteInput.focus();
  }

  function saveCurrentVideoNote(e) {
    if (e) e.preventDefault();
    const item = getActiveTvItem();
    const text = (els.tvNoteInput ? els.tvNoteInput.value : "").trim();
    if (!item || !text) return;

    state.tvNotes.push({
      id: `vnote-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      videoId: item.id,
      videoTitle: item.title,
      year: item.year,
      seconds: state.tvNoteDraftSec || 0,
      text,
      createdAt: Date.now()
    });
    saveTvNotes();

    if (els.tvNoteInput) els.tvNoteInput.value = "";
    if (els.tvNoteComposer) els.tvNoteComposer.hidden = true;
    renderTvVideoNotes(item);
    renderDeskVideoNotes();
    renderNotebookPanel();
  }

  function deleteVideoNote(noteId) {
    state.tvNotes = (state.tvNotes || []).filter((n) => n.id !== noteId);
    saveTvNotes();
    renderTvVideoNotes(getActiveTvItem());
    renderDeskVideoNotes();
    renderNotebookPanel();
  }

  function jumpToVideoTimestamp(itemId, seconds) {
    const item = allItemsById.get(itemId);
    if (!item || !item.youtubeId) return;
    const active = getActiveTvItem();
    setActiveSection("buffett-tv");
    if (active && active.id === item.id && state.tvTunedIn && ytPlayer && typeof ytPlayer.seekTo === "function") {
      try {
        ytPlayer.seekTo(seconds, true);
        ytPlayer.playVideo();
        return;
      } catch {
        // Fallback to reload with startSeconds
      }
    }
    selectVideoOnTv(item, { autoPlay: true, startSeconds: seconds });
  }

  function toggleActiveVideoWatched() {
    const item = getActiveTvItem();
    if (!item) return;
    const currentlyWatched = isTvItemWatched(item.id);
    recordCurrentPlaybackProgress(!currentlyWatched);
    updateTvNowPlayingUi();
    renderMarathons();
    renderAgmVault();
    renderSuperinvestorsVault();
    renderDojoScorecard();
    updateDailyTriggerUi();
  }

  function rebuildTvQueue(syncToYear) {
    const allVideos = CATALOG.filter((item) => item.type === "video" && item.youtubeId);
    let pool = [];

    if (state.tvMarathonId === "all-agms-chronological") {
      pool = getChronologicalAgmPlaylist();
    } else if (state.tvMarathonId && state.tvMarathonId.startsWith("investor:")) {
      const invId = state.tvMarathonId.slice("investor:".length);
      pool = allVideos
        .filter((v) => Array.isArray(v.investorIds) && v.investorIds.includes(invId))
        .sort((a, b) => b.year - a.year || (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    } else if (state.tvMarathonId) {
      const m = MARATHONS.find((x) => x.id === state.tvMarathonId);
      if (m) {
        pool = m.videoIds.map((id) => allItemsById.get(id)).filter((v) => v && v.youtubeId);
      }
    } else {
      pool =
        state.tvChannel === "all"
          ? allVideos.filter((v) => v.tvChannel !== "superinvestors")
          : allVideos.filter((v) => v.tvChannel === state.tvChannel);
      // Default reverse-chronological broadcast order (2026 down to 1985), preserving featured order within a year
      pool.sort((a, b) => b.year - a.year || (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    if (pool.length === 0) pool = [...allVideos];

    state.tvSyncNote = "";

    if (state.selectedYear !== null && !state.tvMarathonId) {
      const exact = pool.filter((v) => v.year === state.selectedYear);
      if (exact.length > 0) {
        const rest = pool.filter((v) => v.year !== state.selectedYear);
        pool = [...exact, ...rest];
        state.tvSyncNote = `Synced to ${state.selectedYear}`;
      } else {
        pool.sort((a, b) => Math.abs(a.year - state.selectedYear) - Math.abs(b.year - state.selectedYear));
        state.tvSyncNote = `Nearest Era to ${state.selectedYear}`;
      }
    }

    if (state.tvShuffle && !syncToYear) {
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
    }

    state.tvQueue = pool;
    state.tvIndex = 0;

    renderTvQueue();
    updateTvNowPlayingUi();

    if (state.tvTunedIn && state.tvQueue.length > 0) {
      playCurrentTvItem();
    }
  }

  function getActiveTvItem() {
    if (state.tvCustomVideo) return state.tvCustomVideo;
    return state.tvQueue[state.tvIndex] || null;
  }

  function renderTvQueue() {
    const active = getActiveTvItem();
    const q = (state.tvQueueQuery || "").trim().toLowerCase();

    const entries = state.tvQueue
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        if (state.tvUnwatchedOnly && isTvItemWatched(item.id)) return false;
        if (!q) return true;
        const hay = `${item.year} ${item.title} ${item.author} ${item.sourceName} ${(item.topics || []).join(" ")} ${item.summary || ""}`.toLowerCase();
        return hay.includes(q);
      });

    const filtered = Boolean(q || state.tvUnwatchedOnly);
    els.tvQueueCount.textContent = filtered
      ? `${entries.length} / ${state.tvQueue.length} videos`
      : `${state.tvQueue.length} videos · ∞ loop`;

    renderContinueWatchingBanner();

    if (entries.length === 0) {
      els.tvQueueList.innerHTML = `
        <div class="tv-queue-empty">
          ${
            state.tvUnwatchedOnly && !q
              ? "Every video in this channel is marked watched!"
              : `No broadcasts match &ldquo;${escapeHtml(state.tvQueueQuery.trim())}&rdquo; in this channel.`
          }
        </div>
      `;
      return;
    }

    els.tvQueueList.innerHTML = entries
      .map(({ item, idx }) => {
        const isCurrent = active && active.id === item.id;
        const prog = getTvItemProgress(item.id);
        const watched = Boolean(prog && prog.watched);
        const pct = prog && prog.duration > 0 && !watched
          ? Math.min(98, Math.round((prog.time / prog.duration) * 100))
          : 0;
        const checkHtml = watched ? `<span class="tv-watched-check" title="Watched">&#10003;</span>` : "";
        const progHtml =
          pct >= 3
            ? `<span class="tv-queue-progress-bar"><span class="tv-queue-progress-fill" style="width:${pct}%"></span></span>`
            : "";
        return `
          <button type="button" class="tv-queue-item ${isCurrent ? "active" : ""} ${watched ? "is-watched" : ""}" data-tv-index="${idx}" role="listitem">
            <span class="tv-queue-year">${item.year}</span>
            <span>
              <span class="tv-queue-item-title">${checkHtml}${escapeHtml(item.title)}</span>
              <span class="tv-queue-item-sub">${escapeHtml(item.author)} &middot; ${escapeHtml(item.sourceName)}</span>
              ${progHtml}
            </span>
            <span class="tv-queue-dur">${escapeHtml(item.duration || "Video")}</span>
          </button>
        `;
      })
      .join("");

    els.tvQueueList.querySelectorAll(".tv-queue-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tvCustomVideo = null;
        state.tvIndex = Number(btn.dataset.tvIndex);
        tuneInAndPlay();
      });
    });
  }

  function updateTvNowPlayingUi() {
    const item = getActiveTvItem();
    if (!item) return;

    els.tvFacadeChannel.textContent = `${getChannelLabel(state.tvChannel)} · INFINITE LOOP`;
    els.tvFacadeTitle.textContent = item.title;
    els.tvNowYear.textContent = String(item.year);
    els.tvNowAuthor.textContent = item.author;
    els.tvNowTitle.textContent = item.title;
    els.tvNowSource.textContent = `Source: ${item.sourceName}`;
    els.tvMiniTitle.textContent = `${item.year} · ${item.title}`;

    if (els.tvRadioTitle) els.tvRadioTitle.textContent = item.title;
    if (els.tvRadioSub) {
      els.tvRadioSub.textContent = `${item.year} · ${item.author} · ${item.sourceName} · ${state.tvSpeed}× speed`;
    }

    if (state.tvSyncNote) {
      els.tvSyncNote.textContent = state.tvSyncNote;
      els.tvSyncNote.hidden = false;
    } else {
      els.tvSyncNote.hidden = true;
    }

    const resumeSec = getResumeSeconds(item.id);
    if (els.tvResumeBadge) {
      if (resumeSec > 0) {
        els.tvResumeBadge.textContent = `Resume @ ${formatTimestamp(resumeSec)}`;
        els.tvResumeBadge.hidden = false;
      } else {
        els.tvResumeBadge.hidden = true;
      }
    }

    if (els.tvWatchedBtn) {
      const watched = isTvItemWatched(item.id);
      els.tvWatchedBtn.setAttribute("aria-pressed", String(watched));
      els.tvWatchedBtn.textContent = watched ? "✓ Watched" : "✓ Mark Watched";
    }

    updateMediaSession(item);
    renderTvQueue();
    renderTvCompanions(item);
    renderTvVideoNotes(item);
    renderAgmVault();
  }

  function loadYouTubeApi() {
    if (ytApiLoaded) return;
    ytApiLoaded = true;

    window.onYouTubeIframeAPIReady = function () {
      ytApiReady = true;
      if (pendingPlayVideoId) {
        const vid = pendingPlayVideoId;
        const startSec = pendingStartSeconds || 0;
        pendingPlayVideoId = null;
        pendingStartSeconds = 0;
        createOrLoadYtPlayer(vid, startSec);
      }
    };

    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    document.head.appendChild(tag);
  }

  function createOrLoadYtPlayer(videoId, startSeconds = 0) {
    const startSec = Math.max(0, Math.floor(startSeconds || 0));
    if (!ytApiReady || !window.YT || !window.YT.Player) {
      pendingPlayVideoId = videoId;
      pendingStartSeconds = startSec;
      loadYouTubeApi();
      return;
    }

    if (ytPlayer && typeof ytPlayer.loadVideoById === "function") {
      ytPlayer.loadVideoById({ videoId, startSeconds: startSec });
      applyTvPlaybackRate();
      return;
    }

    ytPlayer = new window.YT.Player("yt-player-mount", {
      host: "https://www.youtube-nocookie.com",
      videoId,
      playerVars: {
        autoplay: 1,
        start: startSec,
        rel: 0,
        modestbranding: 1,
        playsinline: 1
      },
      events: {
        onReady: (e) => {
          applyTvPlaybackRate();
          e.target.playVideo();
        },
        onStateChange: (e) => {
          if (e.data === window.YT.PlayerState.PLAYING) {
            state.tvIsPlaying = true;
            state.tvErrorStreak = 0;
            els.miniToggleBtn.textContent = "Pause";
            if (els.tvRadioToggleBtn) els.tvRadioToggleBtn.textContent = "Pause Audio";
            applyTvPlaybackRate();
            startYtProgressPolling();
          } else if (e.data === window.YT.PlayerState.PAUSED) {
            state.tvIsPlaying = false;
            els.miniToggleBtn.textContent = "Play";
            if (els.tvRadioToggleBtn) els.tvRadioToggleBtn.textContent = "Resume Audio";
            recordCurrentPlaybackProgress();
            stopYtProgressPolling();
          } else if (e.data === window.YT.PlayerState.ENDED) {
            stopYtProgressPolling();
            recordCurrentPlaybackProgress(true);
            renderMarathons();
            // Infinite continuous playback: seamlessly advance to next episode
            advanceTv(1);
          }
        },
        onError: () => {
          stopYtProgressPolling();
          // Graceful auto-skip if a video's embed status changes
          state.tvErrorStreak += 1;
          if (state.tvErrorStreak < state.tvQueue.length) {
            advanceTv(1);
          }
        }
      }
    });
  }

  function playCurrentTvItem(explicitStartSeconds) {
    const item = getActiveTvItem();
    if (!item || !item.youtubeId) return;
    const startSec =
      typeof explicitStartSeconds === "number"
        ? explicitStartSeconds
        : getResumeSeconds(item.id);
    updateTvNowPlayingUi();
    createOrLoadYtPlayer(item.youtubeId, startSec);
  }

  function tuneInAndPlay(explicitStartSeconds) {
    state.tvTunedIn = true;
    els.tvFacade.hidden = true;
    syncTvBackgroundDocking();
    playCurrentTvItem(explicitStartSeconds);
  }

  function selectVideoOnTv(item, opts = {}) {
    if (!item || !item.youtubeId) return;
    const queueIdx = state.tvQueue.findIndex((q) => q.id === item.id);
    if (queueIdx !== -1) {
      state.tvCustomVideo = null;
      state.tvIndex = queueIdx;
    } else {
      state.tvCustomVideo = item;
    }
    if (opts.autoPlay) {
      tuneInAndPlay(opts.startSeconds);
    } else {
      updateTvNowPlayingUi();
    }
  }

  function playSpecificVideoOnTv(item, explicitStartSeconds) {
    if (!item || !item.youtubeId) return;
    state.tvSubTab = "studio";
    setActiveSection("buffett-tv");
    selectVideoOnTv(item, { autoPlay: true, startSeconds: explicitStartSeconds });
  }

  function advanceTv(delta) {
    if (state.tvQueue.length === 0) return;
    state.tvCustomVideo = null;
    if (state.tvShuffle && delta > 0 && state.tvQueue.length > 1) {
      let nextIdx = state.tvIndex;
      while (nextIdx === state.tvIndex) {
        nextIdx = Math.floor(Math.random() * state.tvQueue.length);
      }
      state.tvIndex = nextIdx;
    } else {
      state.tvIndex = (state.tvIndex + delta + state.tvQueue.length) % state.tvQueue.length;
    }
    if (state.tvTunedIn) {
      playCurrentTvItem();
    } else {
      updateTvNowPlayingUi();
    }
  }

  function setupMiniPlayerObserver() {
    if (!("IntersectionObserver" in window)) return;
    const target = els.tvDeck || els.tvSection;
    if (!target) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const showMini =
          state.tvTunedIn &&
          (state.activeSection !== "buffett-tv" || state.tvSubTab !== "studio" || !entry.isIntersecting);
        if (els.tvMiniBar) els.tvMiniBar.hidden = !showMini;
      },
      { threshold: 0.15 }
    );
    observer.observe(target);
  }

  /* ========================================================================
     The Complete Archive Catalog (Filtering + Grid / Ledger Rendering)
     ======================================================================== */
  function getFilteredCatalog() {
    const q = state.searchQuery.trim().toLowerCase();

    return CATALOG.filter((item) => {
      if (state.selectedYear !== null && item.year !== state.selectedYear) return false;
      if (state.typeFilter !== "all" && item.type !== state.typeFilter) return false;

      if (state.authorFilter !== "all") {
        const matchesAuthor = item.author === state.authorFilter || item.author === "Both";
        if (!matchesAuthor) return false;
      }

      if (state.topicFilter !== "all") {
        if (!item.topics || !item.topics.includes(state.topicFilter)) return false;
      }

      if (q) {
        const haystack = [
          item.title,
          item.author,
          item.type,
          String(item.year),
          item.summary,
          item.sourceName,
          ...(item.topics || [])
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }

  function hasActiveFilters() {
    return (
      state.selectedYear !== null ||
      state.searchQuery.trim() !== "" ||
      state.typeFilter !== "all" ||
      state.authorFilter !== "all" ||
      state.topicFilter !== "all"
    );
  }

  function renderCatalog() {
    const filtered = getFilteredCatalog();
    const visible = filtered.slice(0, state.visibleLimit);

    const yearLabel = state.selectedYear ? ` in ${state.selectedYear}` : " across 1951–2026";
    els.catalogResultsMeta.textContent = `Showing ${visible.length} of ${filtered.length} archived ${
      filtered.length === 1 ? "entry" : "entries"
    }${yearLabel}`;
    els.resetFiltersBtn.hidden = !hasActiveFilters();

    const isLedger = state.viewMode === "ledger";
    els.catalogGrid.hidden = isLedger;
    els.catalogLedgerWrap.hidden = !isLedger;

    if (filtered.length === 0) {
      const emptyHtml = `
        <div class="empty-state">
          <h3>No archived works match those filters</h3>
          <p>Try clearing a topic filter, switching back to All Years, or broadening your search term.</p>
          <button type="button" class="btn-outline" id="empty-reset-btn">Reset All Filters</button>
        </div>
      `;
      if (isLedger) {
        els.catalogLedgerBody.innerHTML = `<tr><td colspan="6">${emptyHtml}</td></tr>`;
      } else {
        els.catalogGrid.innerHTML = emptyHtml;
      }
      const emptyBtn = document.getElementById("empty-reset-btn");
      if (emptyBtn) emptyBtn.addEventListener("click", resetAllFilters);
      els.catalogPagination.hidden = true;
      return;
    }

    if (!isLedger) {
      els.catalogGrid.innerHTML = visible
        .map((item) => {
          const isSaved = state.bookmarks.has(item.id);
          const actionHtml = item.youtubeId
            ? `<button type="button" class="card-action" data-play-id="${escapeHtml(item.id)}">Play on Buffett TV &#9654;</button>`
            : `<a href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="card-action">Read at Source &#8599;</a>`;

          return `
            <article class="archive-card">
              <div>
                <div class="card-top">
                  <div class="card-badges">
                    <span class="mono-tag">${item.year}</span>
                    <span class="type-pill" data-type="${escapeHtml(item.type)}">${escapeHtml(item.type)}</span>
                  </div>
                  <button type="button" class="bookmark-btn ${isSaved ? "saved" : ""}" data-bookmark-id="${escapeHtml(item.id)}" aria-label="${
            isSaved ? "Remove from Saved List" : "Save to Reading List"
          }" title="${isSaved ? "Saved" : "Save to Reading List"}">
                    ${bookmarkSvg(isSaved)}
                  </button>
                </div>
                <p class="card-author">${escapeHtml(item.author)}</p>
                <h3 class="card-title">${escapeHtml(item.title)}</h3>
                <p class="card-summary">${escapeHtml(item.summary)}</p>
              </div>
              <div class="card-footer">
                <span class="card-source" title="${escapeHtml(item.sourceName)}">${escapeHtml(item.sourceName)}</span>
                ${actionHtml}
              </div>
            </article>
          `;
        })
        .join("");
    } else {
      els.catalogLedgerBody.innerHTML = visible
        .map((item) => {
          const actionHtml = item.youtubeId
            ? `<button type="button" class="card-action" data-play-id="${escapeHtml(item.id)}">Play &#9654;</button>`
            : `<a href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="card-action">Source &#8599;</a>`;

          return `
            <tr>
              <td><span class="mono-tag">${item.year}</span></td>
              <td><span class="type-pill" data-type="${escapeHtml(item.type)}">${escapeHtml(item.type)}</span></td>
              <td>
                <span class="ledger-title">${escapeHtml(item.title)}</span>
                <span class="ledger-summary">${escapeHtml(item.summary)}</span>
              </td>
              <td>${escapeHtml(item.author)}</td>
              <td><span class="card-source">${escapeHtml(item.sourceName)}</span></td>
              <td>${actionHtml}</td>
            </tr>
          `;
        })
        .join("");
    }

    // Bind dynamic card actions
    const container = isLedger ? els.catalogLedgerBody : els.catalogGrid;
    container.querySelectorAll("[data-play-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = allItemsById.get(btn.dataset.playId);
        if (item) playSpecificVideoOnTv(item);
      });
    });

    container.querySelectorAll("[data-bookmark-id]").forEach((btn) => {
      btn.addEventListener("click", () => toggleBookmark(btn.dataset.bookmarkId));
    });

    // Pagination button
    if (filtered.length > state.visibleLimit) {
      const remaining = filtered.length - state.visibleLimit;
      els.loadMoreBtn.textContent = `Show More (${remaining} remaining)`;
      els.catalogPagination.hidden = false;
    } else {
      els.catalogPagination.hidden = true;
    }
  }

  function resetAllFilters() {
    state.searchQuery = "";
    state.typeFilter = "all";
    state.authorFilter = "all";
    state.topicFilter = "all";
    state.visibleLimit = 18;
    els.globalSearch.value = "";
    els.searchClearBtn.hidden = true;

    els.typeTabs.querySelectorAll(".filter-tab").forEach((b) => {
      const active = b.dataset.type === "all";
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    els.speakerToggle.querySelectorAll(".seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.author === "all");
    });
    els.topicChips.querySelectorAll(".topic-chip").forEach((b) => {
      b.classList.toggle("active", b.dataset.topic === "all");
    });

    setSelectedYear(null);
  }

  /* ========================================================================
     Essential Books Shelf (CSS Clothbound Typographic Covers)
     ======================================================================== */
  function renderBooksShelf() {
    const books = CATALOG.filter((item) => {
      if (item.type !== "book") return false;
      if (state.bookShelfFilter === "all") return true;
      return item.bookShelf === state.bookShelfFilter;
    });
    const shouldCap = !state.booksShowAll && state.bookShelfFilter === "all" && state.selectedYear === null && books.length > 12;
    const shownBooks = shouldCap ? books.slice(0, 12) : books;

    els.booksGrid.innerHTML = shownBooks
      .map((book) => {
        const isSaved = state.bookmarks.has(book.id);
        const yearMatch = state.selectedYear !== null && book.year === state.selectedYear;
        return `
          <article class="book-card" style="${yearMatch ? "border-color: var(--accent-brass);" : ""}">
            <div class="book-cover" data-cover="${escapeHtml(book.coverTheme || "forest")}">
              <span class="book-cover-year">${book.year}</span>
              <h3 class="book-cover-title">${escapeHtml(book.title)}</h3>
              <span class="book-cover-author">${escapeHtml(book.publisher || book.author)}</span>
            </div>
            <p class="book-meta-summary">${escapeHtml(book.summary)}</p>
            <div class="book-meta-footer">
              <button type="button" class="bookmark-btn ${isSaved ? "saved" : ""}" data-bookmark-id="${escapeHtml(book.id)}" aria-label="Save book">
                ${bookmarkSvg(isSaved)}
              </button>
              <a href="${escapeHtml(book.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="card-action">
                ${escapeHtml(book.sourceName)} &#8599;
              </a>
            </div>
          </article>
        `;
      })
      .join("");

    els.booksGrid.querySelectorAll("[data-bookmark-id]").forEach((btn) => {
      btn.addEventListener("click", () => toggleBookmark(btn.dataset.bookmarkId));
    });

    if (els.booksMoreWrap) {
      if (shouldCap) {
        els.booksMoreWrap.hidden = false;
        els.booksMoreWrap.innerHTML = `<button type="button" class="section-more-btn" id="books-show-all-btn">Show all ${books.length} books (${books.length - shownBooks.length} more) &darr;</button>`;
        const btn = els.booksMoreWrap.querySelector("#books-show-all-btn");
        if (btn) btn.addEventListener("click", () => { state.booksShowAll = true; renderBooksShelf(); });
      } else if (state.booksShowAll && state.bookShelfFilter === "all" && state.selectedYear === null && books.length > 12) {
        els.booksMoreWrap.hidden = false;
        els.booksMoreWrap.innerHTML = `<button type="button" class="section-more-btn" id="books-collapse-btn">Show compact 12-book shelf &uarr;</button>`;
        const btn = els.booksMoreWrap.querySelector("#books-collapse-btn");
        if (btn) btn.addEventListener("click", () => { state.booksShowAll = false; renderBooksShelf(); });
      } else {
        els.booksMoreWrap.hidden = true;
      }
    }
  }

  /* ========================================================================
     Notable Disciples — Organized by Person
     ======================================================================== */
  function renderDisciples() {
    const visibleDisciples =
      state.discipleGroup === "all"
        ? DISCIPLES
        : DISCIPLES.filter((d) => d.group === state.discipleGroup);

    if (!visibleDisciples.some((d) => d.id === state.activeDiscipleId) && visibleDisciples.length > 0) {
      state.activeDiscipleId = visibleDisciples[0].id;
    }

    // Update subtle year note if a year is active
    if (state.selectedYear !== null) {
      const matchingDisciples = DISCIPLES.filter((d) =>
        d.works.some((w) => w.year === state.selectedYear)
      );
      els.disciplesYearNote.textContent =
        matchingDisciples.length > 0
          ? `Highlighting disciple works from ${state.selectedYear} (${matchingDisciples.map((d) => d.name).join(", ")}).`
          : `Showing full per-person library (no disciple works dated strictly ${state.selectedYear}).`;
    } else {
      els.disciplesYearNote.textContent =
        "Books, annual letters, videos, and essays from investors shaped by Buffett & Munger.";
    }

    // Render Person Directory
    els.disciplesDirectory.innerHTML = visibleDisciples.map((person) => {
      const isActive = person.id === state.activeDiscipleId;
      return `
        <button type="button" class="disciple-person-btn ${isActive ? "active" : ""}" data-disciple-id="${escapeHtml(
        person.id
      )}" role="tab" aria-selected="${isActive}">
          <span class="disciple-monogram" aria-hidden="true">${escapeHtml(person.initials)}</span>
          <span class="disciple-person-info">
            <span class="disciple-person-name">${escapeHtml(person.name)}</span>
            <span class="disciple-person-firm">${escapeHtml(person.firm)} &middot; ${person.works.length}</span>
          </span>
        </button>
      `;
    }).join("");

    els.disciplesDirectory.querySelectorAll(".disciple-person-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeDiscipleId = btn.dataset.discipleId;
        state.discipleMediaFilter = "all";
        renderDisciples();
      });
    });

    // Render Selected Person Dossier
    const person = visibleDisciples.find((d) => d.id === state.activeDiscipleId) || visibleDisciples[0];
    if (!person) return;

    const types = ["all", "book", "letter", "video", "article"];
    const filteredWorks =
      state.discipleMediaFilter === "all"
        ? person.works
        : person.works.filter((w) => w.type === state.discipleMediaFilter);

    const worksHtml =
      filteredWorks.length > 0
        ? filteredWorks
            .map((w) => {
              const isSaved = state.bookmarks.has(w.id);
              const yearMatch = state.selectedYear !== null && w.year === state.selectedYear;
              const actionHtml = w.youtubeId
                ? `<button type="button" class="card-action" data-disciple-play="${escapeHtml(w.id)}">Play on Buffett TV &#9654;</button>`
                : `<a href="${escapeHtml(w.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="card-action">Open Official Source &#8599;</a>`;

              return `
                <article class="disciple-work-card ${yearMatch ? "year-match" : ""}">
                  <div>
                    <div class="card-top">
                      <div class="card-badges">
                        <span class="mono-tag">${w.year}</span>
                        <span class="type-pill" data-type="${escapeHtml(w.type)}">${escapeHtml(w.type)}</span>
                      </div>
                      <button type="button" class="bookmark-btn ${isSaved ? "saved" : ""}" data-bookmark-id="${escapeHtml(
                w.id
              )}" aria-label="Save work">
                        ${bookmarkSvg(isSaved)}
                      </button>
                    </div>
                    <h4 class="card-title" style="margin-top:10px;">${escapeHtml(w.title)}</h4>
                    <p class="card-summary">${escapeHtml(w.summary)}</p>
                  </div>
                  <div class="card-footer">
                    <span class="card-source">${escapeHtml(w.sourceName)}</span>
                    ${actionHtml}
                  </div>
                </article>
              `;
            })
            .join("")
        : `<p class="section-note">No ${escapeHtml(state.discipleMediaFilter)} entries cataloged yet for ${escapeHtml(
            person.name
          )}.</p>`;

    els.discipleDossier.innerHTML = `
      <div class="dossier-header">
        <div class="dossier-identity">
          <div class="dossier-firm">${escapeHtml(person.firm)} &middot; ${escapeHtml(person.role)}</div>
          <h3 class="dossier-name">${escapeHtml(person.name)}</h3>
          <p class="dossier-bio">${escapeHtml(person.bio)}</p>
          <p class="dossier-connection"><strong>Buffett &amp; Munger Lineage:</strong> ${escapeHtml(person.connection)}</p>
        </div>
        <div class="dossier-tabs" role="tablist" aria-label="Filter disciple works by type">
          ${types
            .map(
              (t) => `
            <button type="button" class="filter-tab ${
              state.discipleMediaFilter === t ? "active" : ""
            }" data-disciple-type="${t}">
              ${t === "all" ? "All" : t.charAt(0).toUpperCase() + t.slice(1) + "s"}
            </button>
          `
            )
            .join("")}
        </div>
      </div>
      <div class="dossier-works-grid">${worksHtml}</div>
    `;

    els.discipleDossier.querySelectorAll("[data-disciple-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.discipleMediaFilter = btn.dataset.discipleType;
        renderDisciples();
      });
    });

    els.discipleDossier.querySelectorAll("[data-disciple-play]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = allItemsById.get(btn.dataset.disciplePlay);
        if (item) playSpecificVideoOnTv(item);
      });
    });

    els.discipleDossier.querySelectorAll("[data-bookmark-id]").forEach((btn) => {
      btn.addEventListener("click", () => toggleBookmark(btn.dataset.bookmarkId));
    });
  }

  /* ========================================================================
     Personal Research Desk Drawer (Bookmarks, Study Notes & Portable Backup)
     ======================================================================== */
  function toggleBookmark(id) {
    if (state.bookmarks.has(id)) {
      state.bookmarks.delete(id);
    } else {
      state.bookmarks.add(id);
    }
    saveBookmarks();
    updateBookmarkUi();
    renderCatalog();
    renderDossiers();
    renderRegimes();
    renderBooksShelf();
    renderDisciples();
  }

  function setDrawerTab(tabName) {
    state.drawerTab = tabName === "notebook" ? "notebook" : "saved";
    if (els.drawerBody) els.drawerBody.hidden = state.drawerTab !== "saved";
    if (els.drawerNotebook) els.drawerNotebook.hidden = state.drawerTab !== "notebook";
    if (els.drawerTabs) {
      els.drawerTabs.querySelectorAll(".drawer-tab").forEach((btn) => {
        const active = btn.dataset.drawerTab === state.drawerTab;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
      });
    }
    if (state.drawerTab === "notebook") {
      renderNotebookPanel();
    }
  }

  function countWords(text) {
    const cleaned = String(text || "").trim();
    return cleaned ? cleaned.split(/\s+/).length : 0;
  }

  function renderNotebookPanel() {
    if (els.studyNotesInput && els.studyNotesInput.value !== state.studyNotes) {
      els.studyNotesInput.value = state.studyNotes;
    }
    if (els.studyNotesStatus) {
      const words = countWords(state.studyNotes);
      els.studyNotesStatus.textContent = `${words} ${words === 1 ? "word" : "words"} · Auto-saved`;
    }
    if (els.deskSummary) {
      const scoredCount = Object.values(state.checklistAnswers || {}).filter(Boolean).length;
      const totalSessions = STUDY_PATHS.reduce((sum, t) => sum + t.steps.length, 0);
      const totalCards = FLASHCARD_BANK.length || (MISJUDGMENT_25.length + GLOSSARY.length + CASE_STUDIES.length + MAXIMS.length);
      const watchedVideos = Object.values(state.tvProgress || {}).filter((p) => p && p.watched).length;
      const simStats = computeSimulatorStats();
      const memoCount = (state.memos || []).length;
      const dailyStats = computeDailyStreak(state.dailyBriefing);
      els.deskSummary.innerHTML = `
        <div class="desk-stat">
          <span class="desk-stat-num">${state.bookmarks.size}</span>
          <span class="desk-stat-lbl">Saved Works</span>
        </div>
        <div class="desk-stat">
          <span class="desk-stat-num">${state.completedStudySteps.size}/${totalSessions}</span>
          <span class="desk-stat-lbl">Study Sessions</span>
        </div>
        <div class="desk-stat">
          <span class="desk-stat-num">${state.masteredCards.size}/${totalCards}</span>
          <span class="desk-stat-lbl">Cards Mastered</span>
        </div>
        <div class="desk-stat">
          <span class="desk-stat-num">${simStats.completed}/${simStats.total}${simStats.completed > 0 ? ` (${simStats.overallPct}%)` : ""}</span>
          <span class="desk-stat-lbl">Buffett's Chair</span>
        </div>
        <div class="desk-stat">
          <span class="desk-stat-num">${memoCount} / ${watchedVideos}</span>
          <span class="desk-stat-lbl">Memos / Watched</span>
        </div>
        <div class="desk-stat">
          <span class="desk-stat-num">${dailyStats.currentStreak}d (Best ${dailyStats.bestStreak}d)</span>
          <span class="desk-stat-lbl">Daily Streak · ${scoredCount} Checks</span>
        </div>
      `;
    }
    renderDeskVideoNotes();
  }

  function showDeskStatus(msg, isError = false) {
    if (!els.deskStatusMsg) return;
    els.deskStatusMsg.textContent = msg;
    els.deskStatusMsg.classList.toggle("is-error", Boolean(isError));
    els.deskStatusMsg.hidden = false;
  }

  function triggerFileDownload(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportMarkdownStudyPack() {
    const dateStr = new Date().toISOString().slice(0, 10);
    const totalCards = FLASHCARD_BANK.length;
    const watchedCount = Object.values(state.tvProgress || {}).filter((p) => p && p.watched).length;
    const simStats = computeSimulatorStats();
    const dailyStats = computeDailyStreak(state.dailyBriefing);
    const lines = [
      `# The Buffett & Munger Archive — Personal Study Notebook`,
      ``,
      `Exported: ${dateStr}`,
      `Archive URL: https://dipak8959.github.io/buffett-and-charlie/`,
      `Mastery Flashcards Completed: ${state.masteredCards.size} / ${totalCards}`,
      `Buffett TV Broadcasts Watched: ${watchedCount}`,
      `Sit in Buffett's Chair Simulator: ${simStats.completed} / ${simStats.total}${simStats.completed > 0 ? ` (${simStats.overallPct}% — ${simStats.rankLabel})` : ""}`,
      `Saved Investment Memos: ${(state.memos || []).length}`,
      `Today from Omaha Streak: ${dailyStats.currentStreak} days (Best: ${dailyStats.bestStreak} days · Total Days: ${dailyStats.totalDays})`,
      ``,
      `## Personal Study Notes`,
      ``,
      state.studyNotes.trim() ? state.studyNotes.trim() : "_No personal study notes written yet._",
      ``
    ];

    if (Array.isArray(state.memos) && state.memos.length > 0) {
      lines.push(`## Omaha Investment Memos (${state.memos.length})`, ``);
      state.memos.forEach((m) => {
        const v = computeMemoVerdict(m);
        lines.push(`### ${m.company || "Untitled"}${m.ticker ? ` (${m.ticker})` : ""} — ${v.label}`);
        if (m.model) lines.push(`- **Model:** ${m.model}`);
        if (m.moatNotes) lines.push(`- **Moat (${m.moatSource}):** ${m.moatNotes}`);
        if (m.price || m.iv) lines.push(`- **Valuation:** Price ${m.price || "—"} vs IV ${m.iv || "—"} (MoS ${m.mos || 0}%)`);
        if (m.premortem) lines.push(`- **Pre-Mortem:** ${m.premortem}`);
        lines.push(``);
      });
    }

    if (simStats.completed > 0) {
      lines.push(`## Sit in Buffett's Chair Decisions (${simStats.completed}/${simStats.total})`, ``);
      SIMULATOR.forEach((sc) => {
        const k = state.simAnswers[sc.id];
        if (!k) return;
        const opt = sc.options.find((o) => o.key === k);
        if (opt) {
          lines.push(`- **${sc.year} · ${sc.title}** (${sc.pillar}): Chose **${opt.key}** (${opt.points}/100) — _${opt.label}_`);
        }
      });
      lines.push(``);
    }

    if (state.tvNotes && state.tvNotes.length > 0) {
      lines.push(`## Timestamped Broadcast Notes (${state.tvNotes.length})`, ``);
      state.tvNotes.forEach((n) => {
        const item = allItemsById.get(n.videoId);
        const link = item ? `${item.sourceUrl}&t=${n.seconds}s` : "";
        lines.push(`- **[${formatTimestamp(n.seconds)}] ${n.year || ""} ${n.videoTitle || n.videoId}**: ${n.text}${link ? ` (${link})` : ""}`);
      });
      lines.push(``);
    }

    lines.push(`## Saved Reading & Watch List (${state.bookmarks.size})`, ``);

    const savedItems = Array.from(state.bookmarks)
      .map((id) => allItemsById.get(id))
      .filter(Boolean);

    if (savedItems.length === 0) {
      lines.push(`_No saved bookmarks yet._`);
    } else {
      savedItems.forEach((item) => {
        lines.push(`- **${item.year} · [${item.type}] ${item.title}** (${item.author}) — ${item.sourceUrl}`);
      });
    }

    lines.push(``, `## Completed Guided Study Sessions (${state.completedStudySteps.size})`, ``);
    const completedLines = [];
    STUDY_PATHS.forEach((track) => {
      track.steps.forEach((step) => {
        if (state.completedStudySteps.has(studyStepKey(track.id, step.itemId))) {
          const item = allItemsById.get(step.itemId);
          completedLines.push(
            `- [x] **${track.code}: ${track.title}** — ${step.label}${item ? ` (${item.year}: ${item.sourceUrl})` : ""}`
          );
        }
      });
    });
    if (completedLines.length === 0) {
      lines.push(`_No guided study sessions checked off yet._`);
    } else {
      lines.push(...completedLines);
    }

    triggerFileDownload(
      `buffett-munger-study-notebook-${dateStr}.md`,
      lines.join("\n") + "\n",
      "text/markdown;charset=utf-8"
    );
    showDeskStatus("Exported Markdown study notebook (.md).");
  }

  function exportJsonBackup() {
    const dateStr = new Date().toISOString().slice(0, 10);
    const payload = {
      app: "buffett-and-munger-archive",
      version: 9,
      exportedAt: new Date().toISOString(),
      bookmarks: Array.from(state.bookmarks),
      completedStudySteps: Array.from(state.completedStudySteps),
      masteredCards: Array.from(state.masteredCards),
      checklistAnswers: state.checklistAnswers || {},
      studyNotes: state.studyNotes || "",
      tvProgress: state.tvProgress || {},
      tvNotes: state.tvNotes || [],
      simAnswers: state.simAnswers || {},
      memos: state.memos || [],
      dailyBriefing: state.dailyBriefing || { completedDates: [], lastCompleted: null, bestStreak: 0 },
      tdResults: state.tdResults || {},
      punchCard: state.punchCard || { punches: [], passes: [] },
      circleMap: state.circleMap || {},
      srsData: state.srsData || {},
      forensicResults: state.forensicResults || {},
      readingLog: state.readingLog || [],
      scuttlebuttData: state.scuttlebuttData || {},
      examHistory: state.examHistory || [],
      stressResults: state.stressResults || {},
      studiedModels: Array.from(state.studiedModels || []),
      studiedPrimers: Array.from(state.studiedPrimers || []),
      litQuizAnswers: state.litQuizAnswers || {},
      activityLog: state.activityLog || {},
      cmdRecentIds: state.cmdRecentIds || []
    };
    state.backupMeta.lastExportAt = Date.now();
    saveBackupMeta();
    updateBackupReminderUi();
    triggerFileDownload(
      `buffett-munger-archive-backup-${dateStr}.json`,
      JSON.stringify(payload, null, 2),
      "application/json;charset=utf-8"
    );
    showDeskStatus("Downloaded full local v9 JSON backup (all Dojo reps, 365-day activity, studied models & Punch Card included).");
  }

  function importJsonBackupText(rawText) {
    try {
      const data = JSON.parse(rawText);
      if (!data || typeof data !== "object") {
        throw new Error("Invalid backup object");
      }

      if (Array.isArray(data.bookmarks)) {
        const validBookmarks = data.bookmarks
          .filter((id) => typeof id === "string")
          .map((id) => resolveCanonicalItemId(id))
          .filter((id) => allItemsById.has(id));
        state.bookmarks = new Set(validBookmarks);
        saveBookmarks();
      }

      if (Array.isArray(data.completedStudySteps)) {
        const validSteps = data.completedStudySteps.filter((k) => typeof k === "string" && k.includes(":"));
        state.completedStudySteps = new Set(validSteps);
        saveStudyProgress();
      }

      if (Array.isArray(data.masteredCards)) {
        const validCardIds = new Set(FLASHCARD_BANK.map((c) => c.id));
        const restoredMastery = data.masteredCards.filter((id) => typeof id === "string" && validCardIds.has(id));
        state.masteredCards = new Set(restoredMastery);
        saveMasteryProgress();
      }

      if (data.checklistAnswers && typeof data.checklistAnswers === "object" && !Array.isArray(data.checklistAnswers)) {
        const cleaned = {};
        const allowedVals = new Set(["pass", "unsure", "fail", ""]);
        Object.entries(data.checklistAnswers).forEach(([k, v]) => {
          if (allowedVals.has(v)) cleaned[k] = v;
        });
        state.checklistAnswers = cleaned;
        saveChecklistAnswers();
      }

      if (typeof data.studyNotes === "string") {
        state.studyNotes = data.studyNotes;
        saveStudyNotes();
      }

      if (data.tvProgress && typeof data.tvProgress === "object" && !Array.isArray(data.tvProgress)) {
        const cleanedProg = {};
        Object.entries(data.tvProgress).forEach(([k, v]) => {
          const canonId = resolveCanonicalItemId(k);
          if (allItemsById.has(canonId) && v && typeof v === "object") {
            const nextEntry = {
              time: Math.max(0, Number(v.time) || 0),
              duration: Math.max(0, Number(v.duration) || 0),
              watched: Boolean(v.watched),
              updatedAt: Number(v.updatedAt) || Date.now()
            };
            const prev = cleanedProg[canonId];
            if (prev) {
              cleanedProg[canonId] = {
                time: Math.max(prev.time, nextEntry.time),
                duration: Math.max(prev.duration, nextEntry.duration),
                watched: prev.watched || nextEntry.watched,
                updatedAt: Math.max(prev.updatedAt, nextEntry.updatedAt)
              };
            } else {
              cleanedProg[canonId] = nextEntry;
            }
          }
        });
        state.tvProgress = cleanedProg;
        saveTvProgress();
      }

      if (Array.isArray(data.tvNotes)) {
        state.tvNotes = data.tvNotes
          .filter((n) => n && typeof n.videoId === "string" && typeof n.text === "string" && n.text.trim())
          .map((n) => ({
            id: typeof n.id === "string" ? n.id : `vnote-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            videoId: resolveCanonicalItemId(n.videoId),
            videoTitle: String(n.videoTitle || ""),
            year: Number(n.year) || 0,
            seconds: Math.max(0, Math.floor(Number(n.seconds) || 0)),
            text: n.text.trim(),
            createdAt: Number(n.createdAt) || Date.now()
          }));
        saveTvNotes();
      }

      if (data.simAnswers && typeof data.simAnswers === "object" && !Array.isArray(data.simAnswers)) {
        const validSimIds = new Map(SIMULATOR.map((s) => [s.id, new Set(s.options.map((o) => o.key))]));
        const cleanedSim = {};
        Object.entries(data.simAnswers).forEach(([k, v]) => {
          if (validSimIds.has(k) && validSimIds.get(k).has(v)) {
            cleanedSim[k] = v;
          }
        });
        state.simAnswers = cleanedSim;
        saveSimAnswers();
      }

      if (Array.isArray(data.memos) && data.memos.length > 0) {
        state.memos = data.memos
          .filter((m) => m && typeof m === "object")
          .map((m) => ({
            ...createBlankMemo(String(m.company || "Untitled Company")),
            id: typeof m.id === "string" ? m.id : `memo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            company: String(m.company || "Untitled Company"),
            ticker: String(m.ticker || ""),
            circle: ["inside", "edge", "too-hard"].includes(m.circle) ? m.circle : "inside",
            model: String(m.model || ""),
            moatRating: ["widening", "durable", "narrow"].includes(m.moatRating) ? m.moatRating : "durable",
            moatSource: String(m.moatSource || "Brand & Pricing Power"),
            moatNotes: String(m.moatNotes || ""),
            price: String(m.price || ""),
            iv: String(m.iv || ""),
            mos: Number(m.mos) || 0,
            valNotes: String(m.valNotes || ""),
            mgmtRating: ["owner", "capable", "redflag"].includes(m.mgmtRating) ? m.mgmtRating : "owner",
            action: ["fat-pitch", "watchlist", "pass"].includes(m.action) ? m.action : "watchlist",
            mgmtNotes: String(m.mgmtNotes || ""),
            biasNums: Array.isArray(m.biasNums) ? m.biasNums.map(Number).filter((n) => n >= 1 && n <= 25).slice(0, 3) : [],
            premortem: String(m.premortem || ""),
            updatedAt: Number(m.updatedAt) || Date.now()
          }));
        state.activeMemoId = state.memos[0]?.id || null;
        saveMemos();
      }

      if (data.dailyBriefing && typeof data.dailyBriefing === "object") {
        const validDates = Array.isArray(data.dailyBriefing.completedDates)
          ? data.dailyBriefing.completedDates.filter((d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d))
          : [];
        state.dailyBriefing = {
          completedDates: Array.from(new Set(validDates)),
          lastCompleted: typeof data.dailyBriefing.lastCompleted === "string" ? data.dailyBriefing.lastCompleted : null,
          bestStreak: Math.max(0, Number(data.dailyBriefing.bestStreak) || 0)
        };
        saveDailyBriefing();
      }

      if (data.tdResults && typeof data.tdResults === "object" && !Array.isArray(data.tdResults)) {
        const validTd = new Set(TEARDOWNS.map((t) => t.id));
        const cleanedTd = {};
        Object.entries(data.tdResults).forEach(([k, v]) => {
          if (validTd.has(k) && v && typeof v === "object") cleanedTd[k] = v;
        });
        state.tdResults = cleanedTd;
        saveTeardownResults();
      }

      if (data.punchCard && typeof data.punchCard === "object") {
        state.punchCard = {
          punches: Array.isArray(data.punchCard.punches) ? data.punchCard.punches.slice(0, 20) : [],
          passes: Array.isArray(data.punchCard.passes) ? data.punchCard.passes : []
        };
        savePunchCard();
      }

      if (data.circleMap && typeof data.circleMap === "object" && !Array.isArray(data.circleMap)) {
        const validSec = new Set(CIRCLE_SECTORS.map((s) => s.id));
        const cleanedCircle = {};
        Object.entries(data.circleMap).forEach(([k, v]) => {
          if (validSec.has(k) && v && typeof v === "object") {
            cleanedCircle[k] = {
              zone: ["inside", "edge", "toohard"].includes(v.zone) ? v.zone : "toohard",
              proof: String(v.proof || "")
            };
          }
        });
        state.circleMap = cleanedCircle;
        saveCircleMap();
      }

      if (data.srsData && typeof data.srsData === "object" && !Array.isArray(data.srsData)) {
        const validCardIds = new Set(FLASHCARD_BANK.map((c) => c.id));
        const cleanedSrs = {};
        Object.entries(data.srsData).forEach(([k, v]) => {
          if (validCardIds.has(k) && v && typeof v === "object") {
            cleanedSrs[k] = {
              ease: Math.max(1.3, Number(v.ease) || 2.5),
              interval: Math.max(0, Number(v.interval) || 1),
              reps: Math.max(0, Number(v.reps) || 0),
              lapses: Math.max(0, Number(v.lapses) || 0),
              due: Number(v.due) || Date.now(),
              lastReviewed: Number(v.lastReviewed) || Date.now()
            };
          }
        });
        state.srsData = cleanedSrs;
        saveSrsData();
      }
      migrateLegacyMasteryToSrs();

      if (data.forensicResults && typeof data.forensicResults === "object" && !Array.isArray(data.forensicResults)) {
        state.forensicResults = data.forensicResults;
        saveForensicResults();
      }
      if (Array.isArray(data.readingLog)) {
        state.readingLog = data.readingLog;
        saveReadingLog();
      }
      if (data.scuttlebuttData && typeof data.scuttlebuttData === "object" && !Array.isArray(data.scuttlebuttData)) {
        state.scuttlebuttData = data.scuttlebuttData;
        saveScuttlebuttData();
      }
      if (Array.isArray(data.examHistory)) {
        state.examHistory = data.examHistory;
        saveExamHistory();
      }
      if (data.stressResults && typeof data.stressResults === "object" && !Array.isArray(data.stressResults)) {
        state.stressResults = data.stressResults;
        saveStressResults();
      }
      if (Array.isArray(data.studiedModels)) {
        const validM = new Set(MENTAL_MODELS.map((m) => m.id));
        state.studiedModels = new Set(data.studiedModels.filter((id) => typeof id === "string" && validM.has(id)));
        saveStudiedModels();
      }
      if (Array.isArray(data.studiedPrimers)) {
        const validP = new Set(PRIMER_SECTORS.map((s) => s.id));
        state.studiedPrimers = new Set(data.studiedPrimers.filter((id) => typeof id === "string" && validP.has(id)));
        saveStudiedPrimers();
      }
      if (data.litQuizAnswers && typeof data.litQuizAnswers === "object" && !Array.isArray(data.litQuizAnswers)) {
        const validQ = new Set(
          FINANCIAL_LITERACY && Array.isArray(FINANCIAL_LITERACY.quiz) ? FINANCIAL_LITERACY.quiz.map((q) => q.id) : []
        );
        const cleanedQ = {};
        Object.entries(data.litQuizAnswers).forEach(([k, v]) => {
          if (validQ.has(k) && Number.isInteger(v) && v >= 0 && v <= 3) cleanedQ[k] = v;
        });
        state.litQuizAnswers = cleanedQ;
        saveLitQuizAnswers();
      }
      if (data.activityLog && typeof data.activityLog === "object" && !Array.isArray(data.activityLog)) {
        const cleanedAct = {};
        Object.entries(data.activityLog).forEach(([k, v]) => {
          if (/^\d{4}-\d{2}-\d{2}$/.test(k) && Number(v) > 0) cleanedAct[k] = Math.floor(Number(v));
        });
        state.activityLog = cleanedAct;
        saveActivityLog();
      }
      if (Array.isArray(data.cmdRecentIds)) {
        state.cmdRecentIds = data.cmdRecentIds.filter((x) => typeof x === "string").slice(0, 6);
        saveCmdRecent();
      }

      updateBookmarkUi();
      updateDailyTriggerUi();
      updateBackupReminderUi();
      renderCatalog();
      renderDossiers();
      renderRegimes();
      renderBooksShelf();
      renderDisciples();
      renderStudyPaths();
      renderChecklist();
      renderFlashcards();
      renderMarathons();
      renderSimulator();
      renderMemoBuilder();
      renderDojoScorecard();
      renderCircleOfCompetence();
      renderReadingLog();
      renderTeardownLab();
      renderPunchCardHub();
      renderSrsHub();
      renderScuttlebuttLab();
      renderMentalModels();
      renderCaseStudies();
      renderLitMastery();
      renderSectorPrimers();
      buildUniversalIndex();
      updateTvNowPlayingUi();
      renderNotebookPanel();
      showDeskStatus(
        `Restored ${state.bookmarks.size} bookmarks, ${Object.keys(state.tdResults).length} blind 10-Ks, ${Object.keys(state.forensicResults).length} forensics, ${state.punchCard.punches.length} punches, ${state.readingLog.length} 10-K logs & ${state.memos.length} memos.`
      );
    } catch {
      showDeskStatus("Could not restore JSON backup—please select a valid archive backup file.", true);
    }
  }

  function updateBookmarkUi() {
    els.bookmarkCount.textContent = String(state.bookmarks.size);
    if (els.drawerSavedCount) {
      els.drawerSavedCount.textContent = String(state.bookmarks.size);
    }
    renderNotebookPanel();

    if (state.bookmarks.size === 0) {
      els.drawerBody.innerHTML = `
        <p class="section-note" style="margin-top:12px;">
          Your reading &amp; watch list is empty. Click the bookmark icon on any letter, video, book, or disciple work to save it here.
        </p>
      `;
      return;
    }

    const items = Array.from(state.bookmarks)
      .map((id) => allItemsById.get(id))
      .filter(Boolean);

    els.drawerBody.innerHTML = items
      .map(
        (item) => `
      <div class="drawer-item">
        <div class="drawer-item-top">
          <div class="card-badges">
            <span class="mono-tag">${item.year}</span>
            <span class="type-pill" data-type="${escapeHtml(item.type)}">${escapeHtml(item.type)}</span>
          </div>
          <button type="button" class="link-btn" data-remove-bookmark="${escapeHtml(item.id)}">Remove</button>
        </div>
        <div class="drawer-item-title">${escapeHtml(item.title)}</div>
        <div class="card-footer" style="padding-top:8px;">
          <span class="card-source">${escapeHtml(item.author)}</span>
          ${
            item.youtubeId
              ? `<button type="button" class="card-action" data-drawer-play="${escapeHtml(item.id)}">Play &#9654;</button>`
              : `<a href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="card-action">Open &#8599;</a>`
          }
        </div>
      </div>
    `
      )
      .join("");

    els.drawerBody.querySelectorAll("[data-remove-bookmark]").forEach((btn) => {
      btn.addEventListener("click", () => toggleBookmark(btn.dataset.removeBookmark));
    });

    els.drawerBody.querySelectorAll("[data-drawer-play]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = allItemsById.get(btn.dataset.drawerPlay);
        closeDrawer();
        if (item) playSpecificVideoOnTv(item);
      });
    });
  }

  function openDrawer() {
    renderNotebookPanel();
    els.drawerBackdrop.hidden = false;
    els.readingDrawer.classList.add("open");
    els.readingDrawer.setAttribute("aria-hidden", "false");
    els.readingListBtn.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    els.drawerBackdrop.hidden = true;
    els.readingDrawer.classList.remove("open");
    els.readingDrawer.setAttribute("aria-hidden", "true");
    els.readingListBtn.setAttribute("aria-expanded", "false");
  }

  /* ========================================================================
     Guided Study Paths (Curated Curricula + LocalStorage Progress)
     ======================================================================== */
  function studyStepKey(trackId, itemId) {
    return `${trackId}:${itemId}`;
  }

  function renderStudyPaths() {
    if (!els.studyTrackTabs || !els.studyStage || STUDY_PATHS.length === 0) return;

    // Overall progress count across all tracks
    let totalSteps = 0;
    let totalCompleted = 0;
    STUDY_PATHS.forEach((track) => {
      totalSteps += track.steps.length;
      track.steps.forEach((s) => {
        if (state.completedStudySteps.has(studyStepKey(track.id, s.itemId))) {
          totalCompleted += 1;
        }
      });
    });

    if (els.studyOverallPill) {
      els.studyOverallPill.textContent = `${totalCompleted} / ${totalSteps} sessions completed`;
    }

    // Preserve vertical rail scroll position across re-renders
    const prevRailScrollTop = els.studyTrackTabs.scrollTop;

    // Track selector vertical rail
    els.studyTrackTabs.innerHTML = STUDY_PATHS.map((track) => {
      const doneCount = track.steps.filter((s) =>
        state.completedStudySteps.has(studyStepKey(track.id, s.itemId))
      ).length;
      const pct = Math.round((doneCount / track.steps.length) * 100);
      const isActive = track.id === state.activeStudyTrackId;
      return `
        <button type="button" class="study-track-btn ${isActive ? "active" : ""}" data-study-track="${escapeHtml(
        track.id
      )}" role="tab" aria-selected="${isActive}">
          <span class="study-track-top">
            <span class="study-track-code">${escapeHtml(track.code)} &middot; ${escapeHtml(track.level)}</span>
            <span class="study-track-ratio">${doneCount}/${track.steps.length}</span>
          </span>
          <span class="study-track-title">${escapeHtml(track.title)}</span>
          <span class="study-track-mini-bar" aria-hidden="true">
            <span class="study-track-mini-fill" style="width:${pct}%"></span>
          </span>
        </button>
      `;
    }).join("");

    els.studyTrackTabs.scrollTop = prevRailScrollTop;

    // Keep the active track visible inside the left scroll rail without shifting page scroll
    const activeRailBtn = els.studyTrackTabs.querySelector(".study-track-btn.active");
    if (activeRailBtn && els.studyTrackTabs.clientHeight > 0) {
      const railRect = els.studyTrackTabs.getBoundingClientRect();
      const btnRect = activeRailBtn.getBoundingClientRect();
      if (btnRect.top < railRect.top) {
        els.studyTrackTabs.scrollTop -= railRect.top - btnRect.top + 4;
      } else if (btnRect.bottom > railRect.bottom) {
        els.studyTrackTabs.scrollTop += btnRect.bottom - railRect.bottom + 4;
      }
    }

    const trackButtons = Array.from(els.studyTrackTabs.querySelectorAll("[data-study-track]"));
    trackButtons.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        if (state.activeStudyTrackId === btn.dataset.studyTrack) return;
        state.activeStudyTrackId = btn.dataset.studyTrack;
        renderStudyPaths();
        if (els.studyStage) {
          const topOffset = window.innerWidth >= 1081 ? 132 : 82;
          const stageTop = els.studyStage.getBoundingClientRect().top;
          if (stageTop < topOffset) {
            window.scrollBy({ top: stageTop - topOffset, behavior: "smooth" });
          }
        }
      });

      btn.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        event.preventDefault();
        const nextIdx =
          event.key === "ArrowDown"
            ? (idx + 1) % trackButtons.length
            : (idx - 1 + trackButtons.length) % trackButtons.length;
        const nextBtn = trackButtons[nextIdx];
        if (!nextBtn) return;
        state.activeStudyTrackId = nextBtn.dataset.studyTrack;
        renderStudyPaths();
        const refocused = els.studyTrackTabs.querySelector(
          `[data-study-track="${CSS.escape(state.activeStudyTrackId)}"]`
        );
        if (refocused) refocused.focus();
      });
    });

    // Active track stage
    const track = STUDY_PATHS.find((t) => t.id === state.activeStudyTrackId) || STUDY_PATHS[0];
    const doneInTrack = track.steps.filter((s) =>
      state.completedStudySteps.has(studyStepKey(track.id, s.itemId))
    ).length;
    const trackPct = Math.round((doneInTrack / track.steps.length) * 100);

    const stepsHtml = track.steps
      .map((step) => {
        const key = studyStepKey(track.id, step.itemId);
        const isDone = state.completedStudySteps.has(key);
        const item = allItemsById.get(step.itemId);
        const yearBadge = item ? `<span class="mono-tag">${item.year}</span>` : "";
        const typeBadge = item
          ? `<span class="type-pill" data-type="${escapeHtml(item.type)}">${escapeHtml(item.type)}</span>`
          : "";
        let actionHtml = "";
        if (item && item.youtubeId) {
          actionHtml = `<button type="button" class="card-action" data-study-play="${escapeHtml(
            item.id
          )}">Play on Buffett TV &#9654;</button>`;
        } else if (item && item.sourceUrl) {
          actionHtml = `<a href="${escapeHtml(
            item.sourceUrl
          )}" target="_blank" rel="noopener noreferrer" class="card-action">Open Official Source &#8599;</a>`;
        }

        return `
          <div class="study-step-row ${isDone ? "completed" : ""}">
            <button type="button" class="study-check-btn ${isDone ? "checked" : ""}" data-toggle-step="${escapeHtml(
          key
        )}" aria-pressed="${isDone}" aria-label="${isDone ? "Mark incomplete" : "Mark completed"}" title="${
          isDone ? "Completed" : "Mark session complete"
        }">&#10003;</button>
            <div class="study-step-body">
              <div class="study-step-top">
                ${yearBadge}
                ${typeBadge}
                <span class="study-step-label">${escapeHtml(step.label)}</span>
              </div>
              <p class="study-step-takeaway">${escapeHtml(step.takeaway)}</p>
            </div>
            <div class="study-step-action">${actionHtml}</div>
          </div>
        `;
      })
      .join("");

    els.studyStage.innerHTML = `
      <div class="study-stage-header">
        <div class="study-stage-meta">
          <span class="study-track-code">${escapeHtml(track.code)} &middot; ${escapeHtml(
      track.level
    )} &middot; ${escapeHtml(track.estimatedTime)}</span>
          <h3 class="study-stage-title">${escapeHtml(track.title)}</h3>
          <p class="study-stage-summary">${escapeHtml(track.summary)}</p>
        </div>
        <div class="study-stage-progress">
          <span class="study-progress-label">${doneInTrack} of ${track.steps.length} complete (${trackPct}%)</span>
          <div class="study-progress-bar" aria-hidden="true">
            <div class="study-progress-fill" style="width:${trackPct}%"></div>
          </div>
          ${
            doneInTrack > 0
              ? `<button type="button" class="link-btn" id="reset-study-track-btn">Reset this track</button>`
              : ""
          }
        </div>
      </div>
      <div class="study-steps-list">${stepsHtml}</div>
    `;

    els.studyStage.querySelectorAll("[data-toggle-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.toggleStep;
        if (state.completedStudySteps.has(key)) {
          state.completedStudySteps.delete(key);
        } else {
          state.completedStudySteps.add(key);
        }
        saveStudyProgress();
        renderStudyPaths();
        renderNotebookPanel();
        renderDojoScorecard();
        updateDailyTriggerUi();
      });
    });

    els.studyStage.querySelectorAll("[data-study-play]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = allItemsById.get(btn.dataset.studyPlay);
        if (item) playSpecificVideoOnTv(item);
      });
    });

    const resetBtn = document.getElementById("reset-study-track-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        track.steps.forEach((s) => state.completedStudySteps.delete(studyStepKey(track.id, s.itemId)));
        saveStudyProgress();
        renderStudyPaths();
        renderNotebookPanel();
        renderDojoScorecard();
        updateDailyTriggerUi();
      });
    }
  }

  /* ========================================================================
     Cross-Archive Thematic Research Dossiers (10 Enduring Omaha Themes)
     ======================================================================== */
  function renderDossiers() {
    if (!els.dossiersSelector || !els.dossierStage || DOSSIERS.length === 0) return;

    const matchingDossiers =
      state.selectedYear !== null
        ? DOSSIERS.filter(
            (d) =>
              d.landmarkYears.includes(state.selectedYear) ||
              d.readings.some((r) => {
                const it = allItemsById.get(r.itemId);
                return it && it.year === state.selectedYear;
              })
          )
        : [];

    if (els.dossiersYearNote) {
      if (state.selectedYear !== null) {
        els.dossiersYearNote.textContent =
          matchingDossiers.length > 0
            ? `Highlighting ${matchingDossiers.length} thematic ${
                matchingDossiers.length === 1 ? "dossier" : "dossiers"
              } featuring landmark ${state.selectedYear} works.`
            : `Showing all ${DOSSIERS.length} thematic dossiers (no landmark dossier reading dated strictly ${state.selectedYear}).`;
      } else {
        els.dossiersYearNote.textContent =
          "Synthesizing seven decades of letters, speeches, essays, and official broadcasts by enduring principle.";
      }
    }

    const matchingIds = new Set(matchingDossiers.map((d) => d.id));

    els.dossiersSelector.innerHTML = DOSSIERS.map((d) => {
      const isActive = d.id === state.activeDossierId;
      const isYearMatch = matchingIds.has(d.id);
      return `
        <button
          type="button"
          class="dossier-tab-btn ${isActive ? "active" : ""} ${isYearMatch ? "year-match" : ""}"
          data-dossier-id="${escapeHtml(d.id)}"
          role="tab"
          aria-selected="${isActive}"
        >
          <span class="dossier-tab-top">
            <span class="study-track-code">${escapeHtml(d.code)}</span>
            <span class="mono-tag">${escapeHtml(d.span)}</span>
          </span>
          <span class="dossier-tab-title">${escapeHtml(d.title)}</span>
          <span class="dossier-tab-cat">${escapeHtml(d.category)}</span>
        </button>
      `;
    }).join("");

    els.dossiersSelector.querySelectorAll("[data-dossier-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeDossierId = btn.dataset.dossierId;
        renderDossiers();
      });
    });

    const active = DOSSIERS.find((d) => d.id === state.activeDossierId) || DOSSIERS[0];
    if (!active) return;

    const savedInDossier = active.readings.filter((r) => state.bookmarks.has(r.itemId)).length;

    const yearsHtml = active.landmarkYears
      .map((yr) => {
        const isMatch = state.selectedYear === yr;
        return `
          <button type="button" class="empire-float-chip ${isMatch ? "year-match" : ""}" data-dossier-year="${yr}" title="Jump Right-Side Year Scroller to ${yr}">
            ${yr} &#8599;
          </button>
        `;
      })
      .join("");

    const readingsHtml = active.readings
      .map((r, idx) => {
        const item = allItemsById.get(r.itemId);
        if (!item) return "";
        const isSaved = state.bookmarks.has(item.id);
        const isYearMatch = state.selectedYear !== null && item.year === state.selectedYear;
        const actionHtml = item.youtubeId
          ? `<button type="button" class="card-action" data-dossier-play="${escapeHtml(item.id)}">Play on Buffett TV &#9654;</button>`
          : `<a href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="card-action">Open Official Source &#8599;</a>`;

        return `
          <article class="dossier-reading-row ${isYearMatch ? "year-match" : ""}">
            <span class="dossier-reading-num">0${idx + 1}</span>
            <div class="dossier-reading-body">
              <div class="dossier-reading-badges">
                <button type="button" class="case-year-btn" data-dossier-year="${item.year}" title="Jump Rail to ${item.year}">
                  ${item.year}
                </button>
                <span class="type-pill" data-type="${escapeHtml(item.type)}">${escapeHtml(item.type)}</span>
                <span class="dossier-reading-author">${escapeHtml(item.author)}</span>
              </div>
              <h4 class="dossier-reading-title">${escapeHtml(item.title)}</h4>
              <p class="dossier-reading-angle">${escapeHtml(r.angle)}</p>
            </div>
            <div class="dossier-reading-actions">
              <button type="button" class="bookmark-btn ${isSaved ? "saved" : ""}" data-dossier-bookmark="${escapeHtml(item.id)}" aria-label="Save work to Reading List" title="${isSaved ? "Saved in Research Desk" : "Save to Research Desk"}">
                ${bookmarkSvg(isSaved)}
              </button>
              ${actionHtml}
            </div>
          </article>
        `;
      })
      .join("");

    els.dossierStage.innerHTML = `
      <div class="dossier-stage-head">
        <div class="dossier-stage-meta">
          <span class="study-track-code">${escapeHtml(active.code)} &middot; ${escapeHtml(active.category)} &middot; ${escapeHtml(active.span)}</span>
          <h3 class="study-stage-title">${escapeHtml(active.title)}</h3>
          <p class="dossier-principle">${escapeHtml(active.corePrinciple)}</p>
          <p class="dossier-rule"><strong>Omaha Rule of Thumb:</strong> ${escapeHtml(active.keyRule)}</p>
        </div>
        <div class="dossier-meta-aside">
          <span class="dossier-saved-pill">${savedInDossier} / ${active.readings.length} saved to Desk</span>
          <div class="dossier-years-wrap">
            <span class="dossier-years-lbl">Landmark Years (Jump Rail):</span>
            <div class="empire-float-chips" style="margin-top:6px;">${yearsHtml}</div>
          </div>
        </div>
      </div>

      <div class="dossier-readings-list">
        ${readingsHtml}
      </div>
    `;

    els.dossierStage.querySelectorAll("[data-dossier-year]").forEach((btn) => {
      btn.addEventListener("click", () => jumpToYearFromCard(Number(btn.dataset.dossierYear)));
    });

    els.dossierStage.querySelectorAll("[data-dossier-play]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = allItemsById.get(btn.dataset.dossierPlay);
        if (item) playSpecificVideoOnTv(item);
      });
    });

    els.dossierStage.querySelectorAll("[data-dossier-bookmark]").forEach((btn) => {
      btn.addEventListener("click", () => toggleBookmark(btn.dataset.dossierBookmark));
    });
  }

  /* ========================================================================
     Macro Regime & AGM Era Explorer (7 Market Regimes · 1965–2026)
     ======================================================================== */
  function computeRegimeStats(regime) {
    const rows = PERFORMANCE.filter((r) => r.year >= regime.startYear && r.year <= regime.endYear);
    let brkMult = 1;
    let spMult = 1;
    let wins = 0;
    let best = null;
    let worst = null;

    rows.forEach((r) => {
      brkMult *= 1 + r.brk / 100;
      spMult *= 1 + r.sp500 / 100;
      const spread = r.brk - r.sp500;
      if (r.brk > r.sp500) wins += 1;
      if (!best || spread > best.spread) best = { year: r.year, brk: r.brk, sp500: r.sp500, spread };
      if (!worst || spread < worst.spread) worst = { year: r.year, brk: r.brk, sp500: r.sp500, spread };
    });

    const n = rows.length;
    const brkCagr = n > 0 ? (Math.pow(brkMult, 1 / n) - 1) * 100 : 0;
    const spCagr = n > 0 ? (Math.pow(spMult, 1 / n) - 1) * 100 : 0;
    const alpha = brkCagr - spCagr;
    const brk10k = 10000 * brkMult;
    const sp10k = 10000 * spMult;

    return {
      rows,
      auditedYears: n,
      brkCagr,
      spCagr,
      alpha,
      brk10k,
      sp10k,
      wins,
      winPct: n > 0 ? Math.round((wins / n) * 100) : 0,
      best,
      worst
    };
  }

  function renderRegimes() {
    if (!els.regimesStrip || !els.regimeStage || REGIMES.length === 0) return;

    const matchedRegime =
      state.selectedYear !== null
        ? REGIMES.find((r) => state.selectedYear >= r.startYear && state.selectedYear <= r.endYear)
        : null;

    if (els.regimesYearNote) {
      els.regimesYearNote.textContent = matchedRegime
        ? `Year ${state.selectedYear} falls inside ${matchedRegime.code} (${matchedRegime.label}): ${matchedRegime.title}.`
        : "How Buffett & Munger navigated stagflation, crashes, bubbles, crises, zero rates, and generational succession.";
    }

    els.regimesStrip.innerHTML = REGIMES.map((r) => {
      const stats = computeRegimeStats(r);
      const isActive = r.id === state.activeRegimeId;
      const isYearMatch = matchedRegime && matchedRegime.id === r.id;
      return `
        <button
          type="button"
          class="regime-tab-btn ${isActive ? "active" : ""} ${isYearMatch ? "year-match" : ""}"
          data-regime-id="${escapeHtml(r.id)}"
          role="tab"
          aria-selected="${isActive}"
        >
          <span class="dossier-tab-top">
            <span class="study-track-code">${escapeHtml(r.code)}</span>
            <span class="mono-tag">${escapeHtml(r.label)}</span>
          </span>
          <span class="dossier-tab-title">${escapeHtml(r.title)}</span>
          <span class="regime-tab-cagr">
            BRK ${stats.brkCagr.toFixed(1)}% vs S&amp;P ${stats.spCagr.toFixed(1)}% CAGR
          </span>
        </button>
      `;
    }).join("");

    els.regimesStrip.querySelectorAll("[data-regime-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeRegimeId = btn.dataset.regimeId;
        renderRegimes();
      });
    });

    const active = REGIMES.find((r) => r.id === state.activeRegimeId) || REGIMES[0];
    if (!active) return;

    const stats = computeRegimeStats(active);

    // Build inline SVG Annual Alpha Spread Bar Chart (BRK% - S&P500% per audited year)
    const W = 560;
    const H = 165;
    const padL = 42;
    const padR = 14;
    const padT = 18;
    const padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const spreads = stats.rows.map((r) => ({ year: r.year, brk: r.brk, sp500: r.sp500, spread: r.brk - r.sp500 }));
    const maxAbs = Math.max(15, ...spreads.map((s) => Math.abs(s.spread)));
    const zeroY = padT + plotH / 2;
    const barSlot = plotW / Math.max(1, spreads.length);
    const barW = Math.max(10, Math.min(32, barSlot * 0.64));

    const barsSvg = spreads
      .map((s, idx) => {
        const x = padL + idx * barSlot + (barSlot - barW) / 2;
        const barH = Math.max(2, (Math.abs(s.spread) / maxAbs) * (plotH / 2 - 4));
        const y = s.spread >= 0 ? zeroY - barH : zeroY;
        const fill = s.spread >= 0 ? "var(--accent-primary)" : "#9B3A34";
        const isYearMatch = state.selectedYear === s.year;
        const labelEvery = spreads.length > 10 ? 2 : 1;
        const yrText =
          idx % labelEvery === 0 || idx === spreads.length - 1
            ? `<text x="${(x + barW / 2).toFixed(1)}" y="${H - 7}" text-anchor="middle" font-size="9" fill="${
                isYearMatch ? "var(--accent-brass)" : "var(--ink-muted)"
              }" font-weight="${isYearMatch ? "600" : "400"}" font-family="IBM Plex Mono, monospace">${String(s.year).slice(-2)}</text>`
            : "";
        return `
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="2.5" fill="${fill}" opacity="${
            isYearMatch ? "1" : "0.88"
          }" stroke="${isYearMatch ? "var(--accent-brass)" : "none"}" stroke-width="${isYearMatch ? "1.6" : "0"}">
            <title>${s.year}: BRK ${fmtPctSigned(s.brk)} vs S&P 500 ${fmtPctSigned(s.sp500)} (Alpha ${fmtPctSigned(s.spread)})</title>
          </rect>
          ${yrText}
        `;
      })
      .join("");

    // Dynamically pull official AGM videos & transcripts from CATALOG for this era
    const eraMedia = CATALOG.filter(
      (i) =>
        i.year >= active.startYear &&
        i.year <= active.endYear &&
        (i.type === "video" || i.type === "transcript")
    ).sort((a, b) => a.year - b.year || (a.type === "video" ? -1 : 1));

    const eraVideos = eraMedia.filter((i) => i.type === "video");
    const eraTranscripts = eraMedia.filter((i) => i.type === "transcript");

    const agmChipsHtml =
      eraMedia.length > 0
        ? eraMedia
            .slice(0, 14)
            .map((m) => {
              const isMatch = state.selectedYear === m.year;
              if (m.youtubeId) {
                return `
                  <button type="button" class="regime-media-pill is-video ${isMatch ? "year-match" : ""}" data-regime-play="${escapeHtml(m.id)}" title="${escapeHtml(m.title)}">
                    <span class="mono-tag">${m.year}</span>
                    <span>&#9654; ${escapeHtml(m.title.length > 44 ? m.title.slice(0, 42) + "…" : m.title)}</span>
                  </button>
                `;
              }
              return `
                <a href="${escapeHtml(m.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="regime-media-pill ${isMatch ? "year-match" : ""}" title="${escapeHtml(m.title)}">
                  <span class="mono-tag">${m.year}</span>
                  <span>${escapeHtml(m.title.length > 44 ? m.title.slice(0, 42) + "…" : m.title)} &#8599;</span>
                </a>
              `;
            })
            .join("")
        : `<p class="tr-card-sub" style="margin:0;">Pre-1994 era precedes the CNBC digitized AGM video archive—explore the primary shareholder letters and Forbes/Fortune essays below.</p>`;

    // Key defining readings for this regime
    const readingsHtml = active.keyReadingIds
      .map((id, idx) => {
        const item = allItemsById.get(id);
        if (!item) return "";
        const isSaved = state.bookmarks.has(item.id);
        const isYearMatch = state.selectedYear !== null && item.year === state.selectedYear;
        const actionHtml = item.youtubeId
          ? `<button type="button" class="card-action" data-regime-play="${escapeHtml(item.id)}">Play on Buffett TV &#9654;</button>`
          : `<a href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="card-action">Open Official Source &#8599;</a>`;

        return `
          <article class="dossier-reading-row ${isYearMatch ? "year-match" : ""}">
            <span class="dossier-reading-num">0${idx + 1}</span>
            <div class="dossier-reading-body">
              <div class="dossier-reading-badges">
                <button type="button" class="case-year-btn" data-regime-year="${item.year}" title="Jump Rail to ${item.year}">
                  ${item.year}
                </button>
                <span class="type-pill" data-type="${escapeHtml(item.type)}">${escapeHtml(item.type)}</span>
                <span class="dossier-reading-author">${escapeHtml(item.author)}</span>
              </div>
              <h4 class="dossier-reading-title">${escapeHtml(item.title)}</h4>
              <p class="dossier-reading-angle">${escapeHtml(item.summary || "")}</p>
            </div>
            <div class="dossier-reading-actions">
              <button type="button" class="bookmark-btn ${isSaved ? "saved" : ""}" data-regime-bookmark="${escapeHtml(item.id)}" aria-label="Save work to Reading List">
                ${bookmarkSvg(isSaved)}
              </button>
              ${actionHtml}
            </div>
          </article>
        `;
      })
      .join("");

    els.regimeStage.innerHTML = `
      <div class="tr-kpi-grid">
        <div class="kpi-box highlight">
          <span class="kpi-label">Berkshire CAGR (${stats.rows[0]?.year || active.startYear}&ndash;${stats.rows[stats.rows.length - 1]?.year || active.endYear})</span>
          <span class="kpi-value">${stats.brkCagr.toFixed(1)}% / yr</span>
          <span class="kpi-sub">$10,000 grew to ${fmtCompactDollar(stats.brk10k)}</span>
        </div>
        <div class="kpi-box">
          <span class="kpi-label">S&amp;P 500 w/ Dividends</span>
          <span class="kpi-value">${stats.spCagr.toFixed(1)}% / yr</span>
          <span class="kpi-sub">$10,000 grew to ${fmtCompactDollar(stats.sp10k)}</span>
        </div>
        <div class="kpi-box highlight">
          <span class="kpi-label">Annualized Alpha Spread</span>
          <span class="kpi-value">${fmtPctSigned(stats.alpha)} / yr</span>
          <span class="kpi-sub">Best spread: ${stats.best ? `${stats.best.year} (${fmtPctSigned(stats.best.spread)})` : "—"}</span>
        </div>
        <div class="kpi-box">
          <span class="kpi-label">Years Outperformed</span>
          <span class="kpi-value">${stats.wins} / ${stats.auditedYears} (${stats.winPct}%)</span>
          <span class="kpi-sub">${eraVideos.length} official videos &middot; ${eraTranscripts.length} transcripts indexed</span>
        </div>
      </div>

      <div class="regime-split">
        <div class="regime-narrative-card">
          <span class="study-track-code">${escapeHtml(active.code)} &middot; ${escapeHtml(active.label)}</span>
          <h3 class="study-stage-title" style="margin-top:4px;">${escapeHtml(active.title)}</h3>
          <div class="regime-dual-notes">
            <div class="regime-note-box">
              <span class="regime-note-lbl">Macro &amp; Market Backdrop</span>
              <p>${escapeHtml(active.macroBackdrop)}</p>
            </div>
            <div class="regime-note-box is-playbook">
              <span class="regime-note-lbl">The Omaha Playbook</span>
              <p>${escapeHtml(active.omahaPlaybook)}</p>
            </div>
          </div>
          <p class="dossier-rule" style="margin-top:12px;"><strong>Signature Era Lesson:</strong> ${escapeHtml(active.signatureLesson)}</p>
        </div>

        <div class="tr-chart-card">
          <div class="tr-card-head">
            <h3 class="tr-card-title">Annual Alpha Spread (BRK &minus; S&amp;P 500)</h3>
            <span class="tr-card-sub">Green = Outperformed &middot; Red = Lagged</span>
          </div>
          <svg class="tr-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Annual Berkshire minus S&P 500 return spread from ${active.startYear} to ${active.endYear}">
            <line x1="${padL}" y1="${padT}" x2="${W - padR}" y2="${padT}" stroke="var(--border-hairline)" stroke-dasharray="3 3" stroke-width="1" />
            <line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${W - padR}" y2="${zeroY.toFixed(1)}" stroke="var(--border-strong)" stroke-width="1.2" />
            <line x1="${padL}" y1="${(padT + plotH).toFixed(1)}" x2="${W - padR}" y2="${(padT + plotH).toFixed(1)}" stroke="var(--border-hairline)" stroke-dasharray="3 3" stroke-width="1" />
            <text x="${padL - 6}" y="${padT + 3}" text-anchor="end" font-size="9" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">+${Math.round(maxAbs)}%</text>
            <text x="${padL - 6}" y="${(zeroY + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">0%</text>
            <text x="${padL - 6}" y="${(padT + plotH + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">-${Math.round(maxAbs)}%</text>
            ${barsSvg}
          </svg>
          <div class="regime-agm-box">
            <div class="tr-card-head" style="margin-bottom:8px;">
              <span class="dossier-years-lbl">Official AGMs, Broadcasts &amp; Transcripts (${eraMedia.length})</span>
            </div>
            <div class="regime-media-grid">${agmChipsHtml}</div>
          </div>
        </div>
      </div>

      <div style="margin-top:18px;">
        <div class="tr-card-head" style="margin-bottom:10px;">
          <h3 class="tr-card-title">5 Defining Primary Works From ${escapeHtml(active.label)}</h3>
          <button type="button" class="link-btn" id="regime-compare-shortcut">Compare Regimes Side-by-Side &#8599;</button>
        </div>
        <div class="dossier-readings-list">${readingsHtml}</div>
      </div>
    `;

    els.regimeStage.querySelectorAll("[data-regime-year]").forEach((btn) => {
      btn.addEventListener("click", () => jumpToYearFromCard(Number(btn.dataset.regimeYear)));
    });
    els.regimeStage.querySelectorAll("[data-regime-play]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = allItemsById.get(btn.dataset.regimePlay);
        if (item) playSpecificVideoOnTv(item);
      });
    });
    els.regimeStage.querySelectorAll("[data-regime-bookmark]").forEach((btn) => {
      btn.addEventListener("click", () => toggleBookmark(btn.dataset.regimeBookmark));
    });

    const cmpBtn = document.getElementById("regime-compare-shortcut");
    if (cmpBtn) {
      cmpBtn.addEventListener("click", () => {
        state.compareMode = "regimes";
        state.compareIdA = active.id;
        state.compareIdB = active.id === "regime-gfc" ? "regime-dotcom" : "regime-gfc";
        setActiveSection("workshop");
        setWorkshopTool("compare");
        syncCompareModeTabs();
        renderCompareLens();
      });
    }
  }

  /* ========================================================================
     Cross-Decade Evolution of Buffett & Munger's Thinking (12 Enduring Debates)
     ======================================================================== */
  function renderEvolution() {
    const rail = document.getElementById("evolution-rail");
    const stage = document.getElementById("evolution-stage");
    if (!rail || !stage || EVOLUTION_TOPICS.length === 0) return;

    const active =
      EVOLUTION_TOPICS.find((t) => t.id === state.activeEvolutionId) || EVOLUTION_TOPICS[0];
    state.activeEvolutionId = active.id;

    rail.innerHTML = EVOLUTION_TOPICS.map(
      (t) => `
      <button type="button" class="evolution-topic-btn ${t.id === active.id ? "active" : ""}" data-evo-id="${escapeHtml(t.id)}" role="tab" aria-selected="${t.id === active.id}">
        <span class="evo-btn-kicker">TOPIC ${escapeHtml(t.number)} &middot; ${escapeHtml(t.span)}</span>
        <span class="evo-btn-title">${escapeHtml(t.title)}</span>
      </button>
    `
    ).join("");

    rail.querySelectorAll("[data-evo-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeEvolutionId = btn.dataset.evoId;
        renderEvolution();
      });
    });

    const stopsHtml = active.stops
      .map((s) => {
        const isYearMatch = state.selectedYear !== null && state.selectedYear === s.year;
        const primaryItem = s.itemId ? allItemsById.get(s.itemId) : null;
        const vidItem = s.videoId ? allItemsById.get(s.videoId) : null;
        return `
          <article class="evolution-stop ${isYearMatch ? "year-match" : ""}">
            <div class="evolution-stop-head">
              <button type="button" class="case-year-btn" data-evo-year="${s.year}" title="Jump Right-Side Year Scroller to ${s.year}">
                ${s.year} &middot; Jump Rail &#8599;
              </button>
              <span class="evolution-stance-pill">${escapeHtml(s.stance)}</span>
            </div>
            <h4 class="evolution-stop-title">${escapeHtml(s.headline)}</h4>
            <p class="evolution-stop-quote">${escapeHtml(s.insight)}</p>
            <div class="evolution-stop-actions">
              ${
                primaryItem
                  ? `<a href="${escapeHtml(primaryItem.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-xs">Read Primary Source (${primaryItem.year}) &#8599;</a>`
                  : ""
              }
              ${
                vidItem && vidItem.youtubeId
                  ? `<button type="button" class="btn-primary btn-xs" data-evo-play="${escapeHtml(vidItem.id)}">&#9654; Watch ${vidItem.year} Broadcast</button>`
                  : ""
              }
            </div>
          </article>
        `;
      })
      .join("");

    stage.innerHTML = `
      <div class="tr-card-head">
        <div>
          <span class="mono-tag">TOPIC ${escapeHtml(active.number)} OF ${EVOLUTION_TOPICS.length} &middot; ${escapeHtml(active.span)}</span>
          <h3 class="dossier-title" style="margin:4px 0 6px;">${escapeHtml(active.title)}</h3>
        </div>
      </div>
      <p class="dossier-thesis">${escapeHtml(active.summary)}</p>
      <div class="evolution-verdict-box">
        <strong>Enduring Arc:</strong> ${escapeHtml(active.arc)}
      </div>
      <div class="evolution-timeline">${stopsHtml}</div>
    `;

    stage.querySelectorAll("[data-evo-year]").forEach((btn) => {
      btn.addEventListener("click", () => jumpToYearFromCard(Number(btn.dataset.evoYear)));
    });
    stage.querySelectorAll("[data-evo-play]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const vid = allItemsById.get(btn.dataset.evoPlay);
        if (vid) playSpecificVideoOnTv(vid);
      });
    });
  }

  /* ========================================================================
     Iconic Berkshire Hathaway Investment Case Studies
     ======================================================================== */
  function getFilteredSortedCases() {
    const q = (state.caseSearchQuery || "").trim().toLowerCase();
    let list = CASE_STUDIES.filter((c) => {
      if (state.caseArchetypeFilter !== "all" && c.archetype !== state.caseArchetypeFilter) return false;
      if (q) {
        const hay = `${c.company} ${c.year} ${c.secondaryYear || ""} ${c.archetypeLabel} ${c.capitalContext} ${c.economics} ${c.lesson} ${c.costTag || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list = [...list];
    if (state.caseSortBy === "year-asc") {
      list.sort((a, b) => a.year - b.year || a.company.localeCompare(b.company));
    } else if (state.caseSortBy === "company") {
      list.sort((a, b) => a.company.localeCompare(b.company));
    } else if (state.caseSortBy === "archetype") {
      list.sort((a, b) => a.archetypeLabel.localeCompare(b.archetypeLabel) || b.year - a.year);
    } else {
      list.sort((a, b) => b.year - a.year || a.company.localeCompare(b.company));
    }
    return list;
  }

  function renderCaseStudies() {
    if ((!els.casesGrid && !els.casesLedgerWrap) || CASE_STUDIES.length === 0) return;

    const visible = getFilteredSortedCases();
    if (els.casesCountPill) {
      els.casesCountPill.textContent =
        visible.length === CASE_STUDIES.length
          ? `${visible.length} deals`
          : `${visible.length} of ${CASE_STUDIES.length} deals`;
    }

    const q = (state.caseSearchQuery || "").trim();
    const shouldCap = !state.casesShowAll && !q && state.caseArchetypeFilter === "all" && state.selectedYear === null && visible.length > 14;
    const shown = shouldCap ? visible.slice(0, 14) : visible;
    const isLedger = state.caseViewMode !== "grid";

    if (els.casesLedgerWrap) els.casesLedgerWrap.hidden = !isLedger;
    if (els.casesGrid) els.casesGrid.hidden = isLedger;

    if (visible.length === 0) {
      const emptyHtml = `
        <div class="empty-state" style="padding:28px;">
          <h3>No case studies match "${escapeHtml(q)}"</h3>
          <p>Try clearing the search query or switching back to All 46 deals.</p>
        </div>
      `;
      if (els.casesLedgerWrap) els.casesLedgerWrap.innerHTML = emptyHtml;
      if (els.casesGrid) els.casesGrid.innerHTML = emptyHtml;
      if (els.casesMoreWrap) els.casesMoreWrap.hidden = true;
      return;
    }

    if (isLedger && els.casesLedgerWrap) {
      const rowsHtml = shown
        .map((cs) => {
          const isYearMatch =
            state.selectedYear !== null &&
            (cs.year === state.selectedYear || cs.secondaryYear === state.selectedYear);
          const yearDisplay = cs.secondaryYear ? `${cs.year}/${cs.secondaryYear}` : String(cs.year);
          const pillCls =
            cs.archetype === "mistake" ? "is-mistake" : cs.archetype === "omission" ? "is-omission" : "";
          const badgeTxt = cs.costTag ? `${cs.archetypeLabel} · ${cs.costTag}` : cs.archetypeLabel;
          return `
            <tr class="cases-ledger-row ${isYearMatch ? "year-match" : ""}" data-open-case="${escapeHtml(cs.id)}" tabindex="0" role="button" aria-label="Open case dossier for ${escapeHtml(cs.company)}">
              <td class="cases-ledger-yr">${escapeHtml(yearDisplay)}</td>
              <td>
                <span class="cases-ledger-co">${escapeHtml(cs.company)}</span>
                <span class="cases-ledger-sub">${escapeHtml(cs.capitalContext)}</span>
              </td>
              <td><span class="cases-arch-pill ${pillCls}">${escapeHtml(badgeTxt)}</span></td>
              <td><span class="cases-ledger-lesson">${escapeHtml(cs.lesson)}</span></td>
              <td class="cases-ledger-open">Dossier &rarr;</td>
            </tr>
          `;
        })
        .join("");

      els.casesLedgerWrap.innerHTML = `
        <table class="cases-ledger-table">
          <thead>
            <tr>
              <th>Year</th>
              <th>Company &amp; Capital Context</th>
              <th>Archetype</th>
              <th>Timeless Lesson</th>
              <th style="text-align:right;">File</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      `;

      els.casesLedgerWrap.querySelectorAll("[data-open-case]").forEach((row) => {
        const trigger = () => openCaseDossier(row.dataset.openCase, visible);
        row.addEventListener("click", trigger);
        row.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            trigger();
          }
        });
      });
    } else if (els.casesGrid) {
      els.casesGrid.innerHTML = shown
        .map((cs) => {
          const isYearMatch =
            state.selectedYear !== null &&
            (cs.year === state.selectedYear || cs.secondaryYear === state.selectedYear);
          const yearDisplay = cs.secondaryYear ? `${cs.year} / ${cs.secondaryYear}` : String(cs.year);
          const extraClass =
            cs.archetype === "mistake"
              ? "case-mistake"
              : cs.archetype === "omission"
                ? "case-omission"
                : "";
          const costBadge = cs.costTag
            ? `<div class="case-cost-pill ${cs.archetype === "omission" ? "omission" : "mistake"}">${escapeHtml(cs.costTag)}</div>`
            : "";

          return `
            <article class="case-card case-card-compact ${extraClass} ${isYearMatch ? "year-match" : ""}" data-open-case="${escapeHtml(cs.id)}" tabindex="0">
              <div>
                <div class="case-top">
                  <button type="button" class="case-year-btn" data-jump-year="${cs.year}" title="Jump Right-Side Year Scroller to ${cs.year}">
                    ${yearDisplay} &middot; Jump Rail &#8599;
                  </button>
                  <span class="case-archetype-tag">${escapeHtml(cs.archetypeLabel)}</span>
                </div>
                <h3 class="case-title">${escapeHtml(cs.company)}</h3>
                ${costBadge}
                <p class="case-capital">${escapeHtml(cs.capitalContext)}</p>
                <p class="case-lesson"><strong>Lesson:</strong> ${escapeHtml(cs.lesson)}</p>
              </div>
              <div class="card-footer">
                <span class="card-source">${escapeHtml(cs.sourceLabel)}</span>
                <span class="card-action">Open Case Dossier &rarr;</span>
              </div>
            </article>
          `;
        })
        .join("");

      els.casesGrid.querySelectorAll("[data-jump-year]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const yr = Number(btn.dataset.jumpYear);
          setSelectedYear(yr);
          if (els.yearBanner && !els.yearBanner.hidden) {
            els.yearBanner.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      });

      els.casesGrid.querySelectorAll("[data-open-case]").forEach((card) => {
        const trigger = () => openCaseDossier(card.dataset.openCase, visible);
        card.addEventListener("click", trigger);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            trigger();
          }
        });
      });
    }

    if (els.casesMoreWrap) {
      if (shouldCap) {
        els.casesMoreWrap.hidden = false;
        els.casesMoreWrap.innerHTML = `<button type="button" class="section-more-btn" id="cases-show-all-btn">Show all ${visible.length} cases (${visible.length - shown.length} more) &darr;</button>`;
        const btn = els.casesMoreWrap.querySelector("#cases-show-all-btn");
        if (btn) btn.addEventListener("click", () => { state.casesShowAll = true; renderCaseStudies(); });
      } else if (state.casesShowAll && !q && state.caseArchetypeFilter === "all" && state.selectedYear === null && visible.length > 14) {
        els.casesMoreWrap.hidden = false;
        els.casesMoreWrap.innerHTML = `<button type="button" class="section-more-btn" id="cases-collapse-btn">Show compact 14-deal ledger &uarr;</button>`;
        const btn = els.casesMoreWrap.querySelector("#cases-collapse-btn");
        if (btn) btn.addEventListener("click", () => { state.casesShowAll = false; renderCaseStudies(); });
      } else {
        els.casesMoreWrap.hidden = true;
      }
    }
  }

  function renderSuperinvestors1984() {
    const host = document.getElementById("superinvestors-stage");
    if (!host || SUPERINVESTORS_1984.length === 0) return;

    const rowsHtml = SUPERINVESTORS_1984.map((f) => {
      const pctW = Math.min(100, Math.round((f.grossCagr / 35) * 100));
      const benchW = Math.min(100, Math.round((f.sp500Cagr / 35) * 100));
      return `
        <tr>
          <td>
            <strong>${escapeHtml(f.manager)}</strong>
            <div class="tr-card-sub">${escapeHtml(f.style)}</div>
          </td>
          <td class="num">${escapeHtml(f.period)}</td>
          <td class="num">
            <div class="super-cagr-bar">
              <div class="super-cagr-track"><div class="super-cagr-fill" style="width:${pctW}%"></div></div>
              <strong>${f.grossCagr.toFixed(1)}%</strong>
            </div>
          </td>
          <td class="num">
            <div class="super-cagr-bar">
              <div class="super-cagr-track"><div class="super-cagr-fill benchmark" style="width:${benchW}%"></div></div>
              <span>${f.sp500Cagr.toFixed(1)}%</span>
            </div>
          </td>
          <td class="num"><strong style="color:var(--accent-primary);">+${f.alpha.toFixed(1)}%</strong></td>
          <td class="num">${escapeHtml(f.cumulative)}</td>
        </tr>
      `;
    }).join("");

    host.innerHTML = `
      <div class="superinvestors-card">
        <div class="superinvestors-head">
          <div>
            <span class="mono-tag">MAY 17, 1984 &middot; COLUMBIA BUSINESS SCHOOL &middot; AUDITED 9-FUND PROOF</span>
            <h3 class="superinvestors-title">The Superinvestors of Graham-and-Doddsville — Audited Track Record</h3>
            <p class="superinvestors-sub">Nine independent value managers sharing the same intellectual village—proving decades-long outperformance is rooted in margin-of-safety discipline rather than coin-flip luck.</p>
          </div>
          <a href="https://warren-buffett-archive.vercel.app/doc/1984-05-17-the-superinvestors-of-graham-and-doddsville" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm">
            Read 1984 Essay &#8599;
          </a>
        </div>
        <div class="empire-table-wrap">
          <table class="empire-holdings-table">
            <thead>
              <tr>
                <th>Superinvestor / Fund</th>
                <th class="num">Period</th>
                <th class="num">Annual CAGR</th>
                <th class="num">S&amp;P / Dow</th>
                <th class="num">Annual Alpha</th>
                <th class="num">Cumulative Result</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     "Sit in Buffett's Chair" — Historical Capital Allocation Simulator
     ======================================================================== */
  const SIM_PILLARS = [
    "Margin of Safety",
    "Circle of Competence",
    "Capital Allocation",
    "Crisis Temperament"
  ];

  function computeSimulatorStats() {
    const answers = state.simAnswers || {};
    let completed = 0;
    let totalPoints = 0;
    const pillarMap = {};
    SIM_PILLARS.forEach((p) => {
      pillarMap[p] = { earned: 0, max: 0, completed: 0, total: 0 };
    });

    SIMULATOR.forEach((sc) => {
      const bucket = pillarMap[sc.pillar] || (pillarMap[sc.pillar] = { earned: 0, max: 0, completed: 0, total: 0 });
      bucket.total += 1;
      const chosenKey = answers[sc.id];
      if (chosenKey) {
        const opt = sc.options.find((o) => o.key === chosenKey);
        if (opt) {
          completed += 1;
          totalPoints += opt.points;
          bucket.completed += 1;
          bucket.earned += opt.points;
          bucket.max += 100;
        }
      }
    });

    const overallPct = completed > 0 ? Math.round(totalPoints / completed) : 0;
    let rankLabel = "Unseated — Pick a Decision";
    if (completed > 0) {
      if (overallPct >= 88) rankLabel = "Omaha Partner Temperament";
      else if (overallPct >= 68) rankLabel = "Disciplined Value Allocator";
      else if (overallPct >= 45) rankLabel = "Apprentice of Graham & Dodd";
      else rankLabel = "Vulnerable to Mr. Market";
    }
    return { completed, total: SIMULATOR.length, overallPct, rankLabel, pillarMap };
  }

  function renderSimulator() {
    if (!els.simRail || !els.simStage || SIMULATOR.length === 0) return;

    const stats = computeSimulatorStats();
    if (els.simProgressPill) {
      els.simProgressPill.textContent = `${stats.completed} / ${stats.total} decisions completed`;
    }

    // 1. Render Omaha Temperament Scorecard
    if (els.simScorecard) {
      const pillarHtml = SIM_PILLARS.map((pillar) => {
        const b = stats.pillarMap[pillar];
        const pct = b && b.completed > 0 ? Math.round((b.earned / b.max) * 100) : 0;
        return `
          <div class="sim-pillar-item">
            <div class="sim-pillar-top">
              <span class="sim-pillar-name">${escapeHtml(pillar)}</span>
              <span class="mono-tag">${b.completed}/${b.total}${b.completed > 0 ? ` · ${pct}%` : ""}</span>
            </div>
            <div class="sim-pillar-track">
              <div class="sim-pillar-fill" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      }).join("");

      els.simScorecard.innerHTML = `
        <div class="sim-score-hero">
          <span class="mono-tag">OMAHA TEMPERAMENT SCORECARD</span>
          <div class="sim-score-main">
            <strong class="sim-score-pct">${stats.completed > 0 ? `${stats.overallPct}%` : "—"}</strong>
            <div>
              <div class="sim-score-rank">${escapeHtml(stats.rankLabel)}</div>
              <div class="sim-score-sub">Alignment with Buffett &amp; Munger's historical capital allocation calls</div>
            </div>
          </div>
        </div>
        <div class="sim-pillars-grid">${pillarHtml}</div>
      `;
    }

    // Ensure valid active scenario
    let active = SIMULATOR.find((s) => s.id === state.activeSimId) || SIMULATOR[0];
    state.activeSimId = active.id;

    // 2. Render 12-Scenario Selector Rail
    els.simRail.innerHTML = SIMULATOR.map((sc) => {
      const isSelected = sc.id === active.id;
      const chosenKey = (state.simAnswers || {})[sc.id];
      const chosenOpt = chosenKey ? sc.options.find((o) => o.key === chosenKey) : null;
      let statusCls = "unsolved";
      let statusSymbol = String(sc.num).padStart(2, "0");
      if (chosenOpt) {
        statusCls = chosenOpt.points >= 90 ? "perfect" : chosenOpt.points >= 35 ? "partial" : "miss";
        statusSymbol = chosenOpt.points >= 90 ? "✓" : chosenOpt.points >= 35 ? "~" : "×";
      }
      return `
        <button
          type="button"
          class="sim-rail-item ${isSelected ? "active" : ""} is-${statusCls}"
          data-sim-id="${escapeHtml(sc.id)}"
          role="tab"
          aria-selected="${isSelected}"
        >
          <span class="sim-rail-dot is-${statusCls}">${statusSymbol}</span>
          <span class="sim-rail-meta">
            <span class="sim-rail-year">${sc.year} &middot; ${escapeHtml(sc.pillar)}</span>
            <span class="sim-rail-title">${escapeHtml(sc.title)}</span>
          </span>
        </button>
      `;
    }).join("");

    els.simRail.querySelectorAll("[data-sim-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeSimId = btn.dataset.simId;
        renderSimulator();
      });
    });

    // 3. Render Active Scenario Stage (strict zero-hindsight before choice!)
    const chosenKey = (state.simAnswers || {})[active.id] || null;
    const chosenOpt = chosenKey ? active.options.find((o) => o.key === chosenKey) : null;
    const activeIdx = SIMULATOR.findIndex((s) => s.id === active.id);
    const nextScenario = SIMULATOR[(activeIdx + 1) % SIMULATOR.length];

    const factsHtml = active.facts
      .map(
        (fact, idx) => `
          <div class="sim-fact-card">
            <span class="sim-fact-num">FACT 0${idx + 1}</span>
            <p>${escapeHtml(fact)}</p>
          </div>
        `
      )
      .join("");

    const optionsHtml = active.options
      .map((opt) => {
        const isChosen = chosenKey === opt.key;
        const isBest = Boolean(chosenOpt) && opt.key === active.bestKey;
        const stateCls = chosenOpt
          ? isBest
            ? "is-best"
            : isChosen
              ? "is-chosen-other"
              : "is-dimmed"
          : "";
        return `
          <button
            type="button"
            class="sim-option-card ${isChosen ? "selected" : ""} ${stateCls}"
            data-sim-choice="${escapeHtml(opt.key)}"
            ${chosenOpt ? "disabled" : ""}
          >
            <span class="sim-option-key">${escapeHtml(opt.key)}</span>
            <span class="sim-option-body">
              <span class="sim-option-label">${escapeHtml(opt.label)}</span>
              <span class="sim-option-summary">${escapeHtml(opt.summary)}</span>
            </span>
            ${
              chosenOpt
                ? `<span class="sim-option-badge">${isBest ? "Buffett's Move" : isChosen ? `Your Call (${opt.points}/100)` : `${opt.points}/100`}</span>`
                : `<span class="sim-option-cta">Commit &rarr;</span>`
            }
          </button>
        `;
      })
      .join("");

    let revealHtml = "";
    if (chosenOpt) {
      const verdictClass = chosenOpt.points >= 90 ? "verdict-pass" : chosenOpt.points >= 35 ? "verdict-partial" : "verdict-miss";
      const verdictTitle =
        chosenOpt.points >= 90
          ? `Omaha Alignment: ${chosenOpt.points}/100 — Exact Buffett & Munger Call`
          : chosenOpt.points >= 35
            ? `Partial Alignment: ${chosenOpt.points}/100 — Cautious, Not Optimal`
            : `Divergence: ${chosenOpt.points}/100 — Classic Behavioral Trap`;

      const biasChipsHtml = (active.mentalModelNums || [])
        .map((num) => MISJUDGMENT_25.find((b) => b.num === num))
        .filter(Boolean)
        .map(
          (b) => `
            <button type="button" class="sim-bias-chip" data-sim-bias-num="${b.num}">
              #${String(b.num).padStart(2, "0")} ${escapeHtml(b.name)} &rarr;
            </button>
          `
        )
        .join("");

      const relatedVideo = active.relatedVideoId ? allItemsById.get(active.relatedVideoId) : null;
      const relatedLetter = active.relatedLetterId ? allItemsById.get(active.relatedLetterId) : null;
      const relatedCase = active.relatedCaseId ? CASE_STUDIES.find((c) => c.id === active.relatedCaseId) : null;

      revealHtml = `
        <div class="sim-reveal-box ${verdictClass}" id="sim-reveal-box">
          <div class="sim-reveal-head">
            <div>
              <span class="mono-tag">HISTORICAL VERDICT REVEALED</span>
              <h4 class="sim-reveal-title">${escapeHtml(verdictTitle)}</h4>
            </div>
            <button type="button" class="btn-outline btn-xs" id="sim-retry-btn">Try Scenario Again</button>
          </div>

          <p class="sim-reveal-feedback"><strong>Your Call (${escapeHtml(chosenOpt.key)}):</strong> ${escapeHtml(chosenOpt.feedback)}</p>

          <div class="sim-history-grid">
            <div class="sim-history-block">
              <span class="mono-tag">WHAT BUFFETT &amp; MUNGER DID</span>
              <p>${escapeHtml(active.actualDecision)}</p>
            </div>
            <div class="sim-history-block">
              <span class="mono-tag">COMPOUNDING OUTCOME</span>
              <p>${escapeHtml(active.actualOutcome)}</p>
            </div>
          </div>

          ${
            biasChipsHtml
              ? `
            <div class="sim-models-row">
              <span class="mono-tag">MUNGER TENDENCIES IN PLAY</span>
              <div class="sim-bias-chips">${biasChipsHtml}</div>
            </div>
          `
              : ""
          }

          <div class="sim-crosslinks">
            ${
              relatedVideo && relatedVideo.youtubeId
                ? `<button type="button" class="btn-primary btn-sm" data-sim-watch="${escapeHtml(relatedVideo.id)}">&#9654; Watch Related Broadcast (${relatedVideo.year})</button>`
                : ""
            }
            ${
              relatedLetter
                ? `<a href="${escapeHtml(relatedLetter.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm">Open Primary Source (${relatedLetter.year}) &#8599;</a>`
                : ""
            }
            ${
              relatedCase
                ? `<button type="button" class="btn-outline btn-sm" data-sim-case="${escapeHtml(relatedCase.id)}">Read Case Study (${escapeHtml(relatedCase.company)})</button>`
                : ""
            }
            <button type="button" class="btn-outline btn-sm sim-next-btn" id="sim-next-btn">
              Next Decision (#${String(nextScenario.num).padStart(2, "0")}) &rarr;
            </button>
          </div>
        </div>
      `;
    }

    els.simStage.innerHTML = `
      <article class="sim-briefing-card">
        <div class="sim-briefing-top">
          <span class="mono-tag">DECISION ${String(active.num).padStart(2, "0")} OF ${SIMULATOR.length} &middot; ${escapeHtml(active.dateLabel)}</span>
          <span class="sim-pillar-badge">${escapeHtml(active.pillar)}</span>
        </div>

        <h3 class="sim-briefing-title">${escapeHtml(active.title)}</h3>
        <p class="sim-briefing-setting">${escapeHtml(active.setting)}</p>

        <div class="sim-facts-section">
          <span class="mono-tag">POINT-IN-TIME BRIEFING DOSSIER (ZERO HINDSIGHT)</span>
          <div class="sim-facts-grid">${factsHtml}</div>
        </div>

        <div class="sim-prompt-section">
          <h4 class="sim-prompt-title">${escapeHtml(active.prompt)}</h4>
          <div class="sim-options-list">${optionsHtml}</div>
        </div>

        ${revealHtml}
      </article>
    `;

    // Bind option commits
    els.simStage.querySelectorAll("[data-sim-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.simAnswers[active.id]) return;
        state.simAnswers[active.id] = btn.dataset.simChoice;
        saveSimAnswers();
        recordPracticeRep(1);
        renderSimulator();
        renderNotebookPanel();
        renderDojoScorecard();
        updateDailyTriggerUi();
      });
    });

    const retryBtn = els.simStage.querySelector("#sim-retry-btn");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        delete state.simAnswers[active.id];
        saveSimAnswers();
        renderSimulator();
        renderNotebookPanel();
        renderDojoScorecard();
        updateDailyTriggerUi();
      });
    }

    const nextBtn = els.simStage.querySelector("#sim-next-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        state.activeSimId = nextScenario.id;
        renderSimulator();
        els.simStage.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }

    els.simStage.querySelectorAll("[data-sim-bias-num]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const b = MISJUDGMENT_25.find((x) => x.num === Number(btn.dataset.simBiasNum));
        state.biasCategoryFilter = "all";
        state.biasSearchQuery = b ? b.name : "";
        if (els.biasSearch) els.biasSearch.value = state.biasSearchQuery;
        if (els.biasCategoryTabs) {
          els.biasCategoryTabs.querySelectorAll(".filter-tab").forEach((t) => {
            const on = t.dataset.category === "all";
            t.classList.toggle("active", on);
            t.setAttribute("aria-selected", String(on));
          });
        }
        renderMisjudgmentAtlas();
        setConcordanceMode("biases");
        setActiveSection("wisdom");
      });
    });

    els.simStage.querySelectorAll("[data-sim-watch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const vid = allItemsById.get(btn.dataset.simWatch);
        if (vid && vid.youtubeId) {
          playSpecificVideoOnTv(vid);
        }
      });
    });

    els.simStage.querySelectorAll("[data-sim-case]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cs = CASE_STUDIES.find((c) => c.id === btn.dataset.simCase);
        if (cs) {
          setCasesSubTab("cases");
          setActiveSection("cases");
          openCaseDossier(cs.id);
        }
      });
    });
  }

  /* ========================================================================
     Charlie Munger's 25 Standard Causes of Human Misjudgment Atlas
     ======================================================================== */
  function renderMisjudgmentAtlas() {
    if (!els.biasGrid || MISJUDGMENT_25.length === 0) return;

    const q = state.biasSearchQuery.trim().toLowerCase();
    const filtered = MISJUDGMENT_25.filter((b) => {
      if (state.biasCategoryFilter !== "all" && b.category !== state.biasCategoryFilter) {
        return false;
      }
      if (q) {
        const hay = `${b.num} ${b.name} ${b.definition} ${b.investingTrap} ${b.antidote}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      els.biasGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>No tendencies match "${escapeHtml(state.biasSearchQuery)}"</h3>
          <p>Try clearing the search term or switching back to All 25 tendencies.</p>
        </div>
      `;
      if (els.biasesMoreWrap) els.biasesMoreWrap.hidden = true;
      return;
    }

    const shouldCap = !state.biasesShowAll && !q && state.biasCategoryFilter === "all" && filtered.length > 12;
    const shown = shouldCap ? filtered.slice(0, 12) : filtered;

    els.biasGrid.innerHTML = shown
      .map((b) => {
        const numLabel = String(b.num).padStart(2, "0");
        return `
          <article class="bias-card">
            <div class="bias-top">
              <span class="bias-num">#${numLabel}</span>
              <span class="bias-cat">${escapeHtml(b.categoryLabel)}</span>
            </div>
            <h3 class="bias-title">${escapeHtml(b.name)}</h3>
            <p class="bias-def">${escapeHtml(b.definition)}</p>
            <div class="bias-notes">
              <p class="bias-note trap"><strong>Trap:</strong> ${escapeHtml(b.investingTrap)}</p>
              <p class="bias-note antidote"><strong>Antidote:</strong> ${escapeHtml(b.antidote)}</p>
            </div>
          </article>
        `;
      })
      .join("");

    if (els.biasesMoreWrap) {
      if (shouldCap) {
        els.biasesMoreWrap.hidden = false;
        els.biasesMoreWrap.innerHTML = `<button type="button" class="section-more-btn" id="biases-show-all-btn">Show all ${filtered.length} misjudgments (${filtered.length - shown.length} more) &darr;</button>`;
        const btn = els.biasesMoreWrap.querySelector("#biases-show-all-btn");
        if (btn) btn.addEventListener("click", () => { state.biasesShowAll = true; renderMisjudgmentAtlas(); });
      } else if (state.biasesShowAll && !q && state.biasCategoryFilter === "all" && filtered.length > 12) {
        els.biasesMoreWrap.hidden = false;
        els.biasesMoreWrap.innerHTML = `<button type="button" class="section-more-btn" id="biases-collapse-btn">Show compact 12 tendencies &uarr;</button>`;
        const btn = els.biasesMoreWrap.querySelector("#biases-collapse-btn");
        if (btn) btn.addEventListener("click", () => { state.biasesShowAll = false; renderMisjudgmentAtlas(); });
      } else {
        els.biasesMoreWrap.hidden = true;
      }
    }
  }

  /* ========================================================================
     The Buffett & Munger Analytical Workshop (Pure Client-Side Sandbox)
     ======================================================================== */
  function fmtCurrency(n, decimals = 0) {
    if (!Number.isFinite(n)) return "$0";
    const sign = n < 0 ? "-" : "";
    const abs = Math.abs(n);
    if (abs >= 1e6) return `${sign}$${(abs / 1e6).toFixed(2)}M`;
    return `${sign}$${abs.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    })}`;
  }

  function fmtMillions(n) {
    if (!Number.isFinite(n)) return "$0M";
    const sign = n < 0 ? "-" : "";
    const abs = Math.abs(n);
    if (abs >= 1000) return `${sign}$${(abs / 1000).toFixed(2)}B`;
    return `${sign}$${abs.toFixed(1)}M`;
  }

  const WORKSHOP_TOOL_GROUPS = {
    "owner-earnings": "valuation",
    compounding: "valuation",
    buybacks: "valuation",
    kelly: "valuation",
    checklist: "research",
    scuttlebutt: "research",
    memo: "research",
    compare: "research",
    "track-record": "data",
    empire: "data",
    flashcards: "data"
  };

  function setWorkshopGroup(groupName, autoSelectFirst = false) {
    const valid = new Set(["valuation", "research", "data"]);
    const g = valid.has(groupName) ? groupName : "valuation";
    state.workshopGroup = g;
    if (els.workshopGroupTabs) {
      els.workshopGroupTabs.querySelectorAll("[data-wgroup]").forEach((btn) => {
        const active = btn.dataset.wgroup === g;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
      });
    }
    if (els.workshopTabs) {
      let firstInGroup = null;
      els.workshopTabs.querySelectorAll(".filter-tab[data-tool-group]").forEach((btn) => {
        const inGroup = btn.dataset.toolGroup === g;
        btn.hidden = !inGroup;
        if (inGroup && !firstInGroup) firstInGroup = btn.dataset.tool;
      });
      if (autoSelectFirst && firstInGroup && WORKSHOP_TOOL_GROUPS[state.activeWorkshopTool] !== g) {
        setWorkshopTool(firstInGroup);
      }
    }
  }

  function setWorkshopTool(toolName) {
    state.activeWorkshopTool = toolName;
    const grp = WORKSHOP_TOOL_GROUPS[toolName] || "valuation";
    setWorkshopGroup(grp, false);
    if (els.toolOwnerEarnings) els.toolOwnerEarnings.hidden = toolName !== "owner-earnings";
    if (els.toolCompounding) els.toolCompounding.hidden = toolName !== "compounding";
    if (els.toolChecklist) els.toolChecklist.hidden = toolName !== "checklist";
    if (els.toolTrackRecord) els.toolTrackRecord.hidden = toolName !== "track-record";
    if (els.toolEmpire) els.toolEmpire.hidden = toolName !== "empire";
    if (els.toolFlashcards) els.toolFlashcards.hidden = toolName !== "flashcards";
    if (els.toolCompare) els.toolCompare.hidden = toolName !== "compare";
    if (els.toolBuybacks) els.toolBuybacks.hidden = toolName !== "buybacks";
    if (els.toolMemo) els.toolMemo.hidden = toolName !== "memo";
    if (els.toolKelly) els.toolKelly.hidden = toolName !== "kelly";
    if (els.toolScuttlebutt) els.toolScuttlebutt.hidden = toolName !== "scuttlebutt";
    if (els.workshopTabs) {
      els.workshopTabs.querySelectorAll(".filter-tab").forEach((btn) => {
        const active = btn.dataset.tool === toolName;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
      });
    }
    if (toolName === "kelly") renderKellyLab();
    if (toolName === "scuttlebutt") renderScuttlebuttLab();
  }

  function applyOwnerEarningsPreset(key) {
    const presets = {
      sees: { ni: 50, da: 8, capex: 6, wc: 2, growth: 8, discount: 10, terminal: 14, mos: 30 },
      coke: { ni: 1050, da: 160, capex: 130, wc: 30, growth: 11, discount: 10, terminal: 16, mos: 25 },
      textiles: { ni: 12, da: 14, capex: 24, wc: 4, growth: 1, discount: 10, terminal: 8, mos: 40 }
    };
    const p = presets[key];
    if (!p || !els.oeNetIncome) return;
    els.oeNetIncome.value = p.ni;
    els.oeDa.value = p.da;
    els.oeCapex.value = p.capex;
    els.oeWc.value = p.wc;
    els.oeGrowth.value = p.growth;
    els.oeDiscount.value = p.discount;
    els.oeTerminal.value = p.terminal;
    els.oeMos.value = p.mos;

    document.querySelectorAll("[data-oe-preset]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.oePreset === key);
    });
    renderOwnerEarnings();
  }

  function renderOwnerEarnings() {
    if (!els.oeResults || !els.oeNetIncome) return;
    const ni = parseFloat(els.oeNetIncome.value) || 0;
    const da = parseFloat(els.oeDa.value) || 0;
    const capex = parseFloat(els.oeCapex.value) || 0;
    const wc = parseFloat(els.oeWc.value) || 0;
    const growth = (parseFloat(els.oeGrowth.value) || 0) / 100;
    const discount = Math.max(0.02, (parseFloat(els.oeDiscount.value) || 10) / 100);
    const terminalMult = Math.max(1, parseFloat(els.oeTerminal.value) || 14);
    const mos = Math.min(80, Math.max(0, parseFloat(els.oeMos.value) || 30)) / 100;

    const naiveCashFlow = ni + da;
    const ownerEarnings = ni + da - capex - wc;

    let pvCashFlows = 0;
    let cf = ownerEarnings;
    for (let yr = 1; yr <= 10; yr++) {
      cf = cf * (1 + growth);
      pvCashFlows += cf / Math.pow(1 + discount, yr);
    }
    const pvTerminal = (cf * terminalMult) / Math.pow(1 + discount, 10);
    const intrinsicValue = Math.max(0, pvCashFlows + pvTerminal);
    const buyTarget = intrinsicValue * (1 - mos);

    const maxBar = Math.max(Math.abs(naiveCashFlow), Math.abs(ownerEarnings), 1);
    const naivePct = Math.min(100, Math.max(4, Math.round((Math.max(0, naiveCashFlow) / maxBar) * 100)));
    const oePct = Math.min(100, Math.max(0, Math.round((Math.max(0, ownerEarnings) / maxBar) * 100)));
    const conversionPct = ni > 0 ? Math.round((ownerEarnings / ni) * 100) : 0;

    const qualityNote =
      ownerEarnings <= 0
        ? "Warning: Maintenance CapEx & working capital consume all reported earnings—classic Berkshire textile-mill value trap."
        : conversionPct >= 95
        ? "Asset-light cash conversion (~100%+ of net income)—resembles See's Candies & Coca-Cola franchise economics."
        : "Moderate capital intensity—verify reinvestment returns exceed your hurdle rate.";

    els.oeResults.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-box ${ownerEarnings > 0 ? "highlight" : "warn"}">
          <span class="kpi-label">Annual Owner Earnings</span>
          <span class="kpi-value">${fmtMillions(ownerEarnings)}</span>
          <span class="kpi-sub">${conversionPct}% of Net Income</span>
        </div>
        <div class="kpi-box">
          <span class="kpi-label">10-Yr Estimated Intrinsic Value</span>
          <span class="kpi-value">${fmtMillions(intrinsicValue)}</span>
          <span class="kpi-sub">PV Cash Flows ${fmtMillions(pvCashFlows)} + Terminal ${fmtMillions(pvTerminal)}</span>
        </div>
        <div class="kpi-box highlight">
          <span class="kpi-label">Max Buy Price (${Math.round(mos * 100)}% Margin of Safety)</span>
          <span class="kpi-value">${fmtMillions(buyTarget)}</span>
          <span class="kpi-sub">Benjamin Graham Ch. 20 discipline</span>
        </div>
        <div class="kpi-box">
          <span class="kpi-label">Naive Cash Flow (NI + D&amp;A)</span>
          <span class="kpi-value">${fmtMillions(naiveCashFlow)}</span>
          <span class="kpi-sub">Ignores ${fmtMillions(capex)} maintenance capex</span>
        </div>
      </div>

      <div class="compare-bars">
        <div class="compare-row">
          <div class="compare-row-top">
            <span>Naive "Cash Flow" (Net Income + D&amp;A)</span>
            <strong>${fmtMillions(naiveCashFlow)}</strong>
          </div>
          <div class="compare-track"><div class="compare-fill brass" style="width:${naivePct}%"></div></div>
        </div>
        <div class="compare-row">
          <div class="compare-row-top">
            <span>True Buffett Owner Earnings (After Maintenance CapEx)</span>
            <strong>${fmtMillions(ownerEarnings)}</strong>
          </div>
          <div class="compare-track"><div class="compare-fill forest" style="width:${oePct}%"></div></div>
        </div>
      </div>

      <p class="case-lesson" style="margin-top:0;">${escapeHtml(qualityNote)}</p>
    `;
  }

  function renderCompoundingChart() {
    if (!els.cmpResults || !els.cmpInit) return;
    const initCap = parseFloat(els.cmpInit.value) || 10000;
    const annualContrib = parseFloat(els.cmpContrib.value) || 0;
    const grossRate = (parseFloat(els.cmpReturn.value) || 10) / 100;
    const feeRate = (parseFloat(els.cmpFee.value) || 2) / 100;
    const years = parseInt(els.cmpYears.value, 10) || 35;

    els.cmpInitVal.textContent = fmtCurrency(initCap);
    els.cmpContribVal.textContent = `${fmtCurrency(annualContrib)} / yr`;
    els.cmpReturnVal.textContent = `${(grossRate * 100).toFixed(1)}%`;
    els.cmpFeeVal.textContent = `${(feeRate * 100).toFixed(2)}% / yr`;
    els.cmpYearsVal.textContent = `${years} years`;

    const indexFee = 0.0005; // 0.05% low-cost index benchmark
    const rLow = Math.max(-0.5, grossRate - indexFee);
    const rHigh = Math.max(-0.5, grossRate - feeRate);

    const lowPts = [initCap];
    const highPts = [initCap];
    for (let y = 1; y <= years; y++) {
      lowPts.push(lowPts[y - 1] * (1 + rLow) + annualContrib);
      highPts.push(highPts[y - 1] * (1 + rHigh) + annualContrib);
    }

    const finalLow = lowPts[years];
    const finalHigh = highPts[years];
    const totalContributed = initCap + annualContrib * years;
    const feeLost = Math.max(0, finalLow - finalHigh);
    const feeSharePct = finalLow > 0 ? Math.round((feeLost / finalLow) * 100) : 0;

    // Build crisp inline SVG dual-curve chart (viewBox 480x190)
    const W = 480;
    const H = 190;
    const padL = 12;
    const padR = 12;
    const padT = 16;
    const padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxY = Math.max(finalLow, finalHigh, 1);

    const toX = (i) => padL + (i / years) * plotW;
    const toY = (v) => padT + plotH - (v / maxY) * plotH;

    const lowPath = lowPts.map((v, i) => `${i === 0 ? "M" : "L"}${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(" ");
    const highPath = highPts.map((v, i) => `${i === 0 ? "M" : "L"}${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(" ");
    const areaBetween = `${lowPath} ` + highPts
      .slice()
      .reverse()
      .map((v, idx) => `L${toX(years - idx).toFixed(1)},${toY(v).toFixed(1)}`)
      .join(" ") + " Z";

    els.cmpResults.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-box highlight">
          <span class="kpi-label">Low-Cost Compounding (0.05% Fee)</span>
          <span class="kpi-value">${fmtCurrency(finalLow)}</span>
          <span class="kpi-sub">${(finalLow / Math.max(1, totalContributed)).toFixed(1)}&times; total cash invested</span>
        </div>
        <div class="kpi-box">
          <span class="kpi-label">High-Fee Outcome (${(feeRate * 100).toFixed(2)}% Fee)</span>
          <span class="kpi-value">${fmtCurrency(finalHigh)}</span>
          <span class="kpi-sub">Total principal contributed: ${fmtCurrency(totalContributed)}</span>
        </div>
        <div class="kpi-box warn" style="grid-column: 1 / -1;">
          <span class="kpi-label">Wealth Confiscated by Wall Street "Helpers" Over ${years} Years</span>
          <span class="kpi-value">${fmtCurrency(feeLost)} (${feeSharePct}% of ending wealth)</span>
          <span class="kpi-sub">Buffett's 2005 Gotrocks Rule: compounding works exponentially both for returns and for frictional fee drag.</span>
        </div>
      </div>

      <div class="cmp-chart-wrap">
        <div class="cmp-chart-legend">
          <span><span class="legend-swatch" style="background:var(--accent-primary);"></span>Low-Cost (0.05%)</span>
          <span><span class="legend-swatch" style="background:var(--accent-brass);"></span>With ${(feeRate * 100).toFixed(2)}% Annual Fee</span>
        </div>
        <svg class="cmp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Compounding comparison chart showing low-cost vs high-fee growth over ${years} years">
          <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="var(--border-strong)" stroke-width="1" />
          <line x1="${padL}" y1="${padT + plotH * 0.5}" x2="${W - padR}" y2="${padT + plotH * 0.5}" stroke="var(--border-hairline)" stroke-dasharray="3 3" stroke-width="1" />
          <path d="${areaBetween}" fill="var(--accent-brass-soft)" />
          <path d="${lowPath}" fill="none" stroke="var(--accent-primary)" stroke-width="2.6" stroke-linecap="round" />
          <path d="${highPath}" fill="none" stroke="var(--accent-brass)" stroke-width="2.2" stroke-dasharray="5 3" stroke-linecap="round" />
          <circle cx="${toX(years).toFixed(1)}" cy="${toY(finalLow).toFixed(1)}" r="4" fill="var(--accent-primary)" />
          <circle cx="${toX(years).toFixed(1)}" cy="${toY(finalHigh).toFixed(1)}" r="4" fill="var(--accent-brass)" />
          <text x="${padL}" y="${H - 6}" font-size="10" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">Yr 0</text>
          <text x="${(padL + plotW * 0.5).toFixed(1)}" y="${H - 6}" text-anchor="middle" font-size="10" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">Yr ${Math.round(years / 2)}</text>
          <text x="${W - padR}" y="${H - 6}" text-anchor="end" font-size="10" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">Yr ${years}</text>
        </svg>
      </div>
    `;
  }

  function applyChecklistPreset(preset) {
    state.checklistAnswers = {};
    if (preset === "sees") {
      CHECKLIST_ITEMS.forEach((item) => {
        state.checklistAnswers[item.id] = "pass";
      });
    } else if (preset === "airline") {
      CHECKLIST_ITEMS.forEach((item, idx) => {
        state.checklistAnswers[item.id] = [0, 1].includes(idx) ? "pass" : [3, 4, 5, 8, 10].includes(idx) ? "fail" : "unsure";
      });
    }
    saveChecklistAnswers();
    renderChecklist();
    renderNotebookPanel();
  }

  function renderChecklist() {
    if (!els.checklistGrid || !els.checklistVerdict || CHECKLIST_ITEMS.length === 0) return;

    let passes = 0;
    let fails = 0;
    let answered = 0;
    CHECKLIST_ITEMS.forEach((item) => {
      const ans = state.checklistAnswers[item.id];
      if (ans) answered += 1;
      if (ans === "pass") passes += 1;
      if (ans === "fail") fails += 1;
    });

    let verdictClass = "";
    let verdictText = `Answered ${answered} / ${CHECKLIST_ITEMS.length} · Score a business below`;
    if (answered >= 6) {
      if (fails === 0 && passes >= 10) {
        verdictClass = "fat-pitch";
        verdictText = `Verdict: Fat Pitch — Swing Hard (${passes}/${CHECKLIST_ITEMS.length} Pass)`;
      } else if (fails >= 2) {
        verdictClass = "too-hard";
        verdictText = `Verdict: "Too Hard" Pile — Pass (${fails} Red Flags)`;
      } else {
        verdictClass = "watchlist";
        verdictText = `Verdict: Watchlist — Wait for Mr. Market (${passes} Pass · ${fails} Fail)`;
      }
    }

    els.checklistVerdict.innerHTML = `<span class="verdict-pill ${verdictClass}">${escapeHtml(verdictText)}</span>`;

    els.checklistGrid.innerHTML = CHECKLIST_ITEMS.map((item) => {
      const val = state.checklistAnswers[item.id] || "";
      return `
        <div class="chk-card">
          <div>
            <span class="chk-pillar">${escapeHtml(item.pillar)}</span>
            <p class="chk-text">${escapeHtml(item.text)}</p>
          </div>
          <div class="chk-choices" role="group" aria-label="${escapeHtml(item.text)}">
            <button type="button" class="chk-btn ${val === "pass" ? "active-pass" : ""}" data-chk-id="${escapeHtml(item.id)}" data-chk-val="pass">Pass</button>
            <button type="button" class="chk-btn ${val === "unsure" ? "active-unsure" : ""}" data-chk-id="${escapeHtml(item.id)}" data-chk-val="unsure">Uncertain</button>
            <button type="button" class="chk-btn ${val === "fail" ? "active-fail" : ""}" data-chk-id="${escapeHtml(item.id)}" data-chk-val="fail">Fail</button>
          </div>
        </div>
      `;
    }).join("");

    els.checklistGrid.querySelectorAll("[data-chk-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.chkId;
        const val = btn.dataset.chkVal;
        state.checklistAnswers[id] = state.checklistAnswers[id] === val ? "" : val;
        saveChecklistAnswers();
        renderChecklist();
        renderNotebookPanel();
      });
    });
  }

  function fmtCompactDollar(n) {
    if (!Number.isFinite(n)) return "$0";
    const abs = Math.abs(n);
    if (abs >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
    if (abs >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
    if (abs >= 1e4) return `$${(n / 1e3).toFixed(1)}K`;
    return `$${Math.round(n).toLocaleString("en-US")}`;
  }

  function fmtPctSigned(v) {
    const sign = v > 0 ? "+" : "";
    return `${sign}${v.toFixed(1)}%`;
  }

  function renderPartnershipTrackRecord() {
    if (!els.trackRecordStage || PARTNERSHIP_PERF.length === 0) return;

    const stake = state.trackStake || 10000;
    const rows = PARTNERSHIP_PERF;
    const startYear = rows[0].year;
    const endYear = rows[rows.length - 1].year;

    const grossSeries = [{ year: startYear - 1, val: stake }];
    const netSeries = [{ year: startYear - 1, val: stake }];
    const dowSeries = [{ year: startYear - 1, val: stake }];
    let grossVal = stake;
    let netVal = stake;
    let dowVal = stake;
    let wins = 0;

    rows.forEach((r) => {
      grossVal *= 1 + r.gross / 100;
      netVal *= 1 + r.net / 100;
      dowVal *= 1 + r.dow / 100;
      if (r.gross > r.dow) wins += 1;
      grossSeries.push({ year: r.year, val: grossVal });
      netSeries.push({ year: r.year, val: netVal });
      dowSeries.push({ year: r.year, val: dowVal });
    });

    const grossMult = grossVal / stake;
    const netMult = netVal / stake;
    const dowMult = dowVal / stake;

    const W = 540;
    const H = 235;
    const padL = 62;
    const padR = 16;
    const padT = 18;
    const padB = 28;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const allVals = [...grossSeries.map((p) => p.val), ...dowSeries.map((p) => p.val)];
    const minVal = Math.max(1, Math.min(...allVals));
    const maxVal = Math.max(...allVals, stake * 1.1);
    const useLog = state.trackScale === "log";

    const toX = (idx) => padL + (idx / Math.max(1, grossSeries.length - 1)) * plotW;
    const toY = (val) => {
      if (useLog) {
        const lo = Math.log10(minVal * 0.85);
        const hi = Math.log10(maxVal * 1.15);
        const frac = (Math.log10(Math.max(val, 1)) - lo) / Math.max(0.01, hi - lo);
        return padT + plotH - frac * plotH;
      }
      const frac = val / (maxVal * 1.05);
      return padT + plotH - frac * plotH;
    };

    const grossPath = grossSeries.map((p, i) => `${i === 0 ? "M" : "L"}${toX(i).toFixed(1)},${toY(p.val).toFixed(1)}`).join(" ");
    const netPath = netSeries.map((p, i) => `${i === 0 ? "M" : "L"}${toX(i).toFixed(1)},${toY(p.val).toFixed(1)}`).join(" ");
    const dowPath = dowSeries.map((p, i) => `${i === 0 ? "M" : "L"}${toX(i).toFixed(1)},${toY(p.val).toFixed(1)}`).join(" ");
    const areaBetween = `${grossPath} ` + dowSeries
      .slice()
      .reverse()
      .map((p, revIdx) => `L${toX(dowSeries.length - 1 - revIdx).toFixed(1)},${toY(p.val).toFixed(1)}`)
      .join(" ") + " Z";

    const yTicks = [];
    for (let k = 0; k <= 3; k++) {
      const frac = k / 3;
      const tickVal = useLog
        ? Math.pow(10, Math.log10(minVal * 0.85) + frac * (Math.log10(maxVal * 1.15) - Math.log10(minVal * 0.85)))
        : frac * (maxVal * 1.05);
      yTicks.push({ val: tickVal, y: padT + plotH - frac * plotH });
    }

    const midIdx = Math.floor(grossSeries.length / 2);
    const ledgerRowsHtml = rows
      .map((r) => {
        const spread = r.gross - r.dow;
        const isYearMatch = state.selectedYear !== null && r.year === state.selectedYear;
        return `
          <tr class="tr-row ${isYearMatch ? "year-match" : ""}" data-tr-year="${r.year}" title="Click to jump Right-Side Year Scroller to ${r.year}">
            <td><button type="button" class="tr-year-link" data-tr-year="${r.year}">${r.year}</button></td>
            <td class="num tr-pos">${fmtPctSigned(r.gross)}</td>
            <td class="num tr-pos">${fmtPctSigned(r.net)}</td>
            <td class="num ${r.dow >= 0 ? "" : "tr-neg"}">${fmtPctSigned(r.dow)}</td>
            <td class="num ${spread >= 0 ? "tr-pos" : "tr-neg"}">${fmtPctSigned(spread)}</td>
            <td class="tr-note-cell">${escapeHtml(r.note)}</td>
          </tr>
        `;
      })
      .join("");

    const bucketsHtml = PARTNERSHIP_BUCKETS.map(
      (b) => `
        <div class="bpl-bucket-card">
          <div class="bpl-bucket-top">
            <h4 class="bpl-bucket-name">${escapeHtml(b.name)}</h4>
            <span class="mono-tag">${escapeHtml(b.share)}</span>
          </div>
          <p class="bpl-bucket-role"><strong>Strategy:</strong> ${escapeHtml(b.role)}</p>
          <p class="bpl-bucket-ex"><strong>Iconic Moves:</strong> ${escapeHtml(b.examples)}</p>
          <p class="bpl-bucket-lesson">${escapeHtml(b.lesson)}</p>
        </div>
      `
    ).join("");

    els.trackRecordStage.innerHTML = `
      <div class="tr-kpi-grid">
        <div class="kpi-box highlight">
          <span class="kpi-label">BPL Gross (1957&ndash;1969)</span>
          <span class="kpi-value">${fmtCompactDollar(grossVal)}</span>
          <span class="kpi-sub">${grossMult.toFixed(1)}&times; starting ${fmtCurrency(stake)} (${PARTNERSHIP_META.grossCagr || 29.5}% CAGR)</span>
        </div>
        <div class="kpi-box highlight">
          <span class="kpi-label">Limited Partners Net</span>
          <span class="kpi-value">${fmtCompactDollar(netVal)}</span>
          <span class="kpi-sub">${netMult.toFixed(1)}&times; after fees (${PARTNERSHIP_META.netCagr || 23.8}% net CAGR)</span>
        </div>
        <div class="kpi-box">
          <span class="kpi-label">Dow Jones w/ Dividends</span>
          <span class="kpi-value">${fmtCompactDollar(dowVal)}</span>
          <span class="kpi-sub">${dowMult.toFixed(2)}&times; starting ${fmtCurrency(stake)} (${PARTNERSHIP_META.dowCagr || 7.4}% CAGR)</span>
        </div>
        <div class="kpi-box">
          <span class="kpi-label">Record vs. Dow</span>
          <span class="kpi-value">${wins} / ${rows.length} (100%)</span>
          <span class="kpi-sub">Zero losing years in 13 years</span>
        </div>
      </div>

      <div class="tr-split">
        <div class="tr-chart-card">
          <div class="tr-card-head">
            <h3 class="tr-card-title">Buffett Partnership Ltd. &mdash; Growth of ${fmtCurrency(stake)} (1957&ndash;1969)</h3>
            <span class="tr-card-sub">${useLog ? "Logarithmic scale" : "Linear scale"} &middot; 13 undefeated years</span>
          </div>
          <div class="cmp-chart-legend">
            <span><span class="legend-swatch" style="background:var(--accent-primary);"></span>BPL Gross (29.5%)</span>
            <span><span class="legend-swatch" style="background:#3a7d63;"></span>LP Net (23.8%)</span>
            <span><span class="legend-swatch" style="background:var(--accent-brass);"></span>Dow w/ Div (7.4%)</span>
          </div>
          <svg class="tr-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Buffett Partnership Ltd gross and net returns vs Dow Jones Industrial Average 1957 to 1969">
            ${yTicks
              .map(
                (t) => `
              <line x1="${padL}" y1="${t.y.toFixed(1)}" x2="${W - padR}" y2="${t.y.toFixed(1)}" stroke="var(--border-hairline)" stroke-dasharray="3 3" stroke-width="1" />
              <text x="${padL - 8}" y="${(t.y + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">${escapeHtml(fmtCompactDollar(t.val))}</text>
            `
              )
              .join("")}
            <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="var(--border-strong)" stroke-width="1" />
            <path d="${areaBetween}" fill="var(--accent-primary-soft)" />
            <path d="${grossPath}" fill="none" stroke="var(--accent-primary)" stroke-width="2.5" stroke-linecap="round" />
            <path d="${netPath}" fill="none" stroke="#3a7d63" stroke-width="2" stroke-dasharray="3 2" stroke-linecap="round" />
            <path d="${dowPath}" fill="none" stroke="var(--accent-brass)" stroke-width="2" stroke-dasharray="5 3" stroke-linecap="round" />
            <circle cx="${toX(grossSeries.length - 1).toFixed(1)}" cy="${toY(grossVal).toFixed(1)}" r="4" fill="var(--accent-primary)" />
            <circle cx="${toX(netSeries.length - 1).toFixed(1)}" cy="${toY(netVal).toFixed(1)}" r="3.5" fill="#3a7d63" />
            <circle cx="${toX(dowSeries.length - 1).toFixed(1)}" cy="${toY(dowVal).toFixed(1)}" r="3.5" fill="var(--accent-brass)" />
            <text x="${padL}" y="${H - 7}" font-size="10" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">${startYear - 1}</text>
            <text x="${toX(midIdx).toFixed(1)}" y="${H - 7}" text-anchor="middle" font-size="10" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">${grossSeries[midIdx].year}</text>
            <text x="${W - padR}" y="${H - 7}" text-anchor="end" font-size="10" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">${endYear}</text>
          </svg>
          <p class="workshop-footnote" style="margin-top:10px;">
            ${escapeHtml(PARTNERSHIP_META.footnote || "")}
          </p>
        </div>

        <div class="tr-ledger-card">
          <div class="tr-card-head">
            <h3 class="tr-card-title">BPL Annual Performance Ledger (1957&ndash;1969)</h3>
            <span class="tr-card-sub">13 years &middot; Click row &rarr; Jump Rail</span>
          </div>
          <div class="tr-ledger-scroll">
            <table class="tr-table">
              <thead>
                <tr>
                  <th>Year</th>
                  <th class="num">Gross</th>
                  <th class="num">LP Net</th>
                  <th class="num">Dow</th>
                  <th class="num">Spread</th>
                  <th>Milestone</th>
                </tr>
              </thead>
              <tbody>${ledgerRowsHtml}</tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="tr-holdings-card">
        <div class="tr-card-head">
          <h3 class="tr-card-title">The Three Classic Buffett Partnership Playbooks (1957&ndash;1969)</h3>
          <span class="tr-card-sub">How young Buffett compounded 29.5%/yr before Berkshire Hathaway</span>
        </div>
        <div class="bpl-buckets-grid">${bucketsHtml}</div>
      </div>
    `;

    els.trackRecordStage.querySelectorAll("[data-tr-year]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const yr = Number(el.dataset.trYear);
        if (yr) jumpToYearFromCard(yr);
      });
    });
  }

  function renderTrackRecord() {
    if (!els.trackRecordStage || PERFORMANCE.length === 0) return;

    if (state.trackDataset === "partnership" && PARTNERSHIP_PERF.length > 0) {
      renderPartnershipTrackRecord();
      return;
    }

    const rows =
      state.trackEra === "all"
        ? PERFORMANCE
        : PERFORMANCE.filter((r) => r.era === state.trackEra);

    if (rows.length === 0) return;

    const stake = state.trackStake || 10000;
    const isFullSpan = state.trackEra === "all";
    const startYear = rows[0].year;
    const endYear = rows[rows.length - 1].year;

    const brkSeries = [{ year: startYear - 1, val: stake }];
    const spSeries = [{ year: startYear - 1, val: stake }];
    let brkVal = stake;
    let spVal = stake;
    let brkWins = 0;

    rows.forEach((r) => {
      brkVal *= 1 + r.brk / 100;
      spVal *= 1 + r.sp500 / 100;
      if (r.brk > r.sp500) brkWins += 1;
      brkSeries.push({ year: r.year, val: brkVal });
      spSeries.push({ year: r.year, val: spVal });
    });

    const brkMult = brkVal / stake;
    const spMult = spVal / stake;
    const brkCagr = isFullSpan && PERF_META.officialBrkCagr
      ? PERF_META.officialBrkCagr
      : (Math.pow(brkMult, 1 / rows.length) - 1) * 100;
    const spCagr = isFullSpan && PERF_META.officialSpCagr
      ? PERF_META.officialSpCagr
      : (Math.pow(spMult, 1 / rows.length) - 1) * 100;
    const winPct = Math.round((brkWins / rows.length) * 100);

    // Build SVG Cumulative Growth Chart (viewBox 540x235)
    const W = 540;
    const H = 235;
    const padL = 62;
    const padR = 16;
    const padT = 18;
    const padB = 28;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const allVals = [...brkSeries.map((p) => p.val), ...spSeries.map((p) => p.val)];
    const minVal = Math.max(1, Math.min(...allVals));
    const maxVal = Math.max(...allVals, stake * 1.1);
    const useLog = state.trackScale === "log";

    const toX = (idx) => padL + (idx / Math.max(1, brkSeries.length - 1)) * plotW;
    const toY = (val) => {
      if (useLog) {
        const lo = Math.log10(minVal * 0.85);
        const hi = Math.log10(maxVal * 1.15);
        const frac = (Math.log10(Math.max(val, 1)) - lo) / Math.max(0.01, hi - lo);
        return padT + plotH - frac * plotH;
      }
      const frac = val / (maxVal * 1.05);
      return padT + plotH - frac * plotH;
    };

    const brkPath = brkSeries.map((p, i) => `${i === 0 ? "M" : "L"}${toX(i).toFixed(1)},${toY(p.val).toFixed(1)}`).join(" ");
    const spPath = spSeries.map((p, i) => `${i === 0 ? "M" : "L"}${toX(i).toFixed(1)},${toY(p.val).toFixed(1)}`).join(" ");
    const areaBetween = `${brkPath} ` + spSeries
      .slice()
      .reverse()
      .map((p, revIdx) => `L${toX(spSeries.length - 1 - revIdx).toFixed(1)},${toY(p.val).toFixed(1)}`)
      .join(" ") + " Z";

    // Y-axis ticks (4 crisp ticks)
    const yTicks = [];
    for (let k = 0; k <= 3; k++) {
      const frac = k / 3;
      const tickVal = useLog
        ? Math.pow(10, Math.log10(minVal * 0.85) + frac * (Math.log10(maxVal * 1.15) - Math.log10(minVal * 0.85)))
        : frac * (maxVal * 1.05);
      const yPos = padT + plotH - frac * plotH;
      yTicks.push({ val: tickVal, y: yPos });
    }

    // Optional Active Year vertical marker when synced with Right-Side Year Scroller
    let activeYearMarker = "";
    if (state.selectedYear !== null) {
      const matchIdx = brkSeries.findIndex((p) => p.year === state.selectedYear);
      if (matchIdx > 0) {
        const mx = toX(matchIdx).toFixed(1);
        const mBrkY = toY(brkSeries[matchIdx].val).toFixed(1);
        const mSpY = toY(spSeries[matchIdx].val).toFixed(1);
        activeYearMarker = `
          <line x1="${mx}" y1="${padT}" x2="${mx}" y2="${padT + plotH}" stroke="var(--accent-brass)" stroke-width="1.4" stroke-dasharray="3 3" />
          <circle cx="${mx}" cy="${mBrkY}" r="4.5" fill="var(--accent-primary)" stroke="var(--bg-surface)" stroke-width="1.5" />
          <circle cx="${mx}" cy="${mSpY}" r="4" fill="var(--accent-brass)" stroke="var(--bg-surface)" stroke-width="1.5" />
        `;
      }
    }

    const midIdx = Math.floor(brkSeries.length / 2);
    const ledgerRowsHtml = rows
      .map((r) => {
        const spread = r.brk - r.sp500;
        const isYearMatch = state.selectedYear !== null && r.year === state.selectedYear;
        return `
          <tr class="tr-row ${isYearMatch ? "year-match" : ""}" data-tr-year="${r.year}" title="Click to jump Right-Side Year Scroller to ${r.year}">
            <td><button type="button" class="tr-year-link" data-tr-year="${r.year}">${r.year}</button></td>
            <td class="num ${r.brk >= 0 ? "tr-pos" : "tr-neg"}">${fmtPctSigned(r.brk)}</td>
            <td class="num ${r.sp500 >= 0 ? "" : "tr-neg"}">${fmtPctSigned(r.sp500)}</td>
            <td class="num ${spread >= 0 ? "tr-pos" : "tr-neg"}">${fmtPctSigned(spread)}</td>
            <td class="tr-note-cell">${escapeHtml(r.note)}</td>
          </tr>
        `;
      })
      .join("");

    // Official 2025 Core Four Holdings Table
    let totalCost = 0;
    let totalMkt = 0;
    let totalDiv = 0;
    const holdingsRowsHtml = CORE_HOLDINGS_2025.map((h) => {
      totalCost += h.costMillions;
      totalMkt += h.marketMillions;
      totalDiv += h.dividendsMillions;
      const mult = h.marketMillions / h.costMillions;
      const yieldOnCost = (h.dividendsMillions / h.costMillions) * 100;
      return `
        <tr class="tr-row" data-tr-year="${h.yearInitiated}" title="Jump Year Scroller to ${h.yearInitiated}">
          <td><strong>${escapeHtml(h.company)}</strong> <span class="mono-tag">${h.yearInitiated}</span></td>
          <td class="num">${h.ownershipPct.toFixed(1)}%</td>
          <td class="num">$${h.costMillions.toLocaleString("en-US")}M</td>
          <td class="num tr-pos">$${h.marketMillions.toLocaleString("en-US")}M</td>
          <td class="num">${mult.toFixed(1)}&times;</td>
          <td class="num">$${h.dividendsMillions.toLocaleString("en-US")}M <span class="tr-card-sub">(${yieldOnCost.toFixed(1)}% YoC)</span></td>
        </tr>
      `;
    }).join("");

    const totalMult = totalCost > 0 ? totalMkt / totalCost : 0;
    const totalYoc = totalCost > 0 ? (totalDiv / totalCost) * 100 : 0;

    els.trackRecordStage.innerHTML = `
      <div class="tr-kpi-grid">
        <div class="kpi-box highlight">
          <span class="kpi-label">Berkshire (${startYear}&ndash;${endYear})</span>
          <span class="kpi-value">${fmtCompactDollar(brkVal)}</span>
          <span class="kpi-sub">${brkMult >= 100 ? Math.round(brkMult).toLocaleString("en-US") : brkMult.toFixed(1)}&times; starting ${fmtCurrency(stake)}</span>
        </div>
        <div class="kpi-box">
          <span class="kpi-label">S&amp;P 500 w/ Dividends</span>
          <span class="kpi-value">${fmtCompactDollar(spVal)}</span>
          <span class="kpi-sub">${spMult >= 100 ? Math.round(spMult).toLocaleString("en-US") : spMult.toFixed(1)}&times; starting ${fmtCurrency(stake)}</span>
        </div>
        <div class="kpi-box highlight">
          <span class="kpi-label">Compounded Annual Gain</span>
          <span class="kpi-value">${brkCagr.toFixed(1)}% vs. ${spCagr.toFixed(1)}%</span>
          <span class="kpi-sub">${isFullSpan ? "Official 2025 AR (+6,099,294% vs +46,061%)" : `${fmtPctSigned(brkCagr - spCagr)}/yr annualized spread`}</span>
        </div>
        <div class="kpi-box">
          <span class="kpi-label">Years Outperformed</span>
          <span class="kpi-value">${brkWins} / ${rows.length} (${winPct}%)</span>
          <span class="kpi-sub">Asymmetric upside &amp; down-market defense</span>
        </div>
      </div>

      <div class="tr-split">
        <div class="tr-chart-card">
          <div class="tr-card-head">
            <h3 class="tr-card-title">Growth of ${fmtCurrency(stake)} (${startYear}&ndash;${endYear})</h3>
            <span class="tr-card-sub">${useLog ? "Logarithmic scale" : "Linear scale"} &middot; Click any year row to sync rail</span>
          </div>
          <div class="cmp-chart-legend">
            <span><span class="legend-swatch" style="background:var(--accent-primary);"></span>Berkshire Hathaway (Per-Share Market Value)</span>
            <span><span class="legend-swatch" style="background:var(--accent-brass);"></span>S&amp;P 500 (Dividends Included)</span>
          </div>
          <svg class="tr-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Berkshire Hathaway vs S&amp;P 500 cumulative growth chart from ${startYear} to ${endYear}">
            ${yTicks
              .map(
                (t) => `
              <line x1="${padL}" y1="${t.y.toFixed(1)}" x2="${W - padR}" y2="${t.y.toFixed(1)}" stroke="var(--border-hairline)" stroke-dasharray="3 3" stroke-width="1" />
              <text x="${padL - 8}" y="${(t.y + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">${escapeHtml(fmtCompactDollar(t.val))}</text>
            `
              )
              .join("")}
            <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="var(--border-strong)" stroke-width="1" />
            <path d="${areaBetween}" fill="var(--accent-primary-soft)" />
            <path d="${brkPath}" fill="none" stroke="var(--accent-primary)" stroke-width="2.5" stroke-linecap="round" />
            <path d="${spPath}" fill="none" stroke="var(--accent-brass)" stroke-width="2.1" stroke-dasharray="5 3" stroke-linecap="round" />
            ${activeYearMarker}
            <circle cx="${toX(brkSeries.length - 1).toFixed(1)}" cy="${toY(brkVal).toFixed(1)}" r="4" fill="var(--accent-primary)" />
            <circle cx="${toX(spSeries.length - 1).toFixed(1)}" cy="${toY(spVal).toFixed(1)}" r="3.5" fill="var(--accent-brass)" />
            <text x="${padL}" y="${H - 7}" font-size="10" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">${startYear - 1}</text>
            <text x="${toX(midIdx).toFixed(1)}" y="${H - 7}" text-anchor="middle" font-size="10" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">${brkSeries[midIdx].year}</text>
            <text x="${W - padR}" y="${H - 7}" text-anchor="end" font-size="10" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">${endYear}</text>
          </svg>
          <p class="workshop-footnote" style="margin-top:10px;">
            ${escapeHtml(PERF_META.footnote || "")}
            <a href="${escapeHtml(PERF_META.sourceUrl || "#")}" target="_blank" rel="noopener noreferrer">Official 2025 Annual Report PDF &#8599;</a>
          </p>
        </div>

        <div class="tr-ledger-card">
          <div class="tr-card-head">
            <h3 class="tr-card-title">Annual Percentage Change Ledger</h3>
            <span class="tr-card-sub">${rows.length} years &middot; Click row &rarr; Jump Rail</span>
          </div>
          <div class="tr-ledger-scroll">
            <table class="tr-table">
              <thead>
                <tr>
                  <th>Year</th>
                  <th class="num">BRK %</th>
                  <th class="num">S&amp;P 500</th>
                  <th class="num">Spread</th>
                  <th>Milestone</th>
                </tr>
              </thead>
              <tbody>${ledgerRowsHtml}</tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="tr-holdings-card">
        <div class="tr-card-head">
          <h3 class="tr-card-title">&ldquo;The Power of Sitting Still&rdquo; &mdash; Core U.S. Equities (Dec. 31, 2025)</h3>
          <a href="${escapeHtml(PERF_META.letterUrl || "#")}" target="_blank" rel="noopener noreferrer" class="card-action">
            Official 2025 Shareholder Letter &#8599;
          </a>
        </div>
        <div class="tr-holdings-scroll">
          <table class="tr-table">
            <thead>
              <tr>
                <th>Company (Initiated)</th>
                <th class="num">Ownership</th>
                <th class="num">Cost Basis</th>
                <th class="num">2025 Market Value</th>
                <th class="num">Multiple</th>
                <th class="num">2025 Dividends (Yield on Cost)</th>
              </tr>
            </thead>
            <tbody>${holdingsRowsHtml}</tbody>
            <tfoot>
              <tr>
                <td>Core Four Combined Total</td>
                <td class="num">&mdash;</td>
                <td class="num">$${totalCost.toLocaleString("en-US")}M</td>
                <td class="num tr-pos">$${totalMkt.toLocaleString("en-US")}M</td>
                <td class="num">${totalMult.toFixed(1)}&times;</td>
                <td class="num">$${totalDiv.toLocaleString("en-US")}M (${totalYoc.toFixed(1)}% YoC)</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    `;

    els.trackRecordStage.querySelectorAll("[data-tr-year]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const yr = Number(el.dataset.trYear);
        if (yr) jumpToYearFromCard(yr);
      });
    });
  }

  /* ========================================================================
     Workshop Tab 5: Berkshire Empire, Insurance Float & Subsidiaries Atlas
     ======================================================================== */
  function fmtFloatMillions(m) {
    if (!Number.isFinite(m)) return "$0M";
    if (m >= 1000) {
      const b = m / 1000;
      const formatted = b >= 100 ? b.toFixed(0) : b.toFixed(1).replace(/\.0$/, "");
      return `$${formatted}B`;
    }
    return `$${Math.round(m)}M`;
  }

  function renderEmpireOverview() {
    if (!els.empireOverviewStage || FLOAT_HISTORY.length === 0) return;

    const useLog = state.empireScale === "log";
    const byRev = state.empireMetric === "revenue";

    // Build SVG Insurance Float Growth Chart (1967–2025, true calendar-year X axis)
    const W = 540;
    const H = 235;
    const padL = 56;
    const padR = 18;
    const padT = 20;
    const padB = 28;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const minYear = FLOAT_HISTORY[0].year; // 1967
    const maxYear = FLOAT_HISTORY[FLOAT_HISTORY.length - 1].year; // 2025
    const maxFloat = 185000; // $185B ceiling for linear headroom
    const minLog = Math.log10(15);
    const maxLog = Math.log10(220000);

    const toX = (yr) => padL + ((yr - minYear) / Math.max(1, maxYear - minYear)) * plotW;
    const toY = (m) => {
      if (useLog) {
        const frac = (Math.log10(Math.max(m, 15)) - minLog) / (maxLog - minLog);
        return padT + plotH - frac * plotH;
      }
      const frac = Math.min(1, m / maxFloat);
      return padT + plotH - frac * plotH;
    };

    const linePath = FLOAT_HISTORY.map(
      (pt, idx) => `${idx === 0 ? "M" : "L"}${toX(pt.year).toFixed(1)},${toY(pt.floatMillions).toFixed(1)}`
    ).join(" ");
    const baselineY = (padT + plotH).toFixed(1);
    const areaPath = `${linePath} L${toX(maxYear).toFixed(1)},${baselineY} L${toX(minYear).toFixed(1)},${baselineY} Z`;

    const yTickValues = useLog ? [20, 200, 2000, 20000, 176000] : [0, 60000, 120000, 180000];
    const yTicksSvg = yTickValues
      .map((val) => {
        const yPos = toY(useLog ? val : val).toFixed(1);
        const label = val === 0 ? "$0" : fmtFloatMillions(val);
        return `
          <line x1="${padL}" y1="${yPos}" x2="${W - padR}" y2="${yPos}" stroke="var(--border-hairline)" stroke-dasharray="3 3" stroke-width="1" />
          <text x="${padL - 8}" y="${(Number(yPos) + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">${escapeHtml(label)}</text>
        `;
      })
      .join("");

    const pointsSvg = FLOAT_HISTORY.map((pt) => {
      const cx = toX(pt.year).toFixed(1);
      const cy = toY(pt.floatMillions).toFixed(1);
      const isMatch = state.selectedYear !== null && pt.year === state.selectedYear;
      return `<circle cx="${cx}" cy="${cy}" r="${isMatch ? 5 : 3}" fill="${isMatch ? "var(--accent-brass)" : "var(--accent-primary)"}" stroke="var(--bg-surface)" stroke-width="1.4"><title>${pt.year}: ${fmtFloatMillions(pt.floatMillions)} — ${escapeHtml(pt.milestone)}</title></circle>`;
    }).join("");

    let yearGuideSvg = "";
    if (state.selectedYear !== null && state.selectedYear >= minYear && state.selectedYear <= maxYear) {
      const gx = toX(state.selectedYear).toFixed(1);
      yearGuideSvg = `<line x1="${gx}" y1="${padT}" x2="${gx}" y2="${baselineY}" stroke="var(--accent-brass)" stroke-width="1.4" stroke-dasharray="3 3" />`;
    }

    // Highlight milestone chips below float SVG
    const keyMilestoneYears = [1967, 1990, 2000, 2015, 2022, 2025];
    const milestoneChipsHtml = FLOAT_HISTORY.filter((pt) => keyMilestoneYears.includes(pt.year))
      .map((pt) => {
        const isMatch = state.selectedYear === pt.year;
        return `
          <button type="button" class="empire-float-chip ${isMatch ? "year-match" : ""}" data-emp-year="${pt.year}" title="${escapeHtml(pt.milestone)}">
            <strong>${pt.year}</strong> &middot; ${fmtFloatMillions(pt.floatMillions)}
          </button>
        `;
      })
      .join("");

    // 2025 Operating Segments horizontal bar breakdown
    const sortedSegments = SEGMENTS_2025.slice().sort((a, b) =>
      byRev ? b.revenueMillions - a.revenueMillions : b.preTaxEarningsMillions - a.preTaxEarningsMillions
    );
    const totalMetric = sortedSegments.reduce(
      (sum, s) => sum + (byRev ? s.revenueMillions : s.preTaxEarningsMillions),
      0
    );
    const maxMetric = Math.max(
      1,
      ...sortedSegments.map((s) => (byRev ? s.revenueMillions : s.preTaxEarningsMillions))
    );

    const segmentsHtml = sortedSegments
      .map((seg) => {
        const val = byRev ? seg.revenueMillions : seg.preTaxEarningsMillions;
        const pctWidth = Math.max(3, Math.round((val / maxMetric) * 100));
        const sharePct = ((val / Math.max(1, totalMetric)) * 100).toFixed(1);
        const marginPct = ((seg.preTaxEarningsMillions / Math.max(1, seg.revenueMillions)) * 100).toFixed(1);
        return `
          <div class="empire-seg-row">
            <div class="empire-seg-top">
              <span class="empire-seg-name">${escapeHtml(seg.name)}</span>
              <span class="empire-seg-val">
                <strong>${fmtMillions(val)}</strong>
                <span class="tr-card-sub">(${sharePct}% share &middot; ${marginPct}% pre-tax margin)</span>
              </span>
            </div>
            <div class="empire-bar-track">
              <div class="empire-bar-fill ${byRev ? "empire-rev-fill" : ""}" style="width:${pctWidth}%"></div>
            </div>
            <p class="empire-seg-highlight">${escapeHtml(seg.highlight)}</p>
          </div>
        `;
      })
      .join("");

    els.empireOverviewStage.innerHTML = `
      <div class="tr-kpi-grid">
        <div class="kpi-box highlight">
          <span class="kpi-label">2025 Insurance Float</span>
          <span class="kpi-value">$${EMPIRE_META.float2025Billions || 176}B</span>
          <span class="kpi-sub">${(EMPIRE_META.floatMultiple || 9263).toLocaleString("en-US")}&times; since 1967 ($19M) &middot; ${EMPIRE_META.combinedRatio2025 || 87.1}% combined ratio</span>
        </div>
        <div class="kpi-box">
          <span class="kpi-label">FY 2025 Total Revenue</span>
          <span class="kpi-value">$${((EMPIRE_META.totalRevenue2025Millions || 368372) / 1000).toFixed(1)}B</span>
          <span class="kpi-sub">7 operating engines &middot; ~${(EMPIRE_META.globalEmployees || 387800).toLocaleString("en-US")} employees</span>
        </div>
        <div class="kpi-box highlight">
          <span class="kpi-label">FY 2025 Operating Earnings</span>
          <span class="kpi-value">$${EMPIRE_META.afterTaxOperatingEarningsBillions || 44.5}B</span>
          <span class="kpi-sub">After-tax ($${((EMPIRE_META.totalPreTaxSegmentEarningsMillions || 51714) / 1000).toFixed(1)}B segment pre-tax) &middot; $${EMPIRE_META.operatingCashFlowBillions || 46}B OCF</span>
        </div>
        <div class="kpi-box">
          <span class="kpi-label">Fortress Liquidity &amp; Surplus</span>
          <span class="kpi-value">&gt;$${EMPIRE_META.cashAndTreasuriesBillions || 370}B</span>
          <span class="kpi-sub">Cash &amp; U.S. Treasuries &middot; $${EMPIRE_META.statutorySurplusBillions || 333}B statutory surplus</span>
        </div>
      </div>

      <div class="tr-split">
        <div class="tr-chart-card">
          <div class="tr-card-head">
            <h3 class="tr-card-title">Insurance Float Engine (1967&ndash;2025)</h3>
            <span class="tr-card-sub">${useLog ? "Logarithmic scale" : "Linear scale"} &middot; Cost-free capital</span>
          </div>
          <svg class="tr-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Berkshire Hathaway insurance float growth from $19M in 1967 to $176B in 2025">
            ${yTicksSvg}
            <line x1="${padL}" y1="${baselineY}" x2="${W - padR}" y2="${baselineY}" stroke="var(--border-strong)" stroke-width="1" />
            <path d="${areaPath}" fill="var(--accent-primary-soft)" />
            <path d="${linePath}" fill="none" stroke="var(--accent-primary)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
            ${yearGuideSvg}
            ${pointsSvg}
            <text x="${padL}" y="${H - 7}" font-size="10" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">1967</text>
            <text x="${toX(1990).toFixed(1)}" y="${H - 7}" text-anchor="middle" font-size="10" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">1990</text>
            <text x="${toX(2005).toFixed(1)}" y="${H - 7}" text-anchor="middle" font-size="10" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">2005</text>
            <text x="${W - padR}" y="${H - 7}" text-anchor="end" font-size="10" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">2025</text>
          </svg>
          <div class="empire-float-chips">${milestoneChipsHtml}</div>
          <p class="workshop-footnote" style="margin-top:10px;">
            ${escapeHtml(EMPIRE_META.footnote || "")}
            <a href="${escapeHtml(EMPIRE_META.letterUrl || "#")}" target="_blank" rel="noopener noreferrer">2025 Shareholder Letter PDF &#8599;</a>
          </p>
        </div>

        <div class="tr-ledger-card">
          <div class="tr-card-head">
            <h3 class="tr-card-title">FY 2025 Operating Engines (${byRev ? "Revenue" : "Pre-Tax Earnings"})</h3>
            <span class="tr-card-sub">Total: ${fmtMillions(totalMetric)} across 7 segments</span>
          </div>
          <div class="empire-seg-list">${segmentsHtml}</div>
        </div>
      </div>

      ${buildCashAndPortfolioHtml()}
    `;

    els.empireOverviewStage.querySelectorAll("[data-emp-year]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const yr = Number(btn.dataset.empYear);
        if (yr) jumpToYearFromCard(yr);
      });
    });

    els.empireOverviewStage.querySelectorAll("[data-port-era]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const yr = Number(btn.dataset.portEra);
        if (yr) {
          state.empirePortfolioYear = yr;
          renderEmpireOverview();
        }
      });
    });
  }

  function buildCashAndPortfolioHtml() {
    if (CASH_BUYBACKS.length === 0 && PORTFOLIO_ERAS.length === 0) return "";

    // 1. Cash & U.S. Treasury Hoard + Annual Share Buybacks SVG (1995–2025)
    let cashHtml = "";
    if (CASH_BUYBACKS.length > 0) {
      const CW = 520;
      const CH = 220;
      const cPadL = 48;
      const cPadR = 16;
      const cPadT = 18;
      const cPadB = 28;
      const cPlotW = CW - cPadL - cPadR;
      const cPlotH = CH - cPadT - cPadB;
      const minY = CASH_BUYBACKS[0].year;
      const maxY = CASH_BUYBACKS[CASH_BUYBACKS.length - 1].year;
      const maxCash = 390; // $390B ceiling
      const cToX = (yr) => cPadL + ((yr - minY) / Math.max(1, maxY - minY)) * cPlotW;
      const cToY = (b) => cPadT + cPlotH - Math.min(1, b / maxCash) * cPlotH;
      const cBase = (cPadT + cPlotH).toFixed(1);

      const cashLine = CASH_BUYBACKS.map(
        (d, i) => `${i === 0 ? "M" : "L"}${cToX(d.year).toFixed(1)},${cToY(d.cashBillions).toFixed(1)}`
      ).join(" ");
      const cashArea = `${cashLine} L${cToX(maxY).toFixed(1)},${cBase} L${cToX(minY).toFixed(1)},${cBase} Z`;

      const yGrid = [0, 100, 200, 300, 370]
        .map((v) => {
          const yp = cToY(v).toFixed(1);
          return `<line x1="${cPadL}" y1="${yp}" x2="${CW - cPadR}" y2="${yp}" stroke="var(--border-hairline)" stroke-dasharray="3 3" stroke-width="1" />
            <text x="${cPadL - 6}" y="${(Number(yp) + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">$${v}B</text>`;
        })
        .join("");

      // Overlay gold buyback bars (scaled 4x for clear readability alongside cash reserve)
      const buybackBars = CASH_BUYBACKS.filter((d) => d.buybacksBillions > 0)
        .map((d) => {
          const x = cToX(d.year) - 5;
          const scaledH = Math.max(4, (d.buybacksBillions / 40) * (cPlotH * 0.65));
          const y = cPadT + cPlotH - scaledH;
          return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="10" height="${scaledH.toFixed(1)}" rx="2" fill="var(--accent-brass)" opacity="0.88"><title>${d.year} Share Buybacks: $${d.buybacksBillions.toFixed(1)}B — ${escapeHtml(d.note)}</title></rect>`;
        })
        .join("");

      const cashDots = CASH_BUYBACKS.map((d) => {
        const cx = cToX(d.year).toFixed(1);
        const cy = cToY(d.cashBillions).toFixed(1);
        const isSel = state.selectedYear === d.year;
        return `<circle cx="${cx}" cy="${cy}" r="${isSel ? 5 : 2.8}" fill="${isSel ? "var(--accent-brass)" : "var(--accent-primary)"}" stroke="var(--bg-surface)" stroke-width="1.2"><title>${d.year}: $${d.cashBillions}B cash (${d.cashPctAssets}% of assets)${d.buybacksBillions ? ` · $${d.buybacksBillions}B buybacks` : ""} — ${escapeHtml(d.note)}</title></circle>`;
      }).join("");

      const totalBuybacks = CASH_BUYBACKS.reduce((acc, d) => acc + (d.buybacksBillions || 0), 0);
      const peakCash = CASH_BUYBACKS[CASH_BUYBACKS.length - 1];
      const highlightRows = [2004, 2008, 2020, 2021, 2024, 2025]
        .map((yr) => CASH_BUYBACKS.find((d) => d.year === yr))
        .filter(Boolean)
        .map(
          (d) => `
          <button type="button" class="empire-float-chip ${state.selectedYear === d.year ? "year-match" : ""}" data-emp-year="${d.year}" title="${escapeHtml(d.note)}">
            <strong>${d.year}</strong> &middot; $${d.cashBillions}B${d.buybacksBillions ? ` (Buyback $${d.buybacksBillions}B)` : ` (${d.cashPctAssets}%)`}
          </button>`
        )
        .join("");

      cashHtml = `
        <div class="tr-chart-card">
          <div class="tr-card-head">
            <h3 class="tr-card-title">Cash &amp; U.S. Treasury Hoard + Buybacks (1995&ndash;2025)</h3>
            <span class="tr-card-sub">$${peakCash.cashBillions}B liquidity (${peakCash.cashPctAssets}% of assets) &middot; $${totalBuybacks.toFixed(1)}B repurchased</span>
          </div>
          <div class="empire-cash-legend">
            <span><span class="legend-swatch" style="background:var(--accent-primary);"></span>Cash &amp; T-Bills ($B)</span>
            <span><span class="legend-swatch" style="background:var(--accent-brass);"></span>Annual Buybacks ($79.3B total, 2012&ndash;2024)</span>
          </div>
          <svg class="tr-svg" viewBox="0 0 ${CW} ${CH}" role="img" aria-label="Berkshire Hathaway cash and U.S. Treasury reserves from $2.7B in 1995 to $370B in 2025 with annual share buybacks">
            ${yGrid}
            <line x1="${cPadL}" y1="${cBase}" x2="${CW - cPadR}" y2="${cBase}" stroke="var(--border-strong)" stroke-width="1" />
            <path d="${cashArea}" fill="var(--accent-primary-soft)" />
            <path d="${cashLine}" fill="none" stroke="var(--accent-primary)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
            ${buybackBars}
            ${cashDots}
            <text x="${cPadL}" y="${CH - 7}" font-size="10" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">1995</text>
            <text x="${cToX(2005).toFixed(1)}" y="${CH - 7}" text-anchor="middle" font-size="10" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">2005</text>
            <text x="${cToX(2015).toFixed(1)}" y="${CH - 7}" text-anchor="middle" font-size="10" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">2015</text>
            <text x="${CW - cPadR}" y="${CH - 7}" text-anchor="end" font-size="10" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace">2025</text>
          </svg>
          <div class="empire-float-chips">${highlightRows}</div>
        </div>
      `;
    }

    // 2. 50-Year Public Equity Portfolio Time Machine (1977–2025)
    let portfolioHtml = "";
    if (PORTFOLIO_ERAS.length > 0) {
      let activeEra =
        PORTFOLIO_ERAS.find((e) => e.year === state.empirePortfolioYear) ||
        PORTFOLIO_ERAS[PORTFOLIO_ERAS.length - 1];
      const pillsHtml = PORTFOLIO_ERAS.map(
        (era) => `
        <button type="button" class="empire-era-pill ${era.year === activeEra.year ? "active" : ""}" data-port-era="${era.year}">
          ${era.year}
        </button>`
      ).join("");

      const letterItem = activeEra.letterRef ? allItemsById.get(activeEra.letterRef) : null;
      const rowsHtml = activeEra.holdings
        .map((h) => {
          const mult = h.costM > 0 ? (h.marketM / h.costM).toFixed(1) + "×" : "—";
          const barW = Math.min(100, Math.round((h.pct / 42) * 100));
          return `
            <tr>
              <td><strong>${escapeHtml(h.name)}</strong></td>
              <td class="num">${fmtMillions(h.costM)}</td>
              <td class="num"><strong>${fmtMillions(h.marketM)}</strong></td>
              <td class="num">${mult}</td>
              <td class="num"><span class="empire-pct-bar"><span class="empire-pct-fill" style="width:${barW}%"></span></span>${h.pct.toFixed(1)}%</td>
            </tr>
          `;
        })
        .join("");

      portfolioHtml = `
        <div class="tr-ledger-card empire-time-machine">
          <div class="tr-card-head">
            <h3 class="tr-card-title">50-Year Equity Portfolio Time Machine (1977&ndash;2025)</h3>
            <span class="tr-card-sub">${escapeHtml(activeEra.label)} &middot; ~$${activeEra.totalMarketBillions}B equities</span>
          </div>
          <div class="empire-era-pills" role="tablist" aria-label="Select historical Berkshire portfolio snapshot">${pillsHtml}</div>
          <p class="empire-era-thesis">${escapeHtml(activeEra.thesis)}</p>
          <div class="empire-table-wrap">
            <table class="empire-holdings-table">
              <thead>
                <tr>
                  <th>Holding</th>
                  <th class="num">Cost</th>
                  <th class="num">Market</th>
                  <th class="num">Multiple</th>
                  <th class="num">% Port.</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
          <div class="card-footer" style="margin-top:12px;">
            <button type="button" class="case-year-btn" data-emp-year="${activeEra.year}">Jump Year Rail to ${activeEra.year} &#8599;</button>
            ${
              letterItem
                ? `<a href="${escapeHtml(letterItem.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="card-action">Read ${activeEra.year} Berkshire Letter &#8599;</a>`
                : ""
            }
          </div>
        </div>
      `;
    }

    return `<div class="empire-analytics-split">${cashHtml}${portfolioHtml}</div>`;
  }

  function renderEmpireSubsidiaries() {
    if (!els.empireSubsGrid || SUBSIDIARIES.length === 0) return;

    const q = state.empireSearchQuery.trim().toLowerCase();
    const filtered = SUBSIDIARIES.filter((sub) => {
      if (state.empireSector !== "all" && sub.sector !== state.empireSector) return false;
      if (q) {
        const hay = `${sub.name} ${sub.sector} ${sub.year} ${sub.dealNote} ${sub.moat}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => a.year - b.year || a.name.localeCompare(b.name));

    if (els.empireSubsCount) {
      els.empireSubsCount.textContent =
        filtered.length === SUBSIDIARIES.length
          ? `${SUBSIDIARIES.length} iconic operating businesses · Click any year to jump rail`
          : `Showing ${filtered.length} of ${SUBSIDIARIES.length} operating subsidiaries`;
    }

    if (filtered.length === 0) {
      els.empireSubsGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>No subsidiaries match "${escapeHtml(state.empireSearchQuery)}"</h3>
          <p>Try broadening your keyword or selecting All ${SUBSIDIARIES.length} Subsidiaries.</p>
        </div>
      `;
      return;
    }

    els.empireSubsGrid.innerHTML = filtered
      .map((sub) => {
        const isYearMatch = state.selectedYear !== null && sub.year === state.selectedYear;
        return `
          <article class="empire-sub-card ${isYearMatch ? "year-match" : ""}">
            <div>
              <div class="case-top">
                <button type="button" class="case-year-btn" data-jump-year="${sub.year}" title="Jump Right-Side Year Scroller to ${sub.year}">
                  ${sub.year} &middot; Jump Rail &#8599;
                </button>
                <span class="case-archetype-tag">${escapeHtml(sub.sector)}</span>
              </div>
              <h4 class="empire-sub-name">${escapeHtml(sub.name)}</h4>
              <p class="empire-sub-deal">${escapeHtml(sub.dealNote)}</p>
              <p class="empire-sub-moat"><strong>Moat:</strong> ${escapeHtml(sub.moat)}</p>
            </div>
            <div class="card-footer">
              <span class="card-source">Wholly-Owned Subsidiary</span>
              <a href="${escapeHtml(sub.url)}" target="_blank" rel="noopener noreferrer" class="card-action">
                Official Site &#8599;
              </a>
            </div>
          </article>
        `;
      })
      .join("");

    els.empireSubsGrid.querySelectorAll("[data-jump-year]").forEach((btn) => {
      btn.addEventListener("click", () => jumpToYearFromCard(Number(btn.dataset.jumpYear)));
    });
  }

  function renderBerkshireEmpire() {
    renderEmpireOverview();
    renderEmpireSubsidiaries();
  }

  /* ========================================================================
     Workshop Tab 6: Mental Models & Omaha Mastery Trainer (101 Cards & Quiz)
     ======================================================================== */
  let FLASHCARD_BANK = [];
  let FLASHCARD_MAP = new Map();

  function buildFlashcardBank() {
    const cards = [];

    // 60 Multidisciplinary Mental Models
    MENTAL_MODELS.forEach((m) => {
      const numStr = String(m.num).padStart(2, "0");
      cards.push({
        id: `fc-mm-${m.id}`,
        deck: "model",
        deckLabel: "Mental Models",
        kicker: `MODEL #${numStr} · ${m.disciplineLabel.toUpperCase()}`,
        promptLead: "Which multidisciplinary mental model captures this principle?",
        promptBody: `${m.tagline} ${m.explanation}`,
        answerTitle: `#${numStr} ${m.name}`,
        quizLabel: m.name,
        answerDetail: `<strong>Everyday Example:</strong> ${escapeHtml(m.everydayExample)}<br/><strong>Berkshire / Investing Example:</strong> ${escapeHtml(m.investingExample)}<br/><strong>Inversion Warning:</strong> ${escapeHtml(m.inversionWarning)}`,
        sourceLabel: `${m.origin}`,
        sourceUrl: ""
      });
    });

    // 25 Munger Misjudgment Tendencies
    MISJUDGMENT_25.forEach((b) => {
      const numStr = String(b.num).padStart(2, "0");
      cards.push({
        id: `fc-bias-${b.num}`,
        deck: "bias",
        deckLabel: "25 Misjudgments",
        kicker: `TENDENCY #${numStr} · ${b.categoryLabel.toUpperCase()}`,
        promptLead: "Which Charlie Munger tendency of human misjudgment matches this description?",
        promptBody: b.definition,
        answerTitle: `#${numStr} ${b.name}`,
        quizLabel: b.name,
        answerDetail: `<strong>Investing Trap:</strong> ${escapeHtml(b.investingTrap)}<br/><strong>Antidote:</strong> ${escapeHtml(b.antidote)}`,
        sourceLabel: "Talk Eleven (Stripe Press)",
        sourceUrl: "https://www.stripe.press/poor-charlies-almanack/talk-eleven"
      });
    });

    // 24 Berkshire & Munger Glossary Terms
    GLOSSARY.forEach((g) => {
      cards.push({
        id: `fc-glossary-${g.id}`,
        deck: "glossary",
        deckLabel: "Berkshire Glossary",
        kicker: `GLOSSARY · ${g.category.toUpperCase()} · ${g.year}`,
        promptLead: "Identify this canonical Buffett & Munger concept:",
        promptBody: g.definition,
        answerTitle: g.term,
        quizLabel: g.term,
        answerDetail: `<strong>Origin:</strong> ${escapeHtml(g.coinedBy)}<br/><strong>In Practice:</strong> ${escapeHtml(g.example)}`,
        sourceLabel: g.sourceLabel,
        sourceUrl: g.sourceUrl
      });
    });

    // 16 Landmark Berkshire Case Studies
    CASE_STUDIES.forEach((cs) => {
      cards.push({
        id: `fc-case-${cs.id}`,
        deck: "case",
        deckLabel: "Case Studies",
        kicker: `CASE STUDY · ${cs.archetypeLabel.toUpperCase()} · ${cs.year}`,
        promptLead: `Which landmark Berkshire investment (${cs.year}) taught this enduring lesson?`,
        promptBody: cs.lesson,
        answerTitle: `${cs.company} (${cs.year})`,
        quizLabel: `${cs.company} (${cs.year})`,
        answerDetail: `<strong>Capital Context:</strong> ${escapeHtml(cs.capitalContext)}<br/><strong>Economics:</strong> ${escapeHtml(cs.economics)}`,
        sourceLabel: cs.sourceLabel,
        sourceUrl: cs.sourceUrl
      });
    });

    // 36 Verified Timeless Maxims
    MAXIMS.forEach((m) => {
      cards.push({
        id: `fc-maxim-${m.id}`,
        deck: "maxim",
        deckLabel: "Timeless Maxims",
        kicker: `VERIFIED MAXIM · ${m.year}`,
        promptLead: "Who voiced this maxim and what enduring Omaha principle does it anchor?",
        promptBody: `“${m.quote}”`,
        answerTitle: `${m.author} — ${m.theme} (${m.year})`,
        quizLabel: `${m.author} — ${m.theme} (${m.year})`,
        answerDetail: `<strong>Context:</strong> ${escapeHtml(m.context)}`,
        sourceLabel: m.sourceName,
        sourceUrl: m.sourceUrl
      });
    });

    // 17 Financial Literacy 101 Cards (3 Statement Bridges + 8 Ratios + 6 Red Flags)
    if (FINANCIAL_LITERACY) {
      (FINANCIAL_LITERACY.connections || []).forEach((c) => {
        cards.push({
          id: `fc-lit-conn-${c.num}`,
          deck: "literacy",
          deckLabel: "Financial Literacy 101",
          kicker: "FINANCIAL LITERACY · 3-STATEMENT BRIDGE",
          promptLead: "Which core three-statement accounting bridge explains this flow?",
          promptBody: c.plain,
          answerTitle: c.title,
          quizLabel: c.title,
          answerDetail: `<strong>From:</strong> ${escapeHtml(c.from)}<br/><strong>To:</strong> ${escapeHtml(c.to)}`,
          sourceLabel: "Buffett 1983 Economic Goodwill & Accounting Essay",
          sourceUrl: "https://www.berkshirehathaway.com/letters/1983.html"
        });
      });

      (FINANCIAL_LITERACY.ratios || []).forEach((r, i) => {
        cards.push({
          id: `fc-lit-ratio-${i}`,
          deck: "literacy",
          deckLabel: "Financial Literacy 101",
          kicker: "FINANCIAL LITERACY · OMAHA RATIO",
          promptLead: "Which financial ratio matches this formula and plain-English meaning?",
          promptBody: `${r.formula} — ${r.plain}`,
          answerTitle: r.name,
          quizLabel: r.name,
          answerDetail: `<strong>Formula:</strong> ${escapeHtml(r.formula)}<br/><strong>Omaha Target:</strong> ${escapeHtml(r.omahaTarget)}`,
          sourceLabel: "Damodaran Return Measures & Ratios (NYU Stern)",
          sourceUrl: "https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/returnmeasures.pdf"
        });
      });

      (FINANCIAL_LITERACY.redFlags || []).forEach((f, i) => {
        cards.push({
          id: `fc-lit-flag-${i}`,
          deck: "literacy",
          deckLabel: "Financial Literacy 101",
          kicker: "FINANCIAL LITERACY · ACCOUNTING RED FLAG",
          promptLead: "Which 10-K accounting red flag does this warning sign expose?",
          promptBody: f.clue,
          answerTitle: f.title,
          quizLabel: f.title,
          answerDetail: `<strong>Charlie Munger's Take:</strong> ${escapeHtml(f.charlieSay)}`,
          sourceLabel: "Poor Charlie's Almanack (Stripe Press)",
          sourceUrl: "https://www.stripe.press/poor-charlies-almanack"
        });
      });
    }

    // 36 Sector KPI Cards (Top 2 keyMetrics across all 18 sectors)
    PRIMER_SECTORS.forEach((sec) => {
      (sec.keyMetrics || []).slice(0, 2).forEach((k, i) => {
        const primaryPrimer = sec.primers && sec.primers[0];
        cards.push({
          id: `fc-kpi-${sec.id}-${i}`,
          deck: "primer",
          deckLabel: "Sector KPIs",
          kicker: `SECTOR KPI · ${sec.code} ${sec.name.toUpperCase()}`,
          promptLead: `In ${sec.name}, which core unit-economics metric does this describe?`,
          promptBody: k.plain,
          answerTitle: `${k.name} (${sec.name})`,
          quizLabel: `${k.name} — ${sec.name}`,
          answerDetail: `<strong>Benchmark:</strong> ${escapeHtml(k.benchmark)}<br/><strong>Sector Lens:</strong> ${escapeHtml(sec.oneLiner)}`,
          sourceLabel: primaryPrimer ? `${primaryPrimer.title} (${primaryPrimer.author})` : `${sec.name} Primer`,
          sourceUrl: primaryPrimer?.url || "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datacurrent.html"
        });
      });
    });

    FLASHCARD_BANK = cards;
    FLASHCARD_MAP = new Map(cards.map((c) => [c.id, c]));
  }

  function shuffleArrayInPlace(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function getFilteredFlashcards() {
    return FLASHCARD_BANK.filter((c) => {
      if (state.fcDeck !== "all" && c.deck !== state.fcDeck) return false;
      if (state.fcUnmasteredOnly && state.masteredCards.has(c.id)) return false;
      return true;
    });
  }

  function rebuildFlashcardOrder(doShuffle = false) {
    const filtered = getFilteredFlashcards().map((c) => c.id);
    if (doShuffle) shuffleArrayInPlace(filtered);
    state.fcOrder = filtered;
    state.fcIdx = 0;
    state.fcFlipped = false;
    state.fcQuizAnswered = null;
    prepareQuizChoicesForCurrent();
  }

  function prepareQuizChoicesForCurrent() {
    const cardId = state.fcOrder[state.fcIdx];
    const card = FLASHCARD_MAP.get(cardId);
    if (!card) {
      state.fcQuizChoices = [];
      return;
    }

    // Draw 3 distinct distractors from the SAME deck so choices are plausible and educational
    const sameDeckPool = FLASHCARD_BANK.filter(
      (c) => c.deck === card.deck && c.id !== card.id && c.quizLabel !== card.quizLabel
    );
    shuffleArrayInPlace(sameDeckPool);

    const distractors = [];
    const seenLabels = new Set([card.quizLabel]);
    for (let i = 0; i < sameDeckPool.length && distractors.length < 3; i++) {
      if (!seenLabels.has(sameDeckPool[i].quizLabel)) {
        seenLabels.add(sameDeckPool[i].quizLabel);
        distractors.push({
          id: sameDeckPool[i].id,
          label: sameDeckPool[i].quizLabel,
          isCorrect: false
        });
      }
    }

    const choices = [
      { id: card.id, label: card.quizLabel, isCorrect: true },
      ...distractors
    ];
    shuffleArrayInPlace(choices);
    state.fcQuizChoices = choices;
  }

  function stepFlashcard(delta) {
    if (state.fcOrder.length === 0) return;
    state.fcIdx = (state.fcIdx + delta + state.fcOrder.length) % state.fcOrder.length;
    state.fcFlipped = false;
    state.fcQuizAnswered = null;
    prepareQuizChoicesForCurrent();
    renderFlashcards();
  }

  function markCardMastery(cardId, mastered) {
    if (mastered) {
      state.masteredCards.add(cardId);
    } else {
      state.masteredCards.delete(cardId);
    }
    saveMasteryProgress();
    renderNotebookPanel();

    if (state.fcUnmasteredOnly && mastered) {
      state.fcOrder = state.fcOrder.filter((id) => id !== cardId);
      if (state.fcIdx >= state.fcOrder.length) state.fcIdx = 0;
      state.fcFlipped = false;
      state.fcQuizAnswered = null;
      prepareQuizChoicesForCurrent();
    } else if (state.fcOrder.length > 1) {
      state.fcIdx = (state.fcIdx + 1) % state.fcOrder.length;
      state.fcFlipped = false;
      state.fcQuizAnswered = null;
      prepareQuizChoicesForCurrent();
    }
    renderFlashcards();
  }

  function renderFlashcards() {
    if (!els.flashcardsStage || FLASHCARD_BANK.length === 0) return;

    const totalAll = FLASHCARD_BANK.length;
    const masteredAll = state.masteredCards.size;
    const masteredPct = totalAll > 0 ? Math.round((masteredAll / totalAll) * 100) : 0;

    const deckPool =
      state.fcDeck === "all"
        ? FLASHCARD_BANK
        : FLASHCARD_BANK.filter((c) => c.deck === state.fcDeck);
    const masteredInDeck = deckPool.filter((c) => state.masteredCards.has(c.id)).length;

    const quizPct =
      state.fcQuizScore.total > 0
        ? Math.round((state.fcQuizScore.correct / state.fcQuizScore.total) * 100)
        : 0;

    const progressHeaderHtml = `
      <div class="fc-stats-bar">
        <div class="fc-progress-wrap">
          <div class="fc-progress-top">
            <span class="fc-progress-label">Overall Mastery: <strong>${masteredAll} / ${totalAll}</strong> (${masteredPct}%) &middot; Current Deck: <strong>${masteredInDeck} / ${deckPool.length}</strong></span>
            ${
              masteredAll > 0
                ? `<button type="button" class="link-btn" id="fc-reset-mastery-btn">Reset Mastery</button>`
                : ""
            }
          </div>
          <div class="study-progress-bar" style="width:100%;" aria-hidden="true">
            <div class="study-progress-fill" style="width:${masteredPct}%"></div>
          </div>
        </div>
        ${
          state.fcMode === "quiz"
            ? `<div class="fc-quiz-score-pill">Session: <strong>${state.fcQuizScore.correct}/${state.fcQuizScore.total}</strong> (${quizPct}%) &middot; Streak: <strong>${state.fcQuizScore.streak}</strong></div>`
            : ""
        }
      </div>
    `;

    if (state.fcOrder.length === 0) {
      els.flashcardsStage.innerHTML = `
        ${progressHeaderHtml}
        <div class="fc-empty-complete">
          <h3>Every card in this deck is mastered!</h3>
          <p>Switch off <strong>Unmastered Only</strong> to review any card again, or choose another deck above.</p>
          <button type="button" class="btn-primary btn-sm" id="fc-show-all-btn">Show All Cards in Deck</button>
        </div>
      `;
      bindFlashcardStageButtons();
      return;
    }

    if (state.fcIdx >= state.fcOrder.length) state.fcIdx = 0;
    const card = FLASHCARD_MAP.get(state.fcOrder[state.fcIdx]);
    if (!card) return;

    const isMastered = state.masteredCards.has(card.id);
    const cardNum = state.fcIdx + 1;
    const cardTotal = state.fcOrder.length;

    let bodyHtml = "";

    if (state.fcMode === "cards") {
      bodyHtml = `
        <div class="fc-card ${state.fcFlipped ? "is-flipped" : ""}">
          <div class="fc-card-top">
            <span class="fc-card-kicker">${escapeHtml(card.kicker)}</span>
            <div class="fc-card-meta">
              ${isMastered ? `<span class="fc-mastered-pill">Mastered &#10003;</span>` : ""}
              <span class="mono-tag">Card ${cardNum} of ${cardTotal}</span>
            </div>
          </div>

          <p class="fc-prompt-lead">${escapeHtml(card.promptLead)}</p>
          <div class="fc-prompt-body">${escapeHtml(card.promptBody)}</div>

          ${
            !state.fcFlipped
              ? `
            <div class="fc-reveal-wrap">
              <button type="button" class="btn-primary" id="fc-reveal-btn">Reveal Answer</button>
            </div>
          `
              : `
            <div class="fc-answer-panel">
              <span class="fc-answer-label">VERIFIED ANSWER</span>
              <h3 class="fc-answer-title">${escapeHtml(card.answerTitle)}</h3>
              <p class="fc-answer-detail">${card.answerDetail}</p>
              <div class="fc-answer-footer">
                <a href="${escapeHtml(card.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="card-action">
                  ${escapeHtml(card.sourceLabel)} &#8599;
                </a>
                <span class="mono-tag">${formatSrsCardStatus(card.id)}</span>
              </div>
              ${renderSrsGradeButtonsHtml(card.id)}
            </div>
          `
          }

          <div class="fc-nav-row">
            <button type="button" class="btn-outline btn-sm" id="fc-prev-btn">&larr; Previous</button>
            <span class="tr-card-sub">SM-2 intervals sync automatically with Dojo &rarr; SM-2 Reviews &amp; Daily Workout</span>
            <button type="button" class="btn-outline btn-sm" id="fc-next-btn">Next &rarr;</button>
          </div>
        </div>
      `;
    } else {
      // Quiz Mode (4-option active recall)
      if (state.fcQuizChoices.length === 0) prepareQuizChoicesForCurrent();
      const letters = ["A", "B", "C", "D"];
      const answered = state.fcQuizAnswered !== null;

      const choicesHtml = state.fcQuizChoices
        .map((ch, idx) => {
          let cls = "fc-quiz-option";
          if (answered) {
            if (ch.isCorrect) cls += " is-correct";
            else if (idx === state.fcQuizAnswered) cls += " is-wrong";
          }
          return `
            <button type="button" class="${cls}" data-quiz-choice="${idx}" ${answered ? "disabled" : ""}>
              <span class="fc-quiz-letter">${letters[idx]}</span>
              <span class="fc-quiz-text">${escapeHtml(ch.label)}</span>
            </button>
          `;
        })
        .join("");

      const selectedChoice = answered ? state.fcQuizChoices[state.fcQuizAnswered] : null;
      const verdictHtml = answered
        ? `
          <div class="fc-answer-panel">
            <span class="fc-answer-label ${selectedChoice?.isCorrect ? "is-correct-lbl" : "is-wrong-lbl"}">
              ${selectedChoice?.isCorrect ? "CORRECT · SM-2 INTERVAL EXTENDED ✓" : "INCORRECT · SCHEDULED FOR 1-DAY REVIEW"}
            </span>
            <h3 class="fc-answer-title">${escapeHtml(card.answerTitle)}</h3>
            <p class="fc-answer-detail">${card.answerDetail}</p>
            <div class="fc-answer-footer">
              <a href="${escapeHtml(card.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="card-action">
                ${escapeHtml(card.sourceLabel)} &#8599;
              </a>
              <button type="button" class="btn-primary btn-sm" id="fc-quiz-next-btn">Next Question &rarr;</button>
            </div>
          </div>
        `
        : "";

      bodyHtml = `
        <div class="fc-card">
          <div class="fc-card-top">
            <span class="fc-card-kicker">${escapeHtml(card.kicker)}</span>
            <div class="fc-card-meta">
              ${isMastered ? `<span class="fc-mastered-pill">Retained &#10003;</span>` : ""}
              <span class="mono-tag">Question ${cardNum} of ${cardTotal}</span>
            </div>
          </div>

          <p class="fc-prompt-lead">${escapeHtml(card.promptLead)}</p>
          <div class="fc-prompt-body">${escapeHtml(card.promptBody)}</div>

          <div class="fc-quiz-grid">${choicesHtml}</div>
          ${verdictHtml}
        </div>
      `;
    }

    els.flashcardsStage.innerHTML = `${progressHeaderHtml}${bodyHtml}`;
    bindFlashcardStageButtons(card);
  }

  function bindFlashcardStageButtons(card) {
    const resetBtn = document.getElementById("fc-reset-mastery-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.masteredCards.clear();
        state.srsData = {};
        saveMasteryProgress();
        saveSrsData();
        state.fcQuizScore = { correct: 0, total: 0, streak: 0 };
        rebuildFlashcardOrder(false);
        renderFlashcards();
        renderSrsQueue();
        renderDojoScorecard();
        updateDailyTriggerUi();
        renderNotebookPanel();
      });
    }

    const showAllBtn = document.getElementById("fc-show-all-btn");
    if (showAllBtn) {
      showAllBtn.addEventListener("click", () => {
        state.fcUnmasteredOnly = false;
        if (els.fcUnmasteredBtn) {
          els.fcUnmasteredBtn.setAttribute("aria-pressed", "false");
          els.fcUnmasteredBtn.classList.remove("active-toggle");
        }
        rebuildFlashcardOrder(false);
        renderFlashcards();
      });
    }

    const revealBtn = document.getElementById("fc-reveal-btn");
    if (revealBtn) {
      revealBtn.addEventListener("click", () => {
        state.fcFlipped = true;
        renderFlashcards();
      });
    }

    els.flashcardsStage.querySelectorAll("[data-srs-grade]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!card) return;
        const quality = Number(btn.dataset.srsGrade);
        gradeSrsCard(card.id, quality);
        if (state.fcUnmasteredOnly && quality >= 3) {
          state.fcOrder = state.fcOrder.filter((id) => id !== card.id);
          if (state.fcIdx >= state.fcOrder.length) state.fcIdx = 0;
        } else if (state.fcOrder.length > 1) {
          state.fcIdx = (state.fcIdx + 1) % state.fcOrder.length;
        }
        state.fcFlipped = false;
        state.fcQuizAnswered = null;
        prepareQuizChoicesForCurrent();
        renderFlashcards();
      });
    });

    const prevBtn = document.getElementById("fc-prev-btn");
    if (prevBtn) prevBtn.addEventListener("click", () => stepFlashcard(-1));

    const nextBtn = document.getElementById("fc-next-btn");
    if (nextBtn) nextBtn.addEventListener("click", () => stepFlashcard(1));

    const quizNextBtn = document.getElementById("fc-quiz-next-btn");
    if (quizNextBtn) quizNextBtn.addEventListener("click", () => stepFlashcard(1));

    els.flashcardsStage.querySelectorAll("[data-quiz-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.fcQuizAnswered !== null || !card) return;
        const pickIdx = Number(btn.dataset.quizChoice);
        state.fcQuizAnswered = pickIdx;
        const chosen = state.fcQuizChoices[pickIdx];
        state.fcQuizScore.total += 1;
        if (chosen && chosen.isCorrect) {
          state.fcQuizScore.correct += 1;
          state.fcQuizScore.streak += 1;
          gradeSrsCard(card.id, 4);
        } else {
          state.fcQuizScore.streak = 0;
          gradeSrsCard(card.id, 1);
        }
        renderFlashcards();
      });
    });
  }

  /* ========================================================================
     Workshop Tab 7: Side-by-Side Comparison Lens (Cases · Disciples · Regimes)
     ======================================================================== */
  const COMPARE_PRESETS = {
    cases: [
      { label: "See's Candies vs. Textiles", a: "case-sees-candies", b: "case-textiles" },
      { label: "Coca-Cola vs. Apple", a: "case-coca-cola", b: "case-apple" },
      { label: "GEICO vs. Japan Five", a: "case-geico", b: "case-japan-five" },
      { label: "Dexter Shoe vs. BNSF", a: "case-dexter", b: "case-bnsf" }
    ],
    disciples: [
      { label: "Ben Graham vs. Phil Fisher", a: "benjamin-graham", b: "philip-fisher" },
      { label: "Li Lu vs. Seth Klarman", a: "li-lu", b: "seth-klarman" },
      { label: "Abel & Jain vs. Combs & Weschler", a: "greg-abel-ajit-jain", b: "combs-weschler" },
      { label: "Nick Sleep vs. Terry Smith", a: "nick-sleep", b: "terry-smith" }
    ],
    regimes: [
      { label: "Dot-Com Bust vs. 2008 GFC", a: "regime-dotcom", b: "regime-gfc" },
      { label: "1970s Stagflation vs. 2020–23", a: "regime-stagflation", b: "regime-pandemic-inflation" },
      { label: "Volcker Era vs. Zero-Rate QE", a: "regime-disinflation", b: "regime-qe-apple" }
    ]
  };

  function syncCompareModeTabs() {
    if (!els.cmpLensMode) return;
    els.cmpLensMode.querySelectorAll("[data-cmp-mode]").forEach((b) => {
      b.classList.toggle("active", b.dataset.cmpMode === state.compareMode);
    });
  }

  function getComparePool(mode) {
    if (mode === "disciples") {
      return DISCIPLES.map((d) => ({ id: d.id, label: `${d.name} (${d.firm})`, raw: d }));
    }
    if (mode === "regimes") {
      return REGIMES.map((r) => ({ id: r.id, label: `${r.label} — ${r.title}`, raw: r }));
    }
    return CASE_STUDIES.map((c) => ({ id: c.id, label: `${c.company} (${c.year})`, raw: c }));
  }

  function renderCompareLens() {
    if (!els.compareStage || !els.cmpSelectA || !els.cmpSelectB) return;

    const mode = state.compareMode;
    const pool = getComparePool(mode);
    if (pool.length < 2) return;

    const presets = COMPARE_PRESETS[mode] || [];
    if (!pool.some((p) => p.id === state.compareIdA)) {
      state.compareIdA = (presets[0] && pool.some((p) => p.id === presets[0].a)) ? presets[0].a : pool[0].id;
    }
    if (!pool.some((p) => p.id === state.compareIdB)) {
      state.compareIdB = (presets[0] && pool.some((p) => p.id === presets[0].b)) ? presets[0].b : pool[1].id;
    }

    // Populate dropdowns
    const optionsHtml = pool
      .map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.label)}</option>`)
      .join("");
    els.cmpSelectA.innerHTML = optionsHtml;
    els.cmpSelectB.innerHTML = optionsHtml;
    els.cmpSelectA.value = state.compareIdA;
    els.cmpSelectB.value = state.compareIdB;

    // Populate quick matchup presets
    if (els.cmpLensPresets) {
      els.cmpLensPresets.innerHTML =
        `<span class="topic-label">Matchups:</span>` +
        presets
          .map((pr, idx) => {
            const active = state.compareIdA === pr.a && state.compareIdB === pr.b;
            return `<button type="button" class="topic-chip ${active ? "active" : ""}" data-cmp-preset="${idx}">${escapeHtml(pr.label)}</button>`;
          })
          .join("");

      els.cmpLensPresets.querySelectorAll("[data-cmp-preset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const pr = presets[Number(btn.dataset.cmpPreset)];
          if (!pr) return;
          state.compareIdA = pr.a;
          state.compareIdB = pr.b;
          renderCompareLens();
        });
      });
    }

    const itemA = pool.find((p) => p.id === state.compareIdA)?.raw;
    const itemB = pool.find((p) => p.id === state.compareIdB)?.raw;
    if (!itemA || !itemB) return;

    if (mode === "cases") {
      const renderCaseCol = (cs, sideLabel) => `
        <article class="cmp-card">
          <div class="cmp-card-head">
            <span class="study-track-code">${sideLabel} &middot; ${escapeHtml(cs.archetypeLabel)}</span>
            <button type="button" class="case-year-btn" data-cmp-year="${cs.year}">${cs.year} &middot; Jump Rail &#8599;</button>
          </div>
          <h3 class="cmp-card-title">${escapeHtml(cs.company)}</h3>
          <div class="cmp-field">
            <span class="cmp-field-lbl">Capital Context</span>
            <p>${escapeHtml(cs.capitalContext)}</p>
          </div>
          <div class="cmp-field">
            <span class="cmp-field-lbl">Business Economics</span>
            <p>${escapeHtml(cs.economics)}</p>
          </div>
          <div class="cmp-field is-highlight">
            <span class="cmp-field-lbl">Timeless Omaha Lesson</span>
            <p>${escapeHtml(cs.lesson)}</p>
          </div>
          <div class="card-footer">
            <span class="card-source">Primary Reference</span>
            <a href="${escapeHtml(cs.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="card-action">${escapeHtml(cs.sourceLabel)} &#8599;</a>
          </div>
        </article>
      `;

      els.compareStage.innerHTML = `
        <div class="cmp-lens-grid">
          ${renderCaseCol(itemA, "SIDE A")}
          ${renderCaseCol(itemB, "SIDE B")}
        </div>
      `;

      els.compareStage.querySelectorAll("[data-cmp-year]").forEach((btn) => {
        btn.addEventListener("click", () => jumpToYearFromCard(Number(btn.dataset.cmpYear)));
      });
    } else if (mode === "disciples") {
      const renderDiscipleCol = (d, sideLabel) => {
        const videoCount = d.works.filter((w) => w.youtubeId).length;
        const worksList = d.works
          .slice(0, 4)
          .map((w) => `<li><span class="mono-tag">${w.year}</span> ${escapeHtml(w.title)}</li>`)
          .join("");
        return `
          <article class="cmp-card">
            <div class="cmp-card-head">
              <span class="study-track-code">${sideLabel} &middot; ${escapeHtml(d.groupLabel || d.group)}</span>
              <span class="mono-tag">${d.works.length} works &middot; ${videoCount} videos</span>
            </div>
            <h3 class="cmp-card-title">${escapeHtml(d.name)}</h3>
            <p class="cmp-subhead">${escapeHtml(d.firm)} &middot; ${escapeHtml(d.role)}</p>
            <div class="cmp-field">
              <span class="cmp-field-lbl">Profile &amp; Investment Style</span>
              <p>${escapeHtml(d.bio)}</p>
            </div>
            <div class="cmp-field is-highlight">
              <span class="cmp-field-lbl">Buffett &amp; Munger Lineage Connection</span>
              <p>${escapeHtml(d.connection)}</p>
            </div>
            <div class="cmp-field">
              <span class="cmp-field-lbl">Key Curated Works</span>
              <ul class="cmp-works-list">${worksList}</ul>
            </div>
            <div class="card-footer">
              <span class="card-source">Omaha Lineage Dossier</span>
              <button type="button" class="card-action" data-cmp-disciple="${escapeHtml(d.id)}">Open Full Dossier &#8599;</button>
            </div>
          </article>
        `;
      };

      els.compareStage.innerHTML = `
        <div class="cmp-lens-grid">
          ${renderDiscipleCol(itemA, "SIDE A")}
          ${renderDiscipleCol(itemB, "SIDE B")}
        </div>
      `;

      els.compareStage.querySelectorAll("[data-cmp-disciple]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.discipleGroup = "all";
          state.activeDiscipleId = btn.dataset.cmpDisciple;
          state.discipleMediaFilter = "all";
          if (els.discipleGroupTabs) {
            els.discipleGroupTabs.querySelectorAll(".filter-tab").forEach((b) => {
              const active = b.dataset.group === "all";
              b.classList.toggle("active", active);
              b.setAttribute("aria-selected", String(active));
            });
          }
          renderDisciples();
          setActiveSection("disciples");
        });
      });
    } else {
      const statsA = computeRegimeStats(itemA);
      const statsB = computeRegimeStats(itemB);
      const renderRegimeCol = (r, st, sideLabel) => `
        <article class="cmp-card">
          <div class="cmp-card-head">
            <span class="study-track-code">${sideLabel} &middot; ${escapeHtml(r.code)}</span>
            <span class="mono-tag">${escapeHtml(r.label)}</span>
          </div>
          <h3 class="cmp-card-title">${escapeHtml(r.title)}</h3>
          <div class="cmp-mini-kpis">
            <div class="cmp-mini-kpi">
              <span class="cmp-field-lbl">BRK CAGR</span>
              <strong class="tr-pos">${st.brkCagr.toFixed(1)}%</strong>
            </div>
            <div class="cmp-mini-kpi">
              <span class="cmp-field-lbl">S&amp;P 500 CAGR</span>
              <strong>${st.spCagr.toFixed(1)}%</strong>
            </div>
            <div class="cmp-mini-kpi">
              <span class="cmp-field-lbl">Annual Alpha</span>
              <strong class="${st.alpha >= 0 ? "tr-pos" : "tr-neg"}">${fmtPctSigned(st.alpha)}</strong>
            </div>
            <div class="cmp-mini-kpi">
              <span class="cmp-field-lbl">$10K Grew To</span>
              <strong>${fmtCompactDollar(st.brk10k)}</strong>
            </div>
          </div>
          <div class="cmp-field">
            <span class="cmp-field-lbl">Macro Backdrop</span>
            <p>${escapeHtml(r.macroBackdrop)}</p>
          </div>
          <div class="cmp-field">
            <span class="cmp-field-lbl">Omaha Playbook</span>
            <p>${escapeHtml(r.omahaPlaybook)}</p>
          </div>
          <div class="cmp-field is-highlight">
            <span class="cmp-field-lbl">Signature Era Lesson</span>
            <p>${escapeHtml(r.signatureLesson)}</p>
          </div>
          <div class="card-footer">
            <span class="card-source">Win Rate: ${st.wins}/${st.auditedYears} yrs (${st.winPct}%)</span>
            <button type="button" class="card-action" data-cmp-regime="${escapeHtml(r.id)}">Open Era War Room &#8599;</button>
          </div>
        </article>
      `;

      els.compareStage.innerHTML = `
        <div class="cmp-lens-grid">
          ${renderRegimeCol(itemA, statsA, "SIDE A")}
          ${renderRegimeCol(itemB, statsB, "SIDE B")}
        </div>
      `;

      els.compareStage.querySelectorAll("[data-cmp-regime]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.activeRegimeId = btn.dataset.cmpRegime;
          setDossiersSubTab("regimes");
          setActiveSection("dossiers");
          renderRegimes();
        });
      });
    }
  }

  /* ========================================================================
     Workshop Tab 8: Share Repurchase & Look-Through Earnings Lab
     (1984 / 1991 / 2011 / 2022 Berkshire Letters)
     ======================================================================== */
  function applyBuybackPreset(key) {
    const presets = {
      bargain: { iv: 120, price: 85, shares: 100, cash: 1700, eps: 10, payout: 25, roic: 18, tax: 20 },
      ego: { iv: 75, price: 115, shares: 100, cash: 2300, eps: 6, payout: 40, roic: 10, tax: 20 },
      compounder: { iv: 200, price: 170, shares: 150, cash: 5100, eps: 12, payout: 15, roic: 24, tax: 20 }
    };
    const p = presets[key];
    if (!p || !els.bbIv) return;
    els.bbIv.value = p.iv;
    els.bbPrice.value = p.price;
    els.bbShares.value = p.shares;
    els.bbCash.value = p.cash;
    els.bbEps.value = p.eps;
    els.bbPayout.value = p.payout;
    els.bbRoic.value = p.roic;
    els.bbTax.value = p.tax;

    document.querySelectorAll("[data-bb-preset]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.bbPreset === key);
    });
    renderBuybackLab();
  }

  function renderBuybackLab() {
    if (!els.bbResults || !els.bbIv) return;

    const iv = Math.max(1, parseFloat(els.bbIv.value) || 120);
    const price = Math.max(1, parseFloat(els.bbPrice.value) || 85);
    const shares = Math.max(1, parseFloat(els.bbShares.value) || 100);
    const cashInput = Math.max(0, parseFloat(els.bbCash.value) || 0);
    const eps = Math.max(0.1, parseFloat(els.bbEps.value) || 10);
    const payoutPct = Math.min(100, Math.max(0, parseFloat(els.bbPayout.value) || 0));
    const roicPct = Math.min(60, Math.max(0, parseFloat(els.bbRoic.value) || 0));
    const taxPct = Math.min(60, Math.max(0, parseFloat(els.bbTax.value) || 0));

    // Cap retired shares at 80% of starting count so remaining share math stays realistic
    const maxRetirableShares = shares * 0.8;
    const rawRetired = cashInput / price;
    const sharesRetired = Math.min(maxRetirableShares, rawRetired);
    const actualCashSpent = sharesRetired * price;
    const remainingShares = Math.max(0.1, shares - sharesRetired);

    const totalIvBefore = iv * shares;
    const totalIvAfter = Math.max(0, totalIvBefore - actualCashSpent);
    const postBuybackIv = totalIvAfter / remainingShares;
    const ivDelta = postBuybackIv - iv;
    const ivDeltaPct = (ivDelta / iv) * 100;
    const ownershipBoostPct = (shares / remainingShares - 1) * 100;
    const priceToIv = price / iv;

    let verdictClass = "is-neutral";
    let verdictLabel = "VALUE-NEUTRAL BUYBACK";
    let verdictDesc = `Buying back stock at ${priceToIv.toFixed(2)}× intrinsic value neither enriches nor dilutes continuing owners.`;
    if (priceToIv < 0.98) {
      verdictClass = "is-accretive";
      verdictLabel = "ACCRETIVE BARGAIN";
      verdictDesc = `Paying $${priceToIv.toFixed(2)} for every $1.00 of intrinsic value transfers ${fmtMillions(
        sharesRetired * (iv - price)
      )} directly to continuing shareholders.`;
    } else if (priceToIv > 1.02) {
      verdictClass = "is-destructive";
      verdictLabel = "VALUE-DESTRUCTIVE OVERPAY";
      verdictDesc = `Paying $${priceToIv.toFixed(2)} for $1.00 of value destroys ${fmtMillions(
        sharesRetired * (price - iv)
      )} for continuing owners—better paid as a dividend.`;
    }

    // Look-Through Earnings & Tax-Deferred Compounding
    const divPerShare = eps * (payoutPct / 100);
    const retainedPerShare = eps - divPerShare;
    const afterTaxDiv = divPerShare * (1 - taxPct / 100);
    const nextYrEpsLift = retainedPerShare * (roicPct / 100);
    const organicGrowthPct = (nextYrEpsLift / eps) * 100;

    // 10-year comparison of $100 equity base compounding: Retained tax-deferred vs. 100% paid-out taxed & reinvested
    const retainedRate = (roicPct / 100) * (1 - payoutPct / 100) + (roicPct / 100) * (payoutPct / 100) * (1 - taxPct / 100);
    const fullTaxRate = (roicPct / 100) * (1 - taxPct / 100);
    const tenYrRetained = 100 * Math.pow(1 + retainedRate, 10);
    const tenYrTaxed = 100 * Math.pow(1 + fullTaxRate, 10);
    const taxDeferralEdge = tenYrRetained - tenYrTaxed;

    // Inline SVG bar chart comparing Pre-IV, Buyback Price, and Post-Buyback IV
    const maxVal = Math.max(iv, price, postBuybackIv, 1);
    const barW = (val) => Math.max(12, Math.round((val / maxVal) * 180));
    const postFill =
      verdictClass === "is-accretive"
        ? "var(--accent-primary)"
        : verdictClass === "is-destructive"
        ? "#A33A3A"
        : "var(--accent-brass)";

    const svgChart = `
      <svg class="bb-svg" viewBox="0 0 470 156" role="img" aria-label="Buyback per-share intrinsic value comparison chart">
        <text x="6" y="20" class="bb-svg-title">Per-Share Value Arithmetic ($/share)</text>

        <text x="6" y="54" class="bb-svg-lbl">Pre-Buyback IV</text>
        <rect x="118" y="40" width="${barW(iv)}" height="20" rx="4" fill="var(--ink-muted)" opacity="0.55"></rect>
        <text x="${126 + barW(iv)}" y="55" class="bb-svg-val">$${iv.toFixed(2)}</text>

        <text x="6" y="92" class="bb-svg-lbl">Buyback Price</text>
        <rect x="118" y="78" width="${barW(price)}" height="20" rx="4" fill="var(--accent-brass)"></rect>
        <text x="${126 + barW(price)}" y="93" class="bb-svg-val">$${price.toFixed(2)} (${Math.round(priceToIv * 100)}% IV)</text>

        <text x="6" y="130" class="bb-svg-lbl">Post-Buyback IV</text>
        <rect x="118" y="116" width="${barW(postBuybackIv)}" height="20" rx="4" fill="${postFill}"></rect>
        <text x="${126 + barW(postBuybackIv)}" y="131" class="bb-svg-val is-bold">$${postBuybackIv.toFixed(2)} (${ivDeltaPct >= 0 ? "+" : ""}${ivDeltaPct.toFixed(1)}%)</text>
      </svg>
    `;

    const retainedPctBar = Math.round(100 - payoutPct);
    const divPctBar = Math.round(payoutPct);
    const ivKpiTone =
      verdictClass === "is-accretive" ? "highlight" : verdictClass === "is-destructive" ? "warn" : "";

    els.bbResults.innerHTML = `
      <div class="bb-verdict-banner ${verdictClass}">
        <span class="bb-verdict-pill">${verdictLabel}</span>
        <p class="bb-verdict-copy">${escapeHtml(verdictDesc)}</p>
      </div>

      <div class="kpi-grid">
        <div class="kpi-box ${ivKpiTone}">
          <span class="kpi-label">Post-Buyback IV / Share</span>
          <span class="kpi-value">$${postBuybackIv.toFixed(2)}</span>
          <span class="kpi-sub">${ivDelta >= 0 ? "+" : "-"}$${Math.abs(ivDelta).toFixed(2)} (${ivDeltaPct >= 0 ? "+" : ""}${ivDeltaPct.toFixed(2)}% per share)</span>
        </div>
        <div class="kpi-box">
          <span class="kpi-label">Shares Retired</span>
          <span class="kpi-value">${sharesRetired.toFixed(2)}M</span>
          <span class="kpi-sub">Continuing ownership stake +${ownershipBoostPct.toFixed(1)}%</span>
        </div>
        <div class="kpi-box highlight">
          <span class="kpi-label">Look-Through Retained EPS</span>
          <span class="kpi-value">$${retainedPerShare.toFixed(2)} / sh</span>
          <span class="kpi-sub">Powers +${organicGrowthPct.toFixed(1)}%/yr organic EPS at ${roicPct.toFixed(0)}% ROIC</span>
        </div>
        <div class="kpi-box">
          <span class="kpi-label">After-Tax Dividend</span>
          <span class="kpi-value">$${afterTaxDiv.toFixed(2)} / sh</span>
          <span class="kpi-sub">10-yr tax-deferral edge: +$${taxDeferralEdge.toFixed(1)} / $100</span>
        </div>
      </div>

      <div class="bb-chart-card">
        ${svgChart}
      </div>

      <div class="bb-lt-strip">
        <div class="bb-lt-head">
          <span class="field-label">Look-Through EPS Allocation ($${eps.toFixed(2)} / share)</span>
          <span class="mono-tag">${retainedPctBar}% Retained &middot; ${divPctBar}% Paid Out</span>
        </div>
        <div class="bb-split-bar" role="img" aria-label="${retainedPctBar}% retained earnings and ${divPctBar}% paid dividends">
          <div class="bb-split-retained" style="width:${retainedPctBar}%"></div>
          <div class="bb-split-div" style="width:${divPctBar}%"></div>
        </div>
        <p class="bb-lt-caption">
          GAAP income statements only show the $${divPerShare.toFixed(2)} dividend (net $${afterTaxDiv.toFixed(2)} after ${taxPct}% tax), hiding the $${retainedPerShare.toFixed(2)} silently compounding inside the business at ${roicPct}% ROIC.
        </p>
      </div>
    `;
  }

  /* ========================================================================
     Workshop Tab 9: Unified Omaha Investment Memo Builder
     ======================================================================== */
  function createBlankMemo(companyName = "My Company Thesis") {
    return {
      id: `memo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      company: companyName,
      ticker: "",
      circle: "inside",
      model: "",
      moatRating: "durable",
      moatSource: "Brand & Pricing Power",
      moatNotes: "",
      price: "",
      iv: "",
      mos: 30,
      valNotes: "",
      mgmtRating: "owner",
      action: "watchlist",
      mgmtNotes: "",
      biasNums: [],
      premortem: "",
      updatedAt: Date.now()
    };
  }

  const EXAMPLE_MEMOS = {
    sees: {
      company: "See's Candies (1972 Archival Model)",
      ticker: "Private · Blue Chip Stamps / Berkshire",
      circle: "inside",
      model: "Manufactures and retails premium boxed chocolates across California via company-owned shops. Seasonal gift buyers prioritize emotional brand trust over saving 50¢ a pound.",
      moatRating: "widening",
      moatSource: "Brand & Pricing Power",
      moatNotes: "Untapped pricing power: See's can raise retail prices every Dec. 26 without losing loyal volume. Competitors cannot buy California heritage or holiday gift-box share even with $100M+ in advertising.",
      price: "$25M net purchase price (~6× pre-tax, ~12× after-tax)",
      iv: "$40M+ conservative economic goodwill value",
      mos: 35,
      valNotes: "Earns ~$4.2M pre-tax (~$2.1M after-tax) on just $8M net tangible assets (~52% pre-tax ROIC). Requires virtually zero incremental capital to grow dollar earnings, throwing off 100% distributable owner earnings.",
      mgmtRating: "owner",
      action: "fat-pitch",
      mgmtNotes: "Chuck Huggins promoted from within; deeply quality-obsessed on ingredients and store service. Cash flows swept directly to Omaha for redeployment across Berkshire.",
      biasNums: [5, 16, 24],
      premortem: "Paying 3× tangible book breaks strict Ben Graham net-net rules. Risk: attempting rapid capital-heavy national expansion outside California where the brand lacks local heritage, or cutting cocoa/butter quality to chase short-term margin."
    },
    apple: {
      company: "Apple Inc. (2016 Archival Model)",
      ticker: "AAPL · NASDAQ",
      circle: "inside",
      model: "Global consumer technology ecosystem anchored by the iPhone, iOS lock-in, App Store & high-margin Services. Customers replace devices cyclically and virtually never churn.",
      moatRating: "widening",
      moatSource: "Ecosystem & Switching Costs",
      moatNotes: "People would give up a second car before giving up their iPhone. Deep hardware + software + family/cloud integration creates extraordinary consumer utility at pennies per hour of daily use.",
      price: "~$105–$115/sh (~10–12× ex-cash Owner Earnings)",
      iv: "$160+ conservative IV (rising annually via buybacks)",
      mos: 30,
      valNotes: "Net tangible assets are minimal relative to $50B+ annual free cash flow. Huge net cash balance plus disciplined share repurchases at ~11× earnings continuously grow Berkshire's look-through ownership without spending another dime.",
      mgmtRating: "owner",
      action: "fat-pitch",
      mgmtNotes: "Tim Cook demonstrates elite operational discipline and rational capital return—deploying surplus cash into value-accretive share buybacks rather than diworsifying mega-acquisitions.",
      biasNums: [15, 18, 22],
      premortem: "Hardware disruption risk (a successor computing platform displacing smartphones), geopolitical supply-chain concentration in China, or regulatory antitrust pressure on App Store take rates."
    }
  };

  function getActiveMemo() {
    if (!Array.isArray(state.memos) || state.memos.length === 0) {
      state.memos = [createBlankMemo("See's Candies Practice Memo")];
      Object.assign(state.memos[0], EXAMPLE_MEMOS.sees, { isExample: true });
      saveMemos();
    }
    let found = state.memos.find((m) => m.id === state.activeMemoId);
    if (!found) {
      found = state.memos[0];
      state.activeMemoId = found.id;
    }
    return found;
  }

  function computeMemoVerdict(memo) {
    if (!memo) return { label: "DRAFTING THESIS", cls: "verdict-watch" };
    if (memo.circle === "too-hard" || memo.mgmtRating === "redflag" || memo.action === "pass") {
      return { label: "TOO HARD PILE — PASS", cls: "verdict-pass-out" };
    }
    const mos = Number(memo.mos) || 0;
    const hasPremortem = (memo.premortem || "").trim().length >= 25 && (memo.biasNums || []).length >= 1;
    if (
      memo.circle === "inside" &&
      (memo.moatRating === "widening" || memo.moatRating === "durable") &&
      memo.mgmtRating === "owner" &&
      mos >= 25 &&
      hasPremortem &&
      memo.action === "fat-pitch"
    ) {
      return { label: "FAT PITCH — HIGH CONVICTION", cls: "verdict-fat" };
    }
    if (memo.circle === "inside" && (memo.moatRating === "widening" || memo.moatRating === "durable")) {
      return { label: hasPremortem ? "WATCHLIST — WAIT FOR MARGIN OF SAFETY" : "WATCHLIST — COMPLETE PRE-MORTEM", cls: "verdict-watch" };
    }
    return { label: "MORE SCUTTLEBUTT NEEDED", cls: "verdict-watch" };
  }

  function loadExampleMemo(key) {
    const template = EXAMPLE_MEMOS[key];
    if (!template) return;
    const fresh = { ...createBlankMemo(template.company), ...template, isExample: true, biasNums: [...template.biasNums], updatedAt: Date.now() };
    state.memos.unshift(fresh);
    state.activeMemoId = fresh.id;
    saveMemos();
    renderMemoBuilder();
    buildUniversalIndex();
    renderNotebookPanel();
  }

  function pullWorkshopLabsIntoMemo() {
    const memo = getActiveMemo();
    const ni = parseFloat(els.oeNetIncome?.value) || 0;
    const da = parseFloat(els.oeDa?.value) || 0;
    const capex = parseFloat(els.oeCapex?.value) || 0;
    const wc = parseFloat(els.oeWc?.value) || 0;
    const oe = ni + da - capex - wc;
    const growth = (parseFloat(els.oeGrowth?.value) || 0) / 100;
    const disc = Math.max(0.01, (parseFloat(els.oeDiscount?.value) || 10) / 100);
    const termMult = parseFloat(els.oeTerminal?.value) || 14;
    const mosPct = parseFloat(els.oeMos?.value) || 30;

    let pvSum = 0;
    let cur = oe;
    for (let y = 1; y <= 10; y++) {
      cur *= 1 + growth;
      pvSum += cur / Math.pow(1 + disc, y);
    }
    const pvTerm = (cur * termMult) / Math.pow(1 + disc, 10);
    const ivTotal = pvSum + pvTerm;
    const buyPrice = ivTotal * (1 - mosPct / 100);

    const bbIv = parseFloat(els.bbIv?.value) || 120;
    const bbPrice = parseFloat(els.bbPrice?.value) || 85;
    const bbAccretive = bbPrice < bbIv ? "value-accretive (below IV)" : "value-dilutive (above IV)";

    memo.iv = `${fmtMillions(ivTotal)} est. IV (Owner Earnings ${fmtMillions(oe)}/yr)`;
    memo.price = `${fmtMillions(buyPrice)} target buy cap (${mosPct}% MoS)`;
    memo.mos = mosPct;
    const summaryLine = `Imported from Workshop Labs: Owner Earnings = ${fmtMillions(oe)}/yr (NI $${ni}M + D&A $${da}M - CapEx $${capex}M - WC $${wc}M); 10-yr DCF IV = ${fmtMillions(ivTotal)} at ${(disc * 100).toFixed(1)}% hurdle; Target Buy Price (${mosPct}% MoS) = ${fmtMillions(buyPrice)}. Buyback check: $${bbPrice} vs $${bbIv} IV (${bbAccretive}).`;
    memo.valNotes = memo.valNotes ? `${summaryLine}\n\n${memo.valNotes}` : summaryLine;
    memo.isExample = false;
    memo.updatedAt = Date.now();
    saveMemos();
    renderMemoBuilder();
    renderDojoScorecard();
    updateDailyTriggerUi();
    if (els.memoAutosaveStatus) {
      els.memoAutosaveStatus.textContent = "Imported Workshop Lab numbers · Saved";
    }
  }

  function syncMemoFromInputs() {
    const memo = getActiveMemo();
    memo.company = els.memoCompany ? els.memoCompany.value : memo.company;
    memo.ticker = els.memoTicker ? els.memoTicker.value : memo.ticker;
    memo.circle = els.memoCircle ? els.memoCircle.value : memo.circle;
    memo.model = els.memoModel ? els.memoModel.value : memo.model;
    memo.moatRating = els.memoMoatRating ? els.memoMoatRating.value : memo.moatRating;
    memo.moatSource = els.memoMoatSource ? els.memoMoatSource.value : memo.moatSource;
    memo.moatNotes = els.memoMoatNotes ? els.memoMoatNotes.value : memo.moatNotes;
    memo.price = els.memoPrice ? els.memoPrice.value : memo.price;
    memo.iv = els.memoIv ? els.memoIv.value : memo.iv;
    memo.mos = els.memoMos ? Number(els.memoMos.value) || 0 : memo.mos;
    memo.valNotes = els.memoValNotes ? els.memoValNotes.value : memo.valNotes;
    memo.mgmtRating = els.memoMgmtRating ? els.memoMgmtRating.value : memo.mgmtRating;
    memo.action = els.memoAction ? els.memoAction.value : memo.action;
    memo.mgmtNotes = els.memoMgmtNotes ? els.memoMgmtNotes.value : memo.mgmtNotes;
    memo.premortem = els.memoPremortem ? els.memoPremortem.value : memo.premortem;
    memo.isExample = false;
    memo.updatedAt = Date.now();
    saveMemos();
    renderDojoScorecard();
    updateDailyTriggerUi();

    // Update dropdown label & verdict badge live without re-rendering focused input
    if (els.memoSelect) {
      const activeOpt = els.memoSelect.querySelector(`option[value="${CSS.escape(memo.id)}"]`);
      if (activeOpt) {
        activeOpt.textContent = `${(memo.company || "Untitled Company").trim()}${memo.ticker ? ` (${memo.ticker})` : ""}`;
      }
    }
    const verdict = computeMemoVerdict(memo);
    if (els.memoVerdictBadge) {
      els.memoVerdictBadge.textContent = verdict.label;
      els.memoVerdictBadge.className = `memo-verdict-badge ${verdict.cls}`;
    }
    if (els.memoAutosaveStatus) {
      els.memoAutosaveStatus.textContent = "Auto-saved locally";
    }
    renderNotebookPanel();
  }

  function renderMemoBuilder() {
    if (!els.memoSelect || !els.memoCompany) return;
    const memo = getActiveMemo();

    // Populate draft selector
    els.memoSelect.innerHTML = state.memos
      .map((m) => {
        const label = `${(m.company || "Untitled Company").trim()}${m.ticker ? ` (${m.ticker})` : ""}`;
        return `<option value="${escapeHtml(m.id)}" ${m.id === memo.id ? "selected" : ""}>${escapeHtml(label)}</option>`;
      })
      .join("");

    // Hydrate fields
    els.memoCompany.value = memo.company || "";
    if (els.memoTicker) els.memoTicker.value = memo.ticker || "";
    if (els.memoCircle) els.memoCircle.value = memo.circle || "inside";
    if (els.memoModel) els.memoModel.value = memo.model || "";
    if (els.memoMoatRating) els.memoMoatRating.value = memo.moatRating || "durable";
    if (els.memoMoatSource) els.memoMoatSource.value = memo.moatSource || "Brand & Pricing Power";
    if (els.memoMoatNotes) els.memoMoatNotes.value = memo.moatNotes || "";
    if (els.memoPrice) els.memoPrice.value = memo.price || "";
    if (els.memoIv) els.memoIv.value = memo.iv || "";
    if (els.memoMos) els.memoMos.value = String(memo.mos ?? 30);
    if (els.memoValNotes) els.memoValNotes.value = memo.valNotes || "";
    if (els.memoMgmtRating) els.memoMgmtRating.value = memo.mgmtRating || "owner";
    if (els.memoAction) els.memoAction.value = memo.action || "watchlist";
    if (els.memoMgmtNotes) els.memoMgmtNotes.value = memo.mgmtNotes || "";
    if (els.memoPremortem) els.memoPremortem.value = memo.premortem || "";

    // Verdict badge
    const verdict = computeMemoVerdict(memo);
    if (els.memoVerdictBadge) {
      els.memoVerdictBadge.textContent = verdict.label;
      els.memoVerdictBadge.className = `memo-verdict-badge ${verdict.cls}`;
    }

    // Munger 25-Bias Pre-Mortem Picker (up to 3 flagged)
    const selectedNums = new Set(Array.isArray(memo.biasNums) ? memo.biasNums : []);
    if (els.memoBiasCounter) {
      els.memoBiasCounter.textContent = `${selectedNums.size} / 3 risk biases flagged`;
    }
    if (els.memoBiasPicker) {
      els.memoBiasPicker.innerHTML = MISJUDGMENT_25.map((b) => {
        const on = selectedNums.has(b.num);
        return `
          <button
            type="button"
            class="memo-bias-btn ${on ? "active" : ""}"
            data-memo-bias="${b.num}"
            aria-pressed="${on}"
            title="${escapeHtml(b.investingTrap)}"
          >
            #${String(b.num).padStart(2, "0")} ${escapeHtml(b.name.replace(/ Tendency$/i, ""))}
          </button>
        `;
      }).join("");

      els.memoBiasPicker.querySelectorAll("[data-memo-bias]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const num = Number(btn.dataset.memoBias);
          const list = Array.isArray(memo.biasNums) ? [...memo.biasNums] : [];
          const idx = list.indexOf(num);
          if (idx >= 0) {
            list.splice(idx, 1);
          } else {
            if (list.length >= 3) list.shift();
            list.push(num);
          }
          memo.biasNums = list;
          memo.updatedAt = Date.now();
          saveMemos();
          renderMemoBuilder();
        });
      });
    }
  }

  function exportActiveMemoMarkdown() {
    const memo = getActiveMemo();
    const verdict = computeMemoVerdict(memo);
    const dateStr = new Date().toISOString().slice(0, 10);
    const slug = (memo.company || "company")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "memo";
    const biases = (memo.biasNums || [])
      .map((n) => MISJUDGMENT_25.find((b) => b.num === n))
      .filter(Boolean)
      .map((b) => `- **#${String(b.num).padStart(2, "0")} ${b.name}** — _Antidote:_ ${b.antidote}`);

    const lines = [
      `# Omaha Investment Committee Memo — ${memo.company || "Untitled Company"}`,
      ``,
      `- **Ticker / Market:** ${memo.ticker || "—"}`,
      `- **Date:** ${dateStr}`,
      `- **Committee Verdict:** ${verdict.label}`,
      `- **Circle of Competence:** ${memo.circle}`,
      `- **Moat Durability:** ${memo.moatRating} (${memo.moatSource})`,
      `- **Estimated Margin of Safety:** ${memo.mos}%`,
      ``,
      `## 1. Circle of Competence & Business Model`,
      memo.model || "_Not yet documented._",
      ``,
      `## 2. Economic Moat & Pricing Power`,
      memo.moatNotes || "_Not yet documented._",
      ``,
      `## 3. Owner Earnings, Valuation & Buybacks`,
      `- **Current Price / Cap:** ${memo.price || "—"}`,
      `- **Conservative Intrinsic Value:** ${memo.iv || "—"}`,
      ``,
      memo.valNotes || "_Not yet documented._",
      ``,
      `## 4. Management Integrity & Capital Allocation`,
      `- **Stewardship:** ${memo.mgmtRating} · **Action Plan:** ${memo.action}`,
      ``,
      memo.mgmtNotes || "_Not yet documented._",
      ``,
      `## 5. Munger Inversion & 25-Bias Pre-Mortem`,
      ...(biases.length > 0 ? biases : ["_No Munger tendencies flagged yet._"]),
      ``,
      `### Bear Case ("How Could This Permanently Lose Money?")`,
      memo.premortem || "_Not yet documented._",
      ``,
      `---`,
      `_Drafted in The Buffett & Munger Archive (Educational use only — not financial advice)._`
    ];

    triggerFileDownload(`omaha-memo-${slug}-${dateStr}.md`, lines.join("\n") + "\n", "text/markdown;charset=utf-8");
    if (els.memoAutosaveStatus) {
      els.memoAutosaveStatus.textContent = "Exported Markdown memo (.md)";
    }
  }

  /* ========================================================================
     Global Universal Command Palette (Cmd/Ctrl + K)
     ======================================================================== */
  let UNIVERSAL_INDEX = [];

  function jumpToCatalogItem(item) {
    if (item.youtubeId) {
      playSpecificVideoOnTv(item);
      return;
    }
    state.selectedYear = null;
    state.typeFilter = "all";
    state.authorFilter = "all";
    state.topicFilter = "all";
    state.searchQuery = item.title;
    state.visibleLimit = 18;

    els.globalSearch.value = item.title;
    els.searchClearBtn.hidden = false;
    els.typeTabs.querySelectorAll(".filter-tab").forEach((b) => {
      const active = b.dataset.type === "all";
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    els.speakerToggle.querySelectorAll(".seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.author === "all");
    });
    els.topicChips.querySelectorAll(".topic-chip").forEach((b) => {
      b.classList.toggle("active", b.dataset.topic === "all");
    });
    setSelectedYear(null);
    setActiveSection("archive");
  }

  function buildUniversalIndex() {
    const idx = [];
    const perfByYear = new Map(PERFORMANCE.map((p) => [p.year, p]));

    // 1. Primary Archive Catalog (276 works)
    CATALOG.forEach((item) => {
      idx.push({
        id: `cat:${item.id}`,
        scope: "catalog",
        badge: `${(item.type || "work").toUpperCase()} · ${item.year}`,
        title: item.title,
        subtitle: `${item.author} · ${item.sourceName}`,
        keywords: `${item.summary || ""} ${(item.topics || []).join(" ")} ${item.year} ${item.type} ${item.author}`,
        year: item.year,
        featured: ["brk-letter-1986", "brk-letter-2025", "vid-brk-agm-1998", "speech-munger-psychology-1995"].includes(item.id),
        action: () => jumpToCatalogItem(item)
      });
    });

    // 2. Berkshire Operating Subsidiaries (36 businesses)
    SUBSIDIARIES.forEach((sub) => {
      idx.push({
        id: `sub:${sub.id}`,
        scope: "subsidiary",
        badge: `SUBSIDIARY · ${sub.year}`,
        title: sub.name,
        subtitle: `${sub.sector} · ${sub.dealNote}`,
        keywords: `${sub.sector} ${sub.moat} ${sub.dealNote} ${sub.year} berkshire empire subsidiary`,
        year: sub.year,
        featured: ["sub-sees", "sub-geico", "sub-bnsf", "sub-oxychem"].includes(sub.id),
        action: () => {
          setActiveSection("workshop");
          setWorkshopTool("empire");
          state.empireSector = "all";
          state.empireSearchQuery = sub.name;
          if (els.empireSearch) els.empireSearch.value = sub.name;
          if (els.empireSectorPills) {
            els.empireSectorPills.querySelectorAll("[data-emp-sector]").forEach((b) => {
              b.classList.toggle("active", b.dataset.empSector === "all");
            });
          }
          renderBerkshireEmpire();
        }
      });
    });

    // 3. Notable Disciples & Mentors (40 people) & their works
    DISCIPLES.forEach((d) => {
      idx.push({
        id: `disciple:${d.id}`,
        scope: "disciple",
        badge: "DISCIPLE",
        title: d.name,
        subtitle: `${d.firm} · ${d.role}`,
        keywords: `${d.bio || ""} ${d.connection || ""} ${d.firm} ${d.group}`,
        featured: ["li-lu", "greg-abel-ajit-jain", "seth-klarman", "benjamin-graham"].includes(d.id),
        action: () => {
          state.discipleGroup = "all";
          state.activeDiscipleId = d.id;
          state.discipleMediaFilter = "all";
          if (els.discipleGroupTabs) {
            els.discipleGroupTabs.querySelectorAll(".filter-tab").forEach((b) => {
              const active = b.dataset.group === "all";
              b.classList.toggle("active", active);
              b.setAttribute("aria-selected", String(active));
            });
          }
          renderDisciples();
          setActiveSection("disciples");
        }
      });

      d.works.forEach((w) => {
        idx.push({
          id: `dwork:${w.id}`,
          scope: "disciple",
          badge: `${d.name.toUpperCase()} · ${w.year}`,
          title: w.title,
          subtitle: `${(w.type || "work").toUpperCase()} · ${w.sourceName}`,
          keywords: `${w.summary || ""} ${d.name} ${d.firm} ${w.year} ${w.type}`,
          year: w.year,
          action: () => {
            if (w.youtubeId) {
              playSpecificVideoOnTv({ ...w, author: d.name });
              return;
            }
            state.discipleGroup = "all";
            state.activeDiscipleId = d.id;
            state.discipleMediaFilter = "all";
            renderDisciples();
            setActiveSection("disciples");
          }
        });
      });
    });

    // 4. Chronological Years (1951–2026 milestones + BRK vs S&P returns)
    ALL_YEARS_DESC.forEach((yr) => {
      const meta = yearMetaMap.get(yr);
      const perf = perfByYear.get(yr);
      const perfLabel = perf ? `BRK ${fmtPctSigned(perf.brk)} vs S&P ${fmtPctSigned(perf.sp500)}` : "";
      const desc = [meta?.milestone || perf?.note || `Archive timeline year ${yr}`, perfLabel]
        .filter(Boolean)
        .join(" · ");
      idx.push({
        id: `year:${yr}`,
        scope: "year",
        badge: `YEAR · ${yr}`,
        title: `${yr} — Archive Timeline & Performance`,
        subtitle: desc,
        keywords: `${yr} ${meta?.milestone || ""} ${perf?.note || ""} track record performance`,
        year: yr,
        featured: [1965, 1988, 2025].includes(yr),
        action: () => jumpToYearFromCard(yr)
      });
    });

    // 5. Timeless Maxims (50) & Berkshire Glossary (36)
    MAXIMS.forEach((m) => {
      idx.push({
        id: `maxim:${m.id}`,
        scope: "wisdom",
        badge: `MAXIM · ${m.year}`,
        title: `“${m.quote.length > 84 ? m.quote.slice(0, 82) + "…" : m.quote}”`,
        subtitle: `${m.author} · ${m.theme}`,
        keywords: `${m.quote} ${m.author} ${m.theme} ${m.context} ${m.year}`,
        year: m.year,
        action: () => {
          setConcordanceMode("maxims");
          state.maximAuthorFilter = "all";
          const snippet = m.quote.split(/\s+/).slice(0, 5).join(" ");
          state.maximSearchQuery = snippet;
          if (els.maximAuthorToggle) {
            els.maximAuthorToggle.querySelectorAll(".seg-btn").forEach((b) => {
              b.classList.toggle("active", b.dataset.maximAuthor === "all");
            });
          }
          if (els.maximSearch) els.maximSearch.value = snippet;
          renderMaxims();
          setActiveSection("wisdom");
        }
      });
    });

    GLOSSARY.forEach((g) => {
      idx.push({
        id: `glossary:${g.id}`,
        scope: "wisdom",
        badge: `GLOSSARY · ${g.year}`,
        title: g.term,
        subtitle: `${g.category} · ${g.definition}`,
        keywords: `${g.term} ${g.coinedBy} ${g.category} ${g.definition} ${g.example} ${g.year}`,
        year: g.year,
        featured: ["gl-insurance-float", "gl-owner-earnings", "gl-mr-market"].includes(g.id),
        action: () => {
          setConcordanceMode("glossary");
          state.glossaryCatFilter = "all";
          state.glossarySearchQuery = g.term;
          if (els.glossaryCatTabs) {
            els.glossaryCatTabs.querySelectorAll(".filter-tab").forEach((b) => {
              const active = b.dataset.gcat === "all";
              b.classList.toggle("active", active);
              b.setAttribute("aria-selected", String(active));
            });
          }
          if (els.glossarySearch) els.glossarySearch.value = g.term;
          renderGlossary();
          setActiveSection("wisdom");
        }
      });
    });

    // 6. Charlie Munger's 25 Standard Causes of Human Misjudgment (inside Wisdom -> 25 Misjudgments)
    MISJUDGMENT_25.forEach((b) => {
      const numStr = String(b.num).padStart(2, "0");
      idx.push({
        id: `bias:${b.num}`,
        scope: "bias",
        badge: `TENDENCY #${numStr}`,
        title: b.name,
        subtitle: b.definition,
        keywords: `#${numStr} ${b.num} ${b.name} ${b.definition} ${b.investingTrap} ${b.antidote} munger psychology misjudgment`,
        featured: b.num === 1 || b.num === 25,
        action: () => {
          setConcordanceMode("biases");
          state.biasCategoryFilter = "all";
          state.biasSearchQuery = b.name;
          if (els.biasCategoryTabs) {
            els.biasCategoryTabs.querySelectorAll(".filter-tab").forEach((btn) => {
              const active = btn.dataset.category === "all";
              btn.classList.toggle("active", active);
              btn.setAttribute("aria-selected", String(active));
            });
          }
          if (els.biasSearch) els.biasSearch.value = b.name;
          renderMisjudgmentAtlas();
          setActiveSection("wisdom");
        }
      });
    });

    // 7. Case Studies (24), Guided Study Tracks (8), Dossiers (10), Regimes (7) & Analytical Workshop Tools (8)
    CASE_STUDIES.forEach((cs) => {
      idx.push({
        id: `case:${cs.id}`,
        scope: "case",
        badge: `CASE STUDY · ${cs.year}`,
        title: cs.company,
        subtitle: `${cs.archetypeLabel} · ${cs.capitalContext}`,
        keywords: `${cs.company} ${cs.economics} ${cs.lesson} ${cs.archetypeLabel} ${cs.year}`,
        year: cs.year,
        featured: cs.id === "case-coca-cola",
        action: () => {
          setCasesSubTab("cases");
          setActiveSection("cases");
          openCaseDossier(cs.id);
        }
      });
    });

    if (SIMULATOR.length > 0) {
      idx.push({
        id: "sim:hub",
        scope: "case",
        badge: `SIMULATOR · ${SIMULATOR.length} DECISIONS`,
        title: "Sit in Buffett's Chair — Historical Capital Allocation Simulator",
        subtitle: "1963–2020 zero-hindsight decisions · AmEx, GEICO, See's, Coke, Gen Re, PetroChina, Goldman, Apple & Japan",
        keywords: "simulator sit in buffett chair capital allocation quiz decisions temperament scorecard",
        featured: true,
        action: () => {
          setCasesSubTab("simulator");
          setActiveSection("cases");
          renderSimulator();
        }
      });

      SIMULATOR.forEach((sc) => {
        idx.push({
          id: `sim:${sc.id}`,
          scope: "case",
          badge: `SIMULATOR #${String(sc.num).padStart(2, "0")} · ${sc.year}`,
          title: `Decision: ${sc.title}`,
          subtitle: `${sc.pillar} · ${sc.dateLabel}`,
          keywords: `${sc.title} ${sc.pillar} ${sc.dateLabel} ${sc.setting} simulator buffett chair decision`,
          featured: sc.num === 1 || sc.num === 9,
          action: () => {
            state.activeSimId = sc.id;
            setCasesSubTab("simulator");
            setActiveSection("cases");
            renderSimulator();
          }
        });
      });
    }

    idx.push({
      id: "wisdom:lattice",
      scope: "wisdom",
      badge: "VISUAL MAP · LATTICEWORK",
      title: "Interactive Latticework of Mental Models Explorer",
      subtitle: "Click Pillars, Munger's 25 Tendencies & Berkshire Case Studies to explore connected letters & videos",
      keywords: "latticework mental models graph map svg munger pillars connections visual explorer",
      featured: true,
      action: () => {
        setConcordanceMode("lattice");
        setActiveSection("wisdom");
        renderLatticework();
      }
    });

    if (EVOLUTION_TOPICS.length > 0) {
      EVOLUTION_TOPICS.forEach((ev) => {
        idx.push({
          id: `evo:${ev.id}`,
          scope: "case",
          badge: `EVOLUTION ${ev.number} · ${ev.span}`,
          title: `Thinking Evolution: ${ev.title}`,
          subtitle: ev.summary,
          keywords: `${ev.title} ${ev.summary} ${ev.arc} ${ev.stops.map((s) => `${s.year} ${s.headline}`).join(" ")} evolution timeline`,
          featured: ev.id === "evo-tech" || ev.id === "evo-ai",
          action: () => {
            state.activeEvolutionId = ev.id;
            setDossiersSubTab("evolution");
            setActiveSection("dossiers");
            renderEvolution();
          }
        });
      });
    }

    if (PORTFOLIO_ERAS.length > 0) {
      PORTFOLIO_ERAS.forEach((era) => {
        idx.push({
          id: `portfolio:${era.year}`,
          scope: "subsidiary",
          badge: `PORTFOLIO ERA · ${era.year}`,
          title: `Berkshire Equity Portfolio (${era.label})`,
          subtitle: `~$${era.totalMarketBillions}B equities · ${era.holdings.slice(0, 3).map((h) => h.name).join(", ")}`,
          keywords: `${era.year} ${era.label} ${era.thesis} ${era.holdings.map((h) => h.name).join(" ")} 13f portfolio cash buybacks time machine`,
          year: era.year,
          featured: era.year === 1990 || era.year === 2025,
          action: () => {
            state.empirePortfolioYear = era.year;
            setActiveSection("workshop");
            setWorkshopTool("empire");
            renderBerkshireEmpire();
          }
        });
      });
    }

    if (SUPERINVESTORS_1984.length > 0) {
      idx.push({
        id: "disciple:superinvestors-1984",
        scope: "disciple",
        badge: "AUDITED PROOF · 1984",
        title: "The Superinvestors of Graham-and-Doddsville — 9-Fund Audited Table",
        subtitle: "Schloss (21.3%), Buffett (29.5%), Munger (19.8%), Guerin (32.9%), Sequoia (18.2%) vs. S&P 500",
        keywords: "superinvestors graham doddsville 1984 columbia track record schloss guerin ruane perlmeter tweedy",
        year: 1984,
        featured: true,
        action: () => {
          setActiveSection("disciples");
          renderSuperinvestors1984();
        }
      });
    }

    idx.push({
      id: "tv:agm-vault",
      scope: "catalog",
      badge: "BUFFETT TV · 33 YEARS (1994–2026)",
      title: "Complete Berkshire Hathaway Annual Meeting Video Vault (Every Filmed AGM)",
      subtitle: `All 33 consecutive filmed annual meetings (1994–2026 · ${getAgmVaultData().totalVideos} full broadcasts) + CNBC transcripts & letters`,
      keywords: "agm annual meeting shareholder meeting every video 1994 2026 complete vault binge chronological omaha buffett munger greg abel",
      featured: true,
      action: () => {
        state.tvSubTab = "agm";
        setActiveSection("buffett-tv");
      }
    });

    idx.push({
      id: "daily:briefing",
      scope: "case",
      badge: "DAILY DOJO · 10 MIN",
      title: "Daily 10-Minute Omaha Dojo Workout & SM-2 Reviews",
      subtitle: "SM-2 Spaced Repetition Recall, Blind Numbers Prompt, Broadcast of the Day & Munger Bias Watch",
      keywords: "today from omaha daily dojo workout briefing ritual streak morning study quiz srs",
      featured: true,
      action: () => {
        openDailyBriefing();
      }
    });

    idx.push(
      {
        id: "dojo:scorecard",
        scope: "case",
        badge: "DOJO · INNER SCORECARD",
        title: "Inner Scorecard Mastery Ladder & Circle of Competence Atlas",
        subtitle: "6 authentic Omaha tiers earned from real reps + 18-sector Circle of Competence boundary map",
        keywords: "dojo inner scorecard rank superinvestor omaha partner circle of competence sectors boundary too hard",
        featured: true,
        action: () => {
          state.dojoSubTab = "scorecard";
          setActiveSection("study");
        }
      },
      {
        id: "dojo:teardowns",
        scope: "case",
        badge: "DOJO · 15 BLIND 10-KS",
        title: "Blind 10-K Financial Teardown Lab (Value-Before-Price)",
        subtitle: "15 anonymized historical companies (10 compounders + 5 traps) + Real 10-K Scratchpad to Memo bridge",
        keywords: "blind 10-k financial statement teardown owner earnings value before price scratchpad forensic accounting",
        featured: true,
        action: () => {
          state.tdMode = "blind";
          state.dojoSubTab = "teardowns";
          setActiveSection("study");
        }
      },
      {
        id: "dojo:scratchpad",
        scope: "case",
        badge: "DOJO · REAL 10-K",
        title: "Real 10-K Scratchpad → Investment Memo & Punch Card Bridge",
        subtitle: "Enter 5-year numbers from any real company 10-K to compute Owner Earnings, ROIC & share count CAGR",
        keywords: "real 10-k scratchpad custom company analysis owner earnings roic memo punch card",
        featured: false,
        action: () => {
          state.tdMode = "scratchpad";
          state.dojoSubTab = "teardowns";
          setActiveSection("study");
        }
      },
      {
        id: "dojo:punchcard",
        scope: "case",
        badge: "DOJO · 20-SLOT PUNCH CARD",
        title: "Buffett's 20-Slot Lifetime Punch Card & Decision Journal",
        subtitle: "Pre-mortem gated lifetime slots, Too Hard pass log, Process-vs-Outcome audits & Annual Partner Letter",
        keywords: "20 slot punch card decision journal pre-mortem post-mortem too hard pile omission annual partner letter",
        featured: true,
        action: () => {
          state.dojoSubTab = "punchcard";
          setActiveSection("study");
        }
      },
      {
        id: "dojo:reviews",
        scope: "case",
        badge: "DOJO · SM-2 SPACED REPETITION",
        title: "SM-2 Spaced Repetition Queue (198+ Omaha Mental Models)",
        subtitle: "Due Today queue with Again / Hard / Good / Easy intervals synced with Workshop Flashcards",
        keywords: "sm2 sm-2 spaced repetition flashcards due today review queue retention mastery",
        featured: true,
        action: () => {
          state.dojoSubTab = "reviews";
          setActiveSection("study");
        }
      }
    );

    TEARDOWNS.forEach((td) => {
      const solved = Boolean(state.tdResults && state.tdResults[td.id]);
      idx.push({
        id: `td:${td.id}`,
        scope: "case",
        badge: `${td.code} · BLIND 10-K`,
        title: solved ? `${td.alias} (${td.reveal.company})` : td.alias,
        subtitle: `${td.tierLabel} · ${td.eraHint} · Value-Before-Price Owner Earnings Teardown`,
        keywords: `${td.code} ${td.alias} ${td.tierLabel} ${td.eraHint} blind 10-k teardown owner earnings ${solved ? td.reveal.company : ""}`,
        featured: td.id === "td-01-sees",
        action: () => {
          state.activeTdId = td.id;
          state.tdMode = "blind";
          state.dojoSubTab = "teardowns";
          setActiveSection("study");
        }
      });
    });

    STUDY_PATHS.forEach((tr) => {
      idx.push({
        id: `track:${tr.id}`,
        scope: "case",
        badge: `STUDY TRACK · ${tr.code}`,
        title: tr.title,
        subtitle: `${tr.level} · ${tr.estimatedTime} · ${tr.steps.length} sessions`,
        keywords: `${tr.title} ${tr.summary} ${tr.level} syllabus curriculum study`,
        featured: tr.id === "starter",
        action: () => {
          state.activeStudyTrackId = tr.id;
          state.dojoSubTab = "tracks";
          setActiveSection("study");
        }
      });
    });

    DOSSIERS.forEach((d) => {
      idx.push({
        id: `dossier:${d.id}`,
        scope: "case",
        badge: `${d.code} · ${d.span}`,
        title: d.title,
        subtitle: `${d.category} · ${d.corePrinciple}`,
        keywords: `${d.title} ${d.category} ${d.corePrinciple} ${d.keyRule} ${d.landmarkYears.join(" ")} dossier theme`,
        featured: ["dossier-inflation", "dossier-moats"].includes(d.id),
        action: () => {
          state.activeDossierId = d.id;
          setDossiersSubTab("dossiers");
          setActiveSection("dossiers");
          renderDossiers();
        }
      });
    });

    REGIMES.forEach((r) => {
      idx.push({
        id: `regime:${r.id}`,
        scope: "case",
        badge: `${r.code} · ${r.label}`,
        title: r.title,
        subtitle: r.macroBackdrop,
        keywords: `${r.title} ${r.label} ${r.macroBackdrop} ${r.omahaPlaybook} ${r.signatureLesson} regime macro era agm`,
        featured: ["regime-dotcom", "regime-gfc"].includes(r.id),
        action: () => {
          state.activeRegimeId = r.id;
          setDossiersSubTab("regimes");
          setActiveSection("dossiers");
          renderRegimes();
        }
      });
    });

    const workshopTools = [
      { id: "owner-earnings", title: "Owner Earnings & Intrinsic Value Estimator", sub: "1986 Appendix equation + See's, Coke & Textiles archetypes" },
      { id: "compounding", title: "Compounding & Gotrocks Fee Drag Visualizer", sub: "Dual-curve SVG comparing 0.05% ownership vs Wall Street fee drag" },
      { id: "checklist", title: "4-Filter Buffett & Munger Business Checklist", sub: "12 interactive checks yielding Fat Pitch, Watchlist, or Too Hard verdict" },
      { id: "track-record", title: "70-Year Buffett Track Record (1957–1969 Partnership & 1965–2025 Berkshire)", sub: "BPL 29.5% gross / 23.8% net vs Dow 7.4% + Berkshire 19.7% vs S&P 10.5%" },
      { id: "empire", title: "Berkshire Empire: Insurance Float & 36 Subsidiaries", sub: "$19M → $176B float compounding, FY 2025 segments & operating atlas" },
      { id: "flashcards", title: `Mental Models & Omaha Mastery Flashcards (${FLASHCARD_BANK.length} Cards)`, sub: "Interactive flashcards & 4-option active-recall quiz across biases, glossary, cases & maxims" },
      { id: "compare", title: "Side-by-Side Comparison Lens (Cases · Disciples · Regimes)", sub: "Compare any two case studies, superinvestors, or historical market regimes head-to-head" },
      { id: "buybacks", title: "Share Repurchase & Look-Through Earnings Lab", sub: "1984 / 1991 / 2022 Buffett buyback accretion math, IV impact & retained-earnings tax deferral" },
      { id: "memo", title: "Omaha Investment Memo Builder (With Munger Pre-Mortem)", sub: "Draft structured 5-part Berkshire company memos, pull valuation labs, export Markdown or Print" }
    ];
    workshopTools.forEach((tool) => {
      idx.push({
        id: `tool:${tool.id}`,
        scope: "case",
        badge: "WORKSHOP TOOL",
        title: tool.title,
        subtitle: tool.sub,
        keywords: `${tool.title} ${tool.sub} calculator workshop tool quiz flashcards compare buybacks partnership memo pre-mortem`,
        featured: ["track-record", "empire", "flashcards", "memo"].includes(tool.id),
        action: () => {
          setActiveSection("workshop");
          setWorkshopTool(tool.id);
        }
      });
    });

    idx.push({
      id: "tool:partnership-era",
      scope: "case",
      badge: "1957–1969 RECORD",
      title: "Buffett Partnership Ltd. Annual Track Record (1957–1969)",
      subtitle: "29.5% gross / 23.8% net vs 7.4% Dow · Zero losing years · Generals, Workouts & Controls",
      keywords: "partnership bpl 1957 1969 track record generals workouts controls sanborn dempster dow",
      featured: true,
      action: () => {
        state.trackDataset = "partnership";
        if (els.trDatasetToggle) {
          els.trDatasetToggle.querySelectorAll("[data-tr-dataset]").forEach((b) => {
            b.classList.toggle("active", b.dataset.trDataset === "partnership");
          });
        }
        if (els.trEraPills) els.trEraPills.hidden = true;
        setActiveSection("workshop");
        setWorkshopTool("track-record");
        renderTrackRecord();
      }
    });

    (state.memos || []).forEach((memo) => {
      if (!memo || !memo.company) return;
      idx.push({
        id: `memo:${memo.id}`,
        scope: "case",
        badge: "SAVED MEMO",
        title: `Memo: ${memo.company}${memo.ticker ? ` (${memo.ticker})` : ""}`,
        subtitle: `${memo.moatSource || "Investment Thesis"} · MoS ${memo.mos || 0}%`,
        keywords: `${memo.company} ${memo.ticker || ""} ${memo.model || ""} ${memo.moatNotes || ""} investment memo`,
        featured: false,
        action: () => {
          state.activeMemoId = memo.id;
          setActiveSection("workshop");
          setWorkshopTool("memo");
          renderMemoBuilder();
        }
      });
    });

    MARATHONS.forEach((m) => {
      idx.push({
        id: `marathon:${m.id}`,
        scope: "catalog",
        badge: m.badge,
        title: `Box Set: ${m.title}`,
        subtitle: `${m.videoIds.length} curated broadcasts · ${m.subtitle}`,
        keywords: `${m.title} ${m.subtitle} box set marathon playlist buffett tv`,
        featured: m.id === "start-here" || m.id === "crisis-2008",
        action: () => {
          setActiveSection("buffett-tv");
          activateMarathon(m.id, { autoPlay: true });
        }
      });
    });

    // 60 Multidisciplinary Mental Models
    MENTAL_MODELS.forEach((m) => {
      idx.push({
        id: `cmd-mm-${m.id}`,
        scope: "wisdom",
        badge: `MODEL #${String(m.num).padStart(2, "0")}`,
        title: m.name,
        subtitle: `${m.disciplineLabel} · ${m.tagline}`,
        keywords: `${m.name} ${m.disciplineLabel} ${m.origin} ${m.tagline} ${m.explanation} ${m.everydayExample} ${m.investingExample} mental model`,
        featured: m.num === 2 || m.num === 21 || m.num === 51,
        action: () => {
          setConcordanceMode("models");
          setActiveSection("wisdom");
          openModelDossier(m.id);
        }
      });
    });

    // 12 Forensic Accounting & Inversion Red-Flag Drills
    FORENSICS.forEach((f) => {
      idx.push({
        id: `cmd-fr-${f.id}`,
        scope: "case",
        badge: `FORENSIC #${String(f.num).padStart(2, "0")}`,
        title: `${f.category} — ${f.codeName}`,
        subtitle: `${f.reportedHeadline.slice(0, 88)}...`,
        keywords: `forensic accounting red flag inversion ${f.category} ${f.codeName} ${f.realArchetype} ${f.reportedHeadline}`,
        action: () => {
          state.activeForensicId = f.id;
          state.tdMode = "forensics";
          state.dojoSubTab = "teardowns";
          setActiveSection("study");
          renderTeardownLab();
        }
      });
    });

    // v23 New Tools & Hubs
    [
      {
        id: "cmd-v23-kelly",
        scope: "case",
        badge: "WORKSHOP",
        title: "Kelly Criterion & Buffett Position-Sizing Lab",
        subtitle: "Fractional Kelly bet sizing, AmEx 40% & GEICO 25% presets, Risk of Ruin check",
        keywords: "kelly criterion position sizing bet sizing amex geico concentration portfolio",
        action: () => {
          setWorkshopTool("kelly");
          setActiveSection("workshop");
        }
      },
      {
        id: "cmd-v23-scuttlebutt",
        scope: "case",
        badge: "WORKSHOP",
        title: "CEO Letter Lie-Detector & Fisher 15-Point Scuttlebutt Kit",
        subtitle: "10-point management integrity & capital allocation audit + qualitative interview guide",
        keywords: "scuttlebutt fisher ceo letter proxy lie detector management integrity qualitative",
        action: () => {
          setWorkshopTool("scuttlebutt");
          setActiveSection("workshop");
        }
      },
      {
        id: "cmd-v23-oppcost",
        scope: "case",
        badge: "DOJO",
        title: "Opportunity-Cost Hurdle Comparator",
        subtitle: "Pit a candidate against your #1 Punch Card holding, Treasuries & S&P 500",
        keywords: "opportunity cost hurdle comparator treasury sp500 punch card yardstick",
        action: () => {
          state.pcMode = "oppcost";
          state.dojoSubTab = "punchcard";
          setActiveSection("study");
        }
      },
      {
        id: "cmd-v23-stress",
        scope: "case",
        badge: "DOJO",
        title: "Mr. Market -50% Drawdown Behavioral Stress-Test",
        subtitle: "Survive 1974, 1987, 1999 & 2008 panic headlines without capitulating",
        keywords: "mr market drawdown stress test 1974 1987 1999 2008 crash panic temperament",
        action: () => {
          state.pcMode = "stress";
          state.dojoSubTab = "punchcard";
          setActiveSection("study");
        }
      },
      {
        id: "cmd-v23-exam",
        scope: "case",
        badge: "DOJO",
        title: "Timed 30-Minute Omaha Qualification Exam",
        subtitle: "14-question graded assessment across 10-Ks, Forensics, Crises, Models, Statements & Sector KPIs",
        keywords: "timed exam qualification test certificate assessment omaha cfa financial literacy sector kpi",
        action: () => {
          state.srsMode = "exam";
          state.dojoSubTab = "reviews";
          setActiveSection("study");
        }
      },
      {
        id: "cmd-v23-rlog",
        scope: "case",
        badge: "DOJO",
        title: "500-Pages-a-Day 10-K Reading Log & Commonplace Book",
        subtitle: "Log real annual reports read by sector & capture timeless investing excerpts",
        keywords: "reading log 10-k commonplace book 500 pages annual report proof circle",
        action: () => {
          state.circleSubTab = "reading-log";
          state.dojoSubTab = "scorecard";
          setActiveSection("study");
        }
      }
    ].forEach((entry) => idx.push(entry));

    // v24 Power-User Action Verbs (Idea G)
    const agmVaultData = getAgmVaultData();
    const playAgmYearAction = (yr) => {
      const row = agmVaultData.rows.find((r) => r.year === yr);
      if (row && row.sessions[0]) {
        playSpecificVideoOnTv(row.sessions[0].video);
      } else {
        state.tvSubTab = "agm";
        state.agmSelectedYear = yr;
        setActiveSection("buffett-tv");
      }
    };

    [
      {
        id: "act:sector-matrix",
        scope: "action",
        badge: "ACTION",
        title: "Open Sector Economics Comparison Matrix",
        subtitle: "Compare 18 industries side-by-side by Operating Margin, CapEx Intensity, ROIC & Omaha Verdict",
        keywords: "sector economics matrix compare roic capex operating margin inflation multiple verdict primers",
        featured: true,
        action: () => {
          setActiveSection("primers-matrix");
        }
      },
      {
        id: "act:today-dojo",
        scope: "action",
        badge: "ACTION",
        title: "Open Today in Omaha — Daily 3 Reps & 365-Day Heatmap",
        subtitle: "Jump directly to your personalized retention, weakest-pillar & reading reps",
        keywords: "today in omaha daily reps streak heatmap practice dojo action start",
        featured: true,
        action: () => {
          state.dojoSubTab = "scorecard";
          setActiveSection("study");
        }
      },
      {
        id: "act:quiz-models",
        scope: "action",
        badge: "ACTION",
        title: "Quiz me on Mental Models (Active Recall)",
        subtitle: "Launch Workshop active-recall quiz focused on Charlie Munger's 60 Mental Models",
        keywords: "quiz me mental models inversion moats kelly flashcards practice test action",
        featured: true,
        action: () => {
          state.fcDeck = "model";
          state.fcMode = "quiz";
          if (els.fcDeckPills) {
            els.fcDeckPills.querySelectorAll("[data-fc-deck]").forEach((b) => b.classList.toggle("active", b.dataset.fcDeck === "model"));
          }
          if (els.fcModeToggle) {
            els.fcModeToggle.querySelectorAll("[data-fc-mode]").forEach((b) => b.classList.toggle("active", b.dataset.fcMode === "quiz"));
          }
          rebuildFlashcardOrder(true);
          renderFlashcards();
          setWorkshopTool("flashcards");
          setActiveSection("workshop");
        }
      },
      {
        id: "act:play-2008-agm",
        scope: "action",
        badge: "ACTION",
        title: "Play 2008 Berkshire Annual Meeting (Financial Crisis)",
        subtitle: "Start streaming the 2008 Omaha meeting directly in Buffett TV Live Studio",
        keywords: "play 2008 agm watch crisis annual meeting buffett tv video action",
        featured: true,
        action: () => playAgmYearAction(2008)
      },
      {
        id: "act:play-1995-agm",
        scope: "action",
        badge: "ACTION",
        title: "Play 1995 Berkshire Annual Meeting (Widening the Moat)",
        subtitle: "Start streaming the classic 1995 Omaha meeting in Buffett TV Live Studio",
        keywords: "play 1995 agm watch classic moat annual meeting buffett tv video action",
        featured: false,
        action: () => playAgmYearAction(1995)
      },
      {
        id: "act:open-boxsets",
        scope: "action",
        badge: "ACTION",
        title: "Browse 9 Curated Omaha Box Sets",
        subtitle: "Open themed Buffett TV marathons: Start Here, Charlie's Best, 2008 Crisis & more",
        keywords: "box sets marathons playlists binge buffett tv action",
        featured: true,
        action: () => {
          state.tvSubTab = "boxsets";
          setActiveSection("buffett-tv");
        }
      },
      {
        id: "act:toggle-theme",
        scope: "action",
        badge: "ACTION",
        title: "Toggle Light / Evening Reading Theme",
        subtitle: "Switch between warm archival paper (Light) and calm Evening dark mode",
        keywords: "theme dark light evening mode night toggle appearance action",
        featured: false,
        action: () => {
          const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
          applyTheme(cur === "dark" ? "light" : "dark");
        }
      },
      {
        id: "act:export-backup",
        scope: "action",
        badge: "ACTION",
        title: "Export Full Local JSON Backup (v9)",
        subtitle: "Download all Dojo progress, 365-day heatmap, memos, punch card & bookmarks",
        keywords: "export download backup json save local data action",
        featured: false,
        action: () => exportJsonBackup()
      },
      {
        id: "act:lit-simulator",
        scope: "action",
        badge: "FINANCIAL LITERACY",
        title: "Open Financial Literacy 101: 3-Statement Live Simulator",
        subtitle: "Watch Omaha Coffee & Candy Co. update Income, Balance Sheet & Cash Flow live",
        keywords: "financial literacy accounting 101 three statements simulator coffee candy learn action",
        featured: true,
        action: () => {
          state.literacySubTab = "simulator";
          setActiveSection("literacy");
        }
      },
      {
        id: "act:lit-income",
        scope: "action",
        badge: "FINANCIAL LITERACY",
        title: "Decode the Income Statement (P&L Waterfall)",
        subtitle: "Revenue, COGS, Gross Margin, EBIT, Depreciation, Net Income & EPS in plain English",
        keywords: "income statement p&l revenue cogs gross margin ebit net income eps accounting action",
        featured: false,
        action: () => {
          state.literacySubTab = "income";
          setActiveSection("literacy");
        }
      },
      {
        id: "act:lit-balance",
        scope: "action",
        badge: "FINANCIAL LITERACY",
        title: "Decode the Balance Sheet (Assets = Liabilities + Equity)",
        subtitle: "Cash, Receivables, Inventory, PP&E, Goodwill, Deferred Revenue Float, Debt & Retained Earnings",
        keywords: "balance sheet assets liabilities equity goodwill debt retained earnings float accounting action",
        featured: false,
        action: () => {
          state.literacySubTab = "balance";
          setActiveSection("literacy");
        }
      },
      {
        id: "act:lit-cashflow",
        scope: "action",
        badge: "FINANCIAL LITERACY",
        title: "Decode the Cash Flow Statement & Buffett Owner Earnings",
        subtitle: "Operating, Investing, Financing Cash Flow, Stock-Based Comp, CapEx & Free Cash Flow",
        keywords: "cash flow statement operating investing financing free cash flow capex owner earnings sbc accounting action",
        featured: false,
        action: () => {
          state.literacySubTab = "cashflow";
          setActiveSection("literacy");
        }
      },
      {
        id: "act:lit-mastery",
        scope: "action",
        badge: "FINANCIAL LITERACY",
        title: "3-Statement Connections, 8 Buffett Ratios, Red Flags & Quiz",
        subtitle: "See how all 3 statements wire together, spot accounting tricks & take the 6-question check",
        keywords: "ratios roic roe red flags ebitda accounting tricks quiz financial literacy connections action",
        featured: false,
        action: () => {
          state.literacySubTab = "mastery";
          setActiveSection("literacy");
        }
      },
      {
        id: "act:sector-primers",
        scope: "action",
        badge: "SECTOR PRIMERS",
        title: "Open Sector Primer Encyclopedia (18 Sectors · 78 Open-Access Primers)",
        subtitle: "Canonical published industry primers (Porter, Damodaran, Stanford, MIT, Swiss Re, Fed, Nareit, Bessemer & Buffett)",
        keywords: "sector primers encyclopedia industry primer guide pdf open access kpi moat action",
        featured: true,
        action: () => {
          setActiveSection("primers");
        }
      }
    ].forEach((entry) => idx.push(entry));

    // Index all 6 Master Cross-Sector Primers & 18 Sector Primers
    MASTER_PRIMERS.forEach((mp) => {
      idx.push({
        id: `primer:master:${mp.id}`,
        scope: "primer",
        badge: `UNIVERSAL PRIMER · ${mp.format}`,
        title: mp.title,
        subtitle: `${mp.author} · ${mp.tag}`,
        keywords: `master universal primer cross-sector ${mp.title} ${mp.author} ${mp.tag} ${mp.takeaway}`,
        featured: false,
        action: () => {
          state.masterPrimersOpen = true;
          renderMasterPrimers();
          setActiveSection("primers");
        }
      });
    });

    PRIMER_SECTORS.forEach((sec) => {
      const kpiText = (sec.keyMetrics || []).map((k) => k.name).join(" ");
      const primerText = (sec.primers || []).map((p) => `${p.title} ${p.author}`).join(" ");
      const comps = (sec.representativeCompanies || []).join(" · ");
      idx.push({
        id: `primer:${sec.id}`,
        scope: "primer",
        badge: `${sec.code} · ${sec.categoryLabel.toUpperCase()}`,
        title: sec.name,
        subtitle: `${sec.archetype} · ${comps} · ${(sec.primers || []).length} Published Primers`,
        keywords: `sector primer industry ${sec.name} ${sec.categoryLabel} ${sec.archetype} ${sec.gics} ${comps} ${sec.oneLiner} ${kpiText} ${primerText}`,
        featured: sec.id === "pc-insurance" || sec.id === "enterprise-saas",
        action: () => {
          setActiveSection("primers");
          openPrimerDossier(sec.id);
        }
      });
    });

    // One-click 10-K Preset actions
    SCRATCHPAD_PRESETS.forEach((p) => {
      idx.push({
        id: `act:preset-${p.id}`,
        scope: "action",
        badge: `10-K PRESET · ${p.ticker}`,
        title: `Load ${p.company} (${p.ticker}) 10-Year 10-K Preset`,
        subtitle: `${p.periodLabel} · ${p.moatTag}`,
        keywords: `load 10-k preset ${p.company} ${p.ticker} ${p.moatTag} scratchpad financials owner earnings action`,
        featured: p.id === "costco",
        action: () => {
          loadScratchpadPreset(p.id);
          state.tdMode = "scratchpad";
          state.dojoSubTab = "teardowns";
          setActiveSection("study");
          renderTeardownLab();
        }
      });
    });

    UNIVERSAL_INDEX = idx;
  }

  function scoreCommandEntry(entry, q, tokens) {
    const titleLow = entry.title.toLowerCase();
    const subLow = entry.subtitle.toLowerCase();
    const keyLow = entry.keywords.toLowerCase();
    const full = `${titleLow} ${subLow} ${keyLow}`;

    for (let i = 0; i < tokens.length; i++) {
      if (!full.includes(tokens[i])) return -1;
    }

    let score = 10;
    if (titleLow === q) score += 150;
    else if (titleLow.startsWith(q)) score += 95;
    else if (titleLow.includes(q)) score += 60;

    if (entry.year && String(entry.year) === q) score += 85;
    if (subLow.includes(q)) score += 25;
    tokens.forEach((tok) => {
      if (titleLow.includes(tok)) score += 20;
    });
    if (entry.scope === "action") score += 12;
    if (entry.featured) score += 5;
    return score;
  }

  const CMD_GROUP_META = [
    { key: "recent", label: "Recent Jumps" },
    { key: "action", label: "Quick Actions" },
    { key: "wisdom", label: "Mental Models & Wisdom" },
    { key: "case", label: "Cases & Apprentice's Dojo" },
    { key: "catalog", label: "AGMs, Box Sets & Archive" },
    { key: "bias", label: "25 Misjudgments" },
    { key: "disciple", label: "Disciples & Mentors" },
    { key: "subsidiary", label: "Berkshire Subsidiaries" },
    { key: "year", label: "Timeline Years" }
  ];

  function renderCommandPaletteResults() {
    if (!els.cmdResults || !els.cmdCount) return;

    const scoped =
      state.cmdScope === "all"
        ? UNIVERSAL_INDEX
        : UNIVERSAL_INDEX.filter((e) => e.scope === state.cmdScope);

    const q = state.cmdQuery.trim().toLowerCase();
    const groups = [];

    if (!q) {
      if (state.cmdScope === "all" && (state.cmdRecentIds || []).length > 0) {
        const recentEntries = state.cmdRecentIds
          .map((id) => UNIVERSAL_INDEX.find((e) => e.id === id))
          .filter(Boolean);
        if (recentEntries.length > 0) {
          groups.push({ key: "recent", label: "Recent Jumps", items: recentEntries });
        }
      }
      const recentSet = new Set((groups[0]?.items || []).map((e) => e.id));
      const featured = scoped.filter((e) => e.featured && !recentSet.has(e.id));
      const rest = scoped.filter((e) => !e.featured && !recentSet.has(e.id));
      const pool = [...featured, ...rest].slice(0, 26);

      if (state.cmdScope === "all") {
        CMD_GROUP_META.filter((g) => g.key !== "recent").forEach((g) => {
          const items = pool.filter((e) => e.scope === g.key);
          if (items.length > 0) groups.push({ key: g.key, label: g.label, items });
        });
      } else if (pool.length > 0) {
        const meta = CMD_GROUP_META.find((g) => g.key === state.cmdScope) || { key: state.cmdScope, label: "Results" };
        groups.push({ key: meta.key, label: meta.label, items: pool });
      }
    } else {
      const tokens = q.split(/\s+/).filter(Boolean);
      const ranked = scoped
        .map((entry) => ({ entry, score: scoreCommandEntry(entry, q, tokens) }))
        .filter((x) => x.score >= 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 36)
        .map((x) => x.entry);

      if (state.cmdScope === "all") {
        CMD_GROUP_META.filter((g) => g.key !== "recent").forEach((g) => {
          const items = ranked.filter((e) => e.scope === g.key);
          if (items.length > 0) groups.push({ key: g.key, label: g.label, items });
        });
      } else if (ranked.length > 0) {
        const meta = CMD_GROUP_META.find((g) => g.key === state.cmdScope) || { key: state.cmdScope, label: "Results" };
        groups.push({ key: meta.key, label: meta.label, items: ranked });
      }
    }

    const flatMatches = [];
    groups.forEach((g) => g.items.forEach((item) => flatMatches.push(item)));

    state.cmdMatches = flatMatches;
    if (state.cmdActiveIdx >= flatMatches.length) state.cmdActiveIdx = 0;

    els.cmdCount.textContent = q
      ? `${flatMatches.length} ${flatMatches.length === 1 ? "match" : "matches"} across ${UNIVERSAL_INDEX.length.toLocaleString()} indexed records`
      : `Quick jump · ${UNIVERSAL_INDEX.length.toLocaleString()} total indexed records across all collections`;

    if (flatMatches.length === 0) {
      els.cmdResults.innerHTML = `
        <div class="cmd-empty">
          No records match <strong>&ldquo;${escapeHtml(state.cmdQuery)}&rdquo;</strong>. Try another keyword or switch scope to <strong>All</strong>.
        </div>
      `;
      return;
    }

    let runningIdx = 0;
    els.cmdResults.innerHTML = groups
      .map((grp) => {
        const rowsHtml = grp.items
          .map((item) => {
            const idx = runningIdx++;
            const isActive = idx === state.cmdActiveIdx;
            const badgeCls =
              grp.key === "recent" ? "is-recent" : item.scope === "action" ? "is-action" : "";
            return `
              <button
                type="button"
                class="cmd-item ${isActive ? "active" : ""}"
                role="option"
                aria-selected="${isActive}"
                data-cmd-idx="${idx}"
              >
                <div class="cmd-item-main">
                  <span class="cmd-item-badge ${badgeCls}">${escapeHtml(item.badge)}</span>
                  <span class="cmd-item-title">${escapeHtml(item.title)}</span>
                  <span class="cmd-item-sub">${escapeHtml(item.subtitle)}</span>
                </div>
                <span class="cmd-item-enter" aria-hidden="true">&#8629;</span>
              </button>
            `;
          })
          .join("");
        return `<div class="cmd-group-heading" role="presentation">${escapeHtml(grp.label)}</div>${rowsHtml}`;
      })
      .join("");

    els.cmdResults.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
      btn.addEventListener("mouseenter", () => {
        const nextIdx = Number(btn.dataset.cmdIdx);
        if (nextIdx !== state.cmdActiveIdx) {
          state.cmdActiveIdx = nextIdx;
          updateCommandActiveRow();
        }
      });
      btn.addEventListener("click", () => {
        executeCommandPaletteItem(Number(btn.dataset.cmdIdx));
      });
    });
  }

  function updateCommandActiveRow() {
    if (!els.cmdResults) return;
    els.cmdResults.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
      const active = Number(btn.dataset.cmdIdx) === state.cmdActiveIdx;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
      if (active) btn.scrollIntoView({ block: "nearest" });
    });
  }

  function executeCommandPaletteItem(idx) {
    const item = state.cmdMatches[idx];
    if (!item) return;
    recordCmdRecent(item.id);
    closeCommandPalette();
    if (typeof item.action === "function") {
      item.action();
    }
  }

  function openCommandPalette() {
    if (!els.cmdModal || !els.cmdBackdrop) return;
    closeDrawer();
    state.cmdOpen = true;
    state.cmdActiveIdx = 0;
    els.cmdBackdrop.hidden = false;
    els.cmdModal.hidden = false;
    renderCommandPaletteResults();
    if (els.cmdInput) {
      els.cmdInput.focus();
      els.cmdInput.select();
    }
  }

  function closeCommandPalette() {
    if (!els.cmdModal || !els.cmdBackdrop) return;
    state.cmdOpen = false;
    els.cmdBackdrop.hidden = true;
    els.cmdModal.hidden = true;
  }

  function toggleCommandPalette() {
    if (state.cmdOpen) closeCommandPalette();
    else openCommandPalette();
  }

  /* ========================================================================
     Verified Wisdom Concordance & Berkshire Glossary
     ======================================================================== */
  function jumpToYearFromCard(yr) {
    setSelectedYear(yr);
    if (els.yearBanner && !els.yearBanner.hidden) {
      els.yearBanner.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function renderAlmanacSpotlight() {
    if (!els.almanacSpotlight || MAXIMS.length === 0) return;
    const item = MAXIMS[state.spotlightMaximIdx % MAXIMS.length];
    els.almanacSpotlight.innerHTML = `
      <div class="almanac-body">
        <span class="almanac-kicker">ALMANAC SPOTLIGHT &middot; ${escapeHtml(item.theme)} &middot; ${item.year}</span>
        <blockquote class="almanac-quote">&ldquo;${escapeHtml(item.quote)}&rdquo;</blockquote>
        <p class="almanac-attribution">
          <strong>&mdash; ${escapeHtml(item.author)}</strong> &middot; ${escapeHtml(item.context)}
        </p>
      </div>
      <div class="almanac-actions">
        <button type="button" class="btn-outline btn-sm" id="shuffle-maxim-btn">Draw Another Maxim &#8635;</button>
        <a href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="card-action">
          ${escapeHtml(item.sourceName)} &#8599;
        </a>
      </div>
    `;
    const btn = document.getElementById("shuffle-maxim-btn");
    if (btn) {
      btn.addEventListener("click", () => {
        let next = state.spotlightMaximIdx;
        while (next === state.spotlightMaximIdx && MAXIMS.length > 1) {
          next = Math.floor(Math.random() * MAXIMS.length);
        }
        state.spotlightMaximIdx = next;
        renderAlmanacSpotlight();
      });
    }
  }

  function renderMaxims() {
    if (!els.maximsGrid || MAXIMS.length === 0) return;
    const q = state.maximSearchQuery.trim().toLowerCase();
    const filtered = MAXIMS.filter((m) => {
      if (state.maximAuthorFilter !== "all" && m.author !== state.maximAuthorFilter) return false;
      if (q) {
        const hay = `${m.quote} ${m.author} ${m.theme} ${m.context} ${m.year}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      els.maximsGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>No maxims match "${escapeHtml(state.maximSearchQuery)}"</h3>
          <p>Try broadening your keyword or switching to Both speakers.</p>
        </div>
      `;
      if (els.maximsMoreWrap) els.maximsMoreWrap.hidden = true;
      return;
    }

    const shouldCap = !state.maximsShowAll && !q && state.maximAuthorFilter === "all" && state.selectedYear === null && filtered.length > 15;
    const shown = shouldCap ? filtered.slice(0, 15) : filtered;

    els.maximsGrid.innerHTML = shown
      .map((m) => {
        const isYearMatch = state.selectedYear !== null && m.year === state.selectedYear;
        return `
          <article class="maxim-card ${isYearMatch ? "year-match" : ""}">
            <div>
              <div class="case-top">
                <button type="button" class="case-year-btn" data-jump-year="${m.year}" title="Jump Right-Side Year Scroller to ${m.year}">
                  ${m.year} &middot; Jump Rail &#8599;
                </button>
                <span class="case-archetype-tag">${escapeHtml(m.theme)}</span>
              </div>
              <blockquote class="maxim-quote">&ldquo;${escapeHtml(m.quote)}&rdquo;</blockquote>
              <p class="maxim-context"><strong>${escapeHtml(m.author)}:</strong> ${escapeHtml(m.context)}</p>
            </div>
            <div class="card-footer">
              <span class="card-source">Verified Citation</span>
              <a href="${escapeHtml(m.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="card-action">
                ${escapeHtml(m.sourceName)} &#8599;
              </a>
            </div>
          </article>
        `;
      })
      .join("");

    els.maximsGrid.querySelectorAll("[data-jump-year]").forEach((btn) => {
      btn.addEventListener("click", () => jumpToYearFromCard(Number(btn.dataset.jumpYear)));
    });

    if (els.maximsMoreWrap) {
      if (shouldCap) {
        els.maximsMoreWrap.hidden = false;
        els.maximsMoreWrap.innerHTML = `<button type="button" class="section-more-btn" id="maxims-show-all-btn">Show all ${filtered.length} maxims (${filtered.length - shown.length} more) &darr;</button>`;
        const btn = els.maximsMoreWrap.querySelector("#maxims-show-all-btn");
        if (btn) btn.addEventListener("click", () => { state.maximsShowAll = true; renderMaxims(); });
      } else if (state.maximsShowAll && !q && state.maximAuthorFilter === "all" && state.selectedYear === null && filtered.length > 15) {
        els.maximsMoreWrap.hidden = false;
        els.maximsMoreWrap.innerHTML = `<button type="button" class="section-more-btn" id="maxims-collapse-btn">Show compact 15 maxims &uarr;</button>`;
        const btn = els.maximsMoreWrap.querySelector("#maxims-collapse-btn");
        if (btn) btn.addEventListener("click", () => { state.maximsShowAll = false; renderMaxims(); });
      } else {
        els.maximsMoreWrap.hidden = true;
      }
    }
  }

  function renderGlossary() {
    if (!els.glossaryGrid || GLOSSARY.length === 0) return;
    const q = state.glossarySearchQuery.trim().toLowerCase();
    const filtered = GLOSSARY.filter((g) => {
      if (state.glossaryCatFilter !== "all" && g.category !== state.glossaryCatFilter) return false;
      if (q) {
        const hay = `${g.term} ${g.coinedBy} ${g.category} ${g.definition} ${g.example} ${g.year}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => a.term.localeCompare(b.term));

    if (filtered.length === 0) {
      els.glossaryGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>No glossary terms match "${escapeHtml(state.glossarySearchQuery)}"</h3>
          <p>Try another keyword or reset to All ${GLOSSARY.length} terms.</p>
        </div>
      `;
      if (els.glossaryMoreWrap) els.glossaryMoreWrap.hidden = true;
      return;
    }

    const shouldCap = !state.glossaryShowAll && !q && state.glossaryCatFilter === "all" && state.selectedYear === null && filtered.length > 16;
    const shown = shouldCap ? filtered.slice(0, 16) : filtered;

    els.glossaryGrid.innerHTML = shown
      .map((g) => {
        const isYearMatch = state.selectedYear !== null && g.year === state.selectedYear;
        return `
          <article class="glossary-card ${isYearMatch ? "year-match" : ""}">
            <div>
              <div class="case-top">
                <button type="button" class="case-year-btn" data-jump-year="${g.year}" title="Jump Right-Side Year Scroller to ${g.year}">
                  ${g.year} &middot; Jump Rail &#8599;
                </button>
                <span class="case-archetype-tag">${escapeHtml(g.category)}</span>
              </div>
              <h3 class="glossary-term">${escapeHtml(g.term)}</h3>
              <p class="glossary-coined">${escapeHtml(g.coinedBy)}</p>
              <p class="glossary-def">${escapeHtml(g.definition)}</p>
              <p class="glossary-example"><strong>In Practice:</strong> ${escapeHtml(g.example)}</p>
            </div>
            <div class="card-footer">
              <span class="card-source">Primary Reference</span>
              <a href="${escapeHtml(g.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="card-action">
                ${escapeHtml(g.sourceLabel)} &#8599;
              </a>
            </div>
          </article>
        `;
      })
      .join("");

    els.glossaryGrid.querySelectorAll("[data-jump-year]").forEach((btn) => {
      btn.addEventListener("click", () => jumpToYearFromCard(Number(btn.dataset.jumpYear)));
    });

    if (els.glossaryMoreWrap) {
      if (shouldCap) {
        els.glossaryMoreWrap.hidden = false;
        els.glossaryMoreWrap.innerHTML = `<button type="button" class="section-more-btn" id="glossary-show-all-btn">Show all ${filtered.length} glossary terms (${filtered.length - shown.length} more) &darr;</button>`;
        const btn = els.glossaryMoreWrap.querySelector("#glossary-show-all-btn");
        if (btn) btn.addEventListener("click", () => { state.glossaryShowAll = true; renderGlossary(); });
      } else if (state.glossaryShowAll && !q && state.glossaryCatFilter === "all" && state.selectedYear === null && filtered.length > 16) {
        els.glossaryMoreWrap.hidden = false;
        els.glossaryMoreWrap.innerHTML = `<button type="button" class="section-more-btn" id="glossary-collapse-btn">Show compact 16 terms &uarr;</button>`;
        const btn = els.glossaryMoreWrap.querySelector("#glossary-collapse-btn");
        if (btn) btn.addEventListener("click", () => { state.glossaryShowAll = false; renderGlossary(); });
      } else {
        els.glossaryMoreWrap.hidden = true;
      }
    }
  }

  /* ========================================================================
     Wisdom Mode D: Interactive "Latticework of Mental Models" Visual Explorer
     ======================================================================== */
  const LATTICE_PILLARS = [
    {
      id: "pillar:allocation",
      key: "allocation",
      label: "Capital Allocation",
      shortLabel: "Capital Allocation",
      summary: "Directing retained earnings, share repurchases, and acquisitions strictly toward the highest risk-adjusted return on incremental capital.",
      biasNums: [1, 5, 16, 24],
      caseIds: ["case-sees-candies", "case-dexter", "case-bnsf", "case-apple"],
      dossierIds: ["dossier-buybacks", "dossier-accounting"],
      topics: ["Capital Allocation", "Valuation", "Accounting"]
    },
    {
      id: "pillar:moats",
      key: "moats",
      label: "Economic Moats",
      shortLabel: "Economic Moats",
      summary: "Durable structural castles—pricing power, brand trust, low-cost scale, and customer lock-in—that defend high returns on tangible capital for decades.",
      biasNums: [10, 16, 24, 25],
      caseIds: ["case-coca-cola", "case-sees-candies", "case-amex", "case-apple"],
      dossierIds: ["dossier-moats", "dossier-inflation"],
      topics: ["Moats", "Business Quality"]
    },
    {
      id: "pillar:psychology",
      key: "psychology",
      label: "Market Psychology",
      shortLabel: "Market Psychology",
      summary: "Treating Mr. Market as a manic-depressive servant rather than a teacher—buying fear with dry powder when crowds extrapolate panic.",
      biasNums: [14, 15, 18, 25],
      caseIds: ["case-wapo", "case-geico", "case-goldman-gfc", "case-bofa"],
      dossierIds: ["dossier-crises", "dossier-psychology"],
      topics: ["Mr. Market", "Panics", "Psychology"]
    },
    {
      id: "pillar:misjudgment",
      key: "misjudgment",
      label: "Misjudgment & Inversion",
      shortLabel: "Inversion & Biases",
      summary: "Charlie Munger's Talk Eleven discipline: invert every thesis, spot Lollapalooza bias collisions early, and eliminate foolish mistakes before chasing brilliance.",
      biasNums: [1, 4, 8, 12, 25],
      caseIds: ["case-dexter", "case-textiles", "case-salomon", "case-genre"],
      dossierIds: ["dossier-psychology", "dossier-mistakes"],
      topics: ["Psychology", "Mistakes", "Mental Models"]
    },
    {
      id: "pillar:circle",
      key: "circle",
      label: "Circle of Competence",
      shortLabel: "Circle of Competence",
      summary: "Knowing the exact perimeter of what you truly understand—and cheerfully throwing everything else into the 'Too Hard' pile.",
      biasNums: [6, 11, 12, 13],
      caseIds: ["case-apple", "case-byd", "case-japan-five", "case-wells-fargo"],
      dossierIds: ["dossier-mistakes", "dossier-accounting"],
      topics: ["Circle of Competence", "Value Investing"]
    },
    {
      id: "pillar:float",
      key: "float",
      label: "Compounding & Float",
      shortLabel: "Compounding & Float",
      summary: "Long-duration, low-cost (or negative-cost) insurance float paired with patient tax-deferred compounding inside a fortress balance sheet.",
      biasNums: [1, 19, 24, 25],
      caseIds: ["case-national-indemnity", "case-geico", "case-alleghany-oxy", "case-coca-cola"],
      dossierIds: ["dossier-float", "dossier-legacy"],
      topics: ["Insurance", "Float", "Compounding"]
    },
    {
      id: "pillar:ethics",
      key: "ethics",
      label: "Ethics & Temperament",
      shortLabel: "Ethics & Trust",
      summary: "Reputation takes 20 years to build and 5 minutes to ruin—partnering exclusively with candid, high-integrity, owner-oriented managers.",
      biasNums: [7, 9, 22, 23],
      caseIds: ["case-salomon", "case-nfm", "case-capcities", "case-bhe"],
      dossierIds: ["dossier-governance", "dossier-legacy"],
      topics: ["Ethics", "Governance", "Life Wisdom"]
    }
  ];

  function buildLatticeGraph(themeKey) {
    const activePillars =
      themeKey === "all" ? LATTICE_PILLARS : LATTICE_PILLARS.filter((p) => p.key === themeKey);

    // Collect connected Munger biases & Landmark Case Studies
    const biasFreq = new Map();
    const caseFreq = new Map();
    const edges = [];

    activePillars.forEach((p) => {
      p.biasNums.forEach((num) => {
        biasFreq.set(num, (biasFreq.get(num) || 0) + 1);
      });
      p.caseIds.forEach((cid) => {
        caseFreq.set(cid, (caseFreq.get(cid) || 0) + 1);
      });
    });

    const maxBiases = themeKey === "all" ? 8 : 6;
    const maxCases = themeKey === "all" ? 8 : 6;

    const selectedBiasNums = Array.from(biasFreq.entries())
      .sort((a, b) => b[1] - a[1] || a[0] - b[0])
      .slice(0, maxBiases)
      .map(([num]) => num);
    const biasSet = new Set(selectedBiasNums);

    const selectedCaseIds = Array.from(caseFreq.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, maxCases)
      .map(([cid]) => cid)
      .filter((cid) => CASE_STUDIES.some((c) => c.id === cid));
    const caseSet = new Set(selectedCaseIds);

    const nodes = [];
    const colY = (idx, count, top = 46, bottom = 404) =>
      count <= 1 ? (top + bottom) / 2 : top + (idx / (count - 1)) * (bottom - top);

    activePillars.forEach((p, idx) => {
      nodes.push({
        id: p.id,
        kind: "pillar",
        label: p.shortLabel,
        fullLabel: p.label,
        x: 112,
        y: colY(idx, activePillars.length, 52, 396),
        data: p
      });
    });

    selectedBiasNums.forEach((num, idx) => {
      const b = MISJUDGMENT_25.find((x) => x.num === num);
      if (!b) return;
      const cleanName = b.name.replace(/ Tendency$/i, "");
      const short = cleanName.length > 22 ? `${cleanName.slice(0, 20)}…` : cleanName;
      nodes.push({
        id: `bias:${b.num}`,
        kind: "bias",
        label: `#${String(b.num).padStart(2, "0")} ${short}`,
        fullLabel: `#${String(b.num).padStart(2, "0")} ${b.name}`,
        x: 380,
        y: colY(idx, selectedBiasNums.length, 44, 404),
        data: b
      });
    });

    selectedCaseIds.forEach((cid, idx) => {
      const cs = CASE_STUDIES.find((c) => c.id === cid);
      if (!cs) return;
      const short = cs.company.length > 22 ? `${cs.company.slice(0, 20)}…` : cs.company;
      nodes.push({
        id: `case:${cs.id}`,
        kind: "case",
        label: `${cs.year} · ${short}`,
        fullLabel: `${cs.company} (${cs.year})`,
        x: 648,
        y: colY(idx, selectedCaseIds.length, 44, 404),
        data: cs
      });
    });

    const edgeKeys = new Set();
    const pushEdge = (from, to, kind) => {
      const ek = `${from}__${to}`;
      if (edgeKeys.has(ek)) return;
      edgeKeys.add(ek);
      edges.push({ from, to, kind });
    };

    activePillars.forEach((p) => {
      p.biasNums.forEach((num) => {
        if (biasSet.has(num)) {
          pushEdge(p.id, `bias:${num}`, "pillar-bias");
        }
      });
      p.caseIds.forEach((cid) => {
        if (caseSet.has(cid)) {
          // Connect bias -> case through shared pillar so the 3 columns weave cleanly
          const linkedBiases = p.biasNums.filter((n) => biasSet.has(n));
          if (linkedBiases.length > 0) {
            linkedBiases.slice(0, 2).forEach((num) => {
              pushEdge(`bias:${num}`, `case:${cid}`, "bias-case");
            });
          } else {
            pushEdge(p.id, `case:${cid}`, "pillar-case");
          }
        }
      });
    });

    return { nodes, edges, activePillars };
  }

  function renderLatticework() {
    if (!els.latticeThemeTabs || !els.latticeSvgWrap || !els.latticeInspector) return;

    // 1. Render Theme Filter Pills
    const themeChips = [
      { key: "all", label: "Full Latticework (7 Pillars)" },
      ...LATTICE_PILLARS.map((p) => ({ key: p.key, label: p.label }))
    ];
    els.latticeThemeTabs.innerHTML = themeChips
      .map(
        (t) => `
          <button
            type="button"
            class="filter-tab ${state.latticeTheme === t.key ? "active" : ""}"
            data-lattice-theme="${escapeHtml(t.key)}"
            role="tab"
            aria-selected="${state.latticeTheme === t.key}"
          >
            ${escapeHtml(t.label)}
          </button>
        `
      )
      .join("");

    els.latticeThemeTabs.querySelectorAll("[data-lattice-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.latticeTheme = btn.dataset.latticeTheme;
        if (state.latticeTheme !== "all") {
          state.latticeSelectedId = `pillar:${state.latticeTheme}`;
        }
        renderLatticework();
      });
    });

    // 2. Build Graph & Ensure Selected Node Exists
    const graph = buildLatticeGraph(state.latticeTheme);
    const nodeMap = new Map(graph.nodes.map((n) => [n.id, n]));
    if (!nodeMap.has(state.latticeSelectedId)) {
      state.latticeSelectedId = graph.nodes[0]?.id || "pillar:moats";
    }
    const selectedNode = nodeMap.get(state.latticeSelectedId);

    // Compute 1-hop & 2-hop neighborhood of selected node
    const directNeighbors = new Set([selectedNode.id]);
    graph.edges.forEach((e) => {
      if (e.from === selectedNode.id) directNeighbors.add(e.to);
      if (e.to === selectedNode.id) directNeighbors.add(e.from);
    });
    const highlightedIds = new Set(directNeighbors);
    if (selectedNode.kind === "pillar") {
      // Also illuminate case studies bridged via this pillar's biases
      const pCaseIds = new Set((selectedNode.data.caseIds || []).map((cid) => `case:${cid}`));
      graph.edges.forEach((e) => {
        if (directNeighbors.has(e.from) && pCaseIds.has(e.to)) highlightedIds.add(e.to);
      });
    } else if (selectedNode.kind === "case") {
      // Also illuminate parent pillars connected through its biases
      graph.edges.forEach((e) => {
        if (directNeighbors.has(e.to) && e.kind === "pillar-bias") {
          const pNode = nodeMap.get(e.from);
          if (pNode && (pNode.data.caseIds || []).includes(selectedNode.data.id)) {
            highlightedIds.add(e.from);
          }
        }
      });
    }

    // 3. Render Zero-Dependency Interactive Inline SVG
    const W = 760;
    const H = 446;
    const pillW = { pillar: 184, bias: 196, case: 192 };
    const pillH = 30;

    const edgesSvg = graph.edges
      .map((e) => {
        const a = nodeMap.get(e.from);
        const b = nodeMap.get(e.to);
        if (!a || !b) return "";
        const x1 = a.x + pillW[a.kind] / 2;
        const y1 = a.y;
        const x2 = b.x - pillW[b.kind] / 2;
        const y2 = b.y;
        const cx = (x1 + x2) / 2;
        const isLit =
          e.from === selectedNode.id ||
          e.to === selectedNode.id ||
          (highlightedIds.has(e.from) && highlightedIds.has(e.to));
        const isPrimary = e.from === selectedNode.id || e.to === selectedNode.id;
        return `<path d="M${x1},${y1} C${cx},${y1} ${cx},${y2} ${x2},${y2}" class="lat-edge ${isPrimary ? "is-primary" : isLit ? "is-lit" : "is-dim"}" />`;
      })
      .join("");

    const nodesSvg = graph.nodes
      .map((n) => {
        const w = pillW[n.kind];
        const x = n.x - w / 2;
        const y = n.y - pillH / 2;
        const isSel = n.id === selectedNode.id;
        const isLit = highlightedIds.has(n.id);
        return `
          <g
            class="lat-node lat-kind-${n.kind} ${isSel ? "is-selected" : isLit ? "is-connected" : "is-dim"}"
            data-lat-node="${escapeHtml(n.id)}"
            role="button"
            tabindex="0"
            aria-label="${escapeHtml(n.fullLabel)}"
            aria-pressed="${isSel}"
          >
            <rect x="${x}" y="${y}" width="${w}" height="${pillH}" rx="15" ry="15" />
            <text x="${n.x}" y="${n.y + 4}" text-anchor="middle">${escapeHtml(n.label)}</text>
          </g>
        `;
      })
      .join("");

    els.latticeSvgWrap.innerHTML = `
      <svg class="lattice-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Interactive Latticework of Mental Models connecting core investing pillars, Munger's 25 tendencies, and Berkshire case studies">
        <text x="112" y="20" text-anchor="middle" class="lat-col-head">CORE PILLARS</text>
        <text x="380" y="20" text-anchor="middle" class="lat-col-head">MUNGER MENTAL MODELS</text>
        <text x="648" y="20" text-anchor="middle" class="lat-col-head">BERKSHIRE EVIDENCE</text>
        <g class="lat-edges-layer">${edgesSvg}</g>
        <g class="lat-nodes-layer">${nodesSvg}</g>
      </svg>
    `;

    // 4. Render Mobile Card-Graph Fallback (< 720px)
    if (els.latticeMobileNodes) {
      const renderGroup = (title, kind) => {
        const items = graph.nodes.filter((n) => n.kind === kind);
        return `
          <div class="lat-mob-group">
            <span class="mono-tag">${title}</span>
            <div class="lat-mob-chips">
              ${items
                .map(
                  (n) => `
                <button
                  type="button"
                  class="lat-mob-chip lat-kind-${n.kind} ${n.id === selectedNode.id ? "is-selected" : highlightedIds.has(n.id) ? "is-connected" : ""}"
                  data-lat-node="${escapeHtml(n.id)}"
                >
                  ${escapeHtml(n.label)}
                </button>
              `
                )
                .join("")}
            </div>
          </div>
        `;
      };
      els.latticeMobileNodes.innerHTML =
        renderGroup("CORE PILLARS", "pillar") +
        renderGroup("MUNGER MENTAL MODELS", "bias") +
        renderGroup("BERKSHIRE CASE STUDIES", "case");
    }

    // Bind click & keyboard Enter/Space on both SVG nodes and mobile chips
    const selectLatNode = (id) => {
      if (!id || id === state.latticeSelectedId) return;
      state.latticeSelectedId = id;
      renderLatticework();
    };

    els.latticeSvgWrap.querySelectorAll("[data-lat-node]").forEach((el) => {
      el.addEventListener("click", () => selectLatNode(el.dataset.latNode));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectLatNode(el.dataset.latNode);
        }
      });
    });

    if (els.latticeMobileNodes) {
      els.latticeMobileNodes.querySelectorAll("[data-lat-node]").forEach((el) => {
        el.addEventListener("click", () => selectLatNode(el.dataset.latNode));
      });
    }

    // 5. Render Connected Evidence Inspector
    renderLatticeInspector(selectedNode);
  }

  function renderLatticeInspector(node) {
    if (!els.latticeInspector || !node) return;

    let kicker = "";
    let title = node.fullLabel;
    let body = "";
    let extraNote = "";
    let linkedPillars = [];
    let linkedBiases = [];
    let linkedCases = [];
    let linkedDossiers = [];
    let topicHints = [];

    if (node.kind === "pillar") {
      const p = node.data;
      kicker = "CORE INVESTING PILLAR";
      body = p.summary;
      linkedBiases = p.biasNums.map((n) => MISJUDGMENT_25.find((b) => b.num === n)).filter(Boolean);
      linkedCases = p.caseIds.map((id) => CASE_STUDIES.find((c) => c.id === id)).filter(Boolean);
      linkedDossiers = p.dossierIds.map((id) => DOSSIERS.find((d) => d.id === id)).filter(Boolean);
      topicHints = p.topics || [];
    } else if (node.kind === "bias") {
      const b = node.data;
      kicker = `MUNGER TENDENCY #${String(b.num).padStart(2, "0")} · ${b.categoryLabel.toUpperCase()}`;
      body = b.definition;
      extraNote = `<p class="lat-insp-antidote"><strong>Omaha Antidote:</strong> ${escapeHtml(b.antidote)}</p>`;
      linkedPillars = LATTICE_PILLARS.filter((p) => p.biasNums.includes(b.num));
      const caseIds = new Set();
      const dossierIds = new Set();
      linkedPillars.forEach((p) => {
        p.caseIds.forEach((cid) => caseIds.add(cid));
        p.dossierIds.forEach((did) => dossierIds.add(did));
        (p.topics || []).forEach((t) => topicHints.push(t));
      });
      linkedCases = Array.from(caseIds)
        .map((id) => CASE_STUDIES.find((c) => c.id === id))
        .filter(Boolean)
        .slice(0, 4);
      linkedDossiers = Array.from(dossierIds)
        .map((id) => DOSSIERS.find((d) => d.id === id))
        .filter(Boolean)
        .slice(0, 2);
    } else if (node.kind === "case") {
      const cs = node.data;
      kicker = `BERKSHIRE CASE STUDY · ${cs.year} · ${(cs.archetypeLabel || "LANDMARK DEAL").toUpperCase()}`;
      body = cs.economics || cs.capitalContext || "";
      extraNote = `${cs.capitalContext ? `<p class="lat-insp-antidote"><strong>Capital Context:</strong> ${escapeHtml(cs.capitalContext)}</p>` : ""}${cs.lesson ? `<p class="lat-insp-antidote"><strong>Enduring Lesson:</strong> ${escapeHtml(cs.lesson)}</p>` : ""}`;
      linkedPillars = LATTICE_PILLARS.filter((p) => p.caseIds.includes(cs.id));
      const biasNums = new Set();
      const dossierIds = new Set();
      linkedPillars.forEach((p) => {
        p.biasNums.forEach((n) => biasNums.add(n));
        p.dossierIds.forEach((did) => dossierIds.add(did));
        (p.topics || []).forEach((t) => topicHints.push(t));
      });
      linkedBiases = Array.from(biasNums)
        .map((n) => MISJUDGMENT_25.find((b) => b.num === n))
        .filter(Boolean)
        .slice(0, 4);
      linkedDossiers = Array.from(dossierIds)
        .map((id) => DOSSIERS.find((d) => d.id === id))
        .filter(Boolean)
        .slice(0, 2);
    }

    // Match 2 playable Buffett TV videos dynamically by topic / keyword / year
    const videosPool = CATALOG.filter((item) => item.youtubeId);
    const topicLower = topicHints.map((t) => t.toLowerCase());
    const keywordMatch = (node.fullLabel || "").toLowerCase().split(/\s+/).filter((w) => w.length > 4);
    const matchedVideos = videosPool
      .map((v) => {
        let score = 0;
        const hay = `${v.title} ${v.summary || ""} ${(v.topics || []).join(" ")}`.toLowerCase();
        topicLower.forEach((t) => {
          if (hay.includes(t)) score += 3;
        });
        keywordMatch.forEach((w) => {
          if (hay.includes(w)) score += 2;
        });
        if (node.kind === "case" && Math.abs(v.year - node.data.year) <= 2) score += 2;
        if (node.kind === "bias" && (v.author === "Charlie Munger" || hay.includes("munger"))) score += 3;
        return { v, score };
      })
      .sort((a, b) => b.score - a.score || b.v.year - a.v.year)
      .slice(0, 2)
      .map((x) => x.v);

    els.latticeInspector.innerHTML = `
      <div class="lat-insp-head">
        <span class="mono-tag">${escapeHtml(kicker)}</span>
        <h3 class="lat-insp-title">${escapeHtml(title)}</h3>
        <p class="lat-insp-body">${escapeHtml(body)}</p>
        ${extraNote}
      </div>

      ${
        linkedBiases.length > 0
          ? `
        <div class="lat-insp-section">
          <span class="mono-tag">LINKED MUNGER TENDENCIES</span>
          <div class="lat-insp-pills">
            ${linkedBiases
              .map(
                (b) => `
              <button type="button" class="lat-insp-chip" data-lat-jump-bias="${b.num}">
                #${String(b.num).padStart(2, "0")} ${escapeHtml(b.name)} &rarr;
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `
          : ""
      }

      ${
        linkedCases.length > 0
          ? `
        <div class="lat-insp-section">
          <span class="mono-tag">LINKED BERKSHIRE CASE STUDIES</span>
          <div class="lat-insp-pills">
            ${linkedCases
              .map(
                (c) => `
              <button type="button" class="lat-insp-chip" data-lat-jump-case="${escapeHtml(c.id)}">
                ${c.year} &middot; ${escapeHtml(c.company)} &rarr;
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `
          : ""
      }

      ${
        linkedDossiers.length > 0
          ? `
        <div class="lat-insp-section">
          <span class="mono-tag">THEMATIC RESEARCH DOSSIERS</span>
          <div class="lat-insp-pills">
            ${linkedDossiers
              .map(
                (d) => `
              <button type="button" class="lat-insp-chip" data-lat-jump-dossier="${escapeHtml(d.id)}">
                ${escapeHtml(d.code)}: ${escapeHtml(d.title)} &rarr;
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `
          : ""
      }

      ${
        matchedVideos.length > 0
          ? `
        <div class="lat-insp-section">
          <span class="mono-tag">PLAYABLE BUFFETT TV EVIDENCE</span>
          <div class="lat-insp-videos">
            ${matchedVideos
              .map(
                (v) => `
              <button type="button" class="lat-insp-video-btn" data-lat-watch="${escapeHtml(v.id)}">
                <span class="lat-play-icon">&#9654;</span>
                <span class="lat-vid-text">
                  <strong>${v.year} &middot; ${escapeHtml(v.title)}</strong>
                  <span>${escapeHtml(v.author)} &middot; Watch on Buffett TV</span>
                </span>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `
          : ""
      }
    `;

    // Wire Inspector Jump Links
    els.latticeInspector.querySelectorAll("[data-lat-jump-bias]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const b = MISJUDGMENT_25.find((x) => x.num === Number(btn.dataset.latJumpBias));
        state.biasCategoryFilter = "all";
        state.biasSearchQuery = b ? b.name : "";
        if (els.biasSearch) els.biasSearch.value = state.biasSearchQuery;
        renderMisjudgmentAtlas();
        setConcordanceMode("biases");
      });
    });

    els.latticeInspector.querySelectorAll("[data-lat-jump-case]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cs = CASE_STUDIES.find((c) => c.id === btn.dataset.latJumpCase);
        if (cs) {
          state.caseArchetypeFilter = "all";
          setSelectedYear(cs.year);
          renderCaseStudies();
          setCasesSubTab("cases");
          setActiveSection("cases");
        }
      });
    });

    els.latticeInspector.querySelectorAll("[data-lat-jump-dossier]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeDossierId = btn.dataset.latJumpDossier;
        setDossiersSubTab("dossiers");
        setActiveSection("dossiers");
        renderDossiers();
      });
    });

    els.latticeInspector.querySelectorAll("[data-lat-watch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const vid = allItemsById.get(btn.dataset.latWatch);
        if (vid && vid.youtubeId) {
          selectVideoOnTv(vid, { autoPlay: true });
          setActiveSection("buffett-tv");
        }
      });
    });
  }

  /* ========================================================================
     Hero Stats & Event Wiring
     ======================================================================== */
  function renderHeroStats() {
    const letters = CATALOG.filter((i) => i.type === "letter").length;
    const videos = CATALOG.filter((i) => i.type === "video").length;
    const transcripts = CATALOG.filter((i) => i.type === "transcript").length;
    const books = CATALOG.filter((i) => i.type === "book").length;

    els.heroStats.textContent = `${CATALOG.length} Primary Entries · ${letters} Letters · ${transcripts} Transcripts · ${videos} Official Videos · ${books} Books · ${DISCIPLES.length} Lineage Investors · ${STUDY_PATHS.length} Study Tracks · ${DOSSIERS.length} Dossiers · ${REGIMES.length} Macro Regimes · 9 Workshop Tools (70-Yr Record, Memo Builder & ${FLASHCARD_BANK.length || 135} Flashcards) · ${SIMULATOR.length} Simulator Decisions · ⌘K Search`;

    if (els.tvExploreArchiveChip) {
      els.tvExploreArchiveChip.textContent = `Archive (${CATALOG.length} Works)`;
    }
  }

  /* ========================================================================
     Phase 5: "Today from Omaha" Daily Briefing & Local Mastery Streak
     ======================================================================== */
  function getDateKeyOffset(dayOffset = 0) {
    const d = new Date();
    d.setDate(d.getDate() + dayOffset);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function hashSeedString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function computeDailyStreak(daily) {
    const dates = Array.isArray(daily?.completedDates) ? daily.completedDates : [];
    const set = new Set(dates);
    const today = getDateKeyOffset(0);
    const yesterday = getDateKeyOffset(-1);
    const completedToday = set.has(today);

    let currentStreak = 0;
    let cursorOffset = completedToday ? 0 : set.has(yesterday) ? -1 : null;
    if (cursorOffset !== null) {
      while (set.has(getDateKeyOffset(cursorOffset))) {
        currentStreak += 1;
        cursorOffset -= 1;
      }
    }
    const bestStreak = Math.max(Number(daily?.bestStreak) || 0, currentStreak);
    return {
      currentStreak,
      bestStreak,
      completedToday,
      totalDays: set.size
    };
  }

  function updateDailyTriggerUi() {
    const stats = computeDailyStreak(state.dailyBriefing);
    const srsSummary = typeof getSrsSummary === "function" ? getSrsSummary() : { dueNow: 0, readyQueue: 0 };
    const scorecard = typeof computeDojoScorecard === "function" ? computeDojoScorecard() : null;

    if (els.dailyTriggerStreak) {
      if (stats.completedToday) {
        els.dailyTriggerStreak.textContent = `✓ ${stats.currentStreak}-Day Streak`;
      } else if (srsSummary.dueNow > 0) {
        els.dailyTriggerStreak.textContent = `${srsSummary.dueNow} Due · 10-Min`;
      } else if (stats.currentStreak > 0) {
        els.dailyTriggerStreak.textContent = `${stats.currentStreak}-Day Streak`;
      } else {
        els.dailyTriggerStreak.textContent = "10-Min Workout";
      }
    }
    if (els.dailyBriefingBtn) {
      els.dailyBriefingBtn.classList.toggle("is-done-today", stats.completedToday);
    }
    if (els.dailyStreakBadge) {
      els.dailyStreakBadge.textContent =
        stats.currentStreak > 0
          ? `${stats.currentStreak}-Day Streak${stats.bestStreak > stats.currentStreak ? ` · Best ${stats.bestStreak}` : ""}`
          : "Start Your Streak";
      els.dailyStreakBadge.classList.toggle("is-lit", stats.currentStreak > 0);
    }
    if (els.dojoDueBadge) {
      const dueBadgeCount = srsSummary.dueNow > 0 ? srsSummary.dueNow : srsSummary.readyQueue;
      els.dojoDueBadge.textContent = String(dueBadgeCount);
      els.dojoDueBadge.classList.toggle("is-zero", dueBadgeCount === 0);
    }
    if (els.tvDojoRankLabel && scorecard) {
      els.tvDojoRankLabel.textContent = `TIER ${scorecard.tier.level} · ${scorecard.tier.title.toUpperCase()} (${scorecard.totalScore}%)`;
    }
  }

  function openDailyBriefing() {
    if (!els.dailyModal || !els.dailyBackdrop) return;
    state.dailyOpen = true;
    state.dailyOffset = 0;
    state.dailyQuizChoice = null;
    els.dailyBackdrop.hidden = false;
    els.dailyModal.hidden = false;
    renderDailyBriefing();
    if (els.dailyCloseBtn) els.dailyCloseBtn.focus();
  }

  function closeDailyBriefing() {
    if (!els.dailyModal || !els.dailyBackdrop) return;
    state.dailyOpen = false;
    els.dailyBackdrop.hidden = true;
    els.dailyModal.hidden = true;
    if (
      (window.location.hash === "#daily" || window.location.hash === "#today") &&
      window.history &&
      typeof window.history.replaceState === "function"
    ) {
      window.history.replaceState(null, "", `#${state.activeSection || "buffett-tv"}`);
    }
  }

  function buildDailyRecallChoices(card, seed) {
    const samePool = FLASHCARD_BANK.filter((c) => c.id !== card.id && c.deck === card.deck);
    const fallbackPool = FLASHCARD_BANK.filter((c) => c.id !== card.id);
    const pool = samePool.length >= 3 ? samePool : fallbackPool;
    const distractors = [];
    const used = new Set([card.answerTitle]);
    for (let step = 0; step < pool.length && distractors.length < 3; step++) {
      const idx = (seed + step * 7 + 3) % pool.length;
      const cand = pool[idx];
      if (cand && !used.has(cand.answerTitle)) {
        used.add(cand.answerTitle);
        distractors.push(cand.answerTitle);
      }
    }
    const all = [card.answerTitle, ...distractors];
    // Deterministic permutation from seed
    for (let i = all.length - 1; i > 0; i--) {
      const j = (seed + i * 13) % (i + 1);
      [all[i], all[j]] = [all[j], all[i]];
    }
    return all;
  }

  function renderDailyBriefing() {
    if (!els.dailyBody) return;
    const isToday = state.dailyOffset === 0;
    const dateKey = getDateKeyOffset(state.dailyOffset);
    const seed = hashSeedString(`omaha-daily-${dateKey}`);
    const stats = computeDailyStreak(state.dailyBriefing);

    updateDailyTriggerUi();

    if (els.dailyDateLabel) {
      const dateObj = new Date(`${dateKey}T12:00:00`);
      const pretty = dateObj.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric"
      });
      els.dailyDateLabel.textContent = isToday
        ? `TODAY FROM OMAHA · ${pretty.toUpperCase()}`
        : `ARCHIVAL ROTATION PREVIEW · ${pretty.toUpperCase()}`;
    }

    // 1. Broadcast of the Day (from 188 YouTube videos)
    const videoPool = CATALOG.filter((item) => item.youtubeId);
    const dailyVideo = videoPool[seed % Math.max(1, videoPool.length)];

    // 2. Case Study or Letter of the Day
    const useCase = seed % 2 === 0 && CASE_STUDIES.length > 0;
    const letterPool = CATALOG.filter((item) => item.type === "letter" || item.type === "article");
    const dailyCase = useCase ? CASE_STUDIES[(seed >>> 3) % CASE_STUDIES.length] : null;
    const dailyLetter = !useCase && letterPool.length > 0 ? letterPool[(seed >>> 3) % letterPool.length] : null;

    // 3. Munger Tendency to Watch For Today
    const dailyBias = MISJUDGMENT_25.length > 0 ? MISJUDGMENT_25[(seed >>> 5) % MISJUDGMENT_25.length] : null;

    // 4. 1-Question Active-Recall Check (from 135-card FLASHCARD_BANK)
    const dailyCard = FLASHCARD_BANK.length > 0 ? FLASHCARD_BANK[(seed >>> 7) % FLASHCARD_BANK.length] : null;
    const choices = dailyCard ? buildDailyRecallChoices(dailyCard, seed) : [];
    const answered = state.dailyQuizChoice;
    const isCorrect = answered && dailyCard && answered === dailyCard.answerTitle;

    const doneBanner =
      isToday && stats.completedToday
        ? `
      <div class="daily-complete-banner">
        <strong>&#10003; Today's Omaha Briefing Completed</strong>
        <span>Streak active: ${stats.currentStreak} ${stats.currentStreak === 1 ? "day" : "days"} (${stats.totalDays} total days studied). Return tomorrow for a fresh rotation!</span>
      </div>
    `
        : "";

    els.dailyBody.innerHTML = `
      ${doneBanner}
      <div class="daily-grid">
        ${
          dailyVideo
            ? `
          <article class="daily-card">
            <span class="mono-tag">01 &middot; BROADCAST OF THE DAY &middot; ${dailyVideo.year}</span>
            <h3 class="daily-card-title">${escapeHtml(dailyVideo.title)}</h3>
            <p class="daily-card-meta">${escapeHtml(dailyVideo.author)} &middot; ${escapeHtml(dailyVideo.sourceName)}${dailyVideo.duration ? ` &middot; ${escapeHtml(dailyVideo.duration)}` : ""}</p>
            <p class="daily-card-body">${escapeHtml(dailyVideo.summary || "Official archival broadcast on Buffett TV.")}</p>
            <div class="daily-card-actions">
              <button type="button" class="btn-primary btn-sm" id="daily-watch-btn">&#9654; Tune In on Buffett TV</button>
            </div>
          </article>
        `
            : ""
        }

        ${
          dailyCase
            ? `
          <article class="daily-card">
            <span class="mono-tag">02 &middot; CASE STUDY OF THE DAY &middot; ${dailyCase.year}</span>
            <h3 class="daily-card-title">${escapeHtml(dailyCase.company)}</h3>
            <p class="daily-card-meta">${escapeHtml(dailyCase.archetypeLabel || "Landmark Deal")} &middot; ${escapeHtml(dailyCase.capitalContext || "")}</p>
            <p class="daily-card-body">${escapeHtml(dailyCase.lesson || dailyCase.economics || "")}</p>
            <div class="daily-card-actions">
              <button type="button" class="btn-outline btn-sm" id="daily-case-btn">Open Case Study &rarr;</button>
              ${
                dailyCase.sourceUrl
                  ? `<a href="${escapeHtml(dailyCase.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm">Primary Source &#8599;</a>`
                  : ""
              }
            </div>
          </article>
        `
            : dailyLetter
              ? `
          <article class="daily-card">
            <span class="mono-tag">02 &middot; PRIMARY READING OF THE DAY &middot; ${dailyLetter.year}</span>
            <h3 class="daily-card-title">${escapeHtml(dailyLetter.title)}</h3>
            <p class="daily-card-meta">${escapeHtml(dailyLetter.author)} &middot; ${escapeHtml(dailyLetter.sourceName)}</p>
            <p class="daily-card-body">${escapeHtml(dailyLetter.summary || "")}</p>
            <div class="daily-card-actions">
              <a href="${escapeHtml(dailyLetter.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-sm">Read Official Primary Source &#8599;</a>
            </div>
          </article>
        `
              : ""
        }

        ${
          dailyBias
            ? `
          <article class="daily-card">
            <span class="mono-tag">03 &middot; MUNGER TENDENCY WATCH &middot; #${String(dailyBias.num).padStart(2, "0")}</span>
            <h3 class="daily-card-title">${escapeHtml(dailyBias.name)}</h3>
            <p class="daily-card-body"><strong>Watch Out For:</strong> ${escapeHtml(dailyBias.investingTrap)}</p>
            <p class="daily-card-antidote"><strong>Today's Antidote:</strong> ${escapeHtml(dailyBias.antidote)}</p>
            <div class="daily-card-actions">
              <button type="button" class="btn-outline btn-sm" id="daily-bias-btn">Inspect in 25 Misjudgments &rarr;</button>
            </div>
          </article>
        `
            : ""
        }

        ${
          dailyCard
            ? `
          <article class="daily-card daily-quiz-card">
            <span class="mono-tag">04 &middot; 1-QUESTION ACTIVE-RECALL CHECK</span>
            <h3 class="daily-card-title">${escapeHtml(dailyCard.promptLead || "Identify the Omaha Concept")}</h3>
            <p class="daily-card-body">${escapeHtml(dailyCard.promptBody)}</p>
            <div class="daily-quiz-choices">
              ${choices
                .map((choice) => {
                  const chosen = answered === choice;
                  const right = choice === dailyCard.answerTitle;
                  const cls = answered
                    ? right
                      ? "is-correct"
                      : chosen
                        ? "is-wrong"
                        : "is-dim"
                    : "";
                  return `
                    <button
                      type="button"
                      class="daily-quiz-btn ${cls}"
                      data-daily-choice="${escapeHtml(choice)}"
                      ${answered ? "disabled" : ""}
                    >
                      ${escapeHtml(choice)}
                    </button>
                  `;
                })
                .join("")}
            </div>
            ${
              answered
                ? `
              <div class="daily-quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}">
                <strong>${isCorrect ? "✓ Sharp Omaha Recall · SM-2 Scheduled!" : `Answer: ${escapeHtml(dailyCard.answerTitle)} (Scheduled for 1-Day Review)`}</strong>
                <p>${escapeHtml(dailyCard.answerDetail ? dailyCard.answerDetail.replace(/<[^>]+>/g, " ") : "")}</p>
              </div>
            `
                : ""
            }
          </article>
        `
            : ""
        }

        ${(() => {
          const srsSum = getSrsSummary();
          const unsolvedTd = TEARDOWNS.filter((t) => !state.tdResults[t.id]);
          const tdPool = unsolvedTd.length > 0 ? unsolvedTd : TEARDOWNS;
          const dailyTd = tdPool.length > 0 ? tdPool[(seed >>> 4) % tdPool.length] : null;
          return `
          <article class="daily-card">
            <span class="mono-tag">05 &middot; DAILY DOJO REPS &middot; SM-2 &amp; BLIND 10-K</span>
            <h3 class="daily-card-title">${srsSum.dueNow > 0 ? `${srsSum.dueNow} SM-2 Cards Due Today` : `${srsSum.readyQueue} Mental Models Ready`}</h3>
            <p class="daily-card-body">
              ${dailyTd ? `<strong>Today's Blind 10-K Drill:</strong> ${escapeHtml(dailyTd.code)} — ${escapeHtml(dailyTd.alias)} (${escapeHtml(dailyTd.tierLabel)}). Value the business before peeking at the ticker or price.` : "Keep sharpening your valuation & inversion edge inside the Apprentice's Dojo."}
            </p>
            <div class="daily-card-actions">
              <button type="button" class="btn-primary btn-sm" id="daily-open-srs-btn">Open SM-2 Queue &rarr;</button>
              ${dailyTd ? `<button type="button" class="btn-outline btn-sm" id="daily-open-td-btn" data-td-id="${escapeHtml(dailyTd.id)}">Run Blind 10-K &rarr;</button>` : ""}
            </div>
          </article>
        `;
        })()}
      </div>
    `;

    const watchBtn = els.dailyBody.querySelector("#daily-watch-btn");
    if (watchBtn && dailyVideo) {
      watchBtn.addEventListener("click", () => {
        closeDailyBriefing();
        selectVideoOnTv(dailyVideo, { autoPlay: true });
        setActiveSection("buffett-tv");
      });
    }

    const caseBtn = els.dailyBody.querySelector("#daily-case-btn");
    if (caseBtn && dailyCase) {
      caseBtn.addEventListener("click", () => {
        closeDailyBriefing();
        state.caseArchetypeFilter = "all";
        setSelectedYear(dailyCase.year);
        renderCaseStudies();
        setCasesSubTab("cases");
        setActiveSection("cases");
      });
    }

    const biasBtn = els.dailyBody.querySelector("#daily-bias-btn");
    if (biasBtn && dailyBias) {
      biasBtn.addEventListener("click", () => {
        closeDailyBriefing();
        state.biasCategoryFilter = "all";
        state.biasSearchQuery = dailyBias.name;
        if (els.biasSearch) els.biasSearch.value = dailyBias.name;
        renderMisjudgmentAtlas();
        setConcordanceMode("biases");
        setActiveSection("wisdom");
      });
    }

    const openSrsBtn = els.dailyBody.querySelector("#daily-open-srs-btn");
    if (openSrsBtn) {
      openSrsBtn.addEventListener("click", () => {
        closeDailyBriefing();
        state.dojoSubTab = "reviews";
        setActiveSection("study");
      });
    }

    const openTdBtn = els.dailyBody.querySelector("#daily-open-td-btn");
    if (openTdBtn) {
      openTdBtn.addEventListener("click", () => {
        closeDailyBriefing();
        state.activeTdId = openTdBtn.dataset.tdId || TEARDOWNS[0]?.id || null;
        state.tdMode = "blind";
        state.dojoSubTab = "teardowns";
        setActiveSection("study");
      });
    }

    els.dailyBody.querySelectorAll("[data-daily-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.dailyQuizChoice) return;
        state.dailyQuizChoice = btn.dataset.dailyChoice;
        if (dailyCard) {
          gradeSrsCard(dailyCard.id, btn.dataset.dailyChoice === dailyCard.answerTitle ? 4 : 1);
        }
        // Mark today's daily workout complete and update streak when answering today's briefing
        if (isToday) {
          const todayKey = getDateKeyOffset(0);
          const dates = Array.isArray(state.dailyBriefing?.completedDates)
            ? [...state.dailyBriefing.completedDates]
            : [];
          if (!dates.includes(todayKey)) {
            dates.push(todayKey);
          }
          const tempDaily = {
            completedDates: dates,
            lastCompleted: todayKey,
            bestStreak: Number(state.dailyBriefing?.bestStreak) || 0
          };
          const newStats = computeDailyStreak(tempDaily);
          tempDaily.bestStreak = newStats.bestStreak;
          state.dailyBriefing = tempDaily;
          saveDailyBriefing();
          renderNotebookPanel();
        }
        renderDailyBriefing();
      });
    });
  }

  /* ========================================================================
     THE APPRENTICE'S DOJO (v22)
     Pillar 3: Authentic SM-2 Spaced Repetition Engine
     Pillar 4: Inner Scorecard Mastery Ladder & Circle of Competence Atlas
     Pillar 1: Blind "Company X" 10-K Teardown Lab + Real 10-K Scratchpad
     Pillar 2: 20-Slot Lifetime Punch Card, Post-Mortems & Annual Partner Letter
     ======================================================================== */
  const SRS_DAY_MS = 86400000;

  function migrateLegacyMasteryToSrs() {
    let changed = false;
    const now = Date.now();
    // 1. Seed any previously mastered cards into SM-2 (14-day retained interval)
    state.masteredCards.forEach((cardId) => {
      if (FLASHCARD_MAP.has(cardId) && !state.srsData[cardId]) {
        state.srsData[cardId] = {
          ease: 2.5,
          interval: 14,
          reps: 2,
          lapses: 0,
          due: now + 14 * SRS_DAY_MS,
          lastReviewed: now
        };
        changed = true;
      }
    });
    // 2. Keep legacy masteredCards Set in sync with retained SM-2 cards
    Object.entries(state.srsData).forEach(([cardId, rec]) => {
      if (rec && rec.reps >= 1 && rec.interval >= 3) {
        if (!state.masteredCards.has(cardId)) {
          state.masteredCards.add(cardId);
          changed = true;
        }
      }
    });
    if (changed) {
      saveSrsData();
      saveMasteryProgress();
    }
  }

  function computeSrsNextState(entry, quality) {
    const prevEase = entry ? Math.max(1.3, Number(entry.ease) || 2.5) : 2.5;
    const prevInterval = entry ? Math.max(0, Number(entry.interval) || 0) : 0;
    const prevReps = entry ? Math.max(0, Number(entry.reps) || 0) : 0;
    const prevLapses = entry ? Math.max(0, Number(entry.lapses) || 0) : 0;

    let nextEase = prevEase + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    nextEase = Math.max(1.3, Math.round(nextEase * 100) / 100);

    let nextReps = prevReps;
    let nextInterval = 1;
    let nextLapses = prevLapses;

    if (quality < 3) {
      nextReps = 0;
      nextInterval = 1;
      nextLapses = prevLapses + 1;
    } else {
      if (prevReps === 0) {
        nextInterval = quality === 5 ? 4 : quality === 4 ? 3 : 1;
      } else if (prevReps === 1) {
        nextInterval = quality === 5 ? 9 : quality === 4 ? 6 : 3;
      } else {
        const mult = quality === 3 ? 0.8 : quality === 5 ? 1.3 : 1.0;
        nextInterval = Math.max(prevInterval + 1, Math.round(prevInterval * nextEase * mult));
      }
      nextReps = prevReps + 1;
    }

    return {
      ease: nextEase,
      interval: nextInterval,
      reps: nextReps,
      lapses: nextLapses,
      due: Date.now() + nextInterval * SRS_DAY_MS,
      lastReviewed: Date.now()
    };
  }

  function formatSrsInterval(days) {
    if (days <= 1) return "1d";
    if (days < 30) return `${days}d`;
    const mo = Math.round((days / 30) * 10) / 10;
    return `${mo}mo`;
  }

  function formatSrsCardStatus(cardId) {
    const rec = state.srsData[cardId];
    if (!rec) return "New · Unreviewed";
    const daysLeft = Math.ceil((rec.due - Date.now()) / SRS_DAY_MS);
    if (daysLeft <= 0) return `Due Now · Ease ${rec.ease.toFixed(2)}`;
    return `Next in ${formatSrsInterval(daysLeft)} · Ease ${rec.ease.toFixed(2)}`;
  }

  function renderSrsGradeButtonsHtml(cardId) {
    const rec = state.srsData[cardId] || null;
    const pAgain = computeSrsNextState(rec, 1);
    const pHard = computeSrsNextState(rec, 3);
    const pGood = computeSrsNextState(rec, 4);
    const pEasy = computeSrsNextState(rec, 5);
    return `
      <div class="srs-grade-bar" role="group" aria-label="Grade recall difficulty using SM-2 spaced repetition">
        <button type="button" class="srs-grade-btn g-again" data-srs-grade="1">
          <strong>Again</strong>
          <span>${formatSrsInterval(pAgain.interval)}</span>
        </button>
        <button type="button" class="srs-grade-btn g-hard" data-srs-grade="3">
          <strong>Hard</strong>
          <span>${formatSrsInterval(pHard.interval)}</span>
        </button>
        <button type="button" class="srs-grade-btn g-good" data-srs-grade="4">
          <strong>Good</strong>
          <span>${formatSrsInterval(pGood.interval)}</span>
        </button>
        <button type="button" class="srs-grade-btn g-easy" data-srs-grade="5">
          <strong>Easy</strong>
          <span>${formatSrsInterval(pEasy.interval)}</span>
        </button>
      </div>
    `;
  }

  function gradeSrsCard(cardId, quality) {
    if (!FLASHCARD_MAP.has(cardId)) return;
    const next = computeSrsNextState(state.srsData[cardId] || null, quality);
    state.srsData[cardId] = next;
    saveSrsData();
    recordPracticeRep(1);

    if (quality >= 3 && next.interval >= 3) {
      state.masteredCards.add(cardId);
    } else if (quality < 3) {
      state.masteredCards.delete(cardId);
    }
    saveMasteryProgress();
    updateDailyTriggerUi();
    renderDojoScorecard();
    renderSrsQueue();
    renderNotebookPanel();
  }

  function getSrsSummary() {
    const now = Date.now();
    const weekAhead = now + 7 * SRS_DAY_MS;
    let dueNow = 0;
    let retained = 0;
    let next7Days = 0;
    let easeSum = 0;
    let reviewedCount = 0;
    let newCount = 0;

    FLASHCARD_BANK.forEach((c) => {
      const rec = state.srsData[c.id];
      if (!rec) {
        newCount += 1;
      } else {
        reviewedCount += 1;
        easeSum += Number(rec.ease) || 2.5;
        if (rec.reps >= 1 && rec.interval >= 3) retained += 1;
        if (rec.due <= now) dueNow += 1;
        else if (rec.due <= weekAhead) next7Days += 1;
      }
    });

    const readyQueue = dueNow + Math.min(10, newCount);
    const avgEase = reviewedCount > 0 ? (easeSum / reviewedCount).toFixed(2) : "2.50";
    return {
      total: FLASHCARD_BANK.length,
      dueNow,
      newCount,
      readyQueue,
      retained,
      reviewedCount,
      next7Days,
      avgEase
    };
  }

  function getSrsQueuePool(filterKey) {
    const now = Date.now();
    const base =
      ["model", "bias", "glossary", "case", "maxim", "literacy", "primer"].includes(filterKey)
        ? FLASHCARD_BANK.filter((c) => c.deck === filterKey)
        : FLASHCARD_BANK;

    const overdue = base
      .filter((c) => state.srsData[c.id] && state.srsData[c.id].due <= now)
      .sort((a, b) => state.srsData[a.id].due - state.srsData[b.id].due);
    const unseen = base.filter((c) => !state.srsData[c.id]);
    const upcoming = base
      .filter((c) => state.srsData[c.id] && state.srsData[c.id].due > now)
      .sort((a, b) => state.srsData[a.id].due - state.srsData[b.id].due);

    if (filterKey === "due") {
      return [...overdue, ...unseen.slice(0, 15)];
    }
    return [...overdue, ...unseen, ...upcoming];
  }

  function renderSrsQueue() {
    if (!els.srsStage || FLASHCARD_BANK.length === 0) return;
    const sum = getSrsSummary();
    if (els.srsDuePill) {
      els.srsDuePill.textContent =
        sum.dueNow > 0
          ? `${sum.dueNow} due now · ${sum.newCount} new`
          : `${sum.readyQueue} ready to learn · 0 overdue`;
    }

    const pool = getSrsQueuePool(state.srsFilter);
    if (!state.srsActiveCardId || !pool.some((c) => c.id === state.srsActiveCardId)) {
      state.srsActiveCardId = pool[0]?.id || null;
      state.srsFlipped = false;
    }
    const activeCard = state.srsActiveCardId ? FLASHCARD_MAP.get(state.srsActiveCardId) : null;

    const deckCount = (d) => FLASHCARD_BANK.filter((c) => c.deck === d).length;
    const filterBtns = [
      { key: "due", label: `Due & Ready (${sum.dueNow + Math.min(15, sum.newCount)})` },
      { key: "all", label: `All ${sum.total}` },
      { key: "model", label: `${deckCount("model")} Models` },
      { key: "bias", label: `${deckCount("bias")} Biases` },
      { key: "glossary", label: `${deckCount("glossary")} Glossary` },
      { key: "case", label: `${deckCount("case")} Cases` },
      { key: "maxim", label: `${deckCount("maxim")} Maxims` },
      { key: "literacy", label: `${deckCount("literacy")} Literacy` },
      { key: "primer", label: `${deckCount("primer")} Sector KPIs` }
    ];

    els.srsStage.innerHTML = `
      <div class="srs-telemetry-grid">
        <div class="srs-kpi-card">
          <span class="srs-kpi-val">${sum.dueNow}</span>
          <span class="srs-kpi-lbl">Overdue / Due Now</span>
        </div>
        <div class="srs-kpi-card">
          <span class="srs-kpi-val">${sum.retained} / ${sum.total}</span>
          <span class="srs-kpi-lbl">Actively Retained</span>
        </div>
        <div class="srs-kpi-card">
          <span class="srs-kpi-val">${sum.avgEase}</span>
          <span class="srs-kpi-lbl">Avg SM-2 Ease</span>
        </div>
        <div class="srs-kpi-card">
          <span class="srs-kpi-val">${sum.next7Days}</span>
          <span class="srs-kpi-lbl">Due Next 7 Days</span>
        </div>
      </div>

      <div class="type-tabs" style="margin-bottom:16px;" role="tablist" aria-label="Filter SM-2 spaced repetition queue">
        ${filterBtns
          .map(
            (f) => `
          <button type="button" class="filter-tab ${state.srsFilter === f.key ? "active" : ""}" data-srs-filter="${f.key}" role="tab" aria-selected="${state.srsFilter === f.key}">
            ${escapeHtml(f.label)}
          </button>
        `
          )
          .join("")}
      </div>

      ${
        !activeCard
          ? `
        <div class="fc-empty-complete">
          <h3>You've cleared every due card in this queue!</h3>
          <p>All active models are scheduled into future SM-2 intervals. Switch to <strong>All ${sum.total}</strong> to study ahead, or head to the <strong>Blind 10-K Lab</strong> for valuation reps.</p>
          <button type="button" class="btn-primary btn-sm" id="srs-study-all-btn">Browse All ${sum.total} Models</button>
        </div>
      `
          : `
        <div class="fc-card ${state.srsFlipped ? "is-flipped" : ""}">
          <div class="fc-card-top">
            <span class="fc-card-kicker">${escapeHtml(activeCard.kicker)}</span>
            <div class="fc-card-meta">
              <span class="mono-tag">${escapeHtml(formatSrsCardStatus(activeCard.id))}</span>
              <span class="mono-tag">${pool.length} in queue</span>
            </div>
          </div>

          <p class="fc-prompt-lead">${escapeHtml(activeCard.promptLead)}</p>
          <div class="fc-prompt-body">${escapeHtml(activeCard.promptBody)}</div>

          ${
            !state.srsFlipped
              ? `
            <div class="fc-reveal-wrap">
              <button type="button" class="btn-primary" id="srs-reveal-btn">Reveal Answer &amp; Grade Recall</button>
            </div>
          `
              : `
            <div class="fc-answer-panel">
              <span class="fc-answer-label">VERIFIED ANSWER</span>
              <h3 class="fc-answer-title">${escapeHtml(activeCard.answerTitle)}</h3>
              <p class="fc-answer-detail">${activeCard.answerDetail}</p>
              <div class="fc-answer-footer">
                <a href="${escapeHtml(activeCard.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="card-action">
                  ${escapeHtml(activeCard.sourceLabel)} &#8599;
                </a>
                <span class="mono-tag">Grade honestly to tune your SM-2 interval</span>
              </div>
              ${renderSrsGradeButtonsHtml(activeCard.id)}
            </div>
          `
          }
        </div>
      `
      }
    `;

    els.srsStage.querySelectorAll("[data-srs-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.srsFilter = btn.dataset.srsFilter;
        state.srsActiveCardId = null;
        state.srsFlipped = false;
        renderSrsQueue();
      });
    });

    const studyAllBtn = els.srsStage.querySelector("#srs-study-all-btn");
    if (studyAllBtn) {
      studyAllBtn.addEventListener("click", () => {
        state.srsFilter = "all";
        state.srsActiveCardId = null;
        state.srsFlipped = false;
        renderSrsQueue();
      });
    }

    const revealBtn = els.srsStage.querySelector("#srs-reveal-btn");
    if (revealBtn) {
      revealBtn.addEventListener("click", () => {
        state.srsFlipped = true;
        renderSrsQueue();
      });
    }

    els.srsStage.querySelectorAll("[data-srs-grade]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!activeCard) return;
        const quality = Number(btn.dataset.srsGrade);
        state.srsActiveCardId = null;
        state.srsFlipped = false;
        gradeSrsCard(activeCard.id, quality);
        renderFlashcards();
      });
    });
  }

  /* --- Pillar 4: Inner Scorecard Mastery Ladder & Circle of Competence Atlas --- */
  function countWatchedAgmYears() {
    const yrs = new Set();
    CATALOG.forEach((item) => {
      if (item.tvChannel === "agm" && item.year >= 1994 && state.tvProgress[item.id]?.watched) {
        yrs.add(item.year);
      }
    });
    return yrs.size;
  }

  function computeDojoScorecard() {
    // 1. Blind 10-K Teardowns + Forensic Red Flags (25 pts: 18 Blind + 7 Forensics)
    const tdEntries = Object.values(state.tdResults || {});
    const tdSolved = tdEntries.length;
    const tdAvg = tdSolved > 0 ? tdEntries.reduce((acc, r) => acc + (Number(r.totalScore) || 0), 0) / tdSolved : 0;
    const tdRaw = (tdSolved / Math.max(1, TEARDOWNS.length)) * 18 * (0.4 + 0.6 * (tdAvg / 100));

    const frEntries = Object.values(state.forensicResults || {});
    const frSolved = frEntries.length;
    const frAvg = frSolved > 0 ? frEntries.reduce((acc, r) => acc + (Number(r.score) || 0), 0) / frSolved : 0;
    const frRaw = (frSolved / Math.max(1, FORENSICS.length)) * 7 * (0.4 + 0.6 * (frAvg / 100));
    const tdPts = Math.min(25, Math.round(tdRaw + frRaw));

    // 2. Decision Simulator (20 pts)
    const simDone = Object.keys(state.simAnswers || {}).length;
    let simEarned = 0;
    SIMULATOR.forEach((sc) => {
      const k = state.simAnswers[sc.id];
      const opt = k ? sc.options.find((o) => o.key === k) : null;
      if (opt) simEarned += Number(opt.points) || 0;
    });
    const simAvg = simDone > 0 ? simEarned / simDone : 0;
    const simPts = Math.min(20, Math.round((simDone / Math.max(1, SIMULATOR.length)) * 20 * (0.4 + 0.6 * (simAvg / 100))));

    // 3. SM-2 Retained Mental Models (15 pts — mastery target 100 retained cards)
    const srsSum = getSrsSummary();
    const srsPts = Math.min(15, Math.round((Math.min(100, srsSum.retained) / 100) * 15));

    // 4. Guided Study Tracks (15 pts)
    const totalStudySteps = STUDY_PATHS.reduce((acc, tr) => acc + tr.steps.length, 0) || 70;
    const studyPts = Math.min(15, Math.round((state.completedStudySteps.size / totalStudySteps) * 15));

    // 5. Berkshire AGM Years Watched (10 pts — 33 filmed meetings)
    const agmYears = countWatchedAgmYears();
    const agmPts = Math.min(10, Math.round((Math.min(33, agmYears) / 33) * 10));

    // 6. Memos, Punch Card, Circle, Sector Primers, Financial Literacy & 10-K Log (15 pts)
    const completedMemos = (state.memos || []).filter(
      (m) => !m.isExample && (m.premortem || "").trim().length >= 25 && (m.biasNums || []).length >= 1
    ).length;
    const journalDecisions = (state.punchCard.punches || []).length + (state.punchCard.passes || []).length;
    const classifiedSectors = Object.keys(state.circleMap || {}).length;
    const read10Ks = (state.readingLog || []).length;
    const primerTotal = typeof PRIMER_SECTORS !== "undefined" && Array.isArray(PRIMER_SECTORS) ? PRIMER_SECTORS.length : 18;
    const primersStudied = state.studiedPrimers ? state.studiedPrimers.size : 0;
    const litQuizList = typeof FINANCIAL_LITERACY !== "undefined" && Array.isArray(FINANCIAL_LITERACY.quiz) ? FINANCIAL_LITERACY.quiz : [];
    const litTotal = litQuizList.length;
    const litCorrect = litQuizList.filter((q) => (state.litQuizAnswers || {})[q.id] === q.answer).length;
    const disciplineRaw =
      Math.min(1, completedMemos / 3) * 3 +
      Math.min(1, journalDecisions / 3) * 3 +
      Math.min(1, classifiedSectors / 12) * 3 +
      Math.min(1, read10Ks / 10) * 2 +
      Math.min(1, primersStudied / 10) * 2 +
      (litTotal > 0 ? Math.min(1, litCorrect / litTotal) * 2 : 0);
    const disciplinePts = Math.min(15, Math.round(disciplineRaw));

    const totalScore = Math.min(100, tdPts + simPts + srsPts + studyPts + agmPts + disciplinePts);

    let tier = DOJO_TIERS[0] || { level: 1, title: "Junior Analyst", minScore: 0, tagline: "", quote: "" };
    let nextTier = null;
    for (let i = 0; i < DOJO_TIERS.length; i++) {
      if (totalScore >= DOJO_TIERS[i].minScore) {
        tier = DOJO_TIERS[i];
        nextTier = DOJO_TIERS[i + 1] || null;
      }
    }

    return {
      totalScore,
      tier,
      nextTier,
      pillars: [
        {
          id: "td",
          title: "10-K Teardowns & Forensics",
          pts: tdPts,
          maxPts: 25,
          stat: `${tdSolved}/${TEARDOWNS.length} blind 10-Ks · ${frSolved}/${FORENSICS.length} red flags`,
          desc: "Value-before-price Owner Earnings arithmetic & forensic accounting red-flag detection.",
          cta: "Open 10-K & Forensics Lab →",
          action: () => setDojoSubTab("teardowns")
        },
        {
          id: "sim",
          title: "Capital Allocation Simulator",
          pts: simPts,
          maxPts: 20,
          stat: `${simDone} / ${SIMULATOR.length} calls${simDone > 0 ? ` (${Math.round(simAvg)} avg)` : ""}`,
          desc: "Zero-hindsight crisis temperament across 16 Omaha turning points.",
          cta: "Sit in Buffett's Chair →",
          action: () => {
            setCasesSubTab("simulator");
            setActiveSection("cases");
          }
        },
        {
          id: "srs",
          title: "SM-2 Retained Models",
          pts: srsPts,
          maxPts: 15,
          stat: `${srsSum.retained} retained · ${srsSum.dueNow} due`,
          desc: "Long-term spaced-repetition fluency across 60 mental models, biases, glossary & cases.",
          cta: "Review SM-2 & Exam →",
          action: () => setDojoSubTab("reviews")
        },
        {
          id: "tracks",
          title: "Guided Study Curricula",
          pts: studyPts,
          maxPts: 15,
          stat: `${state.completedStudySteps.size} / ${totalStudySteps} sessions`,
          desc: "Structured reading & viewing progression across all 10 tracks.",
          cta: "Open 10 Study Tracks →",
          action: () => setDojoSubTab("tracks")
        },
        {
          id: "agm",
          title: "Berkshire AGM Vault",
          pts: agmPts,
          maxPts: 10,
          stat: `${agmYears} / 33 AGM years watched`,
          desc: "Firsthand study of Warren & Charlie answering unscripted questions (1994–2026).",
          cta: "Open 33-Year AGM Vault →",
          action: () => {
            state.tvSubTab = "agm";
            setActiveSection("buffett-tv");
          }
        },
        {
          id: "discipline",
          title: "Circle, Primers, Literacy & Log",
          pts: disciplinePts,
          maxPts: 15,
          stat: `${state.punchCard.punches.length} punched · ${classifiedSectors}/18 sectors · ${primersStudied}/${primerTotal} primers · ${litCorrect}/${litTotal} quiz`,
          desc: "Theses with pre-mortems, Punch Card, Sector Primers, Financial Literacy quiz & 10-K reps.",
          cta: "Open 20-Slot Punch Card →",
          action: () => setDojoSubTab("punchcard")
        }
      ]
    };
  }

  function getMergedActivityMap() {
    const map = {};
    Object.entries(state.activityLog || {}).forEach(([k, v]) => {
      const n = Number(v) || 0;
      if (n > 0) map[k] = n;
    });
    (state.dailyBriefing?.completedDates || []).forEach((d) => {
      if (typeof d === "string") map[d] = Math.max(1, map[d] || 0);
    });
    return map;
  }

  function computeActivityMetrics() {
    const map = getMergedActivityMap();
    const todayKey = getDateKeyOffset(0);
    const yesterdayKey = getDateKeyOffset(-1);
    const todayReps = map[todayKey] || 0;

    let currentStreak = 0;
    let cursor = todayReps > 0 ? 0 : (map[yesterdayKey] || 0) > 0 ? -1 : null;
    if (cursor !== null) {
      while ((map[getDateKeyOffset(cursor)] || 0) > 0) {
        currentStreak += 1;
        cursor -= 1;
      }
    }

    let activeDays365 = 0;
    let totalReps365 = 0;
    let run = 0;
    let bestInYear = 0;
    const days = [];
    for (let offset = -363; offset <= 0; offset++) {
      const key = getDateKeyOffset(offset);
      const count = map[key] || 0;
      if (count > 0) {
        activeDays365 += 1;
        totalReps365 += count;
        run += 1;
        if (run > bestInYear) bestInYear = run;
      } else {
        run = 0;
      }
      days.push({ key, count, isToday: offset === 0 });
    }
    const bestStreak = Math.max(bestInYear, Number(state.dailyBriefing?.bestStreak) || 0, currentStreak);
    return { days, activeDays365, totalReps365, todayReps, currentStreak, bestStreak };
  }

  function renderDojoTodayStrip(scorecard) {
    if (!els.dojoTodayStrip) return;
    const sc = scorecard || computeDojoScorecard();
    const act = computeActivityMetrics();
    const srsSum = getSrsSummary();

    const dateLabel = new Date().toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric"
    });

    // Rep 1: Retention (SM-2)
    const rep1 = {
      kicker: "1 · RETENTION (SM-2)",
      title: srsSum.dueNow > 0 ? `${srsSum.dueNow} flashcards due now` : "Review 5 Mental Model cards",
      sub: `${srsSum.retained} retained across ${FLASHCARD_BANK.length} Omaha cards`,
      cta: "Start SM-2 review →",
      run: () => {
        state.srsMode = "queue";
        setDojoSubTab("reviews");
      }
    };

    // Rep 2: Weakest Pillar concrete next rep
    const nonSrsPillars = sc.pillars.filter((p) => p.id !== "srs");
    const weakest = [...nonSrsPillars].sort((a, b) => a.pts / Math.max(1, a.maxPts) - b.pts / Math.max(1, b.maxPts))[0] || sc.pillars[0];
    let rep2;
    if (weakest.id === "td") {
      const nextTd = TEARDOWNS.find((t) => !state.tdResults[t.id]);
      const nextFr = FORENSICS.find((f) => !state.forensicResults[f.id]);
      if (nextTd) {
        rep2 = {
          kicker: "2 · WEAKEST PILLAR · BLIND 10-K",
          title: `${nextTd.code}: ${nextTd.alias.split("—")[0].trim()}`,
          sub: "Compute Owner Earnings before seeing the price tag.",
          cta: "Open blind 10-K →",
          run: () => {
            state.activeTdId = nextTd.id;
            state.tdMode = "blind";
            setDojoSubTab("teardowns");
          }
        };
      } else if (nextFr) {
        rep2 = {
          kicker: "2 · WEAKEST PILLAR · FORENSICS",
          title: `Forensic #${String(nextFr.num).padStart(2, "0")}: ${nextFr.category}`,
          sub: "Spot the accounting distortion before Mr. Market does.",
          cta: "Open red-flag drill →",
          run: () => {
            state.activeForensicId = nextFr.id;
            state.tdMode = "forensics";
            setDojoSubTab("teardowns");
          }
        };
      }
    } else if (weakest.id === "sim") {
      const nextSim = SIMULATOR.find((s) => !state.simAnswers[s.id]);
      if (nextSim) {
        rep2 = {
          kicker: "2 · WEAKEST PILLAR · SIMULATOR",
          title: `${nextSim.year}: ${nextSim.title}`,
          sub: "Zero-hindsight capital allocation under pressure.",
          cta: "Sit in Buffett's chair →",
          run: () => {
            state.activeSimId = nextSim.id;
            setCasesSubTab("simulator");
            setActiveSection("cases");
            renderSimulator();
          }
        };
      }
    } else if (weakest.id === "agm") {
      const agmRows = getAgmVaultData().rows;
      const nextAgm = agmRows.find((r) => !r.sessions.some((s) => isTvItemWatched(s.video.id))) || agmRows[0];
      if (nextAgm) {
        rep2 = {
          kicker: "2 · WEAKEST PILLAR · AGM VAULT",
          title: `${nextAgm.year} Berkshire Annual Meeting`,
          sub: nextAgm.milestone.slice(0, 82),
          cta: "Open in AGM Vault →",
          run: () => {
            state.agmSelectedYear = nextAgm.year;
            state.tvSubTab = "agm";
            setActiveSection("buffett-tv");
          }
        };
      }
    }
    if (!rep2) {
      rep2 = {
        kicker: `2 · WEAKEST PILLAR · ${weakest.pts}/${weakest.maxPts} PTS`,
        title: weakest.title,
        sub: weakest.stat,
        cta: weakest.cta,
        run: weakest.action
      };
    }

    // Rep 3: Rotate Financial Literacy 101 (if unstarted), next Sector Primer, next Mental Model, or 10-K Reading Log
    const litQuizList = typeof FINANCIAL_LITERACY !== "undefined" && Array.isArray(FINANCIAL_LITERACY.quiz) ? FINANCIAL_LITERACY.quiz : [];
    const litAnsweredCount = litQuizList.filter((q) => Number.isInteger((state.litQuizAnswers || {})[q.id])).length;
    const nextPrimer = typeof PRIMER_SECTORS !== "undefined" && Array.isArray(PRIMER_SECTORS)
      ? PRIMER_SECTORS.find((p) => !state.studiedPrimers.has(p.id))
      : null;
    const nextModel = MENTAL_MODELS.find((m) => !state.studiedModels.has(m.id));
    const dayParity = Math.floor(Date.now() / 86400000) % 2;
    const rep3 =
      litQuizList.length > 0 && litAnsweredCount === 0
        ? {
            kicker: `3 · ACCOUNTING FOUNDATIONS (0/${litQuizList.length} QUIZ)`,
            title: "Financial Literacy 101 Diagnostic",
            sub: "Check how Income Statement, Balance Sheet & Cash Flow connect before valuing businesses.",
            cta: "Open Financial Literacy →",
            run: () => {
              setActiveSection("literacy");
            }
          }
        : nextPrimer && (dayParity === 0 || !nextModel)
          ? {
              kicker: `3 · SECTOR ENCYCLOPEDIA (${state.studiedPrimers.size}/${PRIMER_SECTORS.length} STUDIED)`,
              title: `${nextPrimer.code} · ${nextPrimer.name}`,
              sub: nextPrimer.oneLiner,
              cta: "Open sector dossier →",
              run: () => {
                setActiveSection("primers");
                openPrimerDossier(nextPrimer.id, PRIMER_SECTORS);
              }
            }
          : nextModel
            ? {
                kicker: `3 · LATTICEWORK (${state.studiedModels.size}/${MENTAL_MODELS.length} STUDIED)`,
                title: `#${String(nextModel.num).padStart(2, "0")} ${nextModel.name}`,
                sub: nextModel.tagline,
                cta: "Open model dossier →",
                run: () => {
                  setConcordanceMode("models");
                  setActiveSection("wisdom");
                  openModelDossier(nextModel.id);
                }
              }
            : {
                kicker: "3 · 500-PAGES-A-DAY HABIT",
                title: `Log a real 10-K (${(state.readingLog || []).length} logged)`,
                sub: "Record an annual report takeaway in your Commonplace Book.",
                cta: "Open 10-K Reading Log →",
                run: () => setCircleSubTab("reading-log")
              };

    const reps = [rep1, rep2, rep3];
    const cellsHtml = act.days
      .map((d) => {
        const lv = d.count >= 4 ? "lv-3" : d.count >= 2 ? "lv-2" : d.count >= 1 ? "lv-1" : "";
        const lbl = `${d.key}: ${d.count} ${d.count === 1 ? "rep" : "reps"}`;
        return `<span class="hm-cell ${lv} ${d.isToday ? "is-today" : ""}" title="${escapeHtml(lbl)}" aria-label="${escapeHtml(lbl)}"></span>`;
      })
      .join("");

    els.dojoTodayStrip.innerHTML = `
      <div class="dojo-today-head">
        <div>
          <span class="mono-tag">TODAY IN OMAHA &middot; ${escapeHtml(dateLabel.toUpperCase())}</span>
          <h3 class="dojo-today-title">Today's 3 Recommended Reps (~20 min)</h3>
        </div>
        <div class="dojo-today-badges">
          <span class="dojo-streak-chip ${act.currentStreak > 0 ? "is-lit" : ""}">${act.currentStreak > 0 ? "&#128293; " : ""}${act.currentStreak}-day streak</span>
          <span class="dojo-streak-chip">${act.todayReps} ${act.todayReps === 1 ? "rep" : "reps"} today</span>
          <span class="dojo-streak-chip">${escapeHtml(sc.tier.title)} &middot; ${sc.totalScore}%</span>
        </div>
      </div>

      <div class="dojo-reps-grid">
        ${reps
          .map(
            (r, i) => `
          <button type="button" class="dojo-rep-card" data-today-rep="${i}">
            <span class="dojo-rep-kicker">${escapeHtml(r.kicker)}</span>
            <span class="dojo-rep-title">${escapeHtml(r.title)}</span>
            <span class="dojo-rep-sub">${escapeHtml(r.sub)}</span>
            <span class="dojo-rep-cta">${escapeHtml(r.cta)}</span>
          </button>
        `
          )
          .join("")}
      </div>

      <div class="dojo-heatmap-box">
        <div class="dojo-heatmap-head">
          <span class="dojo-heatmap-summary">
            <strong>${act.totalReps365}</strong> ${act.totalReps365 === 1 ? "rep" : "reps"} across <strong>${act.activeDays365}</strong> active ${act.activeDays365 === 1 ? "day" : "days"} in the last 365 days (Best streak: ${act.bestStreak}d)
          </span>
          <span class="dojo-heatmap-legend" aria-hidden="true">
            Less
            <span class="hm-swatch" style="background:var(--bg-surface-alt);border:1px solid var(--border-hairline);"></span>
            <span class="hm-swatch lv-1"></span>
            <span class="hm-swatch lv-2"></span>
            <span class="hm-swatch lv-3"></span>
            More
          </span>
        </div>
        <div class="dojo-heatmap-scroll">
          <div class="dojo-heatmap-grid" role="img" aria-label="365-day Omaha practice consistency heatmap: ${act.activeDays365} active days">${cellsHtml}</div>
        </div>
      </div>
    `;

    els.dojoTodayStrip.querySelectorAll("[data-today-rep]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.todayRep);
        if (reps[idx] && typeof reps[idx].run === "function") {
          reps[idx].run();
        }
      });
    });
  }

  function renderDojoScorecard() {
    if (!els.dojoScorecardStage || DOJO_TIERS.length === 0) return;
    const sc = computeDojoScorecard();
    const dailyStats = computeDailyStreak(state.dailyBriefing);
    renderDojoTodayStrip(sc);

    els.dojoScorecardStage.innerHTML = `
      <div class="dojo-hero-card">
        <div>
          <div class="dojo-rank-eyebrow">INNER SCORECARD &middot; TIER ${sc.tier.level} OF ${DOJO_TIERS.length}</div>
          <h3 class="dojo-rank-title">${escapeHtml(sc.tier.title)}</h3>
          <p class="dojo-rank-tagline">${escapeHtml(sc.tier.tagline)}</p>
          <p class="dojo-rank-quote">&ldquo;${escapeHtml(sc.tier.quote)}&rdquo;</p>
        </div>
        <div class="dojo-score-meter">
          <div class="dojo-score-top">
            <span class="dojo-score-big">${sc.totalScore}<span style="font-size:1.1rem;color:var(--ink-muted);">/100</span></span>
            <span class="dojo-score-sub">
              ${sc.nextTier ? `${sc.nextTier.minScore - sc.totalScore} pts to ${escapeHtml(sc.nextTier.title)}` : "Highest Omaha Tier Reached"}
            </span>
          </div>
          <div class="study-progress-bar" style="width:100%;" aria-hidden="true">
            <div class="study-progress-fill" style="width:${sc.totalScore}%"></div>
          </div>
          <p class="dojo-pillar-desc" style="margin-top:10px;">
            Daily Dojo Streak: <strong>${dailyStats.currentStreak} ${dailyStats.currentStreak === 1 ? "day" : "days"}</strong> (Best: ${dailyStats.bestStreak}) &middot; Zero vanity points—every point reflects verifiable primary-source reps.
          </p>
        </div>
      </div>

      <div class="dojo-tier-strip" aria-label="6 Omaha Inner Scorecard Mastery Tiers">
        ${DOJO_TIERS.map((t) => {
          const reached = sc.totalScore >= t.minScore;
          const current = t.id === sc.tier.id;
          return `
            <div class="dojo-tier-node ${reached ? "is-reached" : ""} ${current ? "is-current" : ""}">
              <span class="dojo-tier-num">TIER 0${t.level} &middot; ${t.minScore}+</span>
              <span class="dojo-tier-name">${escapeHtml(t.title)}</span>
            </div>
          `;
        }).join("")}
      </div>

      <div class="dojo-pillars-grid">
        ${sc.pillars
          .map(
            (p) => `
          <article class="dojo-pillar-card">
            <div class="dojo-pillar-head">
              <h4 class="dojo-pillar-title">${escapeHtml(p.title)}</h4>
              <span class="dojo-pillar-val">${p.pts} / ${p.maxPts} pts</span>
            </div>
            <div class="study-progress-bar" style="width:100%;" aria-hidden="true">
              <div class="study-progress-fill" style="width:${Math.round((p.pts / p.maxPts) * 100)}%"></div>
            </div>
            <span class="mono-tag">${escapeHtml(p.stat)}</span>
            <p class="dojo-pillar-desc">${escapeHtml(p.desc)}</p>
            <button type="button" class="btn-outline btn-xs dojo-pillar-cta" data-dojo-pillar-cta="${p.id}">
              ${escapeHtml(p.cta)}
            </button>
          </article>
        `
          )
          .join("")}
      </div>
    `;

    els.dojoScorecardStage.querySelectorAll("[data-dojo-pillar-cta]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = sc.pillars.find((p) => p.id === btn.dataset.dojoPillarCta);
        if (found && typeof found.action === "function") found.action();
      });
    });
  }

  function renderCircleOfCompetence() {
    if (!els.dojoCircleStage || CIRCLE_SECTORS.length === 0) return;

    let insideCount = 0;
    let edgeCount = 0;
    let tooHardCount = 0;
    CIRCLE_SECTORS.forEach((s) => {
      const zone = state.circleMap[s.id]?.zone || "toohard";
      if (zone === "inside") insideCount += 1;
      else if (zone === "edge") edgeCount += 1;
      else tooHardCount += 1;
    });

    const coreRadius = Math.max(36, Math.min(76, 36 + insideCount * 5));
    const edgeRadius = Math.max(coreRadius + 24, Math.min(112, coreRadius + 22 + edgeCount * 3));

    els.dojoCircleStage.innerHTML = `
      <div class="circle-layout">
        <div class="circle-visual-card">
          <svg class="circle-svg" viewBox="0 0 300 300" role="img" aria-label="Concentric Circle of Competence diagram">
            <circle cx="150" cy="150" r="138" fill="rgba(163, 58, 58, 0.07)" stroke="rgba(163, 58, 58, 0.4)" stroke-width="1.5" stroke-dasharray="4 4" />
            <circle cx="150" cy="150" r="${edgeRadius}" fill="rgba(156, 122, 60, 0.12)" stroke="rgba(156, 122, 60, 0.55)" stroke-width="1.5" />
            <circle cx="150" cy="150" r="${coreRadius}" fill="rgba(31, 78, 61, 0.2)" stroke="#1F4E3D" stroke-width="2" />
            <text x="150" y="28" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="currentColor" opacity="0.72">TOO HARD BOUNDARY (${tooHardCount})</text>
            <text x="150" y="${150 - edgeRadius + 15}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="currentColor" opacity="0.82">STUDYING / EDGE (${edgeCount})</text>
            <text x="150" y="146" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="15" font-weight="600" fill="currentColor">CORE</text>
            <text x="150" y="164" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="currentColor">${insideCount} ${insideCount === 1 ? "Sector" : "Sectors"}</text>
          </svg>
          <div class="circle-legend-stats">
            <div class="circle-stat-box">
              <span class="circle-stat-num" style="color:var(--accent-primary);">${insideCount}</span>
              <span class="circle-stat-lbl">Inside Core</span>
            </div>
            <div class="circle-stat-box">
              <span class="circle-stat-num" style="color:var(--accent-brass);">${edgeCount}</span>
              <span class="circle-stat-lbl">Edge / Study</span>
            </div>
            <div class="circle-stat-box">
              <span class="circle-stat-num" style="color:#9B2C2C;">${tooHardCount}</span>
              <span class="circle-stat-lbl">Too Hard</span>
            </div>
          </div>
          <p class="dojo-pillar-desc" style="margin-top:12px;">
            Be brutally honest: most great investors genuinely understand only <strong>2–5 sectors</strong> deeply enough to project 10-year cash flows. Everything else belongs proudly in <strong>Too Hard</strong>.
          </p>
        </div>

        <div class="circle-sectors-grid">
          ${CIRCLE_SECTORS.map((sec) => {
            const entry = state.circleMap[sec.id] || { zone: "toohard", proof: "" };
            const secLogs = (state.readingLog || []).filter((l) => l.sectorId === sec.id);
            const matchedPrimers = (typeof PRIMER_SECTORS !== "undefined" ? PRIMER_SECTORS : []).filter((p) => p.circleSectorId === sec.id);
            const anyPrimerStudied = matchedPrimers.some((p) => state.studiedPrimers.has(p.id));
            return `
              <article class="circle-sector-card zone-${entry.zone}">
                <div class="circle-sector-top">
                  <h4 class="circle-sector-name">${escapeHtml(sec.name)}</h4>
                  <span class="mono-tag">${escapeHtml(sec.group)}${secLogs.length > 0 ? ` · ${secLogs.length} 10-K${secLogs.length === 1 ? "" : "s"} read ✓` : ""}${anyPrimerStudied ? " · Primer ✓" : ""}</span>
                </div>
                <p class="circle-sector-lens">${escapeHtml(sec.buffettLens)}</p>
                <p class="circle-sector-bench">Benchmarks: ${escapeHtml(sec.benchmark)}</p>
                <div class="circle-zone-btns" role="group" aria-label="Classify ${escapeHtml(sec.name)}">
                  <button type="button" class="circle-zone-btn ${entry.zone === "inside" ? "active-inside" : ""}" data-circle-sec="${sec.id}" data-circle-zone="inside">Inside Core</button>
                  <button type="button" class="circle-zone-btn ${entry.zone === "edge" ? "active-edge" : ""}" data-circle-sec="${sec.id}" data-circle-zone="edge">Studying</button>
                  <button type="button" class="circle-zone-btn ${entry.zone === "toohard" ? "active-toohard" : ""}" data-circle-sec="${sec.id}" data-circle-zone="toohard">Too Hard</button>
                </div>
                ${
                  matchedPrimers.length > 0
                    ? `
                  <div class="circle-primer-links">
                    ${matchedPrimers
                      .map((p) => {
                        const isStudied = state.studiedPrimers.has(p.id);
                        return `<button type="button" class="circle-primer-link ${isStudied ? "is-studied" : ""}" data-circle-open-primer="${escapeHtml(p.id)}">${isStudied ? "✓ " : "Open "}Primer: ${escapeHtml(p.name)} →</button>`;
                      })
                      .join("")}
                  </div>
                `
                    : ""
                }
                ${
                  entry.zone !== "toohard"
                    ? `
                  <input
                    type="text"
                    class="circle-proof-input"
                    data-circle-proof="${sec.id}"
                    value="${escapeHtml(entry.proof || "")}"
                    placeholder="${entry.zone === "inside" ? "Proof of edge: which 10-Ks, books, or direct experience?" : "What 10-Ks or unit economics are you studying?"}"
                    aria-label="Proof of study for ${escapeHtml(sec.name)}"
                  />
                `
                    : ""
                }
              </article>
            `;
          }).join("")}
        </div>
      </div>
    `;

    els.dojoCircleStage.querySelectorAll("[data-circle-sec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const secId = btn.dataset.circleSec;
        const zone = btn.dataset.circleZone;
        const prevProof = state.circleMap[secId]?.proof || "";
        state.circleMap[secId] = { zone, proof: prevProof };
        saveCircleMap();
        renderCircleOfCompetence();
        renderDojoScorecard();
        updateDailyTriggerUi();
        if (typeof renderSectorPrimers === "function") renderSectorPrimers();
      });
    });

    els.dojoCircleStage.querySelectorAll("[data-circle-open-primer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.dataset.circleOpenPrimer;
        if (typeof openPrimerDossier === "function") {
          openPrimerDossier(pid, typeof PRIMER_SECTORS !== "undefined" ? PRIMER_SECTORS : []);
        }
      });
    });

    els.dojoCircleStage.querySelectorAll("[data-circle-proof]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const secId = inp.dataset.circleProof;
        const zone = state.circleMap[secId]?.zone || "edge";
        state.circleMap[secId] = { zone, proof: inp.value };
        saveCircleMap();
      });
    });
  }

  /* --- Pillar 1: Blind "Company X" 10-K Teardown Lab + Forensics + 10-Yr Real 10-K Scratchpad --- */
  function renderTeardownLab() {
    if (!els.tdRail || !els.tdStage || TEARDOWNS.length === 0) return;
    const solvedCount = Object.keys(state.tdResults || {}).length;
    const frSolved = Object.keys(state.forensicResults || {}).length;
    if (els.tdProgressPill) {
      els.tdProgressPill.textContent =
        state.tdMode === "forensics"
          ? `${frSolved} / ${FORENSICS.length} red flags caught`
          : `${solvedCount} / ${TEARDOWNS.length} casebooks solved`;
    }

    if (els.tdModeToggle) {
      els.tdModeToggle.querySelectorAll("[data-td-mode]").forEach((b) => {
        b.classList.toggle("active", b.dataset.tdMode === state.tdMode);
      });
    }
    if (els.tdBlindPanel) els.tdBlindPanel.hidden = state.tdMode !== "blind";
    if (els.tdForensicsPanel) els.tdForensicsPanel.hidden = state.tdMode !== "forensics";
    if (els.tdScratchpadPanel) els.tdScratchpadPanel.hidden = state.tdMode !== "scratchpad";

    if (state.tdMode === "forensics") {
      renderForensicsLab();
      return;
    }
    if (state.tdMode === "scratchpad") {
      renderTeardownScratchpad();
      return;
    }

    const filtered =
      state.tdTierFilter === "all"
        ? TEARDOWNS
        : TEARDOWNS.filter((t) => t.tier === state.tdTierFilter);

    if (!filtered.some((t) => t.id === state.activeTdId)) {
      state.activeTdId = filtered[0]?.id || TEARDOWNS[0]?.id || null;
    }

    els.tdRail.innerHTML = filtered
      .map((td) => {
        const res = state.tdResults[td.id];
        const isActive = td.id === state.activeTdId;
        const label = res ? td.reveal.company : td.alias.replace(/^Company [A-Z] — /, "");
        return `
          <button type="button" class="sim-rail-btn ${isActive ? "active" : ""} ${res ? "is-done" : ""}" data-td-select="${td.id}" role="tab" aria-selected="${isActive}">
            <div class="sim-rail-top">
              <span class="mono-tag">${escapeHtml(td.code)}</span>
              ${res ? `<span class="sim-rail-score">${res.totalScore}/100</span>` : `<span class="mono-tag">Blind</span>`}
            </div>
            <div class="sim-rail-title">${escapeHtml(label)}</div>
            <div class="sim-rail-meta">${escapeHtml(td.tierLabel)}</div>
          </button>
        `;
      })
      .join("");

    els.tdRail.querySelectorAll("[data-td-select]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTdId = btn.dataset.tdSelect;
        renderTeardownLab();
      });
    });

    const td = TEARDOWNS.find((t) => t.id === state.activeTdId) || filtered[0];
    if (!td) return;

    const result = state.tdResults[td.id] || null;
    const draft = state.tdDraft[td.id] || { oeInput: "", signalPick: "", verdict: "fat-pitch", maxMult: 14 };
    const isRevealed = Boolean(result);

    const ledgerHtml = `
      <div class="td-table-wrap">
        <table class="td-ledger-table" aria-label="5-Year Blind Financial Ledger">
          <thead>
            <tr>
              <th>Period (${escapeHtml(td.unitLabel)})</th>
              <th>Revenue</th>
              <th>Net Inc.</th>
              <th>D&amp;A</th>
              <th>CapEx</th>
              <th>WC &Delta;</th>
              <th>LT Debt</th>
              <th>Tang. Eq.</th>
              <th>Shares</th>
              <th>ROIC</th>
            </tr>
          </thead>
          <tbody>
            ${td.ledger
              .map(
                (r) => `
              <tr>
                <td>${escapeHtml(r.period)}</td>
                <td>${r.revenue}</td>
                <td>${r.netIncome}</td>
                <td>${r.da}</td>
                <td>${r.capex}</td>
                <td>${r.wcDelta}</td>
                <td>${r.debt}</td>
                <td>${r.tangibleEquity}</td>
                <td>${escapeHtml(String(r.shares))}</td>
                <td>${escapeHtml(String(r.roic))}</td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;

    const footnotesHtml = `
      <div class="td-footnotes">
        <h4>Selected 10-K Annual Report Footnotes</h4>
        <ul>
          ${td.footnotes.map((fn) => `<li>${escapeHtml(fn)}</li>`).join("")}
        </ul>
      </div>
    `;

    let interactionHtml = "";
    if (!isRevealed) {
      interactionHtml = `
        <div class="td-step-box">
          <span class="td-step-label">STEP 01 &middot; OWNER EARNINGS ARITHMETIC</span>
          <p class="td-step-prompt">${escapeHtml(td.ownerEarnings.prompt)}</p>
          <div class="td-input-row">
            <input type="number" step="any" id="td-oe-input" class="td-num-input" value="${escapeHtml(String(draft.oeInput))}" placeholder="e.g. ${td.ownerEarnings.exact > 0 ? "12.5" : "-2.0"}" aria-label="Your Owner Earnings estimate" />
            <span class="mono-tag">${escapeHtml(td.ownerEarnings.unit)} (1986 Formula: NI + D&amp;A &minus; Maint. CapEx &minus; WC &Delta;)</span>
          </div>
        </div>

        <div class="td-step-box">
          <span class="td-step-label">STEP 02 &middot; ECONOMIC MOAT OR FORENSIC RED FLAG</span>
          <p class="td-step-prompt">${escapeHtml(td.signal.prompt)}</p>
          <div class="sim-options-list">
            ${td.signal.options
              .map(
                (opt) => `
              <button type="button" class="sim-option-card ${draft.signalPick === opt.key ? "selected" : ""}" data-td-signal="${opt.key}">
                <span class="sim-option-key">${opt.key}</span>
                <span class="sim-option-body">
                  <span class="sim-option-label">${escapeHtml(opt.label)}</span>
                </span>
              </button>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="td-step-box">
          <span class="td-step-label">STEP 03 &middot; VALUE-BEFORE-PRICE VERDICT</span>
          <p class="td-step-prompt">Before seeing the company name or market price: what is your call and maximum valuation multiple?</p>
          <div class="td-verdict-row">
            <button type="button" class="td-verdict-btn ${draft.verdict === "fat-pitch" ? "is-selected" : ""}" data-td-verdict="fat-pitch">Fat Pitch (Buy)</button>
            <button type="button" class="td-verdict-btn ${draft.verdict === "watchlist" ? "is-selected" : ""}" data-td-verdict="watchlist">Watchlist (Wait)</button>
            <button type="button" class="td-verdict-btn ${draft.verdict === "too-hard" ? "is-selected" : ""}" data-td-verdict="too-hard">Too Hard / Pass</button>
          </div>
          ${
            draft.verdict !== "too-hard"
              ? `
            <div class="td-input-row">
              <label for="td-mult-slider" class="mono-tag">Max Multiple Willing to Pay: <strong id="td-mult-val">${draft.maxMult}&times;</strong> ${escapeHtml(td.verdict.multipleUnit)}</label>
              <input type="range" id="td-mult-slider" min="4" max="30" step="1" value="${draft.maxMult}" style="flex:1;min-width:160px;" />
            </div>
          `
              : `<p class="dojo-pillar-desc">Passing preserves capital when economics are structurally flawed or outside your circle.</p>`
          }
        </div>

        <div class="pc-actions-bar">
          <button type="button" class="btn-primary" id="td-reveal-btn">Lock Analysis &amp; Pull Back the Curtain &rarr;</button>
          <span class="dojo-pillar-desc" id="td-validation-msg"></span>
        </div>
      `;
    } else {
      const rev = td.reveal;
      const relatedLetter = rev.relatedLetterId ? allItemsById.get(rev.relatedLetterId) : null;
      const relatedVideo = rev.relatedVideoId ? allItemsById.get(rev.relatedVideoId) : null;
      const nextUnsolved = TEARDOWNS.find((t) => t.id !== td.id && !state.tdResults[t.id]);
      interactionHtml = `
        <div class="td-reveal-card ${rev.isTrap ? "is-trap" : ""}">
          <span class="mono-tag">${rev.isTrap ? "CURTAIN REVEAL · VALUE TRAP / CAUTIONARY LESSON" : "CURTAIN REVEAL · LANDMARK OMAHA FRANCHISE"} &middot; ${rev.year}</span>
          <h3 class="td-reveal-title">${escapeHtml(rev.company)} (${rev.year})</h3>
          <p class="sim-stage-sub" style="margin-bottom:10px;"><strong>Actual Historical Price Faced:</strong> ${escapeHtml(rev.actualPriceLabel)}</p>

          <div class="td-grade-grid">
            <div class="td-grade-pill ${result.oeScore >= 20 ? "is-hit" : "is-miss"}">
              <span class="mono-tag">OWNER EARNINGS (${result.oeScore}/35)</span>
              <strong>Yours: ${escapeHtml(String(result.oeInput))} ${escapeHtml(td.ownerEarnings.unit)} &middot; Exact: ${td.ownerEarnings.exact} ${escapeHtml(td.ownerEarnings.unit)}</strong>
            </div>
            <div class="td-grade-pill ${result.signalCorrect ? "is-hit" : "is-miss"}">
              <span class="mono-tag">FORENSIC SIGNAL (${result.signalCorrect ? 35 : 0}/35)</span>
              <strong>${result.signalCorrect ? "Nailed the Core Signal ✓" : `Missed (Picked ${escapeHtml(result.signalPick)})`}</strong>
            </div>
            <div class="td-grade-pill ${result.verdictScore >= 20 ? "is-hit" : "is-miss"}">
              <span class="mono-tag">VERDICT &amp; PRICE (${result.verdictScore}/30)</span>
              <strong>Total Teardown Score: ${result.totalScore} / 100</strong>
            </div>
          </div>

          <p class="dojo-rank-tagline" style="font-size:0.88rem;"><strong>Owner Earnings Math:</strong> ${escapeHtml(td.ownerEarnings.walkthrough)}</p>
          <p class="dojo-rank-tagline" style="font-size:0.88rem;"><strong>Key Signal:</strong> ${escapeHtml(td.signal.explanation)}</p>
          <p class="dojo-rank-tagline" style="font-size:0.88rem;"><strong>What Buffett &amp; Munger Did:</strong> ${escapeHtml(rev.buffettAction)}</p>
          <p class="dojo-rank-tagline" style="font-size:0.88rem;"><strong>Real-World Outcome:</strong> ${escapeHtml(rev.outcome)}</p>
          <p class="dojo-rank-quote" style="margin-top:10px;"><strong>Enduring Lesson:</strong> ${escapeHtml(rev.coreLesson)}</p>

          <div class="pc-actions-bar">
            ${
              rev.relatedCaseId
                ? `<button type="button" class="btn-outline btn-sm" id="td-open-case-btn">Open Case Study &rarr;</button>`
                : ""
            }
            ${
              relatedLetter
                ? `<a href="${escapeHtml(relatedLetter.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm">Read Primary Letter &#8599;</a>`
                : ""
            }
            ${
              relatedVideo
                ? `<button type="button" class="btn-outline btn-sm" id="td-open-vid-btn">&#9654; Watch on Buffett TV</button>`
                : ""
            }
            ${
              nextUnsolved
                ? `<button type="button" class="btn-primary btn-sm" id="td-next-btn">Next Unsolved Casebook &rarr;</button>`
                : ""
            }
            <button type="button" class="link-btn" id="td-retry-btn">Reset &amp; Retry Blind</button>
          </div>
        </div>
      `;
    }

    els.tdStage.innerHTML = `
      <div class="sim-stage-head">
        <div>
          <span class="mono-tag">${escapeHtml(td.code)} &middot; ${escapeHtml(td.tierLabel)} &middot; ${escapeHtml(td.eraHint)}</span>
          <h3 class="sim-stage-title">${escapeHtml(isRevealed ? `${td.alias} → ${td.reveal.company}` : td.alias)}</h3>
        </div>
      </div>
      ${ledgerHtml}
      ${footnotesHtml}
      ${interactionHtml}
    `;

    if (!isRevealed) {
      const oeInp = els.tdStage.querySelector("#td-oe-input");
      if (oeInp) {
        oeInp.addEventListener("input", () => {
          state.tdDraft[td.id] = { ...draft, oeInput: oeInp.value };
        });
      }
      els.tdStage.querySelectorAll("[data-td-signal]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cur = state.tdDraft[td.id] || draft;
          state.tdDraft[td.id] = { ...cur, signalPick: btn.dataset.tdSignal };
          renderTeardownLab();
        });
      });
      els.tdStage.querySelectorAll("[data-td-verdict]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cur = state.tdDraft[td.id] || draft;
          state.tdDraft[td.id] = { ...cur, verdict: btn.dataset.tdVerdict };
          renderTeardownLab();
        });
      });
      const slider = els.tdStage.querySelector("#td-mult-slider");
      if (slider) {
        slider.addEventListener("input", () => {
          const cur = state.tdDraft[td.id] || draft;
          state.tdDraft[td.id] = { ...cur, maxMult: Number(slider.value) };
          const valLbl = els.tdStage.querySelector("#td-mult-val");
          if (valLbl) valLbl.textContent = `${slider.value}×`;
        });
      }
      const revealBtn = els.tdStage.querySelector("#td-reveal-btn");
      if (revealBtn) {
        revealBtn.addEventListener("click", () => {
          const cur = state.tdDraft[td.id] || draft;
          const msgEl = els.tdStage.querySelector("#td-validation-msg");
          const oeVal = parseFloat(cur.oeInput);
          if (Number.isNaN(oeVal)) {
            if (msgEl) msgEl.textContent = "Enter your numeric Owner Earnings estimate in Step 01 first.";
            return;
          }
          if (!cur.signalPick) {
            if (msgEl) msgEl.textContent = "Select the key economic or forensic signal in Step 02 first.";
            return;
          }
          const exact = td.ownerEarnings.exact;
          const baseMag = Math.max(1, Math.abs(exact));
          const errPct = (Math.abs(oeVal - exact) / baseMag) * 100;
          const oeScore = errPct <= td.ownerEarnings.tolerancePct ? 35 : errPct <= td.ownerEarnings.tolerancePct * 2 ? 20 : 0;
          const correctOpt = td.signal.options.find((o) => o.correct);
          const signalCorrect = Boolean(correctOpt && cur.signalPick === correctOpt.key);
          const signalScore = signalCorrect ? 35 : 0;

          let verdictScore = 0;
          if (td.reveal.isTrap) {
            verdictScore = cur.verdict === "too-hard" ? 30 : cur.verdict === "watchlist" ? 10 : 0;
          } else {
            if (cur.verdict === "fat-pitch") verdictScore += 20;
            else if (cur.verdict === "watchlist") verdictScore += 10;
            const [lo, hi] = td.verdict.acceptableRange || [8, 22];
            if (cur.verdict !== "too-hard" && cur.maxMult >= lo && cur.maxMult <= hi) {
              verdictScore += 10;
            }
          }

          state.tdResults[td.id] = {
            oeInput: oeVal,
            oeScore,
            signalPick: cur.signalPick,
            signalCorrect,
            verdict: cur.verdict,
            maxMult: cur.maxMult,
            verdictScore,
            totalScore: oeScore + signalScore + verdictScore,
            revealedAt: Date.now()
          };
          saveTeardownResults();
          recordPracticeRep(1);
          renderTeardownLab();
          renderDojoScorecard();
          updateDailyTriggerUi();
          buildUniversalIndex();
        });
      }
    } else {
      const openCase = els.tdStage.querySelector("#td-open-case-btn");
      if (openCase && td.reveal.relatedCaseId) {
        openCase.addEventListener("click", () => {
          const cs = CASE_STUDIES.find((c) => c.id === td.reveal.relatedCaseId);
          if (cs) {
            state.caseArchetypeFilter = "all";
            setSelectedYear(cs.year);
            renderCaseStudies();
            setCasesSubTab("cases");
            setActiveSection("cases");
          }
        });
      }
      const openVid = els.tdStage.querySelector("#td-open-vid-btn");
      if (openVid && td.reveal.relatedVideoId) {
        openVid.addEventListener("click", () => {
          const v = allItemsById.get(td.reveal.relatedVideoId);
          if (v) {
            selectVideoOnTv(v, { autoPlay: true });
            setActiveSection("buffett-tv");
          }
        });
      }
      const nextBtn = els.tdStage.querySelector("#td-next-btn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          const nextUnsolved = TEARDOWNS.find((t) => t.id !== td.id && !state.tdResults[t.id]);
          if (nextUnsolved) {
            state.activeTdId = nextUnsolved.id;
            renderTeardownLab();
          }
        });
      }
      const retryBtn = els.tdStage.querySelector("#td-retry-btn");
      if (retryBtn) {
        retryBtn.addEventListener("click", () => {
          delete state.tdResults[td.id];
          delete state.tdDraft[td.id];
          saveTeardownResults();
          renderTeardownLab();
          renderDojoScorecard();
          updateDailyTriggerUi();
        });
      }
    }
  }

  function loadScratchpadPreset(presetId) {
    if (presetId === "blank") {
      state.activeScratchPreset = "blank";
      state.tdScratch = buildScratchpadState(null);
      return;
    }
    const found = SCRATCHPAD_PRESETS.find((p) => p.id === presetId);
    if (found) {
      state.activeScratchPreset = found.id;
      state.tdScratch = buildScratchpadState(found);
    }
  }

  function computeScratchpadMetrics(sc) {
    const allRows = sc.rows || [];
    const horizon = sc.horizon === 10 ? 10 : 5;
    const rows = horizon === 10 ? allRows.slice(0, 10) : allRows.slice(-5);
    const last = rows[rows.length - 1] || { ni: 0, da: 0, capex: 0, wc: 0, equity: 1, shares: 1 };
    const first = rows[0] || last;
    const rowOe = (r) => (Number(r.ni) || 0) + (Number(r.da) || 0) - (Number(r.capex) || 0) - (Number(r.wc) || 0);
    const oeSeries = rows.map((r) => rowOe(r));
    const roicSeries = rows.map((r) => ((Number(r.ni) || 0) / Math.max(1, Number(r.equity) || 1)) * 100);
    const sharesSeries = rows.map((r) => Math.max(0, Number(r.shares) || 0));

    const yrLastOe = oeSeries[oeSeries.length - 1] || 0;
    const yrFirstOe = oeSeries[0] || 0;
    const mcap = Math.max(1, Number(sc.marketCap) || 1);
    const startMcap = Math.max(1, Number(sc.startMarketCap) || 1);
    const oeYield = (yrLastOe / mcap) * 100;
    const avgRoic =
      roicSeries.length > 0
        ? roicSeries.reduce((acc, v) => acc + v, 0) / roicSeries.length
        : 0;
    const totCapex = rows.reduce((acc, r) => acc + (Number(r.capex) || 0), 0);
    const totDa = Math.max(0.1, rows.reduce((acc, r) => acc + (Number(r.da) || 0), 0));
    const capexToDa = totCapex / totDa;
    const shareDeltaPct = first.shares > 0 ? (((Number(last.shares) || 0) - Number(first.shares)) / Number(first.shares)) * 100 : 0;

    // Buffett's 1984 $1 Retained Earnings Test & Incremental ROIC
    const cumNi = rows.reduce((acc, r) => acc + (Number(r.ni) || 0), 0);
    const cumRetained = Math.max(1, cumNi - (Number(sc.cumDividends) || 0));
    const mcapDelta = mcap - startMcap;
    const dollarTestRatio = mcapDelta / cumRetained;
    const incRoic = ((yrLastOe - yrFirstOe) / cumRetained) * 100;
    const spans = Math.max(1, rows.length - 1);
    const oeCagr = yrFirstOe > 0 && yrLastOe > 0 ? (Math.pow(yrLastOe / yrFirstOe, 1 / spans) - 1) * 100 : 0;

    return {
      horizon,
      rows,
      oeSeries,
      roicSeries,
      sharesSeries,
      yr5Oe: yrLastOe,
      oeYield,
      avgRoic,
      capexToDa,
      shareDeltaPct,
      cumRetained,
      mcapDelta,
      dollarTestRatio,
      incRoic,
      oeCagr
    };
  }

  function renderSparkBarsHtml(vals, rows, unit, isBrass) {
    const maxVal = Math.max(1, ...vals.map((v) => Math.abs(v)));
    return vals
      .map((v, i) => {
        const pct = Math.max(8, Math.round((Math.max(0, v) / maxVal) * 100));
        const lbl = `${rows[i]?.yr || `Yr ${i + 1}`}: ${unit === "$" ? `$${v.toFixed(0)}M` : unit === "%" ? `${v.toFixed(1)}%` : `${v.toFixed(1)}M`}`;
        return `<span class="sc-spark-bar ${isBrass ? "is-brass" : ""}" style="height:${pct}%" title="${escapeHtml(lbl)}"></span>`;
      })
      .join("");
  }

  function renderTeardownScratchpad() {
    if (!els.tdScratchpadPanel) return;
    const sc = state.tdScratch;
    const m = computeScratchpadMetrics(sc);
    const offset = m.horizon === 10 ? 0 : Math.max(0, (sc.rows || []).length - 5);
    const activePreset = SCRATCHPAD_PRESETS.find((p) => p.id === state.activeScratchPreset) || null;

    const presetsHtml = SCRATCHPAD_PRESETS.map(
      (p) =>
        `<button type="button" class="sc-preset-pill ${state.activeScratchPreset === p.id ? "active" : ""}" data-sc-preset="${escapeHtml(p.id)}">${escapeHtml(p.company.split(" ")[0] === "The" ? "Progressive" : p.company.split(" ")[0])} (${escapeHtml(p.ticker)})</button>`
    ).join("");

    const verdictHtml = activePreset
      ? `
        <div class="sc-verdict-box">
          <div class="sc-verdict-head">
            <span class="mono-tag">${escapeHtml(activePreset.periodLabel)} &middot; ${escapeHtml(activePreset.moatTag)}</span>
            <a href="${escapeHtml(activePreset.cikUrl)}" target="_blank" rel="noopener noreferrer" class="card-action">Official SEC EDGAR Filings &#8599;</a>
          </div>
          <h4 class="sc-verdict-title">${escapeHtml(activePreset.verdictHeadline)}</h4>
          <p class="sc-verdict-note">${escapeHtml(activePreset.verdictNote)} Rounded historical 10-K snapshot ($M) — edit any cell below to stress-test assumptions.</p>
        </div>
      `
      : "";

    els.tdScratchpadPanel.innerHTML = `
      <div class="td-scratch-card">
        <div class="pc-ticket-head">
          <div>
            <span class="mono-tag">REAL 10-K LAB &middot; BUFFETT'S 1984 $1 RETAINED EARNINGS TEST &amp; INCREMENTAL ROIC</span>
            <h3 class="sim-stage-title" style="margin:6px 0 4px;">Analyze Any Real Company's ${m.horizon}-Year 10-K Track Record</h3>
          </div>
          <div class="speaker-toggle" id="sc-horizon-toggle" role="group" aria-label="Switch 5-Year or 10-Year horizon">
            <button type="button" class="seg-btn ${m.horizon === 5 ? "active" : ""}" data-sc-horizon="5">5-Year View</button>
            <button type="button" class="seg-btn ${m.horizon === 10 ? "active" : ""}" data-sc-horizon="10">10-Year Compounder</button>
          </div>
        </div>

        <div class="sc-preset-shelf" role="group" aria-label="Load a 10-year historical 10-K company preset">
          <span class="sc-preset-label">1-Click 10-K Presets:</span>
          ${presetsHtml}
          <button type="button" class="sc-preset-pill ${state.activeScratchPreset === "blank" ? "active" : ""}" data-sc-preset="blank">+ Blank Template</button>
        </div>

        ${verdictHtml}

        <div class="sc-visual-strip" id="sc-visual-strip">
          <div class="sc-spark-card">
            <div class="sc-spark-head">
              <span class="sc-spark-title">Owner Earnings (${m.horizon}Y)</span>
              <span class="sc-spark-stat" id="sc-sp-oe-stat">${m.oeCagr >= 0 ? "+" : ""}${m.oeCagr.toFixed(1)}% CAGR</span>
            </div>
            <div class="sc-spark-bars" id="sc-sp-oe">${renderSparkBarsHtml(m.oeSeries, m.rows, "$", false)}</div>
          </div>
          <div class="sc-spark-card">
            <div class="sc-spark-head">
              <span class="sc-spark-title">Tangible ROIC / ROE</span>
              <span class="sc-spark-stat" id="sc-sp-roic-stat">${m.avgRoic.toFixed(1)}% avg</span>
            </div>
            <div class="sc-spark-bars" id="sc-sp-roic">${renderSparkBarsHtml(m.roicSeries, m.rows, "%", false)}</div>
          </div>
          <div class="sc-spark-card">
            <div class="sc-spark-head">
              <span class="sc-spark-title">Share Count (${m.horizon}Y)</span>
              <span class="sc-spark-stat" id="sc-sp-sh-stat">${m.shareDeltaPct >= 0 ? "+" : ""}${m.shareDeltaPct.toFixed(1)}%</span>
            </div>
            <div class="sc-spark-bars" id="sc-sp-sh">${renderSparkBarsHtml(m.sharesSeries, m.rows, "M", true)}</div>
          </div>
        </div>

        <div class="td-scratch-meta">
          <label class="field-group">
            <span class="field-label">Company Name</span>
            <input type="text" id="sc-company" value="${escapeHtml(sc.company)}" />
          </label>
          <label class="field-group">
            <span class="field-label">Ticker</span>
            <input type="text" id="sc-ticker" value="${escapeHtml(sc.ticker)}" placeholder="e.g. COST, BRK.B" />
          </label>
          <label class="field-group">
            <span class="field-label">Current Market Cap ($M)</span>
            <input type="number" id="sc-mcap" step="any" value="${sc.marketCap}" />
          </label>
          <label class="field-group">
            <span class="field-label">Starting Market Cap (${m.horizon} Yrs Ago, $M)</span>
            <input type="number" id="sc-start-mcap" step="any" value="${sc.startMarketCap}" />
          </label>
          <label class="field-group">
            <span class="field-label">Cumulative Cash Dividends Paid ($M)</span>
            <input type="number" id="sc-divs" step="any" value="${sc.cumDividends}" />
          </label>
          <div class="srs-kpi-card" style="display:flex;flex-direction:column;justify-content:center;">
            <span class="srs-kpi-val" id="sc-k-dollar" style="color:${m.dollarTestRatio >= 1 ? "var(--accent-primary)" : "#9B2C2C"};">$${m.dollarTestRatio.toFixed(2)}</span>
            <span class="srs-kpi-lbl">Buffett $1 Test (${m.dollarTestRatio >= 1 ? "PASS ≥$1.00" : "FAIL <$1.00"})</span>
          </div>
        </div>

        <div class="td-table-wrap">
          <table class="td-ledger-table">
            <thead>
              <tr>
                <th>Year ($M)</th>
                <th>Revenue</th>
                <th>Net Inc.</th>
                <th>D&amp;A</th>
                <th>CapEx</th>
                <th>WC &Delta;</th>
                <th>Tang. Eq.</th>
                <th>Shares (M)</th>
              </tr>
            </thead>
            <tbody>
              ${m.rows
                .map(
                  (r, i) => `
                <tr>
                  <td>${escapeHtml(r.yr || `Yr ${i + 1}`)}</td>
                  <td><input type="number" step="any" class="td-scratch-input" data-sc-row="${offset + i}" data-sc-col="rev" value="${r.rev}" aria-label="Year ${escapeHtml(r.yr || i + 1)} Revenue" /></td>
                  <td><input type="number" step="any" class="td-scratch-input" data-sc-row="${offset + i}" data-sc-col="ni" value="${r.ni}" aria-label="Year ${escapeHtml(r.yr || i + 1)} Net Income" /></td>
                  <td><input type="number" step="any" class="td-scratch-input" data-sc-row="${offset + i}" data-sc-col="da" value="${r.da}" aria-label="Year ${escapeHtml(r.yr || i + 1)} D&A" /></td>
                  <td><input type="number" step="any" class="td-scratch-input" data-sc-row="${offset + i}" data-sc-col="capex" value="${r.capex}" aria-label="Year ${escapeHtml(r.yr || i + 1)} CapEx" /></td>
                  <td><input type="number" step="any" class="td-scratch-input" data-sc-row="${offset + i}" data-sc-col="wc" value="${r.wc}" aria-label="Year ${escapeHtml(r.yr || i + 1)} WC Delta" /></td>
                  <td><input type="number" step="any" class="td-scratch-input" data-sc-row="${offset + i}" data-sc-col="equity" value="${r.equity}" aria-label="Year ${escapeHtml(r.yr || i + 1)} Tangible Equity" /></td>
                  <td><input type="number" step="any" class="td-scratch-input" data-sc-row="${offset + i}" data-sc-col="shares" value="${r.shares}" aria-label="Year ${escapeHtml(r.yr || i + 1)} Shares" /></td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>

        <div class="td-scratch-kpis" id="sc-kpis">
          <div class="srs-kpi-card"><span class="srs-kpi-val" id="sc-k-oe">$${m.yr5Oe.toFixed(1)}M</span><span class="srs-kpi-lbl">Yr ${m.horizon} Owner Earnings</span></div>
          <div class="srs-kpi-card"><span class="srs-kpi-val" id="sc-k-yield">${m.oeYield.toFixed(1)}%</span><span class="srs-kpi-lbl">Owner Earnings Yield</span></div>
          <div class="srs-kpi-card"><span class="srs-kpi-val" id="sc-k-cagr">${m.oeCagr.toFixed(1)}%</span><span class="srs-kpi-lbl">OE Annual CAGR</span></div>
          <div class="srs-kpi-card"><span class="srs-kpi-val" id="sc-k-roic">${m.avgRoic.toFixed(1)}%</span><span class="srs-kpi-lbl">Avg Tang. ROIC</span></div>
          <div class="srs-kpi-card"><span class="srs-kpi-val" id="sc-k-inc">${m.incRoic.toFixed(1)}%</span><span class="srs-kpi-lbl">Incremental ROIIC</span></div>
        </div>

        <div class="pc-actions-bar">
          <button type="button" class="btn-primary btn-sm" id="sc-push-memo-btn">Push 10-K Analysis to Investment Memo Builder &rarr;</button>
          <a href="${escapeHtml(activePreset ? activePreset.cikUrl : "https://www.sec.gov/edgar/searchedgar/companysearch")}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm">Open SEC EDGAR 10-K Search &#8599;</a>
        </div>
      </div>
    `;

    const refreshKpis = () => {
      const nm = computeScratchpadMetrics(state.tdScratch);
      const setTxt = (id, v) => {
        const el = els.tdScratchpadPanel.querySelector(id);
        if (el) el.textContent = v;
      };
      setTxt("#sc-k-oe", `$${nm.yr5Oe.toFixed(1)}M`);
      setTxt("#sc-k-yield", `${nm.oeYield.toFixed(1)}%`);
      setTxt("#sc-k-cagr", `${nm.oeCagr.toFixed(1)}%`);
      setTxt("#sc-k-roic", `${nm.avgRoic.toFixed(1)}%`);
      setTxt("#sc-k-inc", `${nm.incRoic.toFixed(1)}%`);
      setTxt("#sc-k-dollar", `$${nm.dollarTestRatio.toFixed(2)}`);
      setTxt("#sc-sp-oe-stat", `${nm.oeCagr >= 0 ? "+" : ""}${nm.oeCagr.toFixed(1)}% CAGR`);
      setTxt("#sc-sp-roic-stat", `${nm.avgRoic.toFixed(1)}% avg`);
      setTxt("#sc-sp-sh-stat", `${nm.shareDeltaPct >= 0 ? "+" : ""}${nm.shareDeltaPct.toFixed(1)}%`);
      const oeBars = els.tdScratchpadPanel.querySelector("#sc-sp-oe");
      const roicBars = els.tdScratchpadPanel.querySelector("#sc-sp-roic");
      const shBars = els.tdScratchpadPanel.querySelector("#sc-sp-sh");
      if (oeBars) oeBars.innerHTML = renderSparkBarsHtml(nm.oeSeries, nm.rows, "$", false);
      if (roicBars) roicBars.innerHTML = renderSparkBarsHtml(nm.roicSeries, nm.rows, "%", false);
      if (shBars) shBars.innerHTML = renderSparkBarsHtml(nm.sharesSeries, nm.rows, "M", true);
      const dolEl = els.tdScratchpadPanel.querySelector("#sc-k-dollar");
      if (dolEl) dolEl.style.color = nm.dollarTestRatio >= 1 ? "var(--accent-primary)" : "#9B2C2C";
    };

    els.tdScratchpadPanel.querySelectorAll("[data-sc-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        loadScratchpadPreset(btn.dataset.scPreset);
        renderTeardownScratchpad();
      });
    });

    els.tdScratchpadPanel.querySelectorAll("[data-sc-horizon]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tdScratch.horizon = Number(btn.dataset.scHorizon) === 10 ? 10 : 5;
        renderTeardownScratchpad();
      });
    });

    const compInp = els.tdScratchpadPanel.querySelector("#sc-company");
    if (compInp) compInp.addEventListener("input", () => { state.tdScratch.company = compInp.value; });
    const tickInp = els.tdScratchpadPanel.querySelector("#sc-ticker");
    if (tickInp) tickInp.addEventListener("input", () => { state.tdScratch.ticker = tickInp.value; });
    const mcapInp = els.tdScratchpadPanel.querySelector("#sc-mcap");
    if (mcapInp) mcapInp.addEventListener("input", () => { state.tdScratch.marketCap = parseFloat(mcapInp.value) || 0; refreshKpis(); });
    const startInp = els.tdScratchpadPanel.querySelector("#sc-start-mcap");
    if (startInp) startInp.addEventListener("input", () => { state.tdScratch.startMarketCap = parseFloat(startInp.value) || 0; refreshKpis(); });
    const divInp = els.tdScratchpadPanel.querySelector("#sc-divs");
    if (divInp) divInp.addEventListener("input", () => { state.tdScratch.cumDividends = parseFloat(divInp.value) || 0; refreshKpis(); });

    els.tdScratchpadPanel.querySelectorAll("[data-sc-row]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const rIdx = Number(inp.dataset.scRow);
        const col = inp.dataset.scCol;
        if (state.tdScratch.rows[rIdx]) {
          state.tdScratch.rows[rIdx][col] = parseFloat(inp.value) || 0;
          refreshKpis();
        }
      });
    });

    const pushBtn = els.tdScratchpadPanel.querySelector("#sc-push-memo-btn");
    if (pushBtn) {
      pushBtn.addEventListener("click", () => {
        const nm = computeScratchpadMetrics(state.tdScratch);
        const mult = nm.yr5Oe > 0 ? `${(state.tdScratch.marketCap / nm.yr5Oe).toFixed(1)}× OE` : "Negative OE";
        const fresh = createBlankMemo((state.tdScratch.company || "My 10-K Company").trim());
        fresh.ticker = (state.tdScratch.ticker || "").trim();
        fresh.price = `$${state.tdScratch.marketCap}M Market Cap (${mult})`;
        fresh.iv = `Est. Conservative IV at 12–15× OE: $${(nm.yr5Oe * 12).toFixed(0)}M–$${(nm.yr5Oe * 15).toFixed(0)}M`;
        fresh.valNotes = `Imported from ${nm.horizon}-Yr Real 10-K Lab: Yr ${nm.horizon} Owner Earnings = $${nm.yr5Oe.toFixed(1)}M (${nm.oeYield.toFixed(1)}% yield; ${nm.oeCagr.toFixed(1)}% CAGR). Avg Tangible ROIC = ${nm.avgRoic.toFixed(1)}%; Incremental ROIIC = ${nm.incRoic.toFixed(1)}%. Buffett $1 Retained Earnings Test = $${nm.dollarTestRatio.toFixed(2)} created per $1 retained (${nm.dollarTestRatio >= 1 ? "PASS" : "FAIL"}). Share Count Δ = ${nm.shareDeltaPct >= 0 ? "+" : ""}${nm.shareDeltaPct.toFixed(1)}%.`;
        state.memos.unshift(fresh);
        state.activeMemoId = fresh.id;
        saveMemos();
        markDecisionLogged();
        renderMemoBuilder();
        buildUniversalIndex();
        setWorkshopTool("memo");
        setActiveSection("workshop");
      });
    }
  }

  /* --- Pillar 2: Buffett's 20-Slot Lifetime Punch Card & Decision Journal --- */
  const AUDIT_QUADRANTS = {
    "good-good": { label: "Sound Process + Good Outcome", cls: "q-good-good" },
    "good-bad": { label: "Sound Process + Unlucky Variance", cls: "q-good-bad" },
    "bad-good": { label: "Flawed Process + Lucky Bailout (!)", cls: "q-bad-good" },
    "bad-bad": { label: "Flawed Process + Permanent Loss", cls: "q-bad-bad" }
  };

  function evaluateMemoPunchGate(memo) {
    if (!memo) return { ready: false, checks: [] };
    const checks = [
      { ok: (memo.company || "").trim().length >= 2 && (memo.model || "").trim().length >= 10, label: "Plain-English business model written (Section 01)" },
      { ok: memo.circle === "inside", label: "Classified honestly as 'Inside My Circle' (Section 01)" },
      { ok: (memo.price || "").trim().length >= 2 && (memo.iv || "").trim().length >= 2, label: "Current price & conservative Intrinsic Value recorded (Section 03)" },
      { ok: (memo.biasNums || []).length >= 1 && (memo.premortem || "").trim().length >= 25, label: "Munger Inversion Pre-Mortem completed (≥1 bias + 10-yr bear case, Section 05)" }
    ];
    return { ready: checks.every((c) => c.ok), checks };
  }

  function renderPunchCard() {
    if (!els.pcStage) return;
    const punches = state.punchCard.punches || [];
    const passes = state.punchCard.passes || [];
    const remaining = Math.max(0, 20 - punches.length);

    if (els.pcRemainingPill) {
      els.pcRemainingPill.textContent = `${remaining} / 20 lifetime punches left`;
    }

    const holesHtml = Array.from({ length: 20 }, (_, idx) => {
      const p = punches[idx];
      const slotNum = String(idx + 1).padStart(2, "0");
      if (p) {
        const lastAudit = p.audits && p.audits.length > 0 ? p.audits[p.audits.length - 1] : null;
        return `
          <button type="button" class="pc-hole is-punched" data-pc-jump="${escapeHtml(p.id)}" title="Jump to Punch #${slotNum}: ${escapeHtml(p.company)}">
            <span class="pc-hole-num">SLOT #${slotNum} &middot; ${escapeHtml(p.date || "")}</span>
            <span class="pc-hole-ticker">${escapeHtml(p.ticker || p.company)}</span>
            <span class="pc-hole-meta">${lastAudit ? escapeHtml(AUDIT_QUADRANTS[lastAudit.quadrant]?.label.split("+")[0] || "Audited") : escapeHtml(p.entryPrice || "Punched ✓")}</span>
          </button>
        `;
      }
      return `
        <button type="button" class="pc-hole" data-pc-empty="${slotNum}" title="Open lifetime slot #${slotNum}">
          <span class="pc-hole-num">SLOT #${slotNum}</span>
          <span class="pc-hole-empty-dot" aria-hidden="true"></span>
          <span class="mono-tag" style="text-align:center;">Open</span>
        </button>
      `;
    }).join("");

    let composerHtml = "";
    if (state.pcComposerMode === "punch") {
      const memos = state.memos || [];
      const activeMemo = memos.find((m) => m.id === state.pcSelectedMemoId) || memos[0] || null;
      const gate = evaluateMemoPunchGate(activeMemo);
      const todayIso = new Date().toISOString().slice(0, 10);

      composerHtml = `
        <div class="pc-composer" id="pc-punch-composer">
          <div class="pc-ticket-head">
            <div>
              <span class="mono-tag">BUFFETT SCARCITY GATE &middot; LIFETIME SLOT #${String(punches.length + 1).padStart(2, "0")}</span>
              <h3 class="pc-ticket-title">Pre-Mortem Gate: Punch From Saved Investment Memo</h3>
            </div>
            <button type="button" class="btn-outline btn-xs" id="pc-cancel-composer">Cancel</button>
          </div>
          ${
            memos.length === 0
              ? `<p class="dojo-pillar-desc">No Investment Memos drafted yet. Write your thesis &amp; Munger Pre-Mortem in the Workshop first.</p>`
              : `
            <div class="memo-grid-3">
              <label class="field-group">
                <span class="field-label">Select Investment Memo</span>
                <select id="pc-memo-select" class="cmp-select">
                  ${memos.map((m) => `<option value="${escapeHtml(m.id)}" ${activeMemo && m.id === activeMemo.id ? "selected" : ""}>${escapeHtml(m.company || "Untitled")}${m.ticker ? ` (${escapeHtml(m.ticker)})` : ""}</option>`).join("")}
                </select>
              </label>
              <label class="field-group">
                <span class="field-label">Entry Date</span>
                <input type="date" id="pc-entry-date" value="${todayIso}" />
              </label>
              <label class="field-group">
                <span class="field-label">Locked Entry Price / Valuation</span>
                <input type="text" id="pc-entry-price" value="${escapeHtml(activeMemo?.price || "")}" placeholder="e.g. $145/sh (13× OE)" />
              </label>
            </div>

            <ul class="pc-gate-list">
              ${gate.checks
                .map((c) => `<li class="${c.ok ? "is-ok" : "is-block"}">${c.ok ? "&#10003;" : "&#10007;"} ${escapeHtml(c.label)}</li>`)
                .join("")}
            </ul>

            <div class="pc-actions-bar">
              ${
                gate.ready && remaining > 0
                  ? `<button type="button" class="btn-primary btn-sm" id="pc-confirm-punch-btn">Stamp Lifetime Punch #${String(punches.length + 1).padStart(2, "0")} &rarr;</button>`
                  : `<button type="button" class="btn-outline btn-sm" id="pc-finish-memo-btn">Complete Gate in Investment Memo Builder &rarr;</button>`
              }
            </div>
          `
          }
        </div>
      `;
    } else if (state.pcComposerMode === "pass") {
      const todayIso = new Date().toISOString().slice(0, 10);
      composerHtml = `
        <div class="pc-composer" id="pc-pass-composer">
          <div class="pc-ticket-head">
            <div>
              <span class="mono-tag">TOO HARD PILE &amp; OMISSION LOG</span>
              <h3 class="pc-ticket-title">Log a Deliberate Pass (Track Errors of Omission Too)</h3>
            </div>
            <button type="button" class="btn-outline btn-xs" id="pc-cancel-composer">Cancel</button>
          </div>
          <div class="memo-grid-3">
            <label class="field-group">
              <span class="field-label">Company Name</span>
              <input type="text" id="pc-pass-company" placeholder="e.g. Costco Wholesale" />
            </label>
            <label class="field-group">
              <span class="field-label">Price Observed / Target Buy Price</span>
              <input type="text" id="pc-pass-price" placeholder="e.g. 42× OE · Target 22×" />
            </label>
            <label class="field-group">
              <span class="field-label">Primary Reason Passed</span>
              <select id="pc-pass-reason" class="cmp-select">
                <option value="Outside Circle of Competence">Outside Circle of Competence</option>
                <option value="Price Too High (No Margin of Safety)">Price Too High (No Margin of Safety)</option>
                <option value="Moat Unclear / Commodity Economics">Moat Unclear / Commodity Economics</option>
                <option value="Management / Governance Red Flag">Management / Governance Red Flag</option>
              </select>
            </label>
          </div>
          <label class="field-group memo-field-full" style="margin-top:10px;">
            <span class="field-label">Short Thesis Note (Date: ${todayIso})</span>
            <textarea id="pc-pass-note" rows="2" placeholder="Why did you say no—and what price or evidence would make you reconsider?"></textarea>
          </label>
          <div class="pc-actions-bar">
            <button type="button" class="btn-primary btn-sm" id="pc-confirm-pass-btn">Record in Too Hard / Watchlist Log</button>
          </div>
        </div>
      `;
    }

    const journalHtml =
      punches.length === 0
        ? `<div class="pc-journal-card"><p class="dojo-pillar-desc">No lifetime punches stamped yet—exactly how Buffett recommends starting. Finish a full thesis + Munger Pre-Mortem in the <strong>Investment Memo Builder</strong> (or click <em>Example: See's 1972</em> to test the gate), then punch Slot #01.</p></div>`
        : punches
            .map((p, idx) => {
              const audits = p.audits || [];
              const showAuditForm = state.pcOpenAuditId === p.id;
              return `
                <article class="pc-journal-card" id="pc-card-${escapeHtml(p.id)}">
                  <div class="pc-ticket-head" style="margin-bottom:10px;padding-bottom:10px;">
                    <div>
                      <span class="mono-tag">PUNCH #${String(idx + 1).padStart(2, "0")} &middot; LOCKED ${escapeHtml(p.date)}</span>
                      <h4 class="circle-sector-name" style="font-size:1.1rem;margin-top:2px;">${escapeHtml(p.company)}${p.ticker ? ` (${escapeHtml(p.ticker)})` : ""}</h4>
                    </div>
                    <div class="study-header-actions">
                      <button type="button" class="btn-outline btn-xs" data-pc-toggle-audit="${escapeHtml(p.id)}">${showAuditForm ? "Close Audit" : "+ Log Post-Mortem"}</button>
                      <button type="button" class="link-btn" data-pc-remove-punch="${escapeHtml(p.id)}" title="Remove punch">Remove</button>
                    </div>
                  </div>
                  <p class="dojo-pillar-desc" style="margin-bottom:6px;"><strong>Locked Entry:</strong> ${escapeHtml(p.entryPrice || "—")} &middot; <strong>Conservative IV:</strong> ${escapeHtml(p.iv || "—")} (${p.mos ?? 0}% MoS)</p>
                  <p class="dojo-pillar-desc" style="margin-bottom:6px;"><strong>Locked Thesis:</strong> ${escapeHtml(p.model || "—")}</p>
                  <p class="dojo-pillar-desc" style="margin-bottom:6px;"><strong>Locked Munger Pre-Mortem (${(p.biasNums || []).map((n) => `#${n}`).join(", ") || "None"}):</strong> ${escapeHtml(p.premortem || "—")}</p>

                  ${
                    audits.length > 0
                      ? `
                    <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
                      ${audits
                        .map((a) => {
                          const q = AUDIT_QUADRANTS[a.quadrant] || AUDIT_QUADRANTS["good-good"];
                          return `
                          <div style="padding:9px 11px;border-radius:var(--radius-sm);background:var(--bg-surface-alt);border:1px solid var(--border-hairline);">
                            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                              <span class="mono-tag">${escapeHtml(a.horizon)} AUDIT &middot; ${escapeHtml(a.date)}</span>
                              <span class="pc-audit-badge ${q.cls}">${escapeHtml(q.label)}</span>
                              ${a.biasNum ? `<span class="mono-tag">Bias #${a.biasNum}</span>` : ""}
                            </div>
                            <p class="dojo-pillar-desc" style="color:var(--ink-primary);">${escapeHtml(a.note)}</p>
                          </div>
                        `;
                        })
                        .join("")}
                    </div>
                  `
                      : ""
                  }

                  ${
                    showAuditForm
                      ? `
                    <div class="pc-audit-form">
                      <div class="memo-grid-3">
                        <label class="field-group">
                          <span class="field-label">Review Horizon</span>
                          <select id="pc-audit-horizon" class="cmp-select">
                            <option value="6-Month">6-Month Check-In</option>
                            <option value="1-Year">1-Year Audit</option>
                            <option value="3-Year">3-Year Audit</option>
                            <option value="5-Year">5-Year Audit</option>
                            <option value="Exit">Final Exit Post-Mortem</option>
                          </select>
                        </label>
                        <label class="field-group">
                          <span class="field-label">Process vs. Outcome</span>
                          <select id="pc-audit-quadrant" class="cmp-select">
                            <option value="good-good">Sound Process + Good Outcome</option>
                            <option value="good-bad">Sound Process + Unlucky Variance</option>
                            <option value="bad-good">Flawed Process + Lucky Bailout (!)</option>
                            <option value="bad-bad">Flawed Process + Permanent Loss</option>
                          </select>
                        </label>
                        <label class="field-group">
                          <span class="field-label">Munger Bias Spotted (Optional)</span>
                          <select id="pc-audit-bias" class="cmp-select">
                            <option value="">None / Rational Process</option>
                            ${MISJUDGMENT_25.map((b) => `<option value="${b.num}">#${b.num} ${escapeHtml(b.name)}</option>`).join("")}
                          </select>
                        </label>
                      </div>
                      <textarea id="pc-audit-note" rows="2" placeholder="Did unit economics match your original thesis? What disconfirming facts emerged?"></textarea>
                      <button type="button" class="btn-primary btn-xs" style="align-self:flex-start;" data-pc-save-audit="${escapeHtml(p.id)}">Save Post-Mortem Audit</button>
                    </div>
                  `
                      : ""
                  }
                </article>
              `;
            })
            .join("");

    const passesHtml =
      passes.length === 0
        ? `<div class="pc-pass-card"><p class="dojo-pillar-desc">No passes logged yet. Log companies you say <strong>No</strong> to so you can review potential Errors of Omission years later—just like Buffett did with Walmart and Costco.</p></div>`
        : passes
            .map(
              (pa) => `
            <article class="pc-pass-card">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:5px;">
                <div>
                  <span class="mono-tag">PASSED &middot; ${escapeHtml(pa.date)}</span>
                  <h4 class="circle-sector-name">${escapeHtml(pa.company)}</h4>
                </div>
                <button type="button" class="link-btn" data-pc-remove-pass="${escapeHtml(pa.id)}">Remove</button>
              </div>
              <p class="dojo-pillar-desc"><strong>Reason:</strong> ${escapeHtml(pa.reason)} &middot; <strong>Price/Target:</strong> ${escapeHtml(pa.price || "—")}</p>
              ${pa.note ? `<p class="dojo-pillar-desc" style="margin-top:4px;">${escapeHtml(pa.note)}</p>` : ""}
            </article>
          `
            )
            .join("");

    els.pcStage.innerHTML = `
      <div class="pc-ticket-card">
        <div class="pc-ticket-head">
          <div>
            <span class="mono-tag">WARREN BUFFETT'S LIFETIME TICKET &middot; ${punches.length} USED / ${remaining} REMAINING</span>
            <h3 class="pc-ticket-title">&ldquo;If you had a punch card with only 20 slots for a lifetime, you'd really think carefully.&rdquo;</h3>
          </div>
          <div class="study-header-actions">
            <button type="button" class="btn-primary btn-sm" id="pc-open-punch-btn" ${remaining === 0 ? "disabled" : ""}>+ Punch Slot (From Memo)</button>
            <button type="button" class="btn-outline btn-sm" id="pc-open-pass-btn">+ Log "Too Hard" Pass</button>
            <button type="button" class="btn-outline btn-sm" id="pc-goto-memo-btn">Write Thesis Memo &rarr;</button>
          </div>
        </div>
        <div class="pc-holes-grid">${holesHtml}</div>
      </div>

      ${composerHtml}

      <div class="pc-split-grid">
        <div>
          <h3 class="section-title" style="font-size:1.25rem;margin-bottom:12px;">Punched Positions &amp; Process Audits (${punches.length})</h3>
          ${journalHtml}
        </div>
        <div>
          <h3 class="section-title" style="font-size:1.25rem;margin-bottom:12px;">"Too Hard" Pile &amp; Omission Log (${passes.length})</h3>
          ${passesHtml}
        </div>
      </div>
    `;

    // Bind Punch Card events
    const openPunch = els.pcStage.querySelector("#pc-open-punch-btn");
    if (openPunch) {
      openPunch.addEventListener("click", () => {
        state.pcComposerMode = "punch";
        state.pcSelectedMemoId = state.activeMemoId || state.memos[0]?.id || null;
        renderPunchCard();
      });
    }
    const openPass = els.pcStage.querySelector("#pc-open-pass-btn");
    if (openPass) {
      openPass.addEventListener("click", () => {
        state.pcComposerMode = "pass";
        renderPunchCard();
      });
    }
    const gotoMemo = els.pcStage.querySelector("#pc-goto-memo-btn");
    if (gotoMemo) {
      gotoMemo.addEventListener("click", () => {
        setWorkshopTool("memo");
        setActiveSection("workshop");
      });
    }
    const cancelComp = els.pcStage.querySelector("#pc-cancel-composer");
    if (cancelComp) {
      cancelComp.addEventListener("click", () => {
        state.pcComposerMode = null;
        renderPunchCard();
      });
    }
    const memoSel = els.pcStage.querySelector("#pc-memo-select");
    if (memoSel) {
      memoSel.addEventListener("change", () => {
        state.pcSelectedMemoId = memoSel.value;
        renderPunchCard();
      });
    }
    const finishMemoBtn = els.pcStage.querySelector("#pc-finish-memo-btn");
    if (finishMemoBtn) {
      finishMemoBtn.addEventListener("click", () => {
        if (state.pcSelectedMemoId) state.activeMemoId = state.pcSelectedMemoId;
        renderMemoBuilder();
        setWorkshopTool("memo");
        setActiveSection("workshop");
      });
    }
    const confirmPunch = els.pcStage.querySelector("#pc-confirm-punch-btn");
    if (confirmPunch) {
      confirmPunch.addEventListener("click", () => {
        const activeMemo = state.memos.find((m) => m.id === state.pcSelectedMemoId) || state.memos[0];
        if (!activeMemo || punches.length >= 20) return;
        const entryDate = els.pcStage.querySelector("#pc-entry-date")?.value || new Date().toISOString().slice(0, 10);
        const entryPrice = els.pcStage.querySelector("#pc-entry-price")?.value || activeMemo.price || "";
        state.punchCard.punches.push({
          id: `punch-${Date.now()}`,
          memoId: activeMemo.id,
          company: activeMemo.company || "Untitled Company",
          ticker: activeMemo.ticker || "",
          date: entryDate,
          entryPrice: entryPrice.trim(),
          iv: activeMemo.iv || "",
          mos: Number(activeMemo.mos) || 0,
          model: activeMemo.model || "",
          moatNotes: activeMemo.moatNotes || "",
          biasNums: [...(activeMemo.biasNums || [])],
          premortem: activeMemo.premortem || "",
          audits: []
        });
        state.pcComposerMode = null;
        savePunchCard();
        markDecisionLogged();
        renderPunchCard();
        renderDojoScorecard();
        updateDailyTriggerUi();
      });
    }
    const confirmPass = els.pcStage.querySelector("#pc-confirm-pass-btn");
    if (confirmPass) {
      confirmPass.addEventListener("click", () => {
        const company = (els.pcStage.querySelector("#pc-pass-company")?.value || "").trim();
        if (!company) return;
        const price = (els.pcStage.querySelector("#pc-pass-price")?.value || "").trim();
        const reason = els.pcStage.querySelector("#pc-pass-reason")?.value || "Outside Circle of Competence";
        const note = (els.pcStage.querySelector("#pc-pass-note")?.value || "").trim();
        state.punchCard.passes.unshift({
          id: `pass-${Date.now()}`,
          company,
          price,
          reason,
          note,
          date: new Date().toISOString().slice(0, 10)
        });
        state.pcComposerMode = null;
        savePunchCard();
        markDecisionLogged();
        renderPunchCard();
        renderDojoScorecard();
        updateDailyTriggerUi();
      });
    }
    els.pcStage.querySelectorAll("[data-pc-empty]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pcComposerMode = "punch";
        state.pcSelectedMemoId = state.activeMemoId || state.memos[0]?.id || null;
        renderPunchCard();
      });
    });
    els.pcStage.querySelectorAll("[data-pc-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = els.pcStage.querySelector(`#pc-card-${CSS.escape(btn.dataset.pcJump)}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
    els.pcStage.querySelectorAll("[data-pc-toggle-audit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.dataset.pcToggleAudit;
        state.pcOpenAuditId = state.pcOpenAuditId === pid ? null : pid;
        renderPunchCard();
      });
    });
    els.pcStage.querySelectorAll("[data-pc-save-audit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.dataset.pcSaveAudit;
        const punch = state.punchCard.punches.find((p) => p.id === pid);
        if (!punch) return;
        const horizon = els.pcStage.querySelector("#pc-audit-horizon")?.value || "1-Year";
        const quadrant = els.pcStage.querySelector("#pc-audit-quadrant")?.value || "good-good";
        const biasNum = Number(els.pcStage.querySelector("#pc-audit-bias")?.value) || null;
        const note = (els.pcStage.querySelector("#pc-audit-note")?.value || "").trim();
        if (!note) return;
        punch.audits = punch.audits || [];
        punch.audits.push({
          id: `audit-${Date.now()}`,
          horizon,
          quadrant,
          biasNum,
          note,
          date: new Date().toISOString().slice(0, 10)
        });
        state.pcOpenAuditId = null;
        savePunchCard();
        markDecisionLogged();
        renderPunchCard();
      });
    });
    els.pcStage.querySelectorAll("[data-pc-remove-punch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.punchCard.punches = state.punchCard.punches.filter((p) => p.id !== btn.dataset.pcRemovePunch);
        savePunchCard();
        renderPunchCard();
        renderDojoScorecard();
      });
    });
    els.pcStage.querySelectorAll("[data-pc-remove-pass]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.punchCard.passes = state.punchCard.passes.filter((p) => p.id !== btn.dataset.pcRemovePass);
        savePunchCard();
        renderPunchCard();
        renderDojoScorecard();
      });
    });
  }

  function buildAnnualPartnerLetterMarkdown() {
    const year = new Date().getFullYear();
    const sc = computeDojoScorecard();
    const srs = getSrsSummary();
    const punches = state.punchCard.punches || [];
    const passes = state.punchCard.passes || [];
    const coreSectors = CIRCLE_SECTORS.filter((s) => state.circleMap[s.id]?.zone === "inside");
    const edgeSectors = CIRCLE_SECTORS.filter((s) => state.circleMap[s.id]?.zone === "edge");
    const tdSolved = Object.keys(state.tdResults || {}).length;

    const litList = typeof FINANCIAL_LITERACY !== "undefined" && Array.isArray(FINANCIAL_LITERACY.quiz) ? FINANCIAL_LITERACY.quiz : [];
    const litOk = litList.filter((q) => (state.litQuizAnswers || {})[q.id] === q.answer).length;
    const primerTotal = typeof PRIMER_SECTORS !== "undefined" && Array.isArray(PRIMER_SECTORS) ? PRIMER_SECTORS.length : 18;
    const primerStudied = state.studiedPrimers ? state.studiedPrimers.size : 0;
    const lines = [
      `# ${year} Annual Partner Letter — My Omaha Apprentice's Record`,
      ``,
      `*Generated ${new Date().toISOString().slice(0, 10)} from The Buffett & Munger Archive (Apprentice's Dojo)*`,
      ``,
      `---`,
      ``,
      `## I. The Inner Scorecard`,
      `- **Current Standing:** Tier ${sc.tier.level} — **${sc.tier.title}** (${sc.totalScore} / 100)`,
      `- **Blind 10-K Teardowns Completed:** ${tdSolved} / ${TEARDOWNS.length}`,
      `- **Capital Allocation Simulator Calls:** ${Object.keys(state.simAnswers || {}).length} / ${SIMULATOR.length}`,
      `- **SM-2 Mental Models Retained:** ${srs.retained} / ${srs.total} (Avg Ease: ${srs.avgEase})`,
      `- **Sector Primers Studied:** ${primerStudied} / ${primerTotal}`,
      `- **Financial Literacy Intuition Quiz:** ${litOk} / ${litList.length}`,
      `- **20-Slot Lifetime Punch Card:** ${punches.length} Punched · ${Math.max(0, 20 - punches.length)} Remaining`,
      ``,
      `## II. Circle of Competence Boundaries`,
      `### Proven Core (${coreSectors.length} Sectors)`,
      ...(coreSectors.length > 0
        ? coreSectors.map((s) => `- **${s.name}** — ${state.circleMap[s.id]?.proof || "Proof note pending"}`)
        : [`- *(No sectors formally claimed yet — discipline over overconfidence.)*`]),
      ``,
      `### Actively Studying (${edgeSectors.length} Sectors)`,
      ...(edgeSectors.length > 0
        ? edgeSectors.map((s) => `- **${s.name}** — ${state.circleMap[s.id]?.proof || "In research"}`)
        : [`- *(None logged)*`]),
      ``,
      `## III. 20-Slot Lifetime Punch Card & Process-vs-Outcome Audits`,
      ...(punches.length > 0
        ? punches.flatMap((p, i) => [
            `### Punch #${String(i + 1).padStart(2, "0")}: ${p.company}${p.ticker ? ` (${p.ticker})` : ""} — ${p.date}`,
            `- **Locked Entry:** ${p.entryPrice || "—"} | **Conservative IV:** ${p.iv || "—"} (${p.mos ?? 0}% MoS)`,
            `- **Business Model:** ${p.model || "—"}`,
            `- **Original Munger Pre-Mortem (${(p.biasNums || []).map((n) => `#${n}`).join(", ") || "—"}):** ${p.premortem || "—"}`,
            ...((p.audits || []).length > 0
              ? (p.audits || []).map(
                  (a) =>
                    `  - **${a.horizon} Audit (${a.date}) [${AUDIT_QUADRANTS[a.quadrant]?.label || a.quadrant}]:** ${a.note}`
                )
              : [`  - *Pending first 6-month / 1-year process audit.*`]),
            ``
          ])
        : [`- *Zero lifetime punches used this year — waiting patiently for a fat pitch inside the Circle of Competence.*`, ``]),
      `## IV. "Too Hard" Pile & Errors of Omission Audit (${passes.length} Logged Passes)`,
      ...(passes.length > 0
        ? passes.map((pa) => `- **${pa.company}** (${pa.date}) — *${pa.reason}* · Price/Target: ${pa.price || "—"} ${pa.note ? `· Note: ${pa.note}` : ""}`)
        : [`- *No passes logged yet.*`]),
      ``,
      `## V. Personal Study Reflections`,
      state.studyNotes && state.studyNotes.trim() ? state.studyNotes.trim() : "*Add personal reflections in the Personal Research Desk notebook.*",
      ``
    ];
    return lines.join("\n");
  }

  function exportAnnualPartnerLetter() {
    const year = new Date().getFullYear();
    const md = buildAnnualPartnerLetterMarkdown();
    triggerFileDownload(`omaha-annual-partner-letter-${year}.md`, md, "text/markdown;charset=utf-8");
    showDeskStatus(`Exported ${year} Annual Partner Letter (.md).`);
  }

  function printAnnualPartnerLetter() {
    const md = buildAnnualPartnerLetterMarkdown();
    const win = window.open("", "_blank", "noopener,noreferrer");
    if (!win) {
      exportAnnualPartnerLetter();
      return;
    }
    const htmlBody = escapeHtml(md).replace(/\n/g, "<br/>");
    win.document.write(
      `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Annual Partner Letter</title><style>body{font-family:Georgia,serif;max-width:760px;margin:36px auto;padding:0 24px;line-height:1.65;color:#1b1a17;}pre{white-space:pre-wrap;font-family:Georgia,serif;font-size:1rem;}</style></head><body><pre>${htmlBody}</pre><script>window.print();<\/script></body></html>`
    );
    win.document.close();
  }

  /* ========================================================================
     v24: SHARED SLIDE-OVER DOSSIER DRAWER (Mental Models & Berkshire Case Files)
     ======================================================================== */
  function openDossier(type, list, idx) {
    if (!els.dossierDrawer || !els.dossierBackdrop || !Array.isArray(list) || list.length === 0) return;
    closeDrawer();
    closeCommandPalette();
    state.dossierOpen = true;
    state.dossierType = type;
    state.dossierList = list;
    state.dossierIdx = Math.max(0, Math.min(idx, list.length - 1));
    els.dossierBackdrop.hidden = false;
    els.dossierDrawer.classList.add("open");
    els.dossierDrawer.setAttribute("aria-hidden", "false");
    renderDossier();
    if (els.dossierCloseBtn) els.dossierCloseBtn.focus();
  }

  function closeDossier() {
    if (!els.dossierDrawer || !els.dossierBackdrop) return;
    state.dossierOpen = false;
    els.dossierBackdrop.hidden = true;
    els.dossierDrawer.classList.remove("open");
    els.dossierDrawer.setAttribute("aria-hidden", "true");
  }

  function stepDossier(delta) {
    if (!state.dossierOpen || !state.dossierList.length) return;
    const n = state.dossierList.length;
    state.dossierIdx = (state.dossierIdx + delta + n) % n;
    renderDossier();
    if (els.dossierBody) els.dossierBody.scrollTop = 0;
  }

  function openModelDossier(modelId, list) {
    const pool = Array.isArray(list) && list.length > 0 ? list : MENTAL_MODELS;
    const idx = Math.max(0, pool.findIndex((m) => m.id === modelId));
    openDossier("model", pool, idx);
  }

  function openCaseDossier(caseId, list) {
    const pool = Array.isArray(list) && list.length > 0 ? list : getFilteredSortedCases();
    let idx = pool.findIndex((c) => c.id === caseId);
    if (idx === -1) {
      idx = Math.max(0, CASE_STUDIES.findIndex((c) => c.id === caseId));
      openDossier("case", CASE_STUDIES, idx);
      return;
    }
    openDossier("case", pool, idx);
  }

  function openPrimerDossier(sectorId, list) {
    const pool = Array.isArray(list) && list.length > 0 ? list : PRIMER_SECTORS;
    let idx = pool.findIndex((s) => s.id === sectorId);
    if (idx === -1) {
      idx = Math.max(0, PRIMER_SECTORS.findIndex((s) => s.id === sectorId));
      openDossier("primer", PRIMER_SECTORS, idx);
      return;
    }
    openDossier("primer", pool, idx);
  }

  function renderDossier() {
    if (!els.dossierBody || !state.dossierList.length) return;
    const item = state.dossierList[state.dossierIdx];
    if (!item) return;

    if (els.dossierCounter) {
      els.dossierCounter.textContent = `${state.dossierIdx + 1} / ${state.dossierList.length}`;
    }

    if (state.dossierType === "model") {
      const m = item;
      const numStr = String(m.num).padStart(2, "0");
      const isStudied = state.studiedModels.has(m.id);
      const linkedCase = m.relatedCaseId ? CASE_STUDIES.find((c) => c.id === m.relatedCaseId) : null;
      const linkedLetter = m.relatedLetterId ? allItemsById.get(m.relatedLetterId) : null;
      const letterUrl = linkedLetter ? (linkedLetter.sourceUrl || linkedLetter.url || "") : "";
      const peerModels = MENTAL_MODELS.filter((x) => x.discipline === m.discipline && x.id !== m.id).slice(0, 4);

      if (els.dossierEyebrow) {
        els.dossierEyebrow.textContent = `MODEL #${numStr} · ${m.disciplineLabel.toUpperCase()}`;
      }

      els.dossierBody.innerHTML = `
        <div class="dossier-meta-row">
          <span class="mm-disc-pill disc-${escapeHtml(m.discipline)}">${escapeHtml(m.disciplineLabel)}</span>
          <span class="mm-origin">${escapeHtml(m.origin)}</span>
        </div>
        <h2 class="dossier-title">${escapeHtml(m.name)}</h2>
        <p class="dossier-tagline">${escapeHtml(m.tagline)}</p>

        <div class="dossier-actions-row">
          <button type="button" class="btn-outline btn-sm dossier-studied-btn ${isStudied ? "is-studied" : ""}" id="dossier-toggle-studied">
            ${isStudied ? "&#10003; Studied" : "Mark as Studied"}
          </button>
          <button type="button" class="btn-outline btn-sm" id="dossier-quiz-model">Quiz Me on Models &rarr;</button>
          ${linkedCase ? `<button type="button" class="btn-outline btn-sm" data-dossier-case="${escapeHtml(linkedCase.id)}">Case: ${escapeHtml(linkedCase.company)} &rarr;</button>` : ""}
          ${letterUrl ? `<a href="${escapeHtml(letterUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm">${escapeHtml(linkedLetter.year)} Letter &#8599;</a>` : ""}
        </div>

        <div class="dossier-section-card">
          <span class="dossier-label">Core Principle</span>
          <p class="dossier-prose">${escapeHtml(m.explanation)}</p>
        </div>

        <div class="dossier-section-card is-everyday">
          <span class="dossier-label">Everyday World Example</span>
          <p class="dossier-prose">${escapeHtml(m.everydayExample)}</p>
        </div>

        <div class="dossier-section-card is-investing">
          <span class="dossier-label">Berkshire &amp; Investing Example</span>
          <p class="dossier-prose">${escapeHtml(m.investingExample)}</p>
        </div>

        <div class="dossier-section-card is-warning">
          <span class="dossier-label">Where It Fails &middot; Munger Inversion Trap</span>
          <p class="dossier-prose">${escapeHtml(m.inversionWarning)}</p>
        </div>

        ${
          peerModels.length > 0
            ? `<div class="dossier-section-card">
                <span class="dossier-label">Related Models in ${escapeHtml(m.disciplineLabel)}</span>
                <div class="dossier-related-chips">
                  ${peerModels
                    .map(
                      (pm) =>
                        `<button type="button" class="dossier-related-chip" data-dossier-model="${escapeHtml(pm.id)}">#${String(pm.num).padStart(2, "0")} ${escapeHtml(pm.name)}</button>`
                    )
                    .join("")}
                </div>
              </div>`
            : ""
        }
      `;

      const studiedBtn = els.dossierBody.querySelector("#dossier-toggle-studied");
      if (studiedBtn) {
        studiedBtn.addEventListener("click", () => {
          if (state.studiedModels.has(m.id)) {
            state.studiedModels.delete(m.id);
          } else {
            state.studiedModels.add(m.id);
            recordPracticeRep(1);
          }
          saveStudiedModels();
          renderMentalModels();
          renderDossier();
        });
      }

      const quizBtn = els.dossierBody.querySelector("#dossier-quiz-model");
      if (quizBtn) {
        quizBtn.addEventListener("click", () => {
          closeDossier();
          state.fcDeck = "model";
          state.fcMode = "quiz";
          if (els.fcDeckPills) {
            els.fcDeckPills.querySelectorAll("[data-fc-deck]").forEach((b) => b.classList.toggle("active", b.dataset.fcDeck === "model"));
          }
          if (els.fcModeToggle) {
            els.fcModeToggle.querySelectorAll("[data-fc-mode]").forEach((b) => b.classList.toggle("active", b.dataset.fcMode === "quiz"));
          }
          rebuildFlashcardOrder(true);
          renderFlashcards();
          setWorkshopTool("flashcards");
          setActiveSection("workshop");
        });
      }

      els.dossierBody.querySelectorAll("[data-dossier-case]").forEach((btn) => {
        btn.addEventListener("click", () => openCaseDossier(btn.dataset.dossierCase));
      });
      els.dossierBody.querySelectorAll("[data-dossier-model]").forEach((btn) => {
        btn.addEventListener("click", () => openModelDossier(btn.dataset.dossierModel));
      });
    } else if (state.dossierType === "case") {
      const cs = item;
      const yearDisplay = cs.secondaryYear ? `${cs.year} / ${cs.secondaryYear}` : String(cs.year);
      const pillCls = cs.archetype === "mistake" ? "is-mistake" : cs.archetype === "omission" ? "is-omission" : "";
      const simMatch = SIMULATOR.find((s) => s.relatedCaseId === cs.id) || null;
      const linkedModels = MENTAL_MODELS.filter((m) => m.relatedCaseId === cs.id);

      if (els.dossierEyebrow) {
        els.dossierEyebrow.textContent = `BERKSHIRE CASE FILE · ${yearDisplay}`;
      }

      els.dossierBody.innerHTML = `
        <div class="dossier-meta-row">
          <span class="cases-arch-pill ${pillCls}">${escapeHtml(cs.archetypeLabel)}</span>
          ${cs.costTag ? `<span class="case-cost-pill ${cs.archetype === "omission" ? "omission" : "mistake"}">${escapeHtml(cs.costTag)}</span>` : ""}
        </div>
        <h2 class="dossier-title">${escapeHtml(cs.company)}</h2>
        <p class="dossier-tagline">${escapeHtml(cs.capitalContext)}</p>

        <div class="dossier-actions-row">
          <button type="button" class="btn-primary btn-sm" id="dossier-decide-blind">
            ${simMatch ? "Decide Blind in Buffett's Chair →" : "Practice in Buffett's Chair →"}
          </button>
          <button type="button" class="btn-outline btn-sm" id="dossier-jump-year">Jump Year Rail to ${cs.year} &#8599;</button>
          <a href="${escapeHtml(cs.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm">${escapeHtml(cs.sourceLabel)} &#8599;</a>
        </div>

        <div class="dossier-section-card is-investing">
          <span class="dossier-label">Business Economics &amp; Moat Analysis</span>
          <p class="dossier-prose">${escapeHtml(cs.economics)}</p>
        </div>

        <div class="dossier-section-card ${cs.archetype === "mistake" ? "is-warning" : "is-everyday"}">
          <span class="dossier-label">${cs.archetype === "mistake" ? "Mistake Post-Mortem &amp; Lesson" : cs.archetype === "omission" ? "Error of Omission Lesson" : "Timeless Omaha Lesson"}</span>
          <p class="dossier-prose">${escapeHtml(cs.lesson)}</p>
        </div>

        ${
          linkedModels.length > 0
            ? `<div class="dossier-section-card">
                <span class="dossier-label">Mental Models Illustrated by ${escapeHtml(cs.company)}</span>
                <div class="dossier-related-chips">
                  ${linkedModels
                    .map(
                      (m) =>
                        `<button type="button" class="dossier-related-chip" data-dossier-model="${escapeHtml(m.id)}">#${String(m.num).padStart(2, "0")} ${escapeHtml(m.name)}</button>`
                    )
                    .join("")}
                </div>
              </div>`
            : ""
        }
      `;

      const blindBtn = els.dossierBody.querySelector("#dossier-decide-blind");
      if (blindBtn) {
        blindBtn.addEventListener("click", () => {
          closeDossier();
          if (simMatch) state.activeSimId = simMatch.id;
          setCasesSubTab("simulator");
          setActiveSection("cases");
          renderSimulator();
        });
      }

      const yrBtn = els.dossierBody.querySelector("#dossier-jump-year");
      if (yrBtn) {
        yrBtn.addEventListener("click", () => {
          closeDossier();
          setSelectedYear(cs.year);
          if (els.yearBanner && !els.yearBanner.hidden) {
            els.yearBanner.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      }

      els.dossierBody.querySelectorAll("[data-dossier-model]").forEach((btn) => {
        btn.addEventListener("click", () => openModelDossier(btn.dataset.dossierModel));
      });
    } else if (state.dossierType === "primer") {
      const sec = item;
      const isStudied = state.studiedPrimers.has(sec.id);
      const linkedCases = (sec.relatedCaseIds || [])
        .map((id) => CASE_STUDIES.find((c) => c.id === id))
        .filter(Boolean);
      const linkedModels = (sec.relatedModelIds || [])
        .map((id) => MENTAL_MODELS.find((m) => m.id === id))
        .filter(Boolean);
      const peerSectors = PRIMER_SECTORS.filter((x) => x.category === sec.category && x.id !== sec.id);
      const circleSec = sec.circleSectorId ? CIRCLE_SECTORS.find((c) => c.id === sec.circleSectorId) : null;
      const circleZone = circleSec ? (state.circleMap[circleSec.id]?.zone || "toohard") : "toohard";
      const econ = sec.economics || null;

      if (els.dossierEyebrow) {
        els.dossierEyebrow.textContent = `${sec.code} · ${sec.categoryLabel.toUpperCase()}`;
      }

      const primersListHtml = (sec.primers || [])
        .map(
          (p) => `
            <a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer" class="primer-source-row">
              <div class="primer-source-top">
                <span class="primer-fmt-badge fmt-${escapeHtml(String(p.format || "GUIDE").toLowerCase())}">${escapeHtml(p.format || "GUIDE")}</span>
                <span class="primer-source-meta">${escapeHtml(p.author)} &middot; ${escapeHtml(p.year)}</span>
                <span class="primer-source-ext" aria-hidden="true">Open &#8599;</span>
              </div>
              <div class="primer-source-title">${escapeHtml(p.title)}</div>
              <p class="primer-source-takeaway">${escapeHtml(p.takeaway)}</p>
            </a>
          `
        )
        .join("");

      const kpiHtml = (sec.keyMetrics || [])
        .map(
          (k) => `
            <div class="primer-kpi-row">
              <div class="primer-kpi-head">
                <strong class="primer-kpi-name">${escapeHtml(k.name)}</strong>
                <span class="primer-kpi-bench">${escapeHtml(k.benchmark)}</span>
              </div>
              <p class="primer-kpi-plain">${escapeHtml(k.plain)}</p>
            </div>
          `
        )
        .join("");

      const moatHtml = (sec.moatDrivers || [])
        .map((b) => `<li>${escapeHtml(b)}</li>`)
        .join("");

      const trapsHtml = (sec.capitalDestroyers || [])
        .map((b) => `<li>${escapeHtml(b)}</li>`)
        .join("");

      const econStripHtml = econ
        ? `
          <div class="dossier-econ-strip" aria-label="Sector unit economics snapshot">
            <div class="dossier-econ-stat">
              <span class="dossier-econ-lbl">Operating Margin</span>
              <strong class="dossier-econ-val">${escapeHtml(econ.opMargin)}</strong>
            </div>
            <div class="dossier-econ-stat">
              <span class="dossier-econ-lbl">CapEx Intensity</span>
              <strong class="dossier-econ-val">${escapeHtml(econ.capexLevel)}</strong>
            </div>
            <div class="dossier-econ-stat">
              <span class="dossier-econ-lbl">Typical ROIC</span>
              <strong class="dossier-econ-val">${escapeHtml(econ.roic)}</strong>
            </div>
            <div class="dossier-econ-stat">
              <span class="dossier-econ-lbl">Key Multiple</span>
              <strong class="dossier-econ-val">${escapeHtml(econ.primaryMultiple)}</strong>
            </div>
            <div class="dossier-econ-stat">
              <span class="dossier-econ-lbl">Omaha Verdict</span>
              <strong class="dossier-econ-val">${escapeHtml(econ.omahaVerdict)}</strong>
            </div>
          </div>
        `
        : "";

      const circleStripHtml = circleSec
        ? `
          <div class="dossier-circle-strip" id="dossier-circle-strip">
            <div class="dossier-circle-head">
              <span class="dossier-label" style="margin-bottom:0;">Circle of Competence &middot; ${escapeHtml(circleSec.name)}</span>
              <span class="dossier-circle-sync-note">Syncs live with Dojo Atlas</span>
            </div>
            <div class="circle-zone-btns" role="group" aria-label="Classify ${escapeHtml(circleSec.name)} in your Circle of Competence">
              <button type="button" class="circle-zone-btn ${circleZone === "inside" ? "active-inside" : ""}" data-dossier-circle-zone="inside">Inside Core</button>
              <button type="button" class="circle-zone-btn ${circleZone === "edge" ? "active-edge" : ""}" data-dossier-circle-zone="edge">Studying</button>
              <button type="button" class="circle-zone-btn ${circleZone === "toohard" ? "active-toohard" : ""}" data-dossier-circle-zone="toohard">Too Hard</button>
            </div>
          </div>
        `
        : "";

      els.dossierBody.innerHTML = `
        <div class="dossier-meta-row">
          <span class="primer-cat-pill cat-${escapeHtml(sec.category)}">${escapeHtml(sec.categoryLabel)}</span>
          <span class="primer-arch-pill">${escapeHtml(sec.archetype)}</span>
          <span class="mm-origin">${escapeHtml(sec.gics)}</span>
        </div>
        <h2 class="dossier-title">${escapeHtml(sec.name)}</h2>
        <p class="dossier-tagline">${escapeHtml(sec.oneLiner)}</p>

        <div class="primer-company-chips" aria-label="Representative sector companies">
          ${(sec.representativeCompanies || [])
            .map((c) => `<span class="primer-company-chip">${escapeHtml(c)}</span>`)
            .join("")}
        </div>

        <div class="dossier-actions-row">
          <button type="button" class="btn-outline btn-sm dossier-studied-btn ${isStudied ? "is-studied" : ""}" id="dossier-primer-studied">
            ${isStudied ? "&#10003; Studied Sector" : "Mark Sector Studied"}
          </button>
          <button type="button" class="btn-outline btn-sm" id="dossier-primer-circle">Map in Circle Atlas &rarr;</button>
          <button type="button" class="btn-outline btn-sm" id="dossier-primer-literacy">Financial Literacy 101 &rarr;</button>
        </div>

        ${circleStripHtml}
        ${econStripHtml}

        <div class="dossier-section-card">
          <span class="dossier-label">How This Sector Makes Money (Plain English)</span>
          <p class="dossier-prose">${escapeHtml(sec.howItMakesMoney)}</p>
        </div>

        <div class="dossier-section-card is-primers-box">
          <span class="dossier-label">Canonical Published Primers &middot; ${(sec.primers || []).length} Verified Open-Access Sources</span>
          <div class="primer-sources-list">${primersListHtml}</div>
        </div>

        <div class="dossier-section-card">
          <span class="dossier-label">5 Must-Watch Sector KPIs &amp; Unit Economics</span>
          <div class="primer-kpi-list">${kpiHtml}</div>
        </div>

        <div class="dossier-section-card is-investing">
          <span class="dossier-label">What Builds a Durable Moat</span>
          <ul class="primer-bullet-list">${moatHtml}</ul>
        </div>

        <div class="dossier-section-card is-warning">
          <span class="dossier-label">How Capital Gets Destroyed &middot; Munger Inversion Traps</span>
          <ul class="primer-bullet-list">${trapsHtml}</ul>
        </div>

        <div class="dossier-section-card is-everyday">
          <span class="dossier-label">Buffett &amp; Munger's Omaha Verdict</span>
          <p class="dossier-prose">${escapeHtml(sec.buffettMungerLens)}</p>
          ${
            linkedCases.length > 0 || linkedModels.length > 0
              ? `<div class="dossier-related-chips" style="margin-top:12px;">
                  ${linkedCases
                    .map(
                      (cs) =>
                        `<button type="button" class="dossier-related-chip" data-dossier-case="${escapeHtml(cs.id)}">Case: ${escapeHtml(cs.company)}</button>`
                    )
                    .join("")}
                  ${linkedModels
                    .map(
                      (m) =>
                        `<button type="button" class="dossier-related-chip" data-dossier-model="${escapeHtml(m.id)}">#${String(m.num).padStart(2, "0")} ${escapeHtml(m.name)}</button>`
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>

        ${
          peerSectors.length > 0
            ? `<div class="dossier-section-card">
                <span class="dossier-label">Related Sectors in ${escapeHtml(sec.categoryLabel)}</span>
                <div class="dossier-related-chips">
                  ${peerSectors
                    .map(
                      (ps) =>
                        `<button type="button" class="dossier-related-chip" data-dossier-primer="${escapeHtml(ps.id)}">${escapeHtml(ps.code)} ${escapeHtml(ps.name)}</button>`
                    )
                    .join("")}
                </div>
              </div>`
            : ""
        }
      `;

      const studiedBtn = els.dossierBody.querySelector("#dossier-primer-studied");
      if (studiedBtn) {
        studiedBtn.addEventListener("click", () => {
          if (state.studiedPrimers.has(sec.id)) {
            state.studiedPrimers.delete(sec.id);
          } else {
            state.studiedPrimers.add(sec.id);
            recordPracticeRep(1);
          }
          saveStudiedPrimers();
          renderSectorPrimers();
          renderCircleOfCompetence();
          renderDojoScorecard();
          updateDailyTriggerUi();
          renderDossier();
        });
      }

      if (circleSec) {
        els.dossierBody.querySelectorAll("[data-dossier-circle-zone]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const zone = btn.dataset.dossierCircleZone;
            const prevProof = state.circleMap[circleSec.id]?.proof || "";
            state.circleMap[circleSec.id] = { zone, proof: prevProof };
            saveCircleMap();
            renderCircleOfCompetence();
            renderDojoScorecard();
            updateDailyTriggerUi();
            renderSectorPrimers();
            renderDossier();
          });
        });
      }

      const circleBtn = els.dossierBody.querySelector("#dossier-primer-circle");
      if (circleBtn) {
        circleBtn.addEventListener("click", () => {
          closeDossier();
          state.dojoSubTab = "scorecard";
          state.circleSubTab = "atlas";
          setActiveSection("study");
          const heading = document.getElementById("dojo-circle-heading");
          if (heading) heading.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }

      const litBtn = els.dossierBody.querySelector("#dossier-primer-literacy");
      if (litBtn) {
        litBtn.addEventListener("click", () => {
          closeDossier();
          state.literacySubTab = "simulator";
          setActiveSection("literacy");
        });
      }

      els.dossierBody.querySelectorAll("[data-dossier-case]").forEach((btn) => {
        btn.addEventListener("click", () => openCaseDossier(btn.dataset.dossierCase));
      });
      els.dossierBody.querySelectorAll("[data-dossier-model]").forEach((btn) => {
        btn.addEventListener("click", () => openModelDossier(btn.dataset.dossierModel));
      });
      els.dossierBody.querySelectorAll("[data-dossier-primer]").forEach((btn) => {
        btn.addEventListener("click", () => openPrimerDossier(btn.dataset.dossierPrimer));
      });
    }
  }

  /* ========================================================================
     v23/v24: 60 MULTIDISCIPLINARY MENTAL MODELS + 4 SUPERINVESTOR MASTERY FRONTIERS
     ======================================================================== */

  /* --- 1. 60 Multidisciplinary Mental Models Atlas (Index Grid + Full Cards + Dossier Drawer) --- */
  function renderMentalModels() {
    if (!els.mmGrid || MENTAL_MODELS.length === 0) return;
    const q = (state.mmSearchQuery || "").trim().toLowerCase();
    const filtered = MENTAL_MODELS.filter((m) => {
      if (state.mmDiscipline !== "all" && m.discipline !== state.mmDiscipline) return false;
      if (!q) return true;
      const hay = `${m.name} ${m.disciplineLabel} ${m.origin} ${m.tagline} ${m.explanation} ${m.everydayExample} ${m.investingExample} ${m.inversionWarning}`.toLowerCase();
      return hay.includes(q);
    });

    if (els.mmCountPill) {
      els.mmCountPill.textContent = `Showing ${filtered.length} of ${MENTAL_MODELS.length} models`;
    }
    if (els.mmStudiedPill) {
      els.mmStudiedPill.textContent = `${state.studiedModels.size} / ${MENTAL_MODELS.length} studied`;
    }

    const isIndex = state.mmDensity === "index" || state.mmDensity === "compact";
    els.mmGrid.classList.toggle("is-index", isIndex);
    els.mmGrid.classList.toggle("is-compact", state.mmDensity === "compact");

    if (filtered.length === 0) {
      els.mmGrid.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;">
          <h3>No mental models match "${escapeHtml(state.mmSearchQuery)}"</h3>
          <p>Try searching "Inversion", "Kelly", "Red Queen", "Float", "See's", or select All 60 disciplines.</p>
        </div>
      `;
      return;
    }

    if (isIndex) {
      els.mmGrid.innerHTML = filtered
        .map((m) => {
          const numStr = String(m.num).padStart(2, "0");
          const studied = state.studiedModels.has(m.id);
          return `
            <button type="button" class="mm-index-card ${studied ? "is-studied" : ""}" data-mm-open="${escapeHtml(m.id)}" aria-label="Open dossier for ${escapeHtml(m.name)}">
              <div class="mm-index-top">
                <span class="mm-index-disc">
                  <span class="mm-disc-dot disc-${escapeHtml(m.discipline)}" aria-hidden="true"></span>
                  #${numStr} &middot; ${escapeHtml(m.disciplineLabel)}
                </span>
                ${studied ? `<span class="mm-index-check" title="Studied">&#10003;</span>` : `<span class="mm-index-num">&rarr;</span>`}
              </div>
              <h3 class="mm-index-title">${escapeHtml(m.name)}</h3>
              <p class="mm-index-essence">${escapeHtml(m.tagline)}</p>
            </button>
          `;
        })
        .join("");

      els.mmGrid.querySelectorAll("[data-mm-open]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openModelDossier(btn.dataset.mmOpen, filtered);
        });
      });
      return;
    }

    els.mmGrid.innerHTML = filtered
      .map((m) => {
        const numStr = String(m.num).padStart(2, "0");
        const studied = state.studiedModels.has(m.id);
        const linkedCase = m.relatedCaseId ? CASE_STUDIES.find((c) => c.id === m.relatedCaseId) : null;
        const linkedLetter = m.relatedLetterId ? allItemsById.get(m.relatedLetterId) : null;
        const letterUrl = linkedLetter ? (linkedLetter.sourceUrl || linkedLetter.url || "") : "";
        return `
          <article class="mm-card" data-mm-card="${escapeHtml(m.id)}">
            <div class="mm-card-top">
              <span class="mm-disc-pill disc-${escapeHtml(m.discipline)}">#${numStr} &middot; ${escapeHtml(m.disciplineLabel)}${studied ? " · ✓" : ""}</span>
              <span class="mm-origin">${escapeHtml(m.origin)}</span>
            </div>
            <h3 class="mm-title">${escapeHtml(m.name)}</h3>
            <p class="mm-tagline">${escapeHtml(m.tagline)}</p>
            <p class="mm-explanation">${escapeHtml(m.explanation)}</p>
            <div class="mm-example-grid">
              <div class="mm-example-box is-everyday">
                <span class="mm-example-label">Everyday Example</span>
                <p>${escapeHtml(m.everydayExample)}</p>
              </div>
              <div class="mm-example-box is-investing">
                <span class="mm-example-label">Berkshire / Investing Example</span>
                <p>${escapeHtml(m.investingExample)}</p>
              </div>
            </div>
            <div class="mm-inversion-box">
              <strong>Inversion / Misuse Trap:</strong> ${escapeHtml(m.inversionWarning)}
            </div>
            <div class="mm-card-footer">
              <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                <button type="button" class="btn-outline btn-xs" data-mm-open="${escapeHtml(m.id)}">Open Dossier &rarr;</button>
                ${
                  linkedCase
                    ? `<button type="button" class="link-btn" data-mm-case="${escapeHtml(linkedCase.id)}">Case: ${escapeHtml(linkedCase.company)} &rarr;</button>`
                    : ""
                }
              </div>
              ${
                letterUrl
                  ? `<a href="${escapeHtml(letterUrl)}" target="_blank" rel="noopener noreferrer" class="card-action">${escapeHtml(linkedLetter.year)} Letter &#8599;</a>`
                  : ""
              }
            </div>
          </article>
        `;
      })
      .join("");

    els.mmGrid.querySelectorAll("[data-mm-open]").forEach((btn) => {
      btn.addEventListener("click", () => openModelDossier(btn.dataset.mmOpen, filtered));
    });

    els.mmGrid.querySelectorAll("[data-mm-case]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cs = CASE_STUDIES.find((c) => c.id === btn.dataset.mmCase);
        if (cs) {
          setCasesSubTab("cases");
          setActiveSection("cases");
          openCaseDossier(cs.id);
        }
      });
    });
  }

  /* --- 2. 500-Pages-a-Day 10-K Reading Log & Personal Commonplace Book --- */
  function setCircleSubTab(tab) {
    state.circleSubTab = tab === "reading-log" ? "reading-log" : "atlas";
    if (els.circleLogToggle) {
      els.circleLogToggle.querySelectorAll("[data-circle-tab]").forEach((b) => {
        b.classList.toggle("active", b.dataset.circleTab === state.circleSubTab);
      });
    }
    if (els.dojoCircleStage) els.dojoCircleStage.hidden = state.circleSubTab !== "atlas";
    if (els.dojoReadingLogStage) els.dojoReadingLogStage.hidden = state.circleSubTab !== "reading-log";
    if (els.dojoCircleHeading) {
      els.dojoCircleHeading.textContent =
        state.circleSubTab === "reading-log"
          ? "10-K Reading Log & Personal Commonplace Book"
          : "Interactive Circle of Competence Atlas";
    }
    if (state.circleSubTab === "reading-log") {
      renderReadingLog();
    } else {
      renderCircleOfCompetence();
    }
  }

  function renderReadingLog() {
    if (!els.dojoReadingLogStage) return;
    const logs = state.readingLog || [];
    const totalPages = logs.reduce((acc, l) => acc + (Number(l.pages) || 0), 0);
    const uniqueSectors = new Set(logs.map((l) => l.sectorId).filter(Boolean)).size;
    const milestonePct = Math.min(100, Math.round((logs.length / 50) * 100));

    els.dojoReadingLogStage.innerHTML = `
      <div class="srs-telemetry-grid">
        <div class="srs-kpi-card"><span class="srs-kpi-val">${logs.length}</span><span class="srs-kpi-lbl">10-Ks / Annual Reports Read</span></div>
        <div class="srs-kpi-card"><span class="srs-kpi-val">${totalPages.toLocaleString("en-US")}</span><span class="srs-kpi-lbl">Total Pages Studied</span></div>
        <div class="srs-kpi-card"><span class="srs-kpi-val">${uniqueSectors} / 18</span><span class="srs-kpi-lbl">Circle Sectors Backed by 10-Ks</span></div>
        <div class="srs-kpi-card"><span class="srs-kpi-val">${milestonePct}%</span><span class="srs-kpi-lbl">Buffett 50-Report Milestone</span></div>
      </div>

      <div class="rlog-layout">
        <form class="rlog-form-card" id="rlog-form">
          <span class="mono-tag">BUFFETT'S 500-PAGES-A-DAY HABIT &middot; AUDITED PROOF OF EDGE</span>
          <h4 class="sim-stage-title" style="margin:6px 0 12px;font-size:1.18rem;">Log a 10-K, Annual Report or Commonplace Excerpt</h4>
          <div class="memo-grid-2">
            <label class="field-group">
              <span class="field-label">Company / Source</span>
              <input type="text" id="rlog-company" placeholder="e.g. Costco Wholesale, Coca-Cola" required />
            </label>
            <label class="field-group">
              <span class="field-label">Filing Year / Doc</span>
              <input type="text" id="rlog-year" placeholder="e.g. FY 2025 10-K" value="FY 2025 10-K" />
            </label>
          </div>
          <div class="memo-grid-2" style="margin-top:10px;">
            <label class="field-group">
              <span class="field-label">Circle of Competence Sector</span>
              <select id="rlog-sector" class="cmp-select">
                ${CIRCLE_SECTORS.map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)}</option>`).join("")}
              </select>
            </label>
            <label class="field-group">
              <span class="field-label">Pages Read</span>
              <input type="number" id="rlog-pages" min="1" max="1000" value="110" />
            </label>
          </div>
          <label class="field-group" style="margin-top:10px;">
            <span class="field-label">Key Unit-Economics Takeaway (What did you learn?)</span>
            <textarea id="rlog-takeaway" rows="2" placeholder="e.g. Membership renewal rate hit 92.9% in US/Canada; merchandise margin capped near 11%..."></textarea>
          </label>
          <label class="field-group" style="margin-top:10px;">
            <span class="field-label">Commonplace Book Quote / Footnote Excerpt (Optional)</span>
            <textarea id="rlog-quote" rows="2" placeholder="Paste a timeless sentence from the CEO letter or a suspicious footnote worth remembering..."></textarea>
          </label>
          <div class="pc-actions-bar">
            <button type="submit" class="btn-primary btn-sm">+ Log 10-K &amp; Update Circle Proof</button>
          </div>
        </form>

        <div class="rlog-feed-card">
          <div class="pc-ticket-head" style="margin-bottom:12px;">
            <div>
              <span class="mono-tag">COMMONPLACE ARCHIVE &amp; SECTOR PROOF</span>
              <h4 class="sim-stage-title" style="margin:4px 0 0;font-size:1.15rem;">Your Reading Ledger (${logs.length})</h4>
            </div>
          </div>
          ${
            logs.length === 0
              ? `<p class="dojo-pillar-desc">No annual reports logged yet. Buffett's rule: before claiming any sector inside your Circle of Competence, read 10-Ks for the leader <em>and</em> its top two competitors. Every entry logged here automatically stamps proof badges onto your Circle Atlas.</p>`
              : logs
                  .map((item) => {
                    const sec = CIRCLE_SECTORS.find((s) => s.id === item.sectorId);
                    return `
                      <article class="rlog-entry-card">
                        <div class="circle-sector-top">
                          <div>
                            <strong>${escapeHtml(item.company)}</strong> <span class="mono-tag">${escapeHtml(item.docYear)}</span>
                          </div>
                          <button type="button" class="link-btn" data-rlog-del="${escapeHtml(item.id)}">Remove</button>
                        </div>
                        <div class="mono-tag" style="margin-top:5px;">${escapeHtml(sec ? sec.name : "General")} &middot; ${Number(item.pages) || 0} pages &middot; ${escapeHtml(item.date || "")}</div>
                        ${item.takeaway ? `<p class="dojo-pillar-desc" style="margin-top:7px;color:var(--ink-primary);">${escapeHtml(item.takeaway)}</p>` : ""}
                        ${item.quote ? `<blockquote class="rlog-quote-excerpt">&ldquo;${escapeHtml(item.quote)}&rdquo;</blockquote>` : ""}
                      </article>
                    `;
                  })
                  .join("")
          }
        </div>
      </div>
    `;

    const form = els.dojoReadingLogStage.querySelector("#rlog-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const company = (els.dojoReadingLogStage.querySelector("#rlog-company")?.value || "").trim();
        if (!company) return;
        const docYear = (els.dojoReadingLogStage.querySelector("#rlog-year")?.value || "10-K").trim();
        const sectorId = els.dojoReadingLogStage.querySelector("#rlog-sector")?.value || CIRCLE_SECTORS[0]?.id || "";
        const pages = Math.max(1, Number(els.dojoReadingLogStage.querySelector("#rlog-pages")?.value) || 80);
        const takeaway = (els.dojoReadingLogStage.querySelector("#rlog-takeaway")?.value || "").trim();
        const quote = (els.dojoReadingLogStage.querySelector("#rlog-quote")?.value || "").trim();

        state.readingLog.unshift({
          id: `rlog-${Date.now()}`,
          company,
          docYear,
          sectorId,
          pages,
          takeaway,
          quote,
          date: new Date().toISOString().slice(0, 10)
        });
        saveReadingLog();
        markDecisionLogged();
        renderReadingLog();
        renderCircleOfCompetence();
        renderDojoScorecard();
        updateDailyTriggerUi();
      });
    }

    els.dojoReadingLogStage.querySelectorAll("[data-rlog-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.readingLog = state.readingLog.filter((l) => l.id !== btn.dataset.rlogDel);
        saveReadingLog();
        renderReadingLog();
        renderCircleOfCompetence();
        renderDojoScorecard();
      });
    });
  }

  /* --- 3. 12 Interactive Forensic Accounting & Inversion Red-Flag Drills --- */
  function renderForensicsLab() {
    if (!els.frRail || !els.frStage || FORENSICS.length === 0) return;
    if (!FORENSICS.some((f) => f.id === state.activeForensicId)) {
      state.activeForensicId = FORENSICS[0].id;
    }

    els.frRail.innerHTML = FORENSICS.map((f) => {
      const res = state.forensicResults[f.id];
      const active = f.id === state.activeForensicId;
      return `
        <button type="button" class="sim-rail-btn ${active ? "active" : ""} ${res ? "is-done" : ""}" data-fr-select="${f.id}" role="tab" aria-selected="${active}">
          <span class="sim-rail-num">#${String(f.num).padStart(2, "0")}</span>
          <span class="sim-rail-meta">
            <strong>${escapeHtml(res ? f.category : f.codeName.split("·")[0].trim())}</strong>
            <small>${res ? `Score ${res.score}/100 ✓` : escapeHtml(f.category)}</small>
          </span>
        </button>
      `;
    }).join("");

    els.frRail.querySelectorAll("[data-fr-select]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeForensicId = btn.dataset.frSelect;
        renderForensicsLab();
      });
    });

    const fr = FORENSICS.find((f) => f.id === state.activeForensicId) || FORENSICS[0];
    const res = state.forensicResults[fr.id] || null;
    if (!state.forensicDraft[fr.id]) state.forensicDraft[fr.id] = new Set();
    const picked = res ? new Set(res.pickedIds || []) : state.forensicDraft[fr.id];
    const totalFlags = fr.clues.filter((c) => c.isRedFlag).length;
    const letterObj = fr.relatedLetterId ? allItemsById.get(fr.relatedLetterId) : null;

    els.frStage.innerHTML = `
      <article class="sim-briefing-card">
        <div class="sim-briefing-top">
          <span class="mono-tag">FORENSIC DRILL #${String(fr.num).padStart(2, "0")} &middot; ${escapeHtml(fr.category.toUpperCase())}</span>
          <span class="mono-tag">${res ? `DIAGNOSED · ${res.score} / 100` : `FIND ALL ${totalFlags} ACCOUNTING RED FLAGS`}</span>
        </div>
        <h3 class="sim-stage-title">${escapeHtml(fr.codeName)}</h3>
        <p class="td-step-prompt" style="margin-top:8px;"><strong>Management Headline:</strong> ${escapeHtml(fr.reportedHeadline)}</p>
        <p class="dojo-pillar-desc">${escapeHtml(fr.context)}</p>

        <div class="fr-clue-list">
          ${fr.clues
            .map((c) => {
              const isPicked = picked.has(c.id);
              let cls = "";
              let mark = isPicked ? "!" : "";
              if (res) {
                if (c.isRedFlag && isPicked) { cls = "is-flag-hit"; mark = "✓"; }
                else if (c.isRedFlag && !isPicked) { cls = "is-flag-miss"; mark = "!"; }
                else if (!c.isRedFlag && isPicked) { cls = "is-benign-err"; mark = "×"; }
              } else if (isPicked) {
                cls = "is-picked";
              }
              return `
                <button type="button" class="fr-clue-card ${cls}" data-fr-clue="${c.id}" ${res ? "disabled" : ""}>
                  <span class="fr-clue-check" aria-hidden="true">${mark}</span>
                  <span class="fr-clue-body">
                    <span class="mono-tag">${escapeHtml(c.label)}${res ? (c.isRedFlag ? " · RED FLAG" : " · NORMAL DISCLOSURE") : ""}</span>
                    <span class="fr-clue-text">${escapeHtml(c.text)}</span>
                    ${res ? `<span class="fr-clue-reason">${escapeHtml(c.reason)}</span>` : ""}
                  </span>
                </button>
              `;
            })
            .join("")}
        </div>

        ${
          !res
            ? `
          <div class="pc-actions-bar">
            <button type="button" class="btn-primary btn-sm" id="fr-submit-btn">Lock Forensic Audit &amp; Reveal Trap &rarr;</button>
            <span class="dojo-pillar-desc" id="fr-val-msg">Click the suspicious footnote lines above (${picked.size} flagged).</span>
          </div>
        `
            : `
          <div class="td-reveal-card is-trap">
            <span class="mono-tag">FORENSIC VERDICT &middot; SCORE ${res.score} / 100 (${res.hits}/${totalFlags} FLAGS CAUGHT, ${res.falsePos} FALSE ALARMS)</span>
            <h4 class="td-reveal-title">${escapeHtml(fr.realArchetype)}</h4>
            <p class="mm-explanation">${escapeHtml(fr.whatHappened)}</p>
            <blockquote class="rlog-quote-excerpt" style="margin:12px 0;">&ldquo;${escapeHtml(fr.buffettQuote)}&rdquo; &mdash; Warren Buffett</blockquote>
            <div class="mm-inversion-box">
              <strong>Permanent Inversion Rule:</strong> ${escapeHtml(fr.inversionRule)}
            </div>
            <div class="pc-actions-bar">
              ${letterObj && letterObj.url ? `<a href="${escapeHtml(letterObj.url)}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm">Read ${letterObj.year} Berkshire Letter &#8599;</a>` : ""}
              <button type="button" class="btn-primary btn-sm" id="fr-next-btn">Next Forensic Drill &rarr;</button>
              <button type="button" class="link-btn" id="fr-retry-btn">Retry Blind</button>
            </div>
          </div>
        `
        }
      </article>
    `;

    if (!res) {
      els.frStage.querySelectorAll("[data-fr-clue]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cid = btn.dataset.frClue;
          if (state.forensicDraft[fr.id].has(cid)) state.forensicDraft[fr.id].delete(cid);
          else state.forensicDraft[fr.id].add(cid);
          renderForensicsLab();
        });
      });

      const sub = els.frStage.querySelector("#fr-submit-btn");
      if (sub) {
        sub.addEventListener("click", () => {
          const sel = Array.from(state.forensicDraft[fr.id] || []);
          if (sel.length === 0) {
            const msg = els.frStage.querySelector("#fr-val-msg");
            if (msg) msg.textContent = "Flag at least 1 suspicious disclosure before locking your forensic audit.";
            return;
          }
          const flagSet = new Set(fr.clues.filter((c) => c.isRedFlag).map((c) => c.id));
          const hits = sel.filter((id) => flagSet.has(id)).length;
          const falsePos = sel.filter((id) => !flagSet.has(id)).length;
          const rawScore = Math.round((hits / Math.max(1, flagSet.size)) * 100 - falsePos * 20);
          const score = Math.max(0, Math.min(100, rawScore));
          state.forensicResults[fr.id] = { pickedIds: sel, hits, falsePos, score, solvedAt: Date.now() };
          saveForensicResults();
          recordPracticeRep(1);
          renderTeardownLab();
          renderDojoScorecard();
          updateDailyTriggerUi();
        });
      }
    } else {
      const nextBtn = els.frStage.querySelector("#fr-next-btn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          const nextUn = FORENSICS.find((x) => x.id !== fr.id && !state.forensicResults[x.id]) || FORENSICS[(fr.num) % FORENSICS.length];
          state.activeForensicId = nextUn.id;
          renderForensicsLab();
        });
      }
      const retryBtn = els.frStage.querySelector("#fr-retry-btn");
      if (retryBtn) {
        retryBtn.addEventListener("click", () => {
          delete state.forensicResults[fr.id];
          state.forensicDraft[fr.id] = new Set();
          saveForensicResults();
          renderTeardownLab();
          renderDojoScorecard();
        });
      }
    }
  }

  /* --- 4. Punch Card Hub Router + Opportunity-Cost Hurdle + Mr. Market -50% Stress-Test --- */
  function renderPunchCardHub() {
    if (els.pcModeToggle) {
      els.pcModeToggle.querySelectorAll("[data-pc-mode]").forEach((b) => {
        b.classList.toggle("active", b.dataset.pcMode === state.pcMode);
      });
    }
    if (els.pcStage) els.pcStage.hidden = state.pcMode !== "card";
    if (els.pcOppcostStage) els.pcOppcostStage.hidden = state.pcMode !== "oppcost";
    if (els.pcStressStage) els.pcStressStage.hidden = state.pcMode !== "stress";

    if (state.pcMode === "oppcost") {
      renderOpportunityCostLab();
    } else if (state.pcMode === "stress") {
      renderStressTestLab();
    } else {
      renderPunchCard();
    }
  }

  function renderOpportunityCostLab() {
    if (!els.pcOppcostStage) return;
    const oc = state.oppCost;
    const punches = state.punchCard.punches || [];
    const topHolding = punches[0] ? `${punches[0].company}${punches[0].ticker ? ` (${punches[0].ticker})` : ""}` : "Your #1 Existing Holding";

    const fv10 = (ratePct) => Math.pow(1 + ratePct / 100, 10);
    const candGross = fv10(oc.candCagr);
    const candAdj = fv10((oc.candCagr * oc.candCert) / 100);
    const bestNetRate = oc.bestCagr * (1 - oc.taxRate / 250); // switching tax friction advantage for holding
    const bestAdj = fv10((oc.bestCagr * oc.bestCert) / 100);
    const tbillFv = fv10(oc.tbillRate);
    const spFv = fv10(oc.sp500Rate);

    const bestOfAlternatives = Math.max(bestAdj, tbillFv, spFv);
    const candWins = candAdj > bestOfAlternatives * 1.05;

    els.pcOppcostStage.innerHTML = `
      <div class="td-scratch-card">
        <span class="mono-tag">MUNGER'S OPPORTUNITY-COST YARDSTICK &middot; BEFORE PUNCHING A NEW SLOT</span>
        <h3 class="sim-stage-title" style="margin:6px 0 6px;">Does Your New Idea Beat Your #1 Holding &amp; Risk-Free Treasuries?</h3>
        <p class="dojo-pillar-desc" style="margin-bottom:16px;">Munger's rule: <em>"Your best existing idea is your true opportunity cost."</em> Compare certainty-adjusted 10-year compounding of $100,000 before spending one of your 20 lifetime punches.</p>

        <div class="memo-grid-3">
          <label class="field-group">
            <span class="field-label">Candidate Business Name</span>
            <input type="text" id="oc-cand-name" value="${escapeHtml(oc.candName)}" />
          </label>
          <label class="field-group">
            <span class="field-label">Candidate Est. 10-Yr CAGR (%)</span>
            <input type="number" id="oc-cand-cagr" step="0.5" value="${oc.candCagr}" />
          </label>
          <label class="field-group">
            <span class="field-label">Candidate Certainty Weight (%)</span>
            <input type="number" id="oc-cand-cert" min="20" max="100" step="5" value="${oc.candCert}" />
          </label>
          <label class="field-group">
            <span class="field-label">${escapeHtml(topHolding)} CAGR (%)</span>
            <input type="number" id="oc-best-cagr" step="0.5" value="${oc.bestCagr}" />
          </label>
          <label class="field-group">
            <span class="field-label">Existing #1 Certainty Weight (%)</span>
            <input type="number" id="oc-best-cert" min="20" max="100" step="5" value="${oc.bestCert}" />
          </label>
          <label class="field-group">
            <span class="field-label">10-Yr Treasury / S&amp;P 500 (%)</span>
            <div style="display:flex;gap:6px;min-width:0;max-width:100%;">
              <input type="number" id="oc-tbill" step="0.25" value="${oc.tbillRate}" style="flex:1;min-width:0;width:100%;" title="10-Yr Treasury Yield %" aria-label="10-Yr Treasury Yield" />
              <input type="number" id="oc-sp500" step="0.5" value="${oc.sp500Rate}" style="flex:1;min-width:0;width:100%;" title="S&P 500 Expected CAGR %" aria-label="S&P 500 Expected CAGR" />
            </div>
          </label>
        </div>

        <div class="opp-grid">
          <div class="opp-card ${candWins ? "is-winner" : ""}">
            <span class="mono-tag">NEW CANDIDATE</span>
            <strong style="font-size:1.05rem;">${escapeHtml(oc.candName)}</strong>
            <span class="srs-kpi-val">$${Math.round(100000 * candAdj).toLocaleString("en-US")}</span>
            <span class="dojo-pillar-desc">Certainty-adj. 10-yr value (Raw: $${Math.round(100000 * candGross).toLocaleString("en-US")})</span>
          </div>
          <div class="opp-card ${!candWins && bestAdj >= spFv && bestAdj >= tbillFv ? "is-winner" : ""}">
            <span class="mono-tag">YOUR #1 EXISTING HOLDING</span>
            <strong style="font-size:1.05rem;">${escapeHtml(topHolding)}</strong>
            <span class="srs-kpi-val">$${Math.round(100000 * bestAdj).toLocaleString("en-US")}</span>
            <span class="dojo-pillar-desc">${oc.bestCagr}% CAGR &times; ${oc.bestCert}% certainty (tax-deferred hold)</span>
          </div>
          <div class="opp-card ${!candWins && spFv > bestAdj && spFv >= tbillFv ? "is-winner" : ""}">
            <span class="mono-tag">ZERO-EFFORT BENCHMARK</span>
            <strong style="font-size:1.05rem;">Low-Cost S&amp;P 500 Index</strong>
            <span class="srs-kpi-val">$${Math.round(100000 * spFv).toLocaleString("en-US")}</span>
            <span class="dojo-pillar-desc">${oc.sp500Rate}% baseline compounding · zero active error</span>
          </div>
          <div class="opp-card">
            <span class="mono-tag">RISK-FREE YARDSTICK</span>
            <strong style="font-size:1.05rem;">10-Yr U.S. Treasuries</strong>
            <span class="srs-kpi-val">$${Math.round(100000 * tbillFv).toLocaleString("en-US")}</span>
            <span class="dojo-pillar-desc">${oc.tbillRate}% guaranteed dry powder floor</span>
          </div>
        </div>

        <div class="td-reveal-card ${candWins ? "" : "is-trap"}" style="margin-top:8px;">
          <span class="mono-tag">OPPORTUNITY-COST VERDICT</span>
          <h4 class="td-reveal-title" style="font-size:1.25rem;">${
            candWins
              ? `CLEARS THE HURDLE — ${escapeHtml(oc.candName)} beats all alternatives even after certainty haircut!`
              : `PASS / ADD TO EXISTING #1 — Do NOT dilute your best holding for a lower certainty-adjusted return.`
          }</h4>
          <p class="dojo-pillar-desc">${
            candWins
              ? "Proceed to your 4-Point Munger Pre-Mortem Gate on the 20-Slot Punch Card and verify sizing in the Kelly Lab."
              : `Selling or skipping ${escapeHtml(topHolding)} (or a low-cost index) for a riskier marginal idea violates Buffett's cardinal opportunity-cost filter.`
          }</p>
        </div>
      </div>
    `;

    const bindOc = (id, key, isNum = true) => {
      const el = els.pcOppcostStage.querySelector(id);
      if (el) {
        el.addEventListener("input", () => {
          state.oppCost[key] = isNum ? parseFloat(el.value) || 0 : el.value;
          renderOpportunityCostLab();
        });
      }
    };
    bindOc("#oc-cand-name", "candName", false);
    bindOc("#oc-cand-cagr", "candCagr");
    bindOc("#oc-cand-cert", "candCert");
    bindOc("#oc-best-cagr", "bestCagr");
    bindOc("#oc-best-cert", "bestCert");
    bindOc("#oc-tbill", "tbillRate");
    bindOc("#oc-sp500", "sp500Rate");
  }

  function renderStressTestLab() {
    if (!els.pcStressStage || STRESS_SCENARIOS.length === 0) return;
    if (!STRESS_SCENARIOS.some((s) => s.id === state.activeStressId)) {
      state.activeStressId = STRESS_SCENARIOS[0].id;
    }
    const sc = STRESS_SCENARIOS.find((s) => s.id === state.activeStressId) || STRESS_SCENARIOS[0];
    const picks = state.stressPicks[sc.id] || [];
    const roundIdx = Math.min(picks.length, sc.rounds.length - 1);
    const finished = picks.length >= sc.rounds.length;
    const punches = state.punchCard.punches || [];
    const heldName = punches[0] ? punches[0].company : "Your High-Conviction Compounder (e.g., See's / Apple)";

    const tabsHtml = STRESS_SCENARIOS.map((s) => {
      const done = state.stressResults[s.id];
      return `<button type="button" class="filter-tab ${s.id === sc.id ? "active" : ""}" data-stress-sel="${s.id}">${escapeHtml(s.year)} (${s.drawdownPct}%)${done ? ` · ${done.score}% ✓` : ""}</button>`;
    }).join("");

    let bodyHtml = "";
    if (!finished) {
      const rd = sc.rounds[roundIdx];
      bodyHtml = `
        <div class="stress-headline-box">
          <span class="mono-tag">${escapeHtml(rd.phase)} &middot; QUOTE ${escapeHtml(rd.priceChange)}</span>
          <h4>${escapeHtml(rd.headline)}</h4>
          <p class="dojo-pillar-desc" style="color:var(--ink-primary);"><strong>Business Reality (${escapeHtml(heldName)}):</strong> ${escapeHtml(rd.fundamentals)}</p>
        </div>
        <p class="td-step-prompt">Mr. Market is screaming at your door. What do you do with your capital right now?</p>
        <div class="stress-action-row">
          <button type="button" class="btn-primary" data-stress-act="buy">Buy More / Deploy Dry Powder</button>
          <button type="button" class="btn-outline" data-stress-act="hold">Hold Firm &amp; Ignore Quotes</button>
          <button type="button" class="btn-outline" data-stress-act="sell" style="border-color:#9b2c2c;color:#9b2c2c;">Capitulate &amp; Sell to Cash</button>
        </div>
      `;
    } else {
      const scoreSum = picks.reduce((acc, p, i) => {
        const best = sc.rounds[i].bestAction;
        return acc + (p === best ? 100 : p === "sell" ? 0 : 75);
      }, 0);
      const finalScore = Math.round(scoreSum / sc.rounds.length);
      bodyHtml = `
        <div class="td-reveal-card ${finalScore >= 75 ? "" : "is-trap"}">
          <span class="mono-tag">CRISIS TEMPERAMENT AUDIT &middot; SCORE ${finalScore} / 100</span>
          <h4 class="td-reveal-title">${finalScore >= 85 ? "Iron Omaha Stomach — You Used Mr. Market as Your Servant!" : finalScore >= 60 ? "Steady Composure — Survived the Drawdown Without Capitulating" : "Mr. Market Won This Round — Review Ch. 8 Before Sizing Up"}</h4>
          ${sc.rounds
            .map((rd, i) => {
              const p = picks[i];
              return `<p class="dojo-pillar-desc" style="margin:8px 0;color:var(--ink-primary);"><strong>Round ${i + 1} (${escapeHtml(rd.priceChange)} · You chose ${p.toUpperCase()}):</strong> ${escapeHtml(rd.feedback[p])}</p>`;
            })
            .join("")}
          <div class="pc-actions-bar">
            <button type="button" class="btn-outline btn-sm" id="stress-retry-btn">Run This Crisis Again</button>
          </div>
        </div>
      `;
    }

    els.pcStressStage.innerHTML = `
      <div class="td-scratch-card">
        <span class="mono-tag">BEHAVIORAL DRAWDOWN SIMULATOR &middot; BERKSHIRE'S FOUR -50% CRASHES</span>
        <h3 class="sim-stage-title" style="margin:6px 0 6px;">${escapeHtml(sc.title)}</h3>
        <p class="dojo-pillar-desc" style="margin-bottom:14px;">${escapeHtml(sc.backdrop)}</p>
        <div class="type-tabs" style="margin-bottom:14px;">${tabsHtml}</div>
        ${bodyHtml}
      </div>
    `;

    els.pcStressStage.querySelectorAll("[data-stress-sel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeStressId = btn.dataset.stressSel;
        renderStressTestLab();
      });
    });

    els.pcStressStage.querySelectorAll("[data-stress-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.stressAct;
        if (!state.stressPicks[sc.id]) state.stressPicks[sc.id] = [];
        state.stressPicks[sc.id].push(act);
        if (state.stressPicks[sc.id].length >= sc.rounds.length) {
          const scoreSum = state.stressPicks[sc.id].reduce((acc, p, i) => {
            const best = sc.rounds[i].bestAction;
            return acc + (p === best ? 100 : p === "sell" ? 0 : 75);
          }, 0);
          state.stressResults[sc.id] = {
            score: Math.round(scoreSum / sc.rounds.length),
            completedAt: Date.now()
          };
          saveStressResults();
          recordPracticeRep(1);
        }
        renderStressTestLab();
      });
    });

    const retry = els.pcStressStage.querySelector("#stress-retry-btn");
    if (retry) {
      retry.addEventListener("click", () => {
        state.stressPicks[sc.id] = [];
        renderStressTestLab();
      });
    }
  }

  /* --- 5. SM-2 Hub Router + Timed 30-Minute Omaha Qualification Exam --- */
  function renderSrsHub() {
    if (els.srsModeToggle) {
      els.srsModeToggle.querySelectorAll("[data-srs-mode]").forEach((b) => {
        b.classList.toggle("active", b.dataset.srsMode === state.srsMode);
      });
    }
    if (els.srsStage) els.srsStage.hidden = state.srsMode !== "queue";
    if (els.srsExamStage) els.srsExamStage.hidden = state.srsMode !== "exam";

    if (state.srsMode === "exam") {
      renderOmahaExam();
    } else {
      renderSrsQueue();
    }
  }

  function buildOmahaExamQuestions() {
    const pick = (arr, n) => {
      const copy = [...arr].sort(() => Math.random() - 0.5);
      return copy.slice(0, n);
    };
    const qs = [];

    // 2 Blind 10-K Signal Questions
    pick(TEARDOWNS, 2).forEach((td) => {
      const correct = td.signal.options.find((o) => o.correct);
      qs.push({
        id: `ex-td-${td.id}`,
        domain: "Blind 10-K Forensics",
        prompt: `${td.alias} (${td.sectorHint}): ${td.signal.question}`,
        options: td.signal.options.map((o) => ({ key: o.key, text: o.label })),
        answerKey: correct ? correct.key : "A",
        explanation: `${td.reveal.company}: ${td.reveal.takeaway}`
      });
    });

    // 2 Forensic Accounting Red-Flag Questions
    pick(FORENSICS, 2).forEach((fr) => {
      const flag = fr.clues.find((c) => c.isRedFlag);
      const benign = fr.clues.filter((c) => !c.isRedFlag).slice(0, 2);
      const opts = [
        { key: "A", text: `${flag.label}: ${flag.text}`, ok: true },
        ...benign.map((b, i) => ({ key: i === 0 ? "B" : "C", text: `${b.label}: ${b.text}`, ok: false }))
      ].sort(() => Math.random() - 0.5);
      const mapped = opts.map((o, i) => ({ key: ["A", "B", "C"][i], text: o.text, ok: o.ok }));
      const ans = mapped.find((o) => o.ok);
      qs.push({
        id: `ex-fr-${fr.id}`,
        domain: "Accounting Inversion",
        prompt: `${fr.codeName} — ${fr.reportedHeadline} Which disclosure is a genuine accounting red flag?`,
        options: mapped.map((o) => ({ key: o.key, text: o.text })),
        answerKey: ans.key,
        explanation: `${fr.realArchetype}: ${flag.reason}`
      });
    });

    // 2 Capital Allocation Crisis Simulator Questions
    pick(SIMULATOR, 2).forEach((sim) => {
      const best = sim.options.reduce((a, b) => ((Number(b.points) || 0) > (Number(a.points) || 0) ? b : a), sim.options[0]);
      qs.push({
        id: `ex-sim-${sim.id}`,
        domain: "Capital Allocation",
        prompt: `${sim.year} · ${sim.title} — ${sim.prompt}`,
        options: sim.options.map((o) => ({ key: o.key, text: `${o.label}: ${o.summary}` })),
        answerKey: best.key,
        explanation: `${sim.actualDecision} ${sim.outcome}`
      });
    });

    // 2 Multidisciplinary Mental Model Questions
    const mmSample = pick(MENTAL_MODELS, 2);
    mmSample.forEach((mm) => {
      const decoys = pick(MENTAL_MODELS.filter((x) => x.id !== mm.id), 3);
      const opts = [mm, ...decoys].sort(() => Math.random() - 0.5);
      const mapped = opts.map((o, i) => ({ key: ["A", "B", "C", "D"][i], text: `${o.name} (${o.disciplineLabel})`, ok: o.id === mm.id }));
      qs.push({
        id: `ex-mm-${mm.id}`,
        domain: "Mental Models",
        prompt: `Which mental model fits this Berkshire / investing example? "${mm.investingExample}"`,
        options: mapped.map((o) => ({ key: o.key, text: o.text })),
        answerKey: mapped.find((o) => o.ok).key,
        explanation: `${mm.name}: ${mm.tagline}`
      });
    });

    // 2 Munger 25 Misjudgments Questions
    const biasSample = pick(MISJUDGMENT_25, 2);
    biasSample.forEach((b) => {
      const decoys = pick(MISJUDGMENT_25.filter((x) => x.num !== b.num), 3);
      const opts = [b, ...decoys].sort(() => Math.random() - 0.5);
      const mapped = opts.map((o, i) => ({ key: ["A", "B", "C", "D"][i], text: `#${o.num} ${o.name}`, ok: o.num === b.num }));
      qs.push({
        id: `ex-bias-${b.num}`,
        domain: "Munger Psychology",
        prompt: `Identify Charlie Munger's misjudgment tendency behind this investing trap: "${b.investingTrap}"`,
        options: mapped.map((o) => ({ key: o.key, text: o.text })),
        answerKey: mapped.find((o) => o.ok).key,
        explanation: `#${b.num} ${b.name} — Antidote: ${b.antidote}`
      });
    });

    // 2 Financial Statements Questions (from Financial Literacy 101)
    if (FINANCIAL_LITERACY && Array.isArray(FINANCIAL_LITERACY.quiz)) {
      pick(FINANCIAL_LITERACY.quiz, 2).forEach((q) => {
        const letters = ["A", "B", "C", "D"];
        qs.push({
          id: `ex-lit-${q.id}`,
          domain: "Financial Statements",
          prompt: q.scenario,
          options: q.options.map((text, i) => ({ key: letters[i], text })),
          answerKey: letters[q.answer] || "A",
          explanation: q.explanation
        });
      });
    }

    // 2 Sector Unit Economics Questions (from 18 Sector Primers)
    if (PRIMER_SECTORS.length >= 4) {
      pick(PRIMER_SECTORS, 2).forEach((sec) => {
        const k = sec.keyMetrics && sec.keyMetrics[0];
        if (!k) return;
        const decoySectors = pick(
          PRIMER_SECTORS.filter((x) => x.id !== sec.id && x.keyMetrics?.[0]?.name && x.keyMetrics[0].name !== k.name),
          3
        );
        const rawOpts = [
          { text: `${k.name} (${k.benchmark})`, ok: true },
          ...decoySectors.map((d) => ({
            text: `${d.keyMetrics[0].name} (${d.keyMetrics[0].benchmark})`,
            ok: false
          }))
        ].sort(() => Math.random() - 0.5);
        const mapped = rawOpts.map((o, i) => ({ key: ["A", "B", "C", "D"][i], text: o.text, ok: o.ok }));
        qs.push({
          id: `ex-sec-${sec.id}`,
          domain: "Sector Unit Economics",
          prompt: `In ${sec.name} (${sec.archetype}), which KPI measures: "${k.plain}"`,
          options: mapped.map((o) => ({ key: o.key, text: o.text })),
          answerKey: mapped.find((o) => o.ok).key,
          explanation: `${sec.name} — Healthy benchmark: ${k.benchmark}. ${sec.buffettMungerLens}`
        });
      });
    }

    return qs;
  }

  function startOmahaExam() {
    if (state.examTimerId) clearInterval(state.examTimerId);
    state.examSession = {
      questions: buildOmahaExamQuestions(),
      answers: {},
      startedAt: Date.now(),
      remainingSec: 1800,
      submitted: false,
      scorePct: 0,
      correctCount: 0
    };
    state.examTimerId = setInterval(() => {
      if (!state.examSession || state.examSession.submitted) {
        clearInterval(state.examTimerId);
        state.examTimerId = null;
        return;
      }
      state.examSession.remainingSec = Math.max(0, state.examSession.remainingSec - 1);
      const tEl = els.srsExamStage && els.srsExamStage.querySelector("#exam-timer-val");
      if (tEl) tEl.textContent = formatTimestamp(state.examSession.remainingSec);
      if (state.examSession.remainingSec <= 0) {
        submitOmahaExam();
      }
    }, 1000);
    renderOmahaExam();
  }

  function submitOmahaExam() {
    const sess = state.examSession;
    if (!sess || sess.submitted) return;
    if (state.examTimerId) {
      clearInterval(state.examTimerId);
      state.examTimerId = null;
    }
    let correct = 0;
    sess.questions.forEach((q) => {
      if (sess.answers[q.id] === q.answerKey) correct++;
    });
    sess.correctCount = correct;
    sess.scorePct = Math.round((correct / Math.max(1, sess.questions.length)) * 100);
    sess.submitted = true;
    state.examHistory.unshift({
      date: new Date().toISOString().slice(0, 10),
      scorePct: sess.scorePct,
      correct,
      total: sess.questions.length
    });
    state.examHistory = state.examHistory.slice(0, 15);
    saveExamHistory();
    recordPracticeRep(1);
    renderOmahaExam();
  }

  function renderOmahaExam() {
    if (!els.srsExamStage) return;
    const hist = state.examHistory || [];
    const best = hist.length > 0 ? Math.max(...hist.map((h) => Number(h.scorePct) || 0)) : 0;

    if (!state.examSession) {
      els.srsExamStage.innerHTML = `
        <div class="exam-cert-card">
          <span class="mono-tag">TIMED 30-MINUTE COMPREHENSIVE ASSESSMENT &middot; 14 LIVE QUESTIONS</span>
          <h3 class="sim-stage-title" style="margin:8px 0 8px;">The Omaha Apprentice Qualification Exam</h3>
          <p class="dojo-pillar-desc" style="max-width:64ch;margin:0 auto 16px;">
            Tests true synthesis across all seven Berkshire disciplines: <strong>2 Blind 10-K Forensics</strong>, <strong>2 Accounting Red Flags</strong>, <strong>2 Capital Allocation Crises</strong>, <strong>2 Mental Models</strong>, <strong>2 Munger Misjudgments</strong>, <strong>2 Financial Statements</strong>, and <strong>2 Sector Unit Economics</strong>. Score <strong>&ge;80%</strong> to earn Qualification or <strong>&ge;90%</strong> for Omaha Distinction.
          </p>
          ${hist.length > 0 ? `<p class="mono-tag" style="margin-bottom:14px;">Attempts: ${hist.length} &middot; Best Score: ${best}% (${best >= 90 ? "Omaha Distinction" : best >= 80 ? "Qualified" : "Keep Drilling"})</p>` : ""}
          <button type="button" class="btn-primary" id="exam-start-btn">Begin Timed 30-Minute Exam &rarr;</button>
        </div>
      `;
      const startBtn = els.srsExamStage.querySelector("#exam-start-btn");
      if (startBtn) startBtn.addEventListener("click", startOmahaExam);
      return;
    }

    const sess = state.examSession;
    const answeredCount = Object.keys(sess.answers).length;
    const gradeLabel =
      sess.scorePct >= 90 ? "OMAHA DISTINCTION" : sess.scorePct >= 80 ? "QUALIFIED APPRENTICE" : "FURTHER STUDY REQUIRED";

    els.srsExamStage.innerHTML = `
      <div class="exam-header-bar">
        <div>
          <span class="mono-tag">OMAHA QUALIFICATION EXAM &middot; ${answeredCount} / ${sess.questions.length} ANSWERED</span>
          <strong style="display:block;margin-top:2px;">No hints until submitted — think like Warren &amp; Charlie under clock pressure.</strong>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="exam-timer-pill" id="exam-timer-val">${formatTimestamp(sess.remainingSec)}</span>
          ${!sess.submitted ? `<button type="button" class="btn-primary btn-sm" id="exam-submit-btn">Grade Exam &rarr;</button>` : `<button type="button" class="btn-outline btn-sm" id="exam-restart-btn">New Randomized Exam</button>`}
        </div>
      </div>

      ${
        sess.submitted
          ? `
        <div class="exam-cert-card">
          <span class="mono-tag">${gradeLabel} &middot; ${new Date().toISOString().slice(0, 10)}</span>
          <h3 class="td-reveal-title" style="font-size:2rem;margin:8px 0;">${sess.scorePct}% (${sess.correctCount} / ${sess.questions.length})</h3>
          <p class="dojo-pillar-desc" style="max-width:58ch;margin:0 auto 14px;">
            ${sess.scorePct >= 80 ? "Outstanding synthesis across accounting forensics, capital allocation, and Charlie Munger's latticework." : "Review the debrief explanations below, run a Blind 10-K and Forensic drill, and retake a fresh randomized exam."}
          </p>
          <button type="button" class="btn-outline btn-sm" id="exam-print-btn">Print Exam Certificate</button>
        </div>
      `
          : ""
      }

      ${sess.questions
        .map(
          (q, idx) => `
        <article class="exam-q-card">
          <span class="mono-tag">Q${String(idx + 1).padStart(2, "0")} &middot; ${escapeHtml(q.domain.toUpperCase())}</span>
          <p class="td-step-prompt" style="margin-top:8px;">${escapeHtml(q.prompt)}</p>
          <div class="sim-options-list">
            ${q.options
              .map((o) => {
                const chosen = sess.answers[q.id] === o.key;
                const isAns = o.key === q.answerKey;
                let extra = "";
                if (sess.submitted) {
                  if (isAns) extra = "border-color:var(--accent-primary);background:rgba(31,78,61,0.1);";
                  else if (chosen && !isAns) extra = "border-color:#9b2c2c;background:rgba(155,44,44,0.08);";
                }
                return `
                  <button type="button" class="sim-option-card ${chosen ? "selected" : ""}" style="${extra}" data-ex-q="${q.id}" data-ex-k="${o.key}" ${sess.submitted ? "disabled" : ""}>
                    <span class="sim-option-letter">${o.key}</span>
                    <span class="sim-option-text">${escapeHtml(o.text)}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
          ${sess.submitted ? `<p class="dojo-pillar-desc" style="margin-top:10px;color:var(--ink-primary);"><strong>Omaha Debrief:</strong> ${escapeHtml(q.explanation)}</p>` : ""}
        </article>
      `
        )
        .join("")}
    `;

    els.srsExamStage.querySelectorAll("[data-ex-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.examSession && !state.examSession.submitted) {
          state.examSession.answers[btn.dataset.exQ] = btn.dataset.exK;
          renderOmahaExam();
        }
      });
    });

    const subBtn = els.srsExamStage.querySelector("#exam-submit-btn");
    if (subBtn) subBtn.addEventListener("click", submitOmahaExam);
    const reBtn = els.srsExamStage.querySelector("#exam-restart-btn");
    if (reBtn) reBtn.addEventListener("click", startOmahaExam);
    const prBtn = els.srsExamStage.querySelector("#exam-print-btn");
    if (prBtn) prBtn.addEventListener("click", () => window.print());
  }

  /* --- 6. Workshop Tool 10: Buffett/Munger Kelly Criterion & Position-Sizing Lab --- */
  function applyKellyPreset(key) {
    const presets = {
      amex: { prob: 85, up: 180, down: 25, frac: 0.5 },
      geico: { prob: 78, up: 250, down: 45, frac: 0.5 },
      cigar: { prob: 65, up: 60, down: 40, frac: 0.25 },
      spec: { prob: 35, up: 150, down: 85, frac: 0.5 }
    };
    const p = presets[key];
    if (!p || !els.klProb) return;
    els.klProb.value = p.prob;
    els.klUp.value = p.up;
    els.klDown.value = p.down;
    els.klFrac.value = p.frac;
    document.querySelectorAll("[data-kelly-preset]").forEach((b) => {
      b.classList.toggle("active", b.dataset.kellyPreset === key);
    });
    renderKellyLab();
  }

  function renderKellyLab() {
    if (!els.klProb || !els.klResults) return;
    const p = (parseFloat(els.klProb.value) || 50) / 100;
    const q = 1 - p;
    const up = (parseFloat(els.klUp.value) || 100) / 100;
    const down = Math.max(0.05, (parseFloat(els.klDown.value) || 30) / 100);
    const frac = parseFloat(els.klFrac.value) || 0.5;
    const cap = Math.max(1000, parseFloat(els.klCap?.value) || 100000);

    if (els.klProbVal) els.klProbVal.textContent = `${Math.round(p * 100)}%`;
    if (els.klUpVal) els.klUpVal.textContent = `+${Math.round(up * 100)}% (${(1 + up).toFixed(1)}×)`;
    if (els.klDownVal) els.klDownVal.textContent = `-${Math.round(down * 100)}%`;
    if (els.klFracVal) els.klFracVal.textContent = `${frac.toFixed(2)}× (${frac === 1 ? "Full" : frac === 0.5 ? "Half" : frac === 0.25 ? "Quarter" : "3/4"} Kelly)`;
    if (els.klCapVal) els.klCapVal.textContent = `$${Math.round(cap).toLocaleString("en-US")}`;

    // Generalized Kelly with partial loss `down`: f* = p/down - q/up
    const ev = p * up - q * down;
    const fullKelly = Math.max(0, Math.min(1, p / down - q / up));
    const recFrac = Math.min(0.4, fullKelly * frac); // Buffett Partnership hard 40% cap
    const ruinWarning = down >= 0.85 && recFrac > 0.1;
    const dollars = Math.round(cap * recFrac);

    els.klResults.innerHTML = `
      <div class="oe-summary-grid">
        <div class="oe-kpi-card">
          <span class="oe-kpi-label">Expected Value (EV)</span>
          <strong class="oe-kpi-val" style="color:${ev > 0 ? "var(--accent-primary)" : "#9b2c2c"};">${ev >= 0 ? "+" : ""}${(ev * 100).toFixed(1)}%</strong>
          <span class="oe-kpi-sub">${ev > 0 ? "Positive mathematical edge" : "Negative edge — PASS!"}</span>
        </div>
        <div class="oe-kpi-card">
          <span class="oe-kpi-label">Full Kelly Optimal (f*)</span>
          <strong class="oe-kpi-val">${(fullKelly * 100).toFixed(1)}%</strong>
          <span class="oe-kpi-sub">Theoretical max compound rate</span>
        </div>
        <div class="oe-kpi-card is-highlight">
          <span class="oe-kpi-label">Omaha Fractional Size</span>
          <strong class="oe-kpi-val">${(recFrac * 100).toFixed(1)}%</strong>
          <span class="oe-kpi-sub">$${dollars.toLocaleString("en-US")} of $${Math.round(cap).toLocaleString("en-US")} (40% max cap)</span>
        </div>
      </div>
      <div class="td-reveal-card ${ev > 0 && !ruinWarning ? "" : "is-trap"}" style="margin-top:14px;">
        <span class="mono-tag">BUFFETT / MUNGER SIZING GUIDANCE</span>
        <h4 class="td-reveal-title" style="font-size:1.2rem;">${
          ev <= 0
            ? "0% ALLOCATION — Do Not Swing (Negative Expected Value)"
            : ruinWarning
            ? "SEVERE LOSS-OF-CAPITAL RISK — Cap Below 5% or Pass (Avoid Multiplying by Zero)"
            : recFrac >= 0.2
            ? "FAT PITCH CONCENTRATION — Rare High-Certainty Asymmetry"
            : "MODERATE POSITION — Standard Diversified Conviction"
        }</h4>
        <p class="dojo-pillar-desc">
          Why fractional Kelly? Real-world thesis probabilities are never exact like a coin toss. Betting half-Kelly sacrifices only 25% of theoretical growth rate while slashing portfolio volatility and drawdowns by 50%—and Buffett's Partnership capped any single bet at 40% (1964 AmEx) only when downside risk of permanent ruin was near zero.
        </p>
      </div>
    `;
  }

  /* --- 7. Workshop Tool 11: CEO Lie-Detector & Fisher 15-Point Scuttlebutt Kit + 1-Click Committee Packet --- */
  function renderScuttlebuttLab() {
    if (!els.scuttlebuttStage) return;
    const memo = getActiveMemo();
    const key = memo.id;
    if (!state.scuttlebuttData[key]) {
      state.scuttlebuttData[key] = { ceoScores: {}, notes: {} };
    }
    const audit = state.scuttlebuttData[key];
    let earned = 0;
    let graded = 0;
    CEO_CRITERIA.forEach((c) => {
      const v = audit.ceoScores[c.id];
      if (v === "pass") { earned += 10; graded++; }
      else if (v === "mixed") { earned += 5; graded++; }
      else if (v === "fail") { graded++; }
    });
    const verdict =
      graded < 5
        ? "AUDIT IN PROGRESS"
        : earned >= 80
        ? "OWNER-ORIENTED STEWARD (PASS)"
        : earned >= 60
        ? "MIXED CAPITAL ALLOCATOR (CAUTION)"
        : "PROMOTIONAL / AGENCY RED FLAG (AVOID)";

    els.scuttlebuttStage.innerHTML = `
      <div class="td-scratch-card" style="margin-bottom:18px;">
        <div class="pc-ticket-head">
          <div>
            <span class="mono-tag">PHIL FISHER + CHARLIE MUNGER QUALITATIVE EDGE &middot; LINKED TO ACTIVE MEMO</span>
            <h3 class="sim-stage-title" style="margin:6px 0 4px;">CEO Letter &amp; Proxy Lie-Detector: ${escapeHtml(memo.company || "Active Company")}</h3>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="study-overall-pill">${earned} / 100 &middot; ${verdict}</span>
            <button type="button" class="btn-primary btn-sm" id="scut-push-memo-btn">Push Grade to Memo &rarr;</button>
            <button type="button" class="btn-outline btn-sm" id="scut-packet-btn">Export Committee Packet (.md)</button>
          </div>
        </div>
        <p class="dojo-pillar-desc" style="margin-bottom:14px;">Read the past 5 CEO annual letters alongside the DEF 14A proxy statement. Grade each criterion honestly—Buffett refuses to partner with bad management regardless of price.</p>

        ${CEO_CRITERIA.map((c) => {
          const cur = audit.ceoScores[c.id] || "";
          return `
            <div class="ceo-audit-row">
              <div>
                <span class="mono-tag">${escapeHtml(c.pillar)}</span>
                <p class="ceo-audit-q">${escapeHtml(c.question)}</p>
              </div>
              <div class="ceo-score-btns" role="group" aria-label="Grade ${escapeHtml(c.pillar)}">
                <button type="button" class="ceo-score-btn ${cur === "pass" ? "active-pass" : ""}" data-ceo-id="${c.id}" data-ceo-val="pass">Pass (10)</button>
                <button type="button" class="ceo-score-btn ${cur === "mixed" ? "active-mixed" : ""}" data-ceo-id="${c.id}" data-ceo-val="mixed">Mixed (5)</button>
                <button type="button" class="ceo-score-btn ${cur === "fail" ? "active-fail" : ""}" data-ceo-id="${c.id}" data-ceo-val="fail">Fail (0)</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="td-scratch-card">
        <span class="mono-tag">PHILIP FISHER'S 15-POINT SCUTTLEBUTT FIELD KIT</span>
        <h3 class="sim-stage-title" style="margin:6px 0 6px;">Qualitative Field Research Questions (Customers, Rivals, Employees &amp; Suppliers)</h3>
        <p class="dojo-pillar-desc">Jot real-world scuttlebutt answers below—auto-saved locally and automatically folded into your 1-Click Investment Committee Packet.</p>
        <div class="scut-grid">
          ${SCUTTLEBUTT_KIT.map(
            (grp) => `
            <div class="scut-group-card">
              <span class="mono-tag">${escapeHtml(grp.group.toUpperCase())}</span>
              ${grp.questions
                .map(
                  (q) => `
                <div class="scut-q-item">
                  <strong style="color:var(--ink-primary);">${escapeHtml(q.fisherPoint)}:</strong> ${escapeHtml(q.prompt)}
                  <input type="text" class="circle-proof-input" style="margin-top:6px;" data-scut-note="${q.id}" value="${escapeHtml(audit.notes[q.id] || "")}" placeholder="Record field note or evidence..." aria-label="${escapeHtml(q.fisherPoint)} note" />
                </div>
              `
                )
                .join("")}
            </div>
          `
          ).join("")}
        </div>
      </div>
    `;

    els.scuttlebuttStage.querySelectorAll("[data-ceo-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        audit.ceoScores[btn.dataset.ceoId] = btn.dataset.ceoVal;
        saveScuttlebuttData();
        renderScuttlebuttLab();
      });
    });

    els.scuttlebuttStage.querySelectorAll("[data-scut-note]").forEach((inp) => {
      inp.addEventListener("input", () => {
        audit.notes[inp.dataset.scutNote] = inp.value;
        saveScuttlebuttData();
      });
    });

    const pushBtn = els.scuttlebuttStage.querySelector("#scut-push-memo-btn");
    if (pushBtn) {
      pushBtn.addEventListener("click", () => {
        memo.mgmtRating = earned >= 75 ? "owner" : earned >= 50 ? "capable" : "redflag";
        const noteLine = `CEO Lie-Detector Score: ${earned}/100 (${verdict}, ${graded}/10 criteria audited).`;
        memo.mgmtNotes = memo.mgmtNotes ? `${noteLine}\n${memo.mgmtNotes}` : noteLine;
        memo.isExample = false;
        memo.updatedAt = Date.now();
        saveMemos();
        renderMemoBuilder();
        setWorkshopTool("memo");
      });
    }

    const pktBtn = els.scuttlebuttStage.querySelector("#scut-packet-btn");
    if (pktBtn) pktBtn.addEventListener("click", exportCommitteePacketMarkdown);
  }

  function exportCommitteePacketMarkdown() {
    const memo = getActiveMemo();
    const sc = computeScratchpadMetrics(state.tdScratch);
    const audit = state.scuttlebuttData[memo.id] || { ceoScores: {}, notes: {} };
    let ceoPts = 0;
    CEO_CRITERIA.forEach((c) => {
      if (audit.ceoScores[c.id] === "pass") ceoPts += 10;
      else if (audit.ceoScores[c.id] === "mixed") ceoPts += 5;
    });
    const biasNames = (memo.biasNums || [])
      .map((n) => {
        const b = MISJUDGMENT_25.find((x) => x.num === n);
        return b ? `#${b.num} ${b.name}` : `#${n}`;
      })
      .join(", ");

    const slug = (memo.company || "investment-committee-packet").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const lines = [
      `# Investment Committee Packet — ${memo.company || "Untitled Company"}${memo.ticker ? ` (${memo.ticker})` : ""}`,
      ``,
      `*Compiled ${new Date().toISOString().slice(0, 10)} · The Buffett & Munger Archive (Omaha Apprentice Workbench)*`,
      ``,
      `---`,
      ``,
      `## 1. Executive Verdict & Circle of Competence`,
      `- **Verdict:** ${computeMemoVerdict(memo).label}`,
      `- **Circle Classification:** ${memo.circle}`,
      `- **Moat:** ${memo.moatRating} (${memo.moatSource})`,
      `- **Business Model:** ${memo.model || "—"}`,
      `- **Moat Defense ($10B Rival Test):** ${memo.moatNotes || "—"}`,
      ``,
      `## 2. 10-K Financials, Owner Earnings & Buffett's $1 Test`,
      `- **Price / Market Cap:** ${memo.price || "—"}`,
      `- **Conservative Intrinsic Value:** ${memo.iv || "—"} (**${memo.mos || 0}% Margin of Safety**)`,
      `- **10-K Lab Snapshot (${state.tdScratch.company} · ${sc.horizon}-Yr):** Yr ${sc.horizon} Owner Earnings = $${sc.yr5Oe.toFixed(1)}M | OE Yield = ${sc.oeYield.toFixed(1)}% | Avg Tang. ROIC = ${sc.avgRoic.toFixed(1)}% | Incremental ROIIC = ${sc.incRoic.toFixed(1)}% | **Buffett $1 Retained Earnings Test = $${sc.dollarTestRatio.toFixed(2)}**`,
      `- **Valuation Notes:** ${memo.valNotes || "—"}`,
      ``,
      `## 3. Qualitative Edge: CEO Lie-Detector & Fisher Scuttlebutt`,
      `- **CEO Stewardship Audit:** ${ceoPts} / 100 (${memo.mgmtRating})`,
      `- **Management Notes:** ${memo.mgmtNotes || "—"}`,
      ...SCUTTLEBUTT_KIT.flatMap((g) =>
        g.questions
          .filter((q) => (audit.notes[q.id] || "").trim())
          .map((q) => `  - **${q.fisherPoint} (${g.group}):** ${audit.notes[q.id]}`)
      ),
      ``,
      `## 4. Munger Inversion & Pre-Mortem`,
      `- **Flagged Talk Eleven Biases:** ${biasNames || "None selected"}`,
      `- **How Could This Permanently Lose Capital Over 10 Years?**`,
      `${memo.premortem || "—"}`,
      ``,
      `---`,
      `*Educational framework only — never financial advice.*`
    ];
    triggerFileDownload(`committee-packet-${slug}.md`, lines.join("\n"), "text/markdown;charset=utf-8");
    showDeskStatus(`Exported complete 1-Click Investment Committee Packet for ${memo.company || "active company"}.`);
  }

  function registerServiceWorker() {
    if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("./sw.js", { updateViaCache: "none" })
          .then((reg) => {
            if (reg && typeof reg.update === "function") reg.update().catch(() => {});
          })
          .catch(() => {
            // Graceful no-op if SW registration is unavailable
          });
      });
    }
  }

  function bindEvents() {
    // Theme toggle
    if (els.themeToggleBtn) els.themeToggleBtn.addEventListener("click", toggleTheme);

    // "Today from Omaha" Daily Briefing modal controls
    if (els.dailyBriefingBtn) {
      els.dailyBriefingBtn.addEventListener("click", openDailyBriefing);
    }
    if (els.dailyCloseBtn) {
      els.dailyCloseBtn.addEventListener("click", closeDailyBriefing);
    }
    if (els.dailyBackdrop) {
      els.dailyBackdrop.addEventListener("click", closeDailyBriefing);
    }
    if (els.dailyPreviewBtn) {
      els.dailyPreviewBtn.addEventListener("click", () => {
        state.dailyOffset = (state.dailyOffset || 0) - 1;
        state.dailyQuizChoice = null;
        renderDailyBriefing();
      });
    }

    // Masthead Universal Search button (Cmd/Ctrl + K)
    if (els.quickSearchBtn) els.quickSearchBtn.addEventListener("click", openCommandPalette);

    if (els.globalSearch) {
      els.globalSearch.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        state.visibleLimit = 18;
        if (els.searchClearBtn) els.searchClearBtn.hidden = state.searchQuery.length === 0;

        // Also auto-select a matching disciple if the search matches a disciple's name
        const q = state.searchQuery.trim().toLowerCase();
        if (q.length >= 2) {
          const matchedDisciple = DISCIPLES.find((d) => d.name.toLowerCase().includes(q));
          if (matchedDisciple) {
            state.activeDiscipleId = matchedDisciple.id;
            renderDisciples();
          }
        }

        renderCatalog();
      });
    }

    if (els.searchClearBtn) {
      els.searchClearBtn.addEventListener("click", () => {
        state.searchQuery = "";
        if (els.globalSearch) els.globalSearch.value = "";
        els.searchClearBtn.hidden = true;
        renderCatalog();
        if (els.globalSearch) els.globalSearch.focus();
      });
    }

    // Right-Side Year Scroller controls
    if (els.yearRailAll) els.yearRailAll.addEventListener("click", () => setSelectedYear(null));
    if (els.yearResetBtn) els.yearResetBtn.addEventListener("click", () => setSelectedYear(null));
    if (els.yearPrevBtn) els.yearPrevBtn.addEventListener("click", () => stepSelectedYear(-1));
    if (els.yearNextBtn) els.yearNextBtn.addEventListener("click", () => stepSelectedYear(1));
    if (els.yearCopyBtn) {
      els.yearCopyBtn.addEventListener("click", copyYearShareLink);
    }

    // Buffett TV controls
    if (els.tvChannels) {
      els.tvChannels.querySelectorAll(".channel-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.tvMarathonId = null;
          state.tvChannel = btn.dataset.channel;
          state.tvCustomVideo = null;
          els.tvChannels.querySelectorAll(".channel-btn").forEach((b) => {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", String(active));
          });
          renderMarathons();
          rebuildTvQueue(false);
        });
      });
    }

    if (els.tvQueueSearch) {
      els.tvQueueSearch.addEventListener("input", (e) => {
        state.tvQueueQuery = e.target.value;
        if (els.tvQueueClear) {
          els.tvQueueClear.hidden = state.tvQueueQuery.length === 0;
        }
        renderTvQueue();
      });
    }

    if (els.tvQueueClear) {
      els.tvQueueClear.addEventListener("click", () => {
        state.tvQueueQuery = "";
        if (els.tvQueueSearch) {
          els.tvQueueSearch.value = "";
          els.tvQueueSearch.focus();
        }
        els.tvQueueClear.hidden = true;
        renderTvQueue();
      });
    }

    if (els.tvUnwatchedToggle) {
      els.tvUnwatchedToggle.addEventListener("click", () => {
        state.tvUnwatchedOnly = !state.tvUnwatchedOnly;
        els.tvUnwatchedToggle.setAttribute("aria-pressed", String(state.tvUnwatchedOnly));
        renderTvQueue();
      });
    }

    if (els.tvContinueBanner) {
      els.tvContinueBanner.addEventListener("click", () => {
        const vidId = els.tvContinueBanner.dataset.videoId;
        const startSec = Number(els.tvContinueBanner.dataset.startSec || 0);
        if (vidId) jumpToVideoTimestamp(vidId, startSec);
      });
    }

    if (els.tvMarathonExitBtn) {
      els.tvMarathonExitBtn.addEventListener("click", exitMarathon);
    }

    if (els.tvSubTabs) {
      els.tvSubTabs.querySelectorAll("[data-tv-sub]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setTvSubTab(btn.dataset.tvSub);
        });
      });
    }

    if (els.tvAgmJumpBtn) {
      els.tvAgmJumpBtn.addEventListener("click", () => {
        setTvSubTab("agm");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    if (els.tvSiPlayAllBtn) {
      els.tvSiPlayAllBtn.addEventListener("click", () => {
        streamAllSuperinvestors();
      });
    }

    if (els.tvSiSearch) {
      els.tvSiSearch.addEventListener("input", () => {
        state.tvSuperinvestorQuery = els.tvSiSearch.value || "";
        renderSuperinvestorsVault();
      });
    }

    if (els.tvAgmPlayAllBtn) {
      els.tvAgmPlayAllBtn.addEventListener("click", () => {
        if (state.tvMarathonId === "all-agms-chronological") {
          exitMarathon();
        } else {
          startAllAgmsChronological();
        }
      });
    }

    if (els.tvAgmSortBtn) {
      els.tvAgmSortBtn.addEventListener("click", () => {
        state.agmVaultSort = state.agmVaultSort === "desc" ? "asc" : "desc";
        renderAgmVault();
      });
    }

    if (els.tvAgmDecades) {
      els.tvAgmDecades.querySelectorAll("[data-agm-decade]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.agmVaultDecade = btn.dataset.agmDecade || "all";
          els.tvAgmDecades.querySelectorAll("[data-agm-decade]").forEach((b) => {
            const active = b.dataset.agmDecade === state.agmVaultDecade;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", String(active));
          });
          renderAgmVault();
        });
      });
    }

    if (els.tvAgmSearch) {
      els.tvAgmSearch.addEventListener("input", (e) => {
        state.agmVaultQuery = e.target.value || "";
        renderAgmVault();
      });
    }

    els.tvTuneInBtn.addEventListener("click", () => tuneInAndPlay());
    els.tvPrevBtn.addEventListener("click", () => advanceTv(-1));
    els.tvNextBtn.addEventListener("click", () => advanceTv(1));

    if (els.tvSpeedBtn) {
      els.tvSpeedBtn.addEventListener("click", () => {
        const idx = TV_SPEEDS.indexOf(state.tvSpeed);
        state.tvSpeed = TV_SPEEDS[(idx + 1) % TV_SPEEDS.length];
        applyTvPlaybackRate();
        if (els.tvRadioSub) {
          const item = getActiveTvItem();
          if (item) els.tvRadioSub.textContent = `${item.year} · ${item.author} · ${item.sourceName} · ${state.tvSpeed}× speed`;
        }
      });
    }

    if (els.tvRadioBtn) {
      els.tvRadioBtn.addEventListener("click", () => setTvRadioMode(!state.tvRadioMode));
    }
    if (els.tvRadioExitBtn) {
      els.tvRadioExitBtn.addEventListener("click", () => setTvRadioMode(false));
    }
    if (els.tvRadioToggleBtn) {
      els.tvRadioToggleBtn.addEventListener("click", () => {
        if (!ytPlayer) {
          tuneInAndPlay();
          return;
        }
        if (state.tvIsPlaying) {
          ytPlayer.pauseVideo();
        } else {
          ytPlayer.playVideo();
        }
      });
    }

    if (els.tvNoteBtn) {
      els.tvNoteBtn.addEventListener("click", openNoteComposer);
    }
    if (els.tvNoteComposer) {
      els.tvNoteComposer.addEventListener("submit", saveCurrentVideoNote);
    }
    if (els.tvNoteCancelBtn) {
      els.tvNoteCancelBtn.addEventListener("click", () => {
        if (els.tvNoteComposer) els.tvNoteComposer.hidden = true;
      });
    }

    if (els.tvWatchedBtn) {
      els.tvWatchedBtn.addEventListener("click", toggleActiveVideoWatched);
    }

    els.tvShuffleBtn.addEventListener("click", () => {
      state.tvShuffle = !state.tvShuffle;
      els.tvShuffleBtn.setAttribute("aria-pressed", String(state.tvShuffle));
      els.tvShuffleBtn.textContent = `Shuffle: ${state.tvShuffle ? "On" : "Off"}`;
    });

    els.tvTheaterBtn.addEventListener("click", () => {
      state.tvTheater = !state.tvTheater;
      els.tvTheaterBtn.setAttribute("aria-pressed", String(state.tvTheater));
      els.tvDeck.classList.toggle("theater-mode", state.tvTheater);
    });

    // Single-Section Top Menu Navigation (Idea 2: Buffett TV landing)
    if (els.mainNav) {
      els.mainNav.querySelectorAll(".nav-link[data-section]").forEach((link) => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          setActiveSection(link.dataset.section);
        });
      });
    }

    if (els.brandHome) {
      els.brandHome.addEventListener("click", (e) => {
        e.preventDefault();
        setActiveSection("buffett-tv");
      });
    }

    if (els.tvDojoRankBtn) {
      els.tvDojoRankBtn.addEventListener("click", (e) => {
        e.preventDefault();
        setDojoSubTab("scorecard");
        setActiveSection("study");
      });
    }

    document.querySelectorAll("[data-section-target]").forEach((el) => {
      if (el === els.brandHome || el === els.tvDojoRankBtn) return;
      el.addEventListener("click", (e) => {
        e.preventDefault();
        setActiveSection(el.dataset.sectionTarget);
      });
    });

    // Library sub-tabs (Catalog / Dossiers / Books / Disciples)
    if (els.librarySubTabs) {
      els.librarySubTabs.querySelectorAll("[data-library-sub]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setLibrarySubTab(btn.dataset.librarySub);
        });
      });
    }

    // Apprentice's Dojo sub-tabs & controls
    if (els.dojoSubTabs) {
      els.dojoSubTabs.querySelectorAll("[data-dojo-sub]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setDojoSubTab(btn.dataset.dojoSub);
        });
      });
    }

    if (els.circleLogToggle) {
      els.circleLogToggle.querySelectorAll("[data-circle-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setCircleSubTab(btn.dataset.circleTab);
        });
      });
    }

    if (els.dojoLaunchDailyBtn) {
      els.dojoLaunchDailyBtn.addEventListener("click", openDailyBriefing);
    }

    if (els.dojoExportPartnerTopBtn) {
      els.dojoExportPartnerTopBtn.addEventListener("click", exportAnnualPartnerLetter);
    }

    if (els.tdModeToggle) {
      els.tdModeToggle.querySelectorAll("[data-td-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const m = btn.dataset.tdMode;
          state.tdMode = m === "forensics" ? "forensics" : m === "scratchpad" ? "scratchpad" : "blind";
          renderTeardownLab();
        });
      });
    }

    if (els.tdTierTabs) {
      els.tdTierTabs.querySelectorAll("[data-td-tier]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.tdTierFilter = btn.dataset.tdTier || "all";
          els.tdTierTabs.querySelectorAll("[data-td-tier]").forEach((b) => {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", String(active));
          });
          renderTeardownLab();
        });
      });
    }

    if (els.pcModeToggle) {
      els.pcModeToggle.querySelectorAll("[data-pc-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const m = btn.dataset.pcMode;
          state.pcMode = m === "oppcost" ? "oppcost" : m === "stress" ? "stress" : "card";
          renderPunchCardHub();
        });
      });
    }

    if (els.pcExportLetterBtn) {
      els.pcExportLetterBtn.addEventListener("click", exportAnnualPartnerLetter);
    }

    if (els.pcPrintLetterBtn) {
      els.pcPrintLetterBtn.addEventListener("click", printAnnualPartnerLetter);
    }

    if (els.srsModeToggle) {
      els.srsModeToggle.querySelectorAll("[data-srs-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.srsMode = btn.dataset.srsMode === "exam" ? "exam" : "queue";
          renderSrsHub();
        });
      });
    }

    if (els.srsOpenQuizBtn) {
      els.srsOpenQuizBtn.addEventListener("click", () => {
        state.fcMode = "quiz";
        if (els.fcModeToggle) {
          els.fcModeToggle.querySelectorAll("[data-fc-mode]").forEach((b) => {
            b.classList.toggle("active", b.dataset.fcMode === "quiz");
          });
        }
        state.fcFlipped = false;
        state.fcQuizAnswered = null;
        prepareQuizChoicesForCurrent();
        renderFlashcards();
        setWorkshopTool("flashcards");
        setActiveSection("workshop");
      });
    }

    if (els.dossiersSubTabs) {
      els.dossiersSubTabs.querySelectorAll("[data-dossiers-sub]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setDossiersSubTab(btn.dataset.dossiersSub);
        });
      });
    }

    if (els.casesSubTabs) {
      els.casesSubTabs.querySelectorAll("[data-cases-sub]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setCasesSubTab(btn.dataset.casesSub);
        });
      });
    }

    if (els.simResetBtn) {
      els.simResetBtn.addEventListener("click", () => {
        if (Object.keys(state.simAnswers || {}).length === 0) return;
        state.simAnswers = {};
        saveSimAnswers();
        renderSimulator();
        renderNotebookPanel();
        renderDojoScorecard();
        updateDailyTriggerUi();
      });
    }

    // Mini-player controls
    els.miniToggleBtn.addEventListener("click", () => {
      if (!ytPlayer) return;
      if (state.tvIsPlaying) {
        ytPlayer.pauseVideo();
      } else {
        ytPlayer.playVideo();
      }
    });
    els.miniNextBtn.addEventListener("click", () => advanceTv(1));
    els.miniReturnBtn.addEventListener("click", () => {
      state.tvSubTab = "studio";
      setActiveSection("buffett-tv");
    });
    els.miniCloseBtn.addEventListener("click", () => {
      if (ytPlayer && typeof ytPlayer.pauseVideo === "function") {
        ytPlayer.pauseVideo();
      }
      state.tvTunedIn = false;
      state.tvIsPlaying = false;
      els.tvFacade.hidden = false;
      els.tvMiniBar.hidden = true;
      syncTvBackgroundDocking();
    });

    // Catalog Filters
    els.typeTabs.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.typeFilter = btn.dataset.type;
        state.visibleLimit = 18;
        els.typeTabs.querySelectorAll(".filter-tab").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderCatalog();
      });
    });

    els.speakerToggle.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.authorFilter = btn.dataset.author;
        state.visibleLimit = 18;
        els.speakerToggle.querySelectorAll(".seg-btn").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderCatalog();
      });
    });

    els.topicChips.querySelectorAll(".topic-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.topicFilter = btn.dataset.topic;
        state.visibleLimit = 18;
        els.topicChips.querySelectorAll(".topic-chip").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderCatalog();
      });
    });

    // Grid / Ledger view toggle
    [els.viewGridBtn, els.viewLedgerBtn].forEach((btn) => {
      btn.addEventListener("click", () => {
        state.viewMode = btn.dataset.view;
        els.viewGridBtn.classList.toggle("active", state.viewMode === "grid");
        els.viewGridBtn.setAttribute("aria-pressed", String(state.viewMode === "grid"));
        els.viewLedgerBtn.classList.toggle("active", state.viewMode === "ledger");
        els.viewLedgerBtn.setAttribute("aria-pressed", String(state.viewMode === "ledger"));
        renderCatalog();
      });
    });

    els.resetFiltersBtn.addEventListener("click", resetAllFilters);

    els.loadMoreBtn.addEventListener("click", () => {
      state.visibleLimit += 24;
      renderCatalog();
    });

    // Analytical Workshop 3-Suite Switcher, Tabs, Inputs & Presets
    if (els.workshopGroupTabs) {
      els.workshopGroupTabs.querySelectorAll("[data-wgroup]").forEach((btn) => {
        btn.addEventListener("click", () => setWorkshopGroup(btn.dataset.wgroup, true));
      });
    }

    if (els.workshopTabs) {
      els.workshopTabs.querySelectorAll(".filter-tab").forEach((btn) => {
        btn.addEventListener("click", () => setWorkshopTool(btn.dataset.tool));
      });
    }

    document.querySelectorAll("[data-kelly-preset]").forEach((btn) => {
      btn.addEventListener("click", () => applyKellyPreset(btn.dataset.kellyPreset));
    });
    [els.klProb, els.klUp, els.klDown, els.klFrac, els.klCap].forEach((inp) => {
      if (inp) {
        inp.addEventListener("input", () => {
          document.querySelectorAll("[data-kelly-preset]").forEach((b) => b.classList.remove("active"));
          renderKellyLab();
        });
      }
    });

    document.querySelectorAll("[data-oe-preset]").forEach((btn) => {
      btn.addEventListener("click", () => applyOwnerEarningsPreset(btn.dataset.oePreset));
    });

    [
      els.oeNetIncome,
      els.oeDa,
      els.oeCapex,
      els.oeWc,
      els.oeGrowth,
      els.oeDiscount,
      els.oeTerminal,
      els.oeMos
    ].forEach((inp) => {
      if (inp) inp.addEventListener("input", renderOwnerEarnings);
    });

    [els.cmpInit, els.cmpContrib, els.cmpReturn, els.cmpFee, els.cmpYears].forEach((inp) => {
      if (inp) inp.addEventListener("input", renderCompoundingChart);
    });

    document.querySelectorAll("[data-chk-preset]").forEach((btn) => {
      btn.addEventListener("click", () => applyChecklistPreset(btn.dataset.chkPreset));
    });

    // 70-Yr Track Record Controls (Berkshire 1965–2025 + Partnership 1957–1969)
    if (els.trDatasetToggle) {
      els.trDatasetToggle.querySelectorAll("[data-tr-dataset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.trackDataset = btn.dataset.trDataset === "partnership" ? "partnership" : "berkshire";
          els.trDatasetToggle.querySelectorAll("[data-tr-dataset]").forEach((b) => {
            b.classList.toggle("active", b === btn);
          });
          if (els.trEraPills) {
            els.trEraPills.hidden = state.trackDataset === "partnership";
          }
          renderTrackRecord();
        });
      });
    }

    if (els.trEraPills) {
      els.trEraPills.querySelectorAll("[data-tr-era]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.trackEra = btn.dataset.trEra;
          els.trEraPills.querySelectorAll("[data-tr-era]").forEach((b) => {
            b.classList.toggle("active", b === btn);
          });
          renderTrackRecord();
        });
      });
    }

    if (els.trScaleToggle) {
      els.trScaleToggle.querySelectorAll("[data-tr-scale]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.trackScale = btn.dataset.trScale;
          els.trScaleToggle.querySelectorAll("[data-tr-scale]").forEach((b) => {
            b.classList.toggle("active", b === btn);
          });
          renderTrackRecord();
        });
      });
    }

    if (els.trStakeToggle) {
      els.trStakeToggle.querySelectorAll("[data-tr-stake]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.trackStake = Number(btn.dataset.trStake) || 10000;
          els.trStakeToggle.querySelectorAll("[data-tr-stake]").forEach((b) => {
            b.classList.toggle("active", b === btn);
          });
          renderTrackRecord();
        });
      });
    }

    // Unified Omaha Investment Memo Builder (Workshop Tab 9)
    if (els.memoSelect) {
      els.memoSelect.addEventListener("change", () => {
        state.activeMemoId = els.memoSelect.value;
        renderMemoBuilder();
        renderScuttlebuttLab();
      });
    }
    if (els.memoNewBtn) {
      els.memoNewBtn.addEventListener("click", () => {
        const draft = createBlankMemo("New Company Thesis");
        state.memos.unshift(draft);
        state.activeMemoId = draft.id;
        saveMemos();
        renderMemoBuilder();
        renderScuttlebuttLab();
        renderPunchCard();
        renderDojoScorecard();
        buildUniversalIndex();
        renderNotebookPanel();
        if (els.memoCompany) {
          els.memoCompany.focus();
          els.memoCompany.select();
        }
      });
    }
    if (els.memoLoadSeesBtn) {
      els.memoLoadSeesBtn.addEventListener("click", () => {
        loadExampleMemo("sees");
        renderScuttlebuttLab();
        renderPunchCard();
      });
    }
    if (els.memoLoadAppleBtn) {
      els.memoLoadAppleBtn.addEventListener("click", () => {
        loadExampleMemo("apple");
        renderScuttlebuttLab();
        renderPunchCard();
      });
    }
    if (els.memoDeleteBtn) {
      els.memoDeleteBtn.addEventListener("click", () => {
        if (state.memos.length <= 1) {
          state.memos = [createBlankMemo("Untitled Company")];
        } else {
          state.memos = state.memos.filter((m) => m.id !== state.activeMemoId);
        }
        state.activeMemoId = state.memos[0].id;
        saveMemos();
        renderMemoBuilder();
        renderScuttlebuttLab();
        renderPunchCard();
        renderDojoScorecard();
        buildUniversalIndex();
        renderNotebookPanel();
      });
    }
    if (els.memoExportBtn) {
      els.memoExportBtn.addEventListener("click", exportActiveMemoMarkdown);
    }
    if (els.memoPacketBtn) {
      els.memoPacketBtn.addEventListener("click", exportCommitteePacketMarkdown);
    }
    if (els.memoPrintBtn) {
      els.memoPrintBtn.addEventListener("click", () => {
        document.body.classList.add("printing-memo");
        const cleanup = () => document.body.classList.remove("printing-memo");
        window.addEventListener("afterprint", cleanup, { once: true });
        window.print();
        setTimeout(cleanup, 1500);
      });
    }
    if (els.memoPullLabsBtn) {
      els.memoPullLabsBtn.addEventListener("click", pullWorkshopLabsIntoMemo);
    }
    if (els.memoSendPunchcardBtn) {
      els.memoSendPunchcardBtn.addEventListener("click", () => {
        const activeMemo = getActiveMemo();
        state.pcComposerMode = "punch";
        state.pcSelectedMemoId = activeMemo ? activeMemo.id : "";
        setDojoSubTab("punchcard");
        setActiveSection("study");
      });
    }
    const memoFieldIds = [
      "memoCompany",
      "memoTicker",
      "memoCircle",
      "memoModel",
      "memoMoatRating",
      "memoMoatSource",
      "memoMoatNotes",
      "memoPrice",
      "memoIv",
      "memoMos",
      "memoValNotes",
      "memoMgmtRating",
      "memoAction",
      "memoMgmtNotes",
      "memoPremortem"
    ];
    memoFieldIds.forEach((k) => {
      const el = els[k];
      if (!el) return;
      const evt = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(evt, syncMemoFromInputs);
    });

    // Berkshire Empire & Insurance Float Controls (Workshop Tab 5)
    if (els.empireSectorPills) {
      els.empireSectorPills.querySelectorAll("[data-emp-sector]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.empireSector = btn.dataset.empSector;
          els.empireSectorPills.querySelectorAll("[data-emp-sector]").forEach((b) => {
            b.classList.toggle("active", b === btn);
          });
          renderEmpireSubsidiaries();
        });
      });
    }

    if (els.empireScaleToggle) {
      els.empireScaleToggle.querySelectorAll("[data-emp-scale]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.empireScale = btn.dataset.empScale;
          els.empireScaleToggle.querySelectorAll("[data-emp-scale]").forEach((b) => {
            b.classList.toggle("active", b === btn);
          });
          renderEmpireOverview();
        });
      });
    }

    if (els.empireMetricToggle) {
      els.empireMetricToggle.querySelectorAll("[data-emp-metric]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.empireMetric = btn.dataset.empMetric;
          els.empireMetricToggle.querySelectorAll("[data-emp-metric]").forEach((b) => {
            b.classList.toggle("active", b === btn);
          });
          renderEmpireOverview();
        });
      });
    }

    if (els.empireSearch) {
      els.empireSearch.addEventListener("input", (e) => {
        state.empireSearchQuery = e.target.value;
        renderEmpireSubsidiaries();
      });
    }

    // Mastery Flashcards & Active-Recall Quiz Controls (Workshop Tab 6)
    if (els.fcDeckPills) {
      els.fcDeckPills.querySelectorAll("[data-fc-deck]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.fcDeck = btn.dataset.fcDeck;
          els.fcDeckPills.querySelectorAll("[data-fc-deck]").forEach((b) => {
            b.classList.toggle("active", b === btn);
          });
          rebuildFlashcardOrder(false);
          renderFlashcards();
        });
      });
    }

    if (els.fcModeToggle) {
      els.fcModeToggle.querySelectorAll("[data-fc-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.fcMode = btn.dataset.fcMode;
          els.fcModeToggle.querySelectorAll("[data-fc-mode]").forEach((b) => {
            b.classList.toggle("active", b === btn);
          });
          state.fcFlipped = false;
          state.fcQuizAnswered = null;
          prepareQuizChoicesForCurrent();
          renderFlashcards();
        });
      });
    }

    if (els.fcUnmasteredBtn) {
      els.fcUnmasteredBtn.addEventListener("click", () => {
        state.fcUnmasteredOnly = !state.fcUnmasteredOnly;
        els.fcUnmasteredBtn.setAttribute("aria-pressed", String(state.fcUnmasteredOnly));
        els.fcUnmasteredBtn.classList.toggle("active-toggle", state.fcUnmasteredOnly);
        rebuildFlashcardOrder(false);
        renderFlashcards();
      });
    }

    if (els.fcShuffleBtn) {
      els.fcShuffleBtn.addEventListener("click", () => {
        rebuildFlashcardOrder(true);
        renderFlashcards();
      });
    }

    // Side-by-Side Comparison Lens Controls (Workshop Tab 7)
    if (els.cmpLensMode) {
      els.cmpLensMode.querySelectorAll("[data-cmp-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.compareMode = btn.dataset.cmpMode;
          const presets = COMPARE_PRESETS[state.compareMode] || [];
          state.compareIdA = presets[0]?.a || "";
          state.compareIdB = presets[0]?.b || "";
          syncCompareModeTabs();
          renderCompareLens();
        });
      });
    }

    if (els.cmpSelectA) {
      els.cmpSelectA.addEventListener("change", (e) => {
        state.compareIdA = e.target.value;
        renderCompareLens();
      });
    }

    if (els.cmpSelectB) {
      els.cmpSelectB.addEventListener("change", (e) => {
        state.compareIdB = e.target.value;
        renderCompareLens();
      });
    }

    if (els.cmpSwapBtn) {
      els.cmpSwapBtn.addEventListener("click", () => {
        const tmp = state.compareIdA;
        state.compareIdA = state.compareIdB;
        state.compareIdB = tmp;
        renderCompareLens();
      });
    }

    // Buyback & Look-Through Earnings Lab Controls (Workshop Tab 8)
    document.querySelectorAll("[data-bb-preset]").forEach((btn) => {
      btn.addEventListener("click", () => applyBuybackPreset(btn.dataset.bbPreset));
    });
    [els.bbIv, els.bbPrice, els.bbShares, els.bbCash, els.bbEps, els.bbPayout, els.bbRoic, els.bbTax].forEach((inp) => {
      if (inp) {
        inp.addEventListener("input", () => {
          document.querySelectorAll("[data-bb-preset]").forEach((b) => b.classList.remove("active"));
          renderBuybackLab();
        });
      }
    });

    // Print Study Syllabus button
    if (els.printSyllabusBtn) {
      els.printSyllabusBtn.addEventListener("click", () => window.print());
    }

    // Berkshire Case Studies filter tabs
    if (els.caseFilterTabs) {
      els.caseFilterTabs.querySelectorAll(".filter-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.caseArchetypeFilter = btn.dataset.archetype;
          els.caseFilterTabs.querySelectorAll(".filter-tab").forEach((b) => {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", String(active));
          });
          renderCaseStudies();
        });
      });
    }

    // 25 Tendencies of Human Misjudgment category & search filters
    if (els.biasCategoryTabs) {
      els.biasCategoryTabs.querySelectorAll(".filter-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.biasCategoryFilter = btn.dataset.category;
          els.biasCategoryTabs.querySelectorAll(".filter-tab").forEach((b) => {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", String(active));
          });
          renderMisjudgmentAtlas();
        });
      });
    }

    if (els.biasSearch) {
      els.biasSearch.addEventListener("input", (e) => {
        state.biasSearchQuery = e.target.value;
        renderMisjudgmentAtlas();
      });
    }

    // Mental Models Atlas, Wisdom Concordance, Berkshire Glossary & Munger's 25 Biases tabs
    if (els.concordanceModeTabs) {
      els.concordanceModeTabs.querySelectorAll(".filter-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          setConcordanceMode(btn.dataset.mode);
        });
      });
    }

    if (els.mmDisciplineTabs) {
      els.mmDisciplineTabs.querySelectorAll("[data-mm-disc]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.mmDiscipline = btn.dataset.mmDisc || "all";
          els.mmDisciplineTabs.querySelectorAll("[data-mm-disc]").forEach((b) => {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", String(active));
          });
          renderMentalModels();
        });
      });
    }

    if (els.mmSearch) {
      els.mmSearch.addEventListener("input", (e) => {
        state.mmSearchQuery = e.target.value;
        renderMentalModels();
      });
    }

    if (els.mmDensityToggle) {
      els.mmDensityToggle.querySelectorAll("[data-mm-density]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.mmDensity;
          state.mmDensity = val === "expanded" ? "expanded" : val === "compact" ? "compact" : "index";
          els.mmDensityToggle.querySelectorAll("[data-mm-density]").forEach((b) => {
            b.classList.toggle("active", b === btn);
          });
          renderMentalModels();
        });
      });
    }

    // Cases Ledger / Grid Toggle, Search & Sort (Idea C)
    if (els.caseViewToggle) {
      els.caseViewToggle.querySelectorAll("[data-case-view]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.caseViewMode = btn.dataset.caseView === "grid" ? "grid" : "ledger";
          els.caseViewToggle.querySelectorAll("[data-case-view]").forEach((b) => {
            b.classList.toggle("active", b === btn);
          });
          renderCaseStudies();
        });
      });
    }

    if (els.caseSearch) {
      els.caseSearch.addEventListener("input", (e) => {
        state.caseSearchQuery = e.target.value;
        renderCaseStudies();
      });
    }

    if (els.caseSort) {
      els.caseSort.addEventListener("change", (e) => {
        state.caseSortBy = e.target.value || "year-desc";
        renderCaseStudies();
      });
    }

    // Shared Dossier Drawer Controls (Ideas A & C)
    if (els.dossierBackdrop) {
      els.dossierBackdrop.addEventListener("click", closeDossier);
    }
    if (els.dossierCloseBtn) {
      els.dossierCloseBtn.addEventListener("click", closeDossier);
    }
    if (els.dossierPrevBtn) {
      els.dossierPrevBtn.addEventListener("click", () => stepDossier(-1));
    }
    if (els.dossierNextBtn) {
      els.dossierNextBtn.addEventListener("click", () => stepDossier(1));
    }

    // Scroll Reading Progress Line (Idea E)
    window.addEventListener("scroll", updateReadingProgressBar, { passive: true });
    window.addEventListener("resize", updateReadingProgressBar, { passive: true });

    if (els.maximAuthorToggle) {
      els.maximAuthorToggle.querySelectorAll(".seg-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.maximAuthorFilter = btn.dataset.maximAuthor;
          els.maximAuthorToggle.querySelectorAll(".seg-btn").forEach((b) => {
            b.classList.toggle("active", b === btn);
          });
          renderMaxims();
        });
      });
    }

    if (els.maximSearch) {
      els.maximSearch.addEventListener("input", (e) => {
        state.maximSearchQuery = e.target.value;
        renderMaxims();
      });
    }

    if (els.glossaryCatTabs) {
      els.glossaryCatTabs.querySelectorAll(".filter-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.glossaryCatFilter = btn.dataset.gcat;
          els.glossaryCatTabs.querySelectorAll(".filter-tab").forEach((b) => {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", String(active));
          });
          renderGlossary();
        });
      });
    }

    if (els.glossarySearch) {
      els.glossarySearch.addEventListener("input", (e) => {
        state.glossarySearchQuery = e.target.value;
        renderGlossary();
      });
    }

    // Books Shelf filter tabs
    if (els.bookShelfTabs) {
      els.bookShelfTabs.querySelectorAll(".filter-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.bookShelfFilter = btn.dataset.shelf;
          els.bookShelfTabs.querySelectorAll(".filter-tab").forEach((b) => {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", String(active));
          });
          renderBooksShelf();
        });
      });
    }

    // Notable Disciples lineage group tabs
    if (els.discipleGroupTabs) {
      els.discipleGroupTabs.querySelectorAll(".filter-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.discipleGroup = btn.dataset.group;
          state.discipleMediaFilter = "all";
          els.discipleGroupTabs.querySelectorAll(".filter-tab").forEach((b) => {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", String(active));
          });
          renderDisciples();
        });
      });
    }

    // Personal Research Desk Drawer
    els.readingListBtn.addEventListener("click", openDrawer);
    els.closeDrawerBtn.addEventListener("click", closeDrawer);
    els.drawerBackdrop.addEventListener("click", closeDrawer);

    if (els.drawerTabs) {
      els.drawerTabs.querySelectorAll(".drawer-tab").forEach((btn) => {
        btn.addEventListener("click", () => setDrawerTab(btn.dataset.drawerTab));
      });
    }

    if (els.studyNotesInput) {
      els.studyNotesInput.addEventListener("input", (e) => {
        state.studyNotes = e.target.value;
        saveStudyNotes();
        if (els.studyNotesStatus) {
          const words = countWords(state.studyNotes);
          els.studyNotesStatus.textContent = `${words} ${words === 1 ? "word" : "words"} · Auto-saved`;
        }
      });
    }

    if (els.exportMdBtn) {
      els.exportMdBtn.addEventListener("click", exportMarkdownStudyPack);
    }

    if (els.exportPartnerLetterBtn) {
      els.exportPartnerLetterBtn.addEventListener("click", exportAnnualPartnerLetter);
    }

    if (els.deskPrintBtn) {
      els.deskPrintBtn.addEventListener("click", () => {
        closeDrawer();
        setDojoSubTab("tracks");
        setActiveSection("study", { skipScroll: true });
        setTimeout(() => window.print(), 80);
      });
    }

    if (els.exportJsonBtn) {
      els.exportJsonBtn.addEventListener("click", exportJsonBackup);
    }

    if (els.importJsonBtn && els.importJsonInput) {
      els.importJsonBtn.addEventListener("click", () => {
        els.importJsonInput.value = "";
        els.importJsonInput.click();
      });
      els.importJsonInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => importJsonBackupText(String(reader.result || ""));
        reader.onerror = () => showDeskStatus("Unable to read selected file.", true);
        reader.readAsText(file);
      });
    }

    els.clearBookmarksBtn.addEventListener("click", () => {
      state.bookmarks.clear();
      saveBookmarks();
      updateBookmarkUi();
      renderCatalog();
      renderDossiers();
      renderRegimes();
      renderBooksShelf();
      renderDisciples();
    });

    // Global Command Palette Events
    if (els.cmdBackdrop) {
      els.cmdBackdrop.addEventListener("click", closeCommandPalette);
    }
    if (els.cmdCloseBtn) {
      els.cmdCloseBtn.addEventListener("click", closeCommandPalette);
    }
    if (els.cmdInput) {
      els.cmdInput.addEventListener("input", (e) => {
        state.cmdQuery = e.target.value;
        state.cmdActiveIdx = 0;
        renderCommandPaletteResults();
      });
    }
    if (els.cmdScopes) {
      els.cmdScopes.querySelectorAll(".cmd-scope-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.cmdScope = btn.dataset.cmdScope;
          state.cmdActiveIdx = 0;
          els.cmdScopes.querySelectorAll(".cmd-scope-btn").forEach((b) => {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", String(active));
          });
          renderCommandPaletteResults();
          if (els.cmdInput) els.cmdInput.focus();
        });
      });
    }

    // React to hash navigation changes (e.g. #archive, #dojo, #teardowns, #punchcard, #reviews, #year=1988, #tool=buybacks, #regime=regime-gfc)
    window.addEventListener("hashchange", applyUrlHashState);

    // Global Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleCommandPalette();
        return;
      }

      if (state.cmdOpen) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeCommandPalette();
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          if (state.cmdMatches.length > 0) {
            state.cmdActiveIdx = (state.cmdActiveIdx + 1) % state.cmdMatches.length;
            updateCommandActiveRow();
          }
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (state.cmdMatches.length > 0) {
            state.cmdActiveIdx =
              (state.cmdActiveIdx - 1 + state.cmdMatches.length) % state.cmdMatches.length;
            updateCommandActiveRow();
          }
        } else if (e.key === "Enter") {
          e.preventDefault();
          executeCommandPaletteItem(state.cmdActiveIdx);
        }
        return;
      }

      const tag = document.activeElement?.tagName;
      if (state.dossierOpen) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeDossier();
          return;
        }
        if (tag !== "INPUT" && tag !== "TEXTAREA") {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            stepDossier(-1);
            return;
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            stepDossier(1);
            return;
          }
        }
      }

      if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        e.preventDefault();
        openCommandPalette();
      } else if (e.key === "Escape") {
        if (state.dailyOpen) {
          closeDailyBriefing();
        } else if (state.dossierOpen) {
          closeDossier();
        } else {
          closeDrawer();
        }
      }
    });
  }

  /* ========================================================================
     Initialize (Error-Isolated & Early Event Binding)
     ======================================================================== */
  function runSafe(label, fn) {
    try {
      fn();
    } catch (err) {
      if (typeof console !== "undefined" && typeof console.error === "function") {
        console.error(`[Buffett & Munger Archive] ${label} error:`, err);
      }
    }
  }

  /* ========================================================================
     Financial Literacy 101 ("Accounting Is the Language of Business")
     Interactive 3-Statement Simulator · Line-by-Line Decoders · Mastery Quiz
     ======================================================================== */
  function fmtLitK(val) {
    const n = Number(val) || 0;
    if (n === 0) return "$0";
    if (n < 0) return `\u2212$${Math.abs(n)}k`;
    return `$${n}k`;
  }

  function renderLitDecoderCard(line, statementBadge) {
    if (!line) return "";
    return `
      <aside class="lit-decoder-card" aria-live="polite">
        <div class="lit-decoder-head">
          <span class="mono-tag">${escapeHtml(statementBadge)}</span>
          <span class="lit-decoder-amt">${escapeHtml(line.amount)}</span>
        </div>
        <h4 class="lit-decoder-title">${escapeHtml(line.label)}</h4>
        <div class="lit-decoder-block">
          <span class="lit-decoder-label">IN PLAIN ENGLISH</span>
          <p>${escapeHtml(line.plain)}</p>
        </div>
        <div class="lit-decoder-block lit-decoder-analogy">
          <span class="lit-decoder-label">KITCHEN-TABLE ANALOGY</span>
          <p>${escapeHtml(line.analogy)}</p>
        </div>
        <div class="lit-decoder-block lit-decoder-buffett">
          <span class="lit-decoder-label">WARREN &amp; CHARLIE'S LENS</span>
          <p>${escapeHtml(line.buffettCheck)}</p>
        </div>
        <div class="lit-decoder-block lit-decoder-flag">
          <span class="lit-decoder-label">RED FLAG TO WATCH</span>
          <p>${escapeHtml(line.redFlag)}</p>
        </div>
      </aside>
    `;
  }

  function renderLitCameras() {
    if (!els.litCamerasGrid || !FINANCIAL_LITERACY) return;
    els.litCamerasGrid.innerHTML = FINANCIAL_LITERACY.cameras
      .map((cam) => {
        const isActive = state.literacySubTab === cam.id;
        return `
          <button type="button" class="lit-camera-card ${isActive ? "active" : ""}" data-lit-camera="${escapeHtml(
          cam.id
        )}" data-cam-tone="${escapeHtml(cam.id)}">
            <div class="lit-camera-top">
              <span class="mono-tag">${escapeHtml(cam.badge)}</span>
              <span class="lit-camera-analogy">${escapeHtml(cam.analogyTitle)}</span>
            </div>
            <h3 class="lit-camera-title">${escapeHtml(cam.name)}</h3>
            <p class="lit-camera-one">${escapeHtml(cam.oneLiner)}</p>
            <div class="lit-camera-formula">${escapeHtml(cam.formula)}</div>
            <span class="lit-camera-cta">Decode line by line &rarr;</span>
          </button>
        `;
      })
      .join("");

    els.litCamerasGrid.querySelectorAll("[data-lit-camera]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLiteracySubTab(btn.dataset.litCamera);
        const panel = document.querySelector(`[data-lit-panel="${CSS.escape(btn.dataset.litCamera)}"]`);
        if (panel) {
          const topOffset = window.innerWidth >= 1081 ? 132 : 82;
          const rect = panel.getBoundingClientRect();
          if (rect.top > window.innerHeight * 0.65 || rect.top < topOffset) {
            window.scrollBy({ top: rect.top - topOffset, behavior: "smooth" });
          }
        }
      });
    });
  }

  function computeLitSimTotals() {
    const events = FINANCIAL_LITERACY ? FINANCIAL_LITERACY.simulator.events : [];
    const t = {
      revenue: 0,
      cogs: 0,
      opex: 0,
      depr: 0,
      interest: 0,
      tax: 0,
      cash: 0,
      ar: 0,
      ppe: 0,
      defRev: 0,
      debt: 0,
      paidIn: 0,
      dividends: 0,
      cfDepr: 0,
      wcAr: 0,
      wcDefRev: 0,
      capex: 0,
      cffEquity: 0,
      cffDebt: 0,
      cffDiv: 0
    };
    events.forEach((ev) => {
      if (!state.litActiveEvents.has(ev.id)) return;
      Object.keys(ev.impacts).forEach((k) => {
        if (Object.prototype.hasOwnProperty.call(t, k)) {
          t[k] += ev.impacts[k];
        }
      });
    });

    const grossProfit = t.revenue + t.cogs;
    const ebit = grossProfit + t.opex + t.depr;
    const netIncome = ebit + t.interest + t.tax;
    const retainedEarnings = netIncome + t.dividends;
    const totalAssets = t.cash + t.ar + t.ppe;
    const totalLiabilities = t.defRev + t.debt;
    const totalEquity = t.paidIn + retainedEarnings;
    const totalLiabEq = totalLiabilities + totalEquity;

    const wcTotal = t.wcAr + t.wcDefRev;
    const cfo = netIncome + t.cfDepr + wcTotal;
    const cfi = t.capex;
    const cff = t.cffEquity + t.cffDebt + t.cffDiv;
    const endingCash = cfo + cfi + cff;
    // Buffett Owner Earnings estimate: Net Income + D&A - Maintenance CapEx (10k/yr replacement wear)
    const maintCapex = state.litActiveEvents.has("e6") ? -10 : 0;
    const ownerEarnings = netIncome + t.cfDepr + maintCapex;

    return {
      ...t,
      grossProfit,
      ebit,
      netIncome,
      retainedEarnings,
      totalAssets,
      totalLiabilities,
      totalEquity,
      totalLiabEq,
      wcTotal,
      cfo,
      cfi,
      cff,
      endingCash,
      ownerEarnings,
      balanced: totalAssets === totalLiabEq && endingCash === t.cash
    };
  }

  function renderLitSimulator() {
    if (!els.litPanelSimulator || !FINANCIAL_LITERACY) return;
    const sim = FINANCIAL_LITERACY.simulator;
    const events = sim.events;
    const totals = computeLitSimTotals();
    const lastEv = events.find((e) => e.id === state.litLastEventId && state.litActiveEvents.has(e.id)) || null;
    const hl = new Set(lastEv ? lastEv.highlight : []);
    const litCls = (key) => (hl.has(key) ? " is-lit" : "");
    const activeCount = state.litActiveEvents.size;
    const nextUnplayed = events.find((e) => !state.litActiveEvents.has(e.id));

    const eventsHtml = events
      .map((ev) => {
        const on = state.litActiveEvents.has(ev.id);
        const isLast = lastEv && lastEv.id === ev.id;
        return `
          <button type="button" class="lit-event-btn ${on ? "active" : ""} ${isLast ? "is-spotlight" : ""}" data-lit-event="${escapeHtml(
          ev.id
        )}" aria-pressed="${on}">
            <div class="lit-event-top">
              <span class="lit-event-check" aria-hidden="true">${on ? "&#10003;" : "+"}</span>
              <span class="mono-tag">${escapeHtml(ev.step)}</span>
              <span class="lit-event-tag">${escapeHtml(ev.tag)}</span>
            </div>
            <div class="lit-event-title">${escapeHtml(ev.title)}</div>
            <p class="lit-event-desc">${escapeHtml(ev.summary)}</p>
          </button>
        `;
      })
      .join("");

    const narrativeHtml = lastEv
      ? `
        <div class="lit-sim-why">
          <div class="lit-sim-why-top">
            <span class="mono-tag">WHAT JUST HAPPENED &middot; ${escapeHtml(lastEv.step.toUpperCase())}</span>
            <span class="lit-event-tag">${escapeHtml(lastEv.tag)}</span>
          </div>
          <h4>${escapeHtml(lastEv.title)}</h4>
          <p>${escapeHtml(lastEv.why)}</p>
        </div>
      `
      : `
        <div class="lit-sim-why">
          <div class="lit-sim-why-top">
            <span class="mono-tag">BLANK SLATE &middot; DAY 0</span>
          </div>
          <h4>Click "Next Event &rarr;" or toggle any day on the left</h4>
          <p>Start with Day 1 (Open the Shop) to watch how raising money, buying machines, selling on credit, collecting upfront float, and paying dividends ripple across all three statements simultaneously.</p>
        </div>
      `;

    const maxBar = Math.max(Math.abs(totals.netIncome), Math.abs(totals.cfo), 1);
    const niBarPct = Math.round((Math.abs(totals.netIncome) / maxBar) * 100);
    const cfoBarPct = Math.round((Math.abs(totals.cfo) / maxBar) * 100);

    els.litPanelSimulator.innerHTML = `
      <div class="lit-sim-header">
        <div>
          <span class="mono-tag">INTERACTIVE 3-STATEMENT SANDBOX &middot; WATCH EVERY DOLLAR FLOW</span>
          <h3 class="lit-sub-heading">${escapeHtml(sim.companyName)} — Year 1 Live Ledger</h3>
          <p class="lit-sub-intro">${escapeHtml(sim.subtitle)}</p>
        </div>
        <div class="lit-sim-controls">
          <span class="study-overall-pill">${activeCount} / ${events.length} events active</span>
          <button type="button" class="btn-primary btn-sm" id="lit-sim-next-btn" ${nextUnplayed ? "" : "disabled"}>${
      nextUnplayed ? `Next: ${escapeHtml(nextUnplayed.step)} &rarr;` : "All 7 Events Active &#10003;"
    }</button>
          <button type="button" class="btn-outline btn-sm" id="lit-sim-all-btn">Run Full Year</button>
          <button type="button" class="btn-outline btn-sm" id="lit-sim-reset-btn">Reset to $0</button>
        </div>
      </div>

      <div class="lit-sim-grid">
        <div class="lit-sim-events" aria-label="Toggle business events">
          ${eventsHtml}
        </div>

        <div class="lit-sim-right">
          ${narrativeHtml}

          <div class="lit-proof-ribbon">
            <div class="lit-proof-pill ${totals.balanced ? "is-ok" : ""}">
              <strong>Accounting Equation:</strong> Assets (${fmtLitK(totals.totalAssets)}) = Liab (${fmtLitK(
      totals.totalLiabilities
    )}) + Equity (${fmtLitK(totals.totalEquity)}) &#10003;
            </div>
            <div class="lit-proof-pill ${totals.balanced ? "is-ok" : ""}">
              <strong>Cash Tie-Out:</strong> CF Ending Cash (${fmtLitK(totals.endingCash)}) = BS Cash (${fmtLitK(
      totals.cash
    )}) &#10003;
            </div>
          </div>

          <div class="lit-trio-grid">
            <!-- 1. Income Statement -->
            <div class="lit-stmt-card" data-cam-tone="income">
              <div class="lit-stmt-head">
                <span class="mono-tag">1. INCOME STATEMENT</span>
                <span class="lit-stmt-sub">Movie of Year 1</span>
              </div>
              <div class="lit-ledger-rows">
                <div class="lit-row${litCls("is-rev")}"><span>Revenue (Sales)</span><strong>${fmtLitK(totals.revenue)}</strong></div>
                <div class="lit-row${litCls("is-cogs")}"><span>&minus; Cost of Goods (COGS)</span><span>${fmtLitK(totals.cogs)}</span></div>
                <div class="lit-row is-sub"><span>= Gross Profit</span><strong>${fmtLitK(totals.grossProfit)}</strong></div>
                <div class="lit-row${litCls("is-opex")}"><span>&minus; Staff &amp; Rent (OpEx)</span><span>${fmtLitK(totals.opex)}</span></div>
                <div class="lit-row${litCls("is-depr")}"><span>&minus; Depreciation (non-cash)</span><span>${fmtLitK(totals.depr)}</span></div>
                <div class="lit-row is-sub"><span>= Operating Profit (EBIT)</span><strong>${fmtLitK(totals.ebit)}</strong></div>
                <div class="lit-row${litCls("is-int")}"><span>&minus; Loan Interest</span><span>${fmtLitK(totals.interest)}</span></div>
                <div class="lit-row${litCls("is-tax")}"><span>&minus; Income Taxes</span><span>${fmtLitK(totals.tax)}</span></div>
                <div class="lit-row is-total${litCls("is-ni")}"><span>= Net Income (Profit)</span><strong>${fmtLitK(totals.netIncome)}</strong></div>
              </div>
            </div>

            <!-- 2. Balance Sheet -->
            <div class="lit-stmt-card" data-cam-tone="balance">
              <div class="lit-stmt-head">
                <span class="mono-tag">2. BALANCE SHEET</span>
                <span class="lit-stmt-sub">Dec 31 Snapshot</span>
              </div>
              <div class="lit-ledger-rows">
                <div class="lit-row-group">WHAT WE OWN (ASSETS)</div>
                <div class="lit-row${litCls("bs-cash")}"><span>Cash in Bank</span><strong>${fmtLitK(totals.cash)}</strong></div>
                <div class="lit-row${litCls("bs-ar")}"><span>Accounts Receivable (IOUs)</span><span>${fmtLitK(totals.ar)}</span></div>
                <div class="lit-row${litCls("bs-ppe")}"><span>Machines / Net PP&amp;E</span><span>${fmtLitK(totals.ppe)}</span></div>
                <div class="lit-row is-total"><span>Total Assets</span><strong>${fmtLitK(totals.totalAssets)}</strong></div>

                <div class="lit-row-group">WHAT WE OWE &amp; KEEP (LIAB + EQUITY)</div>
                <div class="lit-row${litCls("bs-defrev")}"><span>Deferred Revenue (Float!)</span><span>${fmtLitK(totals.defRev)}</span></div>
                <div class="lit-row${litCls("bs-debt")}"><span>Bank Debt</span><span>${fmtLitK(totals.debt)}</span></div>
                <div class="lit-row${litCls("bs-paidin")}"><span>Owner Seed Capital</span><span>${fmtLitK(totals.paidIn)}</span></div>
                <div class="lit-row${litCls("bs-re")}"><span>Retained Earnings (NI &minus; Div)</span><span>${fmtLitK(totals.retainedEarnings)}</span></div>
                <div class="lit-row is-total"><span>Total Liab + Equity</span><strong>${fmtLitK(totals.totalLiabEq)}</strong></div>
              </div>
            </div>

            <!-- 3. Cash Flow Statement -->
            <div class="lit-stmt-card" data-cam-tone="cashflow">
              <div class="lit-stmt-head">
                <span class="mono-tag">3. CASH FLOW</span>
                <span class="lit-stmt-sub">Real Bank Register</span>
              </div>
              <div class="lit-ledger-rows">
                <div class="lit-row-group">OPERATING (THE ENGINE)</div>
                <div class="lit-row${litCls("is-ni")}"><span>Start: Net Income</span><span>${fmtLitK(totals.netIncome)}</span></div>
                <div class="lit-row${litCls("cf-depr")}"><span>+ Non-Cash Depreciation</span><span>${fmtLitK(totals.cfDepr)}</span></div>
                <div class="lit-row${litCls("cf-wc")}"><span>&plusmn; Working Cap (AR &amp; Float)</span><span>${fmtLitK(totals.wcTotal)}</span></div>
                <div class="lit-row is-sub${litCls("cf-cfo")}"><span>= Operating Cash Flow</span><strong>${fmtLitK(totals.cfo)}</strong></div>

                <div class="lit-row-group">INVESTING &amp; FINANCING</div>
                <div class="lit-row${litCls("cf-capex")}${litCls("cf-cfi")}"><span>Investing (Machine CapEx)</span><span>${fmtLitK(totals.cfi)}</span></div>
                <div class="lit-row${litCls("cf-cff")}"><span>Financing (Equity/Debt/Div)</span><span>${fmtLitK(totals.cff)}</span></div>
                <div class="lit-row is-total${litCls("bs-cash")}"><span>= Ending Cash Balance</span><strong>${fmtLitK(totals.endingCash)}</strong></div>
              </div>
            </div>
          </div>

          <div class="lit-truth-bar">
            <div class="lit-truth-col">
              <div class="lit-truth-meta">
                <span>Accounting Profit (Net Income)</span>
                <strong>${fmtLitK(totals.netIncome)}</strong>
              </div>
              <div class="lit-mini-track"><div class="lit-mini-fill is-income" style="width:${niBarPct}%"></div></div>
            </div>
            <div class="lit-truth-col">
              <div class="lit-truth-meta">
                <span>Real Operating Cash Flow (CFO)</span>
                <strong>${fmtLitK(totals.cfo)}</strong>
              </div>
              <div class="lit-mini-track"><div class="lit-mini-fill is-cash" style="width:${cfoBarPct}%"></div></div>
            </div>
            <div class="lit-truth-note">
              <strong>Buffett Takeaway:</strong> Try toggling <em>Month 10 (Credit Order)</em> vs. <em>Month 11 (Prepaid Coffee Passes)</em> to see why Profit and Cash Flow diverge!
            </div>
          </div>
        </div>
      </div>
    `;

    els.litPanelSimulator.querySelectorAll("[data-lit-event]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.litEvent;
        if (state.litActiveEvents.has(id)) {
          state.litActiveEvents.delete(id);
          if (state.litLastEventId === id) {
            const remaining = events.filter((e) => state.litActiveEvents.has(e.id));
            state.litLastEventId = remaining.length ? remaining[remaining.length - 1].id : null;
          }
        } else {
          state.litActiveEvents.add(id);
          state.litLastEventId = id;
        }
        renderLitSimulator();
      });
    });

    const nextBtn = document.getElementById("lit-sim-next-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const nextEv = events.find((e) => !state.litActiveEvents.has(e.id));
        if (!nextEv) return;
        state.litActiveEvents.add(nextEv.id);
        state.litLastEventId = nextEv.id;
        renderLitSimulator();
      });
    }

    const allBtn = document.getElementById("lit-sim-all-btn");
    if (allBtn) {
      allBtn.addEventListener("click", () => {
        events.forEach((e) => state.litActiveEvents.add(e.id));
        state.litLastEventId = events[events.length - 1].id;
        renderLitSimulator();
      });
    }

    const resetBtn = document.getElementById("lit-sim-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.litActiveEvents.clear();
        state.litLastEventId = null;
        renderLitSimulator();
      });
    }
  }

  function loadLitEdgarIndex() {
    if (state.litEdgarIndexLoaded || state.litEdgarIndexLoading) return;
    state.litEdgarIndexLoading = true;
    fetch("data/edgar/index.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (json && Array.isArray(json.companies)) {
          state.litEdgarIndex = json.companies;
          state.litEdgarUpdatedAt = json.updatedAt || "";
        }
        state.litEdgarIndexLoaded = true;
        state.litEdgarIndexLoading = false;
        if (state.activeSection === "literacy") {
          renderLitIncome();
          renderLitBalance();
          renderLitCashflow();
        }
      })
      .catch(() => {
        state.litEdgarIndexLoading = false;
      });
  }

  async function selectLitEdgarTicker(ticker) {
    const clean = String(ticker || "").trim().toUpperCase();
    if (!clean) return;
    const id = clean.toLowerCase();
    // If flagship handcrafted company, switch immediately (preserves handcrafted segments & 12 drills)
    if (REAL_STATEMENTS && REAL_STATEMENTS.companies.some((c) => c.id === id)) {
      state.litCompanyId = id;
      state.litSelectedLine = { income: "", balance: "", cashflow: "" };
      state.litEdgarStatus = "";
      renderLitIncome();
      renderLitBalance();
      renderLitCashflow();
      return;
    }
    // If already cached from static data/edgar or live proxy
    if (state.litEdgarCache[id]) {
      state.litCompanyId = id;
      state.litSelectedLine = { income: "", balance: "", cashflow: "" };
      state.litEdgarStatus = "";
      renderLitIncome();
      renderLitBalance();
      renderLitCashflow();
      return;
    }
    state.litEdgarLoading = true;
    state.litEdgarStatus = `Loading official SEC EDGAR filings for ${clean}...`;
    renderLitIncome();
    renderLitBalance();
    renderLitCashflow();
    try {
      const res = await fetch(`data/edgar/${encodeURIComponent(clean)}.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const company = await res.json();
      state.litEdgarCache[id] = company;
      state.litCompanyId = id;
      state.litSelectedLine = { income: "", balance: "", cashflow: "" };
      state.litEdgarStatus = "";
    } catch (err) {
      state.litEdgarStatus = `Could not load ${clean} from pre-synced EDGAR library (${err.message}).`;
    } finally {
      state.litEdgarLoading = false;
      renderLitIncome();
      renderLitBalance();
      renderLitCashflow();
    }
  }

  async function fetchLiveEdgarViaProxy(tickerOrCik) {
    const raw = String(tickerOrCik || "").trim().toUpperCase();
    const proxy = String(state.litProxyUrl || "").trim().replace(/\/+$/, "");
    if (!proxy) {
      state.litEdgarStatus = "Enter your Cloudflare Worker proxy URL first (click Copy Worker Code to deploy one free in 60s).";
      renderLitIncome();
      renderLitBalance();
      renderLitCashflow();
      return;
    }
    if (!raw) return;
    if (!window.ARCHIVE_EDGAR_PARSER) {
      state.litEdgarStatus = "EDGAR parser module not loaded.";
      return;
    }
    state.litEdgarLoading = true;
    state.litEdgarStatus = `Fetching live SEC EDGAR companyfacts for ${raw}...`;
    renderLitIncome();
    renderLitBalance();
    renderLitCashflow();
    try {
      let cik = "";
      let resolvedTicker = raw;
      if (/^\d{1,10}$/.test(raw)) {
        cik = raw.padStart(10, "0");
      } else {
        if (!state.litLiveTickersMap) {
          const tRes = await fetch(`${proxy}/tickers`);
          if (!tRes.ok) throw new Error(`Proxy /tickers HTTP ${tRes.status}`);
          const tJson = await tRes.json();
          const map = {};
          Object.values(tJson).forEach((row) => {
            if (row && row.ticker && row.cik_str !== undefined) {
              map[String(row.ticker).toUpperCase()] = String(row.cik_str).padStart(10, "0");
            }
          });
          state.litLiveTickersMap = map;
        }
        cik = state.litLiveTickersMap[raw] || "";
        if (!cik) throw new Error(`Ticker "${raw}" not found in SEC EDGAR registry.`);
      }
      const fRes = await fetch(`${proxy}?cik=${encodeURIComponent(cik)}`);
      if (!fRes.ok) throw new Error(`Proxy companyfacts HTTP ${fRes.status}`);
      const facts = await fRes.json();
      const parsed = window.ARCHIVE_EDGAR_PARSER.parseCompanyFacts(facts, resolvedTicker, cik);
      state.litEdgarCache[parsed.id] = parsed;
      state.litCompanyId = parsed.id;
      state.litSelectedLine = { income: "", balance: "", cashflow: "" };
      state.litEdgarStatus = `Loaded live SEC EDGAR 10-K & 10-Q for ${parsed.name} (${parsed.ticker})!`;
    } catch (err) {
      state.litEdgarStatus = `Live EDGAR fetch failed: ${err.message}`;
    } finally {
      state.litEdgarLoading = false;
      renderLitIncome();
      renderLitBalance();
      renderLitCashflow();
    }
  }

  function getLitRealCompany() {
    if (state.litEdgarCache && state.litEdgarCache[state.litCompanyId]) {
      return state.litEdgarCache[state.litCompanyId];
    }
    if (!REAL_STATEMENTS || !Array.isArray(REAL_STATEMENTS.companies) || !REAL_STATEMENTS.companies.length) return null;
    return REAL_STATEMENTS.companies.find((c) => c.id === state.litCompanyId) || REAL_STATEMENTS.companies[0];
  }

  function fmtRealM(val, kind) {
    if (val === null || val === undefined || Number.isNaN(Number(val))) return "—";
    const n = Number(val);
    if (kind === "perShare") {
      return n < 0 ? `\u2212$${Math.abs(n).toFixed(2)}` : `$${n.toFixed(2)}`;
    }
    if (kind === "shares") {
      return `${n.toLocaleString("en-US", { maximumFractionDigits: 1 })}M`;
    }
    const abs = Math.abs(n);
    const str = abs.toLocaleString("en-US", { maximumFractionDigits: 0 });
    return n < 0 ? `\u2212$${str}M` : `$${str}M`;
  }

  function fmtRealB(val) {
    const n = Number(val) || 0;
    const abs = Math.abs(n);
    const str = abs >= 1000 ? `$${(abs / 1000).toFixed(1)}B` : `$${abs.toFixed(0)}M`;
    return n < 0 ? `\u2212${str}` : str;
  }

  function fmtYoYBadge(curr, prior, kind) {
    if (prior === null || prior === undefined || prior === 0) return "";
    const pct = ((curr - prior) / Math.abs(prior)) * 100;
    if (!Number.isFinite(pct) || Math.abs(pct) > 999) return "";
    const sign = pct > 0 ? "+" : "";
    const isMinusRow = kind === "minus";
    const tone = isMinusRow ? "" : pct > 0.4 ? "is-up" : pct < -0.4 ? "is-down" : "";
    return `<span class="lit-yoy-pill ${tone}">${sign}${pct.toFixed(1)}%</span>`;
  }

  function getLitMasteryKey(companyId, stmtKey, concept) {
    return `${companyId}:${stmtKey}:${concept}`;
  }

  function getLitCompanyMasteryStats(co, periodObj) {
    const allKeys = [
      ...periodObj.income.lines.map((l) => getLitMasteryKey(co.id, "income", l.concept)),
      ...periodObj.balance.assets.map((l) => getLitMasteryKey(co.id, "balance", l.concept)),
      ...periodObj.balance.claims.map((l) => getLitMasteryKey(co.id, "balance", l.concept)),
      ...periodObj.cashflow.lines.map((l) => getLitMasteryKey(co.id, "cashflow", l.concept))
    ];
    const unique = Array.from(new Set(allKeys));
    const mastered = unique.filter((k) => state.litMasteredLines.has(k)).length;
    return { mastered, total: unique.length };
  }

  function renderLitCompanyControlBar(co, periodObj, stmtKey) {
    loadLitEdgarIndex();
    const companies = REAL_STATEMENTS ? REAL_STATEMENTS.companies : [];
    const stats = getLitCompanyMasteryStats(co, periodObj);
    const pct = stats.total > 0 ? Math.round((stats.mastered / stats.total) * 100) : 0;

    const companyTabsHtml = companies
      .map((c) => {
        const active = c.id === co.id;
        return `
          <button type="button" class="lit-co-pill ${active ? "active" : ""}" data-lit-co="${escapeHtml(c.id)}" aria-pressed="${active}">
            <strong>${escapeHtml(c.ticker)}</strong>
            <span>${escapeHtml(c.name.replace(/^The /, "").replace(/ Inc\.| Wholesale| Company/g, ""))}</span>
          </button>
        `;
      })
      .join("");

    // Build sector-grouped SEC EDGAR dropdown for all 44 pre-synced companies
    const edgarList = Array.isArray(state.litEdgarIndex) ? state.litEdgarIndex : [];
    const bySector = new Map();
    edgarList.forEach((item) => {
      const sec = item.sector || "Other";
      if (!bySector.has(sec)) bySector.set(sec, []);
      bySector.get(sec).push(item);
    });
    const currentTickerUpper = String(co.ticker || "").toUpperCase();
    const optgroupsHtml = Array.from(bySector.entries())
      .map(([sec, list]) => {
        const opts = list
          .map(
            (item) =>
              `<option value="${escapeHtml(item.ticker)}" ${item.ticker === currentTickerUpper ? "selected" : ""}>${escapeHtml(
                item.ticker
              )} — ${escapeHtml(item.name)} (${escapeHtml(item.annualEnd)})</option>`
          )
          .join("");
        return `<optgroup label="${escapeHtml(sec)}">${opts}</optgroup>`;
      })
      .join("");

    const proxyDrawerHtml = state.litProxyOpen
      ? `
        <div class="lit-proxy-drawer">
          <div class="lit-proxy-head">
            <span class="mono-tag">LIVE SEC EDGAR PROXY &middot; FETCH ANY OF ~10,000 US PUBLIC COMPANIES</span>
            <button type="button" class="btn-outline btn-xs" data-lit-copy-worker="1">Copy 25-Line Free Cloudflare Worker</button>
          </div>
          <p class="lit-proxy-desc">All 44 cross-sector companies in the dropdown above work offline &amp; auto-refresh weekly via GitHub Actions. Want to pull <em>any</em> other US ticker (e.g. TSLA, PLTR, CPRT, FICO) live from <code>data.sec.gov</code>? Paste your free Cloudflare Worker URL below:</p>
          <div class="lit-proxy-form">
            <input type="url" class="lit-proxy-input" data-lit-proxy-url="1" value="${escapeHtml(state.litProxyUrl || "")}" placeholder="https://my-edgar-proxy.yourname.workers.dev" aria-label="Cloudflare Worker Proxy URL" />
            <input type="text" class="lit-proxy-ticker" data-lit-proxy-ticker="1" placeholder="Ticker (e.g. TSLA, FICO)" aria-label="SEC Ticker or CIK" />
            <button type="button" class="btn-primary btn-xs" data-lit-proxy-fetch="1" ${state.litEdgarLoading ? "disabled" : ""}>Fetch Live SEC Filing</button>
          </div>
        </div>
      `
      : "";

    return `
      <div class="lit-studio-bar" data-stmt-bar="${escapeHtml(stmtKey)}">
        <div class="lit-studio-row-top">
          <div class="lit-studio-group">
            <span class="lit-studio-lbl">FLAGSHIP GUIDED STUDIES</span>
            <div class="lit-co-pills" role="group" aria-label="Quick-pick flagship companies">${companyTabsHtml}</div>
          </div>
          <div class="lit-studio-group lit-edgar-picker-group">
            <span class="lit-studio-lbl">ALL ${edgarList.length || 44} SEC EDGAR COMPANIES (18 SECTORS)</span>
            <div class="lit-edgar-select-row">
              <select class="lit-edgar-select" data-lit-edgar-select="1" aria-label="Choose any SEC EDGAR company across 18 sectors" ${state.litEdgarLoading ? "disabled" : ""}>
                ${
                  optgroupsHtml
                    ? optgroupsHtml
                    : `<option value="${escapeHtml(currentTickerUpper)}">${escapeHtml(currentTickerUpper)} — ${escapeHtml(co.name)}</option>`
                }
              </select>
              <button type="button" class="btn-outline btn-xs ${state.litProxyOpen ? "is-active" : ""}" data-lit-proxy-toggle="1" title="Fetch any of ~10,000 US public companies live from SEC EDGAR via a free Cloudflare Worker">&#9889; Any SEC Ticker</button>
            </div>
          </div>
          <div class="lit-studio-group">
            <span class="lit-studio-lbl">FILING PERIOD</span>
            <div class="lit-period-toggle" role="group" aria-label="Choose Annual or Quarterly filing">
              <button type="button" class="lit-period-btn ${state.litPeriod === "annual" ? "active" : ""}" data-lit-period="annual" aria-pressed="${state.litPeriod === "annual"}">Annual (10-K)</button>
              <button type="button" class="lit-period-btn ${state.litPeriod === "quarterly" ? "active" : ""}" data-lit-period="quarterly" aria-pressed="${state.litPeriod === "quarterly"}">Quarterly (10-Q)</button>
            </div>
          </div>
          <div class="lit-studio-group lit-studio-right-actions">
            <button type="button" class="lit-easy-toggle ${state.litEasyMode ? "active" : ""}" data-lit-easy-toggle="1" aria-pressed="${state.litEasyMode}" title="Show plain-English translations right under every GAAP accounting line">
              ${state.litEasyMode ? "&#10003; Easy Mode: ON" : "Easy Mode: OFF"}
            </button>
            <a href="${escapeHtml(periodObj.secFilingUrl || co.secUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-xs">Official SEC Filing &#8599;</a>
          </div>
        </div>

        ${proxyDrawerHtml}
        ${state.litEdgarStatus ? `<div class="lit-edgar-status" role="status">${escapeHtml(state.litEdgarStatus)}</div>` : ""}

        <div class="lit-studio-context">
          <div class="lit-studio-context-main">
            <div class="lit-studio-meta-line">
              <span class="mono-tag">${escapeHtml(co.ticker)} &middot; ${escapeHtml(periodObj.label.toUpperCase())}</span>
              <span class="lit-studio-date">${escapeHtml(periodObj.asOf)} &middot; $ in Millions</span>
            </div>
            <p class="lit-studio-note"><strong>${escapeHtml(co.archetype)}:</strong> ${escapeHtml(periodObj.periodNote)}</p>
          </div>
          <div class="lit-studio-mastery-box">
            <div class="lit-studio-mastery-top">
              <span>${escapeHtml(co.ticker)} Mastery</span>
              <strong>${stats.mastered} / ${stats.total} lines (${pct}%)</strong>
            </div>
            <div class="lit-mini-track"><div class="lit-mini-fill is-cash" style="width:${pct}%"></div></div>
          </div>
        </div>
      </div>
    `;
  }

  function wireLitCompanyControlBar(containerEl, rerenderFn) {
    if (!containerEl) return;
    containerEl.querySelectorAll("[data-lit-co]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectLitEdgarTicker(btn.dataset.litCo);
      });
    });
    const edgarSel = containerEl.querySelector("[data-lit-edgar-select]");
    if (edgarSel) {
      edgarSel.addEventListener("change", () => {
        selectLitEdgarTicker(edgarSel.value);
      });
    }
    const proxyToggle = containerEl.querySelector("[data-lit-proxy-toggle]");
    if (proxyToggle) {
      proxyToggle.addEventListener("click", () => {
        state.litProxyOpen = !state.litProxyOpen;
        rerenderFn();
      });
    }
    const proxyUrlInput = containerEl.querySelector("[data-lit-proxy-url]");
    if (proxyUrlInput) {
      proxyUrlInput.addEventListener("input", () => {
        state.litProxyUrl = proxyUrlInput.value.trim();
        try { localStorage.setItem(STORAGE_EDGAR_PROXY, state.litProxyUrl); } catch {}
      });
    }
    const proxyFetchBtn = containerEl.querySelector("[data-lit-proxy-fetch]");
    const proxyTickerInput = containerEl.querySelector("[data-lit-proxy-ticker]");
    if (proxyFetchBtn && proxyTickerInput) {
      proxyFetchBtn.addEventListener("click", () => fetchLiveEdgarViaProxy(proxyTickerInput.value));
      proxyTickerInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          fetchLiveEdgarViaProxy(proxyTickerInput.value);
        }
      });
    }
    const copyWorkerBtn = containerEl.querySelector("[data-lit-copy-worker]");
    if (copyWorkerBtn && window.ARCHIVE_EDGAR_PARSER) {
      copyWorkerBtn.addEventListener("click", () => {
        navigator.clipboard
          ?.writeText(window.ARCHIVE_EDGAR_PARSER.WORKER_TEMPLATE)
          .then(() => {
            copyWorkerBtn.textContent = "✓ Copied Worker Code!";
            setTimeout(() => { copyWorkerBtn.textContent = "Copy 25-Line Free Cloudflare Worker"; }, 2200);
          })
          .catch(() => {
            state.litEdgarStatus = "Copy failed — inspect data/edgar_parser.js for the 25-line Cloudflare Worker template.";
            rerenderFn();
          });
      });
    }
    containerEl.querySelectorAll("[data-lit-period]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.litPeriod = btn.dataset.litPeriod === "quarterly" ? "quarterly" : "annual";
        renderLitIncome();
        renderLitBalance();
        renderLitCashflow();
      });
    });
    const easyBtn = containerEl.querySelector("[data-lit-easy-toggle]");
    if (easyBtn) {
      easyBtn.addEventListener("click", () => {
        state.litEasyMode = !state.litEasyMode;
        rerenderFn();
      });
    }
  }

  function renderLitRealDecoderCard(co, periodObj, stmtKey, stmtBadge, linesList, selectedIdx) {
    const line = linesList[selectedIdx] || linesList[0];
    if (!line) return "";
    const dict = (REAL_STATEMENTS && REAL_STATEMENTS.lineDictionary && REAL_STATEMENTS.lineDictionary[line.concept]) || {};
    const mKey = getLitMasteryKey(co.id, stmtKey, line.concept);
    const isMastered = state.litMasteredLines.has(mKey);
    const currFmt = fmtRealM(line.curr, line.kind);
    const priorFmt = fmtRealM(line.prior, line.kind);
    const yoyHtml = fmtYoYBadge(line.curr, line.prior, line.kind);

    // Filter bridges to concepts that actually exist in this company's target statement
    const validBridges = (dict.bridges || []).filter((b) => {
      if (b.stmt === "income") return periodObj.income.lines.some((x) => x.concept === b.concept);
      if (b.stmt === "balance") {
        return periodObj.balance.assets.some((x) => x.concept === b.concept) || periodObj.balance.claims.some((x) => x.concept === b.concept);
      }
      if (b.stmt === "cashflow") return periodObj.cashflow.lines.some((x) => x.concept === b.concept);
      return false;
    });

    const bridgesHtml = validBridges.length
      ? `
        <div class="lit-decoder-block lit-decoder-bridge">
          <span class="lit-decoder-label">FOLLOW THIS NUMBER ACROSS STATEMENTS</span>
          <div class="lit-bridge-btns">
            ${validBridges
              .map(
                (b) => `
              <button type="button" class="lit-bridge-btn" data-lit-bridge-stmt="${escapeHtml(b.stmt)}" data-lit-bridge-concept="${escapeHtml(b.concept)}">
                ${escapeHtml(b.label)}
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `
      : "";

    return `
      <aside class="lit-decoder-card lit-real-decoder" aria-live="polite">
        <div class="lit-stepper-bar">
          <span class="mono-tag">LINE ${selectedIdx + 1} OF ${linesList.length}</span>
          <div class="lit-stepper-btns">
            <button type="button" class="btn-outline btn-xs" data-lit-step="-1" ${selectedIdx <= 0 ? "disabled" : ""}>&larr; Prev</button>
            <button type="button" class="btn-primary btn-xs" data-lit-step="1" ${selectedIdx >= linesList.length - 1 ? "disabled" : ""}>Next Line &rarr;</button>
          </div>
        </div>

        <div class="lit-decoder-head">
          <span class="mono-tag">${escapeHtml(co.ticker)} &middot; ${escapeHtml(stmtBadge)}</span>
          <div class="lit-decoder-amt-wrap">
            <span class="lit-decoder-amt">${escapeHtml(currFmt)}</span>
            ${yoyHtml}
          </div>
        </div>
        <h4 class="lit-decoder-title">${escapeHtml(line.label)}</h4>
        <div class="lit-decoder-compare">
          <span>${escapeHtml(periodObj.currCol)}: <strong>${escapeHtml(currFmt)}</strong></span>
          <span>${escapeHtml(periodObj.priorCol)}: <strong>${escapeHtml(priorFmt)}</strong></span>
          ${dict.easyTag ? `<span class="lit-easy-chip">${escapeHtml(dict.easyTag)}</span>` : ""}
        </div>

        ${
          line.note
            ? `
          <div class="lit-decoder-block lit-decoder-company">
            <span class="lit-decoder-label">WHAT THIS MEANS FOR ${escapeHtml(co.name.toUpperCase())} (${escapeHtml(periodObj.currCol.toUpperCase())})</span>
            <p>${escapeHtml(line.note)}</p>
          </div>
        `
            : ""
        }

        <div class="lit-decoder-block">
          <span class="lit-decoder-label">IN PLAIN ENGLISH</span>
          <p>${escapeHtml(dict.plain || "")}</p>
        </div>

        <div class="lit-decoder-block lit-decoder-analogy">
          <span class="lit-decoder-label">KITCHEN-TABLE ANALOGY</span>
          <p>${escapeHtml(dict.analogy || "")}</p>
        </div>

        ${bridgesHtml}

        <div class="lit-decoder-block lit-decoder-buffett">
          <span class="lit-decoder-label">WARREN &amp; CHARLIE'S LENS</span>
          <p>${escapeHtml(dict.buffettCheck || "")}</p>
        </div>

        ${
          dict.redFlag
            ? `
          <div class="lit-decoder-block lit-decoder-flag">
            <span class="lit-decoder-label">RED FLAG TO WATCH</span>
            <p>${escapeHtml(dict.redFlag)}</p>
          </div>
        `
            : ""
        }

        <div class="lit-decoder-foot">
          <button type="button" class="btn-outline btn-sm lit-master-btn ${isMastered ? "is-done" : ""}" data-lit-master-key="${escapeHtml(mKey)}">
            ${isMastered ? "&#10003; Line Mastered (Click to Undo)" : "Mark Line Mastered &#10003;"}
          </button>
        </div>
      </aside>
    `;
  }

  function wireLitRealDecoderEvents(containerEl, stmtKey, linesList, selectedIdx, rerenderFn) {
    if (!containerEl) return;
    containerEl.querySelectorAll("[data-lit-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const delta = Number(btn.dataset.litStep) || 0;
        const nextIdx = Math.max(0, Math.min(linesList.length - 1, selectedIdx + delta));
        const currLine = linesList[selectedIdx];
        if (delta > 0 && currLine) {
          const co = getLitRealCompany();
          if (co) {
            state.litMasteredLines.add(getLitMasteryKey(co.id, stmtKey, currLine.concept));
            saveLitMasteredLines();
          }
        }
        state.litSelectedLine[stmtKey] = linesList[nextIdx].concept;
        rerenderFn();
      });
    });

    const masterBtn = containerEl.querySelector("[data-lit-master-key]");
    if (masterBtn) {
      masterBtn.addEventListener("click", () => {
        const k = masterBtn.dataset.litMasterKey;
        if (state.litMasteredLines.has(k)) {
          state.litMasteredLines.delete(k);
        } else {
          state.litMasteredLines.add(k);
          if (typeof recordPracticeRep === "function") recordPracticeRep(1);
        }
        saveLitMasteredLines();
        rerenderFn();
      });
    }

    containerEl.querySelectorAll("[data-lit-bridge-stmt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetStmt = btn.dataset.litBridgeStmt;
        const targetConcept = btn.dataset.litBridgeConcept;
        state.litSelectedLine[targetStmt] = targetConcept;
        setLiteracySubTab(targetStmt);
        if (targetStmt === "income") renderLitIncome();
        else if (targetStmt === "balance") renderLitBalance();
        else if (targetStmt === "cashflow") renderLitCashflow();
        const panel = document.querySelector(`[data-lit-panel="${CSS.escape(targetStmt)}"]`);
        if (panel) {
          const topOffset = window.innerWidth >= 1081 ? 132 : 82;
          const rect = panel.getBoundingClientRect();
          window.scrollBy({ top: rect.top - topOffset, behavior: "smooth" });
        }
      });
    });
  }

  function renderLitCompanyDrills(co) {
    if (!co || !Array.isArray(co.drills) || !co.drills.length) return "";
    const answered = co.drills.filter((d) => Number.isInteger(state.litDrillAnswers[d.id])).length;
    const correct = co.drills.filter((d) => state.litDrillAnswers[d.id] === d.answer).length;
    return `
      <div class="lit-company-drills">
        <div class="lit-quiz-head">
          <div>
            <span class="mono-tag">REAL-FILING MASTERY CHECK &middot; ${escapeHtml(co.ticker)}</span>
            <h4 class="lit-drill-heading">Prove You Mastered ${escapeHtml(co.name)}'s Real Numbers</h4>
          </div>
          <span class="study-overall-pill">${correct} / ${co.drills.length} mastered (${answered} answered)</span>
        </div>
        <div class="lit-drill-grid">
          ${co.drills
            .map((d, idx) => {
              const chosen = state.litDrillAnswers[d.id];
              const isAnswered = Number.isInteger(chosen);
              const isCorrect = chosen === d.answer;
              return `
                <article class="lit-quiz-card">
                  <span class="mono-tag">${escapeHtml(co.ticker)} CHALLENGE ${idx + 1}</span>
                  <p class="lit-quiz-q">${escapeHtml(d.q)}</p>
                  <div class="lit-quiz-opts">
                    ${d.options
                      .map((opt, oi) => {
                        let cls = "";
                        if (isAnswered) {
                          if (oi === d.answer) cls = "is-correct";
                          else if (oi === chosen) cls = "is-wrong";
                        }
                        return `
                          <button type="button" class="lit-quiz-opt ${cls}" data-lit-drill-id="${escapeHtml(d.id)}" data-lit-drill-opt="${oi}" ${isAnswered ? "disabled" : ""}>
                            <span class="lit-quiz-letter">${String.fromCharCode(65 + oi)}</span>
                            <span>${escapeHtml(opt)}</span>
                          </button>
                        `;
                      })
                      .join("")}
                  </div>
                  ${
                    isAnswered
                      ? `<div class="lit-quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}">
                          <strong>${isCorrect ? "Mastered!" : "Check the real numbers:"}</strong> ${escapeHtml(d.explain)}
                        </div>`
                      : ""
                  }
                </article>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  function wireLitCompanyDrills(containerEl, rerenderFn) {
    if (!containerEl) return;
    containerEl.querySelectorAll("[data-lit-drill-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.litDrillAnswers[btn.dataset.litDrillId] = Number(btn.dataset.litDrillOpt);
        saveLitDrillAnswers();
        if (typeof recordPracticeRep === "function") recordPracticeRep(1);
        rerenderFn();
      });
    });
  }

  function renderLitIncome() {
    if (!els.litPanelIncome || !FINANCIAL_LITERACY) return;
    const co = getLitRealCompany();
    if (!co) return;
    const periodObj = co.periods[state.litPeriod] || co.periods.annual;
    const inc = periodObj.income;
    const lines = inc.lines;
    const dict = REAL_STATEMENTS.lineDictionary;

    let selectedIdx = lines.findIndex((l) => l.concept === state.litSelectedLine.income);
    if (selectedIdx < 0) selectedIdx = Math.max(0, lines.findIndex((l) => l.concept === "grossProfit"));
    const selected = lines[selectedIdx];
    state.litSelectedLine.income = selected.concept;

    const rev = inc.revenue || 1;
    const gpLine = lines.find((l) => l.concept === "grossProfit");
    const ebitLine = lines.find((l) => l.concept === "ebit");
    const niLine = lines.find((l) => l.concept === "ni");
    const epsLine = lines.find((l) => l.concept === "epsDiluted");
    const gmPct = gpLine ? ((gpLine.curr / rev) * 100).toFixed(1) : "—";
    const omPct = ebitLine ? ((ebitLine.curr / rev) * 100).toFixed(1) : "—";
    const nmPct = niLine ? ((niLine.curr / rev) * 100).toFixed(1) : "—";

    const ds = inc.dollarSplit;
    const rowsHtml = lines
      .map((line) => {
        const active = line.concept === selected.concept;
        const mKey = getLitMasteryKey(co.id, "income", line.concept);
        const mastered = state.litMasteredLines.has(mKey);
        const easyHint = state.litEasyMode && dict[line.concept] ? dict[line.concept].easyTag : "";
        const isDollar = line.kind !== "perShare" && line.kind !== "shares";
        const pctWidth = isDollar ? Math.min(100, Math.max(3, Math.round((Math.abs(line.curr) / rev) * 100))) : 0;
        const barKind = line.kind === "minus" ? "is-minus" : line.kind === "final" ? "is-final" : "is-pos";
        const pctRevStr = isDollar ? `${((Math.abs(line.curr) / rev) * 100).toFixed(1)}%` : "";

        return `
          <button type="button" class="lit-wf-row lit-real-row kind-${escapeHtml(line.kind || "item")} ${active ? "active" : ""} ${mastered ? "is-mastered" : ""}" data-lit-line-income="${escapeHtml(line.concept)}">
            <div class="lit-real-row-main">
              <div class="lit-real-name-col">
                <span class="lit-wf-label">${mastered ? '<span class="lit-m-dot" title="Mastered">&#10003;</span> ' : ""}${escapeHtml(line.label)}</span>
                ${easyHint ? `<span class="lit-easy-sub">${escapeHtml(easyHint)}</span>` : ""}
              </div>
              <div class="lit-real-nums-col">
                <strong class="lit-wf-amt">${escapeHtml(fmtRealM(line.curr, line.kind))}</strong>
                <span class="lit-wf-prior">${escapeHtml(fmtRealM(line.prior, line.kind))}</span>
                ${fmtYoYBadge(line.curr, line.prior, line.kind)}
              </div>
            </div>
            ${
              isDollar
                ? `<div class="lit-wf-bar-row"><div class="lit-wf-bar-wrap" aria-hidden="true"><div class="lit-wf-bar ${barKind}" style="width:${pctWidth}%"></div></div><span class="lit-pct-rev">${pctRevStr}</span></div>`
                : ""
            }
          </button>
        `;
      })
      .join("");

    const segsHtml = (inc.segments || []).length
      ? `
        <div class="lit-segments-box">
          <div class="lit-segments-head">
            <span class="mono-tag">WHERE ${escapeHtml(co.ticker)}'S SALES COME FROM (${escapeHtml(periodObj.currCol)})</span>
            <span class="lit-segments-sub">Revenue mix &amp; YoY momentum</span>
          </div>
          <div class="lit-segments-grid">
            ${inc.segments
              .map((s) => {
                const share = Math.round((s.curr / rev) * 100);
                return `
                  <div class="lit-seg-chip">
                    <div class="lit-seg-top"><span>${escapeHtml(s.name)}</span>${fmtYoYBadge(s.curr, s.prior, "item")}</div>
                    <div class="lit-seg-bot"><strong>${escapeHtml(fmtRealB(s.curr))}</strong><span>${share}% of sales</span></div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `
      : "";

    els.litPanelIncome.innerHTML = `
      <div class="lit-explorer-head">
        <span class="mono-tag">STATEMENT 01 &middot; REAL SEC INCOME STATEMENT (PROFIT &amp; LOSS)</span>
        <h3 class="lit-sub-heading">The Income Statement — Line by Line Without Missing a Bit</h3>
        <p class="lit-sub-intro">Pick any real company and switch between Annual (10-K) and Quarterly (10-Q) filings. Click any line — or use <strong>Next Line &rarr;</strong> — to decode every single GAAP line in plain English.</p>
      </div>

      ${renderLitCompanyControlBar(co, periodObj, "income")}

      <div class="lit-dollar-card">
        <div class="lit-dollar-head">
          <span class="mono-tag">OUT OF EVERY $1.00 OF ${escapeHtml(co.ticker)} REVENUE (${escapeHtml(periodObj.currCol)})</span>
          <span class="lit-dollar-legend">
            <span><i class="dot-cogs"></i> Direct Costs ${ds.cogs.toFixed(0)}&cent;</span>
            <span><i class="dot-opex"></i> Overhead/R&amp;D ${ds.opex.toFixed(0)}&cent;</span>
            <span><i class="dot-tax"></i> Taxes ${ds.tax.toFixed(0)}&cent;</span>
            <span><i class="dot-net"></i> Net Profit ${ds.net.toFixed(0)}&cent;</span>
          </span>
        </div>
        <div class="lit-dollar-bar" role="img" aria-label="Revenue dollar breakdown">
          <div class="seg-cogs" style="width:${Math.min(100, ds.cogs)}%">${ds.cogs >= 14 ? `${ds.cogs.toFixed(0)}&cent;` : ""}</div>
          <div class="seg-opex" style="width:${Math.min(100, ds.opex)}%">${ds.opex >= 10 ? `${ds.opex.toFixed(0)}&cent;` : ""}</div>
          <div class="seg-tax" style="width:${Math.min(100, ds.tax)}%"></div>
          <div class="seg-net" style="width:${Math.min(100, ds.net)}%">${ds.net >= 9 ? `${ds.net.toFixed(0)}&cent;` : ""}</div>
        </div>
      </div>

      <div class="lit-kpi-strip">
        <div class="lit-kpi-tile"><span>Gross Margin</span><strong>${gmPct}%</strong></div>
        <div class="lit-kpi-tile"><span>Operating Margin</span><strong>${omPct}%</strong></div>
        <div class="lit-kpi-tile"><span>Net Margin</span><strong>${nmPct}%</strong></div>
        <div class="lit-kpi-tile"><span>Diluted EPS (${escapeHtml(periodObj.currCol)})</span><strong>${epsLine ? escapeHtml(fmtRealM(epsLine.curr, "perShare")) : "—"}</strong></div>
      </div>

      <div class="lit-explorer-split">
        <div class="lit-explorer-ledger">
          <div class="lit-ledger-banner">
            <span>${escapeHtml(co.name)} &middot; Consolidated Statement of Operations ($M)</span>
            <div class="lit-col-heads"><span>${escapeHtml(periodObj.currCol)}</span><span>${escapeHtml(periodObj.priorCol)}</span><span>YoY</span></div>
          </div>
          <div class="lit-wf-list">${rowsHtml}</div>
          ${segsHtml}
        </div>
        ${renderLitRealDecoderCard(co, periodObj, "income", "INCOME STATEMENT", lines, selectedIdx)}
      </div>

      ${renderLitCompanyDrills(co)}
    `;

    wireLitCompanyControlBar(els.litPanelIncome, renderLitIncome);
    wireLitRealDecoderEvents(els.litPanelIncome, "income", lines, selectedIdx, renderLitIncome);
    wireLitCompanyDrills(els.litPanelIncome, renderLitIncome);

    els.litPanelIncome.querySelectorAll("[data-lit-line-income]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.litSelectedLine.income = btn.dataset.litLineIncome;
        renderLitIncome();
      });
    });
  }

  function renderLitBalance() {
    if (!els.litPanelBalance || !FINANCIAL_LITERACY) return;
    const co = getLitRealCompany();
    if (!co) return;
    const periodObj = co.periods[state.litPeriod] || co.periods.annual;
    const bs = periodObj.balance;
    const allLines = [...bs.assets, ...bs.claims];
    const dict = REAL_STATEMENTS.lineDictionary;

    let selectedIdx = allLines.findIndex((l) => l.concept === state.litSelectedLine.balance);
    if (selectedIdx < 0) selectedIdx = Math.max(0, allLines.findIndex((l) => l.concept === "cash"));
    const selected = allLines[selectedIdx];
    state.litSelectedLine.balance = selected.concept;

    const liabPct = bs.totalAssets ? ((bs.totalLiab / bs.totalAssets) * 100).toFixed(1) : "0.0";
    const eqPct = bs.totalAssets ? ((bs.totalEquity / bs.totalAssets) * 100).toFixed(1) : "0.0";
    const netCash = bs.cashAndSec - bs.totalDebt;
    const currRatio = bs.currLiab > 0 && bs.currAssets > 0 ? `${(bs.currAssets / bs.currLiab).toFixed(2)}\u00d7` : "Unclassified";

    const renderSide = (items) =>
      items
        .map((line) => {
          const active = line.concept === selected.concept;
          const mKey = getLitMasteryKey(co.id, "balance", line.concept);
          const mastered = state.litMasteredLines.has(mKey);
          const easyHint = state.litEasyMode && dict[line.concept] ? dict[line.concept].easyTag : "";
          return `
            <button type="button" class="lit-bs-row lit-real-bs-row kind-${escapeHtml(line.kind || "item")} ${active ? "active" : ""} ${mastered ? "is-mastered" : ""}" data-lit-line-balance="${escapeHtml(line.concept)}">
              <div class="lit-real-name-col">
                <span class="lit-bs-group">${escapeHtml(line.group)}</span>
                <span class="lit-bs-name">${mastered ? '<span class="lit-m-dot" title="Mastered">&#10003;</span> ' : ""}${escapeHtml(line.label)}</span>
                ${easyHint ? `<span class="lit-easy-sub">${escapeHtml(easyHint)}</span>` : ""}
              </div>
              <div class="lit-bs-nums">
                <strong class="lit-wf-amt">${escapeHtml(fmtRealM(line.curr))}</strong>
                <span class="lit-wf-prior">${escapeHtml(fmtRealM(line.prior))}</span>
              </div>
            </button>
          `;
        })
        .join("");

    els.litPanelBalance.innerHTML = `
      <div class="lit-explorer-head">
        <span class="mono-tag">STATEMENT 02 &middot; REAL SEC BALANCE SHEET (ASSETS = LIABILITIES + EQUITY)</span>
        <h3 class="lit-sub-heading">The Balance Sheet — Every Asset, Liability &amp; Equity Line Decoded</h3>
        <p class="lit-sub-intro">Every dollar of Assets was funded either by outsiders (Liabilities) or owners (Equity) — and both sides balance to the exact million on ${escapeHtml(bs.asOfCurr)}.</p>
      </div>

      ${renderLitCompanyControlBar(co, periodObj, "balance")}

      <div class="lit-scale-visual" aria-label="Visual balance sheet equation">
        <div class="lit-scale-side is-assets">
          <span class="mono-tag">WHAT ${escapeHtml(co.ticker)} OWNS (ASSETS)</span>
          <strong>${escapeHtml(fmtRealM(bs.totalAssets))} (100%)</strong>
        </div>
        <span class="lit-scale-eq" aria-hidden="true">=</span>
        <div class="lit-scale-side is-liab">
          <span class="mono-tag">OWED TO OUTSIDERS (LIABILITIES)</span>
          <strong>${escapeHtml(fmtRealM(bs.totalLiab))} (${liabPct}%)</strong>
        </div>
        <span class="lit-scale-eq" aria-hidden="true">+</span>
        <div class="lit-scale-side is-eq">
          <span class="mono-tag">OWNERS' STAKE (EQUITY)</span>
          <strong>${escapeHtml(fmtRealM(bs.totalEquity))} (${eqPct}%)</strong>
        </div>
      </div>

      <div class="lit-kpi-strip">
        <div class="lit-kpi-tile"><span>Cash + Securities</span><strong>${escapeHtml(fmtRealB(bs.cashAndSec))}</strong></div>
        <div class="lit-kpi-tile"><span>Total Financial Debt</span><strong>${escapeHtml(fmtRealB(bs.totalDebt))}</strong></div>
        <div class="lit-kpi-tile ${netCash >= 0 ? "is-pos" : ""}"><span>${netCash >= 0 ? "Net Cash Fortress" : "Net Debt"}</span><strong>${escapeHtml(fmtRealB(Math.abs(netCash)))}</strong></div>
        <div class="lit-kpi-tile"><span>Current Ratio</span><strong>${escapeHtml(currRatio)}</strong></div>
      </div>

      <div class="lit-explorer-split">
        <div class="lit-explorer-ledger">
          <div class="lit-ledger-banner">
            <span>${escapeHtml(co.name)} &middot; As of ${escapeHtml(bs.asOfCurr)} (vs. ${escapeHtml(bs.asOfPrior)})</span>
            <span class="mono-tag">EXACT BALANCE &#10003;</span>
          </div>
          <div class="lit-bs-columns">
            <div class="lit-bs-col">
              <div class="lit-bs-col-title">Assets &middot; ${escapeHtml(fmtRealM(bs.totalAssets))}</div>
              ${renderSide(bs.assets)}
            </div>
            <div class="lit-bs-col">
              <div class="lit-bs-col-title">Liabilities &amp; Equity &middot; ${escapeHtml(fmtRealM(bs.totalAssets))}</div>
              ${renderSide(bs.claims)}
            </div>
          </div>
        </div>
        ${renderLitRealDecoderCard(co, periodObj, "balance", "BALANCE SHEET", allLines, selectedIdx)}
      </div>

      ${renderLitCompanyDrills(co)}
    `;

    wireLitCompanyControlBar(els.litPanelBalance, renderLitBalance);
    wireLitRealDecoderEvents(els.litPanelBalance, "balance", allLines, selectedIdx, renderLitBalance);
    wireLitCompanyDrills(els.litPanelBalance, renderLitBalance);

    els.litPanelBalance.querySelectorAll("[data-lit-line-balance]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.litSelectedLine.balance = btn.dataset.litLineBalance;
        renderLitBalance();
      });
    });
  }

  function renderLitCashflow() {
    if (!els.litPanelCashflow || !FINANCIAL_LITERACY) return;
    const co = getLitRealCompany();
    if (!co) return;
    const periodObj = co.periods[state.litPeriod] || co.periods.annual;
    const cf = periodObj.cashflow;
    const lines = cf.lines;
    const dict = REAL_STATEMENTS.lineDictionary;

    let selectedIdx = lines.findIndex((l) => l.concept === state.litSelectedLine.cashflow);
    if (selectedIdx < 0) selectedIdx = Math.max(0, lines.findIndex((l) => l.concept === "cfCfo"));
    const selected = lines[selectedIdx];
    state.litSelectedLine.cashflow = selected.concept;

    const fcf = cf.cfo - cf.capex;
    const ownerEarningsSbc = fcf - cf.sbc;
    const cashConv = cf.netIncome ? Math.round((cf.cfo / cf.netIncome) * 100) : 0;
    const returnedToOwners = cf.buybacks + cf.dividends;

    let lastBucket = "";
    const rowsHtml = lines
      .map((line) => {
        const active = line.concept === selected.concept;
        const mKey = getLitMasteryKey(co.id, "cashflow", line.concept);
        const mastered = state.litMasteredLines.has(mKey);
        const easyHint = state.litEasyMode && dict[line.concept] ? dict[line.concept].easyTag : "";
        const header =
          line.bucket !== lastBucket
            ? `<div class="lit-cf-bucket-head">${escapeHtml(line.bucket)}</div>`
            : "";
        lastBucket = line.bucket;
        return `
          ${header}
          <button type="button" class="lit-cf-row lit-real-cf-row kind-${escapeHtml(line.kind || "item")} ${active ? "active" : ""} ${mastered ? "is-mastered" : ""}" data-lit-line-cf="${escapeHtml(line.concept)}">
            <div class="lit-real-name-col">
              <span class="lit-wf-label">${mastered ? '<span class="lit-m-dot" title="Mastered">&#10003;</span> ' : ""}${escapeHtml(line.label)}</span>
              ${easyHint ? `<span class="lit-easy-sub">${escapeHtml(easyHint)}</span>` : ""}
            </div>
            <div class="lit-real-nums-col">
              <strong class="lit-wf-amt">${escapeHtml(fmtRealM(line.curr))}</strong>
              <span class="lit-wf-prior">${escapeHtml(fmtRealM(line.prior))}</span>
            </div>
          </button>
        `;
      })
      .join("");

    els.litPanelCashflow.innerHTML = `
      <div class="lit-explorer-head">
        <span class="mono-tag">STATEMENT 03 &middot; REAL SEC CASH FLOW STATEMENT (THE TRUTH DETECTOR)</span>
        <h3 class="lit-sub-heading">The Cash Flow Statement — Follow Every Single Dollar of Real Cash</h3>
        <p class="lit-sub-intro">Watch how ${escapeHtml(co.name)} converts accounting Net Income into real spendable cash across Operating, Investing, and Financing — tying out to the exact penny on the Balance Sheet.</p>
      </div>

      ${renderLitCompanyControlBar(co, periodObj, "cashflow")}

      <div class="lit-proof-ribbon">
        <div class="lit-proof-pill is-ok">
          <strong>Exact Cash Bridge:</strong> Beg (${escapeHtml(fmtRealM(cf.begCash))}) + CFO (${escapeHtml(fmtRealM(cf.cfo))}) + CFI (${escapeHtml(fmtRealM(cf.cfi))}) + CFF (${escapeHtml(fmtRealM(cf.cff))})${cf.fx !== 0 ? ` + FX (${escapeHtml(fmtRealM(cf.fx))})` : ""} = <strong>End (${escapeHtml(fmtRealM(cf.endCash))}) &#10003;</strong>
        </div>
        ${
          cf.restrictedCashNote
            ? `<div class="lit-proof-pill is-ok"><strong>BS Cash Reconciliation:</strong> ${escapeHtml(cf.restrictedCashNote)}</div>`
            : `<div class="lit-proof-pill is-ok"><strong>Matches Balance Sheet Cash:</strong> ${escapeHtml(fmtRealM(cf.bsCashMatch))} &#10003;</div>`
        }
      </div>

      <div class="lit-kpi-strip">
        <div class="lit-kpi-tile"><span>CFO / Net Income</span><strong>${cashConv}%</strong></div>
        <div class="lit-kpi-tile"><span>Reported Free Cash Flow</span><strong>${escapeHtml(fmtRealB(fcf))}</strong></div>
        <div class="lit-kpi-tile is-pos"><span>True Owner Cash (FCF &minus; SBC)</span><strong>${escapeHtml(fmtRealB(ownerEarningsSbc))}</strong></div>
        <div class="lit-kpi-tile"><span>Returned (Buybacks + Divs)</span><strong>${escapeHtml(fmtRealB(returnedToOwners))}</strong></div>
      </div>

      <div class="lit-explorer-split">
        <div class="lit-explorer-ledger">
          <div class="lit-ledger-banner">
            <span>${escapeHtml(co.name)} &middot; Statement of Cash Flows (${escapeHtml(periodObj.currCol)} vs. ${escapeHtml(periodObj.priorCol)})</span>
            <div class="lit-col-heads"><span>${escapeHtml(periodObj.currCol)}</span><span>${escapeHtml(periodObj.priorCol)}</span></div>
          </div>
          <div class="lit-cf-list">${rowsHtml}</div>
          <div class="lit-oe-bridge">
            <span class="mono-tag">THE OMAHA GOLD STANDARD &middot; ${escapeHtml(co.ticker)} (${escapeHtml(periodObj.currCol)})</span>
            <h4>Free Cash Flow vs. Conservative SBC-Adjusted Owner Earnings</h4>
            <div class="lit-oe-formula">Reported FCF = CFO (${escapeHtml(fmtRealM(cf.cfo))}) &minus; CapEx (${escapeHtml(fmtRealM(cf.capex))}) = <strong>${escapeHtml(fmtRealM(fcf))}</strong></div>
            <div class="lit-oe-formula is-omaha">True Owner Cash = Reported FCF (${escapeHtml(fmtRealM(fcf))}) &minus; Stock-Based Comp (${escapeHtml(fmtRealM(cf.sbc))}) = <strong>${escapeHtml(fmtRealM(ownerEarningsSbc))}</strong></div>
            <p>Standard Free Cash Flow treats Stock-Based Compensation as "free". Following Warren &amp; Charlie's rule, subtracting ${escapeHtml(fmtRealM(cf.sbc))} of SBC reveals true owner cash before deciding how to value the business.</p>
          </div>
        </div>
        ${renderLitRealDecoderCard(co, periodObj, "cashflow", "CASH FLOW STATEMENT", lines, selectedIdx)}
      </div>

      ${renderLitCompanyDrills(co)}
    `;

    wireLitCompanyControlBar(els.litPanelCashflow, renderLitCashflow);
    wireLitRealDecoderEvents(els.litPanelCashflow, "cashflow", lines, selectedIdx, renderLitCashflow);
    wireLitCompanyDrills(els.litPanelCashflow, renderLitCashflow);

    els.litPanelCashflow.querySelectorAll("[data-lit-line-cf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.litSelectedLine.cashflow = btn.dataset.litLineCf;
        renderLitCashflow();
      });
    });
  }

  function renderLitMastery() {
    if (!els.litPanelMastery || !FINANCIAL_LITERACY) return;
    const { connections, ratios, redFlags, quiz } = FINANCIAL_LITERACY;

    const answeredIds = Object.keys(state.litQuizAnswers);
    const correctCount = quiz.filter((q) => state.litQuizAnswers[q.id] === q.answer).length;

    const connHtml = connections
      .map(
        (c) => `
        <article class="lit-conn-card">
          <span class="mono-tag">THREAD ${escapeHtml(c.num)}</span>
          <h4>${escapeHtml(c.title)}</h4>
          <div class="lit-conn-route">
            <span>${escapeHtml(c.from)}</span>
            <span class="lit-conn-arrow" aria-hidden="true">&rarr;</span>
            <span>${escapeHtml(c.to)}</span>
          </div>
          <p>${escapeHtml(c.plain)}</p>
        </article>
      `
      )
      .join("");

    const ratiosHtml = ratios
      .map(
        (r) => `
        <article class="lit-ratio-card">
          <h4>${escapeHtml(r.name)}</h4>
          <div class="lit-ratio-formula">${escapeHtml(r.formula)}</div>
          <p class="lit-ratio-plain">${escapeHtml(r.plain)}</p>
          <p class="lit-ratio-target"><strong>Omaha Lens:</strong> ${escapeHtml(r.omahaTarget)}</p>
        </article>
      `
      )
      .join("");

    const flagsHtml = redFlags
      .map(
        (f) => `
        <article class="lit-flag-card">
          <span class="mono-tag">RED FLAG</span>
          <h4>${escapeHtml(f.title)}</h4>
          <p class="lit-flag-clue"><strong>Spotting it:</strong> ${escapeHtml(f.clue)}</p>
          <p class="lit-flag-say">${escapeHtml(f.charlieSay)}</p>
        </article>
      `
      )
      .join("");

    const quizHtml = quiz
      .map((q, qi) => {
        const chosen = state.litQuizAnswers[q.id];
        const isAnswered = chosen !== undefined;
        const isCorrect = chosen === q.answer;
        const optsHtml = q.options
          .map((opt, oi) => {
            let cls = "";
            if (isAnswered) {
              if (oi === q.answer) cls = "is-correct";
              else if (oi === chosen) cls = "is-wrong";
            }
            return `
              <button type="button" class="lit-quiz-opt ${cls}" data-lit-q="${escapeHtml(
              q.id
            )}" data-lit-opt="${oi}" ${isAnswered ? "disabled" : ""}>
                <span class="lit-quiz-letter">${String.fromCharCode(65 + oi)}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `;
          })
          .join("");
        return `
          <article class="lit-quiz-card">
            <span class="mono-tag">SCENARIO ${qi + 1} OF ${quiz.length}</span>
            <p class="lit-quiz-q">${escapeHtml(q.scenario)}</p>
            <div class="lit-quiz-opts">${optsHtml}</div>
            ${
              isAnswered
                ? `<div class="lit-quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}">
                    <strong>${isCorrect ? "Spot on!" : "Not quite — here is why:"}</strong> ${escapeHtml(
                    q.explanation
                  )}
                  </div>`
                : ""
            }
          </article>
        `;
      })
      .join("");

    els.litPanelMastery.innerHTML = `
      <div class="lit-mastery-block">
        <span class="mono-tag">THE 3 GOLDEN THREADS</span>
        <h3 class="lit-sub-heading">How All Three Statements Wire Together</h3>
        <div class="lit-conn-grid">${connHtml}</div>
      </div>

      <div class="lit-mastery-block">
        <span class="mono-tag">8 NUMBERS THAT TELL 90% OF THE STORY</span>
        <h3 class="lit-sub-heading">Essential Ratios in Plain English</h3>
        <div class="lit-ratios-grid">${ratiosHtml}</div>
      </div>

      <div class="lit-mastery-block">
        <span class="mono-tag">INVERSION &amp; SELF-DEFENSE</span>
        <h3 class="lit-sub-heading">6 Accounting Tricks Charlie Munger Hates</h3>
        <div class="lit-flags-grid">${flagsHtml}</div>
      </div>

      <div class="lit-mastery-block">
        <div class="lit-quiz-head">
          <div>
            <span class="mono-tag">INTUITION CHECK &middot; NO MEMORIZATION REQUIRED</span>
            <h3 class="lit-sub-heading">Spot the Truth: 6 Real-World Scenarios</h3>
          </div>
          <div class="lit-sim-controls">
            <span class="study-overall-pill">${correctCount} / ${quiz.length} correct (${answeredIds.length} answered)</span>
            ${
              answeredIds.length > 0
                ? `<button type="button" class="btn-outline btn-sm" id="lit-quiz-reset-btn">Reset Quiz</button>`
                : ""
            }
            <button type="button" class="btn-primary btn-sm" id="lit-mastery-go-10k">Apply in 10-K Lab &rarr;</button>
          </div>
        </div>
        <div class="lit-quiz-grid">${quizHtml}</div>
      </div>
    `;

    els.litPanelMastery.querySelectorAll("[data-lit-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qId = btn.dataset.litQ;
        const optIdx = Number(btn.dataset.litOpt);
        state.litQuizAnswers[qId] = optIdx;
        saveLitQuizAnswers();
        if (typeof recordPracticeRep === "function") {
          recordPracticeRep(1);
        }
        renderDojoScorecard();
        updateDailyTriggerUi();
        renderLitMastery();
      });
    });

    const resetQuizBtn = document.getElementById("lit-quiz-reset-btn");
    if (resetQuizBtn) {
      resetQuizBtn.addEventListener("click", () => {
        state.litQuizAnswers = {};
        saveLitQuizAnswers();
        renderDojoScorecard();
        updateDailyTriggerUi();
        renderLitMastery();
      });
    }

    const go10kBtn = document.getElementById("lit-mastery-go-10k");
    if (go10kBtn) {
      go10kBtn.addEventListener("click", () => {
        state.dojoSubTab = "teardowns";
        state.tdMode = "scratchpad";
        setActiveSection("study");
        renderTeardownLab();
      });
    }
  }

  function renderFinancialLiteracy() {
    if (!FINANCIAL_LITERACY) return;
    renderLitCameras();
    renderLitSimulator();
    renderLitIncome();
    renderLitBalance();
    renderLitCashflow();
    renderLitMastery();
    setLiteracySubTab(state.literacySubTab);
  }

  function bindFinancialLiteracyEvents() {
    if (els.literacySubTabs) {
      els.literacySubTabs.querySelectorAll("[data-lit-sub]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setLiteracySubTab(btn.dataset.litSub);
        });
      });
    }
    if (els.litJump10kBtn) {
      els.litJump10kBtn.addEventListener("click", () => {
        state.dojoSubTab = "teardowns";
        state.tdMode = "scratchpad";
        setActiveSection("study");
        renderTeardownLab();
      });
    }
    if (els.litJumpPrimersBtn) {
      els.litJumpPrimersBtn.addEventListener("click", () => {
        setActiveSection("primers");
      });
    }
  }

  /* ========================================================================
     v27/v28: SECTOR PRIMER ENCYCLOPEDIA (18 Sectors, Economics Matrix & Dossiers)
     ======================================================================== */
  function renderMasterPrimers() {
    if (!els.masterPrimersGrid || MASTER_PRIMERS.length === 0) return;
    els.masterPrimersGrid.hidden = !state.masterPrimersOpen;
    if (els.masterPrimersToggle) {
      els.masterPrimersToggle.setAttribute("aria-expanded", String(state.masterPrimersOpen));
      els.masterPrimersToggle.textContent = state.masterPrimersOpen ? "Collapse Shelf" : "Show 6 Universal Primers";
    }
    if (!state.masterPrimersOpen) return;

    els.masterPrimersGrid.innerHTML = MASTER_PRIMERS.map(
      (mp) => `
        <a href="${escapeHtml(mp.url)}" target="_blank" rel="noopener noreferrer" class="master-primer-card">
          <div class="master-primer-top">
            <span class="primer-fmt-badge fmt-${escapeHtml(String(mp.format || "GUIDE").toLowerCase())}">${escapeHtml(mp.format)}</span>
            <span class="master-primer-tag">${escapeHtml(mp.tag)}</span>
            <span class="master-primer-ext" aria-hidden="true">&#8599;</span>
          </div>
          <h4 class="master-primer-title">${escapeHtml(mp.title)}</h4>
          <p class="master-primer-author">${escapeHtml(mp.author)} &middot; ${escapeHtml(mp.year)}</p>
          <p class="master-primer-takeaway">${escapeHtml(mp.takeaway)}</p>
        </a>
      `
    ).join("");
  }

  function getFilteredPrimerSectors() {
    const q = (state.primersSearchQuery || "").trim().toLowerCase();
    return PRIMER_SECTORS.filter((sec) => {
      if (state.primersCategory !== "all" && sec.category !== state.primersCategory) return false;
      if (state.primersUnstudiedOnly && state.studiedPrimers.has(sec.id)) return false;
      if (!q) return true;
      const kpis = (sec.keyMetrics || []).map((k) => `${k.name} ${k.plain} ${k.benchmark}`).join(" ");
      const primers = (sec.primers || []).map((p) => `${p.title} ${p.author} ${p.takeaway}`).join(" ");
      const econ = sec.economics ? `${sec.economics.opMargin} ${sec.economics.capexLevel} ${sec.economics.roic} ${sec.economics.inflation} ${sec.economics.primaryMultiple} ${sec.economics.omahaVerdict}` : "";
      const hay = `${sec.code} ${sec.name} ${sec.categoryLabel} ${sec.gics} ${sec.archetype} ${(sec.representativeCompanies || []).join(" ")} ${sec.oneLiner} ${sec.howItMakesMoney} ${sec.buffettMungerLens} ${kpis} ${primers} ${econ}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function getPrimerCircleBadgeHtml(sec) {
    if (!sec || !sec.circleSectorId) return "";
    const zone = state.circleMap[sec.circleSectorId]?.zone || "toohard";
    if (zone === "inside") {
      return `<span class="primer-circle-badge zone-inside" title="Mapped Inside Core in Dojo Circle Atlas">Core</span>`;
    }
    if (zone === "edge") {
      return `<span class="primer-circle-badge zone-edge" title="Mapped Studying in Dojo Circle Atlas">Studying</span>`;
    }
    return "";
  }

  function renderSectorPrimers() {
    if (!els.primersGrid || PRIMER_SECTORS.length === 0) return;
    const filtered = getFilteredPrimerSectors();

    if (els.primersStudiedPill) {
      els.primersStudiedPill.textContent = `${state.studiedPrimers.size} / ${PRIMER_SECTORS.length} studied`;
    }
    if (els.primersCountPill) {
      els.primersCountPill.textContent = `${filtered.length} of ${PRIMER_SECTORS.length} sectors`;
    }

    const mode = ["index", "expanded", "matrix"].includes(state.primersDensity) ? state.primersDensity : "index";
    if (els.primersDensityToggle) {
      els.primersDensityToggle.querySelectorAll("[data-primers-density]").forEach((b) => {
        b.classList.toggle("active", b.dataset.primersDensity === mode);
      });
    }
    els.primersGrid.classList.toggle("is-index", mode === "index");
    els.primersGrid.classList.toggle("is-expanded", mode === "expanded");
    els.primersGrid.classList.toggle("is-matrix", mode === "matrix");

    if (filtered.length === 0) {
      els.primersGrid.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;">
          <h3>No sector primers match your current filter</h3>
          <p>Try searching "Combined Ratio", "SaaS", "FFO", "Costco", "Semiconductors", "BNSF", or reset category filters.</p>
          <button type="button" class="btn-outline btn-sm" id="primers-reset-filter-btn" style="margin-top:10px;">Reset Sector Filters</button>
        </div>
      `;
      const resetBtn = els.primersGrid.querySelector("#primers-reset-filter-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.primersCategory = "all";
          state.primersSearchQuery = "";
          state.primersUnstudiedOnly = false;
          state.primersVerdictFilter = "all";
          if (els.primersSearch) els.primersSearch.value = "";
          if (els.primersUnstudiedBtn) {
            els.primersUnstudiedBtn.classList.remove("active");
            els.primersUnstudiedBtn.setAttribute("aria-pressed", "false");
          }
          if (els.primersCatTabs) {
            els.primersCatTabs.querySelectorAll("[data-primer-cat]").forEach((b) => {
              const active = b.dataset.primerCat === "all";
              b.classList.toggle("active", active);
              b.setAttribute("aria-selected", String(active));
            });
          }
          renderSectorPrimers();
        });
      }
      return;
    }

    if (mode === "matrix") {
      const sweetCnt = filtered.filter((s) => s.economics?.omahaVerdict === "Sweet Spot").length;
      const selCnt = filtered.filter((s) => s.economics?.omahaVerdict === "Selective").length;
      const hardCnt = filtered.filter((s) => s.economics?.omahaVerdict === "Too Hard").length;

      const verdictFilter = state.primersVerdictFilter || "all";
      let matrixRows = filtered.filter((sec) => {
        if (verdictFilter === "all") return true;
        return sec.economics?.omahaVerdict === verdictFilter;
      });

      const sortCol = state.primersMatrixSort?.col || "roic";
      const sortDir = state.primersMatrixSort?.dir === "asc" ? "asc" : "desc";
      const mult = sortDir === "asc" ? 1 : -1;

      matrixRows = [...matrixRows].sort((a, b) => {
        const ea = a.economics || {};
        const eb = b.economics || {};
        if (sortCol === "name") return a.name.localeCompare(b.name) * mult;
        if (sortCol === "opMargin") return ((Number(ea.opMarginSort) || 0) - (Number(eb.opMarginSort) || 0)) * mult;
        if (sortCol === "capex") return ((Number(ea.capexSort) || 0) - (Number(eb.capexSort) || 0)) * mult;
        if (sortCol === "roic") return ((Number(ea.roicSort) || 0) - (Number(eb.roicSort) || 0)) * mult;
        if (sortCol === "inflation") return ((Number(ea.inflationSort) || 0) - (Number(eb.inflationSort) || 0)) * mult;
        if (sortCol === "verdict") return ((Number(ea.verdictSort) || 0) - (Number(eb.verdictSort) || 0)) * mult;
        return 0;
      });

      const sortArrow = (col) => {
        if (sortCol !== col) return `<span class="matrix-sort-ind" aria-hidden="true">&#8597;</span>`;
        return `<span class="matrix-sort-ind is-active" aria-hidden="true">${sortDir === "asc" ? "&#9650;" : "&#9660;"}</span>`;
      };

      const capexCls = (lvl) =>
        lvl === "Asset-Light" ? "pill-asset-light" : lvl === "Moderate" ? "pill-moderate" : "pill-capital-heavy";
      const verdictCls = (v) =>
        v === "Sweet Spot" ? "pill-verdict-sweet" : v === "Selective" ? "pill-verdict-selective" : "pill-verdict-hard";
      const inflCls = (inf) =>
        inf === "High" ? "pill-asset-light" : inf === "Moderate" ? "pill-moderate" : "pill-capital-heavy";

      const rowsHtml = matrixRows.length > 0
        ? matrixRows
            .map((sec) => {
              const econ = sec.economics || {};
              const studied = state.studiedPrimers.has(sec.id);
              const circleBadge = getPrimerCircleBadgeHtml(sec);
              return `
                <tr class="primers-matrix-row ${studied ? "is-studied" : ""}" data-primer-open="${escapeHtml(sec.id)}" tabindex="0" role="button" aria-label="Open sector dossier for ${escapeHtml(sec.name)}">
                  <td class="matrix-cell-sector">
                    <div class="matrix-sec-title-row">
                      <span class="primer-cat-dot cat-${escapeHtml(sec.category)}" aria-hidden="true"></span>
                      <strong>${escapeHtml(sec.name)}</strong>
                      ${studied ? `<span class="mm-index-check" title="Studied">&#10003;</span>` : ""}
                      ${circleBadge}
                    </div>
                    <div class="matrix-sec-meta">${escapeHtml(sec.code)} &middot; ${escapeHtml(sec.archetype)}</div>
                  </td>
                  <td><span class="matrix-num">${escapeHtml(econ.opMargin || "—")}</span></td>
                  <td>
                    <span class="matrix-pill ${capexCls(econ.capexLevel)}">${escapeHtml(econ.capexLevel || "—")}</span>
                    <span class="matrix-subnote">${escapeHtml(econ.capexPct || "")}</span>
                  </td>
                  <td><span class="matrix-num is-strong">${escapeHtml(econ.roic || "—")}</span></td>
                  <td><span class="matrix-pill ${inflCls(econ.inflation)}">${escapeHtml(econ.inflation || "—")}</span></td>
                  <td><span class="matrix-mult">${escapeHtml(econ.primaryMultiple || "—")}</span></td>
                  <td><span class="matrix-pill ${verdictCls(econ.omahaVerdict)}">${escapeHtml(econ.omahaVerdict || "—")}</span></td>
                </tr>
              `;
            })
            .join("")
        : `<tr><td colspan="7" class="matrix-empty-cell">No sectors match that Omaha verdict filter.</td></tr>`;

      els.primersGrid.innerHTML = `
        <div class="matrix-controls-bar">
          <div class="matrix-verdict-pills" role="group" aria-label="Filter matrix by Buffett & Munger verdict">
            <button type="button" class="topic-chip ${verdictFilter === "all" ? "active" : ""}" data-matrix-verdict="all">All Verdicts (${filtered.length})</button>
            <button type="button" class="topic-chip ${verdictFilter === "Sweet Spot" ? "active" : ""}" data-matrix-verdict="Sweet Spot">Sweet Spot (${sweetCnt})</button>
            <button type="button" class="topic-chip ${verdictFilter === "Selective" ? "active" : ""}" data-matrix-verdict="Selective">Selective (${selCnt})</button>
            <button type="button" class="topic-chip ${verdictFilter === "Too Hard" ? "active" : ""}" data-matrix-verdict="Too Hard">Too Hard (${hardCnt})</button>
          </div>
          <span class="matrix-hint">Click any column to sort &middot; Click any row for full Sector Dossier</span>
        </div>
        <div class="primers-matrix-wrap">
          <table class="primers-matrix-table">
            <thead>
              <tr>
                <th><button type="button" class="matrix-sort-btn ${sortCol === "name" ? "is-active" : ""}" data-matrix-sort="name">Sector ${sortArrow("name")}</button></th>
                <th><button type="button" class="matrix-sort-btn ${sortCol === "opMargin" ? "is-active" : ""}" data-matrix-sort="opMargin">Operating Margin ${sortArrow("opMargin")}</button></th>
                <th><button type="button" class="matrix-sort-btn ${sortCol === "capex" ? "is-active" : ""}" data-matrix-sort="capex">CapEx Intensity ${sortArrow("capex")}</button></th>
                <th><button type="button" class="matrix-sort-btn ${sortCol === "roic" ? "is-active" : ""}" data-matrix-sort="roic">Typical ROIC ${sortArrow("roic")}</button></th>
                <th><button type="button" class="matrix-sort-btn ${sortCol === "inflation" ? "is-active" : ""}" data-matrix-sort="inflation">Inflation ${sortArrow("inflation")}</button></th>
                <th>Key Multiple</th>
                <th><button type="button" class="matrix-sort-btn ${sortCol === "verdict" ? "is-active" : ""}" data-matrix-sort="verdict">Omaha Verdict ${sortArrow("verdict")}</button></th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      `;

      els.primersGrid.querySelectorAll("[data-matrix-verdict]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.primersVerdictFilter = btn.dataset.matrixVerdict || "all";
          renderSectorPrimers();
        });
      });

      els.primersGrid.querySelectorAll("[data-matrix-sort]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const col = btn.dataset.matrixSort;
          if (state.primersMatrixSort.col === col) {
            state.primersMatrixSort.dir = state.primersMatrixSort.dir === "asc" ? "desc" : "asc";
          } else {
            state.primersMatrixSort = {
              col,
              dir: col === "name" || col === "capex" ? "asc" : "desc"
            };
          }
          renderSectorPrimers();
        });
      });

      els.primersGrid.querySelectorAll("[data-primer-open]").forEach((row) => {
        row.addEventListener("click", () => {
          openPrimerDossier(row.dataset.primerOpen, matrixRows);
        });
        row.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openPrimerDossier(row.dataset.primerOpen, matrixRows);
          }
        });
      });
      return;
    }

    if (mode === "index") {
      els.primersGrid.innerHTML = filtered
        .map((sec) => {
          const studied = state.studiedPrimers.has(sec.id);
          const comps = (sec.representativeCompanies || []).slice(0, 3).join(" · ");
          const primerCnt = (sec.primers || []).length;
          const circleBadge = getPrimerCircleBadgeHtml(sec);
          return `
            <button type="button" class="primer-index-card ${studied ? "is-studied" : ""}" data-primer-open="${escapeHtml(sec.id)}" aria-label="Open sector dossier for ${escapeHtml(sec.name)}">
              <div class="primer-index-top">
                <span class="primer-index-cat">
                  <span class="primer-cat-dot cat-${escapeHtml(sec.category)}" aria-hidden="true"></span>
                  ${escapeHtml(sec.code)} &middot; ${escapeHtml(sec.categoryLabel)}
                </span>
                ${circleBadge}
                ${studied ? `<span class="mm-index-check" title="Studied">&#10003;</span>` : `<span class="primer-index-cnt">${primerCnt} Primers &rarr;</span>`}
              </div>
              <h3 class="primer-index-title">${escapeHtml(sec.name)}</h3>
              <div class="primer-index-sub">
                <span class="primer-arch-tag">${escapeHtml(sec.archetype)}</span>
                <span class="primer-tickers">${escapeHtml(comps)}</span>
              </div>
              <p class="primer-index-essence">${escapeHtml(sec.oneLiner)}</p>
            </button>
          `;
        })
        .join("");

      els.primersGrid.querySelectorAll("[data-primer-open]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openPrimerDossier(btn.dataset.primerOpen, filtered);
        });
      });
      return;
    }

    els.primersGrid.innerHTML = filtered
      .map((sec) => {
        const studied = state.studiedPrimers.has(sec.id);
        const circleBadge = getPrimerCircleBadgeHtml(sec);
        const topKpis = (sec.keyMetrics || []).slice(0, 3);
        const primerLinks = (sec.primers || [])
          .map(
            (p) => `
              <a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer" class="primer-inline-link">
                <span class="primer-fmt-badge fmt-${escapeHtml(String(p.format || "GUIDE").toLowerCase())}">${escapeHtml(p.format)}</span>
                <span class="primer-inline-text"><strong>${escapeHtml(p.title)}</strong> <em>&mdash; ${escapeHtml(p.author)}</em></span>
                <span class="primer-inline-arrow" aria-hidden="true">&#8599;</span>
              </a>
            `
          )
          .join("");
        return `
          <article class="primer-full-card ${studied ? "is-studied" : ""}">
            <div class="primer-full-head">
              <span class="primer-cat-pill cat-${escapeHtml(sec.category)}">${escapeHtml(sec.code)} &middot; ${escapeHtml(sec.categoryLabel)}</span>
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                ${circleBadge}
                <span class="primer-arch-pill">${escapeHtml(sec.archetype)}</span>
              </div>
            </div>
            <h3 class="primer-full-title">${escapeHtml(sec.name)}</h3>
            <p class="primer-full-lead">${escapeHtml(sec.oneLiner)}</p>
            <div class="primer-company-chips">
              ${(sec.representativeCompanies || [])
                .map((c) => `<span class="primer-company-chip">${escapeHtml(c)}</span>`)
                .join("")}
            </div>
            <div class="primer-full-kpis">
              ${topKpis
                .map((k) => `<span class="primer-kpi-pill"><strong>${escapeHtml(k.name)}:</strong> ${escapeHtml(k.benchmark)}</span>`)
                .join("")}
            </div>
            <div class="primer-inline-list">
              <span class="primer-inline-label">Verified Open-Access Published Primers</span>
              ${primerLinks}
            </div>
            <div class="primer-full-footer">
              <button type="button" class="btn-outline btn-xs dossier-studied-btn ${studied ? "is-studied" : ""}" data-primer-toggle="${escapeHtml(sec.id)}">
                ${studied ? "&#10003; Studied" : "Mark Studied"}
              </button>
              <button type="button" class="btn-primary btn-xs" data-primer-open="${escapeHtml(sec.id)}">Open Full Dossier (KPIs &amp; Moats) &rarr;</button>
            </div>
          </article>
        `;
      })
      .join("");

    els.primersGrid.querySelectorAll("[data-primer-open]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openPrimerDossier(btn.dataset.primerOpen, filtered);
      });
    });

    els.primersGrid.querySelectorAll("[data-primer-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.primerToggle;
        if (state.studiedPrimers.has(id)) {
          state.studiedPrimers.delete(id);
        } else {
          state.studiedPrimers.add(id);
          recordPracticeRep(1);
        }
        saveStudiedPrimers();
        renderSectorPrimers();
        renderCircleOfCompetence();
        renderDojoScorecard();
        updateDailyTriggerUi();
      });
    });
  }

  function bindSectorPrimersEvents() {
    if (els.primersCatTabs) {
      els.primersCatTabs.querySelectorAll("[data-primer-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.primersCategory = btn.dataset.primerCat || "all";
          els.primersCatTabs.querySelectorAll("[data-primer-cat]").forEach((b) => {
            const active = b.dataset.primerCat === state.primersCategory;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", String(active));
          });
          renderSectorPrimers();
        });
      });
    }

    if (els.primersDensityToggle) {
      els.primersDensityToggle.querySelectorAll("[data-primers-density]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const v = btn.dataset.primersDensity;
          state.primersDensity = ["index", "expanded", "matrix"].includes(v) ? v : "index";
          els.primersDensityToggle.querySelectorAll("[data-primers-density]").forEach((b) => {
            b.classList.toggle("active", b.dataset.primersDensity === state.primersDensity);
          });
          renderSectorPrimers();
        });
      });
    }

    if (els.masterPrimersToggle) {
      els.masterPrimersToggle.addEventListener("click", () => {
        state.masterPrimersOpen = !state.masterPrimersOpen;
        renderMasterPrimers();
      });
    }

    if (els.primersSearch) {
      els.primersSearch.addEventListener("input", () => {
        state.primersSearchQuery = els.primersSearch.value || "";
        renderSectorPrimers();
      });
    }

    if (els.primersUnstudiedBtn) {
      els.primersUnstudiedBtn.addEventListener("click", () => {
        state.primersUnstudiedOnly = !state.primersUnstudiedOnly;
        els.primersUnstudiedBtn.classList.toggle("active", state.primersUnstudiedOnly);
        els.primersUnstudiedBtn.setAttribute("aria-pressed", String(state.primersUnstudiedOnly));
        renderSectorPrimers();
      });
    }

    if (els.primersJumpCircleBtn) {
      els.primersJumpCircleBtn.addEventListener("click", () => {
        state.dojoSubTab = "scorecard";
        state.circleSubTab = "atlas";
        setActiveSection("study");
        const heading = document.getElementById("dojo-circle-heading");
        if (heading) heading.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  function init() {
    runSafe("initTheme", initTheme);
    runSafe("buildFlashcardBank", buildFlashcardBank);
    runSafe("migrateLegacyMasteryToSrs", migrateLegacyMasteryToSrs);
    runSafe("rebuildFlashcardOrder", () => rebuildFlashcardOrder(false));
    runSafe("renderHeroStats", renderHeroStats);
    runSafe("renderYearScrollers", renderYearScrollers);
    runSafe("rebuildTvQueue", () => rebuildTvQueue(false));
    runSafe("renderMarathons", renderMarathons);
    runSafe("renderAgmVault", renderAgmVault);
    runSafe("setTvSubTab", () => setTvSubTab("studio"));

    // Bind navigation, modals, search & controls EARLY so menu clicks are always live
    runSafe("bindEvents", bindEvents);
    runSafe("bindFinancialLiteracyEvents", bindFinancialLiteracyEvents);
    runSafe("bindSectorPrimersEvents", bindSectorPrimersEvents);
    runSafe("setupMiniPlayerObserver", setupMiniPlayerObserver);
    runSafe("registerServiceWorker", registerServiceWorker);

    // Render all secondary views with per-module error isolation
    runSafe("renderCatalog", renderCatalog);
    runSafe("renderFinancialLiteracy", renderFinancialLiteracy);
    runSafe("renderMasterPrimers", renderMasterPrimers);
    runSafe("renderSectorPrimers", renderSectorPrimers);
    runSafe("renderDojoScorecard", renderDojoScorecard);
    runSafe("setCircleSubTab", () => setCircleSubTab("atlas"));
    runSafe("renderReadingLog", renderReadingLog);
    runSafe("renderTeardownLab", renderTeardownLab);
    runSafe("renderPunchCardHub", renderPunchCardHub);
    runSafe("renderSrsHub", renderSrsHub);
    runSafe("renderStudyPaths", renderStudyPaths);
    runSafe("renderDossiers", renderDossiers);
    runSafe("renderRegimes", renderRegimes);
    runSafe("renderEvolution", renderEvolution);
    runSafe("setWorkshopGroup", () => setWorkshopGroup("valuation", false));
    runSafe("renderOwnerEarnings", renderOwnerEarnings);
    runSafe("renderCompoundingChart", renderCompoundingChart);
    runSafe("renderChecklist", renderChecklist);
    runSafe("renderTrackRecord", renderTrackRecord);
    runSafe("renderBerkshireEmpire", renderBerkshireEmpire);
    runSafe("renderFlashcards", renderFlashcards);
    runSafe("renderCompareLens", renderCompareLens);
    runSafe("renderBuybackLab", renderBuybackLab);
    runSafe("renderMemoBuilder", renderMemoBuilder);
    runSafe("renderKellyLab", renderKellyLab);
    runSafe("renderScuttlebuttLab", renderScuttlebuttLab);
    runSafe("renderCaseStudies", renderCaseStudies);
    runSafe("renderSimulator", renderSimulator);
    runSafe("renderMentalModels", renderMentalModels);
    runSafe("setConcordanceMode", () => setConcordanceMode("models"));
    runSafe("renderMisjudgmentAtlas", renderMisjudgmentAtlas);
    runSafe("renderAlmanacSpotlight", renderAlmanacSpotlight);
    runSafe("renderMaxims", renderMaxims);
    runSafe("renderGlossary", renderGlossary);
    runSafe("renderLatticework", renderLatticework);
    runSafe("renderBooksShelf", renderBooksShelf);
    runSafe("renderSuperinvestors1984", renderSuperinvestors1984);
    runSafe("renderDisciples", renderDisciples);
    runSafe("buildUniversalIndex", buildUniversalIndex);
    runSafe("updateBookmarkUi", updateBookmarkUi);
    runSafe("updateBackupReminderUi", updateBackupReminderUi);
    runSafe("updateDailyTriggerUi", updateDailyTriggerUi);
    runSafe("setDrawerTab", () => setDrawerTab("saved"));
    runSafe("applyUrlHashState", applyUrlHashState);
    runSafe("updateReadingProgressBar", updateReadingProgressBar);
  }

  init();
})();
