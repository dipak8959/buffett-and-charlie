/**
 * The Buffett & Munger Archive — Core Catalog Dataset
 *
 * Licensing & Compliance:
 * - Zero unauthorized re-hosting of copyrighted text, PDFs, or images.
 * - Direct outbound links to official primary sources (berkshirehathaway.com,
 *   buffett.cnbc.com, SEC EDGAR, Stripe Press, Columbia Business School, etc.).
 * - Verified official YouTube embeds only (CNBC, Caltech, Talks at Google, etc.).
 */

(function () {
  const landmarkLetters = {
    2024: {
      topics: ["Capital Allocation", "Life & Ethics", "Compounding"],
      summary: "Buffett's 2024 annual letter reflecting on 60 years of Berkshire, record Treasury holdings, and the enduring decentralized culture built with Charlie Munger."
    },
    2023: {
      topics: ["Life & Ethics", "Capital Allocation", "Compounding"],
      summary: "Opens with Buffett's moving tribute naming Charlie Munger 'The Architect of Berkshire Hathaway', followed by lessons on owning permanent businesses."
    },
    2022: {
      topics: ["Compounding", "Capital Allocation", "Economic Moats"],
      summary: "Features 'The Secret Sauce'—how just a handful of truly wonderful businesses (Coca-Cola, American Express) drive decades of extraordinary compounding."
    },
    2020: {
      topics: ["Capital Allocation", "Compounding"],
      summary: "Highlights Berkshire's 'Four Jewels' (Insurance, BNSF, Apple, BHE), share repurchases, and why investors should 'never bet against America'."
    },
    2018: {
      topics: ["Compounding", "Capital Allocation"],
      summary: "Introduces 'The American Tailwind' and explains why Berkshire shifted from reporting book-value-per-share changes to intrinsic operating earnings."
    },
    2017: {
      topics: ["Compounding", "Market Psychology"],
      summary: "Concludes Buffett's 10-year S&P 500 index fund wager against hedge funds, proving that low costs and patience defeat high-fee complexity."
    },
    2015: {
      topics: ["Capital Allocation", "Economic Moats", "Life & Ethics"],
      summary: "50th Anniversary Special Edition featuring companion essays by both Warren Buffett and Charlie Munger reflecting on Berkshire's past and next 50 years."
    },
    2014: {
      topics: ["Compounding", "Capital Allocation"],
      summary: "Marks 50 years under Buffett's leadership with a candid look at the Berkshire operating system and why productive assets beat cash over decades."
    },
    2013: {
      topics: ["Circle of Competence", "Market Psychology"],
      summary: "Includes the famous Nebraska farm and NYU real-estate lessons: focus on what an asset will produce, not on daily price quotations."
    },
    2011: {
      topics: ["Capital Allocation", "Compounding"],
      summary: "Categorizes all investments into three buckets—currency-based, non-productive (gold), and productive assets—and outlines Berkshire's buyback criteria."
    },
    2008: {
      topics: ["Market Psychology", "Capital Allocation"],
      summary: "Written during the depth of the Global Financial Crisis, detailing Berkshire's fortress balance sheet, liquidity deployments, and long-term optimism."
    },
    2007: {
      topics: ["Economic Moats", "Capital Allocation"],
      summary: "Classic taxonomy of 'The Great, the Good, and the Gruesome' businesses—using See's Candies as the gold standard of high-ROIC compounding."
    },
    2005: {
      topics: ["Market Psychology", "Compounding"],
      summary: "Introduces the 'Gotrocks Family' parable illustrating how Wall Street 'helpers' and frictional costs erode collective investor returns."
    },
    2002: {
      topics: ["Market Psychology", "Capital Allocation"],
      summary: "Warns of complex derivatives as 'financial weapons of mass destruction' and calls for honest corporate governance and accounting."
    },
    2000: {
      topics: ["Compounding", "Market Psychology"],
      summary: "At the peak of the dot-com bubble, Buffett invokes Aesop's 'bird in the hand' to define investing vs. speculation."
    },
    1998: {
      topics: ["Capital Allocation", "Economic Moats"],
      summary: "Covers the General Re acquisition and the economics of insurance float."
    },
    1997: {
      topics: ["Market Psychology", "Compounding"],
      summary: "Features the famous 'Hamburger Quiz' explaining why net buyers of stocks over the next decade should welcome lower market prices."
    },
    1996: {
      topics: ["Circle of Competence", "Economic Moats"],
      summary: "Introduces Berkshire's Class B shares and defines 'Circle of Competence' alongside the concept of 'The Inevitables' (Coca-Cola, Gillette)."
    },
    1995: {
      topics: ["Economic Moats", "Capital Allocation"],
      summary: "Details the full acquisition of GEICO and the compounding power of low-cost insurance underwriting."
    },
    1993: {
      topics: ["Circle of Competence", "Market Psychology"],
      summary: "Explains why portfolio concentration reduces risk for knowledgeable investors and why volatility (beta) is not synonymous with business risk."
    },
    1992: {
      topics: ["Compounding", "Capital Allocation"],
      summary: "Dismantles the artificial divide between 'value' and 'growth' investing: growth is always a component in the calculation of intrinsic value."
    },
    1990: {
      topics: ["Market Psychology", "Economic Moats"],
      summary: "Explains the purchase of Wells Fargo during the California banking panic and the danger of 'the institutional imperative'."
    },
    1989: {
      topics: ["Economic Moats", "Life & Ethics", "Capital Allocation"],
      summary: "'Mistakes of the First Twenty-Five Years'—where Buffett credits Charlie Munger with teaching him to buy wonderful businesses at fair prices."
    },
    1988: {
      topics: ["Economic Moats", "Compounding"],
      summary: "Announces Berkshire's landmark Coca-Cola stake and declares: 'When we own portions of outstanding businesses with outstanding managements, our favorite holding period is forever.'"
    },
    1987: {
      topics: ["Market Psychology", "Circle of Competence"],
      summary: "Following the 1987 market crash, Buffett introduces Benjamin Graham's 'Mr. Market' parable as the cornerstone of rational investing temperament."
    },
    1986: {
      topics: ["Capital Allocation", "Market Psychology"],
      summary: "Defines 'Owner Earnings' in the celebrated accounting appendix and offers the rule: 'Be fearful when others are greedy, and greedy when others are fearful.'"
    },
    1985: {
      topics: ["Capital Allocation", "Economic Moats"],
      summary: "Explains the closure of Berkshire's original textile mills—showing why great management rarely overcomes the economics of a structurally poor industry."
    },
    1983: {
      topics: ["Economic Moats", "Capital Allocation"],
      summary: "Welcomes Nebraska Furniture Mart and includes the seminal appendix on 'Economic Goodwill vs. Accounting Goodwill' using See's Candies."
    },
    1981: {
      topics: ["Capital Allocation", "Compounding"],
      summary: "Analyzes how inflation acts as a hidden 'tapeworm' consuming capital in asset-heavy businesses while sparing high-ROIC franchises."
    },
    1977: {
      topics: ["Capital Allocation", "Compounding"],
      summary: "The earliest annual letter archived online by Berkshire Hathaway—establishing Buffett's four core criteria for evaluating businesses and management."
    }
  };

  // Curated core items (Videos, Speeches, Articles, Books, Munger Letters, Partnership Letters)
  const coreItems = [
    // ========================
    // VERIFIED OFFICIAL YOUTUBE VIDEOS (BUFFETT TV)
    // ========================
    {
      id: "vid-buffett-cnbc-2026",
      title: "CNBC Full Interview with Berkshire Hathaway Chair Warren Buffett (2026)",
      author: "Warren Buffett",
      type: "video",
      year: 2026,
      topics: ["Life & Ethics", "Capital Allocation"],
      summary: "Becky Quick sits down with Warren Buffett at the 2026 Berkshire Hathaway Annual Meeting for reflections on the Golden Rule, Berkshire's leadership transition, and lifelong learning.",
      sourceName: "CNBC (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=QQOWQcnNmr0",
      youtubeId: "QQOWQcnNmr0",
      tvChannel: "lectures",
      duration: "24:18",
      featured: true
    },
    {
      id: "vid-brk-agm-2026-homage",
      title: "2026 Berkshire Hathaway Annual Meeting: Homage to Warren Buffett",
      author: "Warren Buffett",
      type: "video",
      year: 2026,
      topics: ["Life & Ethics", "Compounding"],
      summary: "Berkshire Hathaway CEO Greg Abel opens the 2026 annual shareholder meeting in Omaha with a standing-ovation tribute to Warren Buffett and Charlie Munger.",
      sourceName: "CNBC (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=peptdhCXzKs",
      youtubeId: "peptdhCXzKs",
      tvChannel: "agm",
      duration: "14:42",
      featured: true
    },
    {
      id: "vid-brk-agm-2024-tribute",
      title: "2024 Berkshire Annual Meeting: Buffett's Opening Tribute to Charlie Munger",
      author: "Warren Buffett",
      type: "video",
      year: 2024,
      topics: ["Life & Ethics", "Psychology of Misjudgment"],
      summary: "Following an emotional film tribute to Charlie Munger, Warren Buffett opens the 2024 Berkshire Hathaway Annual Meeting reflecting on six decades of partnership.",
      sourceName: "CNBC Television (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=lYI8JNwoZxk",
      youtubeId: "lYI8JNwoZxk",
      tvChannel: "agm",
      duration: "18:35",
      featured: true
    },
    {
      id: "vid-munger-final-cnbc-2023",
      title: "Charlie Munger's Final Television Interview with CNBC (2023)",
      author: "Charlie Munger",
      type: "video",
      year: 2023,
      topics: ["Life & Ethics", "Psychology of Misjudgment", "Compounding"],
      summary: "Recorded shortly before his passing at 99, Charlie Munger sits down with Becky Quick to discuss Warren Buffett, rational living, Costco, and avoiding envy.",
      sourceName: "CNBC (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=H5Oom5Rjp_Y",
      youtubeId: "H5Oom5Rjp_Y",
      tvChannel: "charlie",
      duration: "46:12",
      featured: true
    },
    {
      id: "vid-brk-agm-2023-full",
      title: "2023 Berkshire Hathaway Annual Shareholder Meeting — Buffett & Munger",
      author: "Both",
      type: "video",
      year: 2023,
      topics: ["Capital Allocation", "Economic Moats", "Market Psychology"],
      summary: "Warren Buffett and Charlie Munger's final joint Berkshire Hathaway annual meeting—covering U.S. banking, AI, Japanese trading houses, and value investing fundamentals.",
      sourceName: "CNBC Television (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=kfzp_IgA6YQ",
      youtubeId: "kfzp_IgA6YQ",
      tvChannel: "agm",
      duration: "2:58:10",
      featured: true
    },
    {
      id: "vid-brk-100yr-vision-2023",
      title: "Buffett & Munger Share Their 100-Year Vision for Berkshire Hathaway",
      author: "Both",
      type: "video",
      year: 2023,
      topics: ["Life & Ethics", "Capital Allocation"],
      summary: "From the 2023 Omaha stage, Buffett and Munger discuss how to write your own obituary and live up to it, plus building institutions designed to endure.",
      sourceName: "CNBC Television (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=we72dWa86Ok",
      youtubeId: "we72dWa86Ok",
      tvChannel: "agm",
      duration: "11:24",
      featured: false
    },
    {
      id: "vid-djco-2023-munger",
      title: "Charlie Munger at the 2023 Daily Journal Annual Shareholders Meeting",
      author: "Charlie Munger",
      type: "video",
      year: 2023,
      topics: ["Psychology of Misjudgment", "Capital Allocation", "Life & Ethics"],
      summary: "Charlie Munger's final Daily Journal Q&A—two hours of unfiltered wisdom on BYD, artificial intelligence, temperament, and multidisciplinary thinking.",
      sourceName: "CNBC Television (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=9VVPO3KWj3A",
      youtubeId: "9VVPO3KWj3A",
      tvChannel: "charlie",
      duration: "2:08:40",
      featured: true
    },
    {
      id: "vid-brk-agm-2022-open",
      title: "2022 Berkshire Hathaway Annual Meeting: Buffett & Munger Return to Omaha",
      author: "Both",
      type: "video",
      year: 2022,
      topics: ["Market Psychology", "Capital Allocation"],
      summary: "Warren Buffett and Charlie Munger return to a packed Omaha arena to discuss inflation, market gambling, and deploying $51 billion in a single quarter.",
      sourceName: "CNBC Television (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=4H5OibatT00",
      youtubeId: "4H5OibatT00",
      tvChannel: "agm",
      duration: "28:15",
      featured: false
    },
    {
      id: "vid-djco-2022-munger",
      title: "Charlie Munger Speaks at the 2022 Daily Journal Annual Meeting",
      author: "Charlie Munger",
      type: "video",
      year: 2022,
      topics: ["Psychology of Misjudgment", "Market Psychology"],
      summary: "Munger answers shareholder questions on inflation, index fund concentration, China, and why avoiding stupidity beats trying to be brilliant.",
      sourceName: "CNBC Television (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=8RxLj9OVqLo",
      youtubeId: "8RxLj9OVqLo",
      tvChannel: "charlie",
      duration: "2:04:10",
      featured: false
    },
    {
      id: "vid-caltech-munger-2020",
      title: "A Conversation with Charlie Munger — Caltech Fireside Chat (2020)",
      author: "Charlie Munger",
      type: "video",
      year: 2020,
      topics: ["Psychology of Misjudgment", "Circle of Competence", "Life & Ethics"],
      summary: "Caltech President Thomas Rosenbaum interviews Charlie Munger on scientific thinking, checklists, economic history, and navigating uncertainty.",
      sourceName: "Caltech (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=WaDU1J91hY8",
      youtubeId: "WaDU1J91hY8",
      tvChannel: "charlie",
      duration: "1:18:20",
      featured: true
    },
    {
      id: "vid-buffett-cnbc-2020",
      title: "CNBC Full Interview with Warren Buffett (February 2020)",
      author: "Warren Buffett",
      type: "video",
      year: 2020,
      topics: ["Capital Allocation", "Economic Moats"],
      summary: "Wide-ranging Squawk Box interview covering Berkshire's decentralized subsidiaries, GEICO, BNSF, Apple, and how long-term investors evaluate businesses.",
      sourceName: "CNBC (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=JvEas_zZ4fM",
      youtubeId: "JvEas_zZ4fM",
      tvChannel: "lectures",
      duration: "1:54:00",
      featured: false
    },
    {
      id: "vid-djco-2019-munger",
      title: "Charlie Munger Addresses Shareholders at the 2019 Daily Journal Meeting",
      author: "Charlie Munger",
      type: "video",
      year: 2019,
      topics: ["Economic Moats", "Life & Ethics", "Compounding"],
      summary: "Classic two-hour Q&A in Los Angeles covering Costco's scale moat, why envy is a foolish sin, and keeping investing simple.",
      sourceName: "CNBC Television (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=WO8aB4fEXs8",
      youtubeId: "WO8aB4fEXs8",
      tvChannel: "charlie",
      duration: "2:01:30",
      featured: false
    },
    {
      id: "vid-buffett-dumbest-stock",
      title: "Warren Buffett on 'The Dumbest Stock I Ever Bought' (CNBC Archive)",
      author: "Warren Buffett",
      type: "video",
      year: 2010,
      topics: ["Capital Allocation", "Psychology of Misjudgment"],
      summary: "Buffett recounts buying Berkshire Hathaway's textile mill out of spite over an eighth of a point—a $200 billion lesson in emotional discipline.",
      sourceName: "CNBC (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=7KhGBQGWzeY",
      youtubeId: "7KhGBQGWzeY",
      tvChannel: "lectures",
      duration: "6:14",
      featured: false
    },
    {
      id: "vid-brk-agm-1999-am",
      title: "1999 Berkshire Hathaway Annual Meeting — Morning Session",
      author: "Both",
      type: "video",
      year: 1999,
      topics: ["Circle of Competence", "Market Psychology", "Compounding"],
      summary: "At the height of the tech bubble, Buffett and Munger explain how they would compound small sums of capital and why they stick strictly to their circle of competence.",
      sourceName: "CNBC Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=ghaGgPf3Akk",
      youtubeId: "ghaGgPf3Akk",
      tvChannel: "agm",
      duration: "2:18:45",
      featured: false
    },
    {
      id: "vid-brk-agm-1998-am",
      title: "1998 Berkshire Hathaway Annual Meeting — Morning Session",
      author: "Both",
      type: "video",
      year: 1998,
      topics: ["Economic Moats", "Capital Allocation"],
      summary: "Timeless Omaha Q&A on return on equity, competitive moats, management incentives, and why having a 100 IQ with great temperament beats a 140 IQ without it.",
      sourceName: "CNBC Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=PpiQnavTgQo",
      youtubeId: "PpiQnavTgQo",
      tvChannel: "agm",
      duration: "2:24:10",
      featured: false
    },
    {
      id: "vid-brk-agm-1997-pm",
      title: "1997 Berkshire Hathaway Annual Meeting — Afternoon Session",
      author: "Both",
      type: "video",
      year: 1997,
      topics: ["Economic Moats", "Circle of Competence"],
      summary: "Buffett and Munger explain how they evaluate durable competitive advantages, franchise value, and long-term capital allocation.",
      sourceName: "CNBC Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=TjW_l3UvxKY",
      youtubeId: "TjW_l3UvxKY",
      tvChannel: "agm",
      duration: "1:52:20",
      featured: false
    },
    {
      id: "vid-cnbc-buffett-munger-gates-2019",
      title: "CNBC Full Interview: Warren Buffett, Charlie Munger & Bill Gates (2019)",
      author: "Both",
      type: "video",
      year: 2019,
      topics: ["Life & Ethics", "Capital Allocation", "Market Psychology"],
      summary: "Rare three-way Squawk Box sit-down following the 2019 Berkshire Annual Meeting covering capitalism, Kraft Heinz, Amazon, and decades of friendship.",
      sourceName: "CNBC (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=2hdDE7XYr30",
      youtubeId: "2hdDE7XYr30",
      tvChannel: "lectures",
      duration: "1:38:45",
      featured: true
    },
    {
      id: "vid-cnbc-capitalism-2019",
      title: "Buffett, Munger & Bill Gates on Capitalism vs. Socialism (2019)",
      author: "Both",
      type: "video",
      year: 2019,
      topics: ["Life & Ethics", "Compounding"],
      summary: "Candid discussion on market economies, safety nets, opportunity, and how compounding prosperity lifts living standards over generations.",
      sourceName: "CNBC (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=s9ovOwl5Cns",
      youtubeId: "s9ovOwl5Cns",
      tvChannel: "lectures",
      duration: "11:10",
      featured: false
    },
    {
      id: "vid-djco-2020-cnbc",
      title: "Charlie Munger Speaks at the 2020 Daily Journal Annual Meeting",
      author: "Charlie Munger",
      type: "video",
      year: 2020,
      topics: ["Psychology of Misjudgment", "Capital Allocation"],
      summary: "Full CNBC Television broadcast of Munger's 2020 Los Angeles Q&A covering China, Costco, avoiding victimhood, and long-term patience.",
      sourceName: "CNBC Television (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=HS8neXkNnhw",
      youtubeId: "HS8neXkNnhw",
      tvChannel: "charlie",
      duration: "2:04:30",
      featured: false
    },
    {
      id: "vid-djco-2019-live",
      title: "LIVE: Charlie Munger at the 2019 Daily Journal Meeting (Full Q&A)",
      author: "Charlie Munger",
      type: "video",
      year: 2019,
      topics: ["Psychology of Misjudgment", "Circle of Competence"],
      summary: "Munger answers shareholder questions on hiring humble 130-IQ thinkers over arrogant 150-IQ thinkers, Li Lu, and avoiding leverage.",
      sourceName: "CNBC Television (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=X1Oi3esiry8",
      youtubeId: "X1Oi3esiry8",
      tvChannel: "charlie",
      duration: "1:58:15",
      featured: false
    },
    {
      id: "vid-columbia-2017-gates",
      title: "Back to School 2017: Warren Buffett & Bill Gates at Columbia University",
      author: "Warren Buffett",
      type: "video",
      year: 2017,
      topics: ["Life & Ethics", "Circle of Competence", "Compounding"],
      summary: "Full Columbia Business School student Q&A covering technological disruption, choosing mentors, and building a life of integrity.",
      sourceName: "Columbia / CNBC (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=RCU5crgxC_4",
      youtubeId: "RCU5crgxC_4",
      tvChannel: "lectures",
      duration: "56:40",
      featured: true
    },
    {
      id: "vid-cnbc-2008-crisis-2016",
      title: "Warren Buffett Reflects on the 2008 Financial Crisis",
      author: "Warren Buffett",
      type: "video",
      year: 2016,
      topics: ["Market Psychology", "Capital Allocation"],
      summary: "Buffett explains the anatomy of the 2008 panic, why Berkshire served as a lender of last resort, and how fear creates generational opportunities.",
      sourceName: "CNBC (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=pWv8am4kSQQ",
      youtubeId: "pWv8am4kSQQ",
      tvChannel: "lectures",
      duration: "7:10",
      featured: false
    },
    {
      id: "vid-columbia-2009-crisis",
      title: "Warren Buffett & Bill Gates at Columbia: Economic Crisis & Ethics (2009)",
      author: "Warren Buffett",
      type: "video",
      year: 2009,
      topics: ["Life & Ethics", "Market Psychology"],
      summary: "Buffett and Gates answer Columbia Business School students' questions on ethics, MBAs, and recovering from the 2008–2009 financial crisis.",
      sourceName: "CNBC (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=VTFmUuJlTZY",
      youtubeId: "VTFmUuJlTZY",
      tvChannel: "lectures",
      duration: "8:45",
      featured: false
    },
    {
      id: "vid-cnbc-2009-leadership",
      title: "Warren Buffett & Bill Gates on Leadership (2009)",
      author: "Warren Buffett",
      type: "video",
      year: 2009,
      topics: ["Life & Ethics", "Capital Allocation"],
      summary: "Concise conversation on delegating to great managers, inner scorecards, and why character matters more than intellect in leadership.",
      sourceName: "CNBC (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=tgbZzgyHZgI",
      youtubeId: "tgbZzgyHZgI",
      tvChannel: "lectures",
      duration: "6:30",
      featured: false
    },

    // ========================
    // LANDMARK SPEECHES, ARTICLES, PORTALS & SPECIAL LETTERS
    // ========================
    {
      id: "letter-thanksgiving-2026",
      title: "Warren Buffett's Final Thanksgiving Message to Shareholders",
      author: "Warren Buffett",
      type: "letter",
      year: 2026,
      topics: ["Life & Ethics", "Compounding"],
      summary: "Released days before his passing at 96, Buffett reflects on kindness: 'Kindness is costless but also priceless... it compounds, and at a better rate than anything Charlie and I ever bought.'",
      sourceName: "Berkshire Hathaway",
      sourceUrl: "https://www.berkshirehathaway.com/news/news.html",
      featured: true
    },
    {
      id: "letter-thanksgiving-2025",
      title: "2025 Thanksgiving Letter to Berkshire Shareholders",
      author: "Warren Buffett",
      type: "letter",
      year: 2025,
      topics: ["Life & Ethics", "Capital Allocation"],
      summary: "Buffett affirms his full confidence in Greg Abel, shares thoughts on philanthropy and aging with grace, and outlines his family's charitable plans.",
      sourceName: "Berkshire Hathaway",
      sourceUrl: "https://www.berkshirehathaway.com/news/news.html",
      featured: true
    },
    {
      id: "portal-buffett-faq",
      title: "Buffett FAQ — Curated Topic Index of Berkshire Annual Meeting Q&As",
      author: "Both",
      type: "transcript",
      year: 2024,
      topics: ["Compounding", "Economic Moats", "Capital Allocation", "Life & Ethics"],
      summary: "Comprehensive, topic-organized FAQ indexing hundreds of recurring questions answered by Warren Buffett and Charlie Munger across decades of Omaha meetings.",
      sourceName: "buffettfaq.com",
      sourceUrl: "https://buffettfaq.com/",
      featured: true
    },
    {
      id: "portal-cnbc-az",
      title: "CNBC Warren Buffett Archive — Buffett A–Z Topic Library",
      author: "Both",
      type: "transcript",
      year: 2018,
      topics: ["Economic Moats", "Market Psychology", "Capital Allocation"],
      summary: "Official CNBC curated collections of Buffett & Munger speaking in their own words on airlines, banks, books, corporate governance, technology, and wit & wisdom.",
      sourceName: "buffett.cnbc.com",
      sourceUrl: "https://buffett.cnbc.com/warren-buffett-archive",
      featured: true
    },
    {
      id: "art-fortune-gold-2012",
      title: "Why Stocks Beat Gold and Bonds (Fortune, February 2012)",
      author: "Warren Buffett",
      type: "article",
      year: 2012,
      topics: ["Compounding", "Capital Allocation"],
      summary: "Buffett compares a giant cube of all the world's gold against all U.S. farmland plus 16 ExxonMobils—demonstrating why productive assets triumph over decades.",
      sourceName: "berkshirehathaway.com (2011 Letter)",
      sourceUrl: "https://www.berkshirehathaway.com/letters/2011ltr.pdf",
      featured: true
    },
    {
      id: "art-nyt-tax-2011",
      title: "Stop Coddling the Super-Rich (The New York Times Op-Ed)",
      author: "Warren Buffett",
      type: "article",
      year: 2011,
      topics: ["Life & Ethics"],
      summary: "Buffett's widely debated essay on tax fairness, capital gains rates, and why sound fiscal policy never deterred him from making a promising investment.",
      sourceName: "The New York Times",
      sourceUrl: "https://www.nytimes.com/2011/08/15/opinion/stop-coddling-the-super-rich.html",
      featured: false
    },
    {
      id: "art-buy-american-2008",
      title: "Buy American. I Am. (The New York Times Op-Ed)",
      author: "Warren Buffett",
      type: "article",
      year: 2008,
      topics: ["Market Psychology", "Compounding"],
      summary: "Published during the panic of October 2008, Buffett explains why he is moving his personal account into U.S. equities: 'Bad news is an investor's best friend.'",
      sourceName: "The New York Times",
      sourceUrl: "https://www.nytimes.com/2008/10/17/opinion/17buffett.html",
      featured: true
    },
    {
      id: "speech-munger-talk10-usc-2007",
      title: "Talk Ten: USC Gould School of Law Commencement Address (2007)",
      author: "Charlie Munger",
      type: "speech",
      year: 2007,
      topics: ["Life & Ethics", "Psychology of Misjudgment"],
      summary: "One of Munger's most beloved addresses—sharing his timeless principles for a good life: deserving what you want, avoiding self-pity, and building a 'seamless web of deserved trust'.",
      sourceName: "Stripe Press (Free Online)",
      sourceUrl: "https://www.stripe.press/poor-charlies-almanack/talk-ten",
      featured: true
    },
    {
      id: "art-fortune-squanderville-2003",
      title: "Squanderville vs. Thriftville: Why I'm Not Buying the U.S. Dollar (Fortune, 2003)",
      author: "Warren Buffett",
      type: "article",
      year: 2003,
      topics: ["Capital Allocation", "Market Psychology"],
      summary: "Buffett's classic fable of two islands explaining how persistent trade deficits transfer productive national assets abroad over time.",
      sourceName: "berkshirehathaway.com (2003 Letter)",
      sourceUrl: "https://www.berkshirehathaway.com/letters/2003ltr.pdf",
      featured: false
    },
    {
      id: "speech-munger-talk9-scandal-2003",
      title: "Talk Nine: The Great Financial Scandal of 2003",
      author: "Charlie Munger",
      type: "speech",
      year: 2003,
      topics: ["Life & Ethics", "Psychology of Misjudgment"],
      summary: "Munger dissects incentive-caused corruption in corporate accounting, mutual funds, and executive stock options.",
      sourceName: "Stripe Press (Free Online)",
      sourceUrl: "https://www.stripe.press/poor-charlies-almanack/talk-nine",
      featured: false
    },
    {
      id: "speech-munger-talk8-economics-2003",
      title: "Talk Eight: Academic Economics — Strengths and Faults (UCSB, 2003)",
      author: "Charlie Munger",
      type: "speech",
      year: 2003,
      topics: ["Psychology of Misjudgment", "Circle of Competence"],
      summary: "Munger critiques 'physics envy' in academic economics and lays out nine flaws caused by ignoring psychology and multidisciplinary reality.",
      sourceName: "Stripe Press (Free Online)",
      sourceUrl: "https://www.stripe.press/poor-charlies-almanack/talk-eight",
      featured: false
    },
    {
      id: "speech-munger-talk7-philanthropy-2000",
      title: "Talk Seven: Philanthropy Roundtable Speech (2000)",
      author: "Charlie Munger",
      type: "speech",
      year: 2000,
      topics: ["Life & Ethics", "Capital Allocation"],
      summary: "Munger's pragmatic reflections on effective giving, avoiding bureaucratic waste, and applying business rationality to charitable endowments.",
      sourceName: "Stripe Press (Free Online)",
      sourceUrl: "https://www.stripe.press/poor-charlies-almanack/talk-seven",
      featured: false
    },
    {
      id: "art-fortune-stocks-1999",
      title: "Mr. Buffett on the Stock Market (Fortune, November 1999)",
      author: "Warren Buffett",
      type: "article",
      year: 1999,
      topics: ["Market Psychology", "Compounding"],
      summary: "Adapted from Buffett's Sun Valley talk, explaining why GDP growth, interest rates, and corporate profits—not technological euphoria—govern 17-year equity returns.",
      sourceName: "Fortune Archive",
      sourceUrl: "https://archive.fortune.com/magazines/fortune/fortune_archive/1999/11/22/269071/index.htm",
      featured: true
    },
    {
      id: "speech-uf-1998",
      title: "University of Florida MBA Lecture & Q&A (October 1998)",
      author: "Warren Buffett",
      type: "speech",
      year: 1998,
      topics: ["Economic Moats", "Life & Ethics", "Circle of Competence"],
      summary: "Buffett's legendary 90-minute classroom Q&A covering Coca-Cola vs. RC Cola, the '20-slot punch card', Long-Term Capital Management, and working for people you admire.",
      sourceName: "University of Florida / YouTube",
      sourceUrl: "https://www.youtube.com/watch?v=7Z6x-Ov1smU",
      featured: true
    },
    {
      id: "speech-munger-talk6-foundations-1998",
      title: "Talk Six: Investment Practices of Leading Charitable Foundations (1998)",
      author: "Charlie Munger",
      type: "speech",
      year: 1998,
      topics: ["Market Psychology", "Capital Allocation"],
      summary: "Munger exposes the high-fee, hyper-active institutional herd behavior of endowment managers and advocates concentrated, patient ownership.",
      sourceName: "Stripe Press (Free Online)",
      sourceUrl: "https://www.stripe.press/poor-charlies-almanack/talk-six",
      featured: false
    },
    {
      id: "speech-munger-talk5-multidisciplinary-1998",
      title: "Talk Five: The Need for More Multidisciplinary Skill from Professionals (1998)",
      author: "Charlie Munger",
      type: "speech",
      year: 1998,
      topics: ["Psychology of Misjudgment", "Circle of Competence"],
      summary: "Why narrow specialists fail ('to a man with a hammer, every problem looks like a nail') and how to master the big ideas from every major discipline.",
      sourceName: "Stripe Press (Free Online)",
      sourceUrl: "https://www.stripe.press/poor-charlies-almanack/talk-five",
      featured: false
    },
    {
      id: "doc-owners-manual-1996",
      title: "An Owner's Manual — Berkshire Hathaway's Owner-Related Business Principles",
      author: "Both",
      type: "article",
      year: 1996,
      topics: ["Capital Allocation", "Life & Ethics"],
      summary: "Berkshire Hathaway's enduring 13-point charter outlining its partnership ethos, intrinsic value focus, candid reporting, and rejection of Wall Street short-termism.",
      sourceName: "Berkshire Hathaway (Official)",
      sourceUrl: "https://www.berkshirehathaway.com/ownman.pdf",
      featured: true
    },
    {
      id: "speech-munger-talk4-coke-1996",
      title: "Talk Four: Practical Thought About Practical Thought? (The $2 Trillion Coca-Cola Exercise)",
      author: "Charlie Munger",
      type: "speech",
      year: 1996,
      topics: ["Economic Moats", "Psychology of Misjudgment", "Compounding"],
      summary: "Munger's famous reverse-engineering exercise showing how combining Pavlovian association, social proof, scale economies, and branding could build Coca-Cola from scratch.",
      sourceName: "Stripe Press (Free Online)",
      sourceUrl: "https://www.stripe.press/poor-charlies-almanack/talk-four",
      featured: true
    },
    {
      id: "speech-munger-talk3-stanford-1996",
      title: "Talk Three: A Lesson on Elementary, Worldly Wisdom, Revisited (Stanford Law, 1996)",
      author: "Charlie Munger",
      type: "speech",
      year: 1996,
      topics: ["Psychology of Misjudgment", "Economic Moats"],
      summary: "Expands on Munger's mental models framework with case studies on scale advantages, technology disruption, and avoiding ruin.",
      sourceName: "Stripe Press (Free Online)",
      sourceUrl: "https://www.stripe.press/poor-charlies-almanack/talk-three",
      featured: false
    },
    {
      id: "speech-munger-psychology-1995",
      title: "Talk Eleven: The Psychology of Human Misjudgment (Harvard, 1995 / Revised 2005)",
      author: "Charlie Munger",
      type: "speech",
      year: 1995,
      topics: ["Psychology of Misjudgment", "Market Psychology"],
      summary: "Charlie Munger's masterwork cataloging 25 standard causes of human misjudgment—from incentive-caused bias and social proof to Lollapalooza effects.",
      sourceName: "Stripe Press (Free Online)",
      sourceUrl: "https://www.stripe.press/poor-charlies-almanack/talk-eleven",
      featured: true
    },
    {
      id: "speech-munger-worldly-wisdom-1994",
      title: "Talk Two: A Lesson on Elementary, Worldly Wisdom (USC, 1994)",
      author: "Charlie Munger",
      type: "speech",
      year: 1994,
      topics: ["Psychology of Misjudgment", "Circle of Competence", "Compounding"],
      summary: "Munger's celebrated USC Business School speech introducing the 'latticework of mental models' drawn from mathematics, physics, biology, psychology, and economics.",
      sourceName: "Stripe Press (Free Online)",
      sourceUrl: "https://www.stripe.press/poor-charlies-almanack/talk-two",
      featured: true
    },
    {
      id: "speech-salomon-testimony-1991",
      title: "Salomon Brothers Congressional Testimony (September 4, 1991)",
      author: "Warren Buffett",
      type: "speech",
      year: 1991,
      topics: ["Life & Ethics"],
      summary: "Buffett's unforgettable pledge before the U.S. House Subcommittee: 'Lose money for the firm, and I will be understanding. Lose a shred of reputation for the firm, and I will be ruthless.'",
      sourceName: "U.S. Congressional Record / C-SPAN",
      sourceUrl: "https://www.c-span.org/search/?searchtype=Videos&query=Warren+Buffett+Salomon",
      featured: true
    },
    {
      id: "speech-munger-talk1-harvard-1986",
      title: "Talk One: Harvard School Commencement Speech — How to Guarantee a Life of Misery (1986)",
      author: "Charlie Munger",
      type: "speech",
      year: 1986,
      topics: ["Life & Ethics", "Psychology of Misjudgment"],
      summary: "Applying Johnny Carson's inversion principle, Munger outlines the surefire prescriptions for misery—unreliability, envy, resentment, and refusing to learn from others' mistakes.",
      sourceName: "Stripe Press (Free Online)",
      sourceUrl: "https://www.stripe.press/poor-charlies-almanack/talk-one",
      featured: true
    },
    {
      id: "letter-wesco-munger-2009",
      title: "Wesco Financial Corporation — Charlie Munger's Shareholder Letters (1983–2009)",
      author: "Charlie Munger",
      type: "letter",
      year: 2009,
      topics: ["Capital Allocation", "Psychology of Misjudgment"],
      summary: "Charlie Munger's 27 years of crisp, incisive annual letters as Chairman of Wesco Financial—accessible via SEC EDGAR filings and official corporate archives.",
      sourceName: "SEC EDGAR (Wesco Financial)",
      sourceUrl: "https://www.sec.gov/edgar/browse/?CIK=0000105729",
      featured: true
    },
    {
      id: "letter-djco-munger-2021",
      title: "Daily Journal Corporation — SEC Filings & Annual Reports",
      author: "Charlie Munger",
      type: "letter",
      year: 2021,
      topics: ["Capital Allocation", "Economic Moats"],
      summary: "Official SEC EDGAR repository for Daily Journal Corporation's 10-K filings, equity portfolio disclosures, and shareholder reports during Munger's chairmanship.",
      sourceName: "SEC EDGAR (Daily Journal Corp.)",
      sourceUrl: "https://www.sec.gov/edgar/browse/?CIK=0000783412",
      featured: false
    },
    {
      id: "art-superinvestors-1984",
      title: "The Superinvestors of Graham-and-Doddsville",
      author: "Warren Buffett",
      type: "article",
      year: 1984,
      topics: ["Compounding", "Market Psychology", "Circle of Competence"],
      summary: "Buffett's landmark Columbia Business School speech and Hermes essay refuting the strict efficient-market hypothesis through the long-term records of nine value investors.",
      sourceName: "Columbia Business School",
      sourceUrl: "https://www8.gsb.columbia.edu/articles/columbia-business/superinvestors",
      featured: true
    },
    {
      id: "art-inflation-swindles-1977",
      title: "How Inflation Swindles the Equity Investor (Fortune, May 1977)",
      author: "Warren Buffett",
      type: "article",
      year: 1977,
      topics: ["Capital Allocation", "Compounding"],
      summary: "Explains why equities behave like an 'equity coupon' yielding ~12% on aggregate book value and why inflation taxes investors ruthlessly unless a business earns high returns on capital.",
      sourceName: "Fortune Archive",
      sourceUrl: "https://fortune.com/",
      featured: true
    },
    {
      id: "letter-partnership-1956",
      title: "Buffett Partnership, Ltd. Letters Era (1956–1969)",
      author: "Warren Buffett",
      type: "letter",
      year: 1956,
      topics: ["Compounding", "Capital Allocation", "Circle of Competence"],
      summary: "Foundational semi-annual letters introducing Buffett's Ground Rules, 'Generals', 'Workouts', and 'Control' situations—compounding at ~29.5% gross annually with zero down years.",
      sourceName: "Open Library / Published Anthologies",
      sourceUrl: "https://openlibrary.org/search?q=Warren+Buffett%27s+Ground+Rules+Jeremy+Miller",
      featured: true
    },
    {
      id: "letter-partnership-1969",
      title: "Closing of Buffett Partnership, Ltd. (May 1969)",
      author: "Warren Buffett",
      type: "letter",
      year: 1969,
      topics: ["Market Psychology", "Life & Ethics"],
      summary: "Refusing to abandon his discipline during the Go-Go speculative mania of 1969, Buffett gracefully winds down the partnership and recommends Bill Ruane's Sequoia Fund.",
      sourceName: "Open Library / Published Anthologies",
      sourceUrl: "https://openlibrary.org/search?q=Warren+Buffett%27s+Ground+Rules",
      featured: false
    },
    {
      id: "art-geico-1951",
      title: "The Security I Like Best: GEICO (Commercial and Financial Chronicle, Dec. 1951)",
      author: "Warren Buffett",
      type: "article",
      year: 1951,
      topics: ["Economic Moats", "Compounding"],
      summary: "Written at age 20 after an impromptu Saturday train trip to Washington, D.C. to interview Lorimer Davidson—Buffett's earliest published investment thesis.",
      sourceName: "Open Library / Buffett Anthologies",
      sourceUrl: "https://openlibrary.org/search?q=Tap+Dancing+to+Work+Carol+Loomis",
      featured: true
    },

    // ========================
    // ESSENTIAL BOOKS (BIBLIOGRAPHIC CARDS — ZERO COPYRIGHT RISK)
    // ========================
    {
      id: "book-poor-charlies-almanack",
      title: "Poor Charlie's Almanack: The Essential Wit and Wisdom of Charles T. Munger",
      author: "Charlie Munger",
      type: "book",
      year: 2005,
      publisher: "Stripe Press (2023 Definitive Edition) / PCA Publication",
      topics: ["Psychology of Misjudgment", "Life & Ethics", "Compounding"],
      summary: "The definitive collection of Charlie Munger's 11 landmark speeches—including 'Elementary Worldly Wisdom' and 'The Psychology of Human Misjudgment'. Available to read free online via Stripe Press.",
      sourceName: "Stripe Press (Free)",
      sourceUrl: "https://www.stripe.press/poor-charlies-almanack",
      coverTheme: "forest",
      featured: true
    },
    {
      id: "book-essays-warren-buffett",
      title: "The Essays of Warren Buffett: Lessons for Corporate America",
      author: "Warren Buffett",
      type: "book",
      year: 1997,
      publisher: "Edited by Lawrence A. Cunningham",
      topics: ["Capital Allocation", "Economic Moats", "Life & Ethics"],
      summary: "Thematically organizes decades of Buffett's Berkshire Hathaway shareholder letters into a coherent treatise on corporate governance, valuation, mergers, and accounting.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=The+Essays+of+Warren+Buffett+Cunningham",
      coverTheme: "burgundy",
      featured: true
    },
    {
      id: "book-intelligent-investor",
      title: "The Intelligent Investor (Preface & Appendix by Warren Buffett)",
      author: "Warren Buffett",
      type: "book",
      year: 1949,
      publisher: "Benjamin Graham · Harper Business",
      topics: ["Market Psychology", "Circle of Competence", "Compounding"],
      summary: "Called by Buffett 'by far the best book on investing ever written.' Chapters 8 ('Mr. Market') and 20 ('Margin of Safety') form the bedrock of Berkshire's philosophy.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=The+Intelligent+Investor+Benjamin+Graham",
      coverTheme: "navy",
      featured: true
    },
    {
      id: "book-security-analysis",
      title: "Security Analysis (Buffett's Foundational Textbook)",
      author: "Warren Buffett",
      type: "book",
      year: 1934,
      publisher: "Benjamin Graham & David Dodd · McGraw-Hill",
      topics: ["Capital Allocation", "Circle of Competence"],
      summary: "The 1934 roadmap that Buffett read as a student at Columbia Business School under Graham and Dodd, establishing intrinsic value and margin of safety.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=Security+Analysis+Benjamin+Graham",
      coverTheme: "slate",
      featured: true
    },
    {
      id: "book-snowball",
      title: "The Snowball: Warren Buffett and the Business of Life",
      author: "Warren Buffett",
      type: "book",
      year: 2008,
      publisher: "Alice Schroeder · Bantam Books",
      topics: ["Life & Ethics", "Compounding"],
      summary: "The most comprehensive authorized biography of Warren Buffett, written with unprecedented access to his personal files, family, and colleagues.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=The+Snowball+Alice+Schroeder",
      coverTheme: "slate",
      featured: true
    },
    {
      id: "book-damn-right",
      title: "Damn Right!: Behind the Scenes with Berkshire Hathaway Billionaire Charlie Munger",
      author: "Charlie Munger",
      type: "book",
      year: 2000,
      publisher: "Janet Lowe · Wiley",
      topics: ["Life & Ethics", "Psychology of Misjudgment"],
      summary: "Authorized biography of Charlie Munger tracing his Omaha upbringing, legal career, Wesco leadership, and intellectual partnership with Warren Buffett.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=Damn+Right+Janet+Lowe+Charlie+Munger",
      coverTheme: "brass",
      featured: true
    },
    {
      id: "book-seeking-wisdom",
      title: "Seeking Wisdom: From Darwin to Munger",
      author: "Charlie Munger",
      type: "book",
      year: 2004,
      publisher: "Peter Bevelin · PCA Publications",
      topics: ["Psychology of Misjudgment", "Circle of Competence"],
      summary: "Synthesizes Charlie Munger's multidisciplinary mental models across biology, psychology, mathematics, and physics into a practical manual for clear thinking.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=Seeking+Wisdom+From+Darwin+to+Munger+Peter+Bevelin",
      coverTheme: "espresso",
      featured: true
    },
    {
      id: "book-ground-rules",
      title: "Warren Buffett's Ground Rules: Words of Wisdom from the Partnership Letters",
      author: "Warren Buffett",
      type: "book",
      year: 2016,
      publisher: "Jeremy C. Miller · Harper Business",
      topics: ["Compounding", "Capital Allocation"],
      summary: "An authorized thematic study of Buffett's 1956–1970 partnership letters, revealing how he compounded small sums before Berkshire Hathaway.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=Warren+Buffett%27s+Ground+Rules+Jeremy+Miller",
      coverTheme: "forest",
      featured: false
    },
    {
      id: "book-common-stocks",
      title: "Common Stocks and Uncommon Profits (Endorsed Classic)",
      author: "Both",
      type: "book",
      year: 1958,
      publisher: "Philip A. Fisher · Wiley",
      topics: ["Economic Moats", "Compounding"],
      summary: "The qualitative counterpart to Benjamin Graham's quantitative rigor—introducing 'scuttlebutt' research and holding exceptional growth franchises for decades.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=Common+Stocks+and+Uncommon+Profits+Philip+Fisher",
      coverTheme: "navy",
      featured: false
    },
    {
      id: "book-outsiders",
      title: "The Outsiders: Eight Unconventional CEOs (Recommended by Buffett)",
      author: "Both",
      type: "book",
      year: 2012,
      publisher: "William N. Thorndike · Harvard Business Review Press",
      topics: ["Capital Allocation", "Compounding"],
      summary: "#1 on Warren Buffett's 2012 recommended reading list—profiling eight master capital allocators including Tom Murphy, Henry Singleton, Katharine Graham, and Buffett himself.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=The+Outsiders+William+Thorndike",
      coverTheme: "burgundy",
      featured: false
    },
    {
      id: "book-influence",
      title: "Influence: The Psychology of Persuasion (Munger's Gift)",
      author: "Charlie Munger",
      type: "book",
      year: 1984,
      publisher: "Robert B. Cialdini · Harper Business",
      topics: ["Psychology of Misjudgment", "Market Psychology"],
      summary: "Charlie Munger was so grateful for Cialdini's foundational work on psychological triggers that he gifted Cialdini a share of Berkshire Hathaway Class A stock.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=Influence+Robert+Cialdini",
      coverTheme: "brass",
      featured: false
    },
    {
      id: "book-business-adventures",
      title: "Business Adventures: Twelve Classic Tales from Wall Street",
      author: "Warren Buffett",
      type: "book",
      year: 1969,
      publisher: "John Brooks · Open Road",
      topics: ["Life & Ethics", "Market Psychology"],
      summary: "When Bill Gates asked Warren Buffett for his favorite business book, Buffett lent him his own 1969 copy of John Brooks's timeless corporate essays.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=Business+Adventures+John+Brooks",
      coverTheme: "espresso",
      featured: false
    },
    {
      id: "book-customers-yachts",
      title: "Where Are the Customers' Yachts? (Buffett's Funniest Classic)",
      author: "Warren Buffett",
      type: "book",
      year: 1940,
      publisher: "Fred Schwed Jr. · Wiley",
      topics: ["Market Psychology"],
      summary: "Endorsed by Buffett in his 2006 annual letter as 'the funniest book ever written about investing,' skewering Wall Street fee extraction and short-term forecasting.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=Where+Are+the+Customers+Yachts+Fred+Schwed",
      coverTheme: "navy",
      featured: false
    },
    {
      id: "book-few-lessons",
      title: "A Few Lessons for Investors and Managers (Recommended in 2011 Letter)",
      author: "Both",
      type: "book",
      year: 2012,
      publisher: "Peter Bevelin · PCA Publications",
      topics: ["Capital Allocation", "Economic Moats"],
      summary: "Recommended by Buffett in his 2011 letter as a concise 81-page distillation of Berkshire Hathaway's investing and operating principles.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=A+Few+Lessons+for+Investors+and+Managers+Peter+Bevelin",
      coverTheme: "forest",
      featured: false
    }
  ];

  // Generate individual Berkshire Hathaway Annual Shareholder Letters (1977–2025)
  // linking directly to verified official berkshirehathaway.com URLs
  const berkshireLetters = [];
  for (let year = 2025; year >= 1977; year--) {
    let url;
    if (year <= 1997) {
      url = `https://www.berkshirehathaway.com/letters/${year}.html`;
    } else if (year === 1998) {
      url = "https://www.berkshirehathaway.com/letters/1998htm.html";
    } else if (year === 2001 || year === 2002) {
      url = `https://www.berkshirehathaway.com/letters/${year}pdf.pdf`;
    } else if (year >= 2003) {
      url = `https://www.berkshirehathaway.com/letters/${year}ltr.pdf`;
    } else {
      url = "https://www.berkshirehathaway.com/letters/letters.html";
    }

    const custom = landmarkLetters[year];
    berkshireLetters.push({
      id: `brk-letter-${year}`,
      title: year === 2025
        ? "2025 Berkshire Hathaway Shareholder Letter (Greg Abel — Carrying Forward Buffett & Munger)"
        : `${year} Berkshire Hathaway Shareholder Letter`,
      author: year === 2015 ? "Both" : "Warren Buffett",
      type: "letter",
      year,
      topics: custom ? custom.topics : ["Capital Allocation", "Compounding"],
      summary: year === 2025
        ? "Greg Abel's inaugural Berkshire Hathaway annual letter reaffirming Buffett and Munger's decentralized culture, $370B+ fortress balance sheet, and permanent capital discipline."
        : custom
        ? custom.summary
        : `Warren Buffett's ${year} annual letter to Berkshire Hathaway shareholders covering operating results, insurance float, intrinsic value, and long-term capital allocation.`,
      sourceName: "berkshirehathaway.com",
      sourceUrl: url,
      featured: Boolean(custom) || year === 2025
    });
  }

  // Generate Official CNBC Annual Meeting Transcripts & Full Video Archive Links (1994–2026)
  const cnbcTranscripts = [];
  for (let year = 2026; year >= 1994; year--) {
    const isPostMunger = year >= 2024;
    cnbcTranscripts.push({
      id: `cnbc-agm-transcript-${year}`,
      title: `${year} Berkshire Hathaway Annual Meeting — Full Transcript & Archive`,
      author: isPostMunger ? "Warren Buffett" : "Both",
      type: "transcript",
      year,
      topics: ["Capital Allocation", "Market Psychology", "Life & Ethics"],
      summary: isPostMunger
        ? `Official CNBC Warren Buffett Archive page for the ${year} Berkshire Hathaway Annual Shareholder Meeting, featuring synchronized full video and searchable transcript.`
        : `Official CNBC Warren Buffett Archive page for the ${year} Berkshire Hathaway Annual Meeting—five hours of Q&A with Warren Buffett and Charlie Munger with searchable transcript.`,
      sourceName: "buffett.cnbc.com",
      sourceUrl: `https://buffett.cnbc.com/${year}-berkshire-hathaway-annual-meeting/`,
      featured: [1994, 1998, 2000, 2008, 2015, 2020, 2023, 2024, 2025, 2026].includes(year)
    });
  }

  // Combine and sort chronologically (newest first, with videos & featured prioritized within same year)
  const typeWeight = { video: 1, letter: 2, speech: 3, article: 4, transcript: 5, book: 6 };
  window.ARCHIVE_CATALOG = [...coreItems, ...berkshireLetters, ...cnbcTranscripts].sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    return (typeWeight[a.type] || 9) - (typeWeight[b.type] || 9);
  });
})();
