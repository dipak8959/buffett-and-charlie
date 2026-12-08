/**
 * The Buffett & Munger Archive — The Apprentice's Dojo Datasets
 * 1. ARCHIVE_TEARDOWNS: 15 Blind "Company X" 10-K Financial Teardown Casebooks
 *    (Value-Before-Price training: 10 iconic compounders/deep-value wins + 5 brutal
 *    value traps & mistakes, each with 5-year financials, footnote clues, Owner
 *    Earnings arithmetic, forensic diagnosis, and post-reveal Buffett/Munger debrief).
 * 2. ARCHIVE_CIRCLE_SECTORS: 18 Core Economic Sectors for the interactive Circle of
 *    Competence Atlas ("Know the boundaries of your circle").
 * 3. ARCHIVE_DOJO_TIERS: 6 Authentic Inner Scorecard Mastery Tiers earned strictly
 *    from verifiable analytical reps.
 *
 * Strictly non-commercial educational index; financial tables reflect rounded
 * historical annual-report figures for analytical training.
 */

window.ARCHIVE_TEARDOWNS = [
  {
    id: "td-01-sees",
    code: "CASEBOOK 01",
    alias: "Company A — Regional Packaged Confectionery Retailer",
    tier: "foundations",
    tierLabel: "Tier I · Foundations",
    eraHint: "Late 1960s – Early 1970s",
    unitLabel: "USD ($ Millions)",
    ledger: [
      { period: "Yr 1", revenue: 21.8, netIncome: 1.4, da: 0.5, capex: 0.4, wcDelta: 0.1, debt: 0.0, tangibleEquity: 5.8, shares: "Private", roic: "24%" },
      { period: "Yr 2", revenue: 23.6, netIncome: 1.6, da: 0.5, capex: 0.5, wcDelta: 0.0, debt: 0.0, tangibleEquity: 6.4, shares: "Private", roic: "25%" },
      { period: "Yr 3", revenue: 25.4, netIncome: 1.8, da: 0.6, capex: 0.5, wcDelta: 0.1, debt: 0.0, tangibleEquity: 6.9, shares: "Private", roic: "26%" },
      { period: "Yr 4", revenue: 27.9, netIncome: 1.9, da: 0.6, capex: 0.6, wcDelta: 0.1, debt: 0.0, tangibleEquity: 7.4, shares: "Private", roic: "26%" },
      { period: "Yr 5", revenue: 31.3, netIncome: 2.1, da: 0.7, capex: 0.6, wcDelta: 0.1, debt: 0.0, tangibleEquity: 8.0, shares: "Private", roic: "26%" }
    ],
    footnotes: [
      "Note 2 (Pricing & Distribution): Over 85% of poundage is sold direct-to-consumer in company-leased retail shops on cash-and-carry terms; customers gift boxed assortments on holidays and rarely price-shop against grocery brands.",
      "Note 5 (Capital Expenditures): Maintenance CapEx roughly equals depreciation ($0.6M in Yr 5); virtually no incremental inventory or receivables are required to support price increases.",
      "Note 7 (Balance Sheet): Zero long-term debt. Founding family seeks a clean, permanent cash buyer at roughly 3× net tangible equity."
    ],
    ownerEarnings: {
      prompt: "Using Yr 5 figures (Net Income + D&A − Maintenance CapEx − WC Δ), compute Yr 5 Owner Earnings ($M):",
      exact: 2.1,
      unit: "$M",
      tolerancePct: 14,
      walkthrough: "Yr 5 Net Income ($2.1M) + D&A ($0.7M) − Maintenance CapEx ($0.6M) − Working Capital Δ ($0.1M) = $2.1M Owner Earnings (~$4.2M pre-tax) on just $8.0M of net tangible assets — an asset-light cash gusher."
    },
    signal: {
      prompt: "What is the decisive economic signal hidden inside these modest-looking numbers?",
      options: [
        { key: "A", label: "Untapped brand pricing power paired with near-zero incremental capital needs", correct: true },
        { key: "B", label: "Dangerous lack of financial leverage limiting return on equity", correct: false },
        { key: "C", label: "Slowing unit volume proving the regional category is structurally dying", correct: false },
        { key: "D", label: "Excessive CapEx burden that will absorb future earnings under inflation", correct: false }
      ],
      explanation: "A business earning 26%+ after-tax (50%+ pre-tax) on tangible equity with zero debt and near-zero reinvestment need can raise prices every year during inflation and send nearly 100% of cash upstairs to its owner."
    },
    verdict: {
      bestVerdict: "fat-pitch",
      idealMaxMultiple: 13,
      acceptableRange: [10, 18],
      multipleUnit: "× Owner Earnings"
    },
    reveal: {
      company: "See's Candies",
      year: 1972,
      isTrap: false,
      actualPriceLabel: "$25M Cash Purchase (~11.9× After-Tax Owner Earnings / ~6× Pre-Tax / 3.1× Book)",
      buffettAction: "Warren almost walked away over $5M because paying 3× book violated pure Ben Graham cigar-butt math—until Charlie Munger convinced him to stretch for true economic goodwill.",
      outcome: "Required only ~$32M of cumulative incremental capital over the next 35+ years while generating over $2.0 Billion in cumulative pre-tax cash remitted directly to Omaha to buy other Berkshire franchises.",
      coreLesson: "A truly wonderful asset-light business with untapped pricing power is vastly cheaper at 3× book than a mediocre capital-hungry business at 0.5× book.",
      relatedCaseId: "case-sees-candies",
      relatedLetterId: "letter-sees-candies-1972",
      relatedVideoId: "vid-uf-1998-lecture"
    }
  },
  {
    id: "td-02-textiles",
    code: "CASEBOOK 02",
    alias: "Company B — New England Industrial Fabric Manufacturer",
    tier: "foundations",
    tierLabel: "Tier I · Foundations",
    eraHint: "Early 1960s",
    unitLabel: "USD ($ Millions)",
    ledger: [
      { period: "Yr 1", revenue: 62.6, netIncome: 4.6, da: 2.1, capex: 2.6, wcDelta: 1.2, debt: 0.0, tangibleEquity: 38.4, shares: "1.61M", roic: "12%" },
      { period: "Yr 2", revenue: 47.7, netIncome: -0.4, da: 2.0, capex: 2.4, wcDelta: -0.8, debt: 0.0, tangibleEquity: 34.1, shares: "1.55M", roic: "-1%" },
      { period: "Yr 3", revenue: 53.3, netIncome: -2.2, da: 1.9, capex: 2.7, wcDelta: 0.9, debt: 0.0, tangibleEquity: 31.0, shares: "1.48M", roic: "-7%" },
      { period: "Yr 4", revenue: 50.6, netIncome: -0.7, da: 1.8, capex: 2.5, wcDelta: 0.5, debt: 0.0, tangibleEquity: 29.2, shares: "1.14M", roic: "-2%" },
      { period: "Yr 5", revenue: 49.9, netIncome: 0.2, da: 1.7, capex: 2.9, wcDelta: 0.6, debt: 0.0, tangibleEquity: 22.1, shares: "1.14M", roic: "1%" }
    ],
    footnotes: [
      "Note 1 (Competition): Products are sold to apparel makers strictly on commodity price; foreign and Southern mills operate with materially lower labor and power costs.",
      "Note 4 (Plant & Equipment): New automated looms ($2.9M CapEx in Yr 5 vs. $1.7M D&A) are mandatory simply to match rival unit costs—any cost savings are immediately competed away to buyers.",
      "Note 8 (Net Current Assets): Stock trades below Net Working Capital (~$11/share vs. ~$19 book value); management regularly tenders shares using proceeds from closing older mills."
    ],
    ownerEarnings: {
      prompt: "Using Yr 5 figures (Net Income + D&A − Maintenance CapEx − WC Δ), compute Yr 5 Owner Earnings ($M):",
      exact: -1.6,
      unit: "$M",
      tolerancePct: 25,
      walkthrough: "Yr 5 Net Income ($0.2M) + D&A ($1.7M) − Maintenance CapEx ($2.9M) − Working Capital Δ ($0.6M) = −$1.6M negative Owner Earnings. Even in a 'profitable' GAAP year, cash actually drained out of the business!"
    },
    signal: {
      prompt: "Why is this 'cheap below working capital' balance sheet actually a classic value trap?",
      options: [
        { key: "A", label: "Commodity economics force perpetual CapEx above D&A while competitors capture every efficiency gain", correct: true },
        { key: "B", label: "The company carries excessive short-term bank debt that risks imminent bankruptcy", correct: false },
        { key: "C", label: "Management is artificially inflating GAAP net income through aggressive revenue recognition", correct: false },
        { key: "D", label: "Share count is rising rapidly due to dilutive acquisitions", correct: false }
      ],
      explanation: "In a commodity industry with chronic overcapacity, mandatory CapEx exceeds depreciation just to stand still—turning 'cheap book value' into a permanent cash-eating treadmill."
    },
    verdict: {
      bestVerdict: "too-hard",
      idealMaxMultiple: 0,
      acceptableRange: [0, 5],
      multipleUnit: "× Owner Earnings (Pass / Trap)"
    },
    reveal: {
      company: "Berkshire Hathaway Textiles",
      year: 1965,
      isTrap: true,
      actualPriceLabel: "$11–$15/share (~0.6× Book Value · Cigar-Butt Control Purchase)",
      buffettAction: "Warren bought control out of pride over a 1/8th-point ($0.125) tender-offer slight and spent 20 years pouring capital into looms before finally shutting the mills in 1985.",
      outcome: "Buffett later called buying the textile mill 'the dumbest stock I ever bought'—estimating that anchoring his insurance engine inside the dying textile shell cost shareholders ~$200 Billion in compounded value.",
      coreLesson: "When CapEx perpetually exceeds depreciation in a commodity business, time is the enemy of the investor; never confuse a low price-to-book ratio with a good business.",
      relatedCaseId: "case-textiles",
      relatedLetterId: "brk-letter-1985",
      relatedVideoId: "vid-buffett-dumbest-stock"
    }
  },
  {
    id: "td-03-geico",
    code: "CASEBOOK 03",
    alias: "Company C — Direct-Mail Personal Auto Insurer (Distressed)",
    tier: "foundations",
    tierLabel: "Tier I · Foundations",
    eraHint: "Mid-1970s",
    unitLabel: "USD ($ Millions)",
    ledger: [
      { period: "Yr 1", revenue: 480.0, netIncome: 31.2, da: 4.0, capex: 5.0, wcDelta: 0.0, debt: 35.0, tangibleEquity: 145.0, shares: "17.7M", roic: "22%" },
      { period: "Yr 2", revenue: 540.0, netIncome: 26.5, da: 4.5, capex: 5.5, wcDelta: 0.0, debt: 40.0, tangibleEquity: 158.0, shares: "17.7M", roic: "17%" },
      { period: "Yr 3", revenue: 575.0, netIncome: -6.1, da: 5.0, capex: 5.5, wcDelta: 0.0, debt: 55.0, tangibleEquity: 132.0, shares: "17.7M", roic: "-5%" },
      { period: "Yr 4", revenue: 610.0, netIncome: -126.5, da: 5.5, capex: 5.0, wcDelta: 0.0, debt: 75.0, tangibleEquity: 35.0, shares: "17.7M", roic: "-361%" },
      { period: "Yr 5*", revenue: 520.0, netIncome: 36.0, da: 5.0, capex: 5.0, wcDelta: 0.0, debt: 45.0, tangibleEquity: 95.0, shares: "25.0M", roic: "38%" }
    ],
    footnotes: [
      "Note 1 (Structural Expense Edge): Direct-to-consumer underwriting bypasses agency commissions, producing an underwriting expense ratio of ~14% vs. ~28% for agency competitors—a durable 14-point cost moat.",
      "Note 3 (Crisis Cause & Reset): Prior management chased rapid policy growth among higher-risk drivers while under-reserving inflation-adjusted bodily-injury claims, triggering a $126.5M loss in Yr 4 and a 96% stock crash.",
      "Note 6 (Yr 5* Pro-Forma Turnaround): A seasoned new CEO has slashed unprofitable policies by 25%, raised rates sharply, secured a reinsurance quota-share lifeline, and restored normalized underwriting profitability ($36M run-rate NI; CapEx ≈ D&A; WC Δ = 0)."
    ],
    ownerEarnings: {
      prompt: "Using Yr 5* normalized post-reset figures (Net Income + D&A − Maintenance CapEx − WC Δ), compute Yr 5* Owner Earnings ($M):",
      exact: 36.0,
      unit: "$M",
      tolerancePct: 12,
      walkthrough: "Yr 5* Normalized Net Income ($36.0M) + D&A ($5.0M) − Maintenance CapEx ($5.0M) − WC Δ ($0.0M) = $36.0M Owner Earnings, backed by low-cost policyholder float once reckless underwriting is surgically excised."
    },
    signal: {
      prompt: "What separates this near-bankrupt insurer from a hopeless turnaround?",
      options: [
        { key: "A", label: "Its structural direct-to-consumer cost moat remained completely intact beneath fixable pricing/reserving errors", correct: true },
        { key: "B", label: "Auto insurance is a high-growth tech sector with zero regulatory oversight", correct: false },
        { key: "C", label: "Its Yr 4 loss was purely non-cash goodwill amortization", correct: false },
        { key: "D", label: "Competitors agreed to stop competing on auto insurance prices", correct: false }
      ],
      explanation: "Because drivers are legally required to buy auto insurance and strongly prefer lower prices, a 14-point structural expense advantage is an unassailable moat—once a disciplined CEO (Jack Byrne) stops mispricing risk."
    },
    verdict: {
      bestVerdict: "fat-pitch",
      idealMaxMultiple: 10,
      acceptableRange: [6, 14],
      multipleUnit: "× Normalized Owner Earnings"
    },
    reveal: {
      company: "GEICO (1976 Near-Bankruptcy Rescue)",
      year: 1976,
      isTrap: false,
      actualPriceLabel: "~$45.7M Total Invested (1976–80) at ~$2–$4/share (~2×–4× Normalized Earnings)",
      buffettAction: "After a 4-hour midnight meeting with new CEO Jack Byrne in Washington, Buffett backed GEICO's convertible preferred rescue and bought ~33% of the company (rising to 50% via buybacks).",
      outcome: "That $45.7M stake compounded over 50× to $2.3B before Berkshire acquired the remaining 50% in 1996—turning GEICO into one of Berkshire's crown-jewel float engines.",
      coreLesson: "A severe, fixable balance-sheet crisis inside a business with an untouched low-cost moat—paired with an extraordinary turnaround CEO—creates once-in-a-lifetime asymmetry.",
      relatedCaseId: "case-geico-rescue-1976",
      relatedLetterId: "brk-early-1976",
      relatedVideoId: "vid-pbs-adam-smith-1985"
    }
  },
  {
    id: "td-04-nfm",
    code: "CASEBOOK 04",
    alias: "Company D — Single-City Home Furnishings Warehouse",
    tier: "foundations",
    tierLabel: "Tier I · Foundations",
    eraHint: "Early 1980s",
    unitLabel: "USD ($ Millions)",
    ledger: [
      { period: "Yr 1", revenue: 64.0, netIncome: 4.5, da: 0.9, capex: 1.0, wcDelta: 0.4, debt: 0.0, tangibleEquity: 18.0, shares: "Private", roic: "25%" },
      { period: "Yr 2", revenue: 72.5, netIncome: 5.3, da: 1.0, capex: 1.1, wcDelta: 0.5, debt: 0.0, tangibleEquity: 21.5, shares: "Private", roic: "25%" },
      { period: "Yr 3", revenue: 81.0, netIncome: 6.1, da: 1.1, capex: 1.2, wcDelta: 0.4, debt: 0.0, tangibleEquity: 25.4, shares: "Private", roic: "24%" },
      { period: "Yr 4", revenue: 89.2, netIncome: 6.8, da: 1.2, capex: 1.3, wcDelta: 0.5, debt: 0.0, tangibleEquity: 29.8, shares: "Private", roic: "23%" },
      { period: "Yr 5", revenue: 100.5, netIncome: 7.9, da: 1.3, capex: 1.4, wcDelta: 0.4, debt: 0.0, tangibleEquity: 35.0, shares: "Private", roic: "23%" }
    ],
    footnotes: [
      "Note 1 (Operating Expense Ratio): Total operating costs run at ~16.5% of sales versus ~35%–40% for conventional furniture chains—allowing everyday markups of just ~20% above wholesale cost.",
      "Note 4 (Single-Store Gravity): Despite operating in one mid-sized metropolitan area, this single warehouse outsells every rival within a 200-mile radius and captures ~65%+ local market share.",
      "Note 6 (Founder Culture): Built from $500 by an 89-year-old immigrant founder who works 7 days a week on the carpet floor, carries zero debt, and insists on a simple one-page handshake sale."
    ],
    ownerEarnings: {
      prompt: "Using Yr 5 figures (Net Income + D&A − Maintenance CapEx − WC Δ), compute Yr 5 Owner Earnings ($M):",
      exact: 7.4,
      unit: "$M",
      tolerancePct: 12,
      walkthrough: "Yr 5 Net Income ($7.9M) + D&A ($1.3M) − Maintenance CapEx ($1.4M) − Working Capital Δ ($0.4M) = $7.4M Owner Earnings (~$14.5M pre-tax) with zero debt and unbeatable local scale."
    },
    signal: {
      prompt: "What gives this unglamorous retailer an unbreachable moat?",
      options: [
        { key: "A", label: "Fanatical operating-cost discipline (~16.5% SG&A vs. 35%–40% rivals) passed straight to shoppers as unbeatable prices", correct: true },
        { key: "B", label: "Patented proprietary furniture-manufacturing technology", correct: false },
        { key: "C", label: "High-interest subprime consumer credit cards driving 90% of earnings", correct: false },
        { key: "D", label: "Rapidly levered nationwide store roll-ups funded with junk bonds", correct: false }
      ],
      explanation: "Passing massive cost savings back to customers ('sell cheap and tell the truth') creates a self-reinforcing volume flywheel no high-overhead department store can ever match."
    },
    verdict: {
      bestVerdict: "fat-pitch",
      idealMaxMultiple: 12,
      acceptableRange: [9, 16],
      multipleUnit: "× Owner Earnings"
    },
    reveal: {
      company: "Nebraska Furniture Mart",
      year: 1983,
      isTrap: false,
      actualPriceLabel: "$55M for 80% (~$68.75M Implied Value · ~9.3× After-Tax Owner Earnings)",
      buffettAction: "Warren closed the $55M deal with 89-year-old founder Rose Blumkin ('Mrs. B') on a one-page contract with zero inventory audit, zero lawyers' war, and a single check.",
      outcome: "Expanded to mega-stores in Omaha, Kansas City, Des Moines, and Dallas–Fort Worth, compounding into America's largest-volume home furnishings franchise.",
      coreLesson: "Partner with fanatical, ethical owner-operators who possess an unmatchable cost advantage—then stay completely out of their way.",
      relatedCaseId: "case-nfm",
      relatedLetterId: "brk-letter-1983",
      relatedVideoId: "vid-brk-agm-1995-full"
    }
  },
  {
    id: "td-05-coke",
    code: "CASEBOOK 05",
    alias: "Company E — Global Beverage Concentrate Franchisor",
    tier: "foundations",
    tierLabel: "Tier I · Foundations",
    eraHint: "Mid-to-Late 1980s",
    unitLabel: "USD ($ Millions)",
    ledger: [
      { period: "Yr 1", revenue: 6590, netIncome: 629, da: 185, capex: 340, wcDelta: 55, debt: 740, tangibleEquity: 2778, shares: "396M", roic: "23%" },
      { period: "Yr 2", revenue: 7212, netIncome: 722, da: 196, capex: 365, wcDelta: 48, debt: 889, tangibleEquity: 2979, shares: "388M", roic: "24%" },
      { period: "Yr 3", revenue: 7904, netIncome: 934, da: 180, capex: 350, wcDelta: 60, debt: 1011, tangibleEquity: 3515, shares: "384M", roic: "27%" },
      { period: "Yr 4", revenue: 7658, netIncome: 916, da: 152, capex: 304, wcDelta: 35, debt: 909, tangibleEquity: 3224, shares: "372M", roic: "28%" },
      { period: "Yr 5", revenue: 8338, netIncome: 1045, da: 170, capex: 387, wcDelta: 40, debt: 761, tangibleEquity: 3345, shares: "356M", roic: "31%" }
    ],
    footnotes: [
      "Note 2 (Core Economics): Company spun off capital-intensive bottling plants and now focuses on high-margin syrup concentrate sold to independent bottlers across 155+ countries; ~80% of operating profits come from outside the U.S.",
      "Note 5 (CapEx Breakdown): Of $387M total Yr 5 CapEx, management estimates ~$200M is maintenance CapEx for existing concentrate plants and ~$187M is growth CapEx for fast-expanding international markets.",
      "Note 8 (Capital Allocation): New leadership divested unrelated entertainment/wine sidelines and retired 10% of diluted shares over 5 years while ROE climbed from 23% to 31%."
    ],
    ownerEarnings: {
      prompt: "Using Yr 5 figures and Note 5's $200M Maintenance CapEx (NI + D&A − Maint. CapEx − WC Δ), compute Yr 5 Owner Earnings ($M):",
      exact: 975,
      unit: "$M",
      tolerancePct: 12,
      walkthrough: "Yr 5 Net Income ($1,045M) + D&A ($170M) − Maintenance CapEx ($200M) − WC Δ ($40M) = $975M Owner Earnings (or ~$788M using total CapEx), compounding rapidly alongside rising 31% ROE and shrinking share count."
    },
    signal: {
      prompt: "What transformation in the ledger & footnotes turned this familiar brand into a once-in-a-generation compounder?",
      options: [
        { key: "A", label: "Shedding capital-heavy bottling/sidelines to focus on 31%-ROE international concentrate + disciplined buybacks", correct: true },
        { key: "B", label: "Relying on aggressive M&A debt to diversify into movie studios and shrimp farming", correct: false },
        { key: "C", label: "Slowing revenue growth indicating saturated global per-capita consumption", correct: false },
        { key: "D", label: "Rising debt-to-equity ratios artificially boosting reported EPS", correct: false }
      ],
      explanation: "Shedding heavy bottling assets revealed the pure concentrate franchise: sky-high ROE (31%+), massive global per-capita volume runway, and shareholder-focused capital allocators retiring shares."
    },
    verdict: {
      bestVerdict: "fat-pitch",
      idealMaxMultiple: 18,
      acceptableRange: [14, 24],
      multipleUnit: "× Owner Earnings"
    },
    reveal: {
      company: "The Coca-Cola Company",
      year: 1988,
      isTrap: false,
      actualPriceLabel: "~$14.8B Market Cap (~15.2× Owner Earnings after the Oct 1987 crash)",
      buffettAction: "Warren shocked Wall Street by putting over 20% of Berkshire's net worth ($1.02B in 1988–89, $1.3B total by 1994) into a 'well-known' blue chip trading at ~15× earnings.",
      outcome: "Berkshire's untouched 400M shares (cost basis $1.3B) now pay over $750M+ every single year in cash dividends alone—a >55% annual dividend yield on original cost—plus $25B+ in market value.",
      coreLesson: "An 'Inevitable' global mindshare franchise with rising ROIC and shareholder-oriented management is often wildly undervalued in plain sight right after a market crash.",
      relatedCaseId: "case-coca-cola",
      relatedLetterId: "brk-letter-1988",
      relatedVideoId: "vid-cnbc-coke-bulletproof-may-2014"
    }
  },
  {
    id: "td-06-wapo",
    code: "CASEBOOK 06",
    alias: "Company F — Dominant Capital-City Newspaper & Broadcast Group",
    tier: "nuanced",
    tierLabel: "Tier II · Moats vs. Mirages",
    eraHint: "Early 1970s Bear Market",
    unitLabel: "USD ($ Millions)",
    ledger: [
      { period: "Yr 1", revenue: 169.5, netIncome: 8.6, da: 5.2, capex: 6.1, wcDelta: 1.0, debt: 36.0, tangibleEquity: 58.0, shares: "4.80M", roic: "15%" },
      { period: "Yr 2", revenue: 178.0, netIncome: 5.0, da: 5.4, capex: 5.8, wcDelta: 0.8, debt: 35.0, tangibleEquity: 61.5, shares: "4.80M", roic: "8%" },
      { period: "Yr 3", revenue: 192.7, netIncome: 6.8, da: 5.6, capex: 6.0, wcDelta: 0.9, debt: 34.0, tangibleEquity: 66.8, shares: "4.76M", roic: "10%" },
      { period: "Yr 4", revenue: 217.8, netIncome: 10.0, da: 6.0, capex: 6.5, wcDelta: 1.1, debt: 32.0, tangibleEquity: 74.2, shares: "4.75M", roic: "13%" },
      { period: "Yr 5", revenue: 246.9, netIncome: 13.3, da: 6.4, capex: 6.8, wcDelta: 1.2, debt: 29.0, tangibleEquity: 84.0, shares: "4.75M", roic: "16%" }
    ],
    footnotes: [
      "Note 1 (Private-Market Asset Value): Assets include the dominant metro daily in the nation's capital, a leading national weekly newsmagazine, and 4 major-market network TV stations. Every investment banker agrees private-market breakup value exceeds $400M–$500M.",
      "Note 4 (Margins vs. Peers): Pre-tax operating margins are currently ~10% due to legacy union press costs—far below the ~18%–20% margins of comparable monopoly dailies—creating huge latent earnings power.",
      "Note 7 (Market Panic): During a brutal stock bear market, the entire equity market capitalization has plunged to just ~$80M (~$100M enterprise value), less than one-quarter of verifiable private-market value."
    ],
    ownerEarnings: {
      prompt: "Using Yr 5 figures (Net Income + D&A − Maintenance CapEx − WC Δ), compute Yr 5 Owner Earnings ($M):",
      exact: 11.7,
      unit: "$M",
      tolerancePct: 12,
      walkthrough: "Yr 5 Net Income ($13.3M) + D&A ($6.4M) − Maintenance CapEx ($6.8M) − WC Δ ($1.2M) = $11.7M Owner Earnings today—while trading at just ~6.8× Owner Earnings AND ~20 cents on the dollar of $400M+ private asset value!"
    },
    signal: {
      prompt: "Why does Mr. Market's $80M price tag represent an extraordinary margin of safety?",
      options: [
        { key: "A", label: "Verifiable private-market value of its monopoly media assets is 4×–5× the public stock price, plus untapped margin upside", correct: true },
        { key: "B", label: "Print newspapers require zero labor negotiations or newsprint costs", correct: false },
        { key: "C", label: "Rising debt levels guarantee a leveraged buyout within 90 days", correct: false },
        { key: "D", label: "The company has zero earnings today but promises speculative future software revenue", correct: false }
      ],
      explanation: "Buying $400M–$500M of cash-generating monopoly media franchises for $80M during a macro bear market gives an enormous margin of safety—even before margins expand or management repurchases cheap shares."
    },
    verdict: {
      bestVerdict: "fat-pitch",
      idealMaxMultiple: 14,
      acceptableRange: [10, 20],
      multipleUnit: "× Owner Earnings"
    },
    reveal: {
      company: "The Washington Post Co.",
      year: 1973,
      isTrap: false,
      actualPriceLabel: "$10.6M Invested for ~10% Stake (~$80M–$100M Market Cap · ~20% of Private Value)",
      buffettAction: "During the 1973–74 bear market, Buffett quietly bought ~10% of the company, watched the quote fall another 20% immediately, joined Katharine Graham's board, and guided aggressive share repurchases.",
      outcome: "Buffett's $10.6M investment compounded more than 100-fold to over $1.3 Billion across four decades (before its tax-free 2014 exchange with Graham Holdings).",
      coreLesson: "Extreme macro pessimism decouples stock tickers from verifiable private-market business value; anchor your conviction to intrinsic value, never Mr. Market's mood.",
      relatedCaseId: "case-wapo",
      relatedLetterId: "brk-early-1973",
      relatedVideoId: "vid-cbs-sunday-morning-2025"
    }
  },
  {
    id: "td-07-dexter",
    code: "CASEBOOK 07",
    alias: "Company G — Domestic Leather Footwear Manufacturer",
    tier: "nuanced",
    tierLabel: "Tier II · Moats vs. Mirages",
    eraHint: "Early 1990s",
    unitLabel: "USD ($ Millions)",
    ledger: [
      { period: "Yr 1", revenue: 175, netIncome: 16.0, da: 4.0, capex: 5.2, wcDelta: 2.5, debt: 5.0, tangibleEquity: 72, shares: "Private", roic: "22%" },
      { period: "Yr 2", revenue: 195, netIncome: 19.2, da: 4.3, capex: 5.5, wcDelta: 3.0, debt: 4.0, tangibleEquity: 84, shares: "Private", roic: "23%" },
      { period: "Yr 3", revenue: 215, netIncome: 22.0, da: 4.6, capex: 6.0, wcDelta: 3.1, debt: 2.0, tangibleEquity: 96, shares: "Private", roic: "23%" },
      { period: "Yr 4", revenue: 235, netIncome: 24.5, da: 5.0, capex: 6.4, wcDelta: 3.4, debt: 0.0, tangibleEquity: 109, shares: "Private", roic: "22%" },
      { period: "Yr 5", revenue: 250, netIncome: 26.0, da: 5.2, capex: 6.8, wcDelta: 3.6, debt: 0.0, tangibleEquity: 122, shares: "Private", roic: "21%" }
    ],
    footnotes: [
      "Note 1 (Manufacturing Footprint): 100% of shoes are stitched in Maine factories paying full U.S. wages and benefits; domestic competitors already import ~85% of U.S. footwear volume from low-wage Asian factories.",
      "Note 3 (Brand Loyalty vs. Price): Sold primarily through third-party department stores and mid-tier shoe retailers in the $60–$90 casual category where shoppers compare value directly on the shelf.",
      "Note 6 (Deal Terms): Sellers insist on receiving 100% stock in your undervalued holding company (~1.6% of your entire company) rather than cash, valuing this shoemaker at ~$433M (~16.7× GAAP NI / ~20.8× Owner Earnings)."
    ],
    ownerEarnings: {
      prompt: "Using Yr 5 figures (Net Income + D&A − Maintenance CapEx − WC Δ), compute Yr 5 Owner Earnings ($M):",
      exact: 20.8,
      unit: "$M",
      tolerancePct: 12,
      walkthrough: "Yr 5 Net Income ($26.0M) + D&A ($5.2M) − CapEx ($6.8M) − WC Δ ($3.6M) = $20.8M Owner Earnings. The headline numbers look great—until you read Footnotes 1 & 6!"
    },
    signal: {
      prompt: "Despite 21% ROIC and zero debt, what fatal flaw makes this deal a devastating trap?",
      options: [
        { key: "A", label: "A fragile high-wage domestic manufacturing base exposed to cheap global imports—compounded by paying in undervalued parent stock", correct: true },
        { key: "B", label: "Negative historical net income and unsustainable interest coverage", correct: false },
        { key: "C", label: "Excessive software R&D spending depressing current margins", correct: false },
        { key: "D", label: "Working capital shrinking too rapidly as receivables convert to cash", correct: false }
      ],
      explanation: "Historical ROIC is a rear-view mirror! Paying ~21× Owner Earnings—and issuing 1.6% of a compounding fortress in stock—for a Maine shoemaker competing against 85% low-cost imports was a double disaster."
    },
    verdict: {
      bestVerdict: "too-hard",
      idealMaxMultiple: 0,
      acceptableRange: [0, 8],
      multipleUnit: "× Owner Earnings (Pass / Moat Mirage)"
    },
    reveal: {
      company: "Dexter Shoe Company",
      year: 1993,
      isTrap: true,
      actualPriceLabel: "$433M Paid in 25,203 Berkshire Class A Shares (~20.8× Owner Earnings)",
      buffettAction: "Warren was charmed by Dexter's spotless trailing financials and honest founders—and paid 25,203 Berkshire Class A shares instead of cash.",
      outcome: "Low-cost overseas imports wiped out Dexter's profits within eight years (equity went to zero), while the 25,203 Berkshire shares Buffett gave away grew to be worth well over $15+ Billion.",
      coreLesson: "Trailing ROIC never proves a durable moat—always stress-test global cost competition, and NEVER issue undervalued shares of a great business to buy a vulnerable one.",
      relatedCaseId: "case-dexter",
      relatedLetterId: "brk-letter-1993",
      relatedVideoId: "vid-buffett-dumbest-stock"
    }
  },
  {
    id: "td-08-moodys",
    code: "CASEBOOK 08",
    alias: "Company H — Institutional Debt Credit-Rating Spin-Off",
    tier: "nuanced",
    tierLabel: "Tier II · Moats vs. Mirages",
    eraHint: "Turn of the Millennium (~2000)",
    unitLabel: "USD ($ Millions)",
    ledger: [
      { period: "Yr 1", revenue: 392, netIncome: 102, da: 16, capex: 14, wcDelta: -18, debt: 0, tangibleEquity: -45, shares: "162M", roic: "∞" },
      { period: "Yr 2", revenue: 446, netIncome: 118, da: 17, capex: 15, wcDelta: -22, debt: 0, tangibleEquity: -62, shares: "161M", roic: "∞" },
      { period: "Yr 3", revenue: 515, netIncome: 139, da: 18, capex: 16, wcDelta: -28, debt: 0, tangibleEquity: -80, shares: "160M", roic: "∞" },
      { period: "Yr 4", revenue: 564, netIncome: 156, da: 19, capex: 17, wcDelta: -25, debt: 150, tangibleEquity: -95, shares: "160M", roic: "∞" },
      { period: "Yr 5", revenue: 602, netIncome: 159, da: 20, capex: 18, wcDelta: -30, debt: 300, tangibleEquity: -115, shares: "160M", roic: "∞" }
    ],
    footnotes: [
      "Note 1 (Regulatory Duopoly Toll-Bridge): Operates as one of two dominant nationally recognized credit rating agencies; global bond issuers pay upfront fees (creating negative working capital: WC Δ = −$30M in Yr 5) because institutional buyers require its rating stamp.",
      "Note 4 (Negative Tangible Equity): Tangible equity is negative (−$115M) NOT from losses, but because unearned subscription/fee cash arrives upfront and virtually zero physical capital is needed to operate (~48% operating margins).",
      "Note 7 (Spin-Off Opportunity): Recently spun off from a slow-growing legacy information parent; forced institutional selling has priced the standalone company around $3.5B (~18× Owner Earnings)."
    ],
    ownerEarnings: {
      prompt: "Using Yr 5 figures (Net Income + D&A − CapEx − WC Δ; watch the minus sign on negative WC Δ!), compute Yr 5 Owner Earnings ($M):",
      exact: 191,
      unit: "$M",
      tolerancePct: 14,
      walkthrough: "Yr 5 Net Income ($159M) + D&A ($20M) − CapEx ($18M) − (−$30M WC Δ) = $191M Owner Earnings! Negative working capital ADDS cash as the toll-bridge grows, making cash earnings consistently exceed GAAP net income."
    },
    signal: {
      prompt: "What does negative tangible equity paired with 48% operating margins and negative WC Δ reveal?",
      options: [
        { key: "A", label: "An extraordinary toll-bridge duopoly requiring zero incremental capital and funded upfront by customers", correct: true },
        { key: "B", label: "Imminent insolvency caused by cumulative operating deficits", correct: false },
        { key: "C", label: "Heavy manufacturing plant obsolescence requiring urgent equity issuance", correct: false },
        { key: "D", label: "Aggressive channel stuffing inflating accounts receivable", correct: false }
      ],
      explanation: "Negative working capital + near-zero CapEx + a regulatory toll-bridge produces effectively infinite returns on tangible capital—allowing nearly every dollar of growth to convert straight into buybacks and dividends."
    },
    verdict: {
      bestVerdict: "fat-pitch",
      idealMaxMultiple: 22,
      acceptableRange: [15, 28],
      multipleUnit: "× Owner Earnings"
    },
    reveal: {
      company: "Moody's Corporation (2000 Spin-Off)",
      year: 2000,
      isTrap: false,
      actualPriceLabel: "~$3.5B Spin-Off Market Cap (~18× Owner Earnings · Berkshire Cost Basis ~$248M for ~15%–20%)",
      buffettAction: "Berkshire received Moody's shares in the 2000 Dun & Bradstreet spin-off and held onto its core stake through decades of bond issuance growth (and even survived the 2008 housing-rating storm).",
      outcome: "Berkshire's remaining ~24.7M shares (cost basis ~$248M) grew to be worth over $11+ Billion—a >40× return—thanks to its natural pricing-power toll-bridge.",
      coreLesson: "Learn to distinguish 'bad' negative equity (from losses) from 'glorious' negative tangible equity (from upfront customer float and zero-capital toll-bridges)—and watch corporate spin-offs carefully.",
      relatedCaseId: null,
      relatedLetterId: "art-rating-agencies-2010",
      relatedVideoId: "vid-brk-agm-2000-full"
    }
  },
  {
    id: "td-09-usair",
    code: "CASEBOOK 09",
    alias: "Company I — Fast-Expanding East Coast Passenger Airline",
    tier: "nuanced",
    tierLabel: "Tier II · Moats vs. Mirages",
    eraHint: "Late 1980s",
    unitLabel: "USD ($ Millions)",
    ledger: [
      { period: "Yr 1", revenue: 1765, netIncome: 117, da: 84, capex: 290, wcDelta: 25, debt: 451, tangibleEquity: 955, shares: "27M", roic: "8%" },
      { period: "Yr 2", revenue: 1835, netIncome: 98, da: 95, capex: 340, wcDelta: 30, debt: 425, tangibleEquity: 1058, shares: "27M", roic: "7%" },
      { period: "Yr 3", revenue: 3001, netIncome: 195, da: 162, capex: 510, wcDelta: 45, debt: 1796, tangibleEquity: 1894, shares: "43M", roic: "6%" },
      { period: "Yr 4", revenue: 5707, netIncome: 165, da: 270, capex: 780, wcDelta: 65, debt: 1333, tangibleEquity: 2069, shares: "44M", roic: "5%" },
      { period: "Yr 5", revenue: 6252, netIncome: -63, da: 315, capex: 920, wcDelta: 50, debt: 1520, tangibleEquity: 1915, shares: "44M", roic: "-2%" }
    ],
    footnotes: [
      "Note 1 (Industry Structure): Post-deregulation passenger seats are perishable commodities sold on price; when one rival slashes fares to fill empty seats, every carrier must match immediately regardless of fixed labor and fuel costs.",
      "Note 4 (Fleet CapEx & Leverage): Management recently completed two giant airline mergers and committed to $920M+ annual aircraft CapEx (~3× D&A) while carrying $1.52B in debt plus billions in off-balance-sheet aircraft leases.",
      "Note 6 (Offering Terms): Management invites you to invest $358M in a 9.25% convertible preferred stock to fortify the balance sheet against hostile raiders."
    ],
    ownerEarnings: {
      prompt: "Using Yr 5 figures (Net Income + D&A − CapEx − WC Δ), compute Yr 5 Owner Earnings ($M):",
      exact: -718,
      unit: "$M",
      tolerancePct: 18,
      walkthrough: "Yr 5 Net Income (−$63M) + D&A ($315M) − CapEx ($920M) − WC Δ ($50M) = −$718M Owner Earnings! Even across all 5 boom years, free cash flow was relentlessly negative while debt tripled."
    },
    signal: {
      prompt: "Why is even a 9.25% senior convertible preferred dangerous in this business?",
      options: [
        { key: "A", label: "Fixed union/fleet costs + perishable commodity pricing + massive recurring CapEx can rapidly threaten solvency", correct: true },
        { key: "B", label: "Revenue grew too slowly over the 5-year period", correct: false },
        { key: "C", label: "Airlines enjoy monopolistic pricing power but pay too much in corporate taxes", correct: false },
        { key: "D", label: "9.25% preferred dividends are illegal under U.S. tax law", correct: false }
      ],
      explanation: "Rapid top-line revenue growth ($1.7B → $6.2B) can hide dreadful economics! High fixed costs, union rigidity, kamikaze fare wars, and relentless aircraft CapEx make airlines a textbook capital destroyer."
    },
    verdict: {
      bestVerdict: "too-hard",
      idealMaxMultiple: 0,
      acceptableRange: [0, 5],
      multipleUnit: "× Owner Earnings (Pass / Capital Destroyer)"
    },
    reveal: {
      company: "USAir Group (1989 Preferred Stock)",
      year: 1989,
      isTrap: true,
      actualPriceLabel: "$358M in 9.25% Convertible Preferred Stock",
      buffettAction: "Warren was seduced by the 9.25% yield and USAir's trailing revenue boom, buying $358M of preferred stock—only to watch USAir teeter on the edge of bankruptcy and suspend dividends.",
      outcome: "Berkshire wrote the stake down by 75% (to $89.5M) in 1994 and Buffett joked he needed an 'Aeroholics Anonymous' 1-800 hotline; only a lucky late-1990s industry boom rescued Berkshire's principal.",
      coreLesson: "Never let a juicy contractual yield lure you into a structurally awful, capital-hungry commodity industry where survival depends on competitors behaving rationally.",
      relatedCaseId: "case-usair-1989",
      relatedLetterId: "brk-letter-1989",
      relatedVideoId: "vid-brk-agm-1996-full"
    }
  },
  {
    id: "td-10-costco",
    code: "CASEBOOK 10",
    alias: "Company J — Membership Warehouse Club Retailer",
    tier: "nuanced",
    tierLabel: "Tier II · Moats vs. Mirages",
    eraHint: "Late 1990s – 2000",
    unitLabel: "USD ($ Millions)",
    ledger: [
      { period: "Yr 1", revenue: 19566, netIncome: 249, da: 162, capex: 510, wcDelta: -95, debt: 1230, tangibleEquity: 1778, shares: "426M", roic: "11%" },
      { period: "Yr 2", revenue: 21874, netIncome: 312, da: 185, capex: 545, wcDelta: -110, debt: 917, tangibleEquity: 2468, shares: "445M", roic: "12%" },
      { period: "Yr 3", revenue: 24270, netIncome: 460, da: 204, capex: 610, wcDelta: -135, debt: 930, tangibleEquity: 2966, shares: "456M", roic: "14%" },
      { period: "Yr 4", revenue: 27456, netIncome: 515, da: 235, capex: 740, wcDelta: -145, debt: 919, tangibleEquity: 3532, shares: "462M", roic: "14%" },
      { period: "Yr 5", revenue: 32164, netIncome: 631, da: 278, capex: 980, wcDelta: -160, debt: 790, tangibleEquity: 4240, shares: "468M", roic: "15%" }
    ],
    footnotes: [
      "Note 1 (Scale Economies Shared): Management strictly caps merchandise markup at ~14% (gross margin ~10.5%) regardless of buying power—passing every scale discount straight to members. Nearly 100% of net profit equals recurring annual membership fees ($544M in Yr 5, renewing at 86%+).",
      "Note 4 (CapEx Breakdown): Roughly $260M of Yr 5 CapEx was maintenance for existing warehouses; ~$720M funded 25+ new company-owned mega-warehouses earning ~20%+ mature cash-on-cash returns.",
      "Note 7 (Negative Working Capital): Ultra-fast inventory turns (~12×/yr, ~4,000 curated SKUs) mean customers pay cash before suppliers are paid—generating $160M of positive working-capital cash inflow (WC Δ = −$160M)."
    ],
    ownerEarnings: {
      prompt: "Using Yr 5 figures and Note 4's $260M Maintenance CapEx (NI + D&A − Maint. CapEx − WC Δ), compute Yr 5 Owner Earnings ($M):",
      exact: 809,
      unit: "$M",
      tolerancePct: 14,
      walkthrough: "Yr 5 Net Income ($631M) + D&A ($278M) − Maintenance CapEx ($260M) − (−$160M WC Δ) = $809M Owner Earnings! Headline free cash flow looks depressed ONLY because management is building high-return new warehouses."
    },
    signal: {
      prompt: "Why is this company's razor-thin ~10.5% merchandise gross margin actually a feature, not a flaw?",
      options: [
        { key: "A", label: "'Scale Economies Shared' locks in unbeatable member value, funding ultra-sticky recurring membership fees and a widening moat", correct: true },
        { key: "B", label: "It proves management lacks the pricing power to survive competition", correct: false },
        { key: "C", label: "High total CapEx proves the existing stores are falling apart", correct: false },
        { key: "D", label: "The company depends on rising debt to stay afloat", correct: false }
      ],
      explanation: "Deliberately capping merchandise margins makes it mathematically impossible for rivals to undercut you, turning membership fees into an annuity while negative working capital helps finance global expansion."
    },
    verdict: {
      bestVerdict: "fat-pitch",
      idealMaxMultiple: 24,
      acceptableRange: [18, 30],
      multipleUnit: "× Owner Earnings"
    },
    reveal: {
      company: "Costco Wholesale Corporation",
      year: 2000,
      isTrap: false,
      actualPriceLabel: "~$16B–$18B Market Cap (~21× Normalized Owner Earnings)",
      buffettAction: "Charlie Munger sat on Costco's board for 26 years and begged Warren to load up; Berkshire built only a modest stake (and later sold it in 2020—which Warren publicly regretted as a classic Error of Omission).",
      outcome: "Costco compounded more than 25× over the next 25 years (to $400B+ market value), becoming Munger's #1 lifelong favorite business model ('I love everything about Costco').",
      coreLesson: "Always separate Maintenance CapEx from high-ROIC Growth CapEx—and never pass on a 'Scale Economies Shared' flywheel just because headline P/E looks slightly above 15×.",
      relatedCaseId: "case-costco-omission-2000s",
      relatedLetterId: "brk-letter-2000",
      relatedVideoId: "vid-djco-2023-munger"
    }
  },
  {
    id: "td-11-petrochina",
    code: "CASEBOOK 11",
    alias: "Company K — State-Backed Asian Integrated Energy Giant",
    tier: "forensic",
    tierLabel: "Tier III · Global & Forensic",
    eraHint: "Early 2000s",
    unitLabel: "USD ($ Billions)",
    ledger: [
      { period: "Yr 1", revenue: 21.4, netIncome: 3.3, da: 2.8, capex: 4.9, wcDelta: 0.2, debt: 13.8, tangibleEquity: 29.0, shares: "175.8B", roic: "10%" },
      { period: "Yr 2", revenue: 29.2, netIncome: 6.7, da: 3.4, capex: 6.2, wcDelta: 0.4, debt: 11.9, tangibleEquity: 33.1, shares: "175.8B", roic: "16%" },
      { period: "Yr 3", revenue: 28.9, netIncome: 5.7, da: 3.9, capex: 7.5, wcDelta: 0.1, debt: 10.6, tangibleEquity: 35.6, shares: "175.8B", roic: "14%" },
      { period: "Yr 4", revenue: 29.5, netIncome: 5.7, da: 4.3, capex: 7.9, wcDelta: 0.3, debt: 9.8, tangibleEquity: 38.2, shares: "175.8B", roic: "13%" },
      { period: "Yr 5", revenue: 36.7, netIncome: 8.4, da: 4.8, capex: 8.2, wcDelta: 0.4, debt: 8.5, tangibleEquity: 43.1, shares: "175.8B", roic: "17%" }
    ],
    footnotes: [
      "Note 1 (Global Scale): Produces roughly 3% of the entire world's crude oil—matching the output of major Western oil supermajors—with low-cost domestic fields and captive refining/pipeline networks.",
      "Note 4 (Capital Allocation & Dividend Policy): Management explicitly commits in the annual report to distribute 45% of net earnings every year as cash dividends (no empire-building overseas acquisitions) while steadily paying down debt.",
      "Note 7 (Valuation Gap): Despite producing $8.4B in net profit and ~$4.6B+ in free cash flow at conservative $25/bbl oil, its entire Hong Kong market cap sits at just $35B (~4.2× earnings / ~10% dividend yield)—roughly one-third of Western peers."
    ],
    ownerEarnings: {
      prompt: "Using Yr 5 figures (Net Income + D&A − CapEx − WC Δ), compute Yr 5 Owner Earnings ($ Billions):",
      exact: 4.6,
      unit: "$B",
      tolerancePct: 14,
      walkthrough: "Yr 5 Net Income ($8.4B) + D&A ($4.8B) − CapEx ($8.2B) − WC Δ ($0.4B) = $4.6B Owner Earnings (and ~$6.5B+ before expansion drilling)—all purchasable at a $35B market cap!"
    },
    signal: {
      prompt: "What makes this foreign commodity producer a classic Buffett fat pitch despite macro & governance skepticism?",
      options: [
        { key: "A", label: "Selling at ~33% of conservative intrinsic value (~$35B vs. ~$100B) with an explicit 45% cash dividend payout and shrinking debt", correct: true },
        { key: "B", label: "Guaranteed $200/barrel oil prices within 12 months", correct: false },
        { key: "C", label: "Zero capital expenditure requirements to maintain oil reserves", correct: false },
        { key: "D", label: "An aggressive share-issuance program to fund tech startups", correct: false }
      ],
      explanation: "You don't need perfection or heroic oil forecasts when a globally significant cash generator with disciplined debt reduction and a 45% dividend payout sells at one-third of conservative intrinsic value."
    },
    verdict: {
      bestVerdict: "fat-pitch",
      idealMaxMultiple: 12,
      acceptableRange: [8, 16],
      multipleUnit: "× Owner Earnings"
    },
    reveal: {
      company: "PetroChina Co. Ltd.",
      year: 2002,
      isTrap: false,
      actualPriceLabel: "$488M Invested for 1.3% Stake (~$35B Market Cap · ~7.6× FCF / ~4× Earnings)",
      buffettAction: "Sitting alone in Omaha without visiting Beijing, Buffett read PetroChina's English annual report cover-to-cover, valued the business at ~$100B vs. its $35B price tag, and bought $488M.",
      outcome: "When oil surged and shares approached full intrinsic value (~$275B market cap) in 2007, Buffett sold the entire stake for $4.0 Billion—an 8× profit (~$3.5B gain) in five years.",
      coreLesson: "Extreme valuation gaps sit in plain sight inside public annual reports worldwide—independent arithmetic and willingness to act when price equals 35 cents on the dollar trump complex macro forecasts.",
      relatedCaseId: "case-petrochina-2002",
      relatedLetterId: "brk-letter-2007",
      relatedVideoId: "vid-charlie-rose-2007-petrochina"
    }
  },
  {
    id: "td-12-ibm",
    code: "CASEBOOK 12",
    alias: "Company L — Legacy Enterprise IT & Mainframe Services Giant",
    tier: "forensic",
    tierLabel: "Tier III · Global & Forensic",
    eraHint: "Early 2010s",
    unitLabel: "USD ($ Billions)",
    ledger: [
      { period: "Yr 1", revenue: 99.9, netIncome: 14.8, da: 4.8, capex: 4.0, wcDelta: 0.5, debt: 28.6, tangibleEquity: -4.2, shares: "1.26B", roic: "31%" },
      { period: "Yr 2", revenue: 106.9, netIncome: 15.9, da: 4.8, capex: 4.1, wcDelta: 0.4, debt: 31.3, tangibleEquity: -6.8, shares: "1.19B", roic: "32%" },
      { period: "Yr 3", revenue: 104.5, netIncome: 16.6, da: 4.7, capex: 4.1, wcDelta: 0.6, debt: 33.3, tangibleEquity: -12.4, shares: "1.14B", roic: "31%" },
      { period: "Yr 4", revenue: 99.8, netIncome: 16.5, da: 4.7, capex: 3.8, wcDelta: 0.8, debt: 39.7, tangibleEquity: -14.8, shares: "1.09B", roic: "28%" },
      { period: "Yr 5", revenue: 92.8, netIncome: 12.0, da: 4.5, capex: 3.7, wcDelta: 0.9, debt: 40.8, tangibleEquity: -22.5, shares: "1.00B", roic: "21%" }
    ],
    footnotes: [
      "Note 1 (Financial Engineering vs. Organic Growth): Management publicly pledged a strict 5-year '$20 Operating EPS' roadmap—funding $60B+ of share buybacks partly by raising debt from $28.6B to $40.8B and starving organic cloud R&D while core revenue fell for 12+ straight quarters.",
      "Note 4 (Goodwill & Negative Tangible Equity): Unlike an asset-light toll-bridge, tangible equity sank to −$22.5B because $31B+ of cash went into serial bolt-on software acquisitions ($31B goodwill) plus debt-funded buybacks.",
      "Note 7 (Cloud Disruption): Nimble hyperscale public-cloud rivals are eating into legacy on-premise IT consulting, server hardware, and data-center outsourcing contracts."
    ],
    ownerEarnings: {
      prompt: "Using Yr 5 figures (Net Income + D&A − CapEx − WC Δ), compute Yr 5 Owner Earnings ($ Billions):",
      exact: 11.9,
      unit: "$B",
      tolerancePct: 12,
      walkthrough: "Yr 5 Net Income ($12.0B) + D&A ($4.5B) − CapEx ($3.7B) − WC Δ ($0.9B) = $11.9B Owner Earnings—down sharply from Yr 3's $16.6B as shrinking top-line revenue finally overwhelmed financial engineering."
    },
    signal: {
      prompt: "What classic forensic red flag is disguised by the shrinking share count (1.26B → 1.00B) and steady headline EPS?",
      options: [
        { key: "A", label: "Debt-funded buybacks and serial M&A masking shrinking organic revenue while public-cloud rivals erode the core moat", correct: true },
        { key: "B", label: "Excessive cash hoarding earning 0% interest", correct: false },
        { key: "C", label: "Customer switching costs strengthening so fast that revenue fell voluntarily", correct: false },
        { key: "D", label: "Accounting conservatism understating software growth", correct: false }
      ],
      explanation: "Buybacks only create value when the underlying business moat is intact! Using rising debt to hit an arbitrary EPS roadmap while core revenue shrinks and cloud competitors surge is a textbook value trap."
    },
    verdict: {
      bestVerdict: "too-hard",
      idealMaxMultiple: 0,
      acceptableRange: [0, 9],
      multipleUnit: "× Owner Earnings (Pass / Shrinking Moat)"
    },
    reveal: {
      company: "IBM Corporation",
      year: 2011,
      isTrap: true,
      actualPriceLabel: "$10.7B Invested (~$170/share · ~13× Trailing Earnings)",
      buffettAction: "Warren broke his lifelong tech avoidance in 2011 after admiring IBM's sticky enterprise IT relationships and buyback roadmap—committing $10.7B for ~5.5% of the company.",
      outcome: "IBM suffered over 20 consecutive quarters of falling revenue as AWS and Microsoft Azure captured enterprise cloud budgets; Buffett candidly admitted he misjudged the competitive landscape and exited completely by 2018 at roughly breakeven while the S&P 500 more than doubled.",
      coreLesson: "Never mistake aggressive share buybacks and rigid EPS roadmaps for a durable moat—watch organic revenue trends and disruptive cloud/tech shifts relentlessly.",
      relatedCaseId: "case-ibm-2011",
      relatedLetterId: "brk-letter-2011",
      relatedVideoId: "vid-brk-agm-2017-full"
    }
  },
  {
    id: "td-13-tesco",
    code: "CASEBOOK 13",
    alias: "Company M — Dominant UK Supermarket Chain",
    tier: "forensic",
    tierLabel: "Tier III · Global & Forensic",
    eraHint: "Early 2010s",
    unitLabel: "GBP (£ Billions)",
    ledger: [
      { period: "Yr 1", revenue: 60.5, netIncome: 2.67, da: 1.45, capex: 3.18, wcDelta: 0.15, debt: 8.8, tangibleEquity: 12.2, shares: "8.04B", roic: "13%" },
      { period: "Yr 2", revenue: 64.5, netIncome: 2.81, da: 1.50, capex: 3.55, wcDelta: 0.22, debt: 7.9, tangibleEquity: 13.1, shares: "8.03B", roic: "13%" },
      { period: "Yr 3", revenue: 64.8, netIncome: 0.12, da: 1.55, capex: 3.05, wcDelta: 0.35, debt: 8.6, tangibleEquity: 12.1, shares: "8.06B", roic: "1%" },
      { period: "Yr 4", revenue: 63.6, netIncome: 0.97, da: 1.52, capex: 2.75, wcDelta: 0.28, debt: 9.2, tangibleEquity: 10.9, shares: "8.09B", roic: "5%" },
      { period: "Yr 5", revenue: 62.3, netIncome: -5.77, da: 1.50, capex: 2.05, wcDelta: 0.45, debt: 12.4, tangibleEquity: 3.4, shares: "8.12B", roic: "-36%" }
    ],
    footnotes: [
      "Note 1 (Accounting Scandal & Rebate Recognition): An internal audit revealed management had prematurely booked £263M+ of 'commercial income' (supplier promotional rebates) to hit quarterly profit targets—leading to executive suspensions and regulatory probes.",
      "Note 4 (Structural Margin Squeeze): No-frills German hard-discounters are rapidly taking UK grocery share on price, while heavy CapEx (£2.05B–£3.55B/yr) poured into giant suburban hypermarkets and failed U.S. expansion produced massive property write-downs.",
      "Note 7 (Behavioral Warning): You already noticed deteriorating store standards and management candor problems in Yr 3—yet 'thumb-sucked' instead of selling while shares still traded well above salvage value."
    ],
    ownerEarnings: {
      prompt: "Using Yr 4 (pre-write-down) figures (NI + D&A − CapEx − WC Δ), compute Yr 4 Owner Earnings (£ Billions):",
      exact: -0.54,
      unit: "£B",
      tolerancePct: 22,
      walkthrough: "Yr 4 Net Income (£0.97B) + D&A (£1.52B) − CapEx (£2.75B) − WC Δ (£0.28B) = −£0.54B negative Owner Earnings! Even BEFORE the giant Yr 5 impairment, true cash generation had turned deeply negative while debt climbed."
    },
    signal: {
      prompt: "What dual warning signal screams 'exit immediately — never rationalize accounting smoke'?",
      options: [
        { key: "A", label: "Negative true cash flow from hypermarket CapEx + aggressive supplier-rebate accounting masking fierce discounter erosion", correct: true },
        { key: "B", label: "Temporary currency translation noise on a pristine monopoly", correct: false },
        { key: "C", label: "Excessively conservative depreciation schedules hiding surging profits", correct: false },
        { key: "D", label: "Too little debt on the balance sheet relative to UK peers", correct: false }
      ],
      explanation: "Buffett's cockroach rule: 'There is never just one cockroach in the kitchen.' When fierce low-cost rivals attack a capital-heavy retailer and management pulls forward supplier rebates to smooth earnings, exit immediately."
    },
    verdict: {
      bestVerdict: "too-hard",
      idealMaxMultiple: 0,
      acceptableRange: [0, 6],
      multipleUnit: "× Owner Earnings (Pass / Accounting & Moat Trap)"
    },
    reveal: {
      company: "Tesco PLC (UK Grocer)",
      year: 2014,
      isTrap: true,
      actualPriceLabel: "$2.3B Berkshire Position (Exited at $444M After-Tax Loss)",
      buffettAction: "Buffett spotted trouble with Tesco's management in 2013, trimmed slightly, then delayed selling the bulk of Berkshire's 415M shares—an inaction he candidly dubbed 'thumb-sucking' in the 2014 letter.",
      outcome: "Aldi & Lidl eroded Tesco's margins and the £263M commercial-income accounting scandal cratered the stock, handing Berkshire a $444M after-tax loss.",
      coreLesson: "When you spot both competitive moat erosion AND aggressive accounting shortcuts, act decisively—hesitating ('thumb-sucking') turns small errors into costly losses.",
      relatedCaseId: "case-tesco-2014",
      relatedLetterId: "brk-letter-2014",
      relatedVideoId: "vid-brk-agm-2015-full"
    }
  },
  {
    id: "td-14-apple",
    code: "CASEBOOK 14",
    alias: "Company N — Global Consumer Mobile Ecosystem Brand",
    tier: "forensic",
    tierLabel: "Tier III · Global & Forensic",
    eraHint: "Mid-2010s",
    unitLabel: "USD ($ Billions)",
    ledger: [
      { period: "Yr 1", revenue: 156.5, netIncome: 41.7, da: 3.3, capex: 9.4, wcDelta: -3.0, debt: 0.0, tangibleEquity: 112.9, shares: "26.5B", roic: "37%" },
      { period: "Yr 2", revenue: 170.9, netIncome: 37.0, da: 6.8, capex: 9.1, wcDelta: -2.5, debt: 17.0, tangibleEquity: 117.8, shares: "26.0B", roic: "31%" },
      { period: "Yr 3", revenue: 182.8, netIncome: 39.5, da: 7.9, capex: 9.8, wcDelta: -4.2, debt: 35.3, tangibleEquity: 102.8, shares: "24.5B", roic: "38%" },
      { period: "Yr 4", revenue: 233.7, netIncome: 53.4, da: 11.3, capex: 11.5, wcDelta: -5.8, debt: 64.5, tangibleEquity: 110.4, shares: "23.2B", roic: "48%" },
      { period: "Yr 5", revenue: 215.6, netIncome: 45.7, da: 10.5, capex: 12.7, wcDelta: -3.5, debt: 87.0, tangibleEquity: 119.6, shares: "22.0B", roic: "38%" }
    ],
    footnotes: [
      "Note 1 (Consumer Captivity, Not Hardware Commodity): Surveys show ~95%+ customer retention; users treat the integrated hardware + operating system + App Store ecosystem as indispensable—unwilling to give up their primary device even for $10,000.",
      "Note 4 (Net Cash Fortress & Buyback Cannibal): Holds $237B+ in cash & marketable securities (~$150B NET CASH after $87B low-rate debt!) and has already retired 17% of diluted shares in 4 years.",
      "Note 7 (Wall Street Pessimism): Because Yr 5 revenue dipped 7.7% after a huge Yr 4 upgrade supercycle, Wall Street fears 'hardware saturation' and prices the entire company at ~$530B (~$380B Enterprise Value ex-net cash — under 9× Owner Earnings!)."
    ],
    ownerEarnings: {
      prompt: "Using Yr 5 figures (Net Income + D&A − CapEx − WC Δ; note negative WC Δ = −$3.5B), compute Yr 5 Owner Earnings ($ Billions):",
      exact: 47.0,
      unit: "$B",
      tolerancePct: 12,
      walkthrough: "Yr 5 Net Income ($45.7B) + D&A ($10.5B) − CapEx ($12.7B) − (−$3.5B WC Δ) = $47.0B Owner Earnings! Backed by $150B net cash, the operating business was effectively trading around ~8× Owner Earnings!"
    },
    signal: {
      prompt: "What analytical insight separates Buffett's thesis from Wall Street's 'cyclical hardware' consensus?",
      options: [
        { key: "A", label: "Reframing it as an indispensable consumer ecosystem (95% retention + massive buybacks) priced at ~8× ex-cash Owner Earnings", correct: true },
        { key: "B", label: "Predicting the exact technical specs of next year's microchip architecture", correct: false },
        { key: "C", label: "Ignoring the $237B cash pile and valuing it purely on 1-year hardware shipment growth", correct: false },
        { key: "D", label: "Counting on debt-fueled acquisitions of struggling movie studios", correct: false }
      ],
      explanation: "Wall Street obsesses over 1-year unit dips; Buffett saw the world's stickiest consumer brand with 38%+ ROIC, negative working capital, $150B net cash, and aggressive share buybacks at a single-digit ex-cash multiple."
    },
    verdict: {
      bestVerdict: "fat-pitch",
      idealMaxMultiple: 16,
      acceptableRange: [12, 22],
      multipleUnit: "× Owner Earnings"
    },
    reveal: {
      company: "Apple Inc.",
      year: 2016,
      isTrap: false,
      actualPriceLabel: "~$35B Berkshire Cost Basis (~10×–12× Earnings / ~8× Ex-Cash Owner Earnings)",
      buffettAction: "Starting in 2016 (sparked by Todd Combs/Ted Weschler and Buffett watching Omaha grandkids obsess over iPhones), Berkshire accumulated ~$35B of Apple—making it the largest single equity bet in Berkshire history.",
      outcome: "Became the single greatest dollar-profit investment in corporate history—generating well over $130+ Billion in realized and unrealized gains while buybacks silently boosted Berkshire's ownership percentage every year.",
      coreLesson: "A Circle of Competence can expand responsibly when you recognize consumer-habit economics inside a technology wrapper—and size the bet boldly when Mr. Market hands you ~8× ex-cash cash flow.",
      relatedCaseId: "case-apple",
      relatedLetterId: "brk-letter-2016",
      relatedVideoId: "vid-cnbc-bought-apple-2017"
    }
  },
  {
    id: "td-15-japan",
    code: "CASEBOOK 15",
    alias: "Company O — Century-Old Asian Global Trading Conglomerate",
    tier: "forensic",
    tierLabel: "Tier III · Global & Forensic",
    eraHint: "2020 Pandemic Market",
    unitLabel: "USD ($ Billions · Equiv.)",
    ledger: [
      { period: "Yr 1", revenue: 45.2, netIncome: 2.2, da: 1.0, capex: 1.3, wcDelta: 0.1, debt: 24.0, tangibleEquity: 20.5, shares: "1.58B", roic: "11%" },
      { period: "Yr 2", revenue: 44.8, netIncome: 3.2, da: 1.1, capex: 1.2, wcDelta: 0.2, debt: 22.8, tangibleEquity: 22.2, shares: "1.56B", roic: "14%" },
      { period: "Yr 3", revenue: 51.0, netIncome: 3.7, da: 1.1, capex: 1.3, wcDelta: 0.1, debt: 21.9, tangibleEquity: 24.8, shares: "1.55B", roic: "15%" },
      { period: "Yr 4", revenue: 105.0, netIncome: 4.6, da: 1.6, capex: 1.8, wcDelta: 0.2, debt: 22.5, tangibleEquity: 27.1, shares: "1.51B", roic: "17%" },
      { period: "Yr 5", revenue: 100.8, netIncome: 4.6, da: 2.1, capex: 1.9, wcDelta: 0.2, debt: 23.1, tangibleEquity: 28.0, shares: "1.49B", roic: "16%" }
    ],
    footnotes: [
      "Note 1 (Diversified Real-Economy Empire): Holds long-term equity stakes across convenience retail, food supply chains, textiles, machinery, energy, and global trade—remarkably Berkshire-like in its diversified, patient owner culture.",
      "Note 4 (Capital Return Shift): Unlike old-guard peers, management shifted to a progressive rising dividend (~4.5% yield), consistent share buybacks (1.58B → 1.49B shares), and disciplined ~16% ROE.",
      "Note 7 (Currency-Matched Arbitrage): Shares trade at just ~7.5× earnings (~$34B market cap, ~1.2× book) with a 14% earnings yield—while your holding company can issue long-term local-currency bonds at just 0.5%–1.0% fixed interest, eliminating FX risk entirely!"
    ],
    ownerEarnings: {
      prompt: "Using Yr 5 figures (Net Income + D&A − CapEx − WC Δ), compute Yr 5 Owner Earnings ($ Billions):",
      exact: 4.6,
      unit: "$B",
      tolerancePct: 12,
      walkthrough: "Yr 5 Net Income ($4.6B) + D&A ($2.1B) − CapEx ($1.9B) − WC Δ ($0.2B) = $4.6B Owner Earnings—roughly a 13.5% cash-earnings yield purchasable using 0.5%–1.0% fixed yen debt!"
    },
    signal: {
      prompt: "What makes this international bet nearly 'heads I win big, tails I don't lose'?",
      options: [
        { key: "A", label: "Buying a 14% earnings yield / 4.5% growing dividend at ~7.5× Owner Earnings funded with ~0.5%–1% fixed local-currency bonds", correct: true },
        { key: "B", label: "Betting aggressively on unhedged short-term foreign currency appreciation", correct: false },
        { key: "C", label: "High-risk venture-capital biotech exposure inside the trading portfolio", correct: false },
        { key: "D", label: "Massive stock-option dilution compensating executives on short-term revenue", correct: false }
      ],
      explanation: "Charlie Munger called it 'like having God just opening a chest and just pouring money into it': borrowing long-term yen at <1% to buy Berkshire-like trading houses yielding ~14% in cash earnings with zero currency mismatch."
    },
    verdict: {
      bestVerdict: "fat-pitch",
      idealMaxMultiple: 12,
      acceptableRange: [8, 16],
      multipleUnit: "× Owner Earnings"
    },
    reveal: {
      company: "ITOCHU & Japan's Five Trading Houses (Sogo Shosha)",
      year: 2020,
      isTrap: false,
      actualPriceLabel: "~$6B Initial Basket (~$13.8B Cost Basis by 2025 · ~7×–8× Earnings · Funded via Yen Bonds)",
      buffettAction: "Warren flipped through a Japanese company handbook in Omaha, spotted all five sogo shosha (Itochu, Mitsubishi, Mitsui, Marubeni, Sumitomo) trading at absurdly cheap multiples, matched the purchase with ultra-low fixed yen bonds, and bought ~5% (later ~9%+) of all five.",
      outcome: "Berkshire's $13.8B cost basis surged past $23.5B+ in market value by 2025—generating ~$812M/year in growing dividends against just ~$135M/year in fixed yen bond interest!",
      coreLesson: "Never stop flipping pages—even in your 90s! Combining global deep value with currency-matched, non-recourse low-cost financing creates extraordinary asymmetric compounding.",
      relatedCaseId: "case-japan-five",
      relatedLetterId: "brk-letter-2023",
      relatedVideoId: "vid-cnbc-tokyo-japan-2023"
    }
  }
];

window.ARCHIVE_CIRCLE_SECTORS = [
  {
    id: "sec-insurance",
    name: "Insurance & Float Engines",
    group: "Financials",
    buffettLens: "Underwriting discipline (combined ratio < 100%) + long-tail reserve honesty + low-cost float.",
    benchmark: "GEICO, National Indemnity, Progressive, Chubb"
  },
  {
    id: "sec-consumer-brands",
    name: "Consumer Staples & Mindshare Brands",
    group: "Consumer",
    buffettLens: "Untapped pricing power, habitual repeat purchase, tiny tangible capital intensity.",
    benchmark: "See's Candies, Coca-Cola, Gillette, Wrigley"
  },
  {
    id: "sec-retail-scale",
    name: "Scale-Economies-Shared Retail",
    group: "Consumer",
    buffettLens: "Relentless cost discipline shared back with shoppers, high inventory turns, sticky membership.",
    benchmark: "Costco, Nebraska Furniture Mart, Walmart"
  },
  {
    id: "sec-railroads",
    name: "Railroads & Physical Toll-Bridges",
    group: "Infrastructure",
    buffettLens: "Irreplaceable physical right-of-way, 4× fuel advantage over trucking, century-long capital sink.",
    benchmark: "BNSF Railway, Union Pacific"
  },
  {
    id: "sec-utilities",
    name: "Regulated Electric & Gas Utilities",
    group: "Infrastructure",
    buffettLens: "Essential grid reliability, constructive regulators, predictable allowed ROE on retained earnings.",
    benchmark: "Berkshire Hathaway Energy (MidAmerican)"
  },
  {
    id: "sec-banks",
    name: "Commercial & Retail Banking",
    group: "Financials",
    buffettLens: "Low-cost sticky core deposits, conservative credit culture, pre-provision earnings vs. credit stress.",
    benchmark: "Illinois National Bank, Wells Fargo (1990), Bank of America"
  },
  {
    id: "sec-payments",
    name: "Payments, Credit Ratings & Financial Networks",
    group: "Financials",
    buffettLens: "Two-sided toll-bridge royalties on global commerce & debt issuance with near-zero incremental CapEx.",
    benchmark: "American Express, Moody's, Visa / Mastercard"
  },
  {
    id: "sec-consumer-ecosystems",
    name: "Consumer Tech Ecosystems",
    group: "Technology",
    buffettLens: "95%+ user captivity, integrated hardware/OS/services habit, massive buyback cash generation.",
    benchmark: "Apple Inc."
  },
  {
    id: "sec-enterprise-software",
    name: "Enterprise Software & Cloud Platforms",
    group: "Technology",
    buffettLens: "High switching costs, mission-critical workflow lock-in, net dollar retention vs. stock-comp dilution.",
    benchmark: "Microsoft, Alphabet / Google, AWS"
  },
  {
    id: "sec-industrials",
    name: "Precision Manufacturing & Mission-Critical B2B",
    group: "Industrials",
    buffettLens: "Tiny fraction of customer's total cost yet critical to safety/yield; zero incentive to bargain-hunt.",
    benchmark: "ISCAR Metalworking, FlightSafety, Precision Castparts"
  },
  {
    id: "sec-homebuilding",
    name: "Homebuilding & Building Products",
    group: "Industrials",
    buffettLens: "Vertical integration, conservative inventory/lending through housing cycles, local scale.",
    benchmark: "Clayton Homes, Shaw Industries, Johns Manville"
  },
  {
    id: "sec-media",
    name: "Media, Publishing & Entertainment IP",
    group: "Consumer",
    buffettLens: "Evergreen IP libraries vs. digital disruption of legacy print/cable distribution toll-bridges.",
    benchmark: "Washington Post (1973), Disney (1966), Cap Cities"
  },
  {
    id: "sec-trading-houses",
    name: "Global Trading Houses & Diversified HoldCos",
    group: "Global",
    buffettLens: "Decentralized owner-operators, multi-decade compounding culture, disciplined capital allocation.",
    benchmark: "Itochu, Mitsubishi, Markel, Fairfax, Constellation"
  },
  {
    id: "sec-energy",
    name: "Oil, Gas & Commodities",
    group: "Cyclicals",
    buffettLens: "Low-cost basin position, balance-sheet resilience at trough prices, disciplined capital returns.",
    benchmark: "PetroChina (2002), Occidental / OxyChem"
  },
  {
    id: "sec-semiconductors",
    name: "Semiconductors & Frontier Hardware",
    group: "Technology",
    buffettLens: "Extreme CapEx, geopolitical concentration, rapid technological leapfrogging—high bar for 10-yr predictability.",
    benchmark: "TSMC (brief 2022 stake, exited over geopolitics)"
  },
  {
    id: "sec-healthcare-biotech",
    name: "Biotech & Early-Stage Pharmaceuticals",
    group: "Healthcare",
    buffettLens: "Binary clinical-trial science & patent cliffs; Buffett historically groups single-drug biotech in Too Hard.",
    benchmark: "Basket approach (2020) vs. binary clinical bets"
  },
  {
    id: "sec-airlines-auto",
    name: "Airlines & Capital-Intensive Autos",
    group: "Cyclicals",
    buffettLens: "Perishable commodity seats, union/fixed costs, relentless CapEx; rare exceptions need founder-level engineering.",
    benchmark: "USAir (1989), Big 4 Airlines (2020), BYD (Munger exception)"
  },
  {
    id: "sec-speculative",
    name: "Non-Productive Assets, Gold & Crypto",
    group: "Speculation",
    buffettLens: "Produces zero cash flow, zero dividends, zero compounding; returns rely solely on finding a higher future bidder.",
    benchmark: "2011 Productive vs. Non-Productive Asset Essay"
  }
];

window.ARCHIVE_DOJO_TIERS = [
  {
    id: "tier-1",
    level: 1,
    title: "Junior Analyst",
    minScore: 0,
    tagline: "Turning pages like 20-year-old Warren reading Moody's Manuals A–Z.",
    quote: "Read 500 pages like this every day. That's how knowledge works. It builds up, like compound interest."
  },
  {
    id: "tier-2",
    level: 2,
    title: "Graham Apprentice",
    minScore: 15,
    tagline: "Mastering Mr. Market, Margin of Safety, and arithmetic before price.",
    quote: "The three most important words in investing are margin of safety."
  },
  {
    id: "tier-3",
    level: 3,
    title: "See's Moat Student",
    minScore: 32,
    tagline: "Separating asset-light pricing power from capital-eating cigar butts.",
    quote: "It's far better to buy a wonderful company at a fair price than a fair company at a wonderful price."
  },
  {
    id: "tier-4",
    level: 4,
    title: "Omaha Partner",
    minScore: 52,
    tagline: "Writing pre-mortems, guarding your 20-slot punch card, and respecting 'Too Hard'.",
    quote: "The stock market is a no-called-strike game. You don't have to swing at everything."
  },
  {
    id: "tier-5",
    level: 5,
    title: "Charlie's Polymath",
    minScore: 72,
    tagline: "Synthesizing all 25 biases, macro cycles, and multidisciplinary mental models.",
    quote: "Invert, always invert: turn a situation or problem upside down."
  },
  {
    id: "tier-6",
    level: 6,
    title: "Superinvestor",
    minScore: 88,
    tagline: "Rare temperament, zero leverage, lifelong curiosity, and an unshakable Inner Scorecard.",
    quote: "I insist on a lot of time being spent, almost every day, to just sit and think."
  }
];

/* ==========================================================================
   v24: Real 10-Year Historical 10-K Presets (FY2015–FY2024, $ Millions)
   Rounded historical SEC 10-K snapshots for immediate Omaha practice.
   ========================================================================== */
window.ARCHIVE_SCRATCHPAD_PRESETS = [
  {
    id: "costco",
    company: "Costco Wholesale",
    ticker: "COST",
    periodLabel: "FY2015–FY2024",
    cikUrl: "https://www.sec.gov/edgar/browse/?CIK=0000909832",
    moatTag: "Scale Economies Shared · Charlie Munger's #1",
    verdictHeadline: "Membership-fee cash engine with relentless low-margin customer loyalty",
    verdictNote: "Annual membership fees generate most of operating profit while merchandise markups are capped ~14%. Note that CapEx exceeds D&A because Costco self-funds ~25–30 high-ROIC new warehouses per year (growth CapEx, not maintenance treadmill).",
    horizon: 10,
    startMarketCap: 63000,
    marketCap: 395000,
    cumDividends: 24500,
    rows: [
      { yr: "2015", rev: 116199, ni: 2377, da: 1127, capex: 2393, wc: -180, equity: 10617, shares: 442.7 },
      { yr: "2016", rev: 118719, ni: 2350, da: 1255, capex: 2649, wc: -120, equity: 12079, shares: 441.3 },
      { yr: "2017", rev: 129025, ni: 2679, da: 1370, capex: 2502, wc: -150, equity: 10778, shares: 440.9 },
      { yr: "2018", rev: 141576, ni: 3134, da: 1437, capex: 2969, wc: -210, equity: 12799, shares: 441.8 },
      { yr: "2019", rev: 152703, ni: 3659, da: 1492, capex: 2998, wc: -190, equity: 15243, shares: 442.9 },
      { yr: "2020", rev: 166761, ni: 4002, da: 1645, capex: 2810, wc: -350, equity: 18284, shares: 443.9 },
      { yr: "2021", rev: 195929, ni: 5007, da: 1781, capex: 3588, wc: -420, equity: 17564, shares: 444.3 },
      { yr: "2022", rev: 226954, ni: 5844, da: 1900, capex: 3891, wc: -250, equity: 20642, shares: 444.8 },
      { yr: "2023", rev: 242290, ni: 6292, da: 2077, capex: 4323, wc: -310, equity: 25058, shares: 444.6 },
      { yr: "2024", rev: 254453, ni: 7367, da: 2237, capex: 4710, wc: -380, equity: 23622, shares: 444.7 }
    ]
  },
  {
    id: "apple",
    company: "Apple Inc.",
    ticker: "AAPL",
    periodLabel: "FY2015–FY2024",
    cikUrl: "https://www.sec.gov/edgar/browse/?CIK=0000320193",
    moatTag: "Consumer Ecosystem · Cannibal Buybacks",
    verdictHeadline: "Extreme capital efficiency paired with a −33.5% decade share-count shrinkage",
    verdictNote: "Berkshire's greatest dollar winner (~$36B cost basis). CapEx tracks right alongside D&A while negative working capital and high-margin Services turn >100% of Net Income into Owner Earnings, funding over $600B in buybacks.",
    horizon: 10,
    startMarketCap: 635000,
    marketCap: 3480000,
    cumDividends: 138000,
    rows: [
      { yr: "2015", rev: 233715, ni: 53394, da: 11257, capex: 11247, wc: -1800, equity: 119355, shares: 23172 },
      { yr: "2016", rev: 215639, ni: 45687, da: 10505, capex: 12734, wc: -950, equity: 128249, shares: 22001 },
      { yr: "2017", rev: 229234, ni: 48351, da: 10157, capex: 12451, wc: -1100, equity: 134047, shares: 21007 },
      { yr: "2018", rev: 265595, ni: 59531, da: 10903, capex: 13313, wc: -1500, equity: 107147, shares: 20000 },
      { yr: "2019", rev: 260174, ni: 55256, da: 12547, capex: 10495, wc: -800, equity: 90488, shares: 18596 },
      { yr: "2020", rev: 274515, ni: 57411, da: 11056, capex: 7309, wc: -1400, equity: 65339, shares: 17528 },
      { yr: "2021", rev: 365817, ni: 94680, da: 11284, capex: 11085, wc: -2100, equity: 63090, shares: 16865 },
      { yr: "2022", rev: 394328, ni: 99803, da: 11104, capex: 10708, wc: -1600, equity: 50672, shares: 16326 },
      { yr: "2023", rev: 383285, ni: 96995, da: 11519, capex: 10959, wc: -1200, equity: 62146, shares: 15813 },
      { yr: "2024", rev: 391035, ni: 93736, da: 11445, capex: 9447, wc: -1400, equity: 56950, shares: 15408 }
    ]
  },
  {
    id: "moodys",
    company: "Moody's Corporation",
    ticker: "MCO",
    periodLabel: "FY2015–FY2024",
    cikUrl: "https://www.sec.gov/edgar/browse/?CIK=0001059556",
    moatTag: "Credit-Rating Toll Bridge · Berkshire 25-Yr Hold",
    verdictHeadline: "Asset-light royalty on global debt issuance + recurring analytics subscription moat",
    verdictNote: "CapEx averages <4% of revenue; 2016 GAAP dip reflects a one-time DOJ settlement while underlying pricing power stayed intact. Equity column uses Net Operating Invested Capital proxy due to large cumulative share buybacks.",
    horizon: 10,
    startMarketCap: 19800,
    marketCap: 86000,
    cumDividends: 4500,
    rows: [
      { yr: "2015", rev: 3485, ni: 941, da: 114, capex: 89, wc: 45, equity: 2100, shares: 203.7 },
      { yr: "2016", rev: 3604, ni: 267, da: 127, capex: 115, wc: 60, equity: 2250, shares: 194.8 },
      { yr: "2017", rev: 4204, ni: 1001, da: 158, capex: 91, wc: 55, equity: 2600, shares: 193.7 },
      { yr: "2018", rev: 4443, ni: 1310, da: 192, capex: 91, wc: 40, equity: 2850, shares: 194.6 },
      { yr: "2019", rev: 4829, ni: 1422, da: 200, capex: 69, wc: 70, equity: 3100, shares: 191.4 },
      { yr: "2020", rev: 5371, ni: 1778, da: 220, capex: 103, wc: 85, equity: 3450, shares: 189.4 },
      { yr: "2021", rev: 6218, ni: 2214, da: 257, capex: 139, wc: 90, equity: 3800, shares: 187.8 },
      { yr: "2022", rev: 5468, ni: 1374, da: 331, capex: 285, wc: 65, equity: 4050, shares: 184.7 },
      { yr: "2023", rev: 5916, ni: 1607, da: 373, capex: 271, wc: 75, equity: 4200, shares: 183.7 },
      { yr: "2024", rev: 7088, ni: 2058, da: 418, capex: 298, wc: 95, equity: 4500, shares: 182.6 }
    ]
  },
  {
    id: "progressive",
    company: "The Progressive Corp.",
    ticker: "PGR",
    periodLabel: "FY2015–FY2024",
    cikUrl: "https://www.sec.gov/edgar/browse/?CIK=0000080661",
    moatTag: "Telematics Underwriting · Insurance Float",
    verdictHeadline: "Disciplined sub-96 combined ratio target compounding float and tangible equity at 20%+",
    verdictNote: "GEICO's toughest rival — publicly praised by Buffett and Ajit Jain for data-driven pricing speed. Notice how quickly Progressive re-priced auto policies after 2022 inflation to surge past $8B in net earnings by 2024.",
    horizon: 10,
    startMarketCap: 18600,
    marketCap: 141000,
    cumDividends: 11200,
    rows: [
      { yr: "2015", rev: 20854, ni: 1268, da: 128, capex: 155, wc: 0, equity: 7289, shares: 588.6 },
      { yr: "2016", rev: 23441, ni: 1031, da: 145, capex: 175, wc: 0, equity: 7957, shares: 584.1 },
      { yr: "2017", rev: 26839, ni: 1592, da: 165, capex: 190, wc: 0, equity: 9285, shares: 584.6 },
      { yr: "2018", rev: 31979, ni: 2615, da: 190, capex: 225, wc: 0, equity: 10789, shares: 586.5 },
      { yr: "2019", rev: 39022, ni: 3970, da: 215, capex: 265, wc: 0, equity: 13671, shares: 588.2 },
      { yr: "2020", rev: 42657, ni: 5705, da: 245, capex: 260, wc: 0, equity: 17040, shares: 588.9 },
      { yr: "2021", rev: 47702, ni: 3351, da: 275, capex: 280, wc: 0, equity: 18233, shares: 588.0 },
      { yr: "2022", rev: 49611, ni: 722, da: 310, capex: 295, wc: 0, equity: 15876, shares: 587.4 },
      { yr: "2023", rev: 62109, ni: 3905, da: 340, capex: 310, wc: 0, equity: 20275, shares: 587.8 },
      { yr: "2024", rev: 75372, ni: 8480, da: 375, capex: 345, wc: 0, equity: 25579, shares: 588.5 }
    ]
  },
  {
    id: "berkshire",
    company: "Berkshire Hathaway",
    ticker: "BRK.B",
    periodLabel: "FY2015–FY2024",
    cikUrl: "https://www.sec.gov/edgar/browse/?CIK=0001067983",
    moatTag: "Omaha Fortress · Operating Earnings Basis",
    verdictHeadline: "Zero-dividend compounding machine: $171B insurance float, BNSF, BHE & opportunistic buybacks",
    verdictNote: "Per Buffett's annual letter guidance, the Net Income column uses Operating Earnings (excluding unrealized mark-to-market stock swings). Shares shown as Class-B equivalents (M). Every retained dollar compounded well above Buffett's $1 test.",
    horizon: 10,
    startMarketCap: 325000,
    marketCap: 980000,
    cumDividends: 0,
    rows: [
      { yr: "2015", rev: 210943, ni: 17358, da: 7779, capex: 16082, wc: 450, equity: 255550, shares: 2466 },
      { yr: "2016", rev: 223604, ni: 17575, da: 8920, capex: 12953, wc: 380, equity: 283001, shares: 2467 },
      { yr: "2017", rev: 242137, ni: 14457, da: 9188, capex: 11708, wc: 500, equity: 348296, shares: 2468 },
      { yr: "2018", rev: 247837, ni: 24781, da: 9779, capex: 14537, wc: 620, equity: 348703, shares: 2462 },
      { yr: "2019", rev: 254616, ni: 23972, da: 10064, capex: 15979, wc: 400, equity: 424791, shares: 2442 },
      { yr: "2020", rev: 245510, ni: 21922, da: 10582, capex: 13012, wc: 350, equity: 443164, shares: 2340 },
      { yr: "2021", rev: 276094, ni: 27455, da: 10750, capex: 13276, wc: 550, equity: 506199, shares: 2218 },
      { yr: "2022", rev: 302089, ni: 30853, da: 10910, capex: 15456, wc: 700, equity: 473424, shares: 2190 },
      { yr: "2023", rev: 364482, ni: 37350, da: 12850, capex: 19405, wc: 800, equity: 561273, shares: 2165 },
      { yr: "2024", rev: 371433, ni: 47437, da: 13900, capex: 18950, wc: 600, equity: 649368, shares: 2158 }
    ]
  },
  {
    id: "visa",
    company: "Visa Inc.",
    ticker: "V",
    periodLabel: "FY2015–FY2024",
    cikUrl: "https://www.sec.gov/edgar/browse/?CIK=0001403161",
    moatTag: "Global Payment Rails · 55% Net Margin",
    verdictHeadline: "Zero-credit-risk tollbooth on global commerce with ~3.5% CapEx-to-Revenue",
    verdictNote: "A textbook Buffett 'royalty on inflation and consumption': Visa takes basis points on trillions in card volume without bearing consumer credit losses, returning virtually all Owner Earnings via steady buybacks (−17.8% shares) and rising dividends.",
    horizon: 10,
    startMarketCap: 171000,
    marketCap: 560000,
    cumDividends: 27400,
    rows: [
      { yr: "2015", rev: 13880, ni: 6328, da: 494, capex: 414, wc: 90, equity: 29842, shares: 2457 },
      { yr: "2016", rev: 15082, ni: 5991, da: 502, capex: 523, wc: 110, equity: 32912, shares: 2411 },
      { yr: "2017", rev: 18358, ni: 6699, da: 556, capex: 707, wc: 125, equity: 32760, shares: 2366 },
      { yr: "2018", rev: 20609, ni: 10301, da: 613, capex: 718, wc: 140, equity: 34006, shares: 2307 },
      { yr: "2019", rev: 22977, ni: 12080, da: 656, capex: 756, wc: 150, equity: 34684, shares: 2248 },
      { yr: "2020", rev: 21846, ni: 10866, da: 767, capex: 736, wc: 120, equity: 36210, shares: 2200 },
      { yr: "2021", rev: 24105, ni: 12311, da: 804, capex: 705, wc: 145, equity: 37589, shares: 2166 },
      { yr: "2022", rev: 29310, ni: 14957, da: 861, capex: 970, wc: 180, equity: 35581, shares: 2115 },
      { yr: "2023", rev: 32653, ni: 17273, da: 943, capex: 1059, wc: 195, equity: 38733, shares: 2069 },
      { yr: "2024", rev: 35926, ni: 19743, da: 1039, capex: 1259, wc: 210, equity: 39137, shares: 2020 }
    ]
  }
];

