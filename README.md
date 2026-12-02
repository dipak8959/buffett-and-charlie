# The Buffett & Munger Archive

A strictly non-commercial, zero-dependency single-page digital library dedicated to the letters, videos, transcripts, speeches, articles, books, and notable disciples of **Warren Buffett** and **Charlie Munger**.

## Highlights

- **Fixed Right-Side Year Scroller (1956–2026)**: Select any year along the right-hand time rail (or horizontal scrubber on mobile) to dynamically synchronize the Year Snapshot Banner, Buffett TV, Archive Catalog, Books Shelf, and Notable Disciples.
- **Buffett TV (Infinite YouTube Broadcast)**: Powered by the official privacy-enhanced `youtube-nocookie.com` IFrame Player API using official/authorized channels only, with 4 switchable channels, infinite auto-advance looping, shuffle, theater mode, graceful error-skipping, and a persistent floating mini-player while you scroll.
- **Complete Archive Catalog**: Searchable and filterable across Letters (including every 1977–2024 Berkshire Hathaway shareholder letter), Official CNBC AGM Transcripts (1994–2026), Videos, Speeches, Articles, and Books—with Editorial Grid and Archival Ledger table views.
- **Essential Books Shelf**: Bibliographic cards rendered with bespoke pure-CSS clothbound covers (zero copyrighted cover scans, zero pirated PDFs) linking to official publishers and Open Library.
- **Notable Disciples (Organized by Person)**: Per-person dossiers for Li Lu, Mohnish Pabrai, Nick Sleep & Qais Zakaria, Guy Spier, Howard Marks, Seth Klarman, Chuck Akre, François Rochon, Tom Gayner, and Chris Bloomstran.
- **Personal Reading List & Evening Mode**: Local browser bookmarks (`localStorage`) and a Light (Archival Paper) / Evening Reading dark theme toggle.

## Licensing & Non-Commercial Policy

- **No unauthorized re-hosting**: All shareholder letters, transcripts, and articles link directly to their official primary sources (`berkshirehathaway.com`, `buffett.cnbc.com`, SEC EDGAR, Stripe Press, Columbia Business School, etc.).
- **Official YouTube embeds only**: Buffett TV embeds videos from official channels via YouTube's official IFrame Player API and automatically respects uploader embed settings.
- **Zero monetization**: No ads, no affiliate links, no tracking cookies.

## Local Preview & Deployment

No build step required. Serve the repository directory with any static file server (or deploy directly to GitHub Pages / Cloudflare Pages / Netlify):

```bash
python3 -m http.server 8000
```
