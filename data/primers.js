/**
 * The Buffett & Munger Archive — Sector Primer Encyclopedia (v27)
 *
 * A curated, 100% open-access encyclopedia of canonical published industry primers
 * and plain-English sector dossiers spanning 18 core global market sectors plus
 * 6 universal cross-sector primers (Porter, Damodaran, Buffett, Munger).
 *
 * Every external URL is verified HTTP 200, paywall-free, and hosted directly by
 * official institutions, regulators, universities, or original authors.
 */

window.ARCHIVE_SECTOR_PRIMERS = {
  masterPrimers: [
    {
      id: "mp-porter-five-forces",
      title: "The Five Forces: Competitive Industry Structure",
      author: "Michael E. Porter · Harvard Business School ISC",
      year: "1979 / Classic",
      format: "GUIDE",
      tag: "INDUSTRY STRUCTURE",
      takeaway:
        "Why industry profitability differs wildly across sectors: rivalry, barriers to entry, substitutes, buyer power, and supplier power dictate who keeps the surplus.",
      url: "https://www.isc.hbs.edu/strategy/business-strategy/Pages/the-five-forces.aspx"
    },
    {
      id: "mp-damodaran-datasets",
      title: "Annual Sector Margins, ROIC, ROE & Multiples (94 Industries)",
      author: "Prof. Aswath Damodaran · NYU Stern",
      year: "Annual Live",
      format: "DATA",
      tag: "BENCHMARKS",
      takeaway:
        "The single best free quantitative benchmark on Earth: look up operating margins, ROIC, CapEx intensity, EV/EBITDA, and cost of capital for any sector before reading a 10-K.",
      url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datacurrent.html"
    },
    {
      id: "mp-damodaran-roic",
      title: "Return on Capital (ROC), ROIC & ROE: Measurement & Pitfalls",
      author: "Prof. Aswath Damodaran · NYU Stern",
      year: "2007",
      format: "PDF",
      tag: "CAPITAL EFFICIENCY",
      takeaway:
        "How to calculate true return on invested capital across asset-light brands, R&D-heavy tech firms, and capital-intensive industrials without getting fooled by accounting quirks.",
      url: "https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/returnmeasures.pdf"
    },
    {
      id: "mp-damodaran-multiples",
      title: "Sector-Specific Valuation Multiples (Valuation Chapter 20)",
      author: "Prof. Aswath Damodaran · NYU Stern",
      year: "Reference",
      format: "PDF",
      tag: "VALUATION",
      takeaway:
        "Why P/E fails for REITs (use P/FFO), banks (use P/TBV vs. ROE), oil drillers (EV/EBITDAX & reserves), and high-growth SaaS (EV/Sales tied to operating margin).",
      url: "https://pages.stern.nyu.edu/~adamodar/pdfiles/val3ed/c20.pdf"
    },
    {
      id: "mp-buffett-goodwill",
      title: "1983 Economic Goodwill Essay & Berkshire Owner's Manual",
      author: "Warren E. Buffett · Berkshire Hathaway",
      year: "1983 / 1996",
      format: "LETTER",
      tag: "ECONOMIC MOATS",
      takeaway:
        "Buffett's master primer separating asset-light economic franchises (See's Candies) from capital-hungry commodity traps that crumble during inflation.",
      url: "https://www.berkshirehathaway.com/letters/1983.html"
    },
    {
      id: "mp-munger-almanack",
      title: "Poor Charlie's Almanack: Microeconomics & Latticework",
      author: "Charlie Munger · Stripe Press Official Free Edition",
      year: "Free Web Book",
      format: "BOOK",
      tag: "MENTAL MODELS",
      takeaway:
        "Authorized full text of Munger's 11 talks on scale economies, patent/brand moats, competitive destruction, and how to quickly spot industries to put in the 'Too Hard' pile.",
      url: "https://www.stripe.press/poor-charlies-almanack"
    }
  ],

  categories: [
    { id: "all", label: "All 18 Sectors" },
    { id: "financials", label: "Financials & Insurance (4)" },
    { id: "consumer", label: "Consumer & Retail (3)" },
    { id: "tech", label: "Tech & Telecom (4)" },
    { id: "industrials", label: "Industrials & Energy (4)" },
    { id: "real-assets", label: "Healthcare, Real Estate & Materials (3)" }
  ],

  sectors: [
    /* =====================================================================
       CATEGORY 1: FINANCIALS & INSURANCE (4)
       ===================================================================== */
    {
      id: "pc-insurance",
      code: "SEC 01",
      name: "Property & Casualty Insurance & Float",
      category: "financials",
      categoryLabel: "Financials & Insurance",
      gics: "Financials · Insurance",
      archetype: "Float Compounder",
      circleSectorId: "sec-insurance",
      economics: { opMargin: "5%–15% (UW) + Float", opMarginSort: 14, capexLevel: "Asset-Light", capexPct: "< 2% of premiums", capexSort: 1, roic: "12%–20% ROE", roicSort: 16, inflation: "Moderate", inflationSort: 2, primaryMultiple: "P/B vs. ROE · Float", omahaVerdict: "Sweet Spot", verdictSort: 3 },
      representativeCompanies: ["GEICO", "Progressive (PGR)", "Chubb (CB)", "National Indemnity"],
      oneLiner:
        "Collect cash premiums upfront, pay claims months or decades later, and invest the 'float' in between — provided underwriting discipline stays strict.",
      howItMakesMoney:
        "Property & Casualty (P&C) insurers have two distinct profit engines. First is underwriting profit: Premiums Collected minus Claims Paid (Loss Ratio) minus Operating & Acquisition Costs (Expense Ratio). Second is investment income earned on 'float' — the pool of policyholder money held between collecting premiums and settling claims. If an insurer writes policies at a Combined Ratio below 100%, its float costs less than zero: customers are literally paying the insurer to hold and invest their money.",
      keyMetrics: [
        {
          name: "Combined Ratio",
          plain: "(Losses + Expenses) / Earned Premiums. Below 100% means underwriting profit; above 100% means paying a cost for float.",
          benchmark: "< 95% elite; < 98% disciplined"
        },
        {
          name: "Cost of Float",
          plain: "Underwriting loss divided by average float. Negative cost of float is the holy grail of Berkshire's compounding machine.",
          benchmark: "Negative (underwriting profit) or < Treasury yield"
        },
        {
          name: "Prior-Year Reserve Development",
          plain: "Whether past loss estimates turned out conservative ('favorable release') or dangerously understated ('adverse development').",
          benchmark: "Consistent favorable development across cycles"
        },
        {
          name: "Net Premiums Written / Surplus",
          plain: "Underwriting leverage measuring how aggressively an insurer bets its equity capital against catastrophe losses.",
          benchmark: "0.7x–1.5x (lower = fortress balance sheet)"
        },
        {
          name: "Retention & Policy Life Expectancy",
          plain: "Auto and commercial renewal rates; loyal policies avoid heavy upfront acquisition/marketing costs each year.",
          benchmark: "85%–92%+ renewal rate"
        }
      ],
      moatDrivers: [
        "Direct-to-consumer or telematics cost advantage (GEICO / Progressive) that slashes the Expense Ratio permanently below agency peers.",
        "Fortress capital surplus enabling 'super-cat' reinsurance writing right after industry losses wipe out weaker rivals (hard markets).",
        "Underwriting culture willing to walk away from volume whenever competitors price policies irrationally."
      ],
      capitalDestroyers: [
        "Under-reserving long-tail casualty claims (asbestos, social inflation, liability) to report fake upfront profits that explode 5–10 years later.",
        "Chasing top-line premium growth during 'soft markets' when rates fall below expected loss costs.",
        "Reaching for risky high-yield bonds or illiquid assets in the investment portfolio right before a major hurricane hits."
      ],
      buffettMungerLens:
        "Insurance float is the financial bedrock of Berkshire Hathaway — growing from $19 million in 1967 to over $170 billion. Buffett's iron rule: never let salespeople set prices without actuarial accountability, because anyone can sell dollar bills for 95 cents and look like a growth hero for two years before going bust.",
      relatedCaseIds: ["case-geico", "case-national-indemnity", "case-genre"],
      relatedModelIds: ["mm-43-float", "mm-19-law-of-large-numbers", "mm-51-inversion"],
      primers: [
        {
          title: "The Essential Guide to Reinsurance",
          author: "Swiss Re Institute",
          year: "2022",
          format: "PDF",
          takeaway: "Definitive open-access primer on proportional vs. excess-of-loss treaties, catastrophe layers, reserves, and insurer solvency.",
          url: "https://www.swissre.com/dam/jcr:d06472ab-2625-48cf-8b4e-7c7ac8aa63f0/The-essential-guide-to-reinsurance.pdf"
        },
        {
          title: "Insurance 101: How the Industry Operates",
          author: "Insurance Information Institute (Triple-I)",
          year: "Reference",
          format: "GUIDE",
          takeaway: "Plain-English walkthrough of personal vs. commercial lines, underwriting cycles, loss ratios, and state regulation.",
          url: "https://www.iii.org/article/insurance-101"
        },
        {
          title: "2009 Berkshire Shareholder Letter: How Insurance Float Works",
          author: "Warren E. Buffett · Berkshire Hathaway",
          year: "2010",
          format: "PDF",
          takeaway: "Buffett's clearest explanation of float mechanics, why accounting treats float as a liability, and when float is worth far more than debt.",
          url: "https://www.berkshirehathaway.com/letters/2009ltr.pdf"
        },
        {
          title: "2001 Berkshire Letter: Three Cardinal Rules of Underwriting",
          author: "Warren E. Buffett · Berkshire Hathaway",
          year: "2002",
          format: "LETTER",
          takeaway: "Written after 9/11 and Gen Re's reserve misses — a brutal post-mortem on catastrophe correlation and reserve honesty.",
          url: "https://www.berkshirehathaway.com/2001ar/2001letter.html"
        }
      ]
    },

    {
      id: "banking",
      code: "SEC 02",
      name: "Commercial & Retail Banking",
      category: "financials",
      categoryLabel: "Financials & Insurance",
      gics: "Financials · Banks",
      archetype: "Leveraged Spread Lender",
      circleSectorId: "sec-banks",
      economics: { opMargin: "32%–42% Pre-Tax", opMarginSort: 36, capexLevel: "Asset-Light", capexPct: "Capital Req (CET1)", capexSort: 1, roic: "12%–17% ROTCE", roicSort: 14, inflation: "Moderate", inflationSort: 2, primaryMultiple: "P/TBV vs. ROTCE", omahaVerdict: "Selective", verdictSort: 2 },
      representativeCompanies: ["JPMorgan Chase (JPM)", "Bank of America (BAC)", "Wells Fargo (WFC)", "U.S. Bancorp (USB)"],
      oneLiner:
        "Borrow cheaply from sticky depositors, lend carefully at higher yields, and earn 12%–16% ROE on 10x leverage without ever blowing up on credit or duration.",
      howItMakesMoney:
        "A bank's raw material is deposits. It pays depositors a low interest rate (or 0% on checking accounts) and deploys those funds into commercial loans, mortgages, credit cards, and government securities. The gap is Net Interest Income (NII). Add fee income (wealth management, treasury services, interchange, investment banking), subtract operating overhead and Credit Loss Provisions, and the remainder flows to shareholders. Because banks routinely run 9x–12x assets-to-equity leverage, a tiny 1.2% Return on Assets (ROA) translates into ~13% Return on Equity — and a 2% loan loss can wipe out years of profit.",
      keyMetrics: [
        {
          name: "Net Interest Margin (NIM) & Deposit Beta",
          plain: "Net interest income divided by earning assets, plus how much deposit rates rise when Fed rates jump.",
          benchmark: "2.7%–3.8% NIM; low deposit beta (< 40%)"
        },
        {
          name: "Return on Tangible Common Equity (ROTCE)",
          plain: "True profit earned on tangible shareholder equity (stripping out acquisition goodwill).",
          benchmark: "13%–18% through the cycle"
        },
        {
          name: "Efficiency Ratio",
          plain: "Non-interest operating expenses divided by total revenue. Lower means leaner branch/tech execution.",
          benchmark: "< 55% elite; 55%–62% solid"
        },
        {
          name: "CET1 Ratio & AOCI Unrealized Losses",
          plain: "Core equity capital buffer against risk-weighted assets, adjusted for bond portfolio mark-to-market losses.",
          benchmark: "CET1 > 11%–13% with manageable bond duration"
        },
        {
          name: "Net Charge-Offs (NCO) & Allowance Coverage",
          plain: "Actual bad loans written off each year plus reserves already set aside for future defaults.",
          benchmark: "NCO < 0.5% commercial; reserves > 1.5x non-performing loans"
        }
      ],
      moatDrivers: [
        "Sticky, granular, low-cost core checking and corporate treasury deposits that stay put even when money-market yields spike.",
        "Technology & compliance scale spread across tens of millions of accounts (why the top 4 U.S. banks steadily gain deposit share).",
        "Conservative credit underwriting culture that avoids commercial real estate (CRE) or leverage bubbles late in economic expansions."
      ],
      capitalDestroyers: [
        "Asset-liability duration mismatch — funding 10-year fixed bonds with uninsured overnight deposits (the exact 2023 Silicon Valley Bank collapse).",
        "Concentrated commercial real estate or energy lending dressed up as 'rapid loan growth'.",
        "Aggressive accounting that under-provisions loan losses at the peak of a credit cycle."
      ],
      buffettMungerLens:
        "Buffett loves great banks bought at low multiples during panics (Wells Fargo 1990, Bank of America 2011) because banking can earn 15%–20% on tangible equity with sticky low-cost deposits. Yet he emphasizes banking is a leveraged business where one foolish CEO can ruin a 100-year franchise — deposit stickiness and credit honesty are non-negotiable.",
      relatedCaseIds: ["case-wells-fargo", "case-bofa", "case-goldman-gfc"],
      relatedModelIds: ["mm-05-leverage-fulcrum", "mm-03-redundancy", "mm-45-mr-market"],
      primers: [
        {
          title: "The Director's Book: Role of Directors for National Banks",
          author: "Office of the Comptroller of the Currency (OCC)",
          year: "2020",
          format: "GUIDE",
          takeaway: "Official U.S. banking regulator handbook explaining bank balance sheets, credit risk, liquidity, ALM duration risk, and capital adequacy.",
          url: "https://www.occ.gov/publications-and-resources/publications/banker-education/files/directors-book.html"
        },
        {
          title: "The Federal Reserve System: Purposes & Functions",
          author: "Board of Governors of the Federal Reserve",
          year: "10th Ed.",
          format: "PDF",
          takeaway: "Authoritative primer on monetary policy, reserve requirements, discount window liquidity, and commercial bank supervision.",
          url: "https://www.federalreserve.gov/monetarypolicy/files/pf_complete.pdf"
        },
        {
          title: "Basel III: International Regulatory Framework for Banks",
          author: "Bank for International Settlements (BIS)",
          year: "Reference",
          format: "GUIDE",
          takeaway: "Explains CET1 capital tiers, Liquidity Coverage Ratio (LCR), Net Stable Funding Ratio (NSFR), and leverage ratios used worldwide.",
          url: "https://www.bis.org/bcbs/basel3.htm"
        },
        {
          title: "FDIC Quarterly Banking Profile & 1990 Buffett Wells Fargo Letter",
          author: "FDIC · Federal Deposit Insurance Corporation",
          year: "Quarterly Live",
          format: "DATA",
          takeaway: "Live U.S. banking system benchmark tracking industry NIM, ROA, unrealized bond losses, and loan charge-offs every quarter.",
          url: "https://www.fdic.gov/quarterly-banking-profile"
        }
      ]
    },

    {
      id: "payments",
      code: "SEC 03",
      name: "Payments, Card Networks & Merchant Acquiring",
      category: "financials",
      categoryLabel: "Financials & Insurance",
      gics: "Financials · Transaction & Payment Processing",
      archetype: "Two-Sided Toll Booth",
      circleSectorId: "sec-payments",
      economics: { opMargin: "55%–67% (Rails)", opMarginSort: 62, capexLevel: "Asset-Light", capexPct: "2%–4% of sales", capexSort: 1, roic: "35%–70%+ ROIC", roicSort: 50, inflation: "High", inflationSort: 3, primaryMultiple: "P/FCF · EV/EBIT", omahaVerdict: "Sweet Spot", verdictSort: 3 },
      representativeCompanies: ["Visa (V)", "Mastercard (MA)", "American Express (AXP)", "Stripe / Adyen"],
      oneLiner:
        "Take a tiny, near-frictionless toll (0.10%–2.5%) on trillions of global card swipes and online checkouts with massive operating leverage and inflation protection.",
      howItMakesMoney:
        "Every card swipe runs across a four-party network (Visa/Mastercard) or three-party closed loop (American Express). When a shopper pays $100, the merchant receives ~$97.50–$98.00. The ~$2.00–$2.50 Merchant Discount Rate splits three ways: ~1.6%–1.9% goes to the Issuing Bank (Interchange, funding credit card rewards), ~0.3%–0.5% goes to the Merchant Acquirer/Processor (Stripe/Adyen/Fiserv), and ~0.12%–0.25% goes to the Card Network rails (Visa/Mastercard) — who take zero credit risk and enjoy 60%+ operating margins! Because fees are percentage-based, payments are a built-in inflation hedge.",
      keyMetrics: [
        {
          name: "Total Payment Volume (TPV) & Processed Transactions",
          plain: "Total dollar value and count of transactions crossing the rails — driven by nominal GDP plus cash-to-digital conversion.",
          benchmark: "High-single to low-double-digit % annual growth"
        },
        {
          name: "Cross-Border Volume Growth",
          plain: "International travel and e-commerce transactions, which carry 3x–5x higher yield than domestic debit swipes.",
          benchmark: "Highest-margin profit driver for V / MA"
        },
        {
          name: "Net Take Rate (Yield in bps)",
          plain: "Net revenue (after client incentives) divided by Total Payment Volume, measured in basis points (100 bps = 1%).",
          benchmark: "V/MA ~20–30 bps; Adyen ~16 bps; AmEx ~230+ bps"
        },
        {
          name: "Client Incentives as % of Gross Revenue",
          plain: "Rebates paid to big banks and co-brand partners to keep cards on the network; rising share signals pricing pressure.",
          benchmark: "Watch slope over 5 years (~25%–30% at V/MA)"
        },
        {
          name: "Operating Margin & Free Cash Flow Conversion",
          plain: "Because network costs are largely fixed servers, incremental swipes drop straight to cash flow.",
          benchmark: "55%–67% operating margin for pure card rails"
        }
      ],
      moatDrivers: [
        "Two-sided global network effect: merchants must accept Visa/Mastercard because every consumer carries them, and consumers carry them because every merchant accepts them.",
        "Decades of fraud-detection data, chargeback rules, tokenization, and trust infrastructure that real-time bank-to-bank rails struggle to replicate.",
        "Built-in nominal GDP and inflation royalty with tiny incremental CapEx."
      ],
      capitalDestroyers: [
        "Regulatory interchange caps (Durbin Amendment, EU PSD2) or mandatory routing rules squeezing domestic debit economics.",
        "Overpaying for commoditized merchant acquiring roll-ups where legacy processors compete strictly on basis-point pricing.",
        "In closed-loop networks (AmEx/Discover) or BNPL lenders: letting credit underwriting slip during consumer recessions."
      ],
      buffettMungerLens:
        "Berkshire's 1964 American Express investment during the Salad Oil Scandal is one of Buffett's greatest moat lessons: a beloved financial trust network with a share-of-mind toll bridge recovers from temporary balance-sheet shocks and compounds for 60+ years without needing new factories.",
      relatedCaseIds: ["case-amex", "case-apple"],
      relatedModelIds: ["mm-25-toll-bridge", "mm-23-network-effects", "mm-47-capital-light-franchise"],
      primers: [
        {
          title: "Payment Processing Explained: Networks, Issuers & Acquirers",
          author: "Stripe",
          year: "Reference",
          format: "GUIDE",
          takeaway: "Crystal-clear visual map of authorization, clearing, settlement, and exactly who earns every basis point on a card swipe.",
          url: "https://stripe.com/resources/more/payment-processing-explained"
        },
        {
          title: "Interchange Fees 101: How Card Network Economics Work",
          author: "Stripe",
          year: "Reference",
          format: "GUIDE",
          takeaway: "Breaks down interchange, assessment fees, debit vs. credit pricing, and why card-not-present e-commerce costs more.",
          url: "https://stripe.com/resources/more/interchange-fees-101-what-they-are-how-they-work-and-how-to-cut-costs"
        },
        {
          title: "The U.S. Path to Faster Payments (Part I Primer)",
          author: "Federal Reserve System",
          year: "2017",
          format: "PDF",
          takeaway: "Deep Federal Reserve primer on ACH, wire, card rails, and how instant account-to-account payment systems compete with cards.",
          url: "https://www.federalreserve.gov/newsevents/pressreleases/files/US-path-to-faster-payments-pt1-201701.pdf"
        },
        {
          title: "Visa Inc. SEC 10-K Filings (Four-Party Network Business Model)",
          author: "U.S. SEC EDGAR · Visa Inc.",
          year: "Annual Live",
          format: "FILING",
          takeaway: "Read Item 1 and MD&A of Visa's 10-K to see the textbook disclosures on payment volume, cross-border yield, and client incentives.",
          url: "https://www.sec.gov/edgar/browse/?CIK=0001403161"
        }
      ]
    },

    {
      id: "ratings-exchanges",
      code: "SEC 04",
      name: "Credit Rating Agencies, Exchanges & Financial Data",
      category: "financials",
      categoryLabel: "Financials & Insurance",
      gics: "Financials · Capital Markets Infrastructure",
      archetype: "Regulatory Oligopoly / Toll Booth",
      circleSectorId: "sec-payments",
      economics: { opMargin: "45%–65%", opMarginSort: 55, capexLevel: "Asset-Light", capexPct: "2%–5% of sales", capexSort: 1, roic: "40%–90%+ ROIC", roicSort: 60, inflation: "High", inflationSort: 3, primaryMultiple: "P/FCF · EV/EBITDA", omahaVerdict: "Sweet Spot", verdictSort: 3 },
      representativeCompanies: ["Moody's (MCO)", "S&P Global (SPGI)", "CME Group (CME)", "MSCI / ICE"],
      oneLiner:
        "Own the mandatory stamp of approval, index standard, or clearinghouse liquidity pool that global bond, stock, and futures markets cannot function without.",
      howItMakesMoney:
        "When a corporation issues a $1 billion bond, paying Moody's and S&P ~$0.6M–$0.8M for credit ratings lowers the borrower's annual interest rate by 30–50 bps ($3M–$5M saved every single year!). That 5x–10x instant ROI gives the rating duopoly extraordinary pricing power (~3%–5% annual price hikes plus recurring surveillance fees). Similarly, futures exchanges (CME, ICE) lock open interest inside their own clearinghouses, while index providers (MSCI, S&P Dow Jones) collect recurring basis-point royalties on trillions in passive ETFs.",
      keyMetrics: [
        {
          name: "Global Debt Issuance Volume & Refinancing Wall",
          plain: "Rating agencies earn transaction fees on new corporate/structured bonds; multi-year maturity walls provide predictable refinancing waves.",
          benchmark: "Track 4-year forward maturity schedules"
        },
        {
          name: "Recurring vs. Transactional Revenue Mix",
          plain: "Data analytics, surveillance, and index subscriptions stabilize earnings when bond issuance freezes during rate spikes.",
          benchmark: "> 55%–70% recurring is best-in-class"
        },
        {
          name: "Average Daily Volume (ADV) & Rate Per Contract (RPC)",
          plain: "For derivatives exchanges (CME, ICE): contracts traded per day times fee per contract; volatility is actually a tailwind!",
          benchmark: "High ADV during macro rate/commodity swings"
        },
        {
          name: "Assets Benchmarked to Index (AUM)",
          plain: "For MSCI / S&P Indices: trillions of ETF and institutional dollars paying recurring licensing fees.",
          benchmark: "High-margin secular passive investing tailwind"
        },
        {
          name: "Incremental Operating Margin & ROIC",
          plain: "Near-zero physical capital required — returns on tangible capital regularly exceed 50%–100%+.",
          benchmark: "45%–65% operating margin"
        }
      ],
      moatDrivers: [
        "Institutional habit & regulatory embedding: pension funds and bond mandates require Moody's/S&P ratings or MSCI/S&P benchmarks.",
        "Vertical clearinghouse silos (CME/ICE): open futures contracts cannot be offset elsewhere, trapping liquidity in one venue.",
        "Asymmetric value-to-cost: customers save vastly more in borrowing or execution costs than the tiny toll paid to the oligopoly."
      ],
      capitalDestroyers: [
        "Reputational catastrophe from rating toxic structured products AAA (as occurred in 2008 subprime CDOs), inviting litigation and regulatory scrutiny.",
        "Cyclical issuance air-pockets when credit spreads blow out — causing temporary 30%–50% transaction revenue dips (often great entry points if unlevered).",
        "Overpaying for sprawling M&A data acquisitions that dilute return on invested capital."
      ],
      buffettMungerLens:
        "Warren Buffett famously told the 2010 Financial Crisis Inquiry Commission that the single most important decision in evaluating a business is pricing power — and cited Moody's as a textbook natural duopoly where you didn't even need a prayer session before raising prices.",
      relatedCaseIds: ["case-amex", "case-salomon"],
      relatedModelIds: ["mm-25-toll-bridge", "mm-24-pricing-power", "mm-47-capital-light-franchise"],
      primers: [
        {
          title: "Annual Staff Report on Credit Rating Agencies (NRSROs)",
          author: "U.S. SEC · Office of Credit Ratings",
          year: "2025",
          format: "PDF",
          takeaway: "Official SEC market-share breakdown showing the Big Three oligopoly's dominance (~94% of outstanding ratings), business model, and fee structures.",
          url: "https://www.sec.gov/files/2025-ocr-staff-report-compliant-4-24-26.pdf"
        },
        {
          title: "Principles for Financial Market Infrastructures (CPMI-IOSCO)",
          author: "Bank for International Settlements (BIS)",
          year: "Reference",
          format: "GUIDE",
          takeaway: "Global institutional handbook (with full 188-page PDF) on how clearinghouses (CCPs), depositories, and exchanges manage systemic settlement and margin.",
          url: "https://www.bis.org/publications/principles-financial-market-infrastructures"
        },
        {
          title: "Report to the Congress on Credit Ratings",
          author: "Board of Governors of the Federal Reserve",
          year: "2011",
          format: "GUIDE",
          takeaway: "Clear explanation of issuer-pays economics, why institutional bond investors anchor on ratings, and barriers to new rating entrants.",
          url: "https://www.federalreserve.gov/publications/other-reports/credit-ratings-report-201107.htm"
        },
        {
          title: "Moody's Corporation SEC 10-K Filings",
          author: "U.S. SEC EDGAR · Moody's Corp.",
          year: "Annual Live",
          format: "FILING",
          takeaway: "Inspect MIS (Ratings) vs. MA (Analytics) segment margins to see one of the highest-ROIC business models in public markets.",
          url: "https://www.sec.gov/edgar/browse/?CIK=0001059556"
        }
      ]
    },

    /* =====================================================================
       CATEGORY 2: CONSUMER, RETAIL & BRANDS (3)
       ===================================================================== */
    {
      id: "retail-ecommerce",
      code: "SEC 05",
      name: "Retail, Warehouse Clubs & E-Commerce",
      category: "consumer",
      categoryLabel: "Consumer & Retail",
      gics: "Consumer Discretionary / Staples Retail",
      archetype: "Scale Economies Shared",
      circleSectorId: "sec-retail-scale",
      economics: { opMargin: "3%–12%", opMarginSort: 7, capexLevel: "Moderate", capexPct: "2%–6% of sales", capexSort: 2, roic: "15%–30% (Leaders)", roicSort: 22, inflation: "Moderate", inflationSort: 2, primaryMultiple: "P/E · EV/EBIT · FCF", omahaVerdict: "Selective", verdictSort: 2 },
      representativeCompanies: ["Costco (COST)", "Amazon (AMZN)", "Walmart (WMT)", "Home Depot (HD)"],
      oneLiner:
        "A brutal graveyard for average operators — except rare scale monsters that turn inventory faster than they pay suppliers and pass savings back to shoppers.",
      howItMakesMoney:
        "Traditional retail is thin-margin merchandising: buy goods wholesale, mark them up 12%–40%, pay store rent and labor, and turn inventory as fast as possible. Elite retailers unlock two superpowers: (1) Negative Working Capital — selling goods for cash in 20–30 days while paying suppliers in 45–60 days, turning suppliers into a free source of growth capital; and (2) Membership & Ecosystem Profit Pools — Costco caps merchandise markups near 14% and earns ~70% of operating profit from 93%-renewing annual memberships, while Amazon and Walmart layer high-margin retail media advertising and Prime/marketplace fees atop fulfillment scale.",
      keyMetrics: [
        {
          name: "Same-Store Sales (Comps): Traffic vs. Ticket",
          plain: "Sales growth at stores open >1 year, split into customer visits (traffic) and basket size (ticket). Traffic growth is real demand.",
          benchmark: "+3% to +6% steady traffic-led comps"
        },
        {
          name: "Inventory Turnover & Cash Conversion Cycle (CCC)",
          plain: "How many times per year inventory sells out, and how many days cash is tied up. Negative CCC means suppliers fund your growth!",
          benchmark: "Costco ~12x turns; Negative CCC (< 0 days)"
        },
        {
          name: "Gross Margin vs. SG&A Leverage",
          plain: "Whether scale efficiencies lower SG&A % of sales faster than deliberate price cuts lower gross margin.",
          benchmark: "Costco ~11% GM / ~9% SG&A; Home Depot ~33% GM"
        },
        {
          name: "4-Wall ROIC & New Store Payback",
          plain: "Annual store-level cash profit divided by upfront build-out + inventory cost.",
          benchmark: "> 25%–35% cash-on-cash; < 3–4 yr payback"
        },
        {
          name: "Membership Renewal Rate / Private-Label Mix",
          plain: "Loyalty moat strength (Costco renewals, Prime retention) and higher-margin house brands (Kirkland Signature).",
          benchmark: "90%+ renewal rate"
        }
      ],
      moatDrivers: [
        "Scale Economies Shared (Nick Sleep's term): deliberately capping markups so every gain in scale lowers prices, pulling in more volume and widening the gap vs. rivals.",
        "Limited-SKU curation (Costco's ~4,000 SKUs vs. 30,000+ at grocers) giving unmatched bargaining power per vendor.",
        "Dense fulfillment & last-mile logistics networks (Amazon Prime, Home Depot pro distribution) impossible for subscale rivals to match."
      ],
      capitalDestroyers: [
        "Operating lease leverage: fixed 10–15 year store leases turn a -10% drop in foot traffic into bankruptcy (Sears, Bed Bath & Beyond).",
        "Fashion / inventory obsolescence forcing margin-destroying clearance markdowns.",
        "Opening new stores to mask shrinking same-store sales at mature locations."
      ],
      buffettMungerLens:
        "Buffett calls retail brutally tough — 'retailers have to be smart every day' — having learned painful lessons from Hochschild Kohn and Tesco. Yet Charlie Munger called Costco his favorite business in the world (serving on its board for 26 years) because Scale Economies Shared creates a self-reinforcing flywheel.",
      relatedCaseIds: ["case-costco-omission-2000s", "case-nfm", "case-walmart-omission-1990s", "case-tesco-2014"],
      relatedModelIds: ["mm-21-scale-economies-shared", "mm-09-scale-nonlinearity", "mm-32-red-queen"],
      primers: [
        {
          title: "Jeff Bezos's 1997 Amazon Shareholder Letter (Official SEC Filing)",
          author: "Jeff Bezos · Amazon.com (SEC EDGAR)",
          year: "1997",
          format: "FILING",
          takeaway: "The blueprint for modern e-commerce: negative working capital, obsessive customer focus, and maximizing free cash flow per share over GAAP optics.",
          url: "https://www.sec.gov/Archives/edgar/data/1018724/000119312513151836/d511111dex991.htm"
        },
        {
          title: "Competition and Profit in the Supermarket Industry",
          author: "Food Marketing Institute (FMI)",
          year: "Classic",
          format: "PDF",
          takeaway: "Explains the core math of high-turn, 1%–2% net-margin mass merchandising: making a penny 100 times beats a dime 10 times.",
          url: "https://www.fmi.org/docs/facts-figures/competitionandprofit.pdf?sfvrsn=2"
        },
        {
          title: "Food Retailing & Wholesaling: Structural Trends & Concentration",
          author: "USDA Economic Research Service",
          year: "2026",
          format: "DATA",
          takeaway: "Long-term U.S. grocery, warehouse club, and supercenter market share data showing how top chains steadily absorb independent retail.",
          url: "https://www.ers.usda.gov/topics/food-markets-prices/retailing-wholesaling/retail-trends"
        },
        {
          title: "Costco Wholesale SEC 10-K Filings (Membership Fee Economics)",
          author: "U.S. SEC EDGAR · Costco Wholesale",
          year: "Annual Live",
          format: "FILING",
          takeaway: "Compare Membership Fee Revenue directly against Operating Income in Costco's income statement — the purest masterclass in Scale Economies Shared.",
          url: "https://www.sec.gov/edgar/browse/?CIK=0000909832"
        }
      ]
    },

    {
      id: "consumer-staples",
      code: "SEC 06",
      name: "Consumer Staples, CPG & Mindshare Brands",
      category: "consumer",
      categoryLabel: "Consumer & Retail",
      gics: "Consumer Staples",
      archetype: "Pricing-Power Franchise",
      circleSectorId: "sec-consumer-brands",
      economics: { opMargin: "18%–30%", opMarginSort: 24, capexLevel: "Asset-Light", capexPct: "3%–5% of sales", capexSort: 1, roic: "25%–60%+ ROTNA", roicSort: 38, inflation: "High", inflationSort: 3, primaryMultiple: "P/E · P/FCF", omahaVerdict: "Sweet Spot", verdictSort: 3 },
      representativeCompanies: ["Coca-Cola (KO)", "See's Candies (BRK)", "Procter & Gamble (PG)", "Mondelez (MDLZ)"],
      oneLiner:
        "Own daily habitual brands occupying valuable real estate in billions of minds — earning high ROIC with modest factories as long as volume and brand equity stay protected.",
      howItMakesMoney:
        "Consumer Packaged Goods (CPG) companies manufacture low-ticket, repeat-purchase necessities (beverages, snacks, soap, candy) and sell them through retail supermarkets, convenience stores, and away-from-home channels. The secret weapon is Brand Mindshare + Distribution Density: Coca-Cola sells high-margin concentrate syrup (~60% gross margin) to independent bottlers who handle heavy trucks and factories. When consumers refuse to substitute a generic alternative, the brand can raise prices 2%–4% per year while needing minimal incremental tangible capital.",
      keyMetrics: [
        {
          name: "Organic Sales Growth: Volume/Mix vs. Price",
          plain: "Always split top-line growth into unit volume vs. price increases. Rising prices with falling volumes signals brand fatigue!",
          benchmark: "Positive volume + 2%–3% pricing power"
        },
        {
          name: "Gross Margin & Advertising/Marketing % of Sales",
          plain: "Healthy brands defend 50%–65% gross margins while reinvesting 6%–10% of sales into marketing to keep mindshare fresh.",
          benchmark: "Stable/expanding GM without slashing ad spend"
        },
        {
          name: "Private-Label Penetration in Category",
          plain: "Share held by supermarket store brands (Kirkland, Great Value). High private-label share signals weak brand differentiation.",
          benchmark: "< 15% in beverages/confectionery; > 30% danger zone"
        },
        {
          name: "Return on Tangible Net Assets (ROTNA)",
          plain: "Operating profit divided by working capital + net PP&E (excluding acquisition goodwill). Measures true economic franchise power.",
          benchmark: "> 30%–60%+ (See's Candies exceeded 60% pre-tax!)"
        },
        {
          name: "Free Cash Flow Conversion",
          plain: "FCF divided by Net Income. Mature staples should convert 90%–105% of accounting profits into spendable cash.",
          benchmark: "90%–100%+ FCF conversion"
        }
      ],
      moatDrivers: [
        "Habitual emotional trust & social signaling (nobody gives a generic box of discount chocolates on Valentine's Day — Buffett's See's Candies test).",
        "Global cold-chain and retail shelf-space dominance (Coca-Cola's 30+ million retail outlets worldwide).",
        "High-margin concentrate/IP franchising separating brand ownership from capital-heavy bottling/distribution."
      ],
      capitalDestroyers: [
        "Zero-based budgeting (3G / Kraft Heinz mistake): slashing R&D and brand advertising to juice short-term margins while supermarkets crush your brand with private labels.",
        "Overpaying for legacy mature brands with heavy debt, creating massive Goodwill write-downs when consumer tastes shift.",
        "Confusing temporary inflation price hikes with permanent pricing power while unit volumes steadily erode."
      ],
      buffettMungerLens:
        "See's Candies (1972) and Coca-Cola (1988) transformed Warren Buffett from a Ben Graham cigar-butt buyer into the master of economic goodwill. Yet Buffett's candid 2019 Kraft Heinz post-mortem proved that retail shelf power (Costco/Walmart private labels) has eroded weaker packaged-food moats — only true habit franchises survive.",
      relatedCaseIds: ["case-sees-candies", "case-coca-cola", "case-gillette-1989", "case-kraft-heinz-2015"],
      relatedModelIds: ["mm-24-pricing-power", "mm-50-economic-goodwill", "mm-47-capital-light-franchise"],
      primers: [
        {
          title: "1991 Berkshire Letter: Economic Franchises vs. Ordinary Businesses",
          author: "Warren E. Buffett · Berkshire Hathaway",
          year: "1992",
          format: "LETTER",
          takeaway: "Buffett's classic definition of a consumer franchise: needed/desired, no close substitute, and unregulated pricing freedom.",
          url: "https://www.berkshirehathaway.com/letters/1991.html"
        },
        {
          title: "2007 Berkshire Letter: See's Candies — The Dream Business",
          author: "Warren E. Buffett · Berkshire Hathaway",
          year: "2008",
          format: "PDF",
          takeaway: "Exact 35-year numbers on See's Candies ($25M purchase, $1.35B cumulative pre-tax cash produced on just $32M of reinvested capital).",
          url: "https://www.berkshirehathaway.com/letters/2007ltr.pdf"
        },
        {
          title: "The U.S. Food Dollar Series: Value-Chain Margin Breakdown",
          author: "USDA Economic Research Service",
          year: "Annual Live",
          format: "DATA",
          takeaway: "Shows exactly how every $1 spent by U.S. consumers on food divides among farms, CPG food processors, packaging, transport, and retailers.",
          url: "https://www.ers.usda.gov/data-products/food-dollar-series"
        },
        {
          title: "The Coca-Cola Company SEC 10-K Filings (Concentrate Economics)",
          author: "U.S. SEC EDGAR · The Coca-Cola Co.",
          year: "Annual Live",
          format: "FILING",
          takeaway: "Study Item 1 and segment reporting to compare 60%+ gross-margin concentrate sales vs. capital-intensive finished bottling operations.",
          url: "https://www.sec.gov/edgar/browse/?CIK=0000021344"
        }
      ]
    },

    {
      id: "restaurants-qsr",
      code: "SEC 07",
      name: "Restaurants, QSR & Asset-Light Franchising",
      category: "consumer",
      categoryLabel: "Consumer & Retail",
      gics: "Consumer Discretionary · Hotels, Restaurants & Leisure",
      archetype: "Royalty Franchisor",
      circleSectorId: "sec-consumer-brands",
      economics: { opMargin: "45%–80% Franchisor", opMarginSort: 50, capexLevel: "Asset-Light", capexPct: "3%–8% (Franchised)", capexSort: 1, roic: "25%–50%+ ROIC", roicSort: 35, inflation: "High", inflationSort: 3, primaryMultiple: "EV/EBITDA · P/FCF", omahaVerdict: "Sweet Spot", verdictSort: 3 },
      representativeCompanies: ["McDonald's (MCD)", "Chipotle (CMG)", "Domino's Pizza (DPZ)", "Dairy Queen (BRK)"],
      oneLiner:
        "Two totally different animals: capital-light franchisors collect 4%–15% royalties + rent off franchisees' sales, while company-owned chains compound store-level cash returns.",
      howItMakesMoney:
        "Operating a single restaurant is tough: food (~28%–32% of sales) and labor (~28%–32%) consume ~60% of revenue, leaving 12%–22% four-wall store EBITDA. That's why the greatest QSR wealth machines franchise: franchisees put up 100% of the CapEx to build stores and bear food/wage inflation, while the parent franchisor (McDonald's, Domino's, Dairy Queen) collects a top-line royalty (4%–6% of gross sales) — and in McDonald's case, owns the underlying real estate and collects 8%–11% rent too! Result: 45%–85% franchisor operating margins and near-infinite ROIC, provided franchisees stay healthy and profitable.",
      keyMetrics: [
        {
          name: "Average Unit Volume (AUV)",
          plain: "Average annual sales per restaurant location. Higher AUV spreads fixed rent and management costs dramatically.",
          benchmark: "McDonald's ~$3.8M+; Chipotle ~$3.1M+; Chick-fil-A ~$9M"
        },
        {
          name: "Restaurant-Level (4-Wall) Margin & Cash-on-Cash Return",
          plain: "Store operating profit before corporate G&A divided by the cost to open one store. Drives franchisee demand to build more units.",
          benchmark: "18%–25% 4-wall margin; > 30% cash-on-cash ROIC"
        },
        {
          name: "Same-Store Sales (Traffic vs. Menu Price)",
          plain: "Comparable store revenue growth split between guest count (transactions) and average check size.",
          benchmark: "Positive transaction growth beats price-only gains"
        },
        {
          name: "Systemwide Sales Growth & Net Unit Growth",
          plain: "Total sales across both franchised and company-owned stores plus annual % growth in restaurant count.",
          benchmark: "3%–8% annual unit expansion with healthy AUV"
        },
        {
          name: "Franchised Mix % & Franchisee EBITDA Health",
          plain: "Percentage of stores franchised (higher = more asset-light), balanced against franchisee store profitability.",
          benchmark: "McDonald's ~95% franchised; Domino's ~98%"
        }
      ],
      moatDrivers: [
        "National/local advertising scale fund (3%–5% of systemwide sales pooled by franchisees) that independent restaurants can never match.",
        "Real-estate ownership + prime drive-thru / delivery logistics density (McDonald's land bank, Domino's fortressing & supply chain).",
        "Menu simplicity, high throughput speed, and digital loyalty apps locking in habitual convenience."
      ],
      capitalDestroyers: [
        "Squeezing franchisees with excessive fees or unprofitable discounting until franchisees stop building stores or go bankrupt.",
        "Expanding too fast with declining AUVs or taking on heavy debt in company-owned casual dining where wage/food inflation crushes thin margins.",
        "Food-safety scandals or brand drift that permanently breaks customer trust."
      ],
      buffettMungerLens:
        "Berkshire bought International Dairy Queen in 1997 for $585 million precisely for its asset-light royalty model across thousands of franchised stores — earning steady cash streams with minimal parent CapEx while local owner-operators run each neighborhood shop.",
      relatedCaseIds: ["case-sees-candies", "case-coca-cola"],
      relatedModelIds: ["mm-47-capital-light-franchise", "mm-25-toll-bridge", "mm-09-scale-nonlinearity"],
      primers: [
        {
          title: "Food Service Industry & Food-Away-from-Home Market Segments",
          author: "USDA Economic Research Service",
          year: "2026",
          format: "DATA",
          takeaway: "Authoritative structural breakdown of limited-service (QSR) vs. full-service restaurants, consumer spending share, and inflation trends.",
          url: "https://www.ers.usda.gov/topics/food-markets-prices/food-service-industry/market-segments"
        },
        {
          title: "1997 Berkshire Letter: Acquiring International Dairy Queen",
          author: "Warren E. Buffett · Berkshire Hathaway",
          year: "1998",
          format: "LETTER",
          takeaway: "Buffett explains why Berkshire acquired Dairy Queen's ~5,800-store franchise system alongside See's Candies and Coca-Cola.",
          url: "https://www.berkshirehathaway.com/letters/1997.html"
        },
        {
          title: "McDonald's Corporation SEC 10-K Filings (Franchise & Rent Engine)",
          author: "U.S. SEC EDGAR · McDonald's Corp.",
          year: "Annual Live",
          format: "FILING",
          takeaway: "Compare Franchised Restaurant Margins (~83%) vs. Company-Operated Margins (~15%) directly in McDonald's Consolidated Statement of Income.",
          url: "https://www.sec.gov/edgar/browse/?CIK=0000063908"
        },
        {
          title: "Chipotle Mexican Grill SEC 10-K Filings (Company-Owned Unit Economics)",
          author: "U.S. SEC EDGAR · Chipotle",
          year: "Annual Live",
          format: "FILING",
          takeaway: "The gold-standard contrast to franchising: 100% company-owned stores disclosing exact AUV, restaurant-level margin, and store build costs.",
          url: "https://www.sec.gov/edgar/browse/?CIK=0001058090"
        }
      ]
    },

    /* =====================================================================
       CATEGORY 3: TECHNOLOGY & TELECOM (4)
       ===================================================================== */
    {
      id: "semiconductors",
      code: "SEC 08",
      name: "Semiconductors, Fabless Designers & Foundries",
      category: "tech",
      categoryLabel: "Tech & Telecom",
      gics: "Information Technology · Semiconductors",
      archetype: "High-CapEx Tech Bottleneck",
      circleSectorId: "sec-semiconductors",
      economics: { opMargin: "25%–55%", opMarginSort: 38, capexLevel: "Capital-Heavy", capexPct: "4% Fabless / 35% Fab", capexSort: 3, roic: "15%–40% (Cyclical)", roicSort: 26, inflation: "Moderate", inflationSort: 2, primaryMultiple: "Mid-Cycle P/E · EV/FCF", omahaVerdict: "Selective", verdictSort: 2 },
      representativeCompanies: ["TSMC (TSM)", "NVIDIA (NVDA)", "ASML", "Texas Instruments (TXN)"],
      oneLiner:
        "A hyper-specialized global supply chain split into fabless IP designers, monopoly lithography equipment makers, and $20B+ leading-edge foundries — cyclical yet indispensable.",
      howItMakesMoney:
        "Modern chipmaking bifurcated into five distinct economic layers: (1) EDA software & IP blocks (Synopsys, Cadence, ARM — recurring high-margin royalties); (2) Wafer Fab Equipment (ASML's EUV lithography monopoly, Applied Materials, Lam — razor + service aftermarket); (3) Pure-Play Foundries (TSMC — massive $30B+ annual CapEx, winning on transistor density, yield, and trust); (4) Fabless Designers (NVIDIA, AMD, Broadcom, Qualcomm — asset-light 60%–75% gross margins plus CUDA/software lock-in); and (5) Analog / Memory IDMs (Texas Instruments' long-lived 300mm fabs vs. boom-bust DRAM/NAND memory commodities).",
      keyMetrics: [
        {
          name: "Gross Margin & Inventory Days (DIO)",
          plain: "Surging inventory days at chipmakers or distributors is the earliest warning sign of an impending cyclical inventory glut.",
          benchmark: "Fabless 60%–75% GM; Foundry 50%–55%; Analog 60%+"
        },
        {
          name: "CapEx Intensity (CapEx / Revenue)",
          plain: "Separates asset-light designers (< 5% of sales) from leading-edge foundries and memory fabs (30%–45% of sales).",
          benchmark: "Fabless < 5%; Foundry 30%–40%"
        },
        {
          name: "Leading-Edge Node Share & Wafer Yield",
          plain: "Percentage of functional chips per silicon wafer at 3nm/2nm nodes — yield swings make or break foundry profitability.",
          benchmark: "TSMC commands > 85%–90% of leading-edge logic foundry"
        },
        {
          name: "R&D % of Revenue & Software Ecosystem Lock-In",
          plain: "High R&D (15%–25% of sales) acts as a barrier to entry, especially when paired with developer software (NVIDIA CUDA).",
          benchmark: "Software-coupled chips resist commoditization"
        },
        {
          name: "End-Market Cyclical Mix & Customer Concentration",
          plain: "Data center AI, smartphones, automotive, and industrial have different demand cycles; watch single-hyperscaler dependence.",
          benchmark: "Industrial/auto analog has 10–20 yr product lives"
        }
      ],
      moatDrivers: [
        "Physical and scientific monopolies at supply-chain choke points (ASML EUV lithography machines; TSMC leading-edge process yields).",
        "Developer software lock-in (NVIDIA CUDA libraries + networking stack) turning silicon into a switching-cost platform.",
        "Analog & embedded longevity (Texas Instruments): thousands of $0.50 chips designed into cars/factories for 15+ years with negligible customer incentive to re-qualify."
      ],
      capitalDestroyers: [
        "The Semiconductor Capital Cycle: over-building multibillion-dollar fabs at peak memory/chip shortages, bringing capacity online just as demand drops.",
        "Missing a single leading-edge manufacturing node (as Intel experienced at 10nm/7nm), triggering years of market-share collapse.",
        "Severe geopolitical concentration risk (leading-edge logic fabrication heavily concentrated in Taiwan)."
      ],
      buffettMungerLens:
        "Berkshire briefly bought $4.1 billion of TSMC in 2022, praising TSMC as 'one of the best-managed and most important companies in the world' — then sold it within months strictly due to Taiwan geopolitical risk, showing disciplined respect for catastrophic tail risks even on a superb moat.",
      relatedCaseIds: ["case-apple", "case-ibm-2011"],
      relatedModelIds: ["mm-08-bottlenecks", "mm-26-capital-cycle", "mm-32-red-queen"],
      primers: [
        {
          title: "Semiconductors: Fabless, Foundries, Moore's Law & Geopolitics",
          author: "Stanford Emerging Technology Review (SETR)",
          year: "2023",
          format: "PDF",
          takeaway: "Superb Stanford primer explaining the split between fabless designers and foundries, logic vs. memory, Moore's Law limits, and Taiwan supply-chain risk.",
          url: "https://setr.stanford.edu/sites/default/files/2023-11/SETR_web_08_Semiconductors.pdf"
        },
        {
          title: "The Decline of General Purpose Computing & Specialized AI Chips",
          author: "MIT Initiative on the Digital Economy",
          year: "2018",
          format: "PDF",
          takeaway: "Explains the economic physics behind the shift from general-purpose CPUs toward GPUs and domain-specific AI accelerators.",
          url: "https://ide.mit.edu/sites/default/files/publications/SSRN-id3287769.pdf"
        },
        {
          title: "A Vision and Strategy for the National Semiconductor Technology Center",
          author: "U.S. NIST · CHIPS R&D Program",
          year: "2023",
          format: "PDF",
          takeaway: "Maps the full R&D-to-fab semiconductor innovation pipeline, capital costs of modern fabs, and advanced packaging ecosystems.",
          url: "https://www.nist.gov/system/files/documents/2023/04/27/A%20Vision%20and%20Strategy%20for%20the%20NSTC.pdf"
        },
        {
          title: "Semiconductor Supply Chain Trust & Standards Summary",
          author: "U.S. NIST · CHIPS R&D",
          year: "2025",
          format: "PDF",
          takeaway: "Breaks down global interdependence across wafers, design tools, equipment, assembly, testing, and packaging (OSAT).",
          url: "https://nvlpubs.nist.gov/nistpubs/CHIPS/NIST.CHIPS.1400-3.pdf"
        }
      ]
    },

    {
      id: "enterprise-saas",
      code: "SEC 09",
      name: "Enterprise Software, Cloud & Vertical SaaS",
      category: "tech",
      categoryLabel: "Tech & Telecom",
      gics: "Information Technology · Software",
      archetype: "High-Switching-Cost Recurring Software",
      circleSectorId: "sec-enterprise-software",
      economics: { opMargin: "20%–45% (Mature)", opMarginSort: 32, capexLevel: "Asset-Light", capexPct: "2%–6% (Watch SBC)", capexSort: 1, roic: "25%–55% (Ex-M&A)", roicSort: 34, inflation: "High", inflationSort: 3, primaryMultiple: "EV/FCF (ex-SBC) · EV/ARR", omahaVerdict: "Selective", verdictSort: 2 },
      representativeCompanies: ["Microsoft (MSFT)", "Constellation Software (CSU)", "ServiceNow (NOW)", "Salesforce (CRM)"],
      oneLiner:
        "Write mission-critical code once, sell it on recurring subscriptions at 75%–85% gross margins, collect cash upfront as deferred-revenue float — and watch stock-based comp like a hawk.",
      howItMakesMoney:
        "Enterprise SaaS replaces upfront software licenses with annual/multi-year subscriptions (ARR). Because serving one additional enterprise customer costs mostly modest cloud hosting, gross margins sit at 70%–85%. Upfront annual billings create Deferred Revenue (interest-free customer float!). The economics hinge on Customer Acquisition Cost (CAC) vs. Lifetime Value (LTV): great vertical and system-of-record software suffers < 3%–5% annual logo churn while expanding seats and modules inside existing clients (Net Dollar Retention > 110%).",
      keyMetrics: [
        {
          name: "Net Revenue Retention (NRR / NDR)",
          plain: "How much existing customers spend this year vs. last year (including upgrades minus churn). > 100% means growth even with zero new logos.",
          benchmark: "> 110%–120% elite enterprise; > 100% healthy SMB"
        },
        {
          name: "Gross Retention (GRR) & Logo Churn",
          plain: "Pure customer retention BEFORE upsells. Exposes leaky buckets masked by big enterprise expansions.",
          benchmark: "> 90%–95% mission-critical systems of record"
        },
        {
          name: "CAC Payback Period & Magic Number",
          plain: "Months of gross profit needed to recover sales & marketing spend to win a customer.",
          benchmark: "< 12–18 months payback; Magic Number > 0.75"
        },
        {
          name: "Rule of 40 (Revenue Growth % + True FCF Margin %)",
          plain: "Balances growth and profitability — ALWAYS subtract Stock-Based Compensation (SBC) to measure real owner earnings!",
          benchmark: "> 40% including SBC as a real expense"
        },
        {
          name: "Remaining Performance Obligations (RPO) & Deferred Revenue",
          plain: "Contracted future revenue backlog + cash already collected upfront from customers.",
          benchmark: "RPO growing faster than revenue signals strong demand"
        }
      ],
      moatDrivers: [
        "Deep workflow switching costs: ripping out an ERP, EHR, payroll, or niche vertical operating system risks halting the customer's business.",
        "Bundled multi-product suites (Microsoft 365 + Azure) that crush point-solution startups on distribution and IT procurement simplicity.",
        "Disciplined vertical software roll-ups (Constellation Software) buying tiny, sticky mission-critical niches at 20%+ IRR hurdle rates."
      ],
      capitalDestroyers: [
        "Stock-Based Compensation (SBC) illusion: reporting '30% Adjusted FCF Margin' while handing out 15%–20% of revenue in dilutive stock grants.",
        "Growth-at-all-costs sales bloat (36+ month CAC payback) in 'nice-to-have' point tools that get cut first during IT budget freezes.",
        "AI / platform shifts reducing per-seat headcount pricing when software fails to transition to value- or usage-based pricing."
      ],
      buffettMungerLens:
        "Buffett famously admitted missing Microsoft and Google despite seeing their switching costs and customer economics upfront. His sharpest warning on modern software: never accept 'Adjusted EBITDA' that pretends Stock-Based Compensation isn't a real expense — 'If compensation isn't an expense, what is it?'",
      relatedCaseIds: ["case-microsoft-omission-1997", "case-ibm-2011"],
      relatedModelIds: ["mm-22-switching-costs", "mm-41-owner-earnings", "mm-43-float"],
      primers: [
        {
          title: "SaaS Metrics 2.0: Measuring & Improving What Matters",
          author: "David Skok · Matrix Partners (For Entrepreneurs)",
          year: "Classic",
          format: "GUIDE",
          takeaway: "The single most widely read SaaS unit-economics primer ever published: SaaS cash-flow trough, LTV/CAC, churn math, and payback.",
          url: "https://www.forentrepreneurs.com/saas-metrics-2/"
        },
        {
          title: "16 Startup & SaaS Metrics Explained",
          author: "Andreessen Horowitz (a16z)",
          year: "Classic",
          format: "GUIDE",
          takeaway: "Disambiguates bookings vs. revenue, ARR vs. billings, gross vs. contribution margin, cohort retention, and deceptive chart tricks.",
          url: "https://a16z.com/16-startup-metrics/"
        },
        {
          title: "Roadmap: 10 Laws of Cloud Computing",
          author: "Bessemer Venture Partners",
          year: "Classic",
          format: "GUIDE",
          takeaway: "Bessemer's canonical SaaS benchmarks: Efficiency Score, CAC payback, net retention, and multi-product compounding.",
          url: "https://www.bvp.com/atlas/10-laws-of-cloud"
        },
        {
          title: "Ten Lessons from a Decade of Vertical Software Investing",
          author: "Bessemer Venture Partners",
          year: "Reference",
          format: "GUIDE",
          takeaway: "Why industry-specific vertical SaaS (the Constellation Software / Veeva playbook) enjoys far lower churn and embedded payments upside.",
          url: "https://www.bvp.com/atlas/ten-lessons-from-a-decade-of-vertical-software-investing"
        }
      ]
    },

    {
      id: "consumer-internet",
      code: "SEC 10",
      name: "Consumer Internet, Platforms & Digital Advertising",
      category: "tech",
      categoryLabel: "Tech & Telecom",
      gics: "Communication Services / Tech Platforms",
      archetype: "Network-Effect Aggregator",
      circleSectorId: "sec-consumer-ecosystems",
      economics: { opMargin: "28%–45%", opMarginSort: 35, capexLevel: "Moderate", capexPct: "8%–18% (AI CapEx)", capexSort: 2, roic: "25%–50% ROIC", roicSort: 36, inflation: "High", inflationSort: 3, primaryMultiple: "P/FCF · EV/EBIT", omahaVerdict: "Selective", verdictSort: 2 },
      representativeCompanies: ["Alphabet / Google (GOOGL)", "Meta (META)", "Apple (AAPL)", "Airbnb / Booking"],
      oneLiner:
        "Zero marginal distribution cost lets dominant demand aggregators and two-sided marketplaces capture winner-take-most global profit pools — until habit shifts or regulation strikes.",
      howItMakesMoney:
        "Consumer internet platforms monetize attention, intent, or transactions via three engines: (1) Intent & Social Advertising (Google Search, YouTube, Meta — real-time auctions where advertisers bid away surplus for high-ROI conversions); (2) Two-Sided Marketplace Take Rates (Booking, Airbnb, Uber — connecting fragmented supply and demand for a 10%–25% rake); and (3) Integrated Device + Services Ecosystems (Apple — selling indispensable hardware that locks 2+ billion active devices into recurring App Store, iCloud, and search royalties).",
      keyMetrics: [
        {
          name: "DAU / MAU Engagement & Retention Cohorts",
          plain: "Ratio of daily to monthly active users (stickiness) and whether older user cohorts stay active years later.",
          benchmark: "> 50% DAU/MAU for habit social/messaging platforms"
        },
        {
          name: "ARPU (Average Revenue Per User) & Ad Pricing (CPC/CPM)",
          plain: "Revenue monetized per user split by ad impressions and price per click/impression.",
          benchmark: "Rising ad ROI supports higher CPMs over time"
        },
        {
          name: "Gross Merchandise Value (GMV) & Marketplace Take Rate",
          plain: "Total commerce flowing through a marketplace and the % kept as net revenue.",
          benchmark: "10%–20% sustainable rake (too high invites bypass)"
        },
        {
          name: "Installed Base & Services Mix (Ecosystems)",
          plain: "Active devices/accounts plus recurring high-margin services revenue per device (Apple's ~74% Services gross margin).",
          benchmark: "90%+ device retention + growing services ARPU"
        },
        {
          name: "AI & Data-Center CapEx vs. Incremental Return",
          plain: "Big Tech is shifting from asset-light software to $50B–$100B+ annual AI infrastructure CapEx — monitor depreciation and ROIC!",
          benchmark: "Ensure incremental CapEx earns > cost of capital"
        }
      ],
      moatDrivers: [
        "Demand-side Aggregation (Ben Thompson): owning the direct user relationship forces every publisher, merchant, or advertiser to come to you.",
        "Two-sided liquidity & review trust loops (Booking, Airbnb, Uber) where more supply attracts more buyers in a self-reinforcing circle.",
        "Ecosystem lock-in (Apple iOS/iCloud/FaceTime) where users wouldn't give up their smartphone for $10,000."
      ],
      capitalDestroyers: [
        "Disintermediation / multi-homing: when users and suppliers trivially use rival apps simultaneously (ride-sharing price wars, food delivery subsidies).",
        "Antitrust breakup remedies or platform gatekeeper rules (EU DMA, U.S. search/app-store rulings) curbing default distribution deals.",
        "Runaway speculative CapEx ('metaverse' or overbuilt data centers) absorbing years of free cash flow with uncertain payback."
      ],
      buffettMungerLens:
        "Buffett saw GEICO paying Google $10+ per click in the 2000s for near-zero marginal cost and regretted not buying Alphabet — a lesson he finally applied in 2016 by making Apple Berkshire's single largest stock investment ever, treating iPhone as a beloved consumer franchise rather than a tech gadget.",
      relatedCaseIds: ["case-apple", "case-amazon-google-omission-2017"],
      relatedModelIds: ["mm-23-network-effects", "mm-04-feedback-loops", "mm-22-switching-costs"],
      primers: [
        {
          title: "Aggregation Theory: How the Internet Reshapes Moats",
          author: "Ben Thompson · Stratechery",
          year: "2015",
          format: "GUIDE",
          takeaway: "One of the most influential strategy essays of the 21st century: why controlling consumer demand beats controlling physical supply online.",
          url: "https://stratechery.com/2015/aggregation-theory/"
        },
        {
          title: "The Network Effects Manual: 16 Different Network Effects",
          author: "NFX",
          year: "Reference",
          format: "GUIDE",
          takeaway: "Taxonomizes direct, two-sided, data, tech-performance, and social network effects — plus how to tell real moats from viral fads.",
          url: "https://www.nfx.com/post/network-effects-manual"
        },
        {
          title: "The Marketplace Glossary: GMV, Take Rate, Liquidity & Rake",
          author: "Andreessen Horowitz (a16z)",
          year: "Reference",
          format: "GUIDE",
          takeaway: "Concise field manual of every marketplace metric — supply concentration, leakage, liquidity, cohort retention, and payback.",
          url: "https://a16z.com/the-marketplace-glossary/"
        },
        {
          title: "2018 Berkshire Letter & Apple Ecosystem Lens",
          author: "Warren E. Buffett · Berkshire Hathaway",
          year: "2019",
          format: "PDF",
          takeaway: "Shows Berkshire's framing of Apple's buyback compounding and consumer ecosystem alongside traditional Omaha franchises.",
          url: "https://www.berkshirehathaway.com/letters/2018ltr.pdf"
        }
      ]
    },

    {
      id: "telecom-towers",
      code: "SEC 11",
      name: "Telecom Carriers, Cell Towers & Fiber Infrastructure",
      category: "tech",
      categoryLabel: "Tech & Telecom",
      gics: "Communication Services / Infrastructure REITs",
      archetype: "Capital-Heavy Utility vs. Tower Landlord",
      circleSectorId: "sec-utilities",
      economics: { opMargin: "18% Carrier / 45% Tower", opMarginSort: 28, capexLevel: "Capital-Heavy", capexPct: "15%–22% Carriers", capexSort: 3, roic: "7% Carrier / 15% Tower", roicSort: 10, inflation: "Moderate", inflationSort: 2, primaryMultiple: "EV/EBITDA · P/AFFO", omahaVerdict: "Selective", verdictSort: 2 },
      representativeCompanies: ["American Tower (AMT)", "T-Mobile (TMUS)", "Verizon (VZ)", "Crown Castle (CCI)"],
      oneLiner:
        "Wireless carriers are locked in a brutal spectrum-and-5G CapEx treadmill — while the cell-tower landlords they rent space from earn 40%+ ROIC per tower.",
      howItMakesMoney:
        "Contrast the two halves of connectivity: Wireless Carriers (Verizon, AT&T, T-Mobile) sell monthly postpaid subscriptions (ARPU) and must spend tens of billions on government spectrum auctions plus 3G → 4G → 5G → 6G upgrades just to keep subscribers from churning. By contrast, Tower REITs (American Tower, SBA) own steel masts on long-term ground leases and rent antenna slots to 2–3 carriers on the SAME tower. Tenant #1 covers operating costs (~40% gross margin); Tenant #2 and Tenant #3 drop at ~85%–90% incremental margin with built-in 3% annual rent escalators!",
      keyMetrics: [
        {
          name: "Postpaid Phone Churn & ARPU (Carriers)",
          plain: "Monthly % of subscribers canceling plus Average Revenue Per User. Tiny 10 bps churn swings move billions in enterprise value.",
          benchmark: "< 0.90% monthly postpaid churn is best-in-class"
        },
        {
          name: "CapEx + Spectrum / Revenue (Carriers)",
          plain: "True capital intensity of staying competitive — always add periodic multi-billion spectrum auction outlays to annual CapEx!",
          benchmark: "15%–22%+ of revenue (capital-heavy)"
        },
        {
          name: "Tenancy Ratio (Towers)",
          plain: "Average number of wireless carrier tenants per tower. Moving from 1.5 to 2.5 tenants multiplies tower ROIC.",
          benchmark: "> 2.0–2.5 tenants per macro tower"
        },
        {
          name: "Organic Tenant Billings Growth & Escalators (Towers)",
          plain: "Same-tower annual rent growth from fixed escalators (~3% U.S.) plus amendment upgrades minus carrier churn.",
          benchmark: "4%–6% steady organic billings growth"
        },
        {
          name: "Net Debt / EBITDA",
          plain: "Both carriers and towers use heavy debt; rising interest rates immediately punish over-levered balance sheets.",
          benchmark: "Carriers < 2.5x–3.0x; Towers < 5.0x"
        }
      ],
      moatDrivers: [
        "Zoning NIMBY barriers & local exclusivity: nobody wants a second giant cell tower built next door, protecting existing macro tower sites.",
        "Multi-tenant colocation operating leverage (towers) and regional fiber-to-the-home last-mile monopolies.",
        "3-player national wireless oligopoly scale (where spectrum depth determines network speed and unit cost per gigabyte)."
      ],
      capitalDestroyers: [
        "Overbidding in government spectrum auctions or acquiring unrelated media conglomerates (AT&T's disastrous Time Warner / DirecTV deals).",
        "Carrier consolidation (e.g., Sprint merging into T-Mobile) eliminating a redundant antenna lease on overlapping towers.",
        "Over-leveraging floating-rate debt on long-lived infrastructure assets."
      ],
      buffettMungerLens:
        "A textbook Buffett 'picks and shovels' contrast: carriers face Charlie Munger's Red Queen Effect (running faster on CapEx just to stand still in ARPU), whereas well-financed tower and fiber landlords earn toll-like inflation-indexed rents from every upgrade cycle.",
      relatedCaseIds: ["case-bhe", "case-airlines-paramount-2020"],
      relatedModelIds: ["mm-32-red-queen", "mm-25-toll-bridge", "mm-29-great-good-gruesome"],
      primers: [
        {
          title: "2024 Communications Marketplace Report",
          author: "Federal Communications Commission (FCC)",
          year: "2024",
          format: "PDF",
          takeaway: "Comprehensive U.S. federal report covering wireless carrier market shares, spectrum holdings, ARPU, CapEx, broadband fiber, and satellite competition.",
          url: "https://docs.fcc.gov/public/attachments/FCC-24-136A1_Rcd.pdf"
        },
        {
          title: "Telecommunications & Cell Tower REITs Sector Guide",
          author: "Nareit",
          year: "2026",
          format: "GUIDE",
          takeaway: "Plain-English primer on how tower, fiber, and small-cell REITs lease digital infrastructure to carriers under long-term escalators.",
          url: "https://www.reit.com/what-reit/reit-sectors/telecommunications"
        },
        {
          title: "Tower REITs: Real Estate Housing the Digital Economy",
          author: "Nareit Research",
          year: "Reference",
          format: "GUIDE",
          takeaway: "Explains macro-tower unit economics, colocation tenancy ratios, 5G densification, and why tower margins dwarf carrier margins.",
          url: "https://www.reit.com/data-research/research/sponsored-research/tower-reits-important-part-digital-economy"
        },
        {
          title: "Annual Wireless Industry Survey Summary",
          author: "CTIA",
          year: "2024",
          format: "PDF",
          takeaway: "Multi-decade dataset of U.S. mobile data growth, annual wireless capital expenditures ($30B+/yr), cell sites, and subscriber economics.",
          url: "https://api.ctia.org/wp-content/uploads/2024/08/2024_CTIA-Survey-Summary-and-Background.pdf"
        }
      ]
    },

    /* =====================================================================
       CATEGORY 4: INDUSTRIALS, ENERGY & TRANSPORT (4)
       ===================================================================== */
    {
      id: "railroads",
      code: "SEC 12",
      name: "Class I Freight Railroads & Intermodal Logistics",
      category: "industrials",
      categoryLabel: "Industrials & Energy",
      gics: "Industrials · Rail Transportation",
      archetype: "Irreplaceable Physical Toll-Bridge",
      circleSectorId: "sec-railroads",
      economics: { opMargin: "35%–42% (58–65 OR)", opMarginSort: 39, capexLevel: "Capital-Heavy", capexPct: "16%–20% of sales", capexSort: 3, roic: "12%–16% ROIC", roicSort: 14, inflation: "High", inflationSort: 3, primaryMultiple: "P/E · EV/EBITDA · FCF", omahaVerdict: "Sweet Spot", verdictSort: 3 },
      representativeCompanies: ["BNSF Railway (BRK)", "Union Pacific (UNP)", "Canadian National (CNI)", "CSX"],
      oneLiner:
        "Six regional North American freight monopolies owning 140,000 miles of irreplaceable steel track — moving a ton of freight ~500 miles on one gallon of diesel.",
      howItMakesMoney:
        "North American Class I railroads operate regional duopolies (West: BNSF & Union Pacific; East: CSX & Norfolk Southern; Canada: CN & CPKC). Because steel wheels on steel rail have ~4x lower rolling resistance than rubber tires on asphalt, railroads are 3x–4x more fuel-efficient than long-haul trucking for bulk goods (grain, coal, chemicals, lumber, autos) and long-distance intermodal containers. Customers with rail sidings have almost no economical substitute — enabling steady inflation-plus pricing power — though railroads must continually reinvest ~16%–20% of revenue back into track, ties, bridges, and locomotives.",
      keyMetrics: [
        {
          name: "Operating Ratio (OR)",
          plain: "Operating Expenses divided by Revenue (inverse of operating margin). Lower is better: 60% OR = 40% operating margin!",
          benchmark: "58%–65% elite Class I performance"
        },
        {
          name: "Revenue Ton-Miles (RTM) & Revenue per Carload (RPU)",
          plain: "True freight volume moved times pricing yield; separate core price hikes from fuel surcharge pass-throughs.",
          benchmark: "Core pricing consistently +1% to +2% above rail inflation"
        },
        {
          name: "Train Velocity, Dwell Time & Carload Volume",
          plain: "Operational fluidity metrics: faster trains and shorter rail-yard dwell times free up locomotives and raise capacity without CapEx.",
          benchmark: "Rising velocity + falling terminal dwell"
        },
        {
          name: "CapEx / Revenue & Depreciation Gap",
          plain: "Railroads are Buffett's textbook example where Maintenance CapEx EXCEEDS accounting Depreciation due to inflation on steel and ties.",
          benchmark: "16%–20% of revenue; always use real CapEx, not D&A"
        },
        {
          name: "Return on Invested Capital (ROIC) vs. Regulatory Cap",
          plain: "Surface Transportation Board monitors 'Revenue Adequacy' to ensure railroads earn cost of capital without gouging captive shippers.",
          benchmark: "12%–16% durable through-cycle ROIC"
        }
      ],
      moatDrivers: [
        "Absolute physical impossibility of rebuilding 32,500 miles of right-of-way across cities, rivers, and farmland (replacement cost > $100B+ per major rail).",
        "Physics-driven 4x fuel and labor efficiency advantage over long-haul highway trucking.",
        "Regional duopoly structure granting inflation-resistant pricing power across North American industrial supply chains."
      ],
      capitalDestroyers: [
        "Over-cutting maintenance, crews, and safety under aggressive short-term 'Precision Scheduled Railroading' (PSR), triggering derailments, service meltdowns, and regulatory backlash.",
        "Secular decline in thermal coal carloads (historically ultra-profitable bulk freight) requiring steady replacement with intermodal and industrial traffic.",
        "Confusing accounting depreciation with true maintenance CapEx when estimating free cash flow."
      ],
      buffettMungerLens:
        "Berkshire paid $26.5 billion (equity) / $44B enterprise value for BNSF in 2009 — Buffett's 'all-in wager on the economic future of the United States.' He classifies BNSF as a 'Good' (not 'Great') business: it requires massive perpetual CapEx, but earns dependable, regulated-resistant high returns on that capital for a century.",
      relatedCaseIds: ["case-bnsf"],
      relatedModelIds: ["mm-25-toll-bridge", "mm-29-great-good-gruesome", "mm-41-owner-earnings"],
      primers: [
        {
          title: "Railroad 101: Freight Railroads Fact Sheet",
          author: "Association of American Railroads (AAR)",
          year: "2020",
          format: "PDF",
          takeaway: "Concise official primer on the North American Class I freight network, fuel efficiency physics, private track CapEx, and commodity mix.",
          url: "https://www.aar.org/wp-content/uploads/2020/08/AAR-Railroad-101-Freight-Railroads-Fact-Sheet.pdf"
        },
        {
          title: "2010 Berkshire Letter: BNSF Railway Economics & Capital-Intensive Moats",
          author: "Warren E. Buffett · Berkshire Hathaway",
          year: "2011",
          format: "PDF",
          takeaway: "Buffett breaks down BNSF's 4x fuel edge over trucks, replacement cost barriers, and why true maintenance CapEx exceeds depreciation.",
          url: "https://www.berkshirehathaway.com/letters/2010ltr.pdf"
        },
        {
          title: "2009 Berkshire Letter: Acquiring BNSF & Century-Long Infrastructure",
          author: "Warren E. Buffett · Berkshire Hathaway",
          year: "2010",
          format: "PDF",
          takeaway: "Buffett's rationale for Berkshire's largest acquisition ever and how regulated/infrastructure cash flows balance insurance volatility.",
          url: "https://www.berkshirehathaway.com/letters/2009ltr.pdf"
        },
        {
          title: "Surface Transportation Board: Class I Railroad Economic Data",
          author: "U.S. Surface Transportation Board (STB)",
          year: "Quarterly Live",
          format: "DATA",
          takeaway: "Official federal regulator portal publishing Class I revenue adequacy, operating income, cost of capital, and freight statistics.",
          url: "https://www.stb.gov/reports-data/economic-data/"
        }
      ]
    },

    {
      id: "utilities-grids",
      code: "SEC 13",
      name: "Regulated Electric & Gas Utilities & Grid Infrastructure",
      category: "industrials",
      categoryLabel: "Industrials & Energy",
      gics: "Utilities",
      archetype: "Regulated Rate-Base Compounder",
      circleSectorId: "sec-utilities",
      economics: { opMargin: "18%–26%", opMarginSort: 22, capexLevel: "Capital-Heavy", capexPct: "25%–40% of sales", capexSort: 3, roic: "9%–10.5% Allowed ROE", roicSort: 10, inflation: "Moderate", inflationSort: 2, primaryMultiple: "P/E · Rate Base · Yield", omahaVerdict: "Sweet Spot", verdictSort: 3 },
      representativeCompanies: ["Berkshire Hathaway Energy (BHE)", "NextEra Energy (NEE)", "Duke Energy (DUK)", "Southern Co. (SO)"],
      oneLiner:
        "A government-granted local monopoly: invest billions in transmission lines and power plants, and state regulators let you earn a predictable ~9%–10% ROE on your growing Rate Base.",
      howItMakesMoney:
        "Regulated electric and gas utilities operate under the 'Regulatory Compact': because stringing duplicate power lines down every street would be absurd, states grant one utility an exclusive franchise. In return, Public Utility Commissions (PUCs) cap customer rates using the formula: Allowed Revenue = Operating/Fuel Costs + Depreciation + (Rate Base × Allowed Return on Capital). Therefore, a utility's earnings grow almost strictly in proportion to its Rate Base (net utility plant in service)! Fuel costs usually pass directly through to ratepayers, insulating operating profits from commodity spikes.",
      keyMetrics: [
        {
          name: "Rate Base Growth Rate",
          plain: "Annual % expansion of net regulated grid/generation assets approved by commissions — the #1 driver of utility EPS compounding.",
          benchmark: "6%–9% annual rate-base growth"
        },
        {
          name: "Allowed ROE & Equity Layer",
          plain: "Regulator-approved Return on Equity (typically 9.2%–10.5%) applied to the equity share (~50%) of the rate base.",
          benchmark: "9.5%–10.5% ROE in constructive states"
        },
        {
          name: "Regulatory Jurisdiction Quality & Rate Lag",
          plain: "Whether state commissions approve timely cost recovery (forward test years, riders) vs. hostile multi-year rate-case delays.",
          benchmark: "Constructive commissions (e.g., FL, IA, Southeast)"
        },
        {
          name: "FFO / Total Debt (Credit Cushion)",
          plain: "Utilities run negative free cash flow during heavy grid buildouts and rely constantly on debt/equity markets; investment-grade credit is vital.",
          benchmark: "FFO/Debt > 14%–16% to protect A-/BBB+ rating"
        },
        {
          name: "Customer Bill Affordability & Wildfire / Storm Liability",
          plain: "Low electricity rates keep regulators happy; high wildfire states (CA, OR, HI) carry massive inverse-condemnation legal risk.",
          benchmark: "Below-national-average retail ¢/kWh rates"
        }
      ],
      moatDrivers: [
        "Statutory local geographic monopoly over essential electricity transmission, substations, and distribution poles.",
        "Decade-long secular load tailwinds from data-center electrification, EVs, and grid modernization expanding the rate base.",
        "Retaining 100% of earnings inside a fortress parent (Berkshire Hathaway Energy pays zero dividends) avoids dilutive share issuances."
      ],
      capitalDestroyers: [
        "Catastrophic wildfire liability (PG&E bankruptcy, PacifiCorp lawsuits) where regulators/courts force utilities to absorb billions in climate losses.",
        "Nuclear or mega-project construction cost overruns (Vogtle) that commissions refuse to include in rate base ('disallowed prudence').",
        "Issuing high-dividend payouts while simultaneously issuing new equity at low multiples to fund grid CapEx."
      ],
      buffettMungerLens:
        "Buffett called Berkshire Hathaway Energy one of Berkshire's 'Four Giants' — an ideal home to deploy tens of billions of retained earnings at ~10% returns. Yet in his 2023 letter, he issued a blunt warning: rising wildfire liability and hostile regulatory rulings in certain Western states broke the historic regulatory compact in those jurisdictions.",
      relatedCaseIds: ["case-bhe"],
      relatedModelIds: ["mm-29-great-good-gruesome", "mm-42-roiic", "mm-53-second-order-thinking"],
      primers: [
        {
          title: "Electricity Regulation in the U.S.: A Complete Guide",
          author: "Jim Lazar · Regulatory Assistance Project (RAP)",
          year: "2nd Ed.",
          format: "PDF",
          takeaway: "Widely regarded as the single best plain-English textbook on utility rate-making, Rate Base math, allowed ROE, PUCs, and cost-of-service formulas.",
          url: "https://www.raponline.org/wp-content/uploads/2023/09/rap-lazar-electricity-regulation-US-june-2016.pdf"
        },
        {
          title: "2024 Energy Markets Primer",
          author: "Federal Energy Regulatory Commission (FERC)",
          year: "2024",
          format: "PDF",
          takeaway: "Official U.S. federal guide to wholesale electricity markets (PJM, ERCOT, CAISO), interstate transmission, capacity auctions, and reliability.",
          url: "https://www.ferc.gov/sites/default/files/2024-01/24_Energy-Markets-Primer_0117_DIGITAL_0.pdf"
        },
        {
          title: "Electricity Explained: Generation, Delivery & Pricing",
          author: "U.S. Energy Information Administration (EIA)",
          year: "Live Guide",
          format: "GUIDE",
          takeaway: "Visual breakdown of U.S. power generation mix (natural gas, nuclear, wind, solar, coal), transmission losses, and retail tariff structure.",
          url: "https://www.eia.gov/energyexplained/electricity/"
        },
        {
          title: "2011 Berkshire Letter: Capital-Intensive Regulated Utilities",
          author: "Warren E. Buffett · Berkshire Hathaway",
          year: "2012",
          format: "PDF",
          takeaway: "Buffett explains how Berkshire Hathaway Energy reinvests massive cash flow into regulated grids while keeping rates low for customers.",
          url: "https://www.berkshirehathaway.com/letters/2011ltr.pdf"
        }
      ]
    },

    {
      id: "oil-gas-refining",
      code: "SEC 14",
      name: "Oil, Natural Gas, Pipelines & Refining",
      category: "industrials",
      categoryLabel: "Industrials & Energy",
      gics: "Energy",
      archetype: "Cyclical Commodity / Cost-Curve Player",
      circleSectorId: "sec-energy",
      economics: { opMargin: "10%–28% (Cyclical)", opMarginSort: 18, capexLevel: "Capital-Heavy", capexPct: "15%–30% of cash flow", capexSort: 3, roic: "8%–16% Mid-Cycle", roicSort: 12, inflation: "High", inflationSort: 3, primaryMultiple: "EV/EBITDAX · FCF Yield", omahaVerdict: "Selective", verdictSort: 2 },
      representativeCompanies: ["ExxonMobil (XOM)", "Chevron (CVX)", "Occidental Petroleum (OXY)", "Enterprise Products (EPD)"],
      oneLiner:
        "Three distinct worlds: Upstream drillers live and die on the global cost curve, Midstream pipelines act as fee-based toll roads, and Downstream refiners earn the Crack Spread.",
      howItMakesMoney:
        "Never lump all energy companies together. (1) Upstream (E&P) explores and pumps crude oil and natural gas; wells naturally deplete 15%–40%/yr (shale depletes fast!), so profits depend on low breakeven $/barrel costs and disciplined reinvestment. (2) Midstream owns pipelines, storage, and export terminals collecting fee-based volume tolls (often take-or-pay contracts) with far less oil-price exposure. (3) Downstream Refiners buy crude oil and crack it into gasoline, diesel, and jet fuel, profiting on the refining margin ('3-2-1 Crack Spread') — often thriving when crude prices dip. Integrated Supermajors (Exxon, Chevron) combine all three plus petrochemicals to dampen cycles.",
      keyMetrics: [
        {
          name: "Full-Cycle Breakeven Price ($/bbl WTI/Brent)",
          plain: "Crude oil price needed to cover operating costs, maintenance drilling to hold production flat, AND base dividends.",
          benchmark: "< $40–$50/bbl WTI for tier-1 Permian / Guyana assets"
        },
        {
          name: "Proved Reserves, Reserve Life (R/P) & Replacement Ratio",
          plain: "Years of economically recoverable oil/gas in the ground and whether new discoveries replace annual production.",
          benchmark: "> 10–12 years R/P; > 100% replacement at low F&D cost"
        },
        {
          name: "Finding & Development (F&D) Cost + Lifting Cost ($/BOE)",
          plain: "All-in cost to discover, drill, and pump one Barrel of Oil Equivalent — determines who survives $45 oil.",
          benchmark: "Lowest quartile of global cost curve"
        },
        {
          name: "3-2-1 Crack Spread & Utilization (Refiners)",
          plain: "Spread between 3 barrels of crude input and 2 barrels gasoline + 1 barrel diesel output.",
          benchmark: "Watch refinery complexity & access to discounted heavy crude"
        },
        {
          name: "Reinvestment Rate & Debt-to-Cash-Flow at Mid-Cycle Oil",
          plain: "Modern disciplined E&Ps spend < 50% of cash flow on CapEx and return surplus cash via buybacks/dividends instead of chasing volume.",
          benchmark: "Net Debt / EBITDA < 1.0x at $60 oil"
        }
      ],
      moatDrivers: [
        "Geology as moat: low-cost, contiguous tier-1 acreage (Permian Basin, Guyana deepwater) sitting permanently at the bottom of the global cost curve.",
        "Irreplaceable regulated/permitted pipeline rights-of-way and Gulf Coast LNG/NGL export terminals (Midstream).",
        "Counter-cyclical capital discipline: keeping a fortress balance sheet to acquire distressed reserves at market troughs."
      ],
      capitalDestroyers: [
        "Borrowing heavily to buy reserves or expand drilling when oil sits at $100+ (Buffett's own candid 2008 ConocoPhillips error).",
        "Ignoring natural decline rates — shale wells look flush with EBITDA while burning all operating cash on replacement drilling.",
        "High-cost offshore or oil-sands projects stranded whenever OPEC+ floods supply."
      ],
      buffettMungerLens:
        "Buffett's energy history spans both triumph (buying PetroChina in 2002 at 3x earnings for an 8x return) and humility (buying ConocoPhillips near peak 2008 oil). His current Chevron and Occidental/OxyChem stakes emphasize low-cost U.S. Permian basins, cash-return discipline, and rock-solid balance sheets.",
      relatedCaseIds: ["case-petrochina-2002", "case-conocophillips-2008", "case-alleghany-oxy"],
      relatedModelIds: ["mm-26-capital-cycle", "mm-06-equilibrium", "mm-02-margin-of-safety"],
      primers: [
        {
          title: "Oil and Petroleum Products Explained",
          author: "U.S. Energy Information Administration (EIA)",
          year: "Live Guide",
          format: "GUIDE",
          takeaway: "Clear visual primer on crude grades (WTI vs. Brent, sweet vs. sour), global production, OPEC dynamics, and price formation.",
          url: "https://www.eia.gov/energyexplained/oil-and-petroleum-products/"
        },
        {
          title: "Refining Crude Oil Explained: Crack Spreads & Downstream",
          author: "U.S. Energy Information Administration (EIA)",
          year: "Live Guide",
          format: "GUIDE",
          takeaway: "Explains distillation, catalytic cracking, refinery complexity, and how a 42-gallon barrel yields gasoline, diesel, and jet fuel.",
          url: "https://www.eia.gov/energyexplained/oil-and-petroleum-products/refining-crude-oil.php"
        },
        {
          title: "Natural Gas Explained: Production, Pipelines & LNG",
          author: "U.S. Energy Information Administration (EIA)",
          year: "Live Guide",
          format: "GUIDE",
          takeaway: "Breaks down shale gas, midstream gathering and interstate pipelines, underground storage seasonality, and liquefied natural gas (LNG) exports.",
          url: "https://www.eia.gov/energyexplained/natural-gas/"
        },
        {
          title: "2024 Energy Markets Primer (Crude, Gas & Interstate Pipelines)",
          author: "Federal Energy Regulatory Commission (FERC)",
          year: "2024",
          format: "PDF",
          takeaway: "Detailed regulatory & market-structure handbook covering Henry Hub pricing, pipeline tariff rates, and physical energy hedging.",
          url: "https://www.ferc.gov/sites/default/files/2024-01/24_Energy-Markets-Primer_0117_DIGITAL_0.pdf"
        }
      ]
    },

    {
      id: "aerospace-defense-airlines",
      code: "SEC 15",
      name: "Aerospace, Defense Contractors & Commercial Airlines",
      category: "industrials",
      categoryLabel: "Industrials & Energy",
      gics: "Industrials · Aerospace, Defense & Airlines",
      archetype: "Aftermarket Razor-Blade vs. Airline Trap",
      circleSectorId: "sec-airlines-auto",
      economics: { opMargin: "6% Airline / 35% Parts", opMarginSort: 16, capexLevel: "Capital-Heavy", capexPct: "12% Airline / 4% Parts", capexSort: 3, roic: "5% Airline / 25% Parts", roicSort: 11, inflation: "Vulnerable", inflationSort: 1, primaryMultiple: "EV/EBITDAR · EV/EBITDA", omahaVerdict: "Too Hard", verdictSort: 1 },
      representativeCompanies: ["GE Aerospace (GE)", "TransDigm (TDG)", "Lockheed Martin (LMT)", "Delta / Southwest"],
      oneLiner:
        "Commercial airlines are Buffett's classic capital graveyard — while sole-source aircraft engine & FAA-certified aftermarket parts makers enjoy 30-year razor-and-blade monopolies.",
      howItMakesMoney:
        "Aviation exposes the sharpest moat divide in capitalism. Commercial Airlines sell a perishable commodity seat with massive fixed aircraft leases, union labor, and volatile jet fuel; across a century, cumulative global airline profits barely covered cost of capital. Upstream, however, Engine & Component Makers (GE Aerospace, Safran, TransDigm) sell jet engines or proprietary FAA-certified valves at low upfront margin — then collect 50%–70%+ gross margin on mandatory replacement parts and overhauls over a 25–30 year aircraft lifespan! Meanwhile, Prime Defense Contractors (Lockheed, RTX, Northrop) operate in a single-buyer oligopoly with multi-decade sovereign backlogs.",
      keyMetrics: [
        {
          name: "Aftermarket Revenue Share & Installed Fleet Age (Aerospace)",
          plain: "High-margin recurring spare parts & maintenance revenue driven by flight hours — far more profitable than selling new OEM planes.",
          benchmark: "> 50% aftermarket mix (TransDigm > 75% of EBITDA)"
        },
        {
          name: "Book-to-Bill Ratio & Funded Backlog (Defense)",
          plain: "New orders received divided by revenue billed; > 1.0x signals growing multi-year visibility.",
          benchmark: "> 1.05x Book-to-Bill; 2–3+ years revenue in backlog"
        },
        {
          name: "Cost-Plus vs. Fixed-Price Contract Mix (Defense)",
          plain: "Cost-plus reimburses R&D inflation safely; fixed-price development contracts can trigger massive write-offs when inflation spikes.",
          benchmark: "Cost-plus for new R&D; fixed-price only for mature production"
        },
        {
          name: "RASM vs. CASM-ex & Load Factor (Airlines)",
          plain: "Revenue per Available Seat Mile minus Cost per Available Seat Mile (excluding fuel) — measures razor-thin seat spread.",
          benchmark: "Load factor > 83%; watch debt + lease leverage"
        },
        {
          name: "Program Certification & Sole-Source Share",
          plain: "FAA safety certification takes years and millions, preventing airlines from swapping certified proprietary parts for cheap knockoffs.",
          benchmark: "> 75% proprietary / sole-source parts"
        }
      ],
      moatDrivers: [
        "FAA & DoD safety certification barriers: once a jet engine or hydraulic valve is certified on an Airbus/Boeing platform, it stays locked in for 30+ years.",
        "Razor-and-blade aftermarket economics: an aircraft engine generates 3x–4x its initial purchase price in high-margin maintenance over its life.",
        "Classified security clearances and sovereign national-security incumbency in defense programs."
      ],
      capitalDestroyers: [
        "Commercial airline fixed-cost leverage + price-war seat dumping whenever macro shocks (2001, 2008, 2020) freeze travel.",
        "Signing fixed-price defense development contracts on untested hardware during supply-chain inflation.",
        "Overpaying for aerospace OEM suppliers right before a global aviation halt (Buffett's candid $10B Precision Castparts write-down)."
      ],
      buffettMungerLens:
        "Buffett famously joked in his 2007 letter that 'if a farsighted capitalist had been present at Kitty Hawk, he would have done his successors a huge favor by shooting Orville down.' Even after buying the Big 4 U.S. airlines in 2016, COVID-19 forced Berkshire to exit at a loss in 2020 — confirming airlines' brutal downside convexity.",
      relatedCaseIds: ["case-usair-1989", "case-airlines-paramount-2020", "case-pcc-writedown-2016", "case-flightsafety-netjets-1996"],
      relatedModelIds: ["mm-29-great-good-gruesome", "mm-22-switching-costs", "mm-51-inversion"],
      primers: [
        {
          title: "Defense Primer: U.S. Defense Industrial Base (CRS IF10548)",
          author: "Congressional Research Service (CRS)",
          year: "2021",
          format: "PDF",
          takeaway: "Concise nonpartisan primer explaining the Pentagon procurement cycle, prime contractors vs. sub-tier suppliers, and defense market concentration.",
          url: "https://www.everycrsreport.com/files/2021-01-22_IF10548_958a8ef84cbac56215f89256a0cd8cf09dc2da5e.pdf"
        },
        {
          title: "Airline Management & Aviation Economics (MIT 16.75J Lecture Notes)",
          author: "MIT OpenCourseWare · Aero/Astro Dept.",
          year: "Course",
          format: "GUIDE",
          takeaway: "Full MIT graduate lecture notes decoding RASM, CASM, yield management, hub-and-spoke networks, fleet financing, and airline cyclicality.",
          url: "https://ocw.mit.edu/courses/16-75j-airline-management-spring-2006/pages/lecture-notes/"
        },
        {
          title: "Economic Performance of the Airline Industry (ROIC vs. WACC)",
          author: "International Air Transport Association (IATA)",
          year: "Report",
          format: "PDF",
          takeaway: "Empirical industry study showing why airlines historically earn below WACC while airports, GDS software, and engine/OEM suppliers capture the profit pool.",
          url: "https://www.iata.org/contentassets/f88f0ceb28b64b7e9b46de44b917b98f/iata-economic-performance-of-the-industry-end-year-2018-report.pdf"
        },
        {
          title: "FAA Aerospace Forecasts & 2007 Buffett Airline Capital-Trap Essay",
          author: "Federal Aviation Administration (FAA)",
          year: "Annual Live",
          format: "DATA",
          takeaway: "Official 20-year U.S. commercial traffic, fleet growth, and passenger enplanement projections driving OEM & aftermarket demand.",
          url: "https://www.faa.gov/data_research/aviation/aerospace_forecasts"
        }
      ]
    },

    /* =====================================================================
       CATEGORY 5: HEALTHCARE, REAL ESTATE & MATERIALS (3)
       ===================================================================== */
    {
      id: "pharma-biotech-medtech",
      code: "SEC 16",
      name: "Pharmaceuticals, Biotechnology & MedTech Devices",
      category: "real-assets",
      categoryLabel: "Healthcare, Real Estate & Materials",
      gics: "Health Care",
      archetype: "Patent-Protected R&D / Switching-Cost Devices",
      circleSectorId: "sec-healthcare-biotech",
      economics: { opMargin: "25%–40% (Big Pharma)", opMarginSort: 30, capexLevel: "Moderate", capexPct: "15%–22% R&D Spend", capexSort: 2, roic: "12%–22% (Cliff Risk)", roicSort: 16, inflation: "Moderate", inflationSort: 2, primaryMultiple: "rNPV Pipeline · P/E", omahaVerdict: "Too Hard", verdictSort: 1 },
      representativeCompanies: ["Eli Lilly (LLY)", "Johnson & Johnson (JNJ)", "Intuitive Surgical (ISRG)", "Novo Nordisk (NVO)"],
      oneLiner:
        "High-margin patent monopolies with ~90% clinical failure rates and looming patent cliffs — contrasted with MedTech surgical platforms that compound via surgeon training and consumables.",
      howItMakesMoney:
        "Biopharma invests ~$1B–$2.5B (risk-adjusted) over 10–12 years moving molecules through Preclinical → Phase I (safety) → Phase II (efficacy proof) → Phase III (large pivotal trial) → FDA Approval. Only ~10% of drugs entering Phase I ever reach patients! Winners enjoy 80%–90% gross margins and temporary legal monopoly protection (~10–14 effective commercial years) before Loss of Exclusivity (LOE) lets generics slash prices by 80%–90%. By contrast, MedTech leaders (Intuitive Surgical's da Vinci robots, orthopedic implants, cardiac valves) iterate continuously with zero sharp patent cliff, locking hospitals into multi-year razor-and-blade procedure consumables.",
      keyMetrics: [
        {
          name: "Loss of Exclusivity (LOE) Patent Cliff Schedule",
          plain: "Percentage of current drug revenue losing patent protection in the next 5 years — the #1 valuation overhang in Big Pharma.",
          benchmark: "< 20%–25% of revenue facing 5-yr LOE without pipeline backfill"
        },
        {
          name: "Clinical Pipeline Phase Transition Probabilities (PoS)",
          plain: "Historical likelihood of reaching FDA approval: Phase I (~10%), Phase II (~15%–25%), Phase III (~55%–65%), NDA/BLA (~85%+).",
          benchmark: "Value pipelines via risk-adjusted rNPV, never peak sales alone"
        },
        {
          name: "Gross-to-Net (GTN) Pricing Spread & PBM Rebates",
          plain: "Gap between list price and actual net price received after insurer / Pharmacy Benefit Manager (PBM) rebates.",
          benchmark: "Watch net price erosion vs. prescription volume growth"
        },
        {
          name: "Procedure Volume & Consumables Mix (MedTech)",
          plain: "For surgical robotics and device makers: installed base times procedures/year times disposable instruments per surgery.",
          benchmark: "> 70% recurring consumables/service revenue (ISRG ~80%+)"
        },
        {
          name: "R&D Productivity & External M&A Replacement Cost",
          plain: "Whether internal R&D generates NPV > cost or forces pharma giants to pay huge M&A premiums for biotechs.",
          benchmark: "Track 10-yr R&D + acquired IP vs. incremental sales"
        }
      ],
      moatDrivers: [
        "Regulatory patent exclusivity & biologic manufacturing complexity (biosimilars erode prices much slower than small-molecule pill generics).",
        "Surgeon muscle-memory switching costs and hospital capital-equipment ecosystems (MedTech razor-and-blade platforms).",
        "Global clinical-trial execution scale and commercial salesforces able to launch blockbusters across 100+ countries."
      ],
      capitalDestroyers: [
        "Binary Phase II/III clinical-trial failure wiping out 70%–90% of a single-asset biotech's equity value overnight.",
        "Desperate debt-funded mega-acquisitions to plug an upcoming patent cliff (destroying billions in goodwill).",
        "Regulatory drug-price negotiation (IRA Medicare pricing) or unexpected post-launch safety recalls."
      ],
      buffettMungerLens:
        "Buffett places single-drug clinical biotech squarely in his 'Too Hard' pile because predicting Phase III biology lies outside his Circle of Competence. When Berkshire briefly invested in Big Pharma in 2020, Buffett deliberately bought a diversified basket (AbbVie, Merck, Bristol-Myers) rather than betting on one molecule.",
      relatedCaseIds: ["case-apple"],
      relatedModelIds: ["mm-52-circle-of-competence", "mm-14-base-rates", "mm-16-asymmetry-fat-tails"],
      primers: [
        {
          title: "The Drug Development Process (5-Step Official Guide)",
          author: "U.S. Food & Drug Administration (FDA)",
          year: "Reference",
          format: "GUIDE",
          takeaway: "Authoritative FDA walkthrough of Discovery, Preclinical, Clinical Phases I–III, NDA/BLA Review, and Post-Market Safety Monitoring.",
          url: "https://www.fda.gov/patients/learn-about-drug-and-device-approvals/drug-development-process"
        },
        {
          title: "Understanding Drug Development: A Primer on the FDA & Clinical Trials",
          author: "NIH · PubMed Central (Open Access)",
          year: "2021",
          format: "GUIDE",
          takeaway: "Peer-reviewed open-access primer explaining IND applications, PDUFA review timelines, orphan drug exclusivity, and breakthrough designations.",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8344772/"
        },
        {
          title: "Regulatory Knowledge Guide for Small Molecules & Commercialization",
          author: "National Institutes of Health (NIH SEED)",
          year: "2024",
          format: "PDF",
          takeaway: "Practical step-by-step roadmap of chemistry/manufacturing controls (CMC), patents, clinical milestones, and payer reimbursement.",
          url: "https://seed.nih.gov/sites/default/files/2024-03/Regulatory-Knowledge-Guide-for-Small-Molecules.pdf"
        },
        {
          title: "Medical Devices Regulatory & 510(k) / PMA Overview",
          author: "U.S. Food & Drug Administration (FDA)",
          year: "Reference",
          format: "GUIDE",
          takeaway: "Explains Class I/II/III medical devices and why 510(k) incremental clearance gives MedTech companies smoother, less binary product cycles than pharma.",
          url: "https://www.fda.gov/medical-devices"
        }
      ]
    },

    {
      id: "real-estate-reits",
      code: "SEC 17",
      name: "Real Estate, REITs & Homebuilders",
      category: "real-assets",
      categoryLabel: "Healthcare, Real Estate & Materials",
      gics: "Real Estate / Homebuilding",
      archetype: "Yielding Hard Assets / Cyclical Builders",
      circleSectorId: "sec-homebuilding",
      economics: { opMargin: "35%–55% NOI Margin", opMarginSort: 42, capexLevel: "Capital-Heavy", capexPct: "High (Asset CapEx)", capexSort: 3, roic: "7%–12% (NVR 30%+)", roicSort: 9, inflation: "High", inflationSort: 3, primaryMultiple: "P/AFFO · Implied Cap Rate", omahaVerdict: "Selective", verdictSort: 2 },
      representativeCompanies: ["Prologis (PLD)", "Public Storage (PSA)", "Clayton Homes (BRK)", "NVR / D.R. Horton"],
      oneLiner:
        "Never use GAAP P/E for REITs — measure AFFO, Cap Rates, and Spread over Cost of Capital. For homebuilders, land-option discipline separates 30%-ROE compounders from bust cycles.",
      howItMakesMoney:
        "Real Estate Investment Trusts (REITs) own income-producing properties (warehouses, apartments, self-storage, retail, data centers) and pay zero corporate income tax as long as they distribute at least 90% of taxable income as dividends. Because real estate accounting depreciates buildings that actually appreciate or hold value, GAAP Net Income severely understates cash earnings — investors add back real-estate depreciation to get Funds From Operations (FFO) and subtract maintenance CapEx to get Adjusted FFO (AFFO). Separately, Homebuilders buy/option land, construct houses, and turn inventory — where asset-light option models (NVR) vastly outperform speculative land-bankers.",
      keyMetrics: [
        {
          name: "FFO & AFFO Per Share (REITs)",
          plain: "Funds From Operations (Net Income + Real Estate D&A - Gains on Sales) and AFFO (minus recurring maintenance CapEx & leasing commissions).",
          benchmark: "Value REITs on P/AFFO and AFFO payout ratio (< 80%)"
        },
        {
          name: "Capitalization Rate (Cap Rate) & NAV",
          plain: "Property Net Operating Income (NOI) divided by property value. Compare implied Cap Rate against 10-Yr Treasury yields and private market sales.",
          benchmark: "Healthy development yields > 150–250 bps above Cap Rate"
        },
        {
          name: "Same-Store NOI Growth & Occupancy (REITs)",
          plain: "Organic rent growth minus property taxes/insurance/maintenance on properties owned > 1 year.",
          benchmark: "+3% to +5% SS-NOI; > 93%–96% occupancy"
        },
        {
          name: "Debt Maturity Ladder & Fixed-Rate %",
          plain: "Real estate uses heavy leverage; staggered, fixed-rate, unsecured debt avoids refinancing ruin during rate spikes.",
          benchmark: "Net Debt/EBITDA < 5.5x; > 85% fixed-rate debt"
        },
        {
          name: "Optioned Lots % & Inventory Turnover (Homebuilders)",
          plain: "Controlling land via small non-recourse options instead of owning raw land outright boosts ROE and prevents 2008-style land write-downs.",
          benchmark: "NVR ~100% optioned; D.R. Horton ~75%+ optioned"
        }
      ],
      moatDrivers: [
        "Irreplaceable infill location scarcity & zoning limits (last-mile logistics near major ports/cities, prime self-storage).",
        "Cost-of-capital flywheel: REITs trading above Net Asset Value (NAV) can issue shares accretively to buy properties at positive spreads.",
        "Vertical integration + land-option discipline (Berkshire's Clayton Homes in manufactured housing; NVR's asset-light build-to-order model)."
      ],
      capitalDestroyers: [
        "Short-term floating-rate debt refinancing into higher interest rates while occupancy falls (the post-2022 Class B/C Office collapse).",
        "Confusing gross FFO with true AFFO when properties (especially offices & malls) require massive tenant-improvement (TI) CapEx every lease renewal.",
        "Speculative raw land banking on borrowed money right before mortgage rates jump."
      ],
      buffettMungerLens:
        "Berkshire's 2003 acquisition of Clayton Homes proved Buffett's housing principle: vertical integration plus conservative, keep-on-your-own-books mortgage underwriting survives housing busts that bankrupt Wall Street securitizers. On commercial real estate, Munger repeatedly warned against over-levered office buildings with hidden CapEx.",
      relatedCaseIds: ["case-clayton-homes-2003"],
      relatedModelIds: ["mm-05-leverage-fulcrum", "mm-41-owner-earnings", "mm-26-capital-cycle"],
      primers: [
        {
          title: "The Updated Investor's Guide to REITs",
          author: "Nareit",
          year: "Reference",
          format: "PDF",
          takeaway: "Canonical institutional primer on REIT structure, the 90% payout rule, FFO vs. AFFO, Cap Rates, NAV, and property sector differences.",
          url: "https://www.reit.com/sites/default/files/media/PDFs/UpdatedInvestorsGuideToREITs.pdf"
        },
        {
          title: "REIT Basics: Tax Structure, Sectors & Income Mechanics",
          author: "Nareit",
          year: "Live Guide",
          format: "GUIDE",
          takeaway: "Clear beginner-to-pro overview of equity vs. mortgage REITs (mREITs), lease lengths, and inflation-hedging characteristics.",
          url: "https://www.reit.com/what-reit/reit-basics"
        },
        {
          title: "The State of the Nation's Housing 2026",
          author: "Joint Center for Housing Studies · Harvard University",
          year: "2026",
          format: "PDF",
          takeaway: "America's premier annual housing primer analyzing household formation, structural supply shortage, mortgage rates, builder margins, and rental markets.",
          url: "https://www.jchs.harvard.edu/sites/default/files/reports/files/Harvard_JCHS_The_State_of_the_Nations_Housing_2026_0.pdf"
        },
        {
          title: "2003 Berkshire Letter: Clayton Homes & U.S. Census Housing Data",
          author: "Warren E. Buffett · Berkshire Hathaway",
          year: "2004",
          format: "PDF",
          takeaway: "Buffett explains why manufactured housing economics and disciplined portfolio lending made Clayton Homes a decades-long Berkshire compounding engine.",
          url: "https://www.berkshirehathaway.com/letters/2003ltr.pdf"
        }
      ]
    },

    {
      id: "materials-chemicals-mining",
      code: "SEC 18",
      name: "Basic Materials, Specialty Chemicals & Mining",
      category: "real-assets",
      categoryLabel: "Healthcare, Real Estate & Materials",
      gics: "Materials",
      archetype: "Cost-Curve Commodity vs. Specialty Niche",
      circleSectorId: "sec-energy",
      economics: { opMargin: "12%–26% (Spec > Bulk)", opMarginSort: 19, capexLevel: "Capital-Heavy", capexPct: "10%–18% of sales", capexSort: 3, roic: "9%–18% Mid-Cycle", roicSort: 13, inflation: "High", inflationSort: 3, primaryMultiple: "Mid-Cycle EV/EBITDA", omahaVerdict: "Selective", verdictSort: 2 },
      representativeCompanies: ["Linde (LIN)", "Sherwin-Williams (SHW)", "Freeport-McMoRan (FCX)", "Lubrizol (BRK)"],
      oneLiner:
        "Raw mining & commodity chemicals obey the iron law of the global cost curve — while industrial gases, aggregates, and specialty additives hide some of the widest moats in industry.",
      howItMakesMoney:
        "Materials split sharply into two worlds. (1) Commodity Miners & Bulk Chemicals (copper, iron ore, steel, ethylene) sell identical molecules at world spot prices: long-run prices gravitate toward the marginal (highest-cost) producer's cash cost, so only 1st-quartile low-cost mines/plants earn excess returns across cycles. (2) Specialty Materials & Industrial Gases (Linde, Air Products, Vulcan Materials aggregates, Sherwin-Williams coatings, Berkshire's Lubrizol): their product is a tiny 1%–3% of the customer's cost yet essential to performance — or too heavy to haul > 30 miles (crushed rock/industrial gases piped on-site under 15-year take-or-pay contracts) — creating local monopolies with steady pricing power!",
      keyMetrics: [
        {
          name: "All-In Sustaining Cost (AISC) & Global Cost-Curve Quartile",
          plain: "True total cost per ton/pound/ounce to mine and sustain reserves. Being in the 1st (lowest-cost) quartile guarantees survival in busts.",
          benchmark: "1st or 2nd quartile of global industry cost curve"
        },
        {
          name: "Feedstock Spread & Capacity Utilization (Chemicals)",
          plain: "Gap between raw feedstock (natural gas/ethane/naphtha) and output price; profits surge above 88%–90% plant utilization.",
          benchmark: "U.S. natural-gas ethane advantage vs. European naphtha"
        },
        {
          name: "Take-or-Pay Contract Backlog & Density (Industrial Gases)",
          plain: "On-site plants piped directly into refineries/fabs on 15–20 year inflation-indexed contracts with energy pass-throughs.",
          benchmark: "Linde/Air Liquide ~25%–28% operating margin, low cyclicality"
        },
        {
          name: "Local Quarry Permits & Freight-to-Value Ratio (Aggregates)",
          plain: "Crushed stone costs ~$15–$20/ton, so trucking > 35 miles doubles the price — granting permitted local quarries quiet pricing power.",
          benchmark: "Consistent +5% to +8% annual pricing power"
        },
        {
          name: "Mid-Cycle EV/EBITDA (Beware Peak-Earnings Low P/E!)",
          plain: "Cyclical miners look 'cheap' at 5x P/E at peak prices (sell signal!) and 'expensive' at 30x P/E at trough losses (often buy signal!).",
          benchmark: "Normalize earnings over a full 7–10 year cycle"
        }
      ],
      moatDrivers: [
        "Geographic / physical transport barriers: local aggregate quarries (NIMBY zoning) and dense regional industrial-gas pipeline networks.",
        "Mission-critical specialty formulations (Lubrizol engine additives, aerospace coatings) representing tiny cost share with huge failure penalty.",
        "World-class tier-1 ore bodies (high-grade copper/iron ore in stable jurisdictions) sitting far below marginal global production costs."
      ],
      capitalDestroyers: [
        "Buying cyclicals at 'low 6x P/E' right at peak commodity prices — the classic value-investor cyclical trap.",
        "Pro-cyclical M&A: buying mines or chemical rivals with debt at the top of a supercycle, then taking massive write-offs at the trough.",
        "Resource nationalism, permitting revocation, and environmental remediation liabilities."
      ],
      buffettMungerLens:
        "Berkshire's $9 billion purchase of Lubrizol (2011) and ISCAR Metalworking (2006) shows how Buffett invests in materials/industrials: avoid pure commodity price-takers and own proprietary specialty formulations and consumables where customers care deeply about reliability, not saving 3% on price.",
      relatedCaseIds: ["case-iscar-2006", "case-alleghany-oxy", "case-silver-1997"],
      relatedModelIds: ["mm-26-capital-cycle", "mm-08-bottlenecks", "mm-24-pricing-power"],
      primers: [
        {
          title: "Guide to the Business of Chemistry (Basic vs. Specialty Chemicals)",
          author: "American Chemistry Council (ACC)",
          year: "2023",
          format: "PDF",
          takeaway: "Definitive industry primer segmenting basic petrochemicals, specialty formulations, ag-chemicals, feedstock economics, and global trade flows.",
          url: "https://www.americanchemistry.com/content/download/14468/file/2023-Guide-to-the-Business-of-Chemistry.pdf"
        },
        {
          title: "Mineral Commodity Summaries 2026 (90+ Metals & Industrial Minerals)",
          author: "U.S. Geological Survey (USGS)",
          year: "2026",
          format: "PDF",
          takeaway: "The indispensable reference almanac of global production, reserves, prices, and supply concentration for copper, lithium, iron ore, gold, and aggregates.",
          url: "https://pubs.usgs.gov/periodicals/mcs2026/mcs2026.pdf"
        },
        {
          title: "Commodity Markets Outlook (April 2026)",
          author: "World Bank Group",
          year: "2026",
          format: "PDF",
          takeaway: "Global macroeconomic primer analyzing energy, base metals, fertilizers, and historical commodity supercycle boom-bust mechanics.",
          url: "https://thedocs.worldbank.org/en/doc/f3138644a1e8e2bb631399ae11d6c408-0050012026/original/CMO-April-2026.pdf"
        },
        {
          title: "Sector-Specific Multiples & Valuing Cyclical Commodity Firms",
          author: "Prof. Aswath Damodaran · NYU Stern",
          year: "Reference",
          format: "PDF",
          takeaway: "Explains why standard P/E misleads on cyclicals and how to normalize margins and value reserve-based commodity companies.",
          url: "https://pages.stern.nyu.edu/~adamodar/pdfiles/val3ed/c20.pdf"
        }
      ]
    }
  ]
};
