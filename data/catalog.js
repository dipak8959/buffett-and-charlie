/**
 * The Buffett & Munger Archive — Comprehensive Master Catalog Dataset
 *
 * Licensing & Compliance:
 * - Zero unauthorized re-hosting of copyrighted text, PDFs, or cover scans.
 * - Direct outbound links to verified official primary sources (berkshirehathaway.com,
 *   buffett.cnbc.com, stripe.press, sec.gov, givingpledge.org, Columbia, Washington Post, NYT, Open Library).
 * - Official/authorized YouTube embeds only for Buffett TV, with graceful auto-skip resilience.
 */

(function () {
  const landmarkLetters = {
    2025: {
      topics: ["Capital Allocation", "Life & Ethics", "Compounding"],
      summary: "Greg Abel's inaugural Berkshire Hathaway annual letter reaffirming Buffett and Munger's decentralized culture, $370B+ fortress balance sheet, and permanent capital discipline."
    },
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
    2021: {
      topics: ["Capital Allocation", "Economic Moats"],
      summary: "Profiles Berkshire's 'Four Giants' (Insurance, Apple, BNSF, BHE), explains share repurchases, and reflects on teaching and lifelong investing."
    },
    2020: {
      topics: ["Capital Allocation", "Compounding"],
      summary: "Highlights Berkshire's 'Four Jewels', share repurchases, the power of retained earnings, and why investors should 'never bet against America'."
    },
    2019: {
      topics: ["Compounding", "Capital Allocation"],
      summary: "Explains the magic of retained earnings (citing Edgar Lawrence Smith's 1924 study), corporate governance, and Berkshire's permanence."
    },
    2018: {
      topics: ["Compounding", "Capital Allocation"],
      summary: "Introduces 'The American Tailwind' and explains why Berkshire shifted from reporting book-value-per-share changes to intrinsic operating earnings."
    },
    2017: {
      topics: ["Compounding", "Market Psychology"],
      summary: "Concludes Buffett's 10-year S&P 500 index fund wager against hedge funds, proving that low costs and patience defeat high-fee complexity."
    },
    2016: {
      topics: ["Market Psychology", "Compounding"],
      summary: "Praises Jack Bogle as a hero to everyday investors and quantifies how Wall Street's high investment management fees transfer wealth away from savers."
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
    2012: {
      topics: ["Capital Allocation", "Compounding"],
      summary: "Analyzes dividends vs. share repurchases, welcomes Todd Combs & Ted Weschler, and explains why newspapers' moats eroded."
    },
    2011: {
      topics: ["Capital Allocation", "Compounding"],
      summary: "Categorizes all investments into three buckets—currency-based, non-productive (gold), and productive assets—and outlines Berkshire's buyback criteria."
    },
    2010: {
      topics: ["Capital Allocation", "Economic Moats"],
      summary: "Marks the BNSF Railway acquisition ('an all-in wager on the economic future of the United States') and warns against leverage."
    },
    2009: {
      topics: ["Capital Allocation", "Market Psychology"],
      summary: "Reflects on deploying liquidity when 'it rained gold' in 2008–2009—reaching for washtubs rather than teaspoons."
    },
    2008: {
      topics: ["Market Psychology", "Capital Allocation"],
      summary: "Written during the depth of the Global Financial Crisis, detailing Berkshire's fortress balance sheet, liquidity deployments, and long-term optimism."
    },
    2007: {
      topics: ["Economic Moats", "Capital Allocation"],
      summary: "Classic taxonomy of 'The Great, the Good, and the Gruesome' businesses—using See's Candies as the gold standard of high-ROIC compounding."
    },
    2006: {
      topics: ["Capital Allocation", "Life & Ethics"],
      summary: "Covers Berkshire's succession planning, insurance underwriting discipline, and recommends Fred Schwed's 'Where Are the Customers' Yachts?'."
    },
    2005: {
      topics: ["Market Psychology", "Compounding"],
      summary: "Introduces the 'Gotrocks Family' parable illustrating how Wall Street 'helpers' and frictional costs erode collective investor returns."
    },
    2004: {
      topics: ["Circle of Competence", "Life & Ethics"],
      summary: "Includes Buffett's famous tribute to GEICO CIO Lou Simpson's 25-year track record and notes on currency risk and corporate governance."
    },
    2003: {
      topics: ["Capital Allocation", "Market Psychology"],
      summary: "Explains the Clayton Homes acquisition, currency diversification, and Buffett's candid critique of his own 'thumb-sucking' mistakes of omission."
    },
    2002: {
      topics: ["Market Psychology", "Capital Allocation"],
      summary: "Warns of complex derivatives as 'financial weapons of mass destruction' and calls for honest corporate governance and accounting."
    },
    2001: {
      topics: ["Capital Allocation", "Market Psychology"],
      summary: "Post-9/11 insurance underwriting principles ('you only find out who is swimming naked when the tide goes out') and avoiding mega-catastrophe ruin."
    },
    2000: {
      topics: ["Compounding", "Market Psychology"],
      summary: "At the peak of the dot-com bubble, Buffett invokes Aesop's 'bird in the hand' to define investing vs. speculation."
    },
    1999: {
      topics: ["Circle of Competence", "Capital Allocation"],
      summary: "Berkshire's toughest relative year during the dot-com mania—explains tax-efficient acquisition accounting and refusing to stray outside competence."
    },
    1998: {
      topics: ["Capital Allocation", "Economic Moats"],
      summary: "Covers the $22B General Re acquisition, NetJets (Executive Jet Aviation), and the core economics of property-casualty insurance float."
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
    1994: {
      topics: ["Market Psychology", "Circle of Competence"],
      summary: "Explains why macro forecasts are useless ('we have never foregone an attractive purchase because of the macro or political environment')."
    },
    1993: {
      topics: ["Circle of Competence", "Market Psychology"],
      summary: "Explains why portfolio concentration reduces risk for knowledgeable investors and why volatility (beta) is not synonymous with business risk."
    },
    1992: {
      topics: ["Compounding", "Capital Allocation"],
      summary: "Dismantles the artificial divide between 'value' and 'growth' investing: growth is always a component in the calculation of intrinsic value."
    },
    1991: {
      topics: ["Economic Moats", "Life & Ethics"],
      summary: "Contrasts 'economic franchises' vs. ordinary businesses and reflects on taking the helm at Salomon Brothers."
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
    1984: {
      topics: ["Capital Allocation", "Compounding"],
      summary: "Explains dividend policy vs. retained earnings ('the $1 test') and why Berkshire avoids stock splits to attract long-term partner-shareholders."
    },
    1983: {
      topics: ["Economic Moats", "Capital Allocation"],
      summary: "Welcomes Nebraska Furniture Mart and includes the seminal appendix on 'Economic Goodwill vs. Accounting Goodwill' using See's Candies."
    },
    1982: {
      topics: ["Capital Allocation"],
      summary: "Analyzes why issuing undervalued stock in acquisitions destroys shareholder value and details Berkshire's shareholder-designated charitable program."
    },
    1981: {
      topics: ["Capital Allocation", "Compounding"],
      summary: "Analyzes how inflation acts as a hidden 'tapeworm' consuming capital in asset-heavy businesses while sparing high-ROIC franchises."
    },
    1980: {
      topics: ["Capital Allocation", "Economic Moats"],
      summary: "Introduces the 'Investor's Misery Index' (inflation + taxes) and explains non-controlled minority earnings vs. GAAP reported earnings."
    },
    1979: {
      topics: ["Capital Allocation", "Compounding"],
      summary: "Explains why return on equity (not EPS growth) measures true business performance and why long-term fixed-rate bonds suffer under inflation."
    },
    1978: {
      topics: ["Capital Allocation", "Economic Moats"],
      summary: "Marks Charlie Munger becoming Vice Chairman of Berkshire Hathaway and examines underwriting cycles in property-casualty insurance."
    },
    1977: {
      topics: ["Capital Allocation", "Compounding"],
      summary: "The earliest annual letter archived online by Berkshire Hathaway—establishing Buffett's four core criteria for evaluating businesses and management."
    }
  };

  const coreItems = [
    // =========================================================================
    // 1. VERIFIED OFFICIAL YOUTUBE BROADCASTS — BUFFETT TV (44 VIDEOS)
    // =========================================================================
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
      id: "vid-buffett-partners-2026",
      title: "Warren Buffett's Message to Shareholders & Partners (2026)",
      author: "Warren Buffett",
      type: "video",
      year: 2026,
      topics: ["Life & Ethics", "Capital Allocation"],
      summary: "At the 2026 Omaha gathering, Warren Buffett shares his gratitude to Berkshire's long-term partner-shareholders and operating leaders.",
      sourceName: "CNBC (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=Qtrb-kF4eik",
      youtubeId: "Qtrb-kF4eik",
      tvChannel: "lectures",
      duration: "8:15",
      featured: false
    },
    {
      id: "vid-buffett-greg-abel-2026",
      title: "Warren Buffett: Why I Trust Greg Abel with Berkshire's Capital (2026)",
      author: "Warren Buffett",
      type: "video",
      year: 2026,
      topics: ["Capital Allocation", "Life & Ethics"],
      summary: "Buffett explains why he would rather have Greg Abel manage his money than any other top corporate executive in America.",
      sourceName: "CNBC Television (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=q_I-W_av318",
      youtubeId: "q_I-W_av318",
      tvChannel: "lectures",
      duration: "5:40",
      featured: false
    },
    {
      id: "vid-buffett-fortune-giving-2026",
      title: "Giving Away the Buffett Fortune — CNBC Special Report (2026)",
      author: "Warren Buffett",
      type: "video",
      year: 2026,
      topics: ["Life & Ethics"],
      summary: "Examines Warren Buffett's philanthropic philosophy and his decision to entrust his family's charitable trust to his three children.",
      sourceName: "CNBC (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=JG3uvOlCo50",
      youtubeId: "JG3uvOlCo50",
      tvChannel: "documentaries",
      duration: "11:20",
      featured: false
    },
    {
      id: "vid-brk-agm-2025-critical",
      title: "2025 Berkshire Annual Meeting: Buffett on Critical Thinking & Patience",
      author: "Warren Buffett",
      type: "video",
      year: 2025,
      topics: ["Market Psychology", "Capital Allocation"],
      summary: "From Buffett's historic 60th Berkshire Hathaway Annual Meeting in Omaha—explaining why healthy skepticism and patience protect long-term capital.",
      sourceName: "CNBC Television (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=nK4rGPpxdeI",
      youtubeId: "nK4rGPpxdeI",
      tvChannel: "agm",
      duration: "7:12",
      featured: true
    },
    {
      id: "vid-brk-agm-2025-fiscal",
      title: "2025 Berkshire Annual Meeting: Buffett on U.S. Fiscal Policy & Currencies",
      author: "Warren Buffett",
      type: "video",
      year: 2025,
      topics: ["Capital Allocation", "Market Psychology"],
      summary: "Buffett discusses long-term fiscal discipline, currency stability, and why Berkshire maintains its unrivaled Treasury fortress.",
      sourceName: "CNBC Television (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=w1YaS_lSAmw",
      youtubeId: "w1YaS_lSAmw",
      tvChannel: "agm",
      duration: "5:39",
      featured: false
    },
    {
      id: "vid-brk-agm-2024-full",
      title: "2024 Berkshire Hathaway Annual Shareholder Meeting — Full Session",
      author: "Warren Buffett",
      type: "video",
      year: 2024,
      topics: ["Capital Allocation", "Economic Moats", "Life & Ethics"],
      summary: "Full CNBC broadcast of Warren Buffett, Greg Abel, and Ajit Jain presiding over the 2024 Omaha annual meeting—covering AI, Apple, insurance, and Charlie Munger's legacy.",
      sourceName: "CNBC Television (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=INztpkzUaDw",
      youtubeId: "INztpkzUaDw",
      tvChannel: "agm",
      duration: "4:52:10",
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
      id: "vid-squawk-pod-munger-2024",
      title: "CNBC Squawk Pod: Charlie Munger — A Life of Wit and Wisdom (2024)",
      author: "Charlie Munger",
      type: "video",
      year: 2024,
      topics: ["Life & Ethics", "Psychology of Misjudgment"],
      summary: "CNBC retrospective featuring archival highlights of Charlie Munger's sharpest quips, investment frameworks, and philosophy on luck and rationality.",
      sourceName: "CNBC (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=uObtZaCFFYg",
      youtubeId: "uObtZaCFFYg",
      tvChannel: "charlie",
      duration: "38:15",
      featured: false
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
      id: "vid-munger-acquired-2023",
      title: "Charlie Munger on the Acquired Podcast — First & Only Podcast Interview (2023)",
      author: "Charlie Munger",
      type: "video",
      year: 2023,
      topics: ["Economic Moats", "Capital Allocation", "Life & Ethics"],
      summary: "Recorded at Charlie's Los Angeles home in October 2023—covering Costco, See's Candies, Hermès, Japanese trading houses, venture capital, and cigar butts vs. great brands.",
      sourceName: "Acquired (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=w6qRb171cog",
      youtubeId: "w6qRb171cog",
      tvChannel: "charlie",
      duration: "1:18:40",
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
      title: "Buffett & Munger Share Their 100-Year Vision for Berkshire Hathaway (2023)",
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
      id: "vid-munger-starting-out-2023",
      title: "Charlie Munger: When Warren and I Were Starting Out (CNBC Tribute)",
      author: "Charlie Munger",
      type: "video",
      year: 2023,
      topics: ["Compounding", "Life & Ethics"],
      summary: "Munger recalls the early Omaha and Pasadena years with Buffett, the power of deferred gratification, and finding lifelong partners.",
      sourceName: "CNBC Television (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=VjuQ4kL4mws",
      youtubeId: "VjuQ4kL4mws",
      tvChannel: "charlie",
      duration: "9:30",
      featured: false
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
      id: "vid-brk-agm-2022-pm",
      title: "2022 Berkshire Hathaway Annual Meeting — Afternoon Q&A Session",
      author: "Both",
      type: "video",
      year: 2022,
      topics: ["Capital Allocation", "Market Psychology"],
      summary: "Afternoon shareholder Q&A with Buffett, Munger, Greg Abel, and Ajit Jain covering Occidental Petroleum, inflation protection, and corporate governance.",
      sourceName: "CNBC Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=BqRHZHmq6jk",
      youtubeId: "BqRHZHmq6jk",
      tvChannel: "agm",
      duration: "2:15:30",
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
      id: "vid-brk-agm-2021-pm",
      title: "2021 Berkshire Hathaway Annual Meeting — Afternoon Session (Los Angeles)",
      author: "Both",
      type: "video",
      year: 2021,
      topics: ["Capital Allocation", "Economic Moats"],
      summary: "Buffett, Munger, Abel, and Jain field questions on Berkshire's decentralized culture, Apple, Ted & Todd, and capital allocation during the 2021 boom.",
      sourceName: "Yahoo Finance Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=vyff6h6yC-w",
      youtubeId: "vyff6h6yC-w",
      tvChannel: "agm",
      duration: "1:54:20",
      featured: false
    },
    {
      id: "vid-djco-2021-munger",
      title: "Charlie Munger at the 2021 Daily Journal Annual Meeting (Full Q&A)",
      author: "Charlie Munger",
      type: "video",
      year: 2021,
      topics: ["Psychology of Misjudgment", "Market Psychology"],
      summary: "Munger addresses SPAC euphoria, Robinhood speculation, Wells Fargo, Costco, and how he revised 'The Psychology of Human Misjudgment'.",
      sourceName: "Daily Journal Meeting Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=cMKrFPde_W8",
      youtubeId: "cMKrFPde_W8",
      tvChannel: "charlie",
      duration: "1:57:40",
      featured: false
    },
    {
      id: "vid-hbo-strategy-2021",
      title: "HBO / Kunhardt Foundation: Warren Buffett on Circle of Competence & Envy",
      author: "Warren Buffett",
      type: "video",
      year: 2021,
      topics: ["Circle of Competence", "Psychology of Misjudgment"],
      summary: "From 'Becoming Warren Buffett': Buffett explains why defining your circle of competence—and conquering envy rather than greed—is the secret to surviving market manias.",
      sourceName: "Kunhardt Film Foundation / HBO (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=ieXLNVwshRU",
      youtubeId: "ieXLNVwshRU",
      tvChannel: "documentaries",
      duration: "8:12",
      featured: true
    },
    {
      id: "vid-hbo-rule1-2021",
      title: "HBO / Kunhardt Foundation: Rule #1 — Never Lose Money & The 1969 Exit",
      author: "Warren Buffett",
      type: "video",
      year: 2021,
      topics: ["Market Psychology", "Compounding"],
      summary: "Buffett recounts the 1968 Graham Group meeting and why he closed Buffett Partnership Ltd. rather than play speculative games during the Go-Go years.",
      sourceName: "Kunhardt Film Foundation / HBO (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=cd-w9H0G6nQ",
      youtubeId: "cd-w9H0G6nQ",
      tvChannel: "documentaries",
      duration: "7:45",
      featured: false
    },
    {
      id: "vid-hbo-legacy-2021",
      title: "HBO / Kunhardt Foundation: Luck, Legacy & Tap-Dancing to Work",
      author: "Warren Buffett",
      type: "video",
      year: 2021,
      topics: ["Life & Ethics"],
      summary: "Buffett on finding the job you would take if you didn't need a job, his ambition to be remembered as a teacher, and tap-dancing to work for 60+ years.",
      sourceName: "Kunhardt Film Foundation / HBO (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=eX6_ceAcXuU",
      youtubeId: "eX6_ceAcXuU",
      tvChannel: "documentaries",
      duration: "6:50",
      featured: false
    },
    {
      id: "vid-hbo-partners-2021",
      title: "HBO / Kunhardt Foundation: Treating Shareholders as True Partners",
      author: "Warren Buffett",
      type: "video",
      year: 2021,
      topics: ["Life & Ethics", "Capital Allocation"],
      summary: "How Buffett carried the ethos of managing relatives' savings in Omaha directly into Berkshire Hathaway's annual reports and 40,000-strong annual meetings.",
      sourceName: "Kunhardt Film Foundation / HBO (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=pKWN0YFf_14",
      youtubeId: "pKWN0YFf_14",
      tvChannel: "documentaries",
      duration: "7:18",
      featured: false
    },
    {
      id: "vid-hbo-salomon-2021",
      title: "HBO / Kunhardt Foundation: The Salomon Brothers Crisis & Newspaper Test",
      author: "Warren Buffett",
      type: "video",
      year: 2021,
      topics: ["Life & Ethics"],
      summary: "Archival footage of Buffett's 1991 Congressional testimony and his famous 'front page of your local newspaper' ethical compass.",
      sourceName: "Kunhardt Film Foundation / HBO (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=AO4VoVoEMR0",
      youtubeId: "AO4VoVoEMR0",
      tvChannel: "documentaries",
      duration: "6:40",
      featured: false
    },
    {
      id: "vid-caltech-munger-2020",
      title: "A Conversation with Charlie Munger — Caltech Fireside Chat (2020)",
      author: "Charlie Munger",
      type: "video",
      year: 2020,
      topics: ["Psychology of Misjudgment", "Circle of Competence", "Life & Ethics"],
      summary: "Caltech President Thomas Rosenbaum interviews Charlie Munger on scientific thinking, checklists, economic history, and 'just keep swimming' through headwinds.",
      sourceName: "Caltech (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=WaDU1J91hY8",
      youtubeId: "WaDU1J91hY8",
      tvChannel: "charlie",
      duration: "1:18:20",
      featured: true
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
      id: "vid-brk-agm-2020-full",
      title: "2020 Berkshire Hathaway Annual Meeting — Virtual Pandemic Session",
      author: "Warren Buffett",
      type: "video",
      year: 2020,
      topics: ["Compounding", "Market Psychology"],
      summary: "Warren Buffett and Greg Abel present 'Never Bet Against America' from an empty Omaha arena during the spring 2020 pandemic lockdown.",
      sourceName: "Berkshire AGM Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=hZDYnK3WNYQ",
      youtubeId: "hZDYnK3WNYQ",
      tvChannel: "agm",
      duration: "4:28:10",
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
      id: "vid-brk-agm-2019-pm",
      title: "2019 Berkshire Hathaway Annual Meeting — Afternoon Q&A Session",
      author: "Both",
      type: "video",
      year: 2019,
      topics: ["Capital Allocation", "Economic Moats"],
      summary: "Buffett and Munger answer shareholder questions on renewable energy at BHE, Amazon, share buybacks, and Berkshire's capital deployment runway.",
      sourceName: "Yahoo Finance Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=dfhwcZ7LMzM",
      youtubeId: "dfhwcZ7LMzM",
      tvChannel: "agm",
      duration: "2:06:15",
      featured: false
    },
    {
      id: "vid-djco-2019-munger",
      title: "Charlie Munger Addresses Shareholders at the 2019 Daily Journal Meeting",
      author: "Charlie Munger",
      type: "video",
      year: 2019,
      topics: ["Economic Moats", "Life & Ethics", "Compounding"],
      summary: "Classic two-hour Q&A in Los Angeles covering Costco's scale moat, why envy is a foolish sin, hiring humble thinkers, and keeping investing simple.",
      sourceName: "CNBC Television (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=WO8aB4fEXs8",
      youtubeId: "WO8aB4fEXs8",
      tvChannel: "charlie",
      duration: "2:01:30",
      featured: false
    },
    {
      id: "vid-cnbc-buffett-dimon-2018",
      title: "CNBC Full Interview: Warren Buffett & Jamie Dimon on Short-Termism (2018)",
      author: "Warren Buffett",
      type: "video",
      year: 2018,
      topics: ["Capital Allocation", "Life & Ethics"],
      summary: "Following their joint WSJ op-ed urging companies to abandon quarterly EPS guidance, Buffett and Jamie Dimon discuss long-term corporate stewardship.",
      sourceName: "CNBC Television (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=MLyCdxc-wfA",
      youtubeId: "MLyCdxc-wfA",
      tvChannel: "lectures",
      duration: "42:15",
      featured: true
    },
    {
      id: "vid-brk-agm-2018-full",
      title: "2018 Berkshire Hathaway Annual Shareholder Meeting (Full Version)",
      author: "Both",
      type: "video",
      year: 2018,
      topics: ["Capital Allocation", "Economic Moats"],
      summary: "Full Omaha Q&A covering Apple's consumer ecosystem, U.S.–China trade, Wells Fargo, and the launch of CNBC's Warren Buffett Archive.",
      sourceName: "Berkshire AGM Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=sYiv4AMq9Tk",
      youtubeId: "sYiv4AMq9Tk",
      tvChannel: "agm",
      duration: "5:08:00",
      featured: false
    },
    {
      id: "vid-munger-michigan-ross-2017",
      title: "A Conversation with Charlie Munger at Michigan Ross (2017)",
      author: "Charlie Munger",
      type: "video",
      year: 2017,
      topics: ["Psychology of Misjudgment", "Life & Ethics", "Compounding"],
      summary: "Michigan Ross Dean Scott DeRue interviews Charlie Munger on Adam Smith's blind spot, technological progress, deferred gratification, and enduring institutions.",
      sourceName: "Michigan Ross (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=S9HgIGzOENA",
      youtubeId: "S9HgIGzOENA",
      tvChannel: "charlie",
      duration: "58:42",
      featured: true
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
      id: "vid-hbo-trailer-2017",
      title: "Becoming Warren Buffett — Official HBO Documentary Preview (2017)",
      author: "Warren Buffett",
      type: "video",
      year: 2017,
      topics: ["Life & Ethics"],
      summary: "Official HBO Documentary Films preview tracing Buffett's humble Omaha routines, his marriage to Susie, and his pledge to give away 99% of his wealth.",
      sourceName: "HBO Docs (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=jXg0V2tyhXo",
      youtubeId: "jXg0V2tyhXo",
      tvChannel: "documentaries",
      duration: "2:28",
      featured: false
    },
    {
      id: "vid-cnbc-2008-crisis-2016",
      title: "Warren Buffett Reflects on the 2008 Financial Crisis (CNBC)",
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
      id: "vid-brk-agm-2015-full",
      title: "2015 Berkshire Hathaway 50th Anniversary Annual Meeting (Full Version)",
      author: "Both",
      type: "video",
      year: 2015,
      topics: ["Compounding", "Economic Moats", "Life & Ethics"],
      summary: "Golden Jubilee shareholder meeting in Omaha celebrating 50 years of Warren Buffett and Charlie Munger's partnership.",
      sourceName: "Berkshire AGM Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=zh0L7ObIFHQ",
      youtubeId: "zh0L7ObIFHQ",
      tvChannel: "agm",
      duration: "5:15:20",
      featured: false
    },
    {
      id: "vid-munger-umich-2010",
      title: "A Conversation with Charlie Munger at the University of Michigan (2010)",
      author: "Charlie Munger",
      type: "video",
      year: 2010,
      topics: ["Psychology of Misjudgment", "Capital Allocation", "Life & Ethics"],
      summary: "Charlie Munger joins Becky Quick at his alma mater for an unforgettable Q&A on post-2008 reform, engineering ethics, and rational living.",
      sourceName: "University of Michigan (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=K6RS_PqudxU",
      youtubeId: "K6RS_PqudxU",
      tvChannel: "charlie",
      duration: "1:04:18",
      featured: true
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
    {
      id: "vid-brk-agm-2008-full",
      title: "2008 Berkshire Hathaway Annual Meeting (Full Version — Financial Crisis)",
      author: "Both",
      type: "video",
      year: 2008,
      topics: ["Market Psychology", "Capital Allocation"],
      summary: "Recorded months before Lehman Brothers collapsed—Buffett and Munger warn of credit excesses, housing bubbles, and complex derivatives.",
      sourceName: "Berkshire AGM Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=kb4pRhghvVg",
      youtubeId: "kb4pRhghvVg",
      tvChannel: "agm",
      duration: "4:56:00",
      featured: false
    },
    {
      id: "vid-brk-agm-2000-full",
      title: "2000 Berkshire Hathaway Annual Meeting (Full Version — Dot-Com Peak)",
      author: "Both",
      type: "video",
      year: 2000,
      topics: ["Market Psychology", "Circle of Competence"],
      summary: "Buffett and Munger address dot-com valuations, General Re underwriting lessons, and staying rational during speculative manias.",
      sourceName: "Berkshire AGM Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=Roe4LnEv7Gg",
      youtubeId: "Roe4LnEv7Gg",
      tvChannel: "agm",
      duration: "4:40:12",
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
      id: "vid-nebraska-forum-1999",
      title: "Warren Buffett Lecture — Nebraska Educational Forum (1999)",
      author: "Warren Buffett",
      type: "video",
      year: 1999,
      topics: ["Economic Moats", "Circle of Competence"],
      summary: "Buffett uses Snickers bars and Wrigley's gum to illustrate enduring predictability vs. rapidly changing industries where 10-year competitive moats are hard to see.",
      sourceName: "Archival Lecture (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=HM9h9t1vpIE",
      youtubeId: "HM9h9t1vpIE",
      tvChannel: "lectures",
      duration: "52:10",
      featured: false
    },
    {
      id: "vid-uf-1998-lecture",
      title: "Warren Buffett MBA Lecture & Q&A — University of Florida (1998)",
      author: "Warren Buffett",
      type: "video",
      year: 1998,
      topics: ["Economic Moats", "Life & Ethics", "Circle of Competence"],
      summary: "Widely considered Buffett's greatest classroom session—covering Coca-Cola vs. RC Cola, See's Candies, the 20-slot punch card, LTCM, and choosing heroes.",
      sourceName: "University of Florida Lecture (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=7Z6x-Ov1smU",
      youtubeId: "7Z6x-Ov1smU",
      tvChannel: "lectures",
      duration: "1:18:50",
      featured: true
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

    // =========================================================================
    // 2. SPECIAL LETTERS, CHARTERS, TESTIMONIES, ARTICLES & ALL 11 MUNGER TALKS
    // =========================================================================
    {
      id: "letter-thanksgiving-2026",
      title: "Warren Buffett's Final Thanksgiving Message to Shareholders",
      author: "Warren Buffett",
      type: "letter",
      year: 2026,
      topics: ["Life & Ethics", "Compounding"],
      summary: "Released days before his passing at 96, Buffett reflects on kindness: 'Kindness is costless but also priceless... it compounds, and at a better rate than anything Charlie and I ever bought.'",
      sourceName: "berkshirehathaway.com",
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
      sourceName: "berkshirehathaway.com",
      sourceUrl: "https://www.berkshirehathaway.com/news/news.html",
      featured: true
    },
    {
      id: "portal-berkshire-reports",
      title: "Berkshire Hathaway Official Annual & Interim Reports Vault (1995–2025)",
      author: "Both",
      type: "letter",
      year: 2025,
      topics: ["Capital Allocation", "Compounding"],
      summary: "Complete official repository of Berkshire Hathaway Form 10-K Annual Reports and quarterly 10-Q filings hosted directly by Berkshire Hathaway.",
      sourceName: "berkshirehathaway.com",
      sourceUrl: "https://www.berkshirehathaway.com/reports.html",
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
      id: "transcript-acquired-munger-2023",
      title: "Charlie Munger Acquired Podcast — Complete Official Transcript (2023)",
      author: "Charlie Munger",
      type: "transcript",
      year: 2023,
      topics: ["Economic Moats", "Capital Allocation", "Life & Ethics"],
      summary: "Full verbatim transcript of Ben Gilbert and David Rosenthal's October 2023 dinner-table interview with Charlie Munger at his Los Angeles home.",
      sourceName: "acquired.fm (Official Transcript)",
      sourceUrl: "https://www.acquired.fm/episodes/charlie-munger#transcript",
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
      id: "letter-50th-special-both-2015",
      title: "Berkshire — Past, Present and Future: 50th Anniversary Special Letters (Warren & Charlie)",
      author: "Both",
      type: "letter",
      year: 2015,
      topics: ["Capital Allocation", "Economic Moats", "Life & Ethics"],
      summary: "Written independently without reading each other's drafts, Warren Buffett and Charlie Munger reflect on the first 50 years of Berkshire Hathaway and design principles for the next 50.",
      sourceName: "berkshirehathaway.com (Official)",
      sourceUrl: "https://www.berkshirehathaway.com/SpecialLetters/WEBCTMLtr.html",
      featured: true
    },
    {
      id: "letter-50th-web-pdf-2014",
      title: "Warren Buffett's 50th Anniversary Essay: Berkshire — Past, Present and Future (PDF)",
      author: "Warren Buffett",
      type: "letter",
      year: 2014,
      topics: ["Capital Allocation", "Compounding"],
      summary: "Buffett's standalone 50th anniversary monograph tracing Berkshire from a struggling textile mill in 1965 to one of America's largest business fortresses.",
      sourceName: "berkshirehathaway.com (Official PDF)",
      sourceUrl: "https://www.berkshirehathaway.com/SpecialLetters/WEB%20past%20present%20future%202014.pdf",
      featured: true
    },
    {
      id: "art-fortune-women-2013",
      title: "Warren Buffett Is Bullish... on Women (Fortune, May 2013)",
      author: "Warren Buffett",
      type: "article",
      year: 2013,
      topics: ["Life & Ethics", "Compounding"],
      summary: "Buffett argues that unleashing the full talent of women—who represent half of America's human potential—is one of the greatest engines of future prosperity.",
      sourceName: "Fortune Archive",
      sourceUrl: "https://fortune.com/2013/05/02/warren-buffett-is-bullish-on-women/",
      featured: false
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
      id: "letter-giving-pledge-2010",
      title: "My Philanthropic Pledge — The Giving Pledge Letter (2010)",
      author: "Warren Buffett",
      type: "letter",
      year: 2010,
      topics: ["Life & Ethics"],
      summary: "Buffett's iconic 'Ovarian Lottery' letter pledging 99% of his wealth to philanthropy: 'Were we to use more than 1% of my claim checks on ourselves, neither our happiness nor our well-being would be enhanced.'",
      sourceName: "givingpledge.org (Official)",
      sourceUrl: "https://www.givingpledge.org/pledger/warren-buffett/",
      featured: true
    },
    {
      id: "art-nyt-uncle-sam-2010",
      title: "Pretty Good for Government Work — 'Dear Uncle Sam' (The New York Times, 2010)",
      author: "Warren Buffett",
      type: "article",
      year: 2010,
      topics: ["Market Psychology", "Life & Ethics"],
      summary: "Buffett's open thank-you note to Uncle Sam two years after the 2008 financial panic, crediting decisive crisis intervention for averting systemic depression.",
      sourceName: "The New York Times",
      sourceUrl: "https://www.nytimes.com/2010/11/17/opinion/17buffett.html",
      featured: false
    },
    {
      id: "art-nyt-greenback-2009",
      title: "The Greenback Effect (The New York Times, August 2009)",
      author: "Warren Buffett",
      type: "article",
      year: 2009,
      topics: ["Capital Allocation", "Market Psychology"],
      summary: "Buffett warns that while emergency fiscal stimulus saved the financial system in 2008, unchecked long-term deficits threaten purchasing power and dollar stability.",
      sourceName: "The New York Times",
      sourceUrl: "https://www.nytimes.com/2009/08/19/opinion/19buffett.html",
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
      id: "letter-philanthropy-2006",
      title: "Letters Regarding Pledges to Make Gifts of Berkshire Stock (2006 & 2012)",
      author: "Warren Buffett",
      type: "letter",
      year: 2006,
      topics: ["Life & Ethics"],
      summary: "Buffett's original June 26, 2006 letters committing his Berkshire Hathaway fortune to five philanthropic foundations, hosted officially on berkshirehathaway.com.",
      sourceName: "berkshirehathaway.com (Official)",
      sourceUrl: "https://www.berkshirehathaway.com/donate/webdonat.html",
      featured: true
    },
    {
      id: "art-wapo-dividend-2003",
      title: "Dividend Voodoo (The Washington Post Op-Ed, May 2003)",
      author: "Warren Buffett",
      type: "article",
      year: 2003,
      topics: ["Capital Allocation", "Life & Ethics"],
      summary: "Buffett critiques regressive dividend tax proposals and explains how corporate capital allocation works in practice.",
      sourceName: "The Washington Post",
      sourceUrl: "https://www.washingtonpost.com/archive/opinions/2003/05/20/dividend-voodoo/bfac73b3-7f5c-428c-8f1b-6468b686e4ae/",
      featured: false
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
      id: "art-nyt-books-2002",
      title: "Who Really Cooks the Books? (The New York Times, July 2002)",
      author: "Warren Buffett",
      type: "article",
      year: 2002,
      topics: ["Life & Ethics", "Capital Allocation"],
      summary: "Written amid the Enron/WorldCom crisis—urging CEOs to immediately expense stock options and stop recording illusory pension-fund income.",
      sourceName: "The New York Times",
      sourceUrl: "https://www.nytimes.com/2002/07/24/opinion/who-really-cooks-the-books.html",
      featured: false
    },
    {
      id: "art-fortune-indicator-2001",
      title: "Warren Buffett on the Stock Market — 'The Buffett Indicator' (Fortune, Dec. 2001)",
      author: "Warren Buffett",
      type: "article",
      year: 2001,
      topics: ["Market Psychology", "Compounding"],
      summary: "Follow-up to his 1999 Sun Valley warning—introducing Total Market Cap to GNP as 'probably the best single measure of where valuations stand at any given moment.'",
      sourceName: "Fortune Archive",
      sourceUrl: "https://archive.fortune.com/magazines/fortune/fortune_archive/2001/12/10/314691/index.htm",
      featured: true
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
      sourceName: "berkshirehathaway.com (Official PDF)",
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
      sourceName: "C-SPAN / Congressional Record",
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
      title: "Daily Journal Corporation — SEC Filings & Annual Reports (Munger Chairmanship)",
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
      id: "art-forbes-cheery-1979",
      title: "You Pay a Very High Price in the Stock Market for a Cheery Consensus (Forbes, 1979)",
      author: "Warren Buffett",
      type: "article",
      year: 1979,
      topics: ["Market Psychology", "Compounding"],
      summary: "Written at the bottom of the 1970s stagflation gloom, Buffett argues pension funds were fleeing equities at the exact moment stocks offered extraordinary future returns.",
      sourceName: "Open Library / Tap Dancing to Work",
      sourceUrl: "https://openlibrary.org/search?q=Tap+Dancing+to+Work+Carol+Loomis",
      featured: true
    },
    {
      id: "letter-blue-chip-stamps-1978",
      title: "Blue Chip Stamps Shareholder Letters Era (1978–1982)",
      author: "Both",
      type: "letter",
      year: 1978,
      topics: ["Economic Moats", "Capital Allocation"],
      summary: "Charlie Munger's chairman letters at Blue Chip Stamps detailing See's Candies, Buffalo Evening News, and Wesco Financial prior to merging into Berkshire Hathaway.",
      sourceName: "Open Library / Published Anthologies",
      sourceUrl: "https://openlibrary.org/search?q=Complete+Financial+History+of+Berkshire+Hathaway+Adam+Mead",
      featured: false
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
      id: "art-forbes-harem-1974",
      title: "Look at All Those Bargains! — Buffett Calls the 1974 Market Bottom (Forbes)",
      author: "Warren Buffett",
      type: "article",
      year: 1974,
      topics: ["Market Psychology", "Compounding"],
      summary: "During the devastating 1973–74 bear market, Buffett famously declared it was time to invest, feeling 'like an oversexed guy in a harem' amid historic equity discounts.",
      sourceName: "Forbes / Buffett Anthologies",
      sourceUrl: "https://openlibrary.org/search?q=The+Snowball+Alice+Schroeder",
      featured: false
    },
    {
      id: "letter-early-berkshire-1965",
      title: "Early Berkshire Hathaway Shareholder Letters Era (1965–1976)",
      author: "Warren Buffett",
      type: "letter",
      year: 1965,
      topics: ["Capital Allocation", "Compounding"],
      summary: "The first twelve years of Berkshire Hathaway letters—chronicling the pivot from textiles into National Indemnity (1967), Illinois National Bank (1969), and See's Candies (1972).",
      sourceName: "Open Library / Berkshire Anthology",
      sourceUrl: "https://openlibrary.org/search?q=Berkshire+Hathaway+Letters+to+Shareholders+Max+Olson",
      featured: true
    },
    {
      id: "letter-wheeler-munger-1962",
      title: "Wheeler, Munger & Co. Partnership Era (1962–1975)",
      author: "Charlie Munger",
      type: "letter",
      year: 1962,
      topics: ["Compounding", "Market Psychology"],
      summary: "Charlie Munger's concentrated investment partnership compounded at 19.8% annually vs. 5.0% for the Dow over 14 years—featured by Buffett in 'Superinvestors of Graham-and-Doddsville'.",
      sourceName: "Columbia Business School (Superinvestors)",
      sourceUrl: "https://www8.gsb.columbia.edu/articles/columbia-business/superinvestors",
      featured: false
    },
    {
      id: "letter-partnership-amex-1963",
      title: "Buffett Partnership Letters: The American Express Salad Oil Bet (1963–1964)",
      author: "Warren Buffett",
      type: "letter",
      year: 1963,
      topics: ["Economic Moats", "Market Psychology"],
      summary: "Buffett conducts 'scuttlebutt' checks at Omaha restaurants to verify consumers still trust American Express cards and travelers checks, deploying 40% of partnership capital.",
      sourceName: "Open Library / Ground Rules",
      sourceUrl: "https://openlibrary.org/search?q=Warren+Buffett%27s+Ground+Rules+Jeremy+Miller",
      featured: false
    },
    {
      id: "letter-partnership-ground-rules-1962",
      title: "Buffett Partnership Letters: The Ground Rules (1962)",
      author: "Warren Buffett",
      type: "letter",
      year: 1962,
      topics: ["Compounding", "Life & Ethics"],
      summary: "Buffett formalizes his famous 7 Ground Rules for partners—defining relative 3–5 year yardsticks, refusing to predict market direction, and committing his family's entire net worth alongside partners.",
      sourceName: "Open Library / Ground Rules",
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
      id: "art-geico-1951",
      title: "The Security I Like Best: GEICO (Commercial and Financial Chronicle, Dec. 1951)",
      author: "Warren Buffett",
      type: "article",
      year: 1951,
      topics: ["Economic Moats", "Compounding"],
      summary: "Written at age 20 after an impromptu Saturday train trip to Washington, D.C. to interview Lorimer Davidson—Buffett's earliest published investment thesis.",
      sourceName: "Open Library / Tap Dancing to Work",
      sourceUrl: "https://openlibrary.org/search?q=Tap+Dancing+to+Work+Carol+Loomis",
      featured: true
    },

    // =========================================================================
    // 3. ESSENTIAL BOOKS & BUFFETT/MUNGER RECOMMENDED READING (24 VOLUMES)
    // =========================================================================
    {
      id: "book-poor-charlies-almanack",
      title: "Poor Charlie's Almanack: The Essential Wit and Wisdom of Charles T. Munger",
      author: "Charlie Munger",
      type: "book",
      bookShelf: "primary",
      year: 2005,
      publisher: "Stripe Press (2023 Definitive Edition) / Peter Kaufman",
      topics: ["Psychology of Misjudgment", "Life & Ethics", "Compounding"],
      summary: "The definitive collection of Charlie Munger's 11 landmark speeches—including 'Elementary Worldly Wisdom' and 'The Psychology of Human Misjudgment'. Free online via Stripe Press.",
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
      bookShelf: "primary",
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
      id: "book-berkshire-letters-complete",
      title: "Berkshire Hathaway Letters to Shareholders (1965–2014)",
      author: "Warren Buffett",
      type: "book",
      bookShelf: "primary",
      year: 2015,
      publisher: "Edited by Max Olson · Explorist Productions",
      topics: ["Capital Allocation", "Compounding"],
      summary: "Authorized 50th-anniversary hardcover compilation collecting every Berkshire letter from 1965 through 2014, including the rare 1965–1976 early decade.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=Berkshire+Hathaway+Letters+to+Shareholders+Max+Olson",
      coverTheme: "forest",
      featured: true
    },
    {
      id: "book-complete-financial-history",
      title: "The Complete Financial History of Berkshire Hathaway",
      author: "Both",
      type: "book",
      bookShelf: "primary",
      year: 2021,
      publisher: "Adam J. Mead · Harriman House",
      topics: ["Capital Allocation", "Compounding"],
      summary: "A chronological financial chronicle of every acquisition, balance sheet, Blue Chip Stamps, Wesco, and capital allocation decision from 1955 to the modern era.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=Complete+Financial+History+of+Berkshire+Hathaway+Adam+Mead",
      coverTheme: "navy",
      featured: true
    },
    {
      id: "book-university-of-berkshire",
      title: "University of Berkshire Hathaway: 30 Years of Lessons from Omaha",
      author: "Both",
      type: "book",
      bookShelf: "primary",
      year: 2017,
      publisher: "Daniel Pecaut & Corey Wrenn",
      topics: ["Economic Moats", "Life & Ethics"],
      summary: "Synthesizes thirty consecutive years of Omaha annual shareholder meeting notes into concise, chronological investing and life lessons.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=University+of+Berkshire+Hathaway+Daniel+Pecaut",
      coverTheme: "brass",
      featured: false
    },
    {
      id: "book-tap-dancing",
      title: "Tap Dancing to Work: Warren Buffett on Practically Everything (1966–2013)",
      author: "Warren Buffett",
      type: "book",
      bookShelf: "primary",
      year: 2012,
      publisher: "Carol J. Loomis · Portfolio / Penguin",
      topics: ["Capital Allocation", "Market Psychology"],
      summary: "Curated by Buffett's longtime Fortune editor and friend Carol Loomis—collecting every Fortune article written by or about Buffett across nearly five decades.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=Tap+Dancing+to+Work+Carol+Loomis",
      coverTheme: "espresso",
      featured: true
    },
    {
      id: "book-snowball",
      title: "The Snowball: Warren Buffett and the Business of Life",
      author: "Warren Buffett",
      type: "book",
      bookShelf: "primary",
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
      id: "book-lowenstein-buffett",
      title: "Buffett: The Making of an American Capitalist",
      author: "Warren Buffett",
      type: "book",
      bookShelf: "primary",
      year: 1995,
      publisher: "Roger Lowenstein · Random House",
      topics: ["Compounding", "Capital Allocation"],
      summary: "Acclaimed financial biography focusing sharply on Buffett's early partnership years, See's Candies, Washington Post, GEICO, and Coca-Cola.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=Buffett+The+Making+of+an+American+Capitalist+Lowenstein",
      coverTheme: "burgundy",
      featured: false
    },
    {
      id: "book-damn-right",
      title: "Damn Right!: Behind the Scenes with Berkshire Hathaway Billionaire Charlie Munger",
      author: "Charlie Munger",
      type: "book",
      bookShelf: "primary",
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
      bookShelf: "primary",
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
      id: "book-all-i-want-to-know",
      title: "All I Want to Know Is Where I'm Going to Die So I'll Never Go There",
      author: "Both",
      type: "book",
      bookShelf: "primary",
      year: 2016,
      publisher: "Peter Bevelin · PCA Publications",
      topics: ["Psychology of Misjudgment", "Life & Ethics"],
      summary: "Uses Socratic dialogue between a Seeker and a Librarian to distill Buffett and Munger's lessons on inversion and avoiding irreversible mistakes.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=All+I+Want+to+Know+Is+Where+I+am+Going+to+Die+Peter+Bevelin",
      coverTheme: "slate",
      featured: false
    },
    {
      id: "book-few-lessons",
      title: "A Few Lessons for Investors and Managers (Recommended in 2011 Letter)",
      author: "Both",
      type: "book",
      bookShelf: "primary",
      year: 2012,
      publisher: "Peter Bevelin · PCA Publications",
      topics: ["Capital Allocation", "Economic Moats"],
      summary: "Recommended by Buffett in his 2011 letter as a concise 81-page distillation of Berkshire Hathaway's investing and operating principles.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=A+Few+Lessons+for+Investors+and+Managers+Peter+Bevelin",
      coverTheme: "forest",
      featured: false
    },
    {
      id: "book-ground-rules",
      title: "Warren Buffett's Ground Rules: Words of Wisdom from the Partnership Letters",
      author: "Warren Buffett",
      type: "book",
      bookShelf: "primary",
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
      id: "book-munger-complete-investor",
      title: "Charlie Munger: The Complete Investor",
      author: "Charlie Munger",
      type: "book",
      bookShelf: "primary",
      year: 2015,
      publisher: "Tren Griffin · Columbia Business School Publishing",
      topics: ["Psychology of Misjudgment", "Economic Moats"],
      summary: "Structured guide to the four pillars of Munger's 'Graham Value Investing' approach: temperament, mental models, business quality, and patience.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=Charlie+Munger+The+Complete+Investor+Tren+Griffin",
      coverTheme: "navy",
      featured: false
    },
    {
      id: "book-berkshire-beyond-buffett",
      title: "Berkshire Beyond Buffett: The Enduring Value of Values",
      author: "Both",
      type: "book",
      bookShelf: "primary",
      year: 2014,
      publisher: "Lawrence A. Cunningham · Columbia University Press",
      topics: ["Life & Ethics", "Economic Moats"],
      summary: "Analyzes the decentralized corporate culture and permanent operating subsidiaries designed to make Berkshire Hathaway endure long after its founders.",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=Berkshire+Beyond+Buffett+Cunningham",
      coverTheme: "burgundy",
      featured: false
    },
    // --- Buffett & Munger's All-Time Recommended Classics ---
    {
      id: "book-intelligent-investor",
      title: "The Intelligent Investor (Preface & Appendix by Warren Buffett)",
      author: "Warren Buffett",
      type: "book",
      bookShelf: "recommended",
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
      bookShelf: "recommended",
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
      id: "book-common-stocks",
      title: "Common Stocks and Uncommon Profits (Endorsed Classic)",
      author: "Both",
      type: "book",
      bookShelf: "recommended",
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
      bookShelf: "recommended",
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
      bookShelf: "recommended",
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
      bookShelf: "recommended",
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
      bookShelf: "recommended",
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
      id: "book-little-book-bogle",
      title: "The Little Book of Common Sense Investing (Praised in 2016 Letter)",
      author: "Warren Buffett",
      type: "book",
      bookShelf: "recommended",
      year: 2007,
      publisher: "John C. Bogle · Wiley",
      topics: ["Compounding", "Market Psychology"],
      summary: "Buffett declared in 2016 that if a statue is ever erected to honor the person who did the most for American investors, 'the hands-down choice should be Jack Bogle.'",
      sourceName: "Open Library",
      sourceUrl: "https://openlibrary.org/search?q=The+Little+Book+of+Common+Sense+Investing+Bogle",
      coverTheme: "forest",
      featured: false
    },
    {
      id: "book-ben-franklin",
      title: "The Autobiography of Benjamin Franklin (Munger's Lifelong Hero)",
      author: "Charlie Munger",
      type: "book",
      bookShelf: "recommended",
      year: 1791,
      publisher: "Benjamin Franklin · Public Domain Classic",
      topics: ["Life & Ethics", "Psychology of Misjudgment"],
      summary: "Charlie Munger modeled 'Poor Charlie's Almanack' directly after Franklin's 'Poor Richard's Almanack', admiring Franklin's multidisciplinary curiosity and civic virtue.",
      sourceName: "Project Gutenberg (Free Public Domain)",
      sourceUrl: "https://www.gutenberg.org/ebooks/20203",
      coverTheme: "brass",
      featured: false
    }
  ];

  // Generate individual Berkshire Hathaway Annual Shareholder Letters (1977–2025)
  // 100% verified direct deep links on berkshirehathaway.com!
  const berkshireLetters = [];
  for (let year = 2025; year >= 1977; year--) {
    let url;
    if (year <= 1997) {
      url = `https://www.berkshirehathaway.com/letters/${year}.html`;
    } else if (year === 1998 || year === 1999) {
      url = `https://www.berkshirehathaway.com/letters/${year}htm.html`;
    } else if (year >= 2000 && year <= 2002) {
      url = `https://www.berkshirehathaway.com/letters/${year}pdf.pdf`;
    } else {
      url = `https://www.berkshirehathaway.com/letters/${year}ltr.pdf`;
    }

    const custom = landmarkLetters[year];
    berkshireLetters.push({
      id: `brk-letter-${year}`,
      title:
        year === 2025
          ? "2025 Berkshire Hathaway Shareholder Letter (Greg Abel — Carrying Forward Buffett & Munger)"
          : `${year} Berkshire Hathaway Shareholder Letter`,
      author: year === 2015 ? "Both" : "Warren Buffett",
      type: "letter",
      year,
      topics: custom ? custom.topics : ["Capital Allocation", "Compounding"],
      summary: custom
        ? custom.summary
        : `Warren Buffett's ${year} annual letter to Berkshire Hathaway shareholders covering operating results, insurance float, intrinsic value, and long-term capital allocation.`,
      sourceName: "berkshirehathaway.com",
      sourceUrl: url,
      featured: Boolean(custom)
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

  const typeWeight = { video: 1, letter: 2, speech: 3, article: 4, transcript: 5, book: 6 };
  window.ARCHIVE_CATALOG = [...coreItems, ...berkshireLetters, ...cnbcTranscripts].sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    return (typeWeight[a.type] || 9) - (typeWeight[b.type] || 9);
  });
})();
