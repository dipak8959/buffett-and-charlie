/**
 * The Buffett & Munger Archive — Macro Regimes & AGM Era Explorer (1965–2026)
 * 7 Defining Market & Economic Regimes across six decades of Berkshire Hathaway stewardship.
 * Financial returns are dynamically computed from official audited data/performance.js (1965–2025),
 * while official AGM broadcasts & CNBC transcripts are auto-indexed from data/catalog.js.
 * Every keyReadingId references a verified entry in data/catalog.js.
 */

window.ARCHIVE_REGIMES = [
  {
    id: "regime-stagflation",
    code: "REGIME 01",
    label: "1965–1979",
    title: "Stagflation, Nifty Fifty & The Birth of Float",
    startYear: 1965,
    endYear: 1979,
    macroBackdrop:
      "Speculative 'Nifty Fifty' valuations collapsed into the brutal 1973–74 bear market (-48% S&P peak-to-trough), followed by oil embargoes, double-digit inflation, and widespread disillusionment with equities.",
    omahaPlaybook:
      "Closed the Buffett Partnership at the 1969 peak, bought National Indemnity (1967) to launch insurance float, pivoted from 'cigar butts' to wonderful franchises via See's Candies (1972), and bought Washington Post (1973) & GEICO (1976) during peak pessimism.",
    signatureLesson:
      "High inflation acts as a harsh tax on capital-intensive businesses—own asset-light franchises with pricing power and accumulate aggressively when Wall Street declares equities dead.",
    keyReadingIds: [
      "letter-early-berkshire-1965",
      "letter-national-indemnity-1967",
      "letter-sees-candies-1972",
      "art-forbes-harem-1974",
      "art-inflation-swindles-1977"
    ]
  },
  {
    id: "regime-disinflation",
    code: "REGIME 02",
    label: "1980–1993",
    title: "Volcker Disinflation, Moats & The Coca-Cola Era",
    startYear: 1980,
    endYear: 1993,
    macroBackdrop:
      "Paul Volcker broke inflation with 20% interest rates, sparking a multi-decade bond rally punctuated by the 1987 Black Monday crash (-22.6% in one day), LBO excess, and the 1990–91 banking & Salomon Brothers crises.",
    omahaPlaybook:
      "Acquired Nebraska Furniture Mart (1983), Scott Fetzer (1985), Capital Cities/ABC (1985), $1.02B of Coca-Cola (1988), and Wells Fargo (1990); stepped in as interim Chairman to save Salomon Brothers (1991) under the 'Newspaper Test.'",
    signatureLesson:
      "It is far better to buy a wonderful business at a fair price than a fair business at a wonderful price—and during sudden crashes like 1987, Mr. Market serves you rather than instructs you.",
    keyReadingIds: [
      "brk-letter-1983",
      "art-superinvestors-1984",
      "brk-letter-1987",
      "brk-letter-1988",
      "speech-salomon-testimony-1991"
    ]
  },
  {
    id: "regime-dotcom",
    code: "REGIME 03",
    label: "1994–2002",
    title: "Dot-Com Euphoria, Enron & Holding the Line",
    startYear: 1994,
    endYear: 2002,
    macroBackdrop:
      "Unprecedented technology & telecom bubble mania pushed valuations to historic extremes in 1999–2000 before the Nasdaq plunged 78%, exposing rampant accounting fraud at Enron and WorldCom.",
    omahaPlaybook:
      "Absorbed public ridicule in 1999 (BRK -19.9% vs. S&P +21.0%) by refusing to step outside his circle of competence; acquired 100% of GEICO (1995), General Re (1998), and MidAmerican Energy (2000), then surged ahead while the S&P dropped three straight years (2000–2002).",
    signatureLesson:
      "Staying strictly inside your circle of competence looks foolish at bubble peaks and looks like genius when the tide goes out and accounting gimmicks unravel.",
    keyReadingIds: [
      "brk-letter-1995",
      "art-fortune-stocks-1999",
      "vid-brk-agm-2000-full",
      "art-nyt-books-2002",
      "brk-letter-2002"
    ]
  },
  {
    id: "regime-gfc",
    code: "REGIME 04",
    label: "2003–2009",
    title: "Housing Bubble, 2008 GFC & Buyer of Last Resort",
    startYear: 2003,
    endYear: 2009,
    macroBackdrop:
      "Subprime credit leverage and opaque derivatives triggered the worst global financial crisis since the Great Depression: Lehman Brothers failed, credit markets froze, and the S&P 500 tumbled 37% in 2008.",
    omahaPlaybook:
      "Maintained fortress Treasury liquidity heading into the storm; published 'Buy American. I Am.' (Oct. 2008); provided emergency capital on favorable preferred terms to Goldman Sachs, GE, and Mars/Wrigley; and agreed to acquire BNSF Railway (Nov. 2009).",
    signatureLesson:
      "Cash combined with courage in a systemic panic is priceless—only a fortress balance sheet lets you play offense when Wall Street begs for liquidity.",
    keyReadingIds: [
      "brk-letter-2007",
      "art-buy-american-2008",
      "vid-buffett-charlie-rose-2008",
      "brk-letter-2008",
      "brk-letter-2009"
    ]
  },
  {
    id: "regime-qe-apple",
    code: "REGIME 05",
    label: "2010–2019",
    title: "Zero-Rate QE, Industrial Scale & The Apple Pivot",
    startYear: 2010,
    endYear: 2019,
    macroBackdrop:
      "A decade of near-zero interest rates, quantitative easing, passive index growth, and big-tech dominance challenged traditional deep-value screeners while lifting equity multiples.",
    omahaPlaybook:
      "Integrated BNSF (2010), Lubrizol (2011), and Precision Castparts (2016); decisively won the 10-year S&P 500 vs. hedge funds wager (2017); and built a $35B+ stake in Apple (2016–2018), recognizing an unmatched consumer ecosystem moat.",
    signatureLesson:
      "Continuous learning matters even in your eighties: value investing isn't low-P/E dogma—it's paying less than conservative intrinsic value for an indispensable consumer franchise.",
    keyReadingIds: [
      "brk-letter-2010",
      "brk-letter-2015",
      "brk-letter-2016",
      "brk-letter-2017",
      "brk-letter-2018"
    ]
  },
  {
    id: "regime-pandemic-inflation",
    code: "REGIME 06",
    label: "2020–2023",
    title: "Pandemic Shock, Inflation Surge & Japanese Trading Houses",
    startYear: 2020,
    endYear: 2023,
    macroBackdrop:
      "COVID-19 halted global travel in March 2020, followed by massive stimulus, 9% U.S. inflation in 2022, and the fastest Federal Reserve rate-hiking cycle in four decades (0% → 5.25%).",
    omahaPlaybook:
      "Exited airlines cleanly when structural risk changed (2020), repurchased tens of billions of undervalued Berkshire shares, acquired Alleghany ($11.6B, 2022), and invested in Japan's 5 major trading houses funded with ultra-low-rate yen debt—before honoring Charlie Munger's final masterclasses (2023).",
    signatureLesson:
      "When facts change decisively, act without sunk-cost ego—and keep looking globally for asymmetric, self-funding bargains with trusted long-term partners.",
    keyReadingIds: [
      "vid-brk-agm-2020-full",
      "brk-letter-2020",
      "brk-letter-2022",
      "vid-munger-acquired-2023",
      "brk-letter-2023"
    ]
  },
  {
    id: "regime-next-century",
    code: "REGIME 07",
    label: "2024–2026",
    title: "Fortress Cash, Greg Abel CEO & Berkshire's Next Century",
    startYear: 2024,
    endYear: 2026,
    macroBackdrop:
      "Elevated Treasury yields, concentrated AI equity valuations, and the historic generational leadership transition in Omaha as Berkshire prepares for its second century.",
    omahaPlaybook:
      "Trimmed overheated exposures to assemble >$370B in cash & U.S. Treasuries (2025), compounded insurance float to $176B at an 87.1% combined ratio, closed OxyChem & $8.5B Taylor Morrison acquisitions (2026), and transitioned executive stewardship cleanly to CEO Greg Abel with Warren Buffett named Chairman Emeritus.",
    signatureLesson:
      "Patience is an active position: holding massive dry powder in high-yielding Treasuries while preserving decentralized culture ensures Berkshire stays unbreakable across generations.",
    keyReadingIds: [
      "brk-letter-2024",
      "brk-letter-2025",
      "letter-chairman-emeritus-2026",
      "vid-buffett-greg-abel-2026",
      "letter-buffett-tribute-2026"
    ]
  }
];
