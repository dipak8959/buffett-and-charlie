/* ==========================================================================
   The Buffett & Munger Archive — v23 Mastery Frontiers Dataset
   1. 12 Interactive Forensic Accounting & "Inversion" Red-Flag Drills
   2. 4 Historical Mr. Market -50% Drawdown Stress-Test Scenarios
   3. 10-Point CEO Letter & Proxy Lie-Detector + Fisher 15-Point Scuttlebutt Kit
   ========================================================================== */

window.ARCHIVE_FORENSICS = [
  {
    id: "fr-01-sbc-fcf",
    num: 1,
    codeName: "Filing Alpha · Enterprise Cloud Co.",
    category: "Cash Flow Mirage",
    reportedHeadline: "Reported 'Adjusted Free Cash Flow' surged +48% to $620M on $2.4B revenue—management celebrates 26% FCF margin.",
    context: "Inspect these five 10-K disclosures and select the EXACT red-flag lines exposing why true Owner Earnings are far lower than management's headline.",
    clues: [
      { id: "c1", label: "Cash Flow Statement", text: "Operating Cash Flow of $690M includes a $495M non-cash add-back for Stock-Based Compensation (20.6% of revenue).", isRedFlag: true, reason: "Buffett warns: if stock compensation isn't an expense, what is it? Treating $495M of real equity dilution as 'free' cash inflates true FCF by nearly 4×." },
      { id: "c2", label: "Balance Sheet", text: "Cash and short-term U.S. Treasuries stand at $1.4B with zero short-term debt maturities until 2029.", isRedFlag: false, reason: "Clean balance-sheet liquidity is a healthy safety buffer, not an accounting red flag." },
      { id: "c3", label: "Share Count Footnote", text: "Company spent $380M on 'share repurchases' this year, yet diluted share count still rose +2.8% year-over-year.", isRedFlag: true, reason: "Buybacks that merely mop up executive stock issuance don't return capital to owners—they convert a hidden share expense into a real cash outflow." },
      { id: "c4", label: "Deferred Revenue", text: "Annual enterprise subscriptions are billed upfront, creating $810M of deferred revenue liability.", isRedFlag: false, reason: "Upfront customer billing in SaaS is normal negative working capital, provided churn stays low." },
      { id: "c5", label: "GAAP Income Statement", text: "GAAP Operating Income was -$145M (loss), while management's press release excluded SBC, payroll taxes on SBC, and 'cloud migration costs.'", isRedFlag: true, reason: "Chronic GAAP losses paired with aggressive non-GAAP exclusions reveal a business subsidizing margins with shareholder equity." }
    ],
    realArchetype: "High-SBC Enterprise Software Mirage (2021–2024 Cohort)",
    whatHappened: "Once growth slowed from 40% to 15%, investors stopped valuing companies on 'Adjusted FCF' excluding SBC. True Owner Earnings (GAAP FCF minus SBC) were barely breakeven, triggering 60–75% valuation resets.",
    buffettQuote: "If options aren't a form of compensation, what are they? If compensation isn't an expense, what is it? And if expenses shouldn't go into the calculation of earnings, where in the world should they go?",
    inversionRule: "Always subtract 100% of Stock-Based Compensation from Operating Cash Flow when calculating Owner Earnings—or dilute future per-share value accordingly.",
    relatedLetterId: "brk-letter-1998"
  },
  {
    id: "fr-02-channel-stuffing",
    num: 2,
    codeName: "Filing Bravo · Consumer Appliances Corp.",
    category: "Revenue Recognition",
    reportedHeadline: "Q4 revenue beat Wall Street estimates by 6%, capping a 12th straight quarter of 'predictable' 14% EPS growth.",
    context: "Spot the classic revenue pull-forward / channel-stuffing clues buried inside the year-end filing.",
    clues: [
      { id: "c1", label: "Working Capital Ratio", text: "Annual revenue rose +11%, while Accounts Receivable surged +39% (Days Sales Outstanding jumped from 44 to 58 days).", isRedFlag: true, reason: "When receivables grow 3× faster than revenue, customers aren't paying—often because goods were shoved onto distributors at quarter-end with extended payment terms." },
      { id: "c2", label: "Footnote 2 · Revenue Policy", text: "In Q4, company began offering select distributors 'bill-and-hold' agreements with 180-day return privileges and special December volume discounts.", isRedFlag: true, reason: "Bill-and-hold sales paired with generous return rights pull next year's revenue into this quarter to hit executive bonus targets." },
      { id: "c3", label: "Depreciation Schedule", text: "Manufacturing equipment is depreciated straight-line over 10–12 years, unchanged from the prior five fiscal years.", isRedFlag: false, reason: "Consistent, conservative straight-line depreciation is standard industrial practice." },
      { id: "c4", label: "Cash Flow Divergence", text: "GAAP Net Income rose +14% to $210M, but Cash Flow from Operations fell -31% to $112M.", isRedFlag: true, reason: "Sustained divergence where paper earnings rise while operating cash flow drops is the #1 quantitative tell of fictitious or pulled-forward revenue." },
      { id: "c5", label: "Dividend History", text: "Quarterly cash dividend remained unchanged at $0.35 per share.", isRedFlag: false, reason: "Holding a dividend steady is neutral on its own." }
    ],
    realArchetype: "Sunbeam ('Chainsaw Al' Dunlap, 1997–1998) & Classic Channel Stuffers",
    whatHappened: "Sunbeam stuffed outdoor grills into distributors' warehouses in winter with bill-and-hold promises to manufacture fake turnaround growth. When real spring demand vanished, earnings collapsed, accounting fraud was exposed, and Sunbeam filed for bankruptcy.",
    buffettQuote: "When management always 'makes the numbers,' they will eventually be tempted to make up the numbers.",
    inversionRule: "Always track the ratio of Operating Cash Flow to Net Income and compare Accounts Receivable growth against Revenue growth over 3–5 years.",
    relatedLetterId: "brk-letter-2002"
  },
  {
    id: "fr-03-serial-onetime",
    num: 3,
    codeName: "Filing Charlie · Industrial Conglomerate Inc.",
    category: "Chronic 'One-Time' Charges",
    reportedHeadline: "Management highlights 18% 'Core Adjusted Operating Margin'—excluding $1.9B of 'non-recurring restructuring & integration charges.'",
    context: "Identify the red flags proving that 'non-recurring' expenses are actually recurring costs of doing business.",
    clues: [
      { id: "c1", label: "5-Year Footnote Audit", text: "Company recorded 'non-recurring restructuring charges' in 9 of the past 10 fiscal years totaling $6.4B—nearly 40% of cumulative GAAP Net Income.", isRedFlag: true, reason: "An expense that recurs 9 out of 10 years is not one-time—it is an ordinary, painful cost of operating a weak business." },
      { id: "c2", label: "Inventory Reserve", text: "Inventory turns improved modestly from 5.2× to 5.5× across core factory plants.", isRedFlag: false, reason: "Steadily improving inventory turnover is a healthy operational sign." },
      { id: "c3", label: "Executive Proxy (DEF 14A)", text: "CEO and CFO annual cash bonuses are tied 100% to 'Adjusted Non-GAAP EPS'—explicitly excluding all restructuring and asset write-downs.", isRedFlag: true, reason: "Munger's #1 bias (Incentive-Caused Bias): if management's bonus ignores restructuring charges, they have every incentive to dump regular expenses into the 'restructuring' bucket." },
      { id: "c4", label: "Retained Earnings Check", text: "Despite reporting $12B in cumulative 'Adjusted Earnings' over 7 years, GAAP Retained Earnings on the balance sheet grew by only $2.1B (with minimal dividends).", isRedFlag: true, reason: "The balance sheet never lies for long: if adjusted profits never show up in retained earnings, cash, or reduced debt, the earnings were imaginary." },
      { id: "c5", label: "Geographic Mix", text: "North America represents 62% of revenue and Europe 38%.", isRedFlag: false, reason: "Standard geographic revenue disclosure." }
    ],
    realArchetype: "Serial Restructurers (Legacy Industrials, Kodak, IBM / GE Era)",
    whatHappened: "Companies that repeatedly bury ordinary obsolescence and layoff costs inside 'one-time' buckets steadily destroy real book value while executives collect full bonuses on fantasy 'Adjusted EPS.'",
    buffettQuote: "Management that tells you restructuring charges are 'one-time' every single year is either fooling itself or trying to fool you.",
    inversionRule: "Compare 5-year cumulative 'Adjusted Net Income' against actual change in Retained Earnings + Dividends + Net Buybacks. Any huge gap means fake earnings.",
    relatedLetterId: "brk-letter-2015"
  },
  {
    id: "fr-04-rollup-goodwill",
    num: 4,
    codeName: "Filing Delta · Specialty Pharma Roll-Up",
    category: "Acquisition Mirage",
    reportedHeadline: "Revenue quintupled in 4 years and 'Cash EPS' compounded at +42%/yr through 35 bolt-on acquisitions.",
    context: "Spot the forensic clues showing this rapid 'growth machine' is actually a debt-fueled roll-up illusion.",
    clues: [
      { id: "c1", label: "Organic Growth Disclosure", text: "Buried in MD&A: organic volume growth across existing products was -4%, with >95% of revenue growth coming from acquired drugs and aggressive price hikes.", isRedFlag: true, reason: "When organic volume is shrinking, a roll-up must keep borrowing to buy bigger targets just to keep the EPS treadmill moving." },
      { id: "c2", label: "Balance Sheet Composition", text: "Goodwill & Acquired Intangibles represent 82% of Total Assets ($34B), funded by $30B of long-term debt—leaving Tangible Book Value at -$19B.", isRedFlag: true, reason: "Massive negative tangible equity plus towering debt means zero margin of safety the moment credit markets tighten or regulators challenge pricing." },
      { id: "c3", label: "R&D Intensity", text: "R&D spending was slashed from 16% of acquired revenue down to 2.8% immediately after every buyout to boost short-term EBITDA.", isRedFlag: true, reason: "Slashing future product pipelines manufactures temporary cash flow by cannibalizing the company's long-term future." },
      { id: "c4", label: "Tax Jurisdiction", text: "Company maintains manufacturing sites in both Canada and Ireland.", isRedFlag: false, reason: "Operating factories in multiple countries is common for multinational firms." },
      { id: "c5", label: "Auditor Opinion", text: "Annual financial statements were audited by a Big Four accounting firm.", isRedFlag: false, reason: "Nearly every major blowup (Enron, WorldCom, Valeant, Wirecard) had clean audit opinions right up until collapse—never outsource thinking to an audit stamp." }
    ],
    realArchetype: "Valeant Pharmaceuticals (2011–2016) — Munger called it 'a sewer'",
    whatHappened: "Once political scrutiny and specialty-pharmacy revelations halted Valeant's drug-price hikes and acquisition spigot, the $30B debt wall crushed equity holders—the stock fell >95% from $262 to ~$8.",
    buffettQuote: "Charlie and I have seen dozens of chain-letter roll-ups where management uses high-multiple stock or cheap debt to buy earnings. They always end badly.",
    inversionRule: "Separate organic revenue growth from acquired growth, check Goodwill as a % of Assets, and verify whether R&D/maintenance was starved to juice short-term EPS.",
    relatedLetterId: "brk-letter-2016"
  },
  {
    id: "fr-05-insurance-float",
    num: 5,
    codeName: "Filing Echo · Fast-Growth Casualty Insurer",
    category: "Under-Reserved Float",
    reportedHeadline: "Premiums written jumped +55% in two years as the insurer undercut legacy rivals by 15% to rapidly capture market share.",
    context: "Insurance is Berkshire's core competence—spot the lethal underwriting red flags inside this insurer's footnotes.",
    clues: [
      { id: "c1", label: "Loss Reserve Development Table", text: "For 4 consecutive years, prior-year loss reserves had to be revised UPWARD (adverse development), proving initial claims estimates were systematically too low.", isRedFlag: true, reason: "Repeated adverse reserve development is the #1 warning sign in insurance: past reported 'profits' were illusory because real claims hadn't been reserved." },
      { id: "c2", label: "Combined Ratio & Growth", text: "Management aggressively expanded long-tail commercial liability policies during a 'soft' pricing market while industry rivals were pulling back.", isRedFlag: true, reason: "In insurance, anyone can double volume overnight simply by writing dumb policies too cheaply—claims won't arrive for 5 years, masking losses today." },
      { id: "c3", label: "Investment Portfolio Yield", text: "Fixed-income portfolio holds short-duration U.S. Treasuries yielding 4.4%.", isRedFlag: false, reason: "Holding conservative short-term Treasuries against insurance float is Buffett's gold standard." },
      { id: "c4", label: "Underwriting Incentives", text: "Regional underwriters receive bonuses strictly on gross premium volume written, with zero clawback for future loss ratios.", isRedFlag: true, reason: "Paying underwriters for volume instead of underwriting profit guarantees catastrophic adverse selection." },
      { id: "c5", label: "Catastrophe Reinsurance", text: "Company purchases excess-of-loss catastrophe coverage from AA-rated reinsurers.", isRedFlag: false, reason: "Capping tail hurricane/earthquake exposure with well-capitalized reinsurers is prudent risk management." }
    ],
    realArchetype: "GEICO (1975 Near-Collapse) & General Re Pre-Buffett Cleanup",
    whatHappened: "GEICO nearly went bankrupt in 1975 after slashing underwriting standards to grow policies while under-reserving claims—until Jack Byrne took over, shrank policies drastically, raised rates, and restored reserve integrity (creating Buffett's 1976 rescue opportunity).",
    buffettQuote: "In insurance, the temptation to write business at inadequate prices is enormous because the cash comes in today and the bad news doesn't arrive for years.",
    inversionRule: "Never buy an insurer growing rapidly during a soft market—inspect the 10-year Loss Reserve Development triangle for persistent adverse development.",
    relatedLetterId: "brk-letter-2001"
  },
  {
    id: "fr-06-capex-hiding",
    num: 6,
    codeName: "Filing Foxtrot · Global Telecom Carrier",
    category: "Capitalizing Operating Costs",
    reportedHeadline: "While telecom peers posted deep losses during the industry glut, Telecom Carrier reported $1.4B in positive pre-tax profit.",
    context: "Spot the accounting sleight-of-hand shifting ordinary day-to-day operating bills onto the balance sheet.",
    clues: [
      { id: "c1", label: "Expense vs. CapEx Shift", text: "Routine monthly fees paid to local phone networks to carry customer calls ('line costs') dropped sharply as a % of revenue, while Capital Expenditures jumped by an almost identical $3.8B.", isRedFlag: true, reason: "Moving ordinary recurring operating bills from the Income Statement into 'CapEx' on the Balance Sheet instantaneously manufactures billions of fake EBITDA and Net Income." },
      { id: "c2", label: "Free Cash Flow Reality", text: "Despite $1.4B of reported GAAP Net Income, Free Cash Flow (Operating Cash Flow minus CapEx) was deeply negative at -$2.3B.", isRedFlag: true, reason: "Capitalizing operating costs boosts Operating Cash Flow and Net Income, but cannot hide negative Free Cash Flow once CapEx is subtracted!" },
      { id: "c3", label: "Useful Life Extension", text: "Management extended the estimated useful life of fiber-optic switches from 10 years to 25 years during a slump, slashing annual depreciation expense by $420M.", isRedFlag: true, reason: "Arbitrarily stretching depreciation lives during hard times is a classic desperation tactic to pad paper profits." },
      { id: "c4", label: "Customer Segments", text: "Serves both enterprise data clients and long-distance consumer subscribers.", isRedFlag: false, reason: "Normal business description." },
      { id: "c5", label: "Interest Coverage", text: "Senior notes carry fixed coupon rates disclosed in Note 11.", isRedFlag: false, reason: "Standard fixed-rate debt disclosure." }
    ],
    realArchetype: "WorldCom ($3.8B Line-Cost Fraud, 2001–2002)",
    whatHappened: "WorldCom fraudulently capitalized $3.8B of routine network access fees as long-term capital assets to pretend it was profitable while peers suffered. Internal auditor Cynthia Cooper exposed the scheme, leading to what was then the largest bankruptcy in U.S. history.",
    buffettQuote: "Free cash flow and Owner Earnings cut right through accounting games that shuffle expenses onto the balance sheet.",
    inversionRule: "Compare CapEx-to-Revenue and Gross Margin against industry peers—an outlier with magically low operating costs and exploding CapEx is often capitalizing expenses.",
    relatedLetterId: "brk-letter-2002"
  },
  {
    id: "fr-07-off-balance-sheet",
    num: 7,
    codeName: "Filing Golf · Energy Trading Innovator",
    category: "Off-Balance-Sheet Debt",
    reportedHeadline: "Named 'Most Innovative Company' 6 straight years; reported revenue leaped from $31B to $101B in 24 months.",
    context: "Spot the opaque footnotes signaling hidden debt, fictitious mark-to-market profits, and related-party conflicts.",
    clues: [
      { id: "c1", label: "Footnote 16 · Related Parties", text: "Company sold troubled power plants to 'unconsolidated special-purpose partnerships' run personally by its own CFO, booking immediate gains while guaranteeing the partnerships' debt with company stock.", isRedFlag: true, reason: "Self-dealing off-balance-sheet SPEs run by the CFO hide billions of debt and losses while fabricating phony 'gains on sale.'" },
      { id: "c2", label: "Revenue Accounting", text: "Booked the entire 20-year estimated future value of energy contracts as Day-1 'mark-to-market' profit using internal management price models.", isRedFlag: true, reason: "Buffett called 'mark-to-model' derivative accounting 'mark-to-myth'—it lets executives invent instant paper earnings on 20-year contracts that generate zero cash today." },
      { id: "c3", label: "Footnote Readability", text: "Risk-management footnotes span 14 pages of impenetrable jargon, and management refuses to release a balance sheet or cash flow statement in quarterly earnings releases.", isRedFlag: true, reason: "Buffett's golden rule: 'If I can't understand a footnote, it's usually because management doesn't want me to understand it.' Instantly toss into the Too Hard pile." },
      { id: "c4", label: "Physical Pipeline Assets", text: "Legacy regulated natural gas pipeline subsidiary delivers steady, regulated utility cash flows.", isRedFlag: false, reason: "Regulated physical pipelines were actually the one real, tangible asset inside the conglomerate." },
      { id: "c5", label: "Headquarters", text: "Corporate headquarters is located in Houston, Texas.", isRedFlag: false, reason: "Irrelevant geographical detail." }
    ],
    realArchetype: "Enron Corporation (2001 Collapse)",
    whatHappened: "When energy prices dipped and Enron's stock fell, hidden debt triggers inside the CFO's off-balance-sheet SPEs detonated simultaneously—erasing $74B in market value in months.",
    buffettQuote: "Unintelligible footnotes usually indicate untrustworthy management. If you can't understand a business or its accounting, simply walk away.",
    inversionRule: "Check Off-Balance-Sheet Commitments, Related-Party Transactions, and Level 3 ('mark-to-model') assets. Any CFO-controlled side entity is an automatic instant pass.",
    relatedLetterId: "brk-letter-2002"
  },
  {
    id: "fr-08-pension-fantasy",
    num: 8,
    codeName: "Filing Hotel · Legacy Automaker & Industrial",
    category: "Pension Return Fantasy",
    reportedHeadline: "Operating earnings beat expectations by $480M—even as core factory vehicle margins compressed.",
    context: "Warren Buffett dedicated major sections of his 2001 and 2003 letters to this exact corporate accounting illusion. Spot the red flags.",
    clues: [
      { id: "c1", label: "Pension Footnote · Expected Return", text: "Management assumes its $45B defined-benefit pension portfolio will earn 9.5% annually forever (even though 40% is in bonds yielding 4%), generating a $520M non-cash 'pension credit' booked straight into operating income.", isRedFlag: true, reason: "GAAP lets companies book *assumed* pension returns directly into earnings! Jacking the return assumption from 6.5% to 9.5% conjures hundreds of millions in imaginary profit." },
      { id: "c2", label: "Underfunded Liability", text: "Actual pension plan obligations exceed plan assets by $14.2B (underfunded)—an economic debt equivalent to senior bonds.", isRedFlag: true, reason: "Underfunded pension promises are real legal liabilities that must eventually be paid in cold hard cash, eating future free cash flow." },
      { id: "c3", label: "Warranty Reserve", text: "Product warranty accrual sits at 2.4% of unit sales, matching 5-year historical repair claims.", isRedFlag: false, reason: "Warranty reserves aligned with actual historical claims are clean and conservative." },
      { id: "c4", label: "Retiree Healthcare", text: "Post-retirement healthcare liabilities grew $3.1B while assumed medical inflation rate was quietly lowered from 7% to 4.5%.", isRedFlag: true, reason: "Lowering medical-cost inflation assumptions artificially shrinks reported liabilities on paper without lowering a single hospital bill." },
      { id: "c5", label: "Dealer Financing", text: "Maintains a separate disclosure note detailing automotive financing receivables.", isRedFlag: false, reason: "Standard segment disclosure." }
    ],
    realArchetype: "Legacy U.S. Auto & Airline Pension Mirage (2001–2008, Buffett 2001/2003 Letters)",
    whatHappened: "When equities fell in 2001–2002 and again in 2008, unrealistic 9%+ pension assumptions collided with reality—forcing billions in mandatory cash contributions that helped push General Motors and major legacy airlines into bankruptcy.",
    buffettQuote: "Pension return assumptions of 9% or 10% are pure fantasy—management is booking profits today from returns that will never materialize.",
    inversionRule: "Add underfunded pension obligations directly to Total Debt when computing Enterprise Value, and strip non-cash 'pension credits' out of operating income.",
    relatedLetterId: "brk-letter-2003"
  },
  {
    id: "fr-09-leveraged-roe",
    num: 9,
    codeName: "Filing India · Aggressive Mortgage & Investment Bank",
    category: "Leverage-Juiced ROE",
    reportedHeadline: "Management boasts an 'elite 24% Return on Equity' for five consecutive years—far higher than boring conservative banks.",
    context: "Decompose ROE using DuPont analysis (ROA × Leverage) and catch the fragile debt bomb hiding inside.",
    clues: [
      { id: "c1", label: "Assets-to-Equity Leverage", text: "Return on Assets (ROA) is a razor-thin 0.72%, but Total Assets stand at $640B against just $19.4B of tangible equity—33-to-1 leverage.", isRedFlag: true, reason: "At 33× leverage, just a 3.1% decline in asset values wipes out 100% of shareholder equity! That 24% ROE isn't a moat—it's picking up nickels in front of a freight train." },
      { id: "c2", label: "Funding Mismatch", text: "Over 55% of long-term, illiquid 30-year mortgage assets are funded via overnight wholesale repo borrowing that must roll over every morning.", isRedFlag: true, reason: "Borrowing overnight to own illiquid long-term assets creates an instant death trap the moment wholesale lenders panic." },
      { id: "c3", label: "Quarter-End Window Dressing", text: "Footnote reveals $45B of repo borrowings were temporarily structured as 'asset sales' 3 days before quarter-end and repurchased 4 days later.", isRedFlag: true, reason: "Lehman's infamous 'Repo 105' scheme artificially depressed reported quarter-end leverage to hide insolvency from investors and rating agencies." },
      { id: "c4", label: "Branch Footprint", text: "Operates offices in New York, London, and Tokyo.", isRedFlag: false, reason: "Normal global financial footprint." },
      { id: "c5", label: "Preferred Dividends", text: "Non-cumulative preferred dividends are disclosed separately below Net Income.", isRedFlag: false, reason: "Standard GAAP presentation." }
    ],
    realArchetype: "Lehman Brothers & Bear Stearns (2007–2008 Financial Crisis)",
    whatHappened: "When U.S. housing values fell modestly, 30×+ leverage and overnight repo runs vaporized Lehman Brothers and Bear Stearns within days—while low-leverage, deposit-funded banks like Wells Fargo (and Berkshire) survived and prospered.",
    buffettQuote: "When a bank earns 20% ROE on 30-to-1 leverage, it's not genius—it's just leverage waiting for the tide to go out.",
    inversionRule: "Never evaluate ROE in isolation—always check unlevered ROA, Assets-to-Tangible-Equity, and whether short-term wholesale debt funds long-term illiquid assets.",
    relatedLetterId: "brk-letter-2008"
  },
  {
    id: "fr-10-supplier-rebates",
    num: 10,
    codeName: "Filing Juliet · National Grocery Leader",
    category: "Vendor Rebate Manipulation",
    reportedHeadline: "Despite fierce discount-grocer competition eroding foot traffic, management reported 'resilient' 5.2% operating margins.",
    context: "This exact red-flag case cost Berkshire Hathaway $444M in 2014—spot the accounting warning signs Buffett later wished he had acted on sooner.",
    clues: [
      { id: "c1", label: "Commercial Income Recognition", text: "Store managers booked supplier promotional rebates early (for volume milestones not yet achieved) while delaying recognition of vendor marketing costs into future periods.", isRedFlag: true, reason: "Accelerating supplier rebates while deferring costs manufactures fake gross margins out of thin air to mask dying store competitiveness." },
      { id: "c2", label: "Executive Turnover", text: "The CFO resigned abruptly in April without a permanent replacement, and the company delayed filing interim guidance amid an 'internal accounting review.'", isRedFlag: true, reason: "Buffett's classic kitchen-cockroach rule: 'There is never just one cockroach in the kitchen.' An abrupt CFO exit + accounting review is a blazing alarm." },
      { id: "c3", label: "Same-Store Sales", text: "Core domestic like-for-like supermarket sales fell -4.2% as no-frills discounters (Aldi/Lidl) steadily took market share.", isRedFlag: true, reason: "When same-store traffic is falling fast yet reported operating margins magically hold steady, suspect accounting manipulation immediately." },
      { id: "c4", label: "Owned Real Estate", text: "Company owns freehold title to 55% of its store properties.", isRedFlag: false, reason: "Owning store real estate is a legitimate tangible asset (though value falls if retail traffic dies)." },
      { id: "c5", label: "Loyalty Card Program", text: "Customer loyalty club tracks aggregate basket size across 16 million households.", isRedFlag: false, reason: "Standard grocery retail loyalty program." }
    ],
    realArchetype: "Tesco PLC (2014 — Berkshire's $444M 'Thumb-Sucking' Lesson)",
    whatHappened: "Tesco shocked markets by admitting a £263M profit overstatement from pulled-forward supplier rebates. Buffett called his slowness to exit after early warning signs 'thumb-sucking' that cost Berkshire $444M after tax.",
    buffettQuote: "In the world of business, bad news often surfaces serially: you see a cockroach in your kitchen; as the days go by, you meet his relatives.",
    inversionRule: "Whenever a sudden CFO departure coincides with weakening competitive traffic and suspiciously resilient margins, assume there are more cockroaches—exit immediately.",
    relatedLetterId: "brk-letter-2014"
  },
  {
    id: "fr-11-wc-unwinding",
    num: 11,
    codeName: "Filing Kilo · Rapidly Expanding Specialty Retailer",
    category: "Working Capital Mirage",
    reportedHeadline: "Operating Cash Flow was 2.1× Net Income during 3 years of booming store openings—analysts hailed a 'cash-flow machine.'",
    context: "Negative working capital is wonderful when growing—but lethal when growth reverses. Spot the structural cash-trap clues.",
    clues: [
      { id: "c1", label: "Accounts Payable Stretch", text: "Cash flow surge was driven almost entirely by stretching vendor payment terms from 35 days to 88 days (Accounts Payable ballooned +$610M), not higher store profitability.", isRedFlag: true, reason: "Stretching suppliers gives a *one-time* cash boost, not repeatable earnings power—once suppliers refuse longer terms or sales dip, cash flows violently in reverse." },
      { id: "c2", label: "Store-Level Unit Economics", text: "While total revenue grew +22% from opening 90 new stores, comparable sales at stores open >2 years declined -3.5%.", isRedFlag: true, reason: "New store openings mask decaying core unit economics—the moment expansion stops, both revenue and working-capital float collapse simultaneously." },
      { id: "c3", label: "Lease Commitments", text: "Signed $1.8B of non-cancelable 10-year store lease obligations off the traditional long-term debt line.", isRedFlag: true, reason: "Non-cancelable retail leases act identically to fixed debt when store foot traffic drops." },
      { id: "c4", label: "Store Remodeling", text: "Basic maintenance CapEx averages $45,000 per store per year.", isRedFlag: false, reason: "Normal routine store upkeep." },
      { id: "c5", label: "Seasonality Note", text: "Q4 holiday quarter accounts for 38% of annual sales.", isRedFlag: false, reason: "Normal retail seasonality." }
    ],
    realArchetype: "Hyper-Expansion Retail Roll-Outs (Circuit City / Specialty Apparel Busts)",
    whatHappened: "Once comparable store sales fell and vendors tightened payment terms from 88 days back to 30 days, the 'cash-flow machine' instantly suffered a $500M working-capital drain right as fixed store leases came due.",
    buffettQuote: "Only when the tide goes out do you discover who's been swimming naked.",
    inversionRule: "Strip working-capital swings (especially Accounts Payable surges) out of Operating Cash Flow to see true recurring cash generation, and ALWAYS check same-store sales.",
    relatedLetterId: "brk-letter-1992"
  },
  {
    id: "fr-12-fantasy-ebitda",
    num: 12,
    codeName: "Filing Lima · Co-Working Real Estate Unicorn",
    category: "Fantasy Non-GAAP Metrics",
    reportedHeadline: "Filing trumpets +94% growth in 'Community-Adjusted EBITDA' and claims a $47B tech-platform valuation.",
    context: "Charlie Munger famously remarked: 'Every time you see the word EBITDA, substitute the words bullshit earnings.' Spot the red flags here.",
    clues: [
      { id: "c1", label: "Custom Non-GAAP Metric", text: "'Community-Adjusted EBITDA' strips out not only interest, taxes, and depreciation—but also marketing, general & administrative expenses, and basic headquarters overhead.", isRedFlag: true, reason: "Excluding marketing and corporate overhead turns a massive -$1.9B GAAP cash loss into a fake 'profitable' headline—pure promotional fiction." },
      { id: "c2", label: "Asset-Liability Mismatch", text: "Company signed $47B of long-term 15-year fixed building leases while renting desks to startup tenants on cancelable month-to-month memberships.", isRedFlag: true, reason: "Long-term fixed liabilities matched against short-term cancelable revenue guarantees insolvency in any economic downturn." },
      { id: "c3", label: "Founder Self-Dealing", text: "Founder personally owned buildings leased back to the company at above-market rents and charged the company $5.9M to license a trademarked word he registered personally.", isRedFlag: true, reason: "Blatant founder self-dealing destroys trust instantly—as Munger warns, never partner with someone who treats shareholders like marks." },
      { id: "c4", label: "Occupancy Disclosure", text: "Physical desk occupancy across mature buildings stands at 81%.", isRedFlag: false, reason: "Reporting raw physical occupancy is helpful transparent operational data." },
      { id: "c5", label: "Member Count", text: "Total active workspace members reported across 29 countries.", isRedFlag: false, reason: "Standard scale metric." }
    ],
    realArchetype: "WeWork S-1 Filing (2019 IPO Implosion & 2023 Bankruptcy)",
    whatHappened: "Once public investors actually read the S-1 footnotes, the $47B valuation evaporated overnight—the IPO was pulled, the CEO ousted, and WeWork ultimately filed for Chapter 11 bankruptcy in 2023.",
    buffettQuote: "Trumpeting EBITDA is a particularly pernicious practice. Doing so implies that depreciation is not truly an expense, given that it is a 'non-cash' charge. That's nonsense.",
    inversionRule: "The more creative adjectives management attaches before 'EBITDA' (Community-Adjusted, Pre-Opening, Ex-Marketing), the faster you should throw the filing in the trash.",
    relatedLetterId: "brk-letter-2000"
  }
];

/* ==========================================================================
   2. Historical Mr. Market -50% Drawdown Behavioral Stress-Test Scenarios (4)
   ========================================================================== */
window.ARCHIVE_STRESS_SCENARIOS = [
  {
    id: "stress-1974",
    year: "1973–1974",
    title: "The 1974 Nifty-Fifty & Oil Shock Crash (-59%)",
    drawdownPct: -59,
    backdrop: "Inflation surges past 11%, OPEC embargoes oil, Nixon resigns, and Berkshire Hathaway stock plunges from $93 to $38 (-59%) while The Washington Post drops -25% right after Buffett buys.",
    rounds: [
      {
        phase: "Month 4 · -28% From Your Entry",
        priceChange: "-28%",
        headline: "Wall Street Journal: 'Equities Dead for a Generation — Treasury Bills Yield 8.5% Risk-Free!'",
        fundamentals: "Your company's core operating earnings grew +9% this year, debt is minimal, and intrinsic value actually rose—yet Mr. Market cuts the stock -28%.",
        bestAction: "buy",
        feedback: {
          buy: "Classic Buffett temperament! Intrinsic value rose while price fell 28%, expanding your margin of safety.",
          hold: "Solid emotional composure—holding intact fundamentals beats panic selling, though adding at wider discounts accelerates compounding.",
          sell: "Mr. Market tricked you! Selling a growing business below intrinsic value solely because the quote dropped locks in permanent loss."
        }
      },
      {
        phase: "Month 11 · -48% From Your Entry",
        priceChange: "-48%",
        headline: "TV Pundits: 'Recession Deepening! Smart Money Moves 100% to Cash & Gold Until Clarity Returns.'",
        fundamentals: "Revenue is flat during the recession, yet competitors are going bankrupt while your company gains market share and stays cash-flow positive.",
        bestAction: "buy",
        feedback: {
          buy: "Master-level inversion! In October 1974 Buffett told Forbes he felt 'like an oversexed guy in a harem'—buying great franchises at 4×–6× earnings.",
          hold: "Staying calm during a -48% quote drop already puts you ahead of 95% of investors.",
          sell: "Capitulating at the exact bottom of a macro panic is the single costliest behavioral mistake in investing."
        }
      },
      {
        phase: "Month 16 · -59% Peak Trough (Margin Call Rumors Everywhere)",
        priceChange: "-59%",
        headline: "Friends & Colleagues: 'Why are you still holding stocks? Everyone knows the economy is broken!'",
        fundamentals: "Stock trades at just 5× conservative Owner Earnings and 50% of net tangible value. Zero bankruptcy risk.",
        bestAction: "buy",
        feedback: {
          buy: "Peak Omaha conviction! Over the next 5 years, disciplined 1974 buyers multiplied capital 4×–10×.",
          hold: "You survived a 59% paper drawdown without losing your shares—allowing full compounding recovery.",
          sell: "Social proof + pain avoidance broke your thesis right before one of history's greatest bull runs."
        }
      }
    ]
  },
  {
    id: "stress-1987",
    year: "October 1987",
    title: "Black Monday Flash Crash (-22.6% in One Day)",
    drawdownPct: -37,
    backdrop: "On October 19, 1987, the Dow collapses 22.6% in a single afternoon with zero earnings news. Berkshire plunges from $4,250 to $2,675 (-37%) in days.",
    rounds: [
      {
        phase: "Monday 4:00 PM · -22% Single Session",
        priceChange: "-22%",
        headline: "Breaking News: 'WORST DAY IN STOCK MARKET HISTORY — 1929 DEPRESSION REPEAT FEARED!'",
        fundamentals: "Nothing inside your company's factories, customers, or balance sheet changed between Friday 4:00 PM and Monday 4:00 PM.",
        bestAction: "hold",
        feedback: {
          buy: "Bold and rational if you had excess cash and knew intrinsic value stayed >30% above the new quote!",
          hold: "Textbook Buffett calm! On Black Monday, Buffett didn't even check a quote terminal—he calmly worked in his office knowing businesses don't lose 22% of value in 6 hours.",
          sell: "Selling into pure mechanical panic hands your ownership stake to calm buyers at fire-sale prices."
        }
      },
      {
        phase: "Day 4 · -37% Cumulative Drop",
        priceChange: "-37%",
        headline: "Brokerage Calls: 'Volatility Too Extreme — Reduce Equity Exposure Until Dust Settles!'",
        fundamentals: "World-class franchises like Coca-Cola and Gillette suddenly trade at bargain multiples with booming global cash flows.",
        bestAction: "buy",
        feedback: {
          buy: "Exactly what Buffett did! The 1987 crash set the exact valuation stage for Buffett's legendary $1B Coca-Cola purchase in 1988.",
          hold: "Refusing to panic-sell preserved 100% of your compounding seats.",
          sell: "Waiting 'until the dust settles' means buying back 50% higher after Mr. Market calms down."
        }
      }
    ]
  },
  {
    id: "stress-1999",
    year: "1999–2000",
    title: "The Dot-Com Ridicule Drawdown (-49% While Peers Double)",
    drawdownPct: -49,
    backdrop: "The Nasdaq soars +85% in 1999 while Buffett refuses unprofitable dot-com IPOs. Barron's publishes 'What's Wrong, Warren?' as Berkshire drops -49% from $84,000 to $41,300.",
    rounds: [
      {
        phase: "Month 8 · You're Down -25% While Neighbors Are Up +110%",
        priceChange: "-25%",
        headline: "Magazine Cover: 'Value Investing Is Obsolete — Old-Economy Dinosaurs Miss the New Era!'",
        fundamentals: "Your businesses earn 18% ROIC and trade at 12× earnings, while hot unprofitable tech stocks trade at 80× revenue.",
        bestAction: "hold",
        feedback: {
          buy: "Brave contrarian discipline—adding to wonderful cash generators while the crowd chases profitless mania.",
          hold: "Envy is Munger's deadliest sin! Holding firm while neighbors get temporarily rich on bubbles takes true Inner Scorecard strength.",
          sell: "Chasing hot momentum right near the 2000 peak led straight into a -78% Nasdaq wipeout."
        }
      },
      {
        phase: "March 2000 · -49% Peak Relative Humiliation",
        priceChange: "-49%",
        headline: "Clients & Friends: 'Even a monkey picking tech IPOs doubled his money—why are you losing cash?'",
        fundamentals: "Your company announces an accretive share repurchase because its shares trade far below conservative intrinsic value.",
        bestAction: "buy",
        feedback: {
          buy: "On the exact day Barron's mocked Buffett, Berkshire bottomed—and rose +75% over the next 3 years while the Nasdaq collapsed -78%!",
          hold: "Holding through peak peer ridicule proves you live by an Inner Scorecard, not applause.",
          sell: "Selling at the exact point of maximum emotional envy is the quintessential Lollapalooza trap."
        }
      }
    ]
  },
  {
    id: "stress-2008",
    year: "2008–2009",
    title: "The 2008–2009 Global Financial Panic (-51%)",
    drawdownPct: -51,
    backdrop: "Lehman collapses, credit markets freeze, unemployment spikes, and global stocks plunge -51%+. Fear of systemic banking failure dominates every headline.",
    rounds: [
      {
        phase: "October 2008 · -38% Systemic Freeze",
        priceChange: "-38%",
        headline: "Front Page: 'GLOBAL BANKING SYSTEM ON BRINK OF COLLAPSE — CASH HOARDING SURGES!'",
        fundamentals: "Your company has fortress net cash, zero near-term debt maturities, and sells essential products customers buy even in recessions.",
        bestAction: "buy",
        feedback: {
          buy: "On Oct 16, 2008, Buffett published 'Buy American. I Am.' in the New York Times—putting $15B+ to work at generational prices.",
          hold: "Verifying zero solvency risk and holding calmly prevented irreversible panic damage.",
          sell: "Selling fortress-balance-sheet businesses during systemic panic destroys decades of future compounding."
        }
      },
      {
        phase: "March 2009 · -51% Final Capitulation Bottom",
        priceChange: "-51%",
        headline: "TV Analysts: 'S&P Headed to 400! Stocks Bought in October Already Down Another 25%!'",
        fundamentals: "Even after buying early in October, your shares fell another 20%—yet normalized 5-year Owner Earnings remain intact at 8× price.",
        bestAction: "buy",
        feedback: {
          buy: "Buffett never tries to nail the exact bottom tick! Buying great businesses at 50¢ on the dollar works brilliantly even if they briefly hit 40¢.",
          hold: "Holding steady when early buys go red separates Superinvestors from short-term traders.",
          sell: "Selling in March 2009 meant missing a 15-year generational bull market."
        }
      }
    ]
  }
];

/* ==========================================================================
   3. CEO Letter & Proxy Lie-Detector (10 Criteria) + Fisher 15-Point Scuttlebutt
   ========================================================================== */
window.ARCHIVE_CEO_AUDIT_CRITERIA = [
  { id: "ceo-01", pillar: "Candor & Integrity", question: "Does the CEO candidly admit specific operational or capital-allocation mistakes in annual letters (rather than blaming 'macro headwinds')?", weight: 10 },
  { id: "ceo-02", pillar: "Candor & Integrity", question: "Are 5-year past promises and guidance goals consistently matched by actual reported outcomes (no quietly moved goalposts)?", weight: 10 },
  { id: "ceo-03", pillar: "Incentive Alignment", question: "Does the DEF 14A proxy tie executive bonuses to per-share ROIC / Free Cash Flow rather than empire-building revenue or 'Adjusted EBITDA'?", weight: 10 },
  { id: "ceo-04", pillar: "Incentive Alignment", question: "Does management own meaningful personal equity bought with their own cash (skin in the game) without aggressive insider selling?", weight: 10 },
  { id: "ceo-05", pillar: "Accounting Cleanliness", question: "Are GAAP Net Income and Free Cash Flow closely aligned (minimal SBC dilution, no chronic 'one-time' restructuring adjustments)?", weight: 10 },
  { id: "ceo-06", pillar: "Capital Allocation", question: "Has every $1 of retained earnings over the past 5–10 years generated at least $1 of durable intrinsic / market value (Buffett's $1 Test)?", weight: 10 },
  { id: "ceo-07", pillar: "Capital Allocation", question: "Are share repurchases accelerated when shares trade *below* intrinsic value and paused when overvalued (rather than pro-cyclical)?", weight: 10 },
  { id: "ceo-08", pillar: "Capital Allocation", question: "Does management avoid high-multiple 'diworsification' mega-acquisitions financed by heavy debt or undervalued company stock?", weight: 10 },
  { id: "ceo-09", pillar: "Balance Sheet Conservatism", question: "Does the balance sheet maintain ample cash liquidity and conservative leverage that guarantees survival through a severe -50% recession?", weight: 10 },
  { id: "ceo-10", pillar: "Owner-Oriented Culture", question: "Does the CEO communicate with long-term owners like a business partner (no promotional hype, no quarterly EPS whisper games)?", weight: 10 }
];

window.ARCHIVE_SCUTTLEBUTT_KIT = [
  {
    group: "Customers & Pricing Power",
    questions: [
      { id: "sc-01", fisherPoint: "Point 1 & 2", prompt: "If this company raised prices by 10% tomorrow, would customers grumble and stay—or immediately switch to a cheaper rival?" },
      { id: "sc-02", fisherPoint: "Point 4", prompt: "How mission-critical is the product relative to the customer's total budget (tiny cost, catastrophic if it fails)?" },
      { id: "sc-03", fisherPoint: "Point 1", prompt: "Is core unit demand growing organically over the next 10 years, or only propped up by temporary price hikes?" },
      { id: "sc-04", fisherPoint: "Point 3", prompt: "What do real customer reviews, churn metrics, and renewal rates say about genuine user delight vs. resentful lock-in?" }
    ]
  },
  {
    group: "Competitors & Moat Durability",
    questions: [
      { id: "sc-05", fisherPoint: "Point 5 & 6", prompt: "Ask competitors: 'Which rival do you respect or fear most in this industry—and why can't you match their unit economics?'" },
      { id: "sc-06", fisherPoint: "Point 11", prompt: "If an intelligent billionaire handed you $10B and top engineers today, could you realistically replicate or destroy this moat?" },
      { id: "sc-07", fisherPoint: "Point 6", prompt: "Are operating profit margins widening over 5–10 years due to scale shared with customers, or squeezing suppliers unsustainably?" },
      { id: "sc-08", fisherPoint: "Point 2", prompt: "How could AI, shifting distribution, or regulatory changes build a 'digital ferry' around this company's toll bridge?" }
    ]
  },
  {
    group: "Employees & Organizational Culture",
    questions: [
      { id: "sc-09", fisherPoint: "Point 7 & 8", prompt: "Do glassdoor/ex-employee reports describe a high-trust, cost-conscious, meritocratic culture—or bureaucratic politics and short-termism?" },
      { id: "sc-10", fisherPoint: "Point 9", prompt: "Is leadership depth strong below the CEO (bench strength & succession), or is the entire business a fragile one-person show?" },
      { id: "sc-11", fisherPoint: "Point 12", prompt: "Does management willingly accept short-term quarterly profit dips to deepen long-term customer loyalty and moat width?" }
    ]
  },
  {
    group: "Suppliers, Financial Controls & Inversion",
    questions: [
      { id: "sc-12", fisherPoint: "Point 10", prompt: "How tight are cost controls and unit-level accounting—does management know exact profitability per store, SKU, or customer?" },
      { id: "sc-13", fisherPoint: "Point 13", prompt: "Can the company self-fund its entire 10-year growth runway from internal Owner Earnings without diluting shareholders?" },
      { id: "sc-14", fisherPoint: "Point 14", prompt: "When a product flops or a quarter disappoints, does management open up transparently—or clam up and hide key segment KPIs?" },
      { id: "sc-15", fisherPoint: "Point 15", prompt: "Ultimate Fisher Test: Is management's integrity so unquestionable that you would trust them to run your family's entire net worth unattended for 10 years?" }
    ]
  }
];
