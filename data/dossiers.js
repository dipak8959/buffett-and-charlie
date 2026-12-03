/**
 * The Buffett & Munger Archive — Cross-Archive Thematic Research Dossiers
 * 12 Enduring Omaha Themes synthesizing 60 verified primary letters, essays, speeches,
 * transcripts, and official YouTube broadcasts across 1951–2026.
 * Every itemId references an exact verified entry in data/catalog.js.
 * Strictly non-commercial educational index.
 */

window.ARCHIVE_DOSSIERS = [
  {
    id: "dossier-inflation",
    code: "DOSSIER 01",
    category: "Macro & Pricing",
    title: "Inflation, Purchasing Power & Pricing Power",
    span: "1977–2025",
    landmarkYears: [1977, 1981, 1983, 2011, 2012],
    corePrinciple:
      "Inflation acts as an equity tapeworm that taxes nominal gains on capital-intensive firms; the two best hedges are your own earning power and businesses with unleveraged pricing power and minimal tangible asset requirements.",
    keyRule: "Favor high-ROIC, asset-light franchises (See's Candies, Coca-Cola) over gold or heavy-CapEx utilities when money loses purchasing power.",
    readings: [
      {
        itemId: "art-inflation-swindles-1977",
        angle: "Buffett's landmark 1977 Fortune treatise treating stocks as an 'equity bond' trapped at ~12% ROE."
      },
      {
        itemId: "brk-letter-1981",
        angle: "Defines the two traits a business needs to survive inflation: pricing flexibility and low capital needs."
      },
      {
        itemId: "brk-letter-1983",
        angle: "Economic Goodwill vs. Accounting Goodwill — why See's Candies thrives in inflation while factories starve."
      },
      {
        itemId: "art-fortune-gold-2012",
        angle: "Currency-based assets vs. non-productive gold vs. productive farms, factories, and compounding businesses."
      },
      {
        itemId: "vid-brk-agm-2025-fiscal",
        angle: "Buffett's late-career warning on U.S. fiscal deficits, monetary debasement, and durable real assets."
      }
    ]
  },
  {
    id: "dossier-buybacks",
    code: "DOSSIER 02",
    category: "Capital Allocation",
    title: "Share Repurchases, Dividends & Capital Allocation",
    span: "1984–2023",
    landmarkYears: [1984, 1999, 2011, 2018, 2022],
    corePrinciple:
      "Capital allocation is a CEO's single most consequential long-term duty. Buybacks create enormous value when executed strictly below conservative intrinsic value—and destroy value when done for optics at inflated prices.",
    keyRule: "Apply the $1 Retained Earnings Test: retain $1 only when it creates more than $1 of long-term market value; otherwise repurchase cheap shares or pay dividends.",
    readings: [
      {
        itemId: "brk-letter-1984",
        angle: "Buffett's classic primer on intelligent share repurchases and the $1 retained earnings test."
      },
      {
        itemId: "brk-letter-1999",
        angle: "When Berkshire shares trade below intrinsic value, disciplined buybacks widen per-share value for continuing owners."
      },
      {
        itemId: "brk-letter-2011",
        angle: "Introduces Berkshire's formal repurchase threshold and contrasts productive reinvestment against dividends."
      },
      {
        itemId: "brk-letter-2018",
        angle: "Shifts repurchase policy from rigid book-value ceiling to Buffett & Munger's intrinsic-value judgment."
      },
      {
        itemId: "brk-letter-2022",
        angle: "Rebuts political myths around buybacks: 'When you are told that all repurchases are harmful, you are listening to an economic illiterate.'"
      }
    ]
  },
  {
    id: "dossier-float",
    code: "DOSSIER 03",
    category: "Insurance Engine",
    title: "Insurance Float & Fortress Balance Sheets",
    span: "1967–2025",
    landmarkYears: [1967, 1985, 1995, 2013, 2025],
    corePrinciple:
      "Insurance float is policyholder cash held before claims are paid. When combined with strict underwriting profitability (<100% combined ratio), float becomes permanent, cost-free—or better-than-free—investment fuel.",
    keyRule: "Never sacrifice underwriting discipline for volume; keep fortress liquidity so Berkshire is the buyer of last resort when catastrophes strike.",
    readings: [
      {
        itemId: "letter-national-indemnity-1967",
        angle: "How an $8.6M Omaha purchase launched Berkshire's $19M → $176B insurance float compounding engine."
      },
      {
        itemId: "brk-letter-1995",
        angle: "Full acquisition of GEICO — marrying low-cost direct auto underwriting with perpetual float growth."
      },
      {
        itemId: "brk-letter-2004",
        angle: "Inside the economics of underwriting profit, catastrophe reserves, and Ajit Jain's reinsurance discipline."
      },
      {
        itemId: "brk-letter-2013",
        angle: "Publishes Berkshire's iconic multi-decade float table celebrating 11 consecutive underwriting profit years."
      },
      {
        itemId: "brk-letter-2025",
        angle: "Greg Abel's FY 2025 scorecard: $176B float, 87.1% combined ratio, $333B statutory surplus, and >$370B liquidity."
      }
    ]
  },
  {
    id: "dossier-moats",
    code: "DOSSIER 04",
    category: "Business Quality",
    title: "Economic Moats, Franchises & Pricing Power",
    span: "1972–2016",
    landmarkYears: [1972, 1988, 1991, 2007, 2016],
    corePrinciple:
      "Capitalism relentlessly assaults high-return castles. Charlie Munger guided Buffett beyond cheap 'cigar butts' toward durable franchises protected by wide, widening moats—brand trust, scale cost advantage, switching costs, or toll-bridge networks.",
    keyRule: "Sort businesses into 'Great' (high ROIC + long reinvestment runway), 'Good' (high ROIC, limited reinvestment), and 'Gruesome' (rapid growth demanding endless capital at dismal returns).",
    readings: [
      {
        itemId: "letter-sees-candies-1972",
        angle: "The $25M acquisition that permanently transformed Berkshire from deep-value cigar butts to quality compounders."
      },
      {
        itemId: "brk-letter-1988",
        angle: "Acquiring $1.02B of Coca-Cola — a global consumer moat priced at a temporary market discount."
      },
      {
        itemId: "brk-letter-1991",
        angle: "Economic Franchise vs. Commodity Business — why pricing power without losing share defines an economic castle."
      },
      {
        itemId: "speech-munger-talk4-coke-1996",
        angle: "Munger's $2 Trillion Coca-Cola thought experiment combining brand psychology, physics, and distribution lollapaloozas."
      },
      {
        itemId: "brk-letter-2007",
        angle: "Buffett's legendary 'The Great, the Good and the Gruesome' essay contrasting See's Candies, FlightSafety, and airlines."
      }
    ]
  },
  {
    id: "dossier-crises",
    code: "DOSSIER 05",
    category: "Temperament",
    title: "Market Panics & Crisis Playbooks",
    span: "1974–2020",
    landmarkYears: [1974, 1987, 2000, 2008, 2020],
    corePrinciple:
      "Be fearful when others are greedy, and greedy only when others are fearful. Berkshire holds abundant Treasury liquidity precisely so it can act decisively on favorable terms during systemic panics.",
    keyRule: "Bad news is an investor's best friend—it lets you buy a slice of productive business earning power at a markdown while avoiding leverage that forces liquidation.",
    readings: [
      {
        itemId: "art-forbes-harem-1974",
        angle: "Near the bottom of the 1973–74 bear market, Buffett declares stocks extraordinarily cheap while Wall Street despairs."
      },
      {
        itemId: "brk-letter-1987",
        angle: "Black Monday 1987 and Buffett's definitive explanation of Ben Graham's manic-depressive 'Mr. Market' parable."
      },
      {
        itemId: "vid-brk-agm-2000-full",
        angle: "Enduring ridicule at the peak of the 2000 dot-com bubble by refusing to abandon valuation discipline."
      },
      {
        itemId: "art-buy-american-2008",
        angle: "October 16, 2008 NYT Op-Ed — deploying capital at the epicenter of the Global Financial Crisis."
      },
      {
        itemId: "vid-brk-agm-2020-full",
        angle: "The May 2020 virtual pandemic AGM: 'Never Bet Against America' balanced with sober airline risk assessment."
      }
    ]
  },
  {
    id: "dossier-accounting",
    code: "DOSSIER 06",
    category: "Valuation & Accounting",
    title: "Accounting Truth, Owner Earnings & Goodwill",
    span: "1983–2002",
    landmarkYears: [1983, 1986, 1992, 2002, 2018],
    corePrinciple:
      "Accounting is the language of business—and the starting point, never the ending point, of valuation. True economic cash flow ('Owner Earnings') requires deducting real maintenance CapEx and stock-based compensation.",
    keyRule: "Owner Earnings = Net Income + D&A − Maintenance CapEx − Working Capital Δ. Treat EBITDA and adjusted non-GAAP gimmicks with extreme skepticism.",
    readings: [
      {
        itemId: "brk-letter-1983",
        angle: "Appendix on Goodwill and Its Amortization — why economic franchise value rises even as GAAP book goodwill amortizes."
      },
      {
        itemId: "brk-letter-1986",
        angle: "The official Owner Earnings Appendix — Buffett's enduring blueprint for estimating intrinsic business value."
      },
      {
        itemId: "brk-letter-1992",
        angle: "Why executive stock options are a real expense: 'If options aren't a form of compensation, what are they?'"
      },
      {
        itemId: "art-nyt-books-2002",
        angle: "Buffett's 2002 NYT essay dismantling aggressive accounting, tooth-fairy EBITDA, and Wall Street earnings manipulation."
      },
      {
        itemId: "brk-letter-2002",
        angle: "Derivatives as 'financial weapons of mass destruction' and the dangers of mark-to-myth accounting."
      }
    ]
  },
  {
    id: "dossier-psychology",
    code: "DOSSIER 07",
    category: "Mental Models",
    title: "Psychology, Inversion & Multidisciplinary Latticework",
    span: "1986–2023",
    landmarkYears: [1986, 1994, 1995, 2007, 2023],
    corePrinciple:
      "To avoid 'man-with-a-hammer' myopia, hang experience on a latticework of big ideas from mathematics, physics, biology, economics, and psychology—and systematically invert every problem to eliminate stupidity.",
    keyRule: "Invert, always invert: avoiding predictable cognitive errors and lollapalooza traps beats trying to be brilliant.",
    readings: [
      {
        itemId: "speech-munger-talk1-harvard-1986",
        angle: "Munger's Johnny Carson inversion speech: 'How to Guarantee a Life of Misery' (sloth, envy, unreliability, resentment)."
      },
      {
        itemId: "speech-munger-worldly-wisdom-1994",
        angle: "The seminal USC lecture introducing the multidisciplinary latticework of mental models and parimutuel markets."
      },
      {
        itemId: "speech-munger-psychology-1995",
        angle: "Talk Eleven (Harvard 1995 / Revised 2005): Charlie Munger's 25 Standard Causes of Human Misjudgment."
      },
      {
        itemId: "vid-munger-usc-2007-video",
        angle: "USC Law Commencement (2007): Lifelong learning, avoiding destructive envy, and earning what you want to deserve."
      },
      {
        itemId: "transcript-acquired-munger-2023",
        angle: "Munger's final long-form verbatim masterclass (Oct. 2023) synthesizing Costco, BYD, brand power, and temperament."
      }
    ]
  },
  {
    id: "dossier-governance",
    code: "DOSSIER 08",
    category: "Ethics & Culture",
    title: "Corporate Governance, Incentives & Trust",
    span: "1985–2025",
    landmarkYears: [1985, 1991, 1996, 2014, 2025],
    corePrinciple:
      "Show me the incentive and I'll show you the outcome. Berkshire treats shareholders as genuine co-owners, demands an inner scorecard, and enforces the 'Newspaper Test' whenever reputation is at stake.",
    keyRule: "Lose money for the firm and I will be understanding; lose a shred of reputation for the firm and I will be ruthless.",
    readings: [
      {
        itemId: "brk-letter-1985",
        angle: "Exposes the 'Institutional Imperative' — why corporate leaders mindlessly imitate peers and expand empires."
      },
      {
        itemId: "speech-salomon-testimony-1991",
        angle: "Buffett's gripping 1991 Congressional testimony laying down the Newspaper Test and ruthless reputation standard."
      },
      {
        itemId: "doc-owners-manual-1996",
        angle: "Berkshire's 13 Owner-Related Business Principles — the definitive partnership covenant with shareholders."
      },
      {
        itemId: "vid-hbo-salomon-2021",
        angle: "Inside the 1991 Salomon Brothers rescue and why character outranks IQ when hiring managers."
      },
      {
        itemId: "doc-berkshire-governance-2025",
        angle: "Berkshire Hathaway's official Code of Business Conduct and lean decentralized board governance."
      }
    ]
  },
  {
    id: "dossier-mistakes",
    code: "DOSSIER 09",
    category: "Humility & Discipline",
    title: "Circle of Competence, Mistakes & Humility",
    span: "1965–2021",
    landmarkYears: [1965, 1984, 1993, 1999, 2015],
    corePrinciple:
      "Knowing the exact perimeter of your circle of competence matters far more than its size. The costliest errors in Omaha history were errors of omission ('thumb-sucking') and issuing Berkshire stock for weak businesses.",
    keyRule: "There are no called strikes in investing; place complex, unpredictable businesses straight into the 'Too Hard' pile.",
    readings: [
      {
        itemId: "letter-early-berkshire-1965",
        angle: "Buffett's self-described '$200 billion blunder' buying the struggling Berkshire Hathaway textile mill out of spite."
      },
      {
        itemId: "art-superinvestors-1984",
        angle: "Columbia Business School speech proving independent Graham-and-Doddsville value thinkers beat random coin-flipping."
      },
      {
        itemId: "brk-letter-1993",
        angle: "The $433M Dexter Shoe acquisition in Berkshire stock — a candid masterclass in why issuing shares compounds mistakes."
      },
      {
        itemId: "letter-50th-special-both-2015",
        angle: "50th Anniversary Special Letters: Warren & Charlie's unflinchingly honest retrospective of triumphs and blunders."
      },
      {
        itemId: "vid-hbo-strategy-2021",
        angle: "Buffett on staying strictly inside your circle of competence and waiting for fat pitches in your sweet spot."
      }
    ]
  },
  {
    id: "dossier-legacy",
    code: "DOSSIER 10",
    category: "Stewardship & Legacy",
    title: "Decentralization, Philanthropy & Berkshire's Next Century",
    span: "2006–2026",
    landmarkYears: [2006, 2010, 2023, 2025, 2026],
    corePrinciple:
      "Berkshire was engineered to outlive its founders through radical subsidiary autonomy, fortress cash reserves, a partnership-minded shareholder base, and capital allocation stewardship handed seamlessly to Greg Abel.",
    keyRule: "True wealth is measured by winning the 'Ovarian Lottery' responsibly—returning surplus society-built fortune to humanity while safeguarding Berkshire's culture for 100 years.",
    readings: [
      {
        itemId: "letter-philanthropy-2006",
        angle: "Buffett's historic 2006 decision to commit 99% of his Berkshire shares to philanthropy."
      },
      {
        itemId: "letter-giving-pledge-2010",
        angle: "The 'Ovarian Lottery' essay articulating Buffett's philosophy on luck, society, and philanthropic stewardship."
      },
      {
        itemId: "vid-brk-100yr-vision-2023",
        angle: "Buffett and Munger articulate how Berkshire's decentralized operating empire is built for the next century."
      },
      {
        itemId: "vid-buffett-greg-abel-2026",
        angle: "Why Buffett entrusted Berkshire's capital allocation and operating culture to CEO Greg Abel."
      },
      {
        itemId: "letter-buffett-tribute-2026",
        angle: "Berkshire Hathaway's official December 1, 2026 tribute honoring Warren Buffett's unmatched American legacy."
      }
    ]
  },
  {
    id: "dossier-international",
    code: "DOSSIER 11",
    category: "Global Value",
    title: "International Value & Global Compounding (ISCAR, PetroChina, BYD & Japan)",
    span: "2002–2025",
    landmarkYears: [2002, 2006, 2008, 2020, 2023],
    corePrinciple:
      "Great business economics transcend borders whenever accounting is trustworthy, governance is honest, and valuation offers an overwhelming margin of safety—whether in Israel's ISCAR, China's BYD & PetroChina, or Japan's five trading houses.",
    keyRule: "Match-fund foreign equity purchases in local fixed-rate currency where possible (as with Berkshire's Yen bonds) so you bet purely on business compounding rather than exchange-rate guesses.",
    readings: [
      {
        itemId: "vid-charlie-rose-2007-petrochina",
        angle: "Buffett explains why Berkshire bought $488M of PetroChina from reading one annual report and exited for $4B."
      },
      {
        itemId: "brk-letter-2006",
        angle: "Welcoming Israel's ISCAR Metalworking—Berkshire's first major international wholly-owned operating acquisition."
      },
      {
        itemId: "vid-munger-lilu-2018-pt1",
        angle: "Charlie Munger and protégé Li Lu discuss BYD, Chinese industrial compounding, and global circle of competence."
      },
      {
        itemId: "vid-cnbc-tokyo-japan-2023",
        angle: "Inside Buffett and Greg Abel's 2023 Tokyo visit expanding Berkshire's stakes in Japan's five sogo shosha."
      },
      {
        itemId: "brk-letter-2024",
        angle: "Reaffirming Berkshire's permanent, Yen-funded partnership with Itochu, Marubeni, Mitsubishi, Mitsui, and Sumitomo."
      }
    ]
  },
  {
    id: "dossier-valuation",
    code: "DOSSIER 12",
    category: "Valuation Craft",
    title: "Intrinsic Value, Quality & The Shift from Cigar Butts to Compounding Machines",
    span: "1951–2022",
    landmarkYears: [1951, 1965, 1972, 1989, 1992],
    corePrinciple:
      "Intrinsic value is the discounted present value of all cash a business will generate between now and judgment day—making growth and value 'joined at the hip' and elevating high-ROIC compounders far above statistical cigar butts.",
    keyRule: "Be approximately right rather than precisely wrong: insist on a durable moat, honest capital allocation, and an obvious margin of safety without needing a 50-tab spreadsheet.",
    readings: [
      {
        itemId: "art-geico-1951",
        angle: "Age-21 Warren Buffett's first published stock pitch—spotting GEICO's structural low-cost moat decades early."
      },
      {
        itemId: "letter-sees-candies-1972",
        angle: "The $25M acquisition that converted Buffett from pure Ben Graham cigar butts to paying up for wonderful brands."
      },
      {
        itemId: "brk-letter-1989",
        angle: "'Mistakes of the First Twenty-Five Years'—why time is the friend of the wonderful business and enemy of the mediocre."
      },
      {
        itemId: "brk-letter-1992",
        angle: "Dismantles the false 'value vs. growth' divide by grounding intrinsic value in John Burr Williams' cash-flow formula."
      },
      {
        itemId: "vid-munger-redlands-2020",
        angle: "Charlie Munger recounts being 'barely smart enough' to buy See's Candies and why quality beats cheap mediocrity."
      }
    ]
  }
];
