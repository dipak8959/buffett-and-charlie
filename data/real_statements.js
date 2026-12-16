/* ==========================================================================
   Real-Company SEC Financial Statements Dataset (v30)
   100% Authentic, Penny-Reconciling SEC 10-K (Annual) & 10-Q (Quarterly)
   Statements for Apple (AAPL), Alphabet (GOOGL), Costco (COST) & Coca-Cola (KO).
   All dollar figures in $ Millions (except EPS in $ and shares in Millions).
   ========================================================================== */
window.ARCHIVE_REAL_STATEMENTS = {
  lineDictionary: {
    // ── INCOME STATEMENT CONCEPTS ──
    revProduct: {
      easyTag: "Physical goods sold",
      plain: "Revenue earned from selling physical hardware or merchandise delivered to customers during the period.",
      analogy: "Cash rung up at the counter for every physical box handed to a customer.",
      buffettCheck: "Watch whether product sales grow through real unit demand and pricing power rather than heavy discounting.",
      redFlag: "Hardware sales spiking only because of aggressive distributor stuffing or deep promotional markdowns.",
      bridges: [{ stmt: "balance", concept: "ar", label: "Check Unpaid Customer IOUs (AR)" }]
    },
    revService: {
      easyTag: "Recurring high-margin fees",
      plain: "Revenue from subscriptions, cloud services, warranties, licensing, or membership fees — typically far higher-margin and more predictable than one-time hardware.",
      analogy: "Monthly club dues or warranty plans that keep paying long after the initial purchase.",
      buffettCheck: "Buffett loves recurring, toll-bridge service streams because they require tiny incremental capital and carry wide, sticky margins.",
      redFlag: "Recurring revenue growth slowing sharply while management stops disclosing subscriber churn.",
      bridges: [{ stmt: "balance", concept: "defRev", label: "Trace Upfront Cash Float (Deferred Rev)" }]
    },
    revTotal: {
      easyTag: "Every dollar of sales",
      plain: "The 'Top Line': total revenue recognized from all products and services delivered during the period (after returns and discounts).",
      analogy: "Total ring-ups at the lemonade stand cash register over the quarter or full year.",
      buffettCheck: "Compare Revenue growth against Operating Cash Flow growth — honest revenue turns into real cash quickly.",
      redFlag: "Revenue climbing fast while Accounts Receivable balloons even faster (customers aren't paying).",
      bridges: [
        { stmt: "balance", concept: "ar", label: "Verify Customer Collections (AR)" },
        { stmt: "cashflow", concept: "cfCfo", label: "Compare to Operating Cash Flow" }
      ]
    },
    cogsProduct: {
      easyTag: "Direct cost of goods",
      plain: "Direct cost of raw materials, components, manufacturing, freight, and merchandise required to build and deliver physical goods.",
      analogy: "The lemons, sugar, cups, and ice used for each glass poured.",
      buffettCheck: "Rising product gross margin signals brand pricing power and supply-chain scale.",
      redFlag: "Direct costs rising faster than prices because competitors prevent the company from raising prices.",
      bridges: [{ stmt: "balance", concept: "inv", label: "Inspect Warehouse Inventory" }]
    },
    cogsService: {
      easyTag: "Direct cost of services",
      plain: "Direct costs of running digital platforms, data centers, payment processing, and customer support behind service revenue.",
      analogy: "The electricity and server hosting bill required to keep the digital storefront running.",
      buffettCheck: "Digital services often achieve 70%+ gross margins because serving the millionth customer costs pennies.",
      redFlag: "Service margins compressing rapidly due to runaway cloud or content-licensing costs.",
      bridges: [{ stmt: "balance", concept: "ppe", label: "Check Servers & Infrastructure (PP&E)" }]
    },
    cogsTotal: {
      easyTag: "Total direct production cost",
      plain: "Combined direct cost of making or delivering everything sold during the period (also called Cost of Sales or Cost of Revenues).",
      analogy: "Everything directly consumed to produce the products handed across the counter.",
      buffettCheck: "Subtract COGS from Revenue to measure the company's raw economic moat (Gross Margin).",
      redFlag: "COGS jumping as a % of sales during inflation — a classic warning of weak pricing power.",
      bridges: [
        { stmt: "balance", concept: "inv", label: "Check Inventory on Balance Sheet" },
        { stmt: "balance", concept: "ap", label: "Check Supplier Bills (Accounts Payable)" }
      ]
    },
    grossProfit: {
      easyTag: "Sales minus direct costs",
      plain: "Money left over after paying direct production costs — the fuel available to pay engineers, staff, marketing, interest, taxes, and shareholders.",
      analogy: "Sell a $2.00 lemonade whose lemons and cup cost $0.80: you keep $1.20 (60% Gross Margin).",
      buffettCheck: "Wide, steady Gross Margins (>40% for brands/tech, or disciplined ~12%–13% at ultra-high-turn Costco) reveal the business model's moat.",
      redFlag: "Gross Margin shrinking year after year as competitors undercut prices.",
      bridges: [{ stmt: "cashflow", concept: "cfCfo", label: "See How Profit Converts to Cash" }]
    },
    rd: {
      easyTag: "Engineers & future products",
      plain: "Research & Development: salaries of engineers, scientists, AI compute research, and prototypes building tomorrow's products.",
      analogy: "Spending time and ingredients inventing next summer's hit recipe.",
      buffettCheck: "In great tech franchises, R&D is really a hidden growth investment expensed immediately on the Income Statement — check whether R&D dollars widen the moat.",
      redFlag: "R&D soaring as a % of revenue for years while revenue growth stalls (defensive treadmill).",
      bridges: [{ stmt: "cashflow", concept: "cfSbc", label: "Check Stock-Based Comp Inside R&D" }]
    },
    sga: {
      easyTag: "Staff, stores & overhead",
      plain: "Selling, General & Administrative expenses: retail & corporate payroll, marketing, advertising, store operations, legal, and executive overhead.",
      analogy: "Flyers, store rent, cashier wages, and the bookkeeper's salary.",
      buffettCheck: "Look for operating leverage: as Revenue grows, SG&A should grow slower. Watch for bloated headquarters.",
      redFlag: "SG&A ballooning faster than sales or hiding huge executive stock grants.",
      bridges: [{ stmt: "cashflow", concept: "cfSbc", label: "Check Non-Cash Stock Comp" }]
    },
    sm: {
      easyTag: "Advertising & sales team",
      plain: "Sales & Marketing: global ad campaigns, sales reps, promotional discounts, and customer acquisition costs.",
      analogy: "Putting up billboards and hiring neighborhood promoters to bring customers to the stand.",
      buffettCheck: "Great brands spend efficiently on marketing to reinforce mindshare rather than desperately buying unprofitable clicks.",
      redFlag: "Sales & Marketing eating 40%+ of revenue just to keep existing customers from leaving."
    },
    ga: {
      easyTag: "HQ, legal & finance",
      plain: "General & Administrative: corporate headquarters, legal settlements, accounting, HR, and compliance expenses.",
      analogy: "Paying for permits, lawyers, and accountants to keep the business compliant.",
      buffettCheck: "Keep G&A lean — Berkshire runs a $1T conglomerate with ~25 people at Omaha headquarters!",
      redFlag: "Repeated regulatory fines or swelling corporate overhead disguised as 'one-time' charges."
    },
    otherOp: {
      easyTag: "Restructuring & write-downs",
      plain: "Other Operating Charges: trademark/asset impairments, restructuring costs, or legal charges inside operating income.",
      analogy: "Writing down the value of an acquired side-shop that didn't live up to expectations.",
      buffettCheck: "Buffett & Munger scrutinize whether 'one-time' charges actually repeat every single year.",
      redFlag: "Management constantly excluding recurring impairments to advertise prettier 'Adjusted' profit.",
      bridges: [{ stmt: "balance", concept: "goodwill", label: "Inspect Goodwill & Trademarks" }]
    },
    totOpex: {
      easyTag: "All running overhead",
      plain: "Total Operating Expenses (or Total Costs & Expenses): all day-to-day costs required to run and defend the business.",
      analogy: "Total bill for running the shop before counting bank interest or income taxes.",
      buffettCheck: "Track Operating Expenses as a % of Revenue over 5+ years to spot true scale economics."
    },
    ebit: {
      easyTag: "Core business profit (EBIT)",
      plain: "Operating Income (Earnings Before Interest & Taxes): the purest measure of how much profit the core business itself generates.",
      analogy: "How much your shop actually earned from serving customers, ignoring how you financed it.",
      buffettCheck: "Buffett compares Operating Income to Tangible Capital Employed to judge whether a business is Great, Good, or Gruesome.",
      redFlag: "Operating margins deteriorating while Net Income is propped up by one-time stock gains or tax tricks.",
      bridges: [
        { stmt: "cashflow", concept: "cfCfo", label: "Compare Core Profit to Cash Flow" },
        { stmt: "balance", concept: "ppe", label: "Check Physical Capital Required (PP&E)" }
      ]
    },
    intInc: {
      easyTag: "Interest earned on cash",
      plain: "Interest earned on the company's cash pile and Treasury bills sitting on the Balance Sheet.",
      analogy: "Interest your savings account pays you while cash waits for the next big opportunity.",
      buffettCheck: "A fortress cash balance earns billions in risk-free interest when Treasury yields sit around 4%–5%.",
      redFlag: "Relying on interest income to mask shrinking core operating profit.",
      bridges: [{ stmt: "balance", concept: "cash", label: "Inspect Cash & T-Bills on Balance Sheet" }]
    },
    intExp: {
      easyTag: "Interest paid to lenders",
      plain: "Interest paid on bonds, commercial paper, and bank loans.",
      analogy: "Monthly interest payments owed to the bank on your shop loan.",
      buffettCheck: "Check Interest Coverage = Operating Income ÷ Interest Expense. Above 10x signals fortress safety.",
      redFlag: "Interest expense eating more than 25%–30% of Operating Income.",
      bridges: [{ stmt: "balance", concept: "ltDebt", label: "Inspect Long-Term Debt on Balance Sheet" }]
    },
    eqInc: {
      easyTag: "Profit share from affiliates",
      plain: "Equity Income (Net): the company's proportional share of net profits from minority-owned affiliates (20%–50% ownership, like Coca-Cola's independent global bottlers).",
      analogy: "Your 30% cut of the profits from the neighborhood bottling plant you co-own.",
      buffettCheck: "Remember: Equity Income shows up in Net Income, but ONLY cash dividends actually paid by affiliates enter Operating Cash Flow!",
      redFlag: "Big reported equity earnings that never translate into actual cash dividends.",
      bridges: [
        { stmt: "balance", concept: "eqMethod", label: "See Equity Method Investments on BS" },
        { stmt: "cashflow", concept: "cfOtherNonCash", label: "See Non-Cash Adjustment on Cash Flow" }
      ]
    },
    otherInc: {
      easyTag: "Non-operating gains/losses",
      plain: "Other Income/(Expense), Net: interest income minus interest expense, foreign-exchange swings, and unrealized mark-to-market gains/losses on stock investments.",
      analogy: "Side-investment gains or currency fluctuations unrelated to selling your main product.",
      buffettCheck: "CRITICAL BUFFETT RULE: GAAP requires unrealized stock-market paper gains to flow into Other Income — strip them out when judging core earning power!",
      redFlag: "Headlines celebrating '+30% Net Income' when the jump came mostly from paper investment gains.",
      bridges: [{ stmt: "cashflow", concept: "cfSecGain", label: "See Paper Gain Reversed on Cash Flow" }]
    },
    ebt: {
      easyTag: "Profit before Uncle Sam",
      plain: "Income Before Provision for Income Taxes (Pre-Tax Income): Operating Income plus/minus net interest and other non-operating items.",
      analogy: "Your total profit right before calculating this year's tax return.",
      buffettCheck: "Buffett often values businesses on Pre-Tax Earnings ('~6x–10x pre-tax') because corporate tax rates can shift across decades.",
      redFlag: "Pre-tax income falling while Net Income rises solely due to one-time tax credits."
    },
    tax: {
      easyTag: "Corporate income taxes",
      plain: "Provision for Income Taxes: federal, state, and international income taxes accrued on this period's pre-tax profits.",
      analogy: "Uncle Sam's slice of the profit pie.",
      buffettCheck: "Divide Tax ÷ Pre-Tax Income to check the Effective Tax Rate (usually ~15%–25%). Sudden dips or spikes often reflect one-time rulings (like Apple's $10.2B EU tax charge in FY24).",
      redFlag: "EPS beating expectations solely because of a temporary 8% tax rate that cannot last."
    },
    nci: {
      easyTag: "Minority partners' slice",
      plain: "Net Income Attributable to Noncontrolling Interests: the small share of consolidated subsidiary profits belonging to outside minority co-owners.",
      analogy: "If you own 80% of a joint venture and your partner owns 20%, you subtract their 20% slice at the very end.",
      buffettCheck: "Always compute P/E and EPS using Net Income attributable to YOUR company's shareholders, not total consolidated income."
    },
    ni: {
      easyTag: "The Bottom Line profit",
      plain: "Net Income: the final accounting profit belonging to shareholders after every supplier, employee, lender, and tax authority is paid.",
      analogy: "What's left for the owners at the bottom of the funnel.",
      buffettCheck: "Net Income is the STARTING POINT — immediately trace it to Cash Flow Line 1 and Retained Earnings on the Balance Sheet to verify it's real cash!",
      redFlag: "Net Income consistently far higher than Operating Cash Flow over several years.",
      bridges: [
        { stmt: "cashflow", concept: "cfNi", label: "Trace to Cash Flow Line 1 →" },
        { stmt: "balance", concept: "retainedEarnings", label: "Trace to Balance Sheet Equity →" }
      ]
    },
    epsDiluted: {
      easyTag: "Profit per single share",
      plain: "Diluted Earnings Per Share (EPS): Net Income divided by all shares outstanding PLUS employee stock options and restricted stock units.",
      analogy: "Cutting the profit pie into equal slices — including slices promised to employees.",
      buffettCheck: "ALWAYS use Diluted EPS (never Basic). Watch how buybacks boost Diluted EPS faster than Net Income when share count shrinks!",
      redFlag: "Companies touting 'Adjusted Non-GAAP EPS' that ignores Stock-Based Compensation.",
      bridges: [{ stmt: "cashflow", concept: "cfBuybacks", label: "See Share Buybacks Shrinking Share Count" }]
    },
    sharesDiluted: {
      easyTag: "Total slices of the pie",
      plain: "Weighted-Average Diluted Shares Outstanding (in millions): total ownership slices sharing this period's profits.",
      analogy: "How many pizza slices the company is cut into — fewer slices means a bigger piece for you.",
      buffettCheck: "A shrinking diluted share count over 5–10 years (Apple, Alphabet) acts as a silent compounding tailwind for long-term owners.",
      redFlag: "Diluted share count rising 3%–5% every year from heavy employee stock dilution.",
      bridges: [{ stmt: "cashflow", concept: "cfBuybacks", label: "Check Buybacks vs. Dilution" }]
    },

    // ── BALANCE SHEET CONCEPTS ──
    cash: {
      easyTag: "Immediate bank cash",
      plain: "Cash & Cash Equivalents: checking balances, money-market funds, and ultra-safe Treasury bills maturing within 90 days.",
      analogy: "Dollar bills in your wallet plus your instant-access checking account.",
      buffettCheck: "Cash is financial oxygen — it guarantees survival in crises AND MUST match the exact bottom line of the Cash Flow Statement!",
      redFlag: "Cash shrinking rapidly while short-term debt maturities come due within 12 months.",
      bridges: [{ stmt: "cashflow", concept: "cfEndCash", label: "Verify Exact Cash Flow Tie-Out →" }]
    },
    mktSecCurr: {
      easyTag: "Short-term bonds & T-bills",
      plain: "Short-Term Marketable Securities: highly liquid government bonds, corporate notes, and certificates maturing within 1 year.",
      analogy: "Your 6-month high-yield CDs that can be turned into cash quickly.",
      buffettCheck: "Add Cash + Marketable Securities together to see a company's true liquidity war chest.",
      redFlag: "Risky illiquid investments disguised inside 'short-term securities'.",
      bridges: [{ stmt: "cashflow", concept: "cfMktPurch", label: "See Securities Activity on Cash Flow" }]
    },
    ar: {
      easyTag: "Unpaid customer IOUs",
      plain: "Accounts Receivable (Net): money customers already owe for delivered goods/services, typically collected in 30–60 days.",
      analogy: "Your neighbor's tab at the coffee shop: 'I'll pay you Friday.'",
      buffettCheck: "Compare AR growth against Revenue growth. Fast collection (low Days Sales Outstanding) frees up cash.",
      redFlag: "AR growing much faster than Revenue — a major red flag for loose credit or channel stuffing.",
      bridges: [
        { stmt: "income", concept: "revTotal", label: "Compare to Revenue Growth" },
        { stmt: "cashflow", concept: "cfWcAr", label: "See Cash Impact on Cash Flow" }
      ]
    },
    vendorAr: {
      easyTag: "Supplier manufacturing IOUs",
      plain: "Vendor Non-Trade Receivables: specific to hardware giants like Apple that buy components in bulk and sell them to contract assemblers (e.g., Foxconn) who then build finished devices.",
      analogy: "Buying flour in bulk at a discount and handing it to your contract baker on an IOU until they deliver the loaves.",
      buffettCheck: "Shows massive supply-chain purchasing power — Apple negotiates component prices directly at global scale.",
      redFlag: "Unusually large write-downs if a major contract manufacturer runs into financial trouble."
    },
    inv: {
      easyTag: "Unsold goods in warehouses",
      plain: "Inventories: raw materials and finished products sitting in warehouses and stores waiting to be sold.",
      analogy: "Unsold boxes of coffee beans, phones, or groceries stacked in the back room.",
      buffettCheck: "Check Inventory Turnover (COGS ÷ Inventory). Apple and Costco turn inventory lightning-fast, preventing stale obsolescence!",
      redFlag: "Inventory piling up faster than sales — markdowns and margin compression usually follow.",
      bridges: [
        { stmt: "income", concept: "cogsTotal", label: "Compare to Cost of Sales" },
        { stmt: "cashflow", concept: "cfWcInv", label: "See Inventory Cash Drain/Release" }
      ]
    },
    otherCurrAsset: {
      easyTag: "Prepaid bills & short-term items",
      plain: "Prepaid Expenses, Assets Held for Sale & Other Current Assets: items expected to be used or converted to cash within 12 months.",
      analogy: "Rent or insurance you already paid in advance for next quarter.",
      buffettCheck: "Usually a small housekeeping line — unless 'Assets Held for Sale' spikes from a major divestiture (like Coca-Cola refranchising bottlers)."
    },
    totCurrAsset: {
      easyTag: "All liquid assets (< 1 yr)",
      plain: "Total Current Assets: everything the company owns that is already cash or expected to turn into cash within 12 months.",
      analogy: "All the cash, tabs, and sellable stock you can tap this year.",
      buffettCheck: "Divide Total Current Assets ÷ Total Current Liabilities = Current Ratio. Note: elite negative-working-capital giants like Apple & Costco can thrive cleanly even around ~1.0x!"
    },
    mktSecNonCurr: {
      easyTag: "Long-term bonds & reserves",
      plain: "Non-Current Marketable Securities: corporate & government bonds maturing in >1 year held as part of the company's excess cash fortress.",
      analogy: "Long-term savings bonds parked safely earning interest until needed.",
      buffettCheck: "Include Apple's $77B+ non-current marketable securities when calculating its true Net Cash / Debt position!",
      redFlag: "Long-duration bonds carrying large unrealized losses when interest rates jump."
    },
    nonMktSec: {
      easyTag: "Private startup stakes",
      plain: "Non-Marketable Securities: equity stakes in private companies (for Alphabet: SpaceX, Anthropic, and other strategic venture holdings).",
      analogy: "Early shares owned in private neighborhood businesses that aren't traded on the stock exchange yet.",
      buffettCheck: "Revaluations of private stakes can cause huge non-cash swings in GAAP Net Income — always separate them from core operating profits!",
      redFlag: "Opaque private valuations marked up aggressively during hype cycles.",
      bridges: [{ stmt: "income", concept: "otherInc", label: "See Valuation Gains in Other Income" }]
    },
    eqMethod: {
      easyTag: "Co-owned affiliate stakes",
      plain: "Equity Method Investments: strategic 20%–50% ownership stakes in partner companies (like Coca-Cola's global bottling partners).",
      analogy: "Owning 30% of the bottling plants that distribute your syrup worldwide.",
      buffettCheck: "Look at the ratio of Equity Income earned to Equity Method Investments on the balance sheet to judge affiliate returns.",
      redFlag: "Persistent impairments on joint ventures that consume cash instead of paying dividends.",
      bridges: [{ stmt: "income", concept: "eqInc", label: "Trace to Equity Income on P&L" }]
    },
    ppe: {
      easyTag: "Stores, servers & factories",
      plain: "Property, Plant & Equipment (Net): physical land, buildings, warehouses, retail stores, servers, and AI data centers minus cumulative Depreciation.",
      analogy: "Your espresso machines, ovens, and shop building after subtracting past wear.",
      buffettCheck: "Compare Net PP&E growth to CapEx and Depreciation! Alphabet's PP&E jumped $75B in a single year (2025) from its historic AI infrastructure buildout.",
      redFlag: "Huge PP&E growth that fails to generate matching Operating Income growth.",
      bridges: [
        { stmt: "cashflow", concept: "cfCapex", label: "Trace New Additions (CapEx) →" },
        { stmt: "cashflow", concept: "cfDa", label: "Trace Annual Wear (Depreciation) →" }
      ]
    },
    leaseAsset: {
      easyTag: "Right to use leased stores/offices",
      plain: "Operating Lease Right-of-Use Assets: accounting value of long-term store, warehouse, or office leases (paired with Operating Lease Liabilities on the other side).",
      analogy: "Signing a 10-year lease on a storefront gives you a 10-year right to use it (Asset) and a 10-year obligation to pay rent (Liability).",
      buffettCheck: "Check Lease Assets against Lease Liabilities — they largely offset each other on the Balance Sheet."
    },
    goodwill: {
      easyTag: "Premium paid for acquisitions",
      plain: "Goodwill: the extra price paid ABOVE tangible book value when acquiring other companies (e.g., Google buying YouTube/Mandiant, or Coca-Cola buying brands).",
      analogy: "Buying a beloved bakery with $100k of ovens for $400k — the extra $300k is recorded as Goodwill.",
      buffettCheck: "Buffett's 1983 See's Candies lesson: true Economic Goodwill grows in inflation; overpaid Accounting Goodwill eventually gets written off.",
      redFlag: "Goodwill exceeding 50% of Total Assets at a debt-heavy roll-up acquirer."
    },
    trademarks: {
      easyTag: "Iconic brand IP value",
      plain: "Trademarks with Indefinite Lives: acquired brand names (like Costa, fairlife, BODYARMOR) carried on the Balance Sheet unless impaired.",
      analogy: "The legal value of a famous recipe name bought from another founder.",
      buffettCheck: "Note that self-built brands (like original Coca-Cola or Apple) sit at ~$0 on the Balance Sheet — making real brand value a huge hidden asset!",
      redFlag: "Repeated trademark impairment write-downs (like Coca-Cola's $960M BODYARMOR charge in Q4 2025)."
    },
    defTaxAsset: {
      easyTag: "Future tax-bill credits",
      plain: "Deferred Income Tax Assets: timing differences where the company paid more taxes to the IRS today than GAAP recorded, creating future tax-bill reductions.",
      analogy: "Overpaying your estimated tax bill this spring so you owe less next year.",
      buffettCheck: "Useful to know, though rarely a core driver of intrinsic value unless huge."
    },
    otherNonCurrAsset: {
      easyTag: "Misc long-term assets",
      plain: "Other Non-Current Assets: long-term deferred taxes, intangible assets, deposits, and miscellaneous long-lived items.",
      analogy: "Security deposits and long-term prepayments.",
      buffettCheck: "Scan the footnotes if this line grows unusually large relative to Total Assets."
    },
    totAssets: {
      easyTag: "Everything the company owns",
      plain: "Total Assets = Current Assets + Non-Current Assets. Every single dollar here MUST equal Total Liabilities + Total Shareholders' Equity to the exact million!",
      analogy: "Every dollar of cash, inventory, equipment, and buildings owned by the business today.",
      buffettCheck: "Compute ROA (Net Income ÷ Total Assets) and ask: how much profit does this asset base produce?"
    },
    ap: {
      easyTag: "Unpaid bills to suppliers",
      plain: "Accounts Payable: invoices owed to suppliers due in 30–90 days — essentially a 0%-interest working-capital loan from vendors.",
      analogy: "The bill from your coffee roaster that isn't due until the end of next month.",
      buffettCheck: "MAGIC SIGNAL: When Accounts Payable EXCEEDS Inventory (Apple: $70B AP vs $5.7B Inv; Costco: $22.6B AP vs $19.3B Inv), suppliers literally finance the company's inventory for FREE!",
      redFlag: "A struggling business stretching payables past 120 days because it lacks cash.",
      bridges: [{ stmt: "cashflow", concept: "cfWcAp", label: "See Supplier Cash Flow Impact" }]
    },
    divPayable: {
      easyTag: "Declared dividend owed soon",
      plain: "Dividend Payable: a dividend already declared by the Board that hasn't been wired out of the bank account yet (e.g., Costco's massive $13.3B $30/sh special dividend declared in Q1 FY27!).",
      analogy: "Writing a birthday check to your family on Nov 20 that they won't cash until Dec 1.",
      buffettCheck: "Because it's declared, Retained Earnings drops immediately while Cash stays high until payment day — don't mistake this temporary liability for operational distress!",
      bridges: [{ stmt: "balance", concept: "retainedEarnings", label: "See Matching Drop in Retained Earnings" }]
    },
    accruedComp: {
      easyTag: "Earned employee pay owed",
      plain: "Accrued Salaries, Compensation & Benefits: wages, bonuses, and vacation earned by employees before period-end that will be paid on the next payroll date.",
      analogy: "Wages your baristas earned this week that you'll pay out next Friday.",
      buffettCheck: "Normal operating liability that scales cleanly with headcount."
    },
    accruedRevShare: {
      easyTag: "Partner traffic payouts owed",
      plain: "Accrued Revenue Share (Alphabet): Traffic Acquisition Costs (TAC) owed to distribution partners like Apple, Samsung, and publishers.",
      analogy: "Commissions owed to partners who sent customers to your storefront.",
      buffettCheck: "Track TAC as a % of advertising revenue to verify distribution economics stay healthy."
    },
    accruedExp: {
      easyTag: "Other short-term bills & rewards",
      plain: "Other Current Liabilities / Accrued Expenses: taxes payable, customer rebates/rewards, warranties, and short-term operating obligations due within 12 months.",
      analogy: "Utility bills, member cashback rewards, and warranty reserves due this year.",
      buffettCheck: "Normal working-capital float for large consumer & tech platforms."
    },
    defRev: {
      easyTag: "Upfront customer cash (Float!)",
      plain: "Deferred Revenue / Deferred Membership Fees: real cash customers ALREADY paid upfront for annual memberships, gift cards, AppleCare, or cloud contracts not yet delivered.",
      analogy: "Annual gym or Costco membership fees paid in cash today for the next 12 months.",
      buffettCheck: "WARREN & CHARLIE'S FAVORITE 'LIABILITY': Accounting labels it a liability, yet it's really interest-free customer financing ('float')!",
      redFlag: "Deferred Revenue declining unexpectedly can warn of slowing renewals before Revenue drops.",
      bridges: [{ stmt: "income", concept: "revService", label: "Trace Where It Becomes Revenue" }]
    },
    shortDebt: {
      easyTag: "Short-term IOUs & maturing debt",
      plain: "Commercial Paper, Short-Term Notes & Current Portion of Long-Term Debt: financial borrowings that must be repaid or refinanced within 12 months.",
      analogy: "Loan installments coming due over the next 12 months.",
      buffettCheck: "Compare Short-Term Debt directly against Cash & Cash Equivalents — a fortress company can pay off all near-term debt tomorrow morning.",
      redFlag: "Short-term debt far larger than Cash during a credit crunch."
    },
    totCurrLiab: {
      easyTag: "All bills due within 1 year",
      plain: "Total Current Liabilities: all supplier bills, accrued expenses, deferred revenue, and debt maturing within 12 months.",
      analogy: "Every bill, IOU, and prepaid gift card due over the next year.",
      buffettCheck: "Always distinguish FRIENDLY operating liabilities (Accounts Payable, Deferred Revenue) from DANGEROUS financial debt!"
    },
    ltDebt: {
      easyTag: "Long-term bonds & loans",
      plain: "Long-Term Debt: bonds and term loans maturing more than 1 year from now.",
      analogy: "Your 10-year or 30-year shop mortgage.",
      buffettCheck: "Check Net Debt = Total Debt − (Cash + Marketable Securities). Compare Net Debt to annual Free Cash Flow (<3x is safe; negative means Net Cash Fortress!).",
      redFlag: "Debt climbing rapidly just to fund share buybacks or cover weak cash flow.",
      bridges: [
        { stmt: "income", concept: "intExp", label: "Check Interest Expense on P&L" },
        { stmt: "cashflow", concept: "cfDebtIss", label: "See Debt Issued/Repaid on Cash Flow" }
      ]
    },
    leaseLiab: {
      easyTag: "Long-term rent obligations",
      plain: "Long-Term Operating Lease Liabilities: present value of multi-year rent commitments on warehouses, data centers, and offices.",
      analogy: "Remaining years of rent owed on your store lease.",
      buffettCheck: "Paired with Operating Lease Assets on the left side of the Balance Sheet."
    },
    defTaxLiab: {
      easyTag: "Future tax bills deferred",
      plain: "Deferred Income Tax Liabilities: taxes legally deferred to future years (for example, accelerated tax depreciation on equipment or unrealized investment gains).",
      analogy: "An interest-free loan from the IRS that you don't pay until years later.",
      buffettCheck: "Buffett famously calls Berkshire's massive deferred tax liabilities an interest-free 'float' from Uncle Sam."
    },
    otherNonCurrLiab: {
      easyTag: "Long-term taxes & misc obligations",
      plain: "Other Non-Current Liabilities: long-term income taxes payable, warranty reserves, pensions, and other long-term obligations.",
      analogy: "Long-term commitments due more than a year out.",
      buffettCheck: "Check footnotes for large tax disputes or underfunded pension obligations."
    },
    totLiab: {
      easyTag: "Everything owed to outsiders",
      plain: "Total Liabilities = Current Liabilities + Non-Current Liabilities. Every claim held by suppliers, employees, customers (deferred rev), tax authorities, and lenders.",
      analogy: "Total IOUs owed to everyone outside the ownership group.",
      buffettCheck: "Never judge leverage by Total Liabilities alone — separate non-interest operating float (AP, Deferred Rev) from interest-bearing Debt!"
    },
    commonApic: {
      easyTag: "Original & employee stock capital",
      plain: "Common Stock & Additional Paid-In Capital (APIC): original capital raised when shares were issued plus cumulative employee stock-based compensation credited to equity.",
      analogy: "The original seed money put in by founders and early shareholders.",
      buffettCheck: "Healthy mature compounders fund growth from Retained Earnings rather than repeatedly selling new stock."
    },
    retainedEarnings: {
      easyTag: "All lifetime profits kept inside",
      plain: "Retained Earnings (or Accumulated Deficit): cumulative lifetime Net Income minus cumulative Dividends and certain Share Buybacks.",
      analogy: "Every dollar of past profit kept inside the business instead of mailed out to owners.",
      buffettCheck: "WHY APPLE SHOWS AN 'ACCUMULATED DEFICIT': Apple isn't losing money — it earned $112B in FY25! It simply returned $700B+ via buybacks & dividends over the last decade, which reduces Retained Earnings!",
      redFlag: "An Accumulated Deficit at a young unprofitable company means cumulative lifetime losses — very different from Apple's buyback-driven deficit!",
      bridges: [
        { stmt: "income", concept: "ni", label: "Trace Net Income Flowing In →" },
        { stmt: "cashflow", concept: "cfBuybacks", label: "See Buybacks Reducing Equity →" }
      ]
    },
    aoci: {
      easyTag: "FX & bond paper swings",
      plain: "Accumulated Other Comprehensive Income / (Loss): unrealized foreign-currency translation swings and bond price fluctuations that bypass the Income Statement.",
      analogy: "Currency exchange-rate shifts on your overseas shops that haven't been converted back to U.S. dollars.",
      buffettCheck: "Global brands like Coca-Cola carry big negative AOCI simply because foreign currencies weakened vs. the U.S. dollar over decades."
    },
    treasuryStock: {
      easyTag: "Cumulative shares bought back",
      plain: "Treasury Stock (at cost): cumulative cash spent repurchasing the company's own shares (shown as a negative number inside Equity).",
      analogy: "Buying out former partners so remaining owners own a bigger piece of the business.",
      buffettCheck: "Huge negative Treasury Stock (like Coca-Cola's -$56.4B) makes Book Equity look small and inflates ROE — always inspect Economic ROIC alongside ROE!",
      bridges: [{ stmt: "cashflow", concept: "cfBuybacks", label: "See Recent Buybacks on Cash Flow" }]
    },
    totEquity: {
      easyTag: "Owners' accounting net worth",
      plain: "Total Shareholders' Equity (Book Value) = Total Assets − Total Liabilities. What remains for shareholders on paper.",
      analogy: "Your house's value minus your mortgage = your home equity.",
      buffettCheck: "Remember Buffett's key distinction: Accounting Book Value can be tiny compared to Intrinsic Value for high-ROIC brands and heavy share repurchasers!"
    },
    totLiabEq: {
      easyTag: "Must equal Total Assets 100%",
      plain: "Total Liabilities & Shareholders' Equity: ALWAYS matches Total Assets to the exact penny/million — proof of double-entry accounting integrity.",
      analogy: "Every dollar of stuff you own was funded either by borrowing or by owners."
    },

    // ── CASH FLOW STATEMENT CONCEPTS ──
    cfNi: {
      easyTag: "Copied from Income Statement",
      plain: "Starting Line of Cash Flow: exact Net Income from the bottom of the Income Statement. Everything below converts this accounting profit into actual bank cash.",
      analogy: "Starting with your notebook profit tally before counting the bills inside the cash register.",
      buffettCheck: "Over 3–5 years, Operating Cash Flow should equal or beat Net Income.",
      bridges: [{ stmt: "income", concept: "ni", label: "Verify Against Income Statement →" }]
    },
    cfDa: {
      easyTag: "Add back non-cash wear",
      plain: "Depreciation & Amortization Add-Back: D&A reduced Net Income even though $0 cash left the bank today, so we add it back here.",
      analogy: "Adding back the $100 juicer wear-and-tear note because you bought the juicer years ago.",
      buffettCheck: "WARNING: Adding D&A back reconciles today's bank balance, NOT free money — subtract real Maintenance CapEx below to get Buffett's Owner Earnings!",
      bridges: [{ stmt: "balance", concept: "ppe", label: "Check PP&E on Balance Sheet" }]
    },
    cfSbc: {
      easyTag: "Employee stock pay (Watch!)",
      plain: "Stock-Based Compensation Expense: employees were paid in shares instead of cash, so GAAP adds it back to Operating Cash Flow.",
      analogy: "Paying baristas with slices of ownership instead of dollar bills — cash stays higher today, but your ownership shrinks!",
      buffettCheck: "CRITICAL OMAHA RULE: Buffett & Munger treat SBC as a REAL economic expense! Always mentally subtract SBC from Free Cash Flow to compute True Owner Earnings.",
      redFlag: "Tech firms advertising '30% Free Cash Flow margin' when half of it is just SBC added back.",
      bridges: [{ stmt: "income", concept: "sharesDiluted", label: "Check Diluted Share Count" }]
    },
    cfDefTax: {
      easyTag: "Timing gap: GAAP vs IRS tax",
      plain: "Deferred Income Taxes: difference between tax expense booked on the Income Statement and actual cash taxes wired to governments this period.",
      analogy: "Bookkeeping tax owed later vs. the actual check mailed to the IRS today.",
      buffettCheck: "Usually averages out over multi-year cycles; watch for big one-time swings."
    },
    cfSecGain: {
      easyTag: "Strip out paper stock gains",
      plain: "Unrealized (Gain) / Loss on Debt & Equity Securities: because GAAP forced paper stock gains into Net Income, Cash Flow SUBTRACTS them back out since $0 cash was collected!",
      analogy: "Your neighbor's house rose in value on paper — you subtract that paper gain when counting actual cash in your wallet.",
      buffettCheck: "LOOK AT ALPHABET FY25: Net Income included a massive $24.6B non-cash gain on private/equity securities — Cash Flow strips all -$24.6B right back out!",
      bridges: [{ stmt: "income", concept: "otherInc", label: "Trace Paper Gain on Income Statement →" }]
    },
    cfOtherNonCash: {
      easyTag: "Other non-cash adjustments",
      plain: "Other Non-Cash Operating Items: non-cash lease amortization, asset impairments, equity-method earnings not yet paid as dividends, and FX adjustments.",
      analogy: "Cleaning out remaining paper-only accounting entries to isolate real cash.",
      buffettCheck: "Large positive add-backs here often reveal big non-cash write-downs (like Coca-Cola's $1.05B impairment charges)."
    },
    cfWcAr: {
      easyTag: "Cash tied up in / freed from IOUs",
      plain: "Changes in Accounts Receivable: when customers owe MORE (+AR on Balance Sheet), that USES cash (− here); when they pay down tabs (−AR), cash FLOWS IN (+ here).",
      analogy: "Letting neighbors run up bigger tabs leaves less cash in your register today.",
      buffettCheck: "Persistent big negative AR cash outflows are an early warning of collection trouble.",
      bridges: [{ stmt: "balance", concept: "ar", label: "Check Accounts Receivable on BS" }]
    },
    cfWcInv: {
      easyTag: "Cash spent on / freed from stock",
      plain: "Changes in Inventories: stocking more merchandise USES cash (−); selling down warehouse stock FREES cash (+).",
      analogy: "Buying extra cases of beans before holiday season temporarily drains cash.",
      buffettCheck: "Healthy retailers build inventory ahead of Q4 holidays and turn it into cash right after.",
      bridges: [{ stmt: "balance", concept: "inv", label: "Check Inventories on BS" }]
    },
    cfWcAp: {
      easyTag: "Supplier timing cash flow",
      plain: "Changes in Accounts Payable: owing suppliers more (+AP) KEEPS cash in your bank (+); paying down supplier bills (−AP) uses cash (−).",
      analogy: "Getting 60 days to pay your supplier lets you hold onto cash longer.",
      buffettCheck: "Elite scale buyers generate positive working-capital cash as they grow!",
      bridges: [{ stmt: "balance", concept: "ap", label: "Check Accounts Payable on BS" }]
    },
    cfWcOther: {
      easyTag: "Working capital & float timing",
      plain: "Changes in Other Operating Assets & Liabilities (Deferred Revenue, Accrued Expenses, Taxes Payable, Working Capital): net cash timing from everyday operations.",
      analogy: "Collecting upfront memberships (+cash) vs. paying off accrued bonuses or milestone obligations (−cash).",
      buffettCheck: "Check for huge one-time outflows — e.g., Coca-Cola paid $6.1B in Q1 2025 for its fairlife acquisition milestone, temporarily cutting CFO in half!",
      bridges: [{ stmt: "balance", concept: "defRev", label: "Check Deferred Revenue Float on BS" }]
    },
    cfCfo: {
      easyTag: "Total real cash from operations",
      plain: "Cash Flow from Operations (CFO): the total real spendable cash generated by the core business engine during the period.",
      analogy: "Actual net cash piled into the register after running the business for the year.",
      buffettCheck: "Divide CFO ÷ Net Income = Cash Conversion. Great businesses convert ~100%+ of Net Income into Operating Cash Flow over time!",
      redFlag: "CFO persistently lagging far below Net Income.",
      bridges: [{ stmt: "income", concept: "ni", label: "Compare CFO vs. Net Income →" }]
    },
    cfCapex: {
      easyTag: "Cash spent on equipment & servers",
      plain: "Capital Expenditures (CapEx): real cash spent buying factories, stores, warehouses, machinery, servers, and AI data centers.",
      analogy: "Buying new espresso machines or building a brand-new store across town.",
      buffettCheck: "FREE CASH FLOW = CFO − CapEx! Compare CapEx to Depreciation: when CapEx is 4x Depreciation (Alphabet's $91.4B AI buildout), management is making a massive bet on future growth.",
      redFlag: "High CapEx that never produces matching future profit growth.",
      bridges: [{ stmt: "balance", concept: "ppe", label: "Trace CapEx into Balance Sheet PP&E →" }]
    },
    cfMktPurch: {
      easyTag: "Parking spare cash in bonds",
      plain: "Purchases of Marketable Securities: investing surplus cash into Treasury bills and investment-grade bonds (NOT a business expense — just moving cash to a savings bond).",
      analogy: "Moving extra checking-account cash into 1-year Treasury bills.",
      buffettCheck: "Always ignore routine bond purchases/maturities when computing Free Cash Flow — they are just treasury management."
    },
    cfMktProc: {
      easyTag: "Bonds maturing back to cash",
      plain: "Proceeds from Maturities & Sales of Marketable Securities: bonds maturing or sold back into regular bank cash.",
      analogy: "Cashing in a matured CD back into your checking account.",
      buffettCheck: "Apple often lets bonds mature (+$53.8B in FY25) to fund its massive share buybacks without taking on new debt!"
    },
    cfAcq: {
      easyTag: "Buying or selling businesses",
      plain: "Acquisitions & Divestitures (Net): cash spent buying entire companies or private stakes, or cash received from selling subsidiaries.",
      analogy: "Buying the rival bakery across town (or selling off a non-core kiosk).",
      buffettCheck: "Watch serial acquirers: if a firm spends 100% of Free Cash Flow on M&A every year just to keep revenue growing, its organic moat may be weak."
    },
    cfOtherInv: {
      easyTag: "Other investing cash flows",
      plain: "Other Investing Activities: miscellaneous capital outlays, hedging collateral, or non-marketable investments.",
      analogy: "Minor equipment disposals or side-investment cash movements.",
      buffettCheck: "Usually minor — scan footnotes only if it becomes a major line."
    },
    cfCfi: {
      easyTag: "Total cash spent reinvesting",
      plain: "Net Cash Provided by / (Used in) Investing Activities (CFI): net cash spent on CapEx, acquisitions, and net bond purchases/maturities.",
      analogy: "Total money spent upgrading the business and managing your savings investments.",
      buffettCheck: "A negative CFI is usually HEALTHY for a growing business investing in high-ROIC warehouses, servers, or T-bills."
    },
    cfBuybacks: {
      easyTag: "Retiring shares for owners",
      plain: "Repurchases of Common Stock: cash used to buy back and permanently retire shares from the open market.",
      analogy: "Using surplus cash to buy out co-owners so your slice of every future dollar of profit grows automatically.",
      buffettCheck: "Buffett's golden rule: buybacks are brilliant BELOW conservative intrinsic value and value-destructive above it!",
      redFlag: "Spending billions on buybacks while Diluted Share Count still grows from excessive stock grants.",
      bridges: [
        { stmt: "income", concept: "sharesDiluted", label: "Check Diluted Share Count Reduction" },
        { stmt: "balance", concept: "retainedEarnings", label: "See Impact on Equity" }
      ]
    },
    cfDividends: {
      easyTag: "Cash checks mailed to owners",
      plain: "Cash Dividends Paid: direct cash distributions paid to shareholders every quarter.",
      analogy: "Splitting leftover register cash directly with your shop's owners.",
      buffettCheck: "Check Dividend Safety: Dividends ÷ Free Cash Flow should sit comfortably below 65%–70%. Coca-Cola has raised its dividend for 63 straight years!",
      redFlag: "Borrowing debt to pay a dividend that Free Cash Flow cannot cover."
    },
    cfTaxAwards: {
      easyTag: "Tax cash on employee stock",
      plain: "Payments for Taxes Related to Net Share Settlement of Equity Awards: real cash the company pays the IRS on employees' behalf when RSUs vest (reducing share dilution).",
      analogy: "Paying the payroll tax withholding in cash so employees don't have to dump shares on the market.",
      buffettCheck: "PRO TIP: Many investors miss this multi-billion-dollar cash outflow ($6B at Apple, $14B at Alphabet)! It's a real cash cost of Stock-Based Compensation."
    },
    cfDebtIss: {
      easyTag: "Cash borrowed from lenders",
      plain: "Proceeds from Issuance of Debt: new cash raised by issuing corporate bonds or short-term notes.",
      analogy: "Taking out a new business loan — cash goes up, debt goes up, profit stays $0.",
      buffettCheck: "Ask WHY the company borrowed: funding high-ROIC AI infrastructure (Alphabet) or refinancing cheap debt is very different from plugging operating losses.",
      bridges: [{ stmt: "balance", concept: "ltDebt", label: "Check Long-Term Debt on BS" }]
    },
    cfDebtRepay: {
      easyTag: "Paying back debt principal",
      plain: "Repayments of Debt & Commercial Paper: cash used to pay down maturing bonds or short-term notes.",
      analogy: "Making principal payments to shrink your shop's mortgage.",
      buffettCheck: "Paying down debt cleanly out of organic Free Cash Flow strengthens the balance sheet."
    },
    cfOtherFin: {
      easyTag: "Other financing cash flows",
      plain: "Other Financing Activities: stock option exercise proceeds, finance lease principal payments, or minority-interest sales.",
      analogy: "Minor financing adjustments with lenders or co-owners.",
      buffettCheck: "Check if stock issuance proceeds are offsetting dilution or funding losses."
    },
    cfCff: {
      easyTag: "Total cash with bankers & owners",
      plain: "Net Cash Provided by / (Used in) Financing Activities (CFF): net cash from borrowing/repaying debt, buying back shares, and paying dividends.",
      analogy: "Total money flowing between your shop, your bank, and your owners.",
      buffettCheck: "A large NEGATIVE CFF at mature cash cows (Apple: -$120.7B!) is actually wonderful — it means the business is showering owners with buybacks and dividends!"
    },
    cfFx: {
      easyTag: "Foreign currency cash translation",
      plain: "Effect of Exchange Rate Changes on Cash: accounting adjustment translating foreign bank balances into U.S. dollars at period-end exchange rates.",
      analogy: "Holding €1,000 in a European bank account whose U.S.-dollar value shifts slightly with the euro.",
      buffettCheck: "Small non-operational adjustment needed so Cash Flow ties out to the exact penny."
    },
    cfNetChg: {
      easyTag: "Net cash gained or used",
      plain: "Net Increase / (Decrease) in Cash = Operating CF + Investing CF + Financing CF ± FX Effect.",
      analogy: "Whether your checking account ended the year higher or lower than it started.",
      buffettCheck: "A slight drop in Cash is completely fine if the company voluntarily returned $100B+ in buybacks or invested in T-bills."
    },
    cfBegCash: {
      easyTag: "Checking balance on Day 1",
      plain: "Cash & Cash Equivalents at Beginning of Period: the exact ending cash balance from the prior period's Balance Sheet.",
      analogy: "How much cash was in the register on January 1st morning.",
      buffettCheck: "Always verify Beginning Cash + Net Change = Ending Cash!"
    },
    cfEndCash: {
      easyTag: "Final cash — matches Balance Sheet!",
      plain: "Cash & Cash Equivalents at End of Period: MUST match Cash & Cash Equivalents on the top line of the Balance Sheet (after adjusting for any Restricted Cash).",
      analogy: "Counting every dollar in the drawer on Dec 31 — proof that zero dollars vanished.",
      buffettCheck: "The ultimate double-entry truth check sealing all three financial statements into one unified machine!",
      bridges: [{ stmt: "balance", concept: "cash", label: "Verify Exact Balance Sheet Cash Match →" }]
    }
  },

  companies: [
    // =========================================================================
    // 1. APPLE INC. (AAPL) — Official SEC FY2025 10-K & Q1 FY2026 10-Q
    // =========================================================================
    {
      id: "aapl",
      ticker: "AAPL",
      name: "Apple Inc.",
      archetype: "Consumer Ecosystem & Buyback Machine",
      tagline: "46.9% Gross Margin · Negative Working Capital · $90B+/yr Share Buybacks",
      whyStudy: "Berkshire's greatest dollar investment ever. Teaches how Services boost margins, how negative working capital funds growth for free, and why massive buybacks create an 'Accumulated Deficit' at a $112B profit machine.",
      secUrl: "https://www.sec.gov/Archives/edgar/data/320193/000032019325000079/aapl-20250927.htm",
      periods: {
        annual: {
          label: "Annual · FY2025 (10-K)",
          shortLabel: "FY2025 Annual",
          currCol: "FY2025",
          priorCol: "FY2024",
          asOf: "12 Months Ended Sep 27, 2025 (vs. Sep 28, 2024)",
          secFilingUrl: "https://www.apple.com/newsroom/pdfs/fy2025-q4/FY25_Q4_Consolidated_Financial_Statements.pdf",
          periodNote: "Full-year 10-K smooths out holiday spikes: Apple crossed $416.2B in sales (+6.4%), expanded Gross Margin to 46.9% as Services hit $109.2B (75.4% gross margin!), and returned $106.1B via buybacks & dividends.",
          income: {
            revenue: 416161,
            dollarSplit: { cogs: 53.1, opex: 14.9, tax: 5.0, net: 26.9 },
            segments: [
              { name: "iPhone", curr: 209586, prior: 201183 },
              { name: "Services (App Store, iCloud, Pay)", curr: 109158, prior: 96169 },
              { name: "Wearables, Home & Accessories", curr: 35686, prior: 37005 },
              { name: "Mac", curr: 33708, prior: 29984 },
              { name: "iPad", curr: 28023, prior: 26694 }
            ],
            lines: [
              { concept: "revProduct", label: "Products Net Sales", curr: 307003, prior: 294866, kind: "item", note: "iPhone ($209.6B), Wearables ($35.7B), Mac ($33.7B), and iPad ($28.0B) — hardware creates the 2.5B active device base." },
              { concept: "revService", label: "Services Net Sales", curr: 109158, prior: 96169, kind: "item", note: "Grew +13.5% to $109.2B (26% of revenue) at an astonishing 75.4% gross margin — the engine lifting Apple's overall margins!" },
              { concept: "revTotal", label: "Total Net Sales", curr: 416161, prior: 391035, kind: "total", note: "Record $416.2B annual revenue (+6.4% YoY). Americas ($178.4B) and Europe ($111.0B) drove growth." },
              { concept: "cogsProduct", label: "Cost of Sales — Products", curr: -194116, prior: -185233, kind: "minus", note: "Products Gross Margin = ($307.0B − $194.1B) ÷ $307.0B = 36.8% — extraordinary for physical consumer hardware." },
              { concept: "cogsService", label: "Cost of Sales — Services", curr: -26844, prior: -25119, kind: "minus", note: "Services Gross Margin = ($109.2B − $26.8B) ÷ $109.2B = 75.4% — over double hardware's margin!" },
              { concept: "cogsTotal", label: "Total Cost of Sales", curr: -220960, prior: -210352, kind: "minus", note: "53.1 cents of every Apple dollar goes to direct hardware components, assembly, and service delivery." },
              { concept: "grossProfit", label: "Gross Margin (Gross Profit)", curr: 195201, prior: 180683, kind: "subtotal", note: "46.9% Gross Margin (up from 46.2% in FY24) — $195.2B of raw gross profit!" },
              { concept: "rd", label: "Research & Development (R&D)", curr: -34550, prior: -31370, kind: "minus", note: "8.3% of sales invested in Apple Silicon (M-series/A-series chips), iOS, and Apple Intelligence." },
              { concept: "sga", label: "Selling, General & Administrative", curr: -27601, prior: -26097, kind: "minus", note: "Just 6.6% of sales! Apple's brand sells itself — astonishing operating leverage." },
              { concept: "totOpex", label: "Total Operating Expenses", curr: -62151, prior: -57467, kind: "minus", note: "Combined R&D + SG&A consumes only 14.9% of sales." },
              { concept: "ebit", label: "Operating Income (EBIT)", curr: 133050, prior: 123216, kind: "subtotal", note: "32.0% Operating Margin (+8.0% YoY) — $133.1B of pure core operating profit!" },
              { concept: "otherInc", label: "Other Income / (Expense), Net", curr: -321, prior: 269, kind: "item", note: "Near zero: interest earned on Apple's $132B cash/securities roughly offsets interest paid on its $98.7B debt." },
              { concept: "ebt", label: "Income Before Income Taxes", curr: 132729, prior: 123485, kind: "subtotal", note: "$132.7B pre-tax profit (+7.5% YoY)." },
              { concept: "tax", label: "Provision for Income Taxes", curr: -20719, prior: -29749, kind: "minus", note: "15.6% effective tax rate in FY25 (FY24 was elevated to 24.1% by a one-time $10.2B EU State Aid tax charge in Ireland)." },
              { concept: "ni", label: "Net Income", curr: 112010, prior: 93736, kind: "final", note: "$112.0B Net Income (26.9% Net Margin) — nearly 27 cents of pure bottom-line profit from every dollar of sales!" },
              { concept: "epsDiluted", label: "Diluted Earnings Per Share ($)", curr: 7.46, prior: 6.08, kind: "perShare", note: "Diluted EPS jumped +22.7% (faster than Net Income's +19.5%) because Apple shrank its diluted share count by 403M shares!" },
              { concept: "sharesDiluted", label: "Diluted Shares Outstanding (M)", curr: 15005, prior: 15408, kind: "shares", note: "Share count shrank −2.6% in one year thanks to $90.7B in buybacks — growing every continuing owner's slice." }
            ]
          },
          balance: {
            asOfCurr: "Sep 27, 2025",
            asOfPrior: "Sep 28, 2024",
            totalAssets: 359241,
            totalLiab: 285508,
            totalEquity: 73733,
            cashAndSec: 132420,
            totalDebt: 98657,
            currAssets: 147957,
            currLiab: 165631,
            assets: [
              { concept: "cash", label: "Cash and Cash Equivalents", curr: 35934, prior: 29943, group: "Current Assets", note: "Matches the exact Ending Cash ($35,934M) on Apple's FY25 Cash Flow Statement!" },
              { concept: "mktSecCurr", label: "Marketable Securities (Current)", curr: 18763, prior: 35228, group: "Current Assets", note: "Short-term Treasury & corporate bonds readily convertible to cash." },
              { concept: "ar", label: "Accounts Receivable, Net", curr: 39777, prior: 33410, group: "Current Assets", note: "Owed primarily by telecom carriers and retail partners (~35 days of sales)." },
              { concept: "vendorAr", label: "Vendor Non-Trade Receivables", curr: 33180, prior: 32833, group: "Current Assets", note: "Components Apple buys in bulk and supplies to contract manufacturers (Foxconn, Pegatron)." },
              { concept: "inv", label: "Inventories", curr: 5718, prior: 7286, group: "Current Assets", note: "Only $5.7B of inventory to support $416B of sales — Apple turns inventory ~39x per year (every ~9 days)!" },
              { concept: "otherCurrAsset", label: "Other Current Assets", curr: 14585, prior: 14287, group: "Current Assets", note: "Prepaid expenses and short-term tax/other assets." },
              { concept: "totCurrAsset", label: "Total Current Assets", curr: 147957, prior: 152987, group: "Current Assets", kind: "subtotal", note: "Liquid assets convert to cash faster than Apple has to pay its suppliers." },
              { concept: "mktSecNonCurr", label: "Marketable Securities (Non-Current)", curr: 77723, prior: 91479, group: "Non-Current Assets", note: "Combined with current cash & securities = $132.4B total liquidity war chest!" },
              { concept: "ppe", label: "Property, Plant & Equipment, Net", curr: 49834, prior: 45680, group: "Non-Current Assets", note: "Data centers, retail stores, tooling, and corporate campuses — generating $133B EBIT on just $49.8B Net PP&E!" },
              { concept: "otherNonCurrAsset", label: "Other Non-Current Assets", curr: 83727, prior: 74834, group: "Non-Current Assets", note: "Deferred tax assets, operating lease ROU assets, and long-term commitments." },
              { concept: "totAssets", label: "TOTAL ASSETS", curr: 359241, prior: 364980, group: "Total", kind: "total", note: "Exact balance check: $359,241M Assets = $285,508M Liabilities + $73,733M Equity." }
            ],
            claims: [
              { concept: "ap", label: "Accounts Payable", curr: 69860, prior: 68960, group: "Current Liabilities", note: "LOOK AT THIS MIRACLE: $69.9B owed to suppliers vs. just $5.7B Inventory — suppliers finance Apple's hardware chain with $64B of free float!" },
              { concept: "accruedExp", label: "Other Current Liabilities", curr: 66387, prior: 78304, group: "Current Liabilities", note: "Accrued taxes, marketing, warranties, and customer obligations (down from FY24's $15.8B EU tax accrual)." },
              { concept: "defRev", label: "Deferred Revenue", curr: 9055, prior: 8249, group: "Current Liabilities", note: "Upfront cash collected for AppleCare, gift cards, and subscriptions — 0%-interest customer float!" },
              { concept: "shortDebt", label: "Commercial Paper & Current Term Debt", curr: 20329, prior: 20879, group: "Current Liabilities", note: "$7,979M commercial paper + $12,350M term debt due within 12 months — easily covered by $35.9B cash." },
              { concept: "totCurrLiab", label: "Total Current Liabilities", curr: 165631, prior: 176392, group: "Current Liabilities", kind: "subtotal", note: "Current Ratio is 0.89x — NOT a sign of distress at Apple! Negative working capital is a superpower when you collect cash fast and pay suppliers slowly." },
              { concept: "ltDebt", label: "Term Debt (Non-Current)", curr: 78328, prior: 85750, group: "Non-Current Liabilities", note: "Total Debt = $98.7B vs. $132.4B Cash & Securities = +$33.8B NET CASH FORTRESS!" },
              { concept: "otherNonCurrLiab", label: "Other Non-Current Liabilities", curr: 41549, prior: 45888, group: "Non-Current Liabilities", note: "Long-term tax payables, lease liabilities, and long-term deferred revenue." },
              { concept: "totLiab", label: "TOTAL LIABILITIES", curr: 285508, prior: 308030, group: "Total Liabilities", kind: "subtotal", note: "Over half of Apple's liabilities are interest-free operating payables & float, not bank debt." },
              { concept: "commonApic", label: "Common Stock & Paid-In Capital", curr: 93568, prior: 83276, group: "Shareholders' Equity", note: "Rises each year as employee Stock-Based Compensation ($12.9B) vests." },
              { concept: "retainedEarnings", label: "Accumulated Deficit (Buyback Effect!)", curr: -14264, prior: -19154, group: "Shareholders' Equity", note: "DON'T BE FOOLED BY THE WORD 'DEFICIT': Apple earned $112B in FY25! It retired $90.7B of stock directly against Retained Earnings, keeping Book Equity intentionally lean." },
              { concept: "aoci", label: "Accumulated Other Comprehensive Loss", curr: -5571, prior: -7172, group: "Shareholders' Equity", note: "Unrealized FX and bond-portfolio mark-to-market adjustments." },
              { concept: "totEquity", label: "TOTAL SHAREHOLDERS' EQUITY", curr: 73733, prior: 56950, group: "Shareholders' Equity", kind: "subtotal", note: "Accounting ROE = $112B ÷ $73.7B = 152% because buybacks keep Equity tiny!" },
              { concept: "totLiabEq", label: "TOTAL LIABILITIES & EQUITY", curr: 359241, prior: 364980, group: "Total", kind: "total", note: "Matches Total Assets ($359,241M) to the exact million!" }
            ]
          },
          cashflow: {
            begCash: 29943,
            cfo: 111482,
            cfi: 15195,
            cff: -120686,
            fx: 0,
            endCash: 35934,
            bsCashMatch: 35934,
            capex: 12715,
            sbc: 12863,
            buybacks: 90711,
            dividends: 15421,
            netIncome: 112010,
            lines: [
              { concept: "cfNi", label: "Net Income (Start)", curr: 112010, prior: 93736, bucket: "Operating Activities (The Engine)", kind: "start", note: "Exact copy of FY25 Net Income from the Income Statement." },
              { concept: "cfDa", label: "+ Depreciation & Amortization", curr: 11698, prior: 11445, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Non-cash wear on retail stores, servers, and tooling — roughly matches Apple's $12.7B CapEx!" },
              { concept: "cfSbc", label: "+ Share-Based Compensation", curr: 12863, prior: 11688, bucket: "Operating Activities (The Engine)", kind: "warn", note: "OMAHA CHECK: Deduct $12.9B SBC from $98.8B FCF → $85.9B True SBC-Adjusted Owner Earnings!" },
              { concept: "cfOtherNonCash", label: "± Other Non-Cash Adjustments", curr: -89, prior: -2266, bucket: "Operating Activities (The Engine)", kind: "item", note: "Minor deferred tax and other non-cash items." },
              { concept: "cfWcAr", label: "± Accounts & Vendor Receivables", curr: -7029, prior: -5144, bucket: "Operating Activities (The Engine)", kind: "minus", note: "AR (-$6,682M) + Vendor Non-Trade Receivables (-$347M) grew with stronger FY25 sales." },
              { concept: "cfWcInv", label: "± Inventories", curr: 1400, prior: -1046, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Leaner inventory freed up +$1.4B of cash!" },
              { concept: "cfWcAp", label: "± Accounts Payable", curr: 902, prior: 6020, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Higher supplier payables kept +$0.9B extra cash inside Apple." },
              { concept: "cfWcOther", label: "± Other Operating Assets & Liabilities", curr: -20273, prior: 3821, bucket: "Operating Activities (The Engine)", kind: "minus", note: "Includes -$9,197M other assets & -$11,076M other liabilities (paying out the EU Ireland tax settlement; cash taxes paid jumped to $43.4B)." },
              { concept: "cfCfo", label: "= Cash Generated by Operating Activities (CFO)", curr: 111482, prior: 118254, bucket: "Operating Activities (The Engine)", kind: "subtotal", note: "99.5% Cash Conversion (CFO $111.5B ≈ Net Income $112.0B) even while paying $43.4B in cash taxes!" },
              { concept: "cfCapex", label: "− Capital Expenditures (PP&E)", curr: -12715, prior: -9447, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Asset-light marvel: Apple spends just 3.1% of revenue on CapEx (vs. Alphabet's 22.7%!) → $98.8B Free Cash Flow!" },
              { concept: "cfMktPurch", label: "− Purchases of Marketable Securities", curr: -24407, prior: -48656, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Treasury bond portfolio management." },
              { concept: "cfMktProc", label: "+ Maturities & Sales of Marketable Securities", curr: 53797, prior: 62346, bucket: "Investing Activities (Reinvestment)", kind: "plus", note: "$40,907M maturities + $12,890M sales = +$29.4B net cash harvested from Apple's bond reserve." },
              { concept: "cfOtherInv", label: "− Other Investing Activities", curr: -1480, prior: -1308, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Small acquisitions and strategic investments." },
              { concept: "cfCfi", label: "= Cash Generated by Investing Activities (CFI)", curr: 15195, prior: 2935, bucket: "Investing Activities (Reinvestment)", kind: "subtotal", note: "Positive CFI because bond maturities exceeded new bond purchases + CapEx." },
              { concept: "cfBuybacks", label: "− Repurchases of Common Stock", curr: -90711, prior: -94949, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "$90.7 BILLION in share buybacks in one year — the largest capital-return engine in corporate history!" },
              { concept: "cfDividends", label: "− Dividends & Dividend Equivalents", curr: -15421, prior: -15234, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Ultra-safe 15.6% payout ratio ($15.4B ÷ $98.8B FCF)." },
              { concept: "cfTaxAwards", label: "− Taxes on Net Share Settlement of Awards", curr: -5960, prior: -5441, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Real cash paid to tax authorities when employee RSUs vested." },
              { concept: "cfDebtIss", label: "+ Proceeds from Term Debt Issuance", curr: 4481, prior: 0, bucket: "Financing Activities (Bankers & Owners)", kind: "plus", note: "Refinancing long-term bonds." },
              { concept: "cfDebtRepay", label: "− Repayments of Debt & Commercial Paper", curr: -12964, prior: -5998, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Paid down -$10,932M term debt and -$2,032M commercial paper — net debt reduction!" },
              { concept: "cfOtherFin", label: "− Other Financing Activities", curr: -111, prior: -361, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Minor financing items." },
              { concept: "cfCff", label: "= Cash Used in Financing Activities (CFF)", curr: -120686, prior: -121983, bucket: "Financing Activities (Bankers & Owners)", kind: "subtotal", note: "Almost every penny went directly back to shareholders and paying down debt." },
              { concept: "cfNetChg", label: "Net Increase / (Decrease) in Cash", curr: 5991, prior: -794, bucket: "Cash Tie-Out", kind: "item", note: "$111,482M + $15,195M − $120,686M = +$5,991M exact net increase!" },
              { concept: "cfBegCash", label: "Beginning Cash & Equivalents", curr: 29943, prior: 30737, bucket: "Cash Tie-Out", kind: "item", note: "Exact ending cash from FY2024 Balance Sheet." },
              { concept: "cfEndCash", label: "= Ending Cash & Equivalents", curr: 35934, prior: 29943, bucket: "Cash Tie-Out", kind: "final", note: "$29,943M + $5,991M = $35,934M — matches Apple's Balance Sheet Cash to the exact million!" }
            ]
          }
        },
        quarterly: {
          label: "Quarterly · Q1 FY2026 (10-Q)",
          shortLabel: "Q1 FY26 Quarter",
          currCol: "Q1 FY26",
          priorCol: "Q1 FY25",
          asOf: "3 Months Ended Dec 27, 2025 (vs. Dec 28, 2024)",
          secFilingUrl: "https://www.sec.gov/Archives/edgar/data/320193/000032019326000005/a8-kex991q1202612272025.htm",
          periodNote: "WHY QUARTERLY MATTERS: Q1 (Oct–Dec) is Apple's monster holiday quarter — $143.8B in just 90 days (+15.7% YoY!), generating $53.9B of Operating Cash Flow in a single quarter. Never annualize Q1 × 4 blindly!",
          income: {
            revenue: 143756,
            dollarSplit: { cogs: 51.8, opex: 12.8, tax: 6.2, net: 29.3 },
            segments: [
              { name: "iPhone", curr: 85269, prior: 69138 },
              { name: "Services", curr: 30013, prior: 26340 },
              { name: "Wearables, Home & Accessories", curr: 11493, prior: 11747 },
              { name: "iPad", curr: 8595, prior: 8088 },
              { name: "Mac", curr: 8386, prior: 8987 }
            ],
            lines: [
              { concept: "revProduct", label: "Products Net Sales", curr: 113743, prior: 97960, kind: "item", note: "Holiday iPhone surge hit $85.3B (+23.3% YoY!) — single-quarter record." },
              { concept: "revService", label: "Services Net Sales", curr: 30013, prior: 26340, kind: "item", note: "Crossed $30B in a single quarter ($120B annualized run-rate) at 76.5% gross margin!" },
              { concept: "revTotal", label: "Total Net Sales", curr: 143756, prior: 124300, kind: "total", note: "All-time quarterly revenue record (+15.7% YoY), with Greater China rebounding +37.9%." },
              { concept: "cogsProduct", label: "Cost of Sales — Products", curr: -67478, prior: -59447, kind: "minus", note: "Products Gross Margin jumped to 40.7% on high-end iPhone mix." },
              { concept: "cogsService", label: "Cost of Sales — Services", curr: -7047, prior: -6578, kind: "minus", note: "Services Gross Margin reached 76.5%!" },
              { concept: "cogsTotal", label: "Total Cost of Sales", curr: -74525, prior: -66025, kind: "minus", note: "51.8% of quarterly sales." },
              { concept: "grossProfit", label: "Gross Margin (Gross Profit)", curr: 69231, prior: 58275, kind: "subtotal", note: "48.2% Gross Margin (+130 bps vs. Q1 FY25) — $69.2B gross profit in 90 days!" },
              { concept: "rd", label: "Research & Development (R&D)", curr: -10887, prior: -8268, kind: "minus", note: "Stepped up +31.7% YoY as Apple accelerates AI & custom silicon R&D." },
              { concept: "sga", label: "Selling, General & Administrative", curr: -7492, prior: -7175, kind: "minus", note: "Only 5.2% of holiday revenue — massive fixed-cost leverage in peak quarters!" },
              { concept: "totOpex", label: "Total Operating Expenses", curr: -18379, prior: -15443, kind: "minus", note: "Just 12.8% of quarterly sales." },
              { concept: "ebit", label: "Operating Income (EBIT)", curr: 50852, prior: 42832, kind: "subtotal", note: "35.4% Operating Margin (+18.7% YoY) — $50.9B operating profit in one quarter!" },
              { concept: "otherInc", label: "Other Income / (Expense), Net", curr: 150, prior: -248, kind: "item", note: "Slight net interest gain." },
              { concept: "ebt", label: "Income Before Income Taxes", curr: 51002, prior: 42584, kind: "subtotal", note: "$51.0B pre-tax profit." },
              { concept: "tax", label: "Provision for Income Taxes", curr: -8905, prior: -6254, kind: "minus", note: "17.5% effective tax rate." },
              { concept: "ni", label: "Net Income", curr: 42097, prior: 36330, kind: "final", note: "$42.1B Net Income (29.3% Net Margin!) in a single quarter." },
              { concept: "epsDiluted", label: "Diluted Earnings Per Share ($)", curr: 2.84, prior: 2.40, kind: "perShare", note: "+18.3% YoY EPS growth." },
              { concept: "sharesDiluted", label: "Diluted Shares Outstanding (M)", curr: 14810, prior: 15151, kind: "shares", note: "Down 341M shares (−2.2%) YoY from steady buybacks." }
            ]
          },
          balance: {
            asOfCurr: "Dec 27, 2025",
            asOfPrior: "Sep 27, 2025",
            totalAssets: 379297,
            totalLiab: 291107,
            totalEquity: 88190,
            cashAndSec: 144795,
            totalDebt: 90509,
            currAssets: 158104,
            currLiab: 162367,
            assets: [
              { concept: "cash", label: "Cash and Cash Equivalents", curr: 45317, prior: 35934, group: "Current Assets", note: "Surged +$9.4B in Q1 from holiday cash inflows — exact match to Cash Flow Ending Cash!" },
              { concept: "mktSecCurr", label: "Marketable Securities (Current)", curr: 21590, prior: 18763, group: "Current Assets", note: "Liquid short-term securities." },
              { concept: "ar", label: "Accounts Receivable, Net", curr: 39921, prior: 39777, group: "Current Assets", note: "Remarkably flat despite $143.8B holiday sales — customers pay fast!" },
              { concept: "vendorAr", label: "Vendor Non-Trade Receivables", curr: 30399, prior: 33180, group: "Current Assets", note: "Collected $2.8B down during the holiday sell-through." },
              { concept: "inv", label: "Inventories", curr: 5875, prior: 5718, group: "Current Assets", note: "Ultra-lean $5.9B inventory even during peak holiday volume!" },
              { concept: "otherCurrAsset", label: "Other Current Assets", curr: 15002, prior: 14585, group: "Current Assets", note: "Short-term prepaids & receivables." },
              { concept: "totCurrAsset", label: "Total Current Assets", curr: 158104, prior: 147957, group: "Current Assets", kind: "subtotal", note: "Up +$10.1B QoQ from strong cash generation." },
              { concept: "mktSecNonCurr", label: "Marketable Securities (Non-Current)", curr: 77888, prior: 77723, group: "Non-Current Assets", note: "Total Cash + Securities reached $144.8B!" },
              { concept: "ppe", label: "Property, Plant & Equipment, Net", curr: 50159, prior: 49834, group: "Non-Current Assets", note: "Barely budged (+$0.3B) while producing $50.9B in quarterly operating profit!" },
              { concept: "otherNonCurrAsset", label: "Other Non-Current Assets", curr: 93146, prior: 83727, group: "Non-Current Assets", note: "Deferred taxes, leases, and long-term items." },
              { concept: "totAssets", label: "TOTAL ASSETS", curr: 379297, prior: 359241, group: "Total", kind: "total", note: "Exact balance: $379,297M Assets = $291,107M Liabilities + $88,190M Equity." }
            ],
            claims: [
              { concept: "ap", label: "Accounts Payable", curr: 70587, prior: 69860, group: "Current Liabilities", note: "12x larger than Inventories ($5.9B) — supreme supplier-funded float." },
              { concept: "accruedExp", label: "Other Current Liabilities", curr: 68543, prior: 66387, group: "Current Liabilities", note: "Accrued operating liabilities & taxes." },
              { concept: "defRev", label: "Deferred Revenue", curr: 9413, prior: 9055, group: "Current Liabilities", note: "Holiday gift cards and AppleCare upfront cash rose +$358M." },
              { concept: "shortDebt", label: "Commercial Paper & Current Term Debt", curr: 13824, prior: 20329, group: "Current Liabilities", note: "Paid down $6.0B of commercial paper in Q1 ($1,997M CP + $11,827M term debt)." },
              { concept: "totCurrLiab", label: "Total Current Liabilities", curr: 162367, prior: 165631, group: "Current Liabilities", kind: "subtotal", note: "Current Ratio improved to 0.97x." },
              { concept: "ltDebt", label: "Term Debt (Non-Current)", curr: 76685, prior: 78328, group: "Non-Current Liabilities", note: "Total Debt dropped to $90.5B vs. $144.8B Cash & Securities = +$54.3B NET CASH!" },
              { concept: "otherNonCurrLiab", label: "Other Non-Current Liabilities", curr: 52055, prior: 41549, group: "Non-Current Liabilities", note: "Long-term tax & lease obligations." },
              { concept: "totLiab", label: "TOTAL LIABILITIES", curr: 291107, prior: 285508, group: "Total Liabilities", kind: "subtotal", note: "Financial debt fell -$8.1B QoQ." },
              { concept: "commonApic", label: "Common Stock & Paid-In Capital", curr: 95221, prior: 93568, group: "Shareholders' Equity", note: "Stock comp vesting added +$1.7B." },
              { concept: "retainedEarnings", label: "Accumulated Deficit", curr: -2177, prior: -14264, group: "Shareholders' Equity", note: "$42.1B quarterly Net Income nearly erased the buyback-driven deficit in just 90 days!" },
              { concept: "aoci", label: "Accumulated Other Comprehensive Loss", curr: -4854, prior: -5571, group: "Shareholders' Equity", note: "FX & securities mark-to-market." },
              { concept: "totEquity", label: "TOTAL SHAREHOLDERS' EQUITY", curr: 88190, prior: 73733, group: "Shareholders' Equity", kind: "subtotal", note: "Equity rose +$14.5B QoQ as $42.1B profit exceeded $28.6B in buybacks + dividends." },
              { concept: "totLiabEq", label: "TOTAL LIABILITIES & EQUITY", curr: 379297, prior: 359241, group: "Total", kind: "total", note: "Exact balance: $379,297M!" }
            ]
          },
          cashflow: {
            begCash: 35934,
            cfo: 53925,
            cfi: -4886,
            cff: -39656,
            fx: 0,
            endCash: 45317,
            bsCashMatch: 45317,
            capex: 2373,
            sbc: 3594,
            buybacks: 24701,
            dividends: 3921,
            netIncome: 42097,
            lines: [
              { concept: "cfNi", label: "Net Income (Start)", curr: 42097, prior: 36330, bucket: "Operating Activities (The Engine)", kind: "start", note: "Exact Q1 Net Income copied from the Income Statement." },
              { concept: "cfDa", label: "+ Depreciation & Amortization", curr: 3214, prior: 3080, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Non-cash wear added back." },
              { concept: "cfSbc", label: "+ Share-Based Compensation", curr: 3594, prior: 3286, bucket: "Operating Activities (The Engine)", kind: "warn", note: "Mentally subtract $3.6B SBC from $51.6B FCF → $48.0B True Q1 Owner Earnings!" },
              { concept: "cfOtherNonCash", label: "± Other Non-Cash Adjustments", curr: -528, prior: -2009, bucket: "Operating Activities (The Engine)", kind: "item", note: "Deferred taxes & other non-cash items." },
              { concept: "cfWcAr", label: "± Accounts & Vendor Receivables", curr: 2628, prior: 6763, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Vendor receivables (-$153M AR + $2,781M Vendor AR) released +$2.6B cash!" },
              { concept: "cfWcInv", label: "± Inventories", curr: -211, prior: 215, bucket: "Operating Activities (The Engine)", kind: "minus", note: "Negligible -$211M inventory build." },
              { concept: "cfWcAp", label: "± Accounts Payable", curr: 848, prior: -6671, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Added +$848M cash." },
              { concept: "cfWcOther", label: "± Other Operating Assets & Liabilities", curr: 2283, prior: -11059, bucket: "Operating Activities (The Engine)", kind: "plus", note: "-$10,250M other assets + $12,533M other liabilities (favorable holiday cash timing vs. Q1 FY25's EU tax payment)." },
              { concept: "cfCfo", label: "= Cash Generated by Operating Activities (CFO)", curr: 53925, prior: 29935, bucket: "Operating Activities (The Engine)", kind: "subtotal", note: "128% Cash Conversion ($53.9B CFO vs $42.1B Net Income) — $600M of cash EVERY SINGLE DAY!" },
              { concept: "cfCapex", label: "− Capital Expenditures (PP&E)", curr: -2373, prior: -2940, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Only $2.4B CapEx → $51.6B Free Cash Flow in ONE quarter!" },
              { concept: "cfMktPurch", label: "− Purchases of Marketable Securities", curr: -12693, prior: -6124, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Parked spare holiday cash in bonds." },
              { concept: "cfMktProc", label: "+ Maturities & Sales of Marketable Securities", curr: 10334, prior: 19459, bucket: "Investing Activities (Reinvestment)", kind: "plus", note: "$7,510M maturities + $2,824M sales." },
              { concept: "cfOtherInv", label: "− Other Investing Activities", curr: -154, prior: -603, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Minor investing outflows." },
              { concept: "cfCfi", label: "= Cash Used in Investing Activities (CFI)", curr: -4886, prior: 9792, bucket: "Investing Activities (Reinvestment)", kind: "subtotal", note: "Net -$4.9B invested in PP&E and net bond additions." },
              { concept: "cfBuybacks", label: "− Repurchases of Common Stock", curr: -24701, prior: -23606, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "$24.7B bought back in 90 days." },
              { concept: "cfDividends", label: "− Dividends Paid", curr: -3921, prior: -3856, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "$0.26/share quarterly dividend." },
              { concept: "cfTaxAwards", label: "− Taxes on Net Share Settlement of Awards", curr: -2922, prior: -2921, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Cash taxes on vesting RSUs." },
              { concept: "cfDebtRepay", label: "− Repayments of Debt & Commercial Paper", curr: -8074, prior: -8953, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "-$2,164M term debt + -$5,910M commercial paper repaid." },
              { concept: "cfOtherFin", label: "− Other Financing Activities", curr: -38, prior: -35, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Minor financing item." },
              { concept: "cfCff", label: "= Cash Used in Financing Activities (CFF)", curr: -39656, prior: -39371, bucket: "Financing Activities (Bankers & Owners)", kind: "subtotal", note: "Returned $28.6B to shareholders + cut $8.1B of debt." },
              { concept: "cfNetChg", label: "Net Increase in Cash", curr: 9383, prior: 356, bucket: "Cash Tie-Out", kind: "item", note: "$53,925M − $4,886M − $39,656M = +$9,383M exact!" },
              { concept: "cfBegCash", label: "Beginning Cash & Equivalents", curr: 35934, prior: 29943, bucket: "Cash Tie-Out", kind: "item", note: "Exact Sep 27, 2025 ending cash." },
              { concept: "cfEndCash", label: "= Ending Cash & Equivalents", curr: 45317, prior: 30299, bucket: "Cash Tie-Out", kind: "final", note: "$35,934M + $9,383M = $45,317M — exact match to Q1 Balance Sheet Cash!" }
            ]
          }
        }
      },
      drills: [
        {
          id: "aapl-d1",
          q: "Apple's FY2025 Balance Sheet shows an 'Accumulated Deficit' of −$14.3B and Current Ratio of 0.89x. Is Apple financially fragile?",
          options: [
            "Yes — an Accumulated Deficit means Apple is losing money and running out of cash",
            "No — Apple earned $112B Net Income, holds +$33.8B Net Cash, and has negative working capital + $90.7B/yr buybacks that intentionally shrink Book Equity",
            "Yes — Current Ratio below 1.0x always signals imminent bankruptcy"
          ],
          answer: 1,
          explain: "Textbook Omaha insight! Never read one accounting ratio in isolation. Apple collects cash in days, pays suppliers months later ($69.9B AP vs $5.7B Inv), and retires ~$90B/yr of stock out of Retained Earnings."
        },
        {
          id: "aapl-d2",
          q: "In FY2025, Apple generated $111,482M of Operating Cash Flow, spent $12,715M on CapEx, and booked $12,863M of Stock-Based Compensation. What is Apple's conservative SBC-Adjusted Owner Earnings?",
          options: [
            "$111,482M (just use CFO)",
            "$98,767M (CFO − CapEx, ignoring SBC)",
            "$85,904M (CFO − CapEx − SBC)"
          ],
          answer: 2,
          explain: "Reported FCF = $111,482M − $12,715M = $98,767M. Subtracting $12,863M of real Stock-Based Compensation yields $85,904M of true conservative owner cash — still an extraordinary cash machine!"
        },
        {
          id: "aapl-d3",
          q: "Why shouldn't you simply multiply Apple's Q1 FY2026 Revenue ($143.8B) by 4 to estimate full-year sales?",
          options: [
            "Because Q1 (Oct–Dec) is Apple's peak holiday quarter (~35% of annual sales), so multiplying by 4 massively overstates full-year demand",
            "Because Apple only sells Services in Q1",
            "Because 10-Q numbers are reported in thousands instead of millions"
          ],
          answer: 0,
          explain: "Seasonality is the #1 reason you must study BOTH Annual (10-K) and Quarterly (10-Q) filings! Always compare Q1 vs. prior-year Q1 (+15.7% YoY), never Q1 × 4."
        }
      ]
    },

    // =========================================================================
    // 2. ALPHABET INC. (GOOGL) — Official SEC FY2025 10-K & Q4 2025
    // =========================================================================
    {
      id: "googl",
      ticker: "GOOGL",
      name: "Alphabet Inc.",
      archetype: "Digital Toll-Bridge + Historic AI CapEx",
      tagline: "59.7% Gross Margin · $164.7B CFO · $91.4B AI Data-Center Buildout",
      whyStudy: "Charlie Munger lamented missing Google's search moat. Alphabet's 2025 filings are a masterclass in 3 subtle accounting traps: huge R&D, $24.6B non-cash equity gains inside Net Income, and massive AI CapEx ($91.4B) turning Cash Flow into a totally different story than Net Income!",
      secUrl: "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm",
      periods: {
        annual: {
          label: "Annual · FY2025 (10-K)",
          shortLabel: "FY2025 Annual",
          currCol: "FY2025",
          priorCol: "FY2024",
          asOf: "Year Ended Dec 31, 2025 (vs. Dec 31, 2024)",
          secFilingUrl: "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000012/googexhibit991q42025.htm",
          periodNote: "Alphabet crossed $402.8B in annual sales (+15.1%)! Notice two huge lessons: (1) Net Income ($132.2B) was boosted by $24.6B in non-cash equity investment gains, and (2) AI CapEx surged to $91.4B (up from $52.5B), lifting Net PP&E from $171B to $246.6B!",
          income: {
            revenue: 402836,
            dollarSplit: { cogs: 40.3, opex: 27.6, tax: 6.6, net: 32.8 },
            segments: [
              { name: "United States", curr: 194229, prior: 170447 },
              { name: "EMEA (Europe, Middle East, Africa)", curr: 117152, prior: 102127 },
              { name: "APAC (Asia-Pacific)", curr: 67680, prior: 56815 },
              { name: "Other Americas", curr: 23902, prior: 20418 }
            ],
            lines: [
              { concept: "revTotal", label: "Total Revenues", curr: 402836, prior: 350018, kind: "total", note: "First year ever above $400B (+15.1% YoY)! Driven by Google Search, YouTube ($60B+ ads & subs), and booming Google Cloud." },
              { concept: "cogsTotal", label: "Cost of Revenues (TAC + Data Centers)", curr: -162535, prior: -146306, kind: "minus", note: "Includes Traffic Acquisition Costs (TAC paid to partners like Apple) plus server depreciation and data-center power." },
              { concept: "grossProfit", label: "Gross Profit (Implied)", curr: 240301, prior: 203712, kind: "subtotal", note: "59.7% Gross Margin (expanded from 58.2% in FY24) — textbook software & digital-ad toll-bridge economics." },
              { concept: "rd", label: "Research & Development (R&D)", curr: -61087, prior: -49326, kind: "minus", note: "$61.1 BILLION in R&D (15.2% of sales, up +23.8%) — funding Gemini AI models, TPUs, Cloud, and Waymo!" },
              { concept: "sm", label: "Sales & Marketing", curr: -28693, prior: -27808, kind: "minus", note: "Just 7.1% of sales (grew only +3.2% vs. +15.1% revenue) — huge marketing leverage." },
              { concept: "ga", label: "General & Administrative", curr: -21482, prior: -14188, kind: "minus", note: "5.3% of sales (elevated by legal/regulatory matters and corporate overhead)." },
              { concept: "totOpex", label: "Total Costs & Expenses", curr: -273797, prior: -237628, kind: "minus", note: "Includes COGS + R&D + S&M + G&A." },
              { concept: "ebit", label: "Income from Operations (EBIT)", curr: 129039, prior: 112390, kind: "subtotal", note: "32.0% Operating Margin (+14.8% YoY) — $129.0B of core operating profit!" },
              { concept: "otherInc", label: "Other Income (Expense), Net", curr: 29787, prior: 7425, kind: "item", note: "BUFFETT ALERT! Jumped to +$29.8B mostly from $24.6B of unrealized paper gains on private/equity investments (like SpaceX/Anthropic) — NOT recurring ad cash!" },
              { concept: "ebt", label: "Income Before Income Taxes", curr: 158826, prior: 119815, kind: "subtotal", note: "$158.8B pre-tax income (+32.6% YoY, boosted by Other Income)." },
              { concept: "tax", label: "Provision for Income Taxes", curr: -26656, prior: -19697, kind: "minus", note: "16.8% effective tax rate (vs. 16.4% in FY24)." },
              { concept: "ni", label: "Net Income", curr: 132170, prior: 100118, kind: "final", note: "$132.2B GAAP Net Income (+32.0%) — notice Net Margin (32.8%) exceeds Operating Margin (32.0%) ONLY because of $29.8B non-operating investment gains!" },
              { concept: "epsDiluted", label: "Diluted Net Income Per Share ($)", curr: 10.81, prior: 8.04, kind: "perShare", note: "+34.5% YoY Diluted EPS growth." },
              { concept: "sharesDiluted", label: "Diluted Shares Outstanding (M)", curr: 12230, prior: 12447, kind: "shares", note: "Shrank by 217M shares (−1.7%) via $45.7B of buybacks." }
            ]
          },
          balance: {
            asOfCurr: "Dec 31, 2025",
            asOfPrior: "Dec 31, 2024",
            totalAssets: 595281,
            totalLiab: 180016,
            totalEquity: 415265,
            cashAndSec: 126843,
            totalDebt: 46547,
            currAssets: 206038,
            currLiab: 102745,
            assets: [
              { concept: "cash", label: "Cash and Cash Equivalents", curr: 30708, prior: 23466, group: "Current Assets", note: "Exact match to Ending Cash ($30,708M) on Alphabet's FY25 Cash Flow Statement!" },
              { concept: "mktSecCurr", label: "Marketable Securities", curr: 96135, prior: 72191, group: "Current Assets", note: "Combined Cash + Marketable Securities = $126.8B liquidity fortress!" },
              { concept: "ar", label: "Accounts Receivable, Net", curr: 62886, prior: 52340, group: "Current Assets", note: "Owed by advertisers and Cloud enterprises (~57 days of sales)." },
              { concept: "otherCurrAsset", label: "Other Current Assets", curr: 16309, prior: 15714, group: "Current Assets", note: "Prepaid expenses & short-term items." },
              { concept: "totCurrAsset", label: "Total Current Assets", curr: 206038, prior: 163711, group: "Current Assets", kind: "subtotal", note: "Current Ratio = 2.01x — rock-solid liquidity." },
              { concept: "nonMktSec", label: "Non-Marketable Securities", curr: 68687, prior: 37982, group: "Non-Current Assets", note: "SOARED +$30.7B in 2025 from massive valuation markups on Alphabet's private startup stakes!" },
              { concept: "defTaxAsset", label: "Deferred Income Taxes", curr: 9113, prior: 17180, group: "Non-Current Assets", note: "Dropped as deferred tax liabilities rose on unrealized investment gains." },
              { concept: "ppe", label: "Property and Equipment, Net", curr: 246597, prior: 171036, group: "Non-Current Assets", note: "THE AI INFRASTRUCTURE EXPLOSION: Net PP&E jumped +$75.6B in ONE year from $91.4B of AI data centers, servers & custom TPUs!" },
              { concept: "leaseAsset", label: "Operating Lease Assets", curr: 15221, prior: 13588, group: "Non-Current Assets", note: "Global office & data-center leases." },
              { concept: "goodwill", label: "Goodwill", curr: 33380, prior: 31885, group: "Non-Current Assets", note: "Only 5.6% of Total Assets — Alphabet's moat is overwhelmingly organic." },
              { concept: "otherNonCurrAsset", label: "Other Non-Current Assets", curr: 16245, prior: 14874, group: "Non-Current Assets", note: "Intangibles & long-term items." },
              { concept: "totAssets", label: "TOTAL ASSETS", curr: 595281, prior: 450256, group: "Total", kind: "total", note: "Exact balance: $595,281M Assets = $180,016M Liab + $415,265M Equity." }
            ],
            claims: [
              { concept: "ap", label: "Accounts Payable", curr: 12200, prior: 7987, group: "Current Liabilities", note: "Rose with server & data-center construction bills." },
              { concept: "accruedComp", label: "Accrued Compensation & Benefits", curr: 17546, prior: 15069, group: "Current Liabilities", note: "Accrued employee bonuses & payroll for 190,820 employees." },
              { concept: "accruedExp", label: "Accrued Expenses & Other Current Liab", curr: 55557, prior: 51228, group: "Current Liabilities", note: "Includes unpaid CapEx invoices, legal accruals & taxes." },
              { concept: "accruedRevShare", label: "Accrued Revenue Share (TAC)", curr: 10864, prior: 9802, group: "Current Liabilities", note: "Partner traffic share owed to Apple, Samsung, and publishers." },
              { concept: "defRev", label: "Deferred Revenue", curr: 6578, prior: 5036, group: "Current Liabilities", note: "Prepaid Google Cloud & YouTube/Google One subscriptions (+30.6% YoY!)." },
              { concept: "totCurrLiab", label: "Total Current Liabilities", curr: 102745, prior: 89122, group: "Current Liabilities", kind: "subtotal", note: "Covered 2.0x over by Current Assets ($206.0B)." },
              { concept: "ltDebt", label: "Long-Term Debt", curr: 46547, prior: 10883, group: "Non-Current Liabilities", note: "Quadrupled in 2025 as Alphabet issued bonds to help fund its historic AI CapEx — yet Cash+Securities ($126.8B) still leaves +$80.3B NET CASH!" },
              { concept: "otherNonCurrLiab", label: "Non-Current Tax, Lease & Other Liab", curr: 30724, prior: 25167, group: "Non-Current Liabilities", note: "$9,531M non-current tax payable + $12,744M operating lease liab + $8,449M other." },
              { concept: "totLiab", label: "TOTAL LIABILITIES", curr: 180016, prior: 125172, group: "Total Liabilities", kind: "subtotal", note: "Still only 30.2% of Total Assets — fortress balance sheet." },
              { concept: "commonApic", label: "Class A/B/C Stock & Paid-In Capital", curr: 93126, prior: 84800, group: "Shareholders' Equity", note: "Multi-class structure (Class A 1 vote, Class B founders 10 votes, Class C 0 votes)." },
              { concept: "aoci", label: "Accumulated Other Comprehensive Loss", curr: -1916, prior: -4800, group: "Shareholders' Equity", note: "FX & marketable securities unrealized adjustments." },
              { concept: "retainedEarnings", label: "Retained Earnings", curr: 324055, prior: 245084, group: "Shareholders' Equity", note: "$324.1B of accumulated profits compounded inside Alphabet!" },
              { concept: "totEquity", label: "TOTAL STOCKHOLDERS' EQUITY", curr: 415265, prior: 325084, group: "Shareholders' Equity", kind: "subtotal", note: "Equity is 69.8% of Total Assets!" },
              { concept: "totLiabEq", label: "TOTAL LIABILITIES & EQUITY", curr: 595281, prior: 450256, group: "Total", kind: "total", note: "Matches Total Assets ($595,281M) to the exact million!" }
            ]
          },
          cashflow: {
            begCash: 23466,
            cfo: 164713,
            cfi: -120291,
            cff: -37388,
            fx: 208,
            endCash: 30708,
            bsCashMatch: 30708,
            capex: 91447,
            sbc: 24953,
            buybacks: 45709,
            dividends: 10049,
            netIncome: 132170,
            lines: [
              { concept: "cfNi", label: "Net Income (Start)", curr: 132170, prior: 100118, bucket: "Operating Activities (The Engine)", kind: "start", note: "Copied straight from Income Statement." },
              { concept: "cfDa", label: "+ Depreciation of Property & Equipment", curr: 21136, prior: 15311, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Jumped +38% YoY as massive 2024–2025 AI server investments began depreciating!" },
              { concept: "cfSbc", label: "+ Stock-Based Compensation Expense", curr: 24953, prior: 22785, bucket: "Operating Activities (The Engine)", kind: "warn", note: "$25.0B SBC — deduct this from $73.3B FCF to get $48.3B conservative SBC-Adjusted Owner Earnings!" },
              { concept: "cfDefTax", label: "± Deferred Income Taxes", curr: 8348, prior: -5257, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Deferred tax liabilities accrued on unrealized investment gains (not yet paid in cash)." },
              { concept: "cfSecGain", label: "− Gain on Debt & Equity Securities, Net", curr: -24620, prior: -2671, bucket: "Operating Activities (The Engine)", kind: "minus", note: "CASH FLOW TRUTH DETECTOR: Strips out all -$24.6B of non-cash paper gains that inflated Net Income!" },
              { concept: "cfOtherNonCash", label: "+ Other Non-Cash Adjustments", curr: 2108, prior: 3419, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Other non-cash adjustments." },
              { concept: "cfWcAr", label: "± Accounts Receivable, Net", curr: -8779, prior: -5891, bucket: "Operating Activities (The Engine)", kind: "minus", note: "Higher ad/cloud receivables used -$8.8B cash." },
              { concept: "cfWcOther", label: "± Other Working Capital & Float", curr: 9397, prior: -2515, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Accrued expenses (+$12.9B), Deferred Rev (+$2.4B), AP (+$0.9B), Accrued Rev Share (+$0.9B) minus taxes (-$3.2B) & other assets (-$4.5B)." },
              { concept: "cfCfo", label: "= Net Cash Provided by Operating Activities (CFO)", curr: 164713, prior: 125299, bucket: "Operating Activities (The Engine)", kind: "subtotal", note: "MONSTER ENGINE: $164.7B Operating Cash Flow (+31.5% YoY) — 124.6% of Net Income!" },
              { concept: "cfCapex", label: "− Purchases of Property & Equipment (AI CapEx)", curr: -91447, prior: -52535, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "$91.4 BILLION CapEx (4.3x Depreciation!) building AI data centers & TPUs → leaves $73.3B Free Cash Flow." },
              { concept: "cfMktPurch", label: "− Purchases of Marketable Securities", curr: -103773, prior: -86679, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Treasury bond purchases." },
              { concept: "cfMktProc", label: "+ Maturities & Sales of Marketable Securities", curr: 83240, prior: 103428, bucket: "Investing Activities (Reinvestment)", kind: "plus", note: "Net -$20.5B added to marketable securities reserve." },
              { concept: "cfAcq", label: "− Non-Marketable Securities & Acquisitions, Net", curr: -5941, prior: -7083, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Private investments (-$5,716M + $1,367M sales) and acquisitions (-$1,592M)." },
              { concept: "cfOtherInv", label: "− Other Investing Activities", curr: -2370, prior: -2667, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Other investing cash flows." },
              { concept: "cfCfi", label: "= Net Cash Used in Investing Activities (CFI)", curr: -120291, prior: -45536, bucket: "Investing Activities (Reinvestment)", kind: "subtotal", note: "Massive reinvestment year ($91.4B CapEx + $20.5B net securities)." },
              { concept: "cfBuybacks", label: "− Repurchases of Stock", curr: -45709, prior: -62222, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Trimmed from $62.2B to $45.7B as AI CapEx took priority." },
              { concept: "cfDividends", label: "− Dividend Payments", curr: -10049, prior: -7363, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "First full year of Alphabet's new dividend program ($10.0B)." },
              { concept: "cfTaxAwards", label: "− Net Payments on Stock-Based Awards", curr: -14167, prior: -12190, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "$14.2B real cash tax bill on employee stock vesting!" },
              { concept: "cfDebtIss", label: "+ Proceeds from Issuance of Debt, Net", curr: 64564, prior: 13589, bucket: "Financing Activities (Bankers & Owners)", kind: "plus", note: "Issued $64.6B of bonds to help finance AI infrastructure." },
              { concept: "cfDebtRepay", label: "− Repayments of Debt", curr: -32427, prior: -12701, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Net new debt raised = +$32.1B." },
              { concept: "cfOtherFin", label: "+ Sale of Interest in Consolidated Entities", curr: 400, prior: 1154, bucket: "Financing Activities (Bankers & Owners)", kind: "plus", note: "Outside minority investment proceeds." },
              { concept: "cfCff", label: "= Net Cash Used in Financing Activities (CFF)", curr: -37388, prior: -79733, bucket: "Financing Activities (Bankers & Owners)", kind: "subtotal", note: "Net debt issuance partially offset $55.8B of buybacks + dividends." },
              { concept: "cfFx", label: "± Effect of Exchange Rates on Cash", curr: 208, prior: -612, bucket: "Cash Tie-Out", kind: "item", note: "FX translation adjustment." },
              { concept: "cfNetChg", label: "Net Increase / (Decrease) in Cash", curr: 7242, prior: -582, bucket: "Cash Tie-Out", kind: "item", note: "$164,713M − $120,291M − $37,388M + $208M = +$7,242M exact!" },
              { concept: "cfBegCash", label: "Cash & Equivalents at Beginning of Year", curr: 23466, prior: 24048, bucket: "Cash Tie-Out", kind: "item", note: "Matches Dec 31, 2024 Balance Sheet." },
              { concept: "cfEndCash", label: "= Cash & Equivalents at End of Year", curr: 30708, prior: 23466, bucket: "Cash Tie-Out", kind: "final", note: "$23,466M + $7,242M = $30,708M — exact Balance Sheet tie-out!" }
            ]
          }
        },
        quarterly: {
          label: "Quarterly · Q4 2025 (3M)",
          shortLabel: "Q4 2025 Quarter",
          currCol: "Q4 2025",
          priorCol: "Q4 2024",
          asOf: "3 Months Ended Dec 31, 2025 (vs. Dec 31, 2024)",
          secFilingUrl: "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000012/googexhibit991q42025.htm",
          periodNote: "WATCH THE QUARTERLY INFLECTION: In Q4 2025 alone, Google Cloud surged +48% to $17.7B, quarterly AI CapEx accelerated to $27.9B (almost double Q4 2024!), and Alphabet raised $26.6B of new bonds while slowing stock buybacks to $5.5B!",
          income: {
            revenue: 113828,
            dollarSplit: { cogs: 40.2, opex: 28.2, tax: 4.1, net: 30.3 },
            segments: [
              { name: "Google Search & Other", curr: 63073, prior: 54034 },
              { name: "Google Cloud (+48%!)", curr: 17664, prior: 11955 },
              { name: "Google Subscriptions, Platforms & Devices", curr: 13578, prior: 11633 },
              { name: "YouTube Ads", curr: 11383, prior: 10473 },
              { name: "Google Network", curr: 7828, prior: 7954 }
            ],
            lines: [
              { concept: "revTotal", label: "Total Revenues", curr: 113828, prior: 96469, kind: "total", note: "Accelerating +18.0% YoY growth in Q4 — Google Cloud exploded +48% to $17.7B!" },
              { concept: "cogsTotal", label: "Cost of Revenues", curr: -45766, prior: -40613, kind: "minus", note: "Includes $16.6B of Traffic Acquisition Costs (TAC) plus rising server depreciation." },
              { concept: "grossProfit", label: "Gross Profit (Implied)", curr: 68062, prior: 55856, kind: "subtotal", note: "59.8% Gross Margin (+190 bps YoY)!" },
              { concept: "rd", label: "Research & Development (R&D)", curr: -18572, prior: -13116, kind: "minus", note: "Jumped +41.6% YoY — includes a $2.1B Waymo employee compensation charge plus AI research." },
              { concept: "sm", label: "Sales & Marketing", curr: -8215, prior: -7363, kind: "minus", note: "7.2% of quarterly sales." },
              { concept: "ga", label: "General & Administrative", curr: -5341, prior: -4405, kind: "minus", note: "4.7% of quarterly sales." },
              { concept: "totOpex", label: "Total Costs & Expenses", curr: -77894, prior: -65497, kind: "minus", note: "Total Q4 costs & expenses." },
              { concept: "ebit", label: "Income from Operations (EBIT)", curr: 35934, prior: 30972, kind: "subtotal", note: "31.6% Operating Margin (+16.0% YoY) even after the $2.1B Waymo charge!" },
              { concept: "otherInc", label: "Other Income (Expense), Net", curr: 3183, prior: 1271, kind: "item", note: "Includes +$2.3B net gain on equity securities and +$1.2B interest income." },
              { concept: "ebt", label: "Income Before Income Taxes", curr: 39117, prior: 32243, kind: "subtotal", note: "$39.1B quarterly pre-tax profit." },
              { concept: "tax", label: "Provision for Income Taxes", curr: -4662, prior: -5707, kind: "minus", note: "Lower 11.9% Q4 effective tax rate." },
              { concept: "ni", label: "Net Income", curr: 34455, prior: 26536, kind: "final", note: "$34.5B Net Income (+29.8% YoY, 30.3% Net Margin)." },
              { concept: "epsDiluted", label: "Diluted Net Income Per Share ($)", curr: 2.82, prior: 2.15, kind: "perShare", note: "+31.2% YoY EPS growth." },
              { concept: "sharesDiluted", label: "Diluted Shares Outstanding (M)", curr: 12228, prior: 12348, kind: "shares", note: "120M fewer diluted shares YoY." }
            ]
          },
          balance: {
            asOfCurr: "Dec 31, 2025",
            asOfPrior: "Dec 31, 2024",
            totalAssets: 595281,
            totalLiab: 180016,
            totalEquity: 415265,
            cashAndSec: 126843,
            totalDebt: 46547,
            currAssets: 206038,
            currLiab: 102745,
            assets: [
              { concept: "cash", label: "Cash and Cash Equivalents", curr: 30708, prior: 23466, group: "Current Assets", note: "Exact match to Q4 Cash Flow Ending Cash ($30,708M)!" },
              { concept: "mktSecCurr", label: "Marketable Securities", curr: 96135, prior: 72191, group: "Current Assets", note: "Total liquid cash & securities = $126.8B." },
              { concept: "ar", label: "Accounts Receivable, Net", curr: 62886, prior: 52340, group: "Current Assets", note: "Peak Q4 holiday ad receivables." },
              { concept: "otherCurrAsset", label: "Other Current Assets", curr: 16309, prior: 15714, group: "Current Assets", note: "Short-term prepaids & assets." },
              { concept: "totCurrAsset", label: "Total Current Assets", curr: 206038, prior: 163711, group: "Current Assets", kind: "subtotal", note: "2.01x Current Ratio." },
              { concept: "nonMktSec", label: "Non-Marketable Securities", curr: 68687, prior: 37982, group: "Non-Current Assets", note: "Private startup stakes." },
              { concept: "defTaxAsset", label: "Deferred Income Taxes", curr: 9113, prior: 17180, group: "Non-Current Assets", note: "Deferred tax assets." },
              { concept: "ppe", label: "Property and Equipment, Net", curr: 246597, prior: 171036, group: "Non-Current Assets", note: "AI data centers now 41.4% of Alphabet's entire Balance Sheet!" },
              { concept: "leaseAsset", label: "Operating Lease Assets", curr: 15221, prior: 13588, group: "Non-Current Assets", note: "Leased facilities." },
              { concept: "goodwill", label: "Goodwill", curr: 33380, prior: 31885, group: "Non-Current Assets", note: "Modest 5.6% of Total Assets." },
              { concept: "otherNonCurrAsset", label: "Other Non-Current Assets", curr: 16245, prior: 14874, group: "Non-Current Assets", note: "Other long-term assets." },
              { concept: "totAssets", label: "TOTAL ASSETS", curr: 595281, prior: 450256, group: "Total", kind: "total", note: "Exact Dec 31, 2025 Balance Sheet snapshot." }
            ],
            claims: [
              { concept: "ap", label: "Accounts Payable", curr: 12200, prior: 7987, group: "Current Liabilities", note: "Supplier bills." },
              { concept: "accruedComp", label: "Accrued Compensation & Benefits", curr: 17546, prior: 15069, group: "Current Liabilities", note: "Employee payroll & bonuses." },
              { concept: "accruedExp", label: "Accrued Expenses & Other Current Liab", curr: 55557, prior: 51228, group: "Current Liabilities", note: "Short-term operating accruals." },
              { concept: "accruedRevShare", label: "Accrued Revenue Share (TAC)", curr: 10864, prior: 9802, group: "Current Liabilities", note: "Partner ad revenue share owed." },
              { concept: "defRev", label: "Deferred Revenue", curr: 6578, prior: 5036, group: "Current Liabilities", note: "Upfront Cloud & subscription float." },
              { concept: "totCurrLiab", label: "Total Current Liabilities", curr: 102745, prior: 89122, group: "Current Liabilities", kind: "subtotal", note: "Covered 2x by Current Assets." },
              { concept: "ltDebt", label: "Long-Term Debt", curr: 46547, prior: 10883, group: "Non-Current Liabilities", note: "Reflects $24.8B senior notes issued in November 2025." },
              { concept: "otherNonCurrLiab", label: "Non-Current Tax, Lease & Other Liab", curr: 30724, prior: 25167, group: "Non-Current Liabilities", note: "Long-term tax, lease & other liabilities." },
              { concept: "totLiab", label: "TOTAL LIABILITIES", curr: 180016, prior: 125172, group: "Total Liabilities", kind: "subtotal", note: "30.2% of Total Assets." },
              { concept: "commonApic", label: "Class A/B/C Stock & Paid-In Capital", curr: 93126, prior: 84800, group: "Shareholders' Equity", note: "Paid-in capital." },
              { concept: "aoci", label: "Accumulated Other Comprehensive Loss", curr: -1916, prior: -4800, group: "Shareholders' Equity", note: "FX & bond unrealized loss." },
              { concept: "retainedEarnings", label: "Retained Earnings", curr: 324055, prior: 245084, group: "Shareholders' Equity", note: "Cumulative compounded earnings." },
              { concept: "totEquity", label: "TOTAL STOCKHOLDERS' EQUITY", curr: 415265, prior: 325084, group: "Shareholders' Equity", kind: "subtotal", note: "69.8% of Total Assets." },
              { concept: "totLiabEq", label: "TOTAL LIABILITIES & EQUITY", curr: 595281, prior: 450256, group: "Total", kind: "total", note: "Exact balance: $595,281M!" }
            ]
          },
          cashflow: {
            begCash: 23090,
            cfo: 52402,
            cfi: -51776,
            cff: 7028,
            fx: -36,
            endCash: 30708,
            bsCashMatch: 30708,
            capex: 27851,
            sbc: 7071,
            buybacks: 5499,
            dividends: 2536,
            netIncome: 34455,
            lines: [
              { concept: "cfNi", label: "Net Income (Start)", curr: 34455, prior: 26536, bucket: "Operating Activities (The Engine)", kind: "start", note: "Exact Q4 Net Income from the Income Statement." },
              { concept: "cfDa", label: "+ Depreciation of Property & Equipment", curr: 6040, prior: 4205, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Surged +43.6% YoY as AI data-center depreciation ramps up!" },
              { concept: "cfSbc", label: "+ Stock-Based Compensation Expense", curr: 7071, prior: 5810, bucket: "Operating Activities (The Engine)", kind: "warn", note: "Subtract $7.1B SBC from $24.6B Q4 FCF → $17.5B true quarterly Owner Earnings." },
              { concept: "cfDefTax", label: "± Deferred Income Taxes", curr: 1218, prior: -1448, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Deferred tax timing." },
              { concept: "cfSecGain", label: "− Gain on Debt & Equity Securities, Net", curr: -2354, prior: 67, bucket: "Operating Activities (The Engine)", kind: "minus", note: "Removes -$2.4B non-cash equity gain from Q4 Net Income." },
              { concept: "cfOtherNonCash", label: "+ Other Non-Cash Adjustments", curr: 1265, prior: 827, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Other non-cash operating items." },
              { concept: "cfWcAr", label: "± Accounts Receivable, Net", curr: -4943, prior: -4570, bucket: "Operating Activities (The Engine)", kind: "minus", note: "Q4 holiday ad billings not yet collected." },
              { concept: "cfWcOther", label: "± Other Working Capital & Float", curr: 9650, prior: 7686, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Accrued expenses (+$7.9B) + Deferred Rev (+$1.1B) + TAC (+$0.8B) boosted Q4 cash!" },
              { concept: "cfCfo", label: "= Net Cash Provided by Operating Activities (CFO)", curr: 52402, prior: 39113, bucket: "Operating Activities (The Engine)", kind: "subtotal", note: "Record $52.4B quarterly Operating Cash Flow (+34% YoY)!" },
              { concept: "cfCapex", label: "− Purchases of Property & Equipment (AI CapEx)", curr: -27851, prior: -14276, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "DOUBLED YoY to $27.9B in a single quarter ($111B annualized pace) → Q4 FCF = $24.6B!" },
              { concept: "cfMktPurch", label: "− Purchases of Marketable Securities", curr: -42939, prior: -21645, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Parked bond proceeds into marketable securities." },
              { concept: "cfMktProc", label: "+ Maturities & Sales of Marketable Securities", curr: 21939, prior: 21649, bucket: "Investing Activities (Reinvestment)", kind: "plus", note: "Net -$21.0B added to marketable securities." },
              { concept: "cfAcq", label: "− Non-Marketable Securities & Acquisitions, Net", curr: -2400, prior: -1741, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "-$2,404M non-mkt purchases + $171M sales - $167M acquisitions." },
              { concept: "cfOtherInv", label: "− Other Investing Activities", curr: -525, prior: -167, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Other investing outflows." },
              { concept: "cfCfi", label: "= Net Cash Used in Investing Activities (CFI)", curr: -51776, prior: -16180, bucket: "Investing Activities (Reinvestment)", kind: "subtotal", note: "Massive -$51.8B Q4 investing outflow." },
              { concept: "cfBuybacks", label: "− Repurchases of Stock", curr: -5499, prior: -15551, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "WATCH CAPITAL ALLOCATION SHIFT: Buybacks cut 65% YoY to fund AI buildout!" },
              { concept: "cfDividends", label: "− Dividend Payments", curr: -2536, prior: -2442, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Steady quarterly dividend." },
              { concept: "cfTaxAwards", label: "− Net Payments on Stock-Based Awards", curr: -5166, prior: -3049, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Employee RSU tax settlement." },
              { concept: "cfDebtIss", label: "+ Proceeds from Issuance of Debt, Net", curr: 26562, prior: 4895, bucket: "Financing Activities (Bankers & Owners)", kind: "plus", note: "Raised $26.6B in senior notes in Nov 2025!" },
              { concept: "cfDebtRepay", label: "− Repayments of Debt", curr: -6333, prior: -3750, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Paid off maturing notes." },
              { concept: "cfCff", label: "= Net Cash Provided by Financing Activities (CFF)", curr: 7028, prior: -19036, bucket: "Financing Activities (Bankers & Owners)", kind: "subtotal", note: "Flipped POSITIVE (+$7.0B) because new bond issuance exceeded buybacks & dividends!" },
              { concept: "cfFx", label: "± Effect of Exchange Rates on Cash", curr: -36, prior: -390, bucket: "Cash Tie-Out", kind: "item", note: "Minor FX translation." },
              { concept: "cfNetChg", label: "Net Increase in Cash", curr: 7618, prior: 3507, bucket: "Cash Tie-Out", kind: "item", note: "$52,402M − $51,776M + $7,028M − $36M = +$7,618M exact!" },
              { concept: "cfBegCash", label: "Cash & Equivalents at Beginning of Quarter", curr: 23090, prior: 19959, bucket: "Cash Tie-Out", kind: "item", note: "Cash on Sep 30, 2025." },
              { concept: "cfEndCash", label: "= Cash & Equivalents at End of Quarter", curr: 30708, prior: 23466, bucket: "Cash Tie-Out", kind: "final", note: "$23,090M + $7,618M = $30,708M — exact match to Balance Sheet Cash!" }
            ]
          }
        }
      },
      drills: [
        {
          id: "googl-d1",
          q: "In FY2025, Alphabet's Net Income ($132.2B) was actually HIGHER than its Operating Income ($129.0B). Why — and how does the Cash Flow Statement expose it?",
          options: [
            "Alphabet paid negative income taxes",
            "Other Income included +$24.6B of non-cash paper gains on equity/private investments — which Cash Flow immediately subtracts back out (−$24,620M)!",
            "Alphabet capitalized its R&D as an asset"
          ],
          answer: 1,
          explain: "This is why Buffett tells investors to read the Cash Flow Statement alongside Net Income! Paper stock markups inflate GAAP Net Income, but Cash Flow removes them cleanly."
        },
        {
          id: "googl-d2",
          q: "Alphabet's FY2025 CapEx ($91.4B) was 4.3× its Depreciation ($21.1B). What happens to the Income Statement in 2026–2028 as a result?",
          options: [
            "Nothing — CapEx never touches the Income Statement",
            "Future Depreciation expense will climb sharply every year as those $91.4B of AI servers & data centers wear down over their useful lives",
            "Gross Margin automatically jumps to 90%"
          ],
          answer: 1,
          explain: "CapEx goes onto the Balance Sheet (PP&E jumped +$75.6B!) and then flows onto the Income Statement over the next 4–6 years as higher Depreciation. You can literally see Q4 Depreciation already jumping +44% YoY!"
        },
        {
          id: "googl-d3",
          q: "Alphabet's Long-Term Debt quadrupled from $10.9B to $46.5B in 2025. Is Alphabet over-leveraged?",
          options: [
            "Yes — quadrupling debt always signals distress",
            "No — Alphabet still holds $126.8B in Cash & Marketable Securities (+$80.3B Net Cash) and earns $164.7B/yr in Operating Cash Flow"
          ],
          answer: 1,
          explain: "Always check Net Debt (Debt − Cash & Securities) and Cash Flow coverage, not debt growth in isolation. Alphabet could pay off every penny of debt tomorrow and still have $80B left over."
        }
      ]
    },

    // =========================================================================
    // 3. COSTCO WHOLESALE (COST) — Official SEC FY2026 10-K & Q1 FY2027 10-Q
    // =========================================================================
    {
      id: "cost",
      ticker: "COST",
      name: "Costco Wholesale",
      archetype: "Scale Economies Shared & Membership Float",
      tagline: "12.8% Gross Margin · Membership Fees = 51% of EBIT · Free Supplier Float",
      whyStudy: "Charlie Munger's all-time favorite business! Costco proves you DON'T need a 60% gross margin to build a supreme moat: it sells goods near cost, earns half its operating profit from $5.9B in recurring membership fees, and collects cash before paying suppliers!",
      secUrl: "https://www.sec.gov/Archives/edgar/data/909832/000090983226000093/cost-20260830.htm",
      periods: {
        annual: {
          label: "Annual · FY2026 (10-K)",
          shortLabel: "FY2026 Annual",
          currCol: "FY2026",
          priorCol: "FY2025",
          asOf: "52 Weeks Ended Aug 30, 2026 (vs. Aug 31, 2025)",
          secFilingUrl: "https://www.sec.gov/Archives/edgar/data/909832/000090983226000084/costex9918-k92426.htm",
          periodNote: "Munger's masterpiece: $303.2B revenue (+10.1%), razor-thin 11.1% merchandise gross margin by design, yet $5.91B in high-margin Membership Fees equals 50.6% of all Operating Income — and Accounts Payable ($22.6B) > Inventory ($19.3B)!",
          income: {
            revenue: 303154,
            dollarSplit: { cogs: 87.2, opex: 9.0, tax: 1.0, net: 3.0 },
            segments: [
              { name: "Net Merchandise Sales", curr: 297247, prior: 269912 },
              { name: "Membership Fees (Pure Moat!)", curr: 5907, prior: 5323 }
            ],
            lines: [
              { concept: "revProduct", label: "Net Merchandise Sales", curr: 297247, prior: 269912, kind: "item", note: "+10.1% YoY across 939 global warehouses — Costco intentionally caps markups (~14%) to pass savings to members." },
              { concept: "revService", label: "Membership Fees", curr: 5907, prior: 5323, kind: "item", note: "THE SECRET SAUCE: Only 1.95% of revenue, yet ~$5.91B of pure ~100%-margin fees equals HALF of Costco's entire $11.69B Operating Income!" },
              { concept: "revTotal", label: "Total Revenue", curr: 303154, prior: 275235, kind: "total", note: "Crossed $300B for the first time (+10.1% YoY)!" },
              { concept: "cogsTotal", label: "Merchandise Costs", curr: -264279, prior: -239886, kind: "minus", note: "87.2 cents of every dollar goes straight back into merchandise value for members." },
              { concept: "grossProfit", label: "Gross Profit (Incl. Membership Fees)", curr: 38875, prior: 35349, kind: "subtotal", note: "12.8% total gross margin (11.1% on merchandise alone) — intentionally low so no competitor can ever undercut Costco!" },
              { concept: "sga", label: "Selling, General & Administrative", curr: -27190, prior: -24966, kind: "minus", note: "Just 9.0% of revenue! Bare-concrete warehouses and ~4,000 SKUs (vs. 40,000 at rivals) keep overhead tiny even while paying industry-leading wages." },
              { concept: "ebit", label: "Operating Income (EBIT)", curr: 11685, prior: 10383, kind: "subtotal", note: "3.85% Operating Margin (+12.5% YoY) — looks tiny until you realize inventory turns ~14x/yr!" },
              { concept: "intExp", label: "Interest Expense", curr: -145, prior: -154, kind: "minus", note: "Interest Coverage = $11,685M ÷ $145M = 80.6x! Virtually zero bankruptcy risk." },
              { concept: "intInc", label: "Interest Income & Other, Net", curr: 711, prior: 589, kind: "item", note: "Costco earns 5x MORE interest on its $20.2B cash pile ($711M) than it pays on all its debt ($145M)!" },
              { concept: "ebt", label: "Income Before Income Taxes", curr: 12251, prior: 10818, kind: "subtotal", note: "$12.25B pre-tax income (+13.2% YoY)." },
              { concept: "tax", label: "Provision for Income Taxes", curr: -3025, prior: -2719, kind: "minus", note: "Steady 24.7% effective tax rate." },
              { concept: "ni", label: "Net Income", curr: 9226, prior: 8099, kind: "final", note: "$9.23B Net Income (+13.9% YoY) — 3.0% Net Margin on massive volume = 26%+ ROE!" },
              { concept: "epsDiluted", label: "Diluted Net Income Per Share ($)", curr: 20.76, prior: 18.21, kind: "perShare", note: "+14.0% YoY Diluted EPS growth." },
              { concept: "sharesDiluted", label: "Diluted Shares Outstanding (M)", curr: 444.4, prior: 444.8, kind: "shares", note: "Rock-steady share count (~444M) — Costco prefers periodic massive special cash dividends over heavy buybacks." }
            ]
          },
          balance: {
            asOfCurr: "Aug 30, 2026",
            asOfPrior: "Aug 31, 2025",
            totalAssets: 89045,
            totalLiab: 53242,
            totalEquity: 35803,
            cashAndSec: 21301,
            totalDebt: 6162,
            currAssets: 46582,
            currLiab: 43952,
            assets: [
              { concept: "cash", label: "Cash and Cash Equivalents", curr: 20207, prior: 14161, group: "Current Assets", note: "Surged +$6.0B to $20.2B — exact match to Cash Flow Ending Cash! (Built up right before Costco's Q1 FY27 special dividend!)" },
              { concept: "mktSecCurr", label: "Short-Term Investments", curr: 1094, prior: 1123, group: "Current Assets", note: "Total Cash & Short-Term Investments = $21.3B." },
              { concept: "ar", label: "Receivables, Net", curr: 3959, prior: 3203, group: "Current Assets", note: "Tiny! Only ~5 days of sales because shoppers pay instantly at checkout." },
              { concept: "inv", label: "Merchandise Inventories", curr: 19324, prior: 18116, group: "Current Assets", note: "Turns ~14x per year (every ~26 days) — Costco sells pallets before supplier bills even come due!" },
              { concept: "otherCurrAsset", label: "Other Current Assets", curr: 1998, prior: 1777, group: "Current Assets", note: "Prepaid expenses & short-term items." },
              { concept: "totCurrAsset", label: "Total Current Assets", curr: 46582, prior: 38380, group: "Current Assets", kind: "subtotal", note: "Current Ratio = 1.06x." },
              { concept: "ppe", label: "Property and Equipment, Net", curr: 35633, prior: 31909, group: "Other Assets", note: "Costco OWNS the land & buildings for ~80% of its 939 warehouses — huge hidden inflation hedge!" },
              { concept: "leaseAsset", label: "Operating Lease Right-of-Use Assets", curr: 2697, prior: 2725, group: "Other Assets", note: "Leased warehouses & depots." },
              { concept: "otherNonCurrAsset", label: "Other Long-Term Assets", curr: 4133, prior: 4085, group: "Other Assets", note: "Long-term assets & goodwill." },
              { concept: "totAssets", label: "TOTAL ASSETS", curr: 89045, prior: 77099, group: "Total", kind: "total", note: "Exact balance: $89,045M Assets = $53,242M Liab + $35,803M Equity." }
            ],
            claims: [
              { concept: "ap", label: "Accounts Payable", curr: 22591, prior: 19783, group: "Current Liabilities", note: "MUNGER'S FLOAT: AP ($22.6B) > Inventory ($19.3B) by $3.3B — suppliers completely fund Costco's warehouse shelves for FREE!" },
              { concept: "accruedComp", label: "Accrued Salaries & Benefits", curr: 5641, prior: 5205, group: "Current Liabilities", note: "Accrued employee payroll & benefits." },
              { concept: "accruedExp", label: "Accrued Member Rewards & Other Current", curr: 10466, prior: 9191, group: "Current Liabilities", note: "$3,037M Executive 2% member rewards + $7,429M other current liabilities." },
              { concept: "defRev", label: "Deferred Membership Fees (Float!)", curr: 3006, prior: 2854, group: "Current Liabilities", note: "$3.0B of annual membership dues paid upfront in cash — 0%-interest float with ~90%+ renewal rates!" },
              { concept: "shortDebt", label: "Current Portion of Long-Term Debt", curr: 2248, prior: 75, group: "Current Liabilities", note: "Bonds maturing in FY27 — easily covered 9x by $20.2B cash." },
              { concept: "totCurrLiab", label: "Total Current Liabilities", curr: 43952, prior: 37108, group: "Current Liabilities", kind: "subtotal", note: "Mostly interest-free supplier & member float." },
              { concept: "ltDebt", label: "Long-Term Debt (Excl. Current)", curr: 3914, prior: 5713, group: "Other Liabilities", note: "Total Debt = only $6.16B vs. $21.3B Cash & Investments = +$15.1B NET CASH FORTRESS!" },
              { concept: "leaseLiab", label: "Long-Term Operating Lease Liabilities", curr: 2414, prior: 2460, group: "Other Liabilities", note: "Matches $2.7B lease assets." },
              { concept: "otherNonCurrLiab", label: "Other Long-Term Liabilities", curr: 2962, prior: 2654, group: "Other Liabilities", note: "Long-term obligations." },
              { concept: "totLiab", label: "TOTAL LIABILITIES", curr: 53242, prior: 47935, group: "Total Liabilities", kind: "subtotal", note: "Only 11.6% of Total Liabilities is actual financial debt!" },
              { concept: "commonApic", label: "Common Stock & Paid-In Capital", curr: 8832, prior: 8284, group: "Equity", note: "$2M common stock + $8,830M APIC." },
              { concept: "aoci", label: "Accumulated Other Comprehensive Loss", curr: -1620, prior: -1770, group: "Equity", note: "Foreign currency translation." },
              { concept: "retainedEarnings", label: "Retained Earnings", curr: 28591, prior: 22650, group: "Equity", note: "Compounded +$5.9B in FY26." },
              { concept: "totEquity", label: "TOTAL EQUITY", curr: 35803, prior: 29164, group: "Equity", kind: "subtotal", note: "ROE = $9.23B ÷ $35.8B = 25.8% WITH Net Cash!" },
              { concept: "totLiabEq", label: "TOTAL LIABILITIES & EQUITY", curr: 89045, prior: 77099, group: "Total", kind: "total", note: "Exact balance: $89,045M!" }
            ]
          },
          cashflow: {
            begCash: 14161,
            cfo: 15825,
            cfi: -6386,
            cff: -3355,
            fx: -38,
            endCash: 20207,
            bsCashMatch: 20207,
            capex: 6435,
            sbc: 924,
            buybacks: 848,
            dividends: 2458,
            netIncome: 9226,
            lines: [
              { concept: "cfNi", label: "Net Income (Start)", curr: 9226, prior: 8099, bucket: "Operating Activities (The Engine)", kind: "start", note: "Exact FY26 Net Income." },
              { concept: "cfDa", label: "+ Depreciation & Amortization", curr: 2674, prior: 2426, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Warehouse & equipment depreciation." },
              { concept: "cfSbc", label: "+ Stock-Based Compensation", curr: 924, prior: 860, bucket: "Operating Activities (The Engine)", kind: "warn", note: "Very modest SBC (~10% of Net Income) — disciplined employee equity." },
              { concept: "cfOtherNonCash", label: "+ Non-Cash Lease & Other Items", curr: 673, prior: 186, bucket: "Operating Activities (The Engine)", kind: "plus", note: "$318M non-cash lease expense + $355M other non-cash items." },
              { concept: "cfWcOther", label: "+ Changes in Working Capital (Float!)", curr: 2328, prior: 1764, bucket: "Operating Activities (The Engine)", kind: "plus", note: "GROWTH GENERATES CASH: Growing sales by $28B ADDED +$2.3B of free working-capital cash!" },
              { concept: "cfCfo", label: "= Net Cash Provided by Operating Activities (CFO)", curr: 15825, prior: 13335, bucket: "Operating Activities (The Engine)", kind: "subtotal", note: "171.5% Cash Conversion ($15.8B CFO vs $9.2B Net Income) — extraordinary quality!" },
              { concept: "cfCapex", label: "− Additions to Property & Equipment (Warehouses)", curr: -6435, prior: -5498, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Building ~25–30 new owned warehouses per year → $9.39B Free Cash Flow!" },
              { concept: "cfMktPurch", label: "− Purchases of Short-Term Investments", curr: -788, prior: -1028, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Short-term investment purchases." },
              { concept: "cfMktProc", label: "+ Maturities of Short-Term Investments", curr: 811, prior: 1141, bucket: "Investing Activities (Reinvestment)", kind: "plus", note: "Short-term maturities." },
              { concept: "cfOtherInv", label: "+ Other Investing Activities, Net", curr: 26, prior: 74, bucket: "Investing Activities (Reinvestment)", kind: "plus", note: "Minor investing inflows." },
              { concept: "cfCfi", label: "= Net Cash Used in Investing Activities (CFI)", curr: -6386, prior: -5311, bucket: "Investing Activities (Reinvestment)", kind: "subtotal", note: "100% focused on organic warehouse expansion." },
              { concept: "cfDividends", label: "− Cash Dividend Payments", curr: -2458, prior: -2183, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Ultra-safe 26.2% payout ratio ($2.46B ÷ $9.39B FCF)." },
              { concept: "cfBuybacks", label: "− Repurchases of Common Stock", curr: -848, prior: -903, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Offsets employee stock issuance." },
              { concept: "cfTaxAwards", label: "− Tax Withholdings on Stock Awards", curr: -361, prior: -393, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Employee RSU tax cash." },
              { concept: "cfDebtIss", label: "+ Net Debt Issuance / (Repayments)", curr: 403, prior: -149, bucket: "Financing Activities (Bankers & Owners)", kind: "plus", note: "$553M ST + $496M LT proceeds minus $577M ST + $69M LT repayments." },
              { concept: "cfOtherFin", label: "− Financing Lease & Other Financing", curr: -91, prior: -147, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Minor financing lease payments." },
              { concept: "cfCff", label: "= Net Cash Used in Financing Activities (CFF)", curr: -3355, prior: -3775, bucket: "Financing Activities (Bankers & Owners)", kind: "subtotal", note: "Cash piled up +$6.0B — setting the stage for Q1 FY27's $30/sh special dividend!" },
              { concept: "cfFx", label: "± Effect of Exchange Rates on Cash", curr: -38, prior: 6, bucket: "Cash Tie-Out", kind: "item", note: "Minor FX adjustment." },
              { concept: "cfNetChg", label: "Net Change in Cash & Equivalents", curr: 6046, prior: 4255, bucket: "Cash Tie-Out", kind: "item", note: "$15,825M − $6,386M − $3,355M − $38M = +$6,046M exact!" },
              { concept: "cfBegCash", label: "Cash & Equivalents Beginning of Year", curr: 14161, prior: 9906, bucket: "Cash Tie-Out", kind: "item", note: "Aug 31, 2025 ending cash." },
              { concept: "cfEndCash", label: "= Cash & Equivalents End of Year", curr: 20207, prior: 14161, bucket: "Cash Tie-Out", kind: "final", note: "$14,161M + $6,046M = $20,207M — exact match to Balance Sheet Cash!" }
            ]
          }
        },
        quarterly: {
          label: "Quarterly · Q1 FY2027 (10-Q)",
          shortLabel: "Q1 FY27 Quarter",
          currCol: "Q1 FY27",
          priorCol: "Q1 FY26",
          asOf: "12 Weeks Ended Nov 22, 2026 (vs. Nov 23, 2025)",
          secFilingUrl: "https://www.sec.gov/Archives/edgar/data/909832/000090983226000181/costex9918-k121026.htm",
          periodNote: "LIVE ACCOUNTING MASTERCLASS: Look at Costco's Q1 FY27 Balance Sheet! Costco declared a $30/share ($13.3B) special dividend — instantly creating a $13,314M 'Dividend Payable' liability and slashing Retained Earnings by $11.7B BEFORE a single dollar of cash left the bank!",
          income: {
            revenue: 75767,
            dollarSplit: { cogs: 87.1, opex: 9.0, tax: 0.7, net: 3.3 },
            segments: [
              { name: "Net Merchandise Sales (+12.7%)", curr: 74355, prior: 65978 },
              { name: "Membership Fees (+6.2%)", curr: 1412, prior: 1329 }
            ],
            lines: [
              { concept: "revProduct", label: "Net Merchandise Sales", curr: 74355, prior: 65978, kind: "item", note: "+12.7% YoY across 951 global warehouses (digitally-enabled +19.6%)." },
              { concept: "revService", label: "Membership Fees", curr: 1412, prior: 1329, kind: "item", note: "$1.41B in 12 weeks = 48.4% of Q1 Operating Income!" },
              { concept: "revTotal", label: "Total Revenue", curr: 75767, prior: 67307, kind: "total", note: "+12.6% YoY top-line growth." },
              { concept: "cogsTotal", label: "Merchandise Costs", curr: -66002, prior: -58510, kind: "minus", note: "87.1% of revenue." },
              { concept: "grossProfit", label: "Gross Profit (Incl. Membership Fees)", curr: 9765, prior: 8797, kind: "subtotal", note: "12.9% total gross margin." },
              { concept: "sga", label: "Selling, General & Administrative", curr: -6845, prior: -6334, kind: "minus", note: "Shrank from 9.4% to 9.0% of sales — textbook operating leverage!" },
              { concept: "ebit", label: "Operating Income (EBIT)", curr: 2920, prior: 2463, kind: "subtotal", note: "3.85% Operating Margin (+18.6% YoY)." },
              { concept: "intExp", label: "Interest Expense", curr: -33, prior: -35, kind: "minus", note: "88x Interest Coverage!" },
              { concept: "intInc", label: "Interest Income & Other, Net", curr: 191, prior: 155, kind: "item", note: "Cash pile earning ~$191M/quarter in interest." },
              { concept: "ebt", label: "Income Before Income Taxes", curr: 3078, prior: 2583, kind: "subtotal", note: "$3.08B pre-tax profit (+19.2% YoY)." },
              { concept: "tax", label: "Provision for Income Taxes", curr: -564, prior: -582, kind: "minus", note: "18.3% effective tax rate (includes $153M one-time tax benefit from the $30/sh special dividend paid to 401(k) employees!)." },
              { concept: "ni", label: "Net Income", curr: 2514, prior: 2001, kind: "final", note: "$2.51B Net Income (+25.6% YoY)." },
              { concept: "epsDiluted", label: "Diluted Net Income Per Share ($)", curr: 5.66, prior: 4.50, kind: "perShare", note: "+25.8% YoY EPS." },
              { concept: "sharesDiluted", label: "Diluted Shares Outstanding (M)", curr: 444.2, prior: 444.5, kind: "shares", note: "Steady 444.2M diluted shares." }
            ]
          },
          balance: {
            asOfCurr: "Nov 22, 2026",
            asOfPrior: "Aug 30, 2026",
            totalAssets: 95167,
            totalLiab: 71301,
            totalEquity: 23866,
            cashAndSec: 23198,
            totalDebt: 6161,
            currAssets: 51646,
            currLiab: 62138,
            assets: [
              { concept: "cash", label: "Cash and Cash Equivalents", curr: 22333, prior: 20207, group: "Current Assets", note: "Still sitting at $22.3B on Nov 22 (exact Cash Flow match) right before wiring the $13.3B special dividend!" },
              { concept: "mktSecCurr", label: "Short-Term Investments", curr: 865, prior: 1094, group: "Current Assets", note: "$23.2B combined cash & short-term investments." },
              { concept: "ar", label: "Receivables, Net", curr: 3714, prior: 3959, group: "Current Assets", note: "Ultra-low receivables." },
              { concept: "inv", label: "Merchandise Inventories", curr: 22735, prior: 19324, group: "Current Assets", note: "Seasonal holiday build (+$3.4B) ahead of Thanksgiving & Christmas." },
              { concept: "otherCurrAsset", label: "Other Current Assets", curr: 1999, prior: 1998, group: "Current Assets", note: "Short-term prepaids." },
              { concept: "totCurrAsset", label: "Total Current Assets", curr: 51646, prior: 46582, group: "Current Assets", kind: "subtotal", note: "Up +$5.1B QoQ." },
              { concept: "ppe", label: "Property and Equipment, Net", curr: 36805, prior: 35633, group: "Other Assets", note: "12 new warehouses opened in Q1 (951 total)." },
              { concept: "leaseAsset", label: "Operating Lease Right-of-Use Assets", curr: 2611, prior: 2697, group: "Other Assets", note: "Leased warehouses." },
              { concept: "otherNonCurrAsset", label: "Other Long-Term Assets", curr: 4105, prior: 4133, group: "Other Assets", note: "Long-term items." },
              { concept: "totAssets", label: "TOTAL ASSETS", curr: 95167, prior: 89045, group: "Total", kind: "total", note: "Exact balance: $95,167M Assets = $71,301M Liab + $23,866M Equity." }
            ],
            claims: [
              { concept: "ap", label: "Accounts Payable", curr: 26711, prior: 22591, group: "Current Liabilities", note: "Suppliers funded 100% of Costco's holiday inventory build — AP jumped +$4.1B while Inventory rose +$3.4B!" },
              { concept: "divPayable", label: "Dividend Payable ($30/sh Special!)", curr: 13314, prior: 0, group: "Current Liabilities", note: "SPOT THIS LINE! Costco declared a $30/share special dividend ($13.3B), creating an instant Current Liability until the payout date — causing Current Ratio to dip to 0.83x temporarily!" },
              { concept: "accruedComp", label: "Accrued Salaries & Benefits", curr: 5565, prior: 5641, group: "Current Liabilities", note: "Payroll accruals." },
              { concept: "accruedExp", label: "Accrued Member Rewards & Other Current", curr: 11154, prior: 10466, group: "Current Liabilities", note: "$3,087M member rewards + $8,067M other current liabilities." },
              { concept: "defRev", label: "Deferred Membership Fees", curr: 3145, prior: 3006, group: "Current Liabilities", note: "Crossed $3.1B in prepaid membership float!" },
              { concept: "shortDebt", label: "Current Portion of Long-Term Debt", curr: 2249, prior: 2248, group: "Current Liabilities", note: "Maturing bonds." },
              { concept: "totCurrLiab", label: "Total Current Liabilities", curr: 62138, prior: 43952, group: "Current Liabilities", kind: "subtotal", note: "Jumped +$18.2B QoQ solely from holiday AP + $13.3B Special Dividend Payable." },
              { concept: "ltDebt", label: "Long-Term Debt (Excl. Current)", curr: 3912, prior: 3914, group: "Other Liabilities", note: "Even AFTER paying the $13.3B special dividend out of $22.3B cash, Costco stays Net Cash positive!" },
              { concept: "leaseLiab", label: "Long-Term Operating Lease Liabilities", curr: 2340, prior: 2414, group: "Other Liabilities", note: "Long-term lease obligations." },
              { concept: "otherNonCurrLiab", label: "Other Long-Term Liabilities", curr: 2911, prior: 2962, group: "Other Liabilities", note: "Other non-current liabilities." },
              { concept: "totLiab", label: "TOTAL LIABILITIES", curr: 71301, prior: 53242, group: "Total Liabilities", kind: "subtotal", note: "Exact total liabilities." },
              { concept: "commonApic", label: "Common Stock & Paid-In Capital", curr: 8967, prior: 8832, group: "Equity", note: "$2M common stock + $8,965M APIC." },
              { concept: "aoci", label: "Accumulated Other Comprehensive Loss", curr: -1971, prior: -1620, group: "Equity", note: "FX translation." },
              { concept: "retainedEarnings", label: "Retained Earnings", curr: 16870, prior: 28591, group: "Equity", note: "Dropped −$11.7B QoQ because the $13.3B special dividend was deducted from Retained Earnings the moment it was declared!" },
              { concept: "totEquity", label: "TOTAL EQUITY", curr: 23866, prior: 35803, group: "Equity", kind: "subtotal", note: "Textbook double-entry lesson: Dividend Payable (+$13.3B) & Retained Earnings (-$13.3B) kept Assets = Liab + Equity balanced!" },
              { concept: "totLiabEq", label: "TOTAL LIABILITIES & EQUITY", curr: 95167, prior: 89045, group: "Total", kind: "total", note: "Exact balance: $95,167M!" }
            ]
          },
          cashflow: {
            begCash: 20207,
            cfo: 5426,
            cfi: -1972,
            cff: -1310,
            fx: -18,
            endCash: 22333,
            bsCashMatch: 22333,
            capex: 2180,
            sbc: 490,
            buybacks: 274,
            dividends: 653,
            netIncome: 2514,
            lines: [
              { concept: "cfNi", label: "Net Income (Start)", curr: 2514, prior: 2001, bucket: "Operating Activities (The Engine)", kind: "start", note: "Exact Q1 FY27 Net Income." },
              { concept: "cfDa", label: "+ Depreciation & Amortization", curr: 661, prior: 597, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Non-cash depreciation." },
              { concept: "cfSbc", label: "+ Stock-Based Compensation", curr: 490, prior: 486, bucket: "Operating Activities (The Engine)", kind: "warn", note: "Annual RSU grant timing makes Q1 SBC higher than Q2–Q4." },
              { concept: "cfOtherNonCash", label: "+ Non-Cash Lease & Other", curr: 18, prior: 70, bucket: "Operating Activities (The Engine)", kind: "plus", note: "$66M lease expense − $48M other." },
              { concept: "cfWcOther", label: "+ Changes in Working Capital", curr: 1743, prior: 1534, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Supplier payables rose faster than holiday inventory → +$1.74B free cash!" },
              { concept: "cfCfo", label: "= Net Cash Provided by Operating Activities (CFO)", curr: 5426, prior: 4688, bucket: "Operating Activities (The Engine)", kind: "subtotal", note: "215.8% Cash Conversion ($5.43B CFO vs $2.51B Net Income)!" },
              { concept: "cfCapex", label: "− Additions to Property & Equipment", curr: -2180, prior: -1526, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Q1 Free Cash Flow = $5,426M − $2,180M = $3,246M!" },
              { concept: "cfMktPurch", label: "− Purchases of Short-Term Investments", curr: -96, prior: -195, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Minor short-term purchases." },
              { concept: "cfMktProc", label: "+ Maturities of Short-Term Investments", curr: 326, prior: 340, bucket: "Investing Activities (Reinvestment)", kind: "plus", note: "Short-term maturities." },
              { concept: "cfOtherInv", label: "− Other Investing Activities", curr: -22, prior: -17, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Minor investing items." },
              { concept: "cfCfi", label: "= Net Cash Used in Investing Activities (CFI)", curr: -1972, prior: -1398, bucket: "Investing Activities (Reinvestment)", kind: "subtotal", note: "Funded 12 new warehouses." },
              { concept: "cfDividends", label: "− Regular Cash Dividend Payments", curr: -653, prior: -577, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Note: The $13.3B special dividend is declared on the Balance Sheet but won't hit Cash Flow until Q2 when actually paid!" },
              { concept: "cfBuybacks", label: "− Repurchases of Common Stock", curr: -274, prior: -210, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Modest share buybacks." },
              { concept: "cfTaxAwards", label: "− Tax Withholdings on Stock Awards", curr: -351, prior: -357, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "RSU tax withholding." },
              { concept: "cfOtherFin", label: "− Financing Lease & Other", curr: -32, prior: -23, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Minor lease payments." },
              { concept: "cfCff", label: "= Net Cash Used in Financing Activities (CFF)", curr: -1310, prior: -1167, bucket: "Financing Activities (Bankers & Owners)", kind: "subtotal", note: "Normal quarterly financing before special dividend payout." },
              { concept: "cfFx", label: "± Effect of Exchange Rates on Cash", curr: -18, prior: -67, bucket: "Cash Tie-Out", kind: "item", note: "Minor FX translation." },
              { concept: "cfNetChg", label: "Net Change in Cash & Equivalents", curr: 2126, prior: 2056, bucket: "Cash Tie-Out", kind: "item", note: "$5,426M − $1,972M − $1,310M − $18M = +$2,126M exact!" },
              { concept: "cfBegCash", label: "Cash & Equivalents Beginning of Year", curr: 20207, prior: 14161, bucket: "Cash Tie-Out", kind: "item", note: "Aug 30, 2026 ending cash." },
              { concept: "cfEndCash", label: "= Cash & Equivalents End of Period", curr: 22333, prior: 16217, bucket: "Cash Tie-Out", kind: "final", note: "$20,207M + $2,126M = $22,333M — exact match to Q1 Balance Sheet Cash!" }
            ]
          }
        }
      },
      drills: [
        {
          id: "cost-d1",
          q: "Costco's FY2026 Merchandise Gross Margin is just ~11.1%, yet Charlie Munger called it one of the greatest businesses in history. Why?",
          options: [
            "Because Costco hides profits in Other Income",
            "Because $5.91B in high-renewal Membership Fees equals 51% of Operating Income, inventory turns ~14x/yr, and Accounts Payable ($22.6B) exceeds Inventory ($19.3B)!",
            "Because Costco carries massive debt leverage"
          ],
          answer: 1,
          explain: "Low margin × ultra-high inventory turnover + recurring membership float = ~26% ROE with Net Cash! That's Nick Sleep & Charlie Munger's 'Scale Economies Shared'."
        },
        {
          id: "cost-d2",
          q: "In Q1 FY2027, Costco's Retained Earnings dropped by $11.7B and Current Liabilities jumped by $18.2B — yet Net Income rose +25.6% and Cash rose +$2.1B. What happened?",
          options: [
            "Costco suffered a secret $13B operating loss",
            "Costco declared a $30/share ($13.3B) special dividend — booking Dividend Payable (+$13.3B) and reducing Retained Earnings immediately before paying the cash in Q2!",
            "Costco's suppliers demanded immediate cash payment"
          ],
          answer: 1,
          explain: "This is the single clearest real-world lesson in accrual vs. cash timing: declaring a dividend hits the Balance Sheet immediately (Dividend Payable ↑, Retained Earnings ↓), while the Cash Flow Statement only records it when cash actually leaves the bank!"
        },
        {
          id: "cost-d3",
          q: "Costco's FY2026 Operating Cash Flow ($15.8B) was 171% of Net Income ($9.2B). What drove that extra +$2.3B working-capital cash inflow?",
          options: [
            "Growing Accounts Payable & upfront Deferred Membership Fees generated free cash as sales grew",
            "Costco borrowed $2.3B from a bank",
            "Costco sold off its warehouses"
          ],
          answer: 0,
          explain: "When a negative-working-capital business grows, working capital is a SOURCE of cash rather than a drain!"
        }
      ]
    },

    // =========================================================================
    // 4. THE COCA-COLA COMPANY (KO) — Official SEC FY2025 10-K & Q1 2026 10-Q
    // =========================================================================
    {
      id: "ko",
      ticker: "KO",
      name: "The Coca-Cola Company",
      archetype: "Asset-Light Concentrate Franchise & Dividend King",
      tagline: "61.6% Gross Margin · 63 Straight Years of Dividend Hikes · Equity Bottlers",
      whyStudy: "Buffett's iconic 1988 'Forever' holding! Teaches asset-light concentrate economics (61.6% Gross Margin on just $9.6B PP&E), Equity Method bottler investments ($20.2B), Treasury Stock (−$56.4B), and how a one-time $6.1B acquisition milestone distorts Cash Flow!",
      secUrl: "https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm",
      periods: {
        annual: {
          label: "Annual · FY2025 (10-K)",
          shortLabel: "FY2025 Annual",
          currCol: "FY2025",
          priorCol: "FY2024",
          asOf: "Year Ended Dec 31, 2025 (vs. Dec 31, 2024)",
          secFilingUrl: "https://www.sec.gov/Archives/edgar/data/21344/000162828026006642/a2025q4earningsreleaseex-9.htm",
          periodNote: "A forensic masterclass: Coca-Cola delivered a classic 61.6% Gross Margin and $13.1B Net Income (+23%), yet GAAP Operating Cash Flow was only $7.4B because of a one-time $6.1B fairlife acquisition milestone payout (underlying FCF was $11.4B!).",
          income: {
            revenue: 47941,
            dollarSplit: { cogs: 38.4, opex: 32.9, tax: 6.0, net: 27.3 },
            segments: [
              { name: "North America", curr: 19586, prior: 18869 },
              { name: "EMEA", curr: 11513, prior: 10958 },
              { name: "Latin America", curr: 6334, prior: 6471 },
              { name: "Bottling Investments", curr: 5735, prior: 6223 },
              { name: "Asia Pacific", curr: 5638, prior: 5594 }
            ],
            lines: [
              { concept: "revTotal", label: "Net Operating Revenues", curr: 47941, prior: 47061, kind: "total", note: "Grew +1.9% reported (+5% organic) as global pricing power (+4% price/mix) overcame FX headwinds." },
              { concept: "cogsTotal", label: "Cost of Goods Sold", curr: -18397, prior: -18324, kind: "minus", note: "Only 38.4% of sales because Coca-Cola sells high-margin syrup/concentrate rather than heavy water & trucks." },
              { concept: "grossProfit", label: "Gross Profit", curr: 29544, prior: 28737, kind: "subtotal", note: "61.6% Gross Margin (up from 61.1%) — textbook Buffett consumer franchise!" },
              { concept: "sga", label: "Selling, General & Administrative", curr: -14521, prior: -14582, kind: "minus", note: "Global brand marketing & distribution support (held flat YoY at 30.3% of sales)." },
              { concept: "otherOp", label: "Other Operating Charges", curr: -1261, prior: -4163, kind: "minus", note: "Includes a $960M non-cash BODYARMOR trademark impairment (FY24 had $4.16B including fairlife contingent remeasurement)." },
              { concept: "ebit", label: "Operating Income (EBIT)", curr: 13762, prior: 9992, kind: "subtotal", note: "28.7% GAAP Operating Margin (+37.7% YoY; 31.2% comparable margin)." },
              { concept: "intInc", label: "Interest Income", curr: 786, prior: 988, kind: "item", note: "Interest earned on global cash & short-term investments." },
              { concept: "intExp", label: "Interest Expense", curr: -1654, prior: -1656, kind: "minus", note: "8.3x Interest Coverage ($13.76B ÷ $1.65B)." },
              { concept: "eqInc", label: "Equity Income (Loss) — Net", curr: 2031, prior: 1770, kind: "item", note: "Coca-Cola's proportional profit share from its global independent bottling network (+14.7% YoY)!" },
              { concept: "otherInc", label: "Other Income (Loss) — Net", curr: 1073, prior: 1992, kind: "item", note: "Includes gains from refranchising bottling operations." },
              { concept: "ebt", label: "Income Before Income Taxes", curr: 15998, prior: 13086, kind: "subtotal", note: "$16.0B pre-tax profit (+22.3% YoY)." },
              { concept: "tax", label: "Income Taxes", curr: -2861, prior: -2437, kind: "minus", note: "17.9% effective tax rate." },
              { concept: "nci", label: "Less: Noncontrolling Interests", curr: -30, prior: -18, kind: "minus", note: "Small minority partner slice (Consolidated Net Income = $13,137M)." },
              { concept: "ni", label: "Net Income Attributable to Shareowners", curr: 13107, prior: 10631, kind: "final", note: "$13.11B Net Income (27.3% Net Margin, +23.3% YoY)!" },
              { concept: "epsDiluted", label: "Diluted Net Income Per Share ($)", curr: 3.04, prior: 2.46, kind: "perShare", note: "+23.6% YoY Diluted EPS." },
              { concept: "sharesDiluted", label: "Diluted Shares Outstanding (M)", curr: 4313, prior: 4320, kind: "shares", note: "Berkshire Hathaway owns 400M shares (~9.3% of Coca-Cola!) collecting ~$816M+/yr in dividends on a $1.3B 1988–1994 cost basis!" }
            ]
          },
          balance: {
            asOfCurr: "Dec 31, 2025",
            asOfPrior: "Dec 31, 2024",
            totalAssets: 104816,
            totalLiab: 70541,
            totalEquity: 34275,
            cashAndSec: 15806,
            totalDebt: 45492,
            currAssets: 31044,
            currLiab: 21281,
            assets: [
              { concept: "cash", label: "Cash and Cash Equivalents", curr: 10270, prior: 10828, group: "Current Assets", note: "Matches Cash Flow Ending Cash ($11,010M − $740M Restricted Cash = $10,270M exact!)." },
              { concept: "mktSecCurr", label: "Short-Term Investments & Marketable Sec", curr: 5536, prior: 3743, group: "Current Assets", note: "$3,602M short-term investments + $1,934M marketable securities = $15.8B total liquidity." },
              { concept: "ar", label: "Trade Accounts Receivable, Net", curr: 3038, prior: 3569, group: "Current Assets", note: "Only ~23 days of sales — bottlers pay quickly." },
              { concept: "inv", label: "Inventories", curr: 4425, prior: 4728, group: "Current Assets", note: "Concentrate & packaging inventories." },
              { concept: "otherCurrAsset", label: "Prepaids & Assets Held for Sale", curr: 7775, prior: 3129, group: "Current Assets", note: "$2,433M prepaids + $5,342M Assets Held for Sale (pending Coca-Cola Beverages Africa refranchising!)." },
              { concept: "totCurrAsset", label: "Total Current Assets", curr: 31044, prior: 25997, group: "Current Assets", kind: "subtotal", note: "Healthy 1.46x Current Ratio." },
              { concept: "eqMethod", label: "Equity Method Investments (Bottlers)", curr: 20235, prior: 18087, group: "Non-Current Assets", note: "Coca-Cola's stakes in independent global bottlers (CCEP, FEMSA, etc.) earning $2.03B/yr in equity income!" },
              { concept: "ppe", label: "Property, Plant & Equipment — Net", curr: 9613, prior: 10303, group: "Non-Current Assets", note: "ASSET-LIGHT MARVEL: Earns $13.8B Operating Income on just $9.6B of physical PP&E (143% EBIT / Net PP&E)!" },
              { concept: "trademarks", label: "Trademarks with Indefinite Lives", curr: 12531, prior: 13301, group: "Non-Current Assets", note: "Acquired brands (fairlife, Costa, BODYARMOR) — note original Coca-Cola brand itself is carried near $0!" },
              { concept: "goodwill", label: "Goodwill", curr: 15491, prior: 18139, group: "Non-Current Assets", note: "14.8% of Total Assets (down as Africa bottling moved to Assets Held for Sale)." },
              { concept: "otherNonCurrAsset", label: "Deferred Tax & Other Non-Current Assets", curr: 15902, prior: 14722, group: "Non-Current Assets", note: "$1,206M deferred tax assets + $14,696M other (includes IRS tax dispute deposit)." },
              { concept: "totAssets", label: "TOTAL ASSETS", curr: 104816, prior: 100549, group: "Total", kind: "total", note: "Exact balance: $104,816M Assets = $70,541M Liab + $34,275M Equity." }
            ],
            claims: [
              { concept: "ap", label: "Accounts Payable & Accrued Expenses", curr: 14813, prior: 21712, group: "Current Liabilities", note: "Dropped −$6.9B YoY after paying off the $6.1B fairlife contingent consideration milestone!" },
              { concept: "shortDebt", label: "Loans, Notes & Current Maturities of Debt", curr: 3373, prior: 2147, group: "Current Liabilities", note: "$1,551M loans/notes + $1,822M current long-term debt maturities." },
              { concept: "accruedExp", label: "Accrued Taxes & Liabilities Held for Sale", curr: 3095, prior: 1390, group: "Current Liabilities", note: "$525M accrued taxes + $2,570M liabilities of Africa bottler held for sale." },
              { concept: "totCurrLiab", label: "Total Current Liabilities", curr: 21281, prior: 25249, group: "Current Liabilities", kind: "subtotal", note: "Well covered by $31.0B Current Assets." },
              { concept: "ltDebt", label: "Long-Term Debt", curr: 42119, prior: 42375, group: "Non-Current Liabilities", note: "Total Debt = $45.5B vs. $15.8B Cash & Securities → $29.7B Net Debt (~2.6x normalized FCF of $11.4B — comfortable for an ultra-stable staple!)." },
              { concept: "defTaxLiab", label: "Deferred Income Tax Liabilities", curr: 2406, prior: 2469, group: "Non-Current Liabilities", note: "Deferred tax obligations." },
              { concept: "otherNonCurrLiab", label: "Other Non-Current Liabilities", curr: 4735, prior: 4084, group: "Non-Current Liabilities", note: "Pensions & long-term obligations." },
              { concept: "totLiab", label: "TOTAL LIABILITIES", curr: 70541, prior: 74177, group: "Total Liabilities", kind: "subtotal", note: "Exact Total Liabilities ($21,281M + $42,119M + $2,406M + $4,735M = $70,541M)." },
              { concept: "commonApic", label: "Common Stock & Capital Surplus", curr: 22341, prior: 21561, group: "Shareholders' Equity", note: "$1,760M common stock + $20,581M capital surplus." },
              { concept: "retainedEarnings", label: "Reinvested (Retained) Earnings", curr: 80382, prior: 76054, group: "Shareholders' Equity", note: "Over $80B of century-long compounded earnings!" },
              { concept: "aoci", label: "Accumulated Other Comprehensive Loss", curr: -14131, prior: -16843, group: "Shareholders' Equity", note: "Cumulative multi-decade FX translation impact from operating in 200+ countries." },
              { concept: "treasuryStock", label: "− Treasury Stock, at Cost", curr: -56423, prior: -55916, group: "Shareholders' Equity", note: "2.74 billion shares repurchased over decades — makes accounting Equity look small ($34.3B) relative to Coca-Cola's ~$300B+ franchise value!" },
              { concept: "totEquity", label: "TOTAL EQUITY (Incl. $2.1B NCI)", curr: 34275, prior: 26372, group: "Shareholders' Equity", kind: "subtotal", note: "$32,169M Shareowners' Equity + $2,106M Noncontrolling Interests." },
              { concept: "totLiabEq", label: "TOTAL LIABILITIES & EQUITY", curr: 104816, prior: 100549, group: "Total", kind: "total", note: "Matches Total Assets ($104,816M) to the exact million!" }
            ]
          },
          cashflow: {
            begCash: 11488,
            cfo: 7408,
            cfi: -67,
            cff: -8140,
            fx: 321,
            endCash: 11010,
            bsCashMatch: 10270,
            restrictedCashNote: "$11,010M Ending Cash & Restricted Cash − $740M Restricted Cash = $10,270M Balance Sheet Cash!",
            capex: 2112,
            sbc: 279,
            buybacks: 746,
            dividends: 8779,
            netIncome: 13137,
            lines: [
              { concept: "cfNi", label: "Consolidated Net Income (Start)", curr: 13137, prior: 10649, bucket: "Operating Activities (The Engine)", kind: "start", note: "Includes $30M noncontrolling interests." },
              { concept: "cfDa", label: "+ Depreciation & Amortization", curr: 1050, prior: 1075, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Tiny $1.05B D&A proves how asset-light Coca-Cola's concentrate model is!" },
              { concept: "cfSbc", label: "+ Stock-Based Compensation", curr: 279, prior: 286, bucket: "Operating Activities (The Engine)", kind: "warn", note: "Ultra-disciplined $279M SBC (only 2.1% of Net Income — Buffett loves low dilution!)." },
              { concept: "cfDefTax", label: "± Deferred Income Taxes", curr: 517, prior: -11, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Deferred tax timing." },
              { concept: "cfOtherNonCash", label: "± Equity Income, Impairments & Other Non-Cash", curr: -367, prior: 1040, bucket: "Operating Activities (The Engine)", kind: "minus", note: "Equity income net of dividends (-$1,038M), gains (-$713M), plus BODYARMOR/other operating charges (+$1,052M), FX (+$191M), other (+$141M)." },
              { concept: "cfWcOther", label: "− Net Change in Operating Assets & Liabilities", curr: -7208, prior: -6234, bucket: "Operating Activities (The Engine)", kind: "minus", note: "READ THE FOOTNOTE! Includes a ONE-TIME $6.1B milestone payout for the 2020 fairlife acquisition — without it, CFO was $13.5B (~103% of Net Income)!" },
              { concept: "cfCfo", label: "= Net Cash Provided by Operating Activities (CFO)", curr: 7408, prior: 6805, bucket: "Operating Activities (The Engine)", kind: "subtotal", note: "Reported CFO = $7.4B; underlying CFO excl. $6.1B fairlife payout = $13.5B!" },
              { concept: "cfCapex", label: "− Purchases of Property, Plant & Equipment", curr: -2112, prior: -2064, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Only $2.1B CapEx (4.4% of revenue!) — underlying FCF excl. fairlife = $11.4B!" },
              { concept: "cfMktPurch", label: "− Purchases of Investments", curr: -6160, prior: -5640, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Short-term investment purchases." },
              { concept: "cfMktProc", label: "+ Proceeds from Disposals of Investments", curr: 4665, prior: 6589, bucket: "Investing Activities (Reinvestment)", kind: "plus", note: "Investment maturities/disposals." },
              { concept: "cfAcq", label: "+ Net Disposals of Bottlers & Businesses", curr: 3106, prior: 3170, bucket: "Investing Activities (Reinvestment)", kind: "plus", note: "$3,567M proceeds from refranchising bottlers minus $461M acquisitions — advancing Coca-Cola's asset-light shift!" },
              { concept: "cfOtherInv", label: "+ Hedging Collateral & Other Investing", curr: 434, prior: 469, bucket: "Investing Activities (Reinvestment)", kind: "plus", note: "$13M PP&E disposals + $330M hedge collateral + $91M other." },
              { concept: "cfCfi", label: "= Net Cash Used in Investing Activities (CFI)", curr: -67, prior: 2524, bucket: "Investing Activities (Reinvestment)", kind: "subtotal", note: "Nearly cash-neutral because refranchising proceeds paid for CapEx!" },
              { concept: "cfDividends", label: "− Dividends Paid (63-Year Streak!)", curr: -8779, prior: -8359, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "$8.78B mailed to owners (77% of normalized $11.4B FCF) — 63 straight annual dividend increases!" },
              { concept: "cfBuybacks", label: "− Purchases of Stock for Treasury", curr: -746, prior: -1795, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Modest buybacks to offset employee stock exercises (+$313M)." },
              { concept: "cfDebtIss", label: "+ Issuances of Debt", curr: 4980, prior: 12061, bucket: "Financing Activities (Bankers & Owners)", kind: "plus", note: "Routine bond rollovers." },
              { concept: "cfDebtRepay", label: "− Payments of Debt", curr: -4967, prior: -9533, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Virtually flat net debt (+$13M)." },
              { concept: "cfOtherFin", label: "+ Stock Issuances, NCI Sale & Other", curr: 1372, prior: 716, bucket: "Financing Activities (Bankers & Owners)", kind: "plus", note: "$313M stock issuances + $1,338M sale of noncontrolling interest − $279M other." },
              { concept: "cfCff", label: "= Net Cash Used in Financing Activities (CFF)", curr: -8140, prior: -6910, bucket: "Financing Activities (Bankers & Owners)", kind: "subtotal", note: "Dominated by Coca-Cola's $8.78B dividend commitment." },
              { concept: "cfFx", label: "± Effect of Exchange Rates on Cash", curr: 321, prior: -623, bucket: "Cash Tie-Out", kind: "item", note: "FX translation on global cash." },
              { concept: "cfNetChg", label: "Net Decrease in Cash & Restricted Cash", curr: -478, prior: 1796, bucket: "Cash Tie-Out", kind: "item", note: "$7,408M − $67M − $8,140M + $321M = −$478M exact!" },
              { concept: "cfBegCash", label: "Beginning Cash & Restricted Cash", curr: 11488, prior: 9692, bucket: "Cash Tie-Out", kind: "item", note: "Includes restricted cash per GAAP rules." },
              { concept: "cfEndCash", label: "= Ending Cash & Restricted Cash", curr: 11010, prior: 11488, bucket: "Cash Tie-Out", kind: "final", note: "PRO DETAIL: $11,010M − $740M Restricted Cash = $10,270M exact match to Balance Sheet Cash!" }
            ]
          }
        },
        quarterly: {
          label: "Quarterly · Q1 2026 (10-Q)",
          shortLabel: "Q1 2026 Quarter",
          currCol: "Q1 2026",
          priorCol: "Q1 2025",
          asOf: "3 Months Ended Apr 3, 2026 (vs. Mar 28, 2025)",
          secFilingUrl: "https://www.sec.gov/Archives/edgar/data/21344/000162828026027723/a2026q1earningsreleaseex-9.htm",
          periodNote: "CLEAN POST-FAIRLIFE QUARTER: With the $6.1B fairlife payout behind it, Q1 2026 Operating Cash Flow swung +$7.2B from −$5.2B (Q1 2025) back to +$2.02B! Also notice the calendar footnote: Q1 2026 had 6 extra selling days vs Q1 2025.",
          income: {
            revenue: 12472,
            dollarSplit: { cogs: 37.0, opex: 28.0, tax: 5.2, net: 31.5 },
            segments: [
              { name: "North America", curr: 4893, prior: 4361 },
              { name: "EMEA", curr: 3012, prior: 2657 },
              { name: "Latin America", curr: 1678, prior: 1477 },
              { name: "Bottling Investments", curr: 1640, prior: 1463 },
              { name: "Asia Pacific", curr: 1508, prior: 1421 }
            ],
            lines: [
              { concept: "revTotal", label: "Net Operating Revenues", curr: 12472, prior: 11129, kind: "total", note: "+12.1% YoY (+10% organic, aided by 6 extra calendar days in Q1 2026!)." },
              { concept: "cogsTotal", label: "Cost of Goods Sold", curr: -4620, prior: -4163, kind: "minus", note: "37.0% of sales — concentrate mix pushed Gross Margin even higher." },
              { concept: "grossProfit", label: "Gross Profit", curr: 7852, prior: 6966, kind: "subtotal", note: "63.0% Gross Margin (+40 bps YoY)!" },
              { concept: "sga", label: "Selling, General & Administrative", curr: -3472, prior: -3234, kind: "minus", note: "27.8% of sales — strong leverage." },
              { concept: "otherOp", label: "Other Operating Charges", curr: -21, prior: -73, kind: "minus", note: "Super clean quarter with almost zero impairments." },
              { concept: "ebit", label: "Operating Income (EBIT)", curr: 4359, prior: 3659, kind: "subtotal", note: "35.0% Operating Margin (+19.1% YoY)!" },
              { concept: "intInc", label: "Interest Income", curr: 222, prior: 180, kind: "item", note: "Interest on cash & investments." },
              { concept: "intExp", label: "Interest Expense", curr: -375, prior: -387, kind: "minus", note: "11.6x Interest Coverage." },
              { concept: "eqInc", label: "Equity Income (Loss) — Net", curr: 384, prior: 351, kind: "item", note: "Bottler partner profits (+9.4% YoY)." },
              { concept: "otherInc", label: "Other Income (Loss) — Net", curr: 21, prior: 254, kind: "item", note: "Clean quarter (Q1 25 had a $331M CCEP stake sale gain)." },
              { concept: "ebt", label: "Income Before Income Taxes", curr: 4611, prior: 4057, kind: "subtotal", note: "$4.61B pre-tax profit." },
              { concept: "tax", label: "Income Taxes", curr: -645, prior: -722, kind: "minus", note: "14.0% effective tax rate (aided by $279M discrete tax benefits)." },
              { concept: "nci", label: "Less: Noncontrolling Interests", curr: -42, prior: -5, kind: "minus", note: "Minority slice (Consolidated Net Income = $3,966M)." },
              { concept: "ni", label: "Net Income Attributable to Shareowners", curr: 3924, prior: 3330, kind: "final", note: "$3.92B Net Income (31.5% Net Margin, +17.8% YoY)!" },
              { concept: "epsDiluted", label: "Diluted Net Income Per Share ($)", curr: 0.91, prior: 0.77, kind: "perShare", note: "+18.2% YoY EPS." },
              { concept: "sharesDiluted", label: "Diluted Shares Outstanding (M)", curr: 4314, prior: 4313, kind: "shares", note: "Flat diluted share count." }
            ]
          },
          balance: {
            asOfCurr: "Apr 3, 2026",
            asOfPrior: "Dec 31, 2025",
            totalAssets: 104217,
            totalLiab: 68483,
            totalEquity: 35734,
            cashAndSec: 13820,
            totalDebt: 43890,
            currAssets: 30390,
            currLiab: 22378,
            assets: [
              { concept: "cash", label: "Cash and Cash Equivalents", curr: 10574, prior: 10270, group: "Current Assets", note: "Matches Cash Flow ($10,995M − $421M Restricted Cash = $10,574M exact!)." },
              { concept: "mktSecCurr", label: "Short-Term Investments & Marketable Sec", curr: 3246, prior: 5536, group: "Current Assets", note: "$509M short-term + $2,737M marketable securities." },
              { concept: "ar", label: "Trade Accounts Receivable, Net", curr: 3675, prior: 3038, group: "Current Assets", note: "Normal Q1 seasonal uptick." },
              { concept: "inv", label: "Inventories", curr: 4730, prior: 4425, group: "Current Assets", note: "Spring/summer build." },
              { concept: "otherCurrAsset", label: "Prepaids & Assets Held for Sale", curr: 8165, prior: 7775, group: "Current Assets", note: "$2,953M prepaids + $5,212M Africa bottler held for sale." },
              { concept: "totCurrAsset", label: "Total Current Assets", curr: 30390, prior: 31044, group: "Current Assets", kind: "subtotal", note: "1.36x Current Ratio." },
              { concept: "eqMethod", label: "Equity Method Investments", curr: 20403, prior: 20235, group: "Non-Current Assets", note: "Global bottling partners." },
              { concept: "ppe", label: "Property, Plant & Equipment — Net", curr: 9522, prior: 9613, group: "Non-Current Assets", note: "Ultra-lean $9.5B PP&E." },
              { concept: "trademarks", label: "Trademarks with Indefinite Lives", curr: 12463, prior: 12531, group: "Non-Current Assets", note: "Acquired brand IP." },
              { concept: "goodwill", label: "Goodwill", curr: 15411, prior: 15491, group: "Non-Current Assets", note: "14.8% of Total Assets." },
              { concept: "otherNonCurrAsset", label: "Deferred Tax & Other Non-Current Assets", curr: 16028, prior: 15902, group: "Non-Current Assets", note: "$1,141M deferred tax + $14,887M other." },
              { concept: "totAssets", label: "TOTAL ASSETS", curr: 104217, prior: 104816, group: "Total", kind: "total", note: "Exact balance: $104,217M Assets = $68,483M Liab + $35,734M Equity." }
            ],
            claims: [
              { concept: "ap", label: "Accounts Payable & Accrued Expenses", curr: 14409, prior: 14813, group: "Current Liabilities", note: "Operating payables." },
              { concept: "shortDebt", label: "Loans, Notes & Current Maturities", curr: 4825, prior: 3373, group: "Current Liabilities", note: "$332M notes + $4,493M current long-term debt." },
              { concept: "accruedExp", label: "Accrued Taxes & Liab Held for Sale", curr: 3144, prior: 3095, group: "Current Liabilities", note: "$717M accrued taxes + $2,427M liabilities held for sale." },
              { concept: "totCurrLiab", label: "Total Current Liabilities", curr: 22378, prior: 21281, group: "Current Liabilities", kind: "subtotal", note: "Covered 1.36x by Current Assets." },
              { concept: "ltDebt", label: "Long-Term Debt", curr: 39065, prior: 42119, group: "Non-Current Liabilities", note: "Total Debt reduced -$1.6B QoQ to $43.9B." },
              { concept: "defTaxLiab", label: "Deferred Income Tax Liabilities", curr: 2615, prior: 2406, group: "Non-Current Liabilities", note: "Deferred taxes." },
              { concept: "otherNonCurrLiab", label: "Other Non-Current Liabilities", curr: 4425, prior: 4735, group: "Non-Current Liabilities", note: "Long-term obligations." },
              { concept: "totLiab", label: "TOTAL LIABILITIES", curr: 68483, prior: 70541, group: "Total Liabilities", kind: "subtotal", note: "Down -$2.1B QoQ." },
              { concept: "commonApic", label: "Common Stock & Capital Surplus", curr: 22394, prior: 22341, group: "Shareholders' Equity", note: "$1,760M common + $20,634M surplus." },
              { concept: "retainedEarnings", label: "Reinvested (Retained) Earnings", curr: 82026, prior: 80382, group: "Shareholders' Equity", note: "Grew +$1.64B QoQ after dividends!" },
              { concept: "aoci", label: "Accumulated Other Comprehensive Loss", curr: -14040, prior: -14131, group: "Shareholders' Equity", note: "FX translation." },
              { concept: "treasuryStock", label: "− Treasury Stock, at Cost", curr: -56747, prior: -56423, group: "Shareholders' Equity", note: "Decades of cumulative share buybacks." },
              { concept: "totEquity", label: "TOTAL EQUITY (Incl. $2.1B NCI)", curr: 35734, prior: 34275, group: "Shareholders' Equity", kind: "subtotal", note: "$33,633M Shareowners' + $2,101M NCI." },
              { concept: "totLiabEq", label: "TOTAL LIABILITIES & EQUITY", curr: 104217, prior: 104816, group: "Total", kind: "total", note: "Exact balance: $104,217M!" }
            ]
          },
          cashflow: {
            begCash: 11010,
            cfo: 2021,
            cfi: 1746,
            cff: -3868,
            fx: 86,
            endCash: 10995,
            bsCashMatch: 10574,
            restrictedCashNote: "$10,995M Ending Cash & Restricted Cash − $421M Restricted Cash = $10,574M Balance Sheet Cash!",
            capex: 266,
            sbc: 56,
            buybacks: 477,
            dividends: 2281,
            netIncome: 3966,
            lines: [
              { concept: "cfNi", label: "Consolidated Net Income (Start)", curr: 3966, prior: 3335, bucket: "Operating Activities (The Engine)", kind: "start", note: "Exact Q1 Consolidated Net Income." },
              { concept: "cfDa", label: "+ Depreciation & Amortization", curr: 264, prior: 267, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Tiny asset-light depreciation." },
              { concept: "cfSbc", label: "+ Stock-Based Compensation", curr: 56, prior: 63, bucket: "Operating Activities (The Engine)", kind: "warn", note: "Just $56M SBC (1.4% of Net Income)!" },
              { concept: "cfDefTax", label: "+ Deferred Income Taxes", curr: 205, prior: 95, bucket: "Operating Activities (The Engine)", kind: "plus", note: "Tax timing." },
              { concept: "cfOtherNonCash", label: "± Equity Income & Other Non-Cash", curr: -207, prior: -441, bucket: "Operating Activities (The Engine)", kind: "minus", note: "Equity income net of dividends (-$375M) + FX ($33M) + impairments ($20M) + other ($115M)." },
              { concept: "cfWcOther", label: "− Net Change in Operating Assets & Liabilities", curr: -2263, prior: -8521, bucket: "Operating Activities (The Engine)", kind: "minus", note: "Normal Q1 seasonal working capital build (vs. Q1 2025's massive −$8.5B fairlife payout!)." },
              { concept: "cfCfo", label: "= Net Cash Provided by Operating Activities (CFO)", curr: 2021, prior: -5202, bucket: "Operating Activities (The Engine)", kind: "subtotal", note: "+$7.2B YoY swing back to clean positive cash flow!" },
              { concept: "cfCapex", label: "− Purchases of Property, Plant & Equipment", curr: -266, prior: -309, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Only $266M CapEx → Q1 Free Cash Flow = $1,755M!" },
              { concept: "cfMktPurch", label: "− Purchases of Investments", curr: -1459, prior: -2507, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "Short-term investment purchases." },
              { concept: "cfMktProc", label: "+ Proceeds from Disposals of Investments", curr: 3503, prior: 1005, bucket: "Investing Activities (Reinvestment)", kind: "plus", note: "Net +$2.0B investment maturities." },
              { concept: "cfOtherInv", label: "− Acquisitions, Hedge & Other Investing", curr: -32, prior: 744, bucket: "Investing Activities (Reinvestment)", kind: "minus", note: "-$37M acquisitions + $2M PP&E + -$20M hedge + $23M other." },
              { concept: "cfCfi", label: "= Net Cash Provided by Investing Activities (CFI)", curr: 1746, prior: -1067, bucket: "Investing Activities (Reinvestment)", kind: "subtotal", note: "Net +$1.75B cash from short-term investment maturities." },
              { concept: "cfDividends", label: "− Dividends Paid", curr: -2281, prior: -89, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Calendar timing quirk: Q1 2026 included the quarterly dividend payment date whereas Q1 2025's fell in Q2!" },
              { concept: "cfBuybacks", label: "− Purchases of Stock for Treasury", curr: -477, prior: -370, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Offsetting employee exercises." },
              { concept: "cfDebtRepay", label: "− Net Debt Repayments", curr: -1262, prior: 3837, bucket: "Financing Activities (Bankers & Owners)", kind: "minus", note: "Paid down -$1.26B of debt with zero new issuance." },
              { concept: "cfOtherFin", label: "+ Stock Issuances & Other Financing", curr: 152, prior: 54, bucket: "Financing Activities (Bankers & Owners)", kind: "plus", note: "$155M stock issuances − $3M other." },
              { concept: "cfCff", label: "= Net Cash Used in Financing Activities (CFF)", curr: -3868, prior: 3432, bucket: "Financing Activities (Bankers & Owners)", kind: "subtotal", note: "Paid dividends and retired debt." },
              { concept: "cfFx", label: "± Effect of Exchange Rates on Cash", curr: 86, prior: 163, bucket: "Cash Tie-Out", kind: "item", note: "FX translation." },
              { concept: "cfNetChg", label: "Net Decrease in Cash & Restricted Cash", curr: -15, prior: -2674, bucket: "Cash Tie-Out", kind: "item", note: "$2,021M + $1,746M − $3,868M + $86M = −$15M exact!" },
              { concept: "cfBegCash", label: "Beginning Cash & Restricted Cash", curr: 11010, prior: 11488, bucket: "Cash Tie-Out", kind: "item", note: "Exact Dec 31, 2025 ending cash & restricted cash." },
              { concept: "cfEndCash", label: "= Ending Cash & Restricted Cash", curr: 10995, prior: 8814, bucket: "Cash Tie-Out", kind: "final", note: "$10,995M − $421M Restricted Cash = $10,574M exact Balance Sheet match!" }
            ]
          }
        }
      },
      drills: [
        {
          id: "ko-d1",
          q: "In FY2025, Coca-Cola reported $13.1B Net Income, yet Operating Cash Flow was only $7.4B. Does that mean Coca-Cola's earnings are fake?",
          options: [
            "Yes — anytime CFO < Net Income for one year, the company is committing fraud",
            "No — you MUST check the footnote! Coca-Cola made a one-time $6.1B milestone payment for its 2020 fairlife acquisition; excluding it, CFO was $13.5B (~103% of Net Income)!",
            "Yes — Coca-Cola stopped selling concentrate"
          ],
          answer: 1,
          explain: "Never react to a headline ratio without checking WHY! A one-time acquisition earn-out payment depressed 2025 CFO, and by Q1 2026 cash flow snapped right back to normal."
        },
        {
          id: "ko-d2",
          q: "Why does Coca-Cola earn a 61.6% Gross Margin and $13.8B Operating Income on just $9.6B of Net PP&E?",
          options: [
            "Because Coca-Cola owns every delivery truck and bottling factory itself",
            "Because Coca-Cola sells high-margin concentrate/syrup while independent bottling partners (held as $20.2B Equity Method Investments) shoulder the heavy factories & trucks!"
          ],
          answer: 1,
          explain: "This is why Buffett bought Coca-Cola in 1988! Selling concentrate lets Coca-Cola earn massive returns on tiny tangible capital while bottling partners handle capital-intensive distribution."
        },
        {
          id: "ko-d3",
          q: "Look at Coca-Cola's Q1 2026 Cash Flow Statement: Dividends Paid jumped from $89M (Q1 2025) to $2,281M (Q1 2026). Did Coca-Cola hike its dividend 25×?",
          options: [
            "Yes — Coca-Cola raised its dividend 2,400%",
            "No — it's pure quarterly calendar timing (Q1 2026 had 6 extra days and captured the April payout date, whereas Q1 2025 ended March 28 before the dividend was paid!)"
          ],
          answer: 1,
          explain: "Quarterly filings (10-Q) frequently contain calendar-cutoff quirks like extra selling days or dividend payment dates. Always pair quarterly filings with the Annual 10-K!"
        }
      ]
    }
  ]
};
