# The Buffett & Munger Archive

A strictly non-commercial, zero-dependency single-page digital library dedicated to the letters, videos, transcripts, speeches, articles, books, research vaults, and notable disciples of **Warren Buffett** and **Charlie Munger** (**266 curated, license-clean resources spanning 1951–2026**).

**Live Site:** https://dipak8959.github.io/buffett-and-charlie/

## Highlights

- **Fixed Right-Side Year Scroller (1951–2026)**: Select any year across 59 historical milestones along the right-hand time rail (or horizontal scrubber on mobile) to dynamically synchronize the Year Snapshot Banner, Buffett TV, Archive Catalog, Books Shelf, and Notable Disciples.
- **Buffett TV (52 Official YouTube Broadcasts · 5 Channels · Infinite Loop)**: Powered by the privacy-enhanced `youtube-nocookie.com` IFrame Player API using official/authorized channels only (`CH 01 All Classics`, `CH 02 Berkshire AGMs`, `CH 03 Charlie's Wisdom`, `CH 04 Interviews & Talks`, `CH 05 HBO & Portraits`), featuring infinite auto-advance looping, shuffle, theater mode, graceful error-skipping, and a persistent floating mini-player while you scroll.
- **Complete Archive Catalog (206 Primary Entries)**:
  - **65 Letters**: Direct verified links to every Berkshire Hathaway Shareholder Letter (1977–2025), 50th Anniversary Special Letters by Warren & Charlie, 2006/2010/2012 Philanthropy & Giving Pledge letters, 1965–1976 early Berkshire era, 1956–1969 Partnership Letters, Blue Chip Stamps, Wheeler Munger, Wesco Financial, Daily Journal SEC vaults, and Buffett's 2025/2026 Thanksgiving messages.
  - **36 Official Transcripts & Q&A Vaults**: All 33 CNBC Warren Buffett Archive Annual Meetings (1994–2026), Charlie Munger's 2023 Acquired Podcast verbatim transcript, CNBC Buffett A–Z, and Buffett FAQ.
  - **12 Classic Speeches**: All 11 Charlie Munger *Poor Charlie's Almanack* talks individually linked to Stripe Press's authorized free web edition + Buffett's 1991 Salomon Brothers Congressional Testimony.
  - **17 Landmark Articles & Essays**: From 1951 *The Security I Like Best (GEICO)* through Forbes, Fortune, Columbia Business School (*Superinvestors*), Washington Post, and New York Times op-eds.
- **Essential Books & Recommended Reading (24 Volumes)**: Filterable across *By & About Buffett & Munger* and *Buffett & Munger's Recommended Reading List*, rendered with bespoke pure-CSS clothbound covers linking to official publishers, Stripe Press, Project Gutenberg, and Open Library.
- **Notable Disciples & 1984 Superinvestors (23 Investors · 60 Works · 19 Talks)**: Organized by person with lineage filters (*Modern Compounders*, *Berkshire & Insurers*, *1984 Superinvestors*, *Educators & Authors*).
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
