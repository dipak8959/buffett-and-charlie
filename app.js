/**
 * The Buffett & Munger Archive — Application Engine
 * Zero-dependency Vanilla ES6 · Right-Side Year Scroller · Buffett TV Infinite YouTube Engine
 */

(function () {
  "use strict";

  const CATALOG = window.ARCHIVE_CATALOG || [];
  const YEARS = window.ARCHIVE_YEARS || [];
  const DISCIPLES = window.ARCHIVE_DISCIPLES || [];
  const STUDY_PATHS = window.ARCHIVE_STUDY_PATHS || [];
  const CASE_STUDIES = window.ARCHIVE_CASE_STUDIES || [];
  const MISJUDGMENT_25 = window.ARCHIVE_MISJUDGMENT_25 || [];

  const STORAGE_BOOKMARKS = "bm_archive_bookmarks_v1";
  const STORAGE_THEME = "bm_archive_theme_v1";
  const STORAGE_STUDY = "bm_archive_study_v1";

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

    // Study Paths, Case Studies & 25 Misjudgments
    activeStudyTrackId: STUDY_PATHS[0]?.id || null,
    completedStudySteps: loadStudyProgress(),
    caseArchetypeFilter: "all",
    biasCategoryFilter: "all",
    biasSearchQuery: "",

    // Buffett TV state
    tvChannel: "all", // "all" | "agm" | "charlie" | "lectures" | "documentaries"
    tvQueue: [],
    tvIndex: 0,
    tvShuffle: false,
    tvTheater: false,
    tvTunedIn: false,
    tvIsPlaying: false,
    tvSyncNote: "",
    tvCustomVideo: null, // when playing a disciple video or ad-hoc clip
    tvErrorStreak: 0
  };

  // YouTube IFrame Player API references
  let ytPlayer = null;
  let ytApiLoaded = false;
  let ytApiReady = false;
  let pendingPlayVideoId = null;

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
    yearResetBtn: document.getElementById("year-reset-btn"),

    // Buffett TV
    tvSection: document.getElementById("buffett-tv"),
    tvDeck: document.getElementById("tv-deck"),
    tvChannels: document.getElementById("tv-channels"),
    tvFacade: document.getElementById("tv-facade"),
    tvFacadeChannel: document.getElementById("tv-facade-channel"),
    tvFacadeTitle: document.getElementById("tv-facade-title"),
    tvTuneInBtn: document.getElementById("tv-tune-in-btn"),
    tvNowYear: document.getElementById("tv-now-year"),
    tvNowAuthor: document.getElementById("tv-now-author"),
    tvSyncNote: document.getElementById("tv-sync-note"),
    tvNowTitle: document.getElementById("tv-now-title"),
    tvNowSource: document.getElementById("tv-now-source"),
    tvPrevBtn: document.getElementById("tv-prev-btn"),
    tvNextBtn: document.getElementById("tv-next-btn"),
    tvShuffleBtn: document.getElementById("tv-shuffle-btn"),
    tvTheaterBtn: document.getElementById("tv-theater-btn"),
    tvQueueCount: document.getElementById("tv-queue-count"),
    tvQueueList: document.getElementById("tv-queue-list"),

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

    // Study Paths, Case Studies & 25 Tendencies
    studyOverallPill: document.getElementById("study-overall-pill"),
    studyTrackTabs: document.getElementById("study-track-tabs"),
    studyStage: document.getElementById("study-stage"),
    caseFilterTabs: document.getElementById("case-filter-tabs"),
    casesGrid: document.getElementById("cases-grid"),
    biasCategoryTabs: document.getElementById("bias-category-tabs"),
    biasSearch: document.getElementById("bias-search"),
    biasGrid: document.getElementById("bias-grid"),

    // Books & Disciples
    bookShelfTabs: document.getElementById("book-shelf-tabs"),
    booksGrid: document.getElementById("books-grid"),
    discipleGroupTabs: document.getElementById("disciple-group-tabs"),
    disciplesDirectory: document.getElementById("disciples-directory"),
    discipleDossier: document.getElementById("disciple-dossier"),
    disciplesYearNote: document.getElementById("disciples-year-note"),

    // Reading List Drawer
    readingListBtn: document.getElementById("reading-list-btn"),
    bookmarkCount: document.getElementById("bookmark-count"),
    drawerBackdrop: document.getElementById("drawer-backdrop"),
    readingDrawer: document.getElementById("reading-drawer"),
    closeDrawerBtn: document.getElementById("close-drawer-btn"),
    drawerBody: document.getElementById("drawer-body"),
    clearBookmarksBtn: document.getElementById("clear-bookmarks-btn")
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
      return raw ? new Set(JSON.parse(raw)) : new Set();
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

  function setSelectedYear(year) {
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

    renderYearBanner();
    rebuildTvQueue(true);
    renderCatalog();
    renderCaseStudies();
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
     Buffett TV — Continuous Infinite YouTube Broadcast Engine
     ======================================================================== */
  function getChannelLabel(ch) {
    const map = {
      all: "CH 01 · ALL CLASSICS",
      agm: "CH 02 · BERKSHIRE AGMS",
      charlie: "CH 03 · CHARLIE'S WISDOM",
      lectures: "CH 04 · INTERVIEWS & TALKS",
      documentaries: "CH 05 · HBO & PORTRAITS"
    };
    return map[ch] || "CH 01 · BUFFETT TV";
  }

  function rebuildTvQueue(syncToYear) {
    const allVideos = CATALOG.filter((item) => item.type === "video" && item.youtubeId);
    let pool =
      state.tvChannel === "all"
        ? [...allVideos]
        : allVideos.filter((v) => v.tvChannel === state.tvChannel);

    if (pool.length === 0) pool = [...allVideos];

    state.tvSyncNote = "";

    if (state.selectedYear !== null) {
      const exact = pool.filter((v) => v.year === state.selectedYear);
      if (exact.length > 0) {
        // Put exact-year videos first, followed by the rest so infinite playback never stalls
        const rest = pool.filter((v) => v.year !== state.selectedYear);
        pool = [...exact, ...rest];
        state.tvSyncNote = `Synced to ${state.selectedYear}`;
      } else {
        // Sort by proximity to selected year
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
    els.tvQueueCount.textContent = `${state.tvQueue.length} videos · ∞ loop`;

    els.tvQueueList.innerHTML = state.tvQueue
      .map((item, idx) => {
        const isCurrent = active && active.id === item.id;
        return `
          <button type="button" class="tv-queue-item ${isCurrent ? "active" : ""}" data-tv-index="${idx}" role="listitem">
            <span class="tv-queue-year">${item.year}</span>
            <span>
              <span class="tv-queue-item-title">${escapeHtml(item.title)}</span>
              <span class="tv-queue-item-sub">${escapeHtml(item.author)} &middot; ${escapeHtml(item.sourceName)}</span>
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

    if (state.tvSyncNote) {
      els.tvSyncNote.textContent = state.tvSyncNote;
      els.tvSyncNote.hidden = false;
    } else {
      els.tvSyncNote.hidden = true;
    }

    renderTvQueue();
  }

  function loadYouTubeApi() {
    if (ytApiLoaded) return;
    ytApiLoaded = true;

    window.onYouTubeIframeAPIReady = function () {
      ytApiReady = true;
      if (pendingPlayVideoId) {
        createOrLoadYtPlayer(pendingPlayVideoId);
        pendingPlayVideoId = null;
      }
    };

    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    document.head.appendChild(tag);
  }

  function createOrLoadYtPlayer(videoId) {
    if (!ytApiReady || !window.YT || !window.YT.Player) {
      pendingPlayVideoId = videoId;
      loadYouTubeApi();
      return;
    }

    if (ytPlayer && typeof ytPlayer.loadVideoById === "function") {
      ytPlayer.loadVideoById(videoId);
      return;
    }

    ytPlayer = new window.YT.Player("yt-player-mount", {
      host: "https://www.youtube-nocookie.com",
      videoId,
      playerVars: {
        autoplay: 1,
        rel: 0,
        modestbranding: 1,
        playsinline: 1
      },
      events: {
        onReady: (e) => {
          e.target.playVideo();
        },
        onStateChange: (e) => {
          if (e.data === window.YT.PlayerState.PLAYING) {
            state.tvIsPlaying = true;
            state.tvErrorStreak = 0;
            els.miniToggleBtn.textContent = "Pause";
          } else if (e.data === window.YT.PlayerState.PAUSED) {
            state.tvIsPlaying = false;
            els.miniToggleBtn.textContent = "Play";
          } else if (e.data === window.YT.PlayerState.ENDED) {
            // Infinite continuous playback: seamlessly advance to next episode
            advanceTv(1);
          }
        },
        onError: () => {
          // Graceful auto-skip if a video's embed status changes
          state.tvErrorStreak += 1;
          if (state.tvErrorStreak < state.tvQueue.length) {
            advanceTv(1);
          }
        }
      }
    });
  }

  function playCurrentTvItem() {
    const item = getActiveTvItem();
    if (!item || !item.youtubeId) return;
    updateTvNowPlayingUi();
    createOrLoadYtPlayer(item.youtubeId);
  }

  function tuneInAndPlay() {
    state.tvTunedIn = true;
    els.tvFacade.hidden = true;
    playCurrentTvItem();
  }

  function playSpecificVideoOnTv(item) {
    if (!item || !item.youtubeId) return;
    const queueIdx = state.tvQueue.findIndex((q) => q.id === item.id);
    if (queueIdx !== -1) {
      state.tvCustomVideo = null;
      state.tvIndex = queueIdx;
    } else {
      state.tvCustomVideo = item;
    }
    tuneInAndPlay();
    els.tvSection.scrollIntoView({ behavior: "smooth", block: "start" });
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
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const showMini = state.tvTunedIn && !entry.isIntersecting;
        els.tvMiniBar.hidden = !showMini;
      },
      { threshold: 0.15 }
    );
    observer.observe(els.tvSection);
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
    els.booksGrid.innerHTML = books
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
     Personal Reading List Drawer (localStorage)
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
    renderBooksShelf();
    renderDisciples();
  }

  function updateBookmarkUi() {
    els.bookmarkCount.textContent = String(state.bookmarks.size);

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

    // Track selector grid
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

    els.studyTrackTabs.querySelectorAll("[data-study-track]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeStudyTrackId = btn.dataset.studyTrack;
        renderStudyPaths();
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
      });
    }
  }

  /* ========================================================================
     Iconic Berkshire Hathaway Investment Case Studies
     ======================================================================== */
  function renderCaseStudies() {
    if (!els.casesGrid || CASE_STUDIES.length === 0) return;

    const visible =
      state.caseArchetypeFilter === "all"
        ? CASE_STUDIES
        : CASE_STUDIES.filter((c) => c.archetype === state.caseArchetypeFilter);

    els.casesGrid.innerHTML = visible
      .map((cs) => {
        const isYearMatch =
          state.selectedYear !== null &&
          (cs.year === state.selectedYear || cs.secondaryYear === state.selectedYear);
        const yearDisplay = cs.secondaryYear ? `${cs.year} / ${cs.secondaryYear}` : String(cs.year);

        return `
          <article class="case-card ${isYearMatch ? "year-match" : ""}">
            <div>
              <div class="case-top">
                <button type="button" class="case-year-btn" data-jump-year="${cs.year}" title="Jump Right-Side Year Scroller to ${cs.year}">
                  ${yearDisplay} &middot; Jump Rail &#8599;
                </button>
                <span class="case-archetype-tag">${escapeHtml(cs.archetypeLabel)}</span>
              </div>
              <h3 class="case-title">${escapeHtml(cs.company)}</h3>
              <p class="case-capital">${escapeHtml(cs.capitalContext)}</p>
              <div class="case-detail-block">
                <p class="case-detail"><strong>Economics:</strong> ${escapeHtml(cs.economics)}</p>
                <p class="case-lesson"><strong>Timeless Lesson:</strong> ${escapeHtml(cs.lesson)}</p>
              </div>
            </div>
            <div class="card-footer">
              <span class="card-source">Primary Reference</span>
              <a href="${escapeHtml(cs.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="card-action">
                ${escapeHtml(cs.sourceLabel)} &#8599;
              </a>
            </div>
          </article>
        `;
      })
      .join("");

    els.casesGrid.querySelectorAll("[data-jump-year]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const yr = Number(btn.dataset.jumpYear);
        setSelectedYear(yr);
        if (els.yearBanner && !els.yearBanner.hidden) {
          els.yearBanner.scrollIntoView({ behavior: "smooth", block: "start" });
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
      return;
    }

    els.biasGrid.innerHTML = filtered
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
  }

  /* ========================================================================
     Hero Stats & Event Wiring
     ======================================================================== */
  function renderHeroStats() {
    const letters = CATALOG.filter((i) => i.type === "letter").length;
    const videos = CATALOG.filter((i) => i.type === "video").length;
    const transcripts = CATALOG.filter((i) => i.type === "transcript").length;
    const books = CATALOG.filter((i) => i.type === "book").length;

    els.heroStats.textContent = `${CATALOG.length} Primary Entries · ${letters} Letters · ${transcripts} Transcripts · ${videos} Official Videos · ${books} Books · ${DISCIPLES.length} Disciples · ${STUDY_PATHS.length} Study Tracks · ${CASE_STUDIES.length} Case Studies · 25 Biases`;
  }

  function bindEvents() {
    // Theme toggle
    els.themeToggleBtn.addEventListener("click", toggleTheme);

    // Quick search & global search input
    els.quickSearchBtn.addEventListener("click", () => {
      els.globalSearch.focus();
      els.globalSearch.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    els.globalSearch.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      state.visibleLimit = 18;
      els.searchClearBtn.hidden = state.searchQuery.length === 0;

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

    els.searchClearBtn.addEventListener("click", () => {
      state.searchQuery = "";
      els.globalSearch.value = "";
      els.searchClearBtn.hidden = true;
      renderCatalog();
      els.globalSearch.focus();
    });

    // Right-Side Year Scroller controls
    els.yearRailAll.addEventListener("click", () => setSelectedYear(null));
    els.yearResetBtn.addEventListener("click", () => setSelectedYear(null));
    els.yearPrevBtn.addEventListener("click", () => stepSelectedYear(-1));
    els.yearNextBtn.addEventListener("click", () => stepSelectedYear(1));

    // Buffett TV controls
    els.tvChannels.querySelectorAll(".channel-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tvChannel = btn.dataset.channel;
        state.tvCustomVideo = null;
        els.tvChannels.querySelectorAll(".channel-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        rebuildTvQueue(false);
      });
    });

    els.tvTuneInBtn.addEventListener("click", tuneInAndPlay);
    els.tvPrevBtn.addEventListener("click", () => advanceTv(-1));
    els.tvNextBtn.addEventListener("click", () => advanceTv(1));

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
      els.tvSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    els.miniCloseBtn.addEventListener("click", () => {
      if (ytPlayer && typeof ytPlayer.pauseVideo === "function") {
        ytPlayer.pauseVideo();
      }
      state.tvTunedIn = false;
      state.tvIsPlaying = false;
      els.tvFacade.hidden = false;
      els.tvMiniBar.hidden = true;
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

    // Reading List Drawer
    els.readingListBtn.addEventListener("click", openDrawer);
    els.closeDrawerBtn.addEventListener("click", closeDrawer);
    els.drawerBackdrop.addEventListener("click", closeDrawer);
    els.clearBookmarksBtn.addEventListener("click", () => {
      state.bookmarks.clear();
      saveBookmarks();
      updateBookmarkUi();
      renderCatalog();
      renderBooksShelf();
      renderDisciples();
    });

    // Global Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
        e.preventDefault();
        els.globalSearch.focus();
      } else if (e.key === "Escape") {
        closeDrawer();
      }
    });
  }

  /* ========================================================================
     Initialize
     ======================================================================== */
  function init() {
    initTheme();
    renderHeroStats();
    renderYearScrollers();
    rebuildTvQueue(false);
    renderCatalog();
    renderStudyPaths();
    renderCaseStudies();
    renderMisjudgmentAtlas();
    renderBooksShelf();
    renderDisciples();
    updateBookmarkUi();
    bindEvents();
    setupMiniPlayerObserver();
  }

  init();
})();
