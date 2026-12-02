# The Buffett & Munger Archive

A strictly non-commercial, zero-dependency single-page digital library dedicated to the letters, videos, transcripts, speeches, articles, books, study curricula, investment case studies, mental models, research vaults, and notable disciples of **Warren Buffett** and **Charlie Munger** (**318 curated primary & disciple works + 6 Guided Study Tracks + 16 Berkshire Case Studies + Munger's 25 Tendencies Atlas, spanning 1951–2026**).

**Live Site:** https://dipak8959.github.io/buffett-and-charlie/

## Highlights

- **Fixed Right-Side Year Scroller (1951–2026 · 60 Historical Milestones)**: Select any year along the right-hand time rail (or horizontal scrubber on mobile) to dynamically synchronize the Year Snapshot Banner, Buffett TV, Archive Catalog, Case Studies, Books Shelf, and Notable Disciples.
- **Buffett TV (68 Official YouTube Broadcasts · 5 Channels · Infinite Loop)**: Powered by the privacy-enhanced `youtube-nocookie.com` IFrame Player API using official/authorized channels only (`CH 01 All Classics`, `CH 02 Berkshire AGMs`, `CH 03 Charlie's Wisdom`, `CH 04 Interviews & Talks`, `CH 05 HBO & Portraits`), including full Berkshire AGMs (1994–2026), Daily Journal meetings (2015–2023), university lectures (UF, UGA, UNL, Columbia, Caltech, Michigan), infinite auto-advance looping, shuffle, theater mode, graceful error-skipping, and a persistent floating mini-player while you scroll.
- **Complete Archive Catalog (242 Primary Entries)**:
  - **71 Letters & Official Releases**: Direct verified links to every Berkshire Hathaway Shareholder Letter (1977–2025), 50th Anniversary Special Letters by Warren & Charlie, 2006/2010/2012 Philanthropy & Giving Pledge letters, 1965–1976 early Berkshire era, 1956–1969 Partnership Letters (including Sanborn Map, Amex, National Indemnity, See's Candies), Blue Chip Stamps, Wheeler Munger, Wesco Financial, Daily Journal & Berkshire SEC EDGAR vaults, plus Buffett's 2025 & Nov. 16, 2026 Thanksgiving messages and Sept. 18, 2026 Chairman Emeritus PDF.
  - **36 Official Transcripts & Q&A Vaults**: All 33 CNBC Warren Buffett Archive Annual Meetings (1994–2026), Charlie Munger's 2023 Acquired Podcast verbatim transcript, CNBC Buffett A–Z, and Buffett FAQ.
  - **12 Classic Speeches**: All 11 Charlie Munger *Poor Charlie's Almanack* talks individually linked to Stripe Press's authorized free web edition + Buffett's 1991 Salomon Brothers Congressional Testimony.
  - **19 Landmark Articles & Berkshire Charters**: From 1951 *The Security I Like Best (GEICO)* through Forbes, Fortune, Columbia Business School (*Superinvestors*), Washington Post, New York Times op-eds, *An Owner's Manual*, Corporate Governance guidelines, and Berkshire's Official Operating Subsidiaries directory.
- **Guided Study Paths (6 Tracks · 42 Sessions · Local Progress Saved)**: Structured curricula (*7-Day Starter Pack*, *Economic Moats*, *Munger's Latticework*, *Capital Allocation & Float*, *Panics, Inflation & Bubbles*, *Life, Integrity & Philanthropy*) with browser-saved completion checklists and direct one-click playback or primary source launch.
- **Berkshire Investment Case Studies (16 Landmark Deals · 1951–2020)**: From GEICO, Sanborn Map, Amex, National Indemnity, and See's Candies to Coca-Cola, BYD, BNSF, Apple, and the Five Japanese Trading Houses—filterable by archetype with clickable **Jump Rail** year pills wired directly to the Right-Side Year Scroller.
- **Charlie Munger's 25 Standard Causes of Human Misjudgment Atlas**: Searchable, category-filterable interactive reference grid (#01–#25) pairing original concise definitions, investing traps, and mental-model antidotes alongside Stripe Press's free *Talk Eleven*.
- **Essential Books & Recommended Reading (36 Volumes)**: Filterable across *By & About Buffett & Munger* (19 volumes) and *Buffett & Munger's Reading List* (17 authentic recommendations including free Project Gutenberg public-domain classics by Charles Darwin, Adam Smith, and Benjamin Franklin), rendered with bespoke pure-CSS clothbound covers.
- **Notable Disciples & 1984 Superinvestors (28 Investors · 76 Works · 24 Playable Talks)**: Organized by person with lineage filters (*Modern Compounders*, *Berkshire & Insurers*, *1984 Superinvestors*, *Educators & Authors*), including Li Lu, Mohnish Pabrai, Nick Sleep, Guy Spier, Howard Marks, Seth Klarman, Peter Kaufman, Bill Ackman, Christopher Davis, Lawrence Cunningham, Gautam Baid, and more.
- **Official Open Research Vaults**: One-click access to `berkshirehathaway.com`, `buffett.cnbc.com`, `stripe.press`, `sec.gov` EDGAR, `buffettfaq.com`, `givingpledge.org`, and `dataroma.com`.

## Licensing & Non-Commercial Policy

- **No unauthorized re-hosting**: All shareholder letters, transcripts, and articles link directly to their official primary sources.
- **Official YouTube embeds only**: Buffett TV embeds videos via YouTube's official `youtube-nocookie.com` IFrame Player API and automatically respects uploader embed settings.
- **Zero monetization**: No ads, no affiliate links, no tracking cookies, and no pirated PDFs or copyrighted book cover scans.

## Local Preview & Deployment

No build step required. Serve the repository directory with any static file server:

```bash
python3 -m http.server 8000
```
