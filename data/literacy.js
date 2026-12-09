/* ==========================================================================
   Financial Literacy 101 — "Accounting Is the Language of Business"
   Ultra-intuitive guide to the Income Statement, Balance Sheet & Cash Flow
   Statement, taught through Warren Buffett & Charlie Munger's Omaha lens.
   ========================================================================== */
window.ARCHIVE_FINANCIAL_LITERACY = {
  cameras: [
    {
      id: "income",
      badge: "STATEMENT 01",
      name: "Income Statement",
      aka: "Profit & Loss (P&L)",
      analogyTitle: "The 12-Month Movie Camera",
      oneLiner: "How much did we sell, what did it cost to run the shop, and how much profit was left over this year?",
      formula: "Revenue − Expenses = Net Income",
      measures: "Flow over a period (a quarter or full year)",
      buffettLens: "Look for wide, steady Gross & Operating Margins (pricing power) and honest expenses — never 'Adjusted EBITDA' that hides real costs."
    },
    {
      id: "balance",
      badge: "STATEMENT 02",
      name: "Balance Sheet",
      aka: "Statement of Financial Position",
      analogyTitle: "The Dec 31 Polaroid Snapshot",
      oneLiner: "If we froze time today: what does the business own, what does it owe outsiders, and what belongs to the owners?",
      formula: "Assets = Liabilities + Shareholders' Equity",
      measures: "Stock at a single moment in time (e.g., Dec 31)",
      buffettLens: "Buffett often reads the Balance Sheet FIRST — checking for a cash fortress, modest debt, and high returns on modest tangible assets (like See's Candies)."
    },
    {
      id: "cashflow",
      badge: "STATEMENT 03",
      name: "Cash Flow Statement",
      aka: "Statement of Cash Flows",
      analogyTitle: "The Bank Register Truth Detector",
      oneLiner: "Forget accounting promises — how much real spendable cash actually entered and left the checking account?",
      formula: "Operating + Investing + Financing = Net Change in Cash",
      measures: "Real cash movement over a period",
      buffettLens: "Profit is an opinion; cash is a fact. Buffett's North Star is Owner Earnings: real operating cash left over after maintaining the business's competitive moat."
    }
  ],

  simulator: {
    companyName: "Omaha Coffee & Candy Co.",
    subtitle: "Click any real-world event below (or step through Day 1 → Dec 31) and watch all three financial statements update together in real time. Notice how Assets ALWAYS equal Liabilities + Equity, and Cash Flow Ending Cash ALWAYS matches Balance Sheet Cash.",
    events: [
      {
        id: "e1",
        step: "Day 1",
        title: "Open the Shop (Raise $150k)",
        summary: "You invest $100k of your own savings and borrow $50k from the bank.",
        tag: "Financing",
        why: "Raising money fills the checking account (+$150k Cash), creates a $50k Bank Debt obligation and $100k of Owner Equity — and leaves the Income Statement completely untouched at $0. Borrowing money is NEVER profit.",
        impacts: {
          cash: 150,
          debt: 50,
          paidIn: 100,
          cffEquity: 100,
          cffDebt: 50
        },
        highlight: ["bs-cash", "bs-debt", "bs-paidin", "cf-cff"]
      },
      {
        id: "e2",
        step: "Day 15",
        title: "Buy Espresso & Candy Machines ($60k Cash)",
        summary: "Pay $60k upfront for equipment that will last 6 years.",
        tag: "Investing (CapEx)",
        why: "Cash drops $60k (Investing Cash Flow) and Equipment (PP&E) rises $60k on the Balance Sheet. Total Assets stay unchanged, and the Income Statement doesn't take a $60k hit today — accountants spread the cost over the machine's 6-year life.",
        impacts: {
          cash: -60,
          ppe: 60,
          capex: -60
        },
        highlight: ["bs-cash", "bs-ppe", "cf-capex", "cf-cfi"]
      },
      {
        id: "e3",
        step: "Months 1–9",
        title: "Sell $120k of Coffee & Candies for Cash",
        summary: "Customers pay $120k at the counter. Beans/sugar (COGS) cost $40k; staff & rent (OpEx) cost $30k.",
        tag: "Operations",
        why: "Clean cash sales make all three statements sing in harmony: $120k Revenue − $40k COGS − $30k OpEx = +$50k Profit on the Income Statement, +$50k Cash & Retained Earnings on the Balance Sheet, and +$50k Operating Cash Flow.",
        impacts: {
          revenue: 120,
          cogs: -40,
          opex: -30,
          cash: 50
        },
        highlight: ["is-rev", "is-cogs", "is-opex", "is-ni", "bs-cash", "bs-re", "cf-cfo"]
      },
      {
        id: "e4",
        step: "Month 10",
        title: "Big Corporate Order on Credit ($30k IOU)",
        summary: "Deliver $30k of gift boxes (paid $10k cash for ingredients), client will pay in 60 days.",
        tag: "Working Capital Trap",
        why: "THE #1 ACCOUNTING 'AHA': Accrual accounting books +$30k Revenue and +$20k Profit right away because you delivered the boxes — yet your bank account DROPPED $10k because you paid for ingredients while waiting on a $30k IOU (Accounts Receivable)!",
        impacts: {
          revenue: 30,
          cogs: -10,
          cash: -10,
          ar: 30,
          wcAr: -30
        },
        highlight: ["is-rev", "is-ni", "bs-ar", "bs-cash", "cf-wc", "cf-cfo"]
      },
      {
        id: "e5",
        step: "Month 11",
        title: "Sell $15k of Annual Coffee Passes Upfront",
        summary: "Loyal fans pay $15k cash today for next year's coffee club.",
        tag: "Buffett 'Float'!",
        why: "Warren & Charlie's favorite economic miracle: cash surges +$15k TODAY (Operating Cash Flow), while Revenue stays $0 until you actually brew the cups (creating a friendly $15k 'Deferred Revenue' liability). Costco memberships and GEICO float work the same way.",
        impacts: {
          cash: 15,
          defRev: 15,
          wcDefRev: 15
        },
        highlight: ["bs-cash", "bs-defrev", "cf-wc", "cf-cfo"]
      },
      {
        id: "e6",
        step: "Month 12",
        title: "Year-End Depreciation ($10k), Interest ($3k) & Tax ($12k)",
        summary: "Record 1 year of machine wear ($10k non-cash) and pay $3k bank interest + $12k taxes in cash.",
        tag: "Non-Cash vs Cash",
        why: "Depreciation lowers Net Income by $10k and reduces PP&E by $10k, but NO cash left the register today — so Cash Flow adds that $10k right back! Only the $3k interest and $12k taxes actually left Cash (-$15k).",
        impacts: {
          depr: -10,
          interest: -3,
          tax: -12,
          ppe: -10,
          cash: -15,
          cfDepr: 10
        },
        highlight: ["is-depr", "is-int", "is-tax", "is-ni", "bs-ppe", "cf-depr", "cf-cfo"]
      },
      {
        id: "e7",
        step: "Dec 31",
        title: "Return $10k Cash to Owners (Dividend / Buyback)",
        summary: "Distribute $10k of surplus earnings back to shareholders.",
        tag: "Capital Allocation",
        why: "Dividends and share buybacks are NOT business expenses, so the Income Statement doesn't budge. Instead, Cash drops $10k (Financing Cash Flow) and Retained Earnings drops $10k on the Balance Sheet.",
        impacts: {
          cash: -10,
          dividends: -10,
          cffDiv: -10
        },
        highlight: ["bs-cash", "bs-re", "cf-cff"]
      }
    ]
  },

  statements: {
    income: {
      title: "The Income Statement (Profit & Loss)",
      kicker: "STATEMENT 01 · THE TOP-TO-BOTTOM WATERFALL",
      intro: "Think of the Income Statement as a funnel. Money pours in at the top (Revenue), every category of business cost drains a slice on the way down, and whatever survives at the bottom is Net Income (Profit). Click any line to decode it.",
      sampleCompany: "Example: High-Moat Consumer Business ($1,000M Revenue)",
      lines: [
        {
          id: "inc-rev",
          label: "Revenue (Sales / Top Line)",
          amount: "$1,000M",
          pctOfRev: 100,
          kind: "total",
          plain: "Every dollar customers agreed to pay for products or services delivered during the year.",
          analogy: "Total ring-ups at the lemonade stand cash register over the entire summer.",
          buffettCheck: "Is revenue growing steadily from real unit volume and pricing power — or from aggressive price cuts, channel stuffing, or serial acquisitions?",
          redFlag: "Revenue growing much faster than Cash Flow from Operations (often means customers are buying on credit and not paying)."
        },
        {
          id: "inc-cogs",
          label: "− Cost of Goods Sold (COGS)",
          amount: "−$380M",
          pctOfRev: 38,
          kind: "minus",
          plain: "Direct cost of making or delivering what you just sold: raw ingredients, factory labor, cloud hosting, shipping.",
          analogy: "The lemons, sugar, and paper cups used to pour each glass.",
          buffettCheck: "Low COGS relative to Revenue signals a differentiated product people will pay up for (software, See's Candies, Apple iPhones).",
          redFlag: "Rising COGS percentage that the company cannot pass on to customers — a classic sign of a weak moat in inflationary times."
        },
        {
          id: "inc-gp",
          label: "= Gross Profit (62% Gross Margin)",
          amount: "$620M",
          pctOfRev: 62,
          kind: "subtotal",
          plain: "What's left from sales after paying direct production costs — the fuel available to run the rest of the company.",
          analogy: "Sell a glass of lemonade for $2.00; lemons & cup cost $0.76; your Gross Profit is $1.24 (62% Gross Margin).",
          buffettCheck: "Buffett loves durable Gross Margins above 40%–50% — high gross margins act as a shock absorber during recessions and inflation.",
          redFlag: "Gross margins shrinking year after year while competitors eat away at pricing power."
        },
        {
          id: "inc-sga",
          label: "− Operating Expenses (SG&A + R&D)",
          amount: "−$260M",
          pctOfRev: 26,
          kind: "minus",
          plain: "Overhead needed to run and improve the business: salaries, rent, marketing, legal (SG&A), plus engineers & product research (R&D).",
          analogy: "Advertising flyers, stand permit, and hiring your cousin to run the counter.",
          buffettCheck: "Great businesses show operating leverage: as Revenue grows, SG&A grows SLOWER. Watch out for bloated headquarters and huge Stock-Based Compensation hidden inside SG&A/R&D.",
          redFlag: "Management touting 'Adjusted Operating Income' that strips out Stock-Based Compensation ('If options aren't a form of compensation, what are they?')."
        },
        {
          id: "inc-da",
          label: "− Depreciation & Amortization (D&A)",
          amount: "−$40M",
          pctOfRev: 4,
          kind: "minus",
          plain: "Gradual wear-and-tear cost of equipment, factories, and software bought in earlier years (spread across their useful life).",
          analogy: "Your $600 commercial juicer will wear out in 6 summers, so you count $100/summer as a fair yearly cost.",
          buffettCheck: "Charlie Munger famously mocked EBITDA ('Earnings Before Everything') because Depreciation is a REAL economic cost — machines always have to be replaced.",
          redFlag: "Companies lengthening 'useful lives' of servers or planes from 5 years to 10 years just to make this year's profit look artificially higher."
        },
        {
          id: "inc-ebit",
          label: "= Operating Income / EBIT (32% Margin)",
          amount: "$320M",
          pctOfRev: 32,
          kind: "subtotal",
          plain: "Core business profit BEFORE paying lenders (interest) or the government (taxes). The purest measure of operational earning power.",
          analogy: "How much the lemonade business itself earned, regardless of whether you funded it with savings or a loan.",
          buffettCheck: "Compare EBIT to Tangible Capital Employed (ROIC). Buffett bought See's Candies at ~6x pre-tax earnings because its operating profit needed almost zero new capital to grow.",
          redFlag: "Wild swings in operating margin or recurring 'one-time restructuring charges' that mysteriously appear every single year."
        },
        {
          id: "inc-int",
          label: "− Interest Expense (Net)",
          amount: "−$15M",
          pctOfRev: 1.5,
          kind: "minus",
          plain: "The cost of borrowing money from banks and bondholders.",
          analogy: "The monthly interest paid on the loan you took out to build the stand.",
          buffettCheck: "Check Interest Coverage = EBIT ÷ Interest Expense ($320M ÷ $15M = 21x). Buffett prefers businesses that can cover interest 8x–10x+ even in a bad year.",
          redFlag: "Interest eating more than 25%–30% of Operating Income — one recession can wipe out shareholders."
        },
        {
          id: "inc-tax",
          label: "− Income Taxes",
          amount: "−$65M",
          pctOfRev: 6.5,
          kind: "minus",
          plain: "Corporate taxes owed to federal, state, and international governments (typically ~21%–25% of pre-tax income).",
          analogy: "Uncle Sam's slice of your pre-tax profits.",
          buffettCheck: "Look for a normal, steady effective tax rate. Huge one-time tax credits can make a mediocre year look artificially brilliant.",
          redFlag: "Earnings per share beating estimates ONLY because of a temporary tax-rate drop rather than stronger business operations."
        },
        {
          id: "inc-ni",
          label: "= Net Income & Diluted EPS (24% Net Margin)",
          amount: "$240M ($2.40/sh)",
          pctOfRev: 24,
          kind: "final",
          plain: "The 'Bottom Line' profit belonging to shareholders. Divide by Diluted Share Count (including stock options) to get Earnings Per Share (EPS).",
          analogy: "What's left for the owners after every single supplier, worker, lender, and tax bill is paid.",
          buffettCheck: "Always track Diluted Share Count over 10 years! Great capital allocators shrink share count at cheap prices (Apple, AutoZone, Berkshire) so your slice of the pie grows automatically.",
          redFlag: "Net Income jumping from unrealized stock-market paper gains (even Buffett warns Berkshire's GAAP Net Income swings wildly because of unrealized equity marks — focus on Operating Earnings!)."
        }
      ]
    },

    balance: {
      title: "The Balance Sheet (The Fortress Check)",
      kicker: "STATEMENT 02 · ASSETS = LIABILITIES + EQUITY",
      intro: "Every single dollar a company owns (Assets) was paid for in one of only two ways: borrowed from outsiders (Liabilities) or funded by owners & retained profits (Equity). That's why both sides ALWAYS balance to the exact penny. Click any line to inspect.",
      sampleCompany: "Example Snapshot on Dec 31 (Total Assets = $1,200M = $450M Liabilities + $750M Equity)",
      sides: {
        assets: [
          {
            id: "bs-cash-line",
            label: "Cash & Marketable Securities",
            amount: "$260M",
            group: "Current Assets (Liquid)",
            plain: "Money sitting in the bank plus ultra-safe Treasury bills that can be spent tomorrow morning.",
            analogy: "Cash in your wallet + your savings account.",
            buffettCheck: "Buffett treats a big cash cushion like oxygen — you never notice it until you desperately need it in a panic (like 2008 or 2020).",
            redFlag: "Cash shrinking fast every quarter while short-term debt maturities loom."
          },
          {
            id: "bs-ar-line",
            label: "Accounts Receivable (AR)",
            amount: "$95M",
            group: "Current Assets (Liquid)",
            plain: "IOUs from customers who already received the product/service and have 30–90 days to pay.",
            analogy: "Your neighbor's tab at the coffee counter: 'I'll pay you Friday.'",
            buffettCheck: "Healthy businesses collect cash fast (low Days Sales Outstanding). Compare AR growth against Revenue growth every year.",
            redFlag: "AR growing 2x faster than Revenue — a giant siren for loose credit terms or stuffing distributors before quarter-end."
          },
          {
            id: "bs-inv-line",
            label: "Inventory",
            amount: "$85M",
            group: "Current Assets (Liquid)",
            plain: "Raw materials and finished goods sitting in warehouses waiting to be sold.",
            analogy: "Boxes of coffee beans, cups, and packaged chocolates in the back room.",
            buffettCheck: "Check Inventory Turnover (like Costco turning inventory ~12x/year!). Fast-turning inventory frees up cash and prevents stale write-offs.",
            redFlag: "Inventory piling up faster than sales in fashion, tech hardware, or retail — steep clearance discounts are usually right around the corner."
          },
          {
            id: "bs-ppe-line",
            label: "Property, Plant & Equipment (Net PP&E)",
            amount: "$420M",
            group: "Long-Term Assets",
            plain: "Physical assets used to run the business (stores, factories, trucks, data centers) minus accumulated wear-and-tear.",
            analogy: "Your espresso machines, ovens, and shop building after subtracting past wear.",
            buffettCheck: "Asset-light compounders (Moody's, Visa, See's) generate huge profits on tiny PP&E; heavy-asset businesses (railroads, utilities) require huge PP&E so they must earn regulated or wide moat returns.",
            redFlag: "Needing $5 of new factories just to earn $1 of extra profit (capital-hungry treadmills like airlines)."
          },
          {
            id: "bs-gw-line",
            label: "Goodwill & Intangibles",
            amount: "$340M",
            group: "Long-Term Assets",
            plain: "The extra price paid ABOVE tangible book value when acquiring other companies (brand names, customer lists, deal premiums).",
            analogy: "Buying a beloved bakery with $100k of ovens for $400k — the extra $300k goes on the Balance Sheet as Goodwill.",
            buffettCheck: "Read Buffett's 1983 See's Candies essay on Economic vs. Accounting Goodwill! True economic goodwill (a beloved brand) grows in value; bad acquisition goodwill ends in ugly write-downs.",
            redFlag: "Goodwill making up >50% of Total Assets at a serial acquirer — if the acquired companies stumble, massive goodwill impairments hit Equity."
          }
        ],
        claims: [
          {
            id: "bs-ap-line",
            label: "Accounts Payable (AP)",
            amount: "$90M",
            group: "Current Liabilities (Due < 1 Yr)",
            plain: "Bills the company owes its suppliers (payable in 30–60 days) — essentially a free short-term supplier loan.",
            analogy: "The invoice from your coffee bean roaster due at the end of the month.",
            buffettCheck: "Retail giants like Amazon and Costco sell goods for cash today and pay suppliers 45 days later — creating negative working capital that funds growth for free!",
            redFlag: "A distressed company stretching payables past 90+ days because it's running out of cash."
          },
          {
            id: "bs-def-line",
            label: "Deferred Revenue / Float",
            amount: "$110M",
            group: "Current Liabilities (Friendly!)",
            plain: "Cash customers ALREADY paid upfront for subscriptions, memberships, gift cards, or insurance policies not yet earned.",
            analogy: "Gift cards sold in December that customers will redeem next spring.",
            buffettCheck: "Accounting calls this a 'Liability', yet Buffett considers it one of the GREATEST assets in capitalism — zero-interest customer financing!",
            redFlag: "Deferred revenue suddenly shrinking can warn that renewal rates or new bookings are slowing before Revenue shows it."
          },
          {
            id: "bs-debt-line",
            label: "Short- & Long-Term Debt",
            amount: "$250M",
            group: "Financial Debt",
            plain: "Money borrowed from banks and bondholders that MUST be paid back with interest on fixed dates.",
            analogy: "Your shop mortgage and business line of credit.",
            buffettCheck: "Buffett's fortress rule: Net Debt (Debt − Cash) should be easily paid off from 2–3 years of Free Cash Flow. Here Cash ($260M) > Debt ($250M) = Net Cash Fortress!",
            redFlag: "Huge 'Debt Maturity Wall' coming due within 1–2 years when interest rates are high or earnings are cyclical."
          },
          {
            id: "bs-paidin-line",
            label: "Paid-In Capital",
            amount: "$180M",
            group: "Shareholders' Equity",
            plain: "Original money shareholders put into the company when shares were first issued.",
            analogy: "The $100k seed money you wrote on Day 1 to launch the shop.",
            buffettCheck: "Great businesses rarely need to keep selling new stock (diluting owners) — they fund growth from internal profits instead.",
            redFlag: "Paid-In Capital ballooning every year because the company constantly issues new shares to stay alive."
          },
          {
            id: "bs-re-line",
            label: "Retained Earnings",
            amount: "$720M",
            group: "Shareholders' Equity",
            plain: "The cumulative pile of ALL profits the business has ever earned since Day 1, minus dividends paid out.",
            analogy: "Every dollar of past summer lemonade profit you kept inside the business to grow bigger.",
            buffettCheck: "Buffett's '$1 Test': for every $1 of Retained Earnings kept by management over 5–10 years, did it create at least $1 of market value? If not, they should pay it out!",
            redFlag: "Negative Retained Earnings ('Accumulated Deficit') after 10+ years in business means cumulative lifetime losses."
          },
          {
            id: "bs-treas-line",
            label: "− Treasury Stock (Share Buybacks)",
            amount: "−$150M",
            group: "Shareholders' Equity",
            plain: "Cumulative cash spent repurchasing the company's own shares from the market (shown as a negative number inside Equity).",
            analogy: "Buying out your early co-founders so the remaining owners own a bigger percentage of every future cup sold.",
            buffettCheck: "Buybacks BELOW intrinsic value are pure magic (and can make Book Equity look tiny or even negative at super-profitable companies like Moody's, AutoZone, or Home Depot!).",
            redFlag: "Borrowing heavily to buy back overpriced stock at 40x earnings just to offset heavy executive stock grants."
          }
        ]
      }
    },

    cashflow: {
      title: "The Cash Flow Statement (Follow the Real Money)",
      kicker: "STATEMENT 03 · OPERATING · INVESTING · FINANCING",
      intro: "Accounting profits can be massaged; the bank balance cannot. The Cash Flow Statement takes Net Income and translates it into actual cash across three buckets: Running the Business (Operating), Reinvesting in the Business (Investing), and Dealing with Bankers & Owners (Financing). Click any line to decode it.",
      sampleCompany: "Example Full Year (Net Income $240M → Free Cash Flow $245M)",
      lines: [
        {
          id: "cf-ni-line",
          label: "Net Income (Starting Point)",
          amount: "$240M",
          bucket: "Operating Cash Flow (Engine)",
          kind: "start",
          plain: "Copied straight from the bottom line of the Income Statement — now we adjust it from 'accounting profit' back to 'real cash'.",
          analogy: "Starting with your notebook profit tally before checking what's actually inside the cash drawer.",
          buffettCheck: "Over any 5-year stretch, Operating Cash Flow should comfortably meet or exceed Net Income. If it persistently lags, dig for hidden trouble.",
          redFlag: "Net Income rising steadily while Operating Cash Flow stays flat or negative."
        },
        {
          id: "cf-da-line",
          label: "+ Depreciation & Amortization (Non-Cash)",
          amount: "+$40M",
          bucket: "Operating Cash Flow (Engine)",
          kind: "plus",
          plain: "Added back because Depreciation was subtracted on the Income Statement even though zero cash left the bank this year.",
          analogy: "Adding back the $100 juicer wear-and-tear note because you paid for the juicer years ago, not today.",
          buffettCheck: "Adding D&A back gives you Cash Flow, NOT free lunch — remember to subtract real Maintenance CapEx below to find Owner Earnings!",
          redFlag: "Promoters celebrating D&A add-backs while pretending future replacement CapEx won't happen."
        },
        {
          id: "cf-sbc-line",
          label: "+ Stock-Based Compensation (Watch Closely!)",
          amount: "+$20M",
          bucket: "Operating Cash Flow (Engine)",
          kind: "warn",
          plain: "Employees were paid in company shares instead of cash, so accountants add it back to Operating Cash Flow.",
          analogy: "Paying your baristas with slices of ownership in your shop instead of dollar bills — your cash stays higher today, but you own less of the shop!",
          buffettCheck: "CRITICAL BUFFETT/MUNGER RULE: Treat Stock-Based Compensation as a REAL cash expense! Mentally subtract SBC when calculating true Owner Earnings / Free Cash Flow.",
          redFlag: "Tech companies claiming '30% Free Cash Flow margin' when half of that 'Free Cash Flow' is just Stock-Based Compensation added back."
        },
        {
          id: "cf-wc-line",
          label: "± Changes in Working Capital (AR, Inv, AP, Float)",
          amount: "+$15M",
          bucket: "Operating Cash Flow (Engine)",
          kind: "plus",
          plain: "Cash absorbed or freed up by everyday timing: rising Receivables or Inventory USES cash (−); rising Payables or Deferred Revenue GENERATES cash (+).",
          analogy: "Collecting upfront gift cards (+cash) vs letting customers run up unpaid tabs (−cash).",
          buffettCheck: "Negative-working-capital stars (Costco, Apple, GEICO) generate POSITIVE working-capital cash as they grow!",
          redFlag: "Big repeated cash drains from swelling Accounts Receivable or Inventory."
        },
        {
          id: "cf-cfo-line",
          label: "= Cash Flow from Operations (CFO)",
          amount: "$315M",
          bucket: "Operating Cash Flow (Engine)",
          kind: "subtotal",
          plain: "Total real cash generated by the core business engine before building new factories or talking to Wall Street.",
          analogy: "Net cash actually piled into the register after a full year of selling coffee and paying bills.",
          buffettCheck: "Here CFO ($315M) is 131% of Net Income ($240M) — the hallmark of a high-quality, cash-generative business.",
          redFlag: "CFO consistently below 80% of Net Income over multi-year periods."
        },
        {
          id: "cf-capex-line",
          label: "− Capital Expenditures (CapEx)",
          amount: "−$70M",
          bucket: "Investing Cash Flow (Reinvestment)",
          kind: "minus",
          plain: "Real cash spent buying or upgrading machines, stores, warehouses, servers, and factories.",
          analogy: "Buying a new espresso machine to replace a broken one (Maintenance) plus building a second cafe across town (Growth).",
          buffettCheck: "Split CapEx mentally into Maintenance CapEx (required just to stand still) vs. Growth CapEx (optional, high-ROIC expansion). Free Cash Flow = CFO − CapEx ($315M − $70M = $245M)!",
          redFlag: "CapEx permanently running 2x–3x higher than Depreciation without producing matching profit growth."
        },
        {
          id: "cf-acq-line",
          label: "− Acquisitions & Marketable Securities",
          amount: "−$25M",
          bucket: "Investing Cash Flow (Reinvestment)",
          kind: "minus",
          plain: "Cash spent buying other companies or investing surplus cash in bonds/stocks.",
          analogy: "Buying the rival muffin shop down the street.",
          buffettCheck: "Check whether management's past acquisitions earned high returns or quietly required write-downs 3 years later.",
          redFlag: "A company that looks 'CapEx-light' on the surface, yet spends 100% of its cash every year buying competitors just to keep revenue growing."
        },
        {
          id: "cf-debt-line",
          label: "± Debt Issued / Repaid",
          amount: "−$30M",
          bucket: "Financing Cash Flow (Bankers & Owners)",
          kind: "minus",
          plain: "Cash flowing in when borrowing new loans (+) or flowing out when paying down debt (−).",
          analogy: "Making an extra principal payment to shrink your shop's bank loan.",
          buffettCheck: "Paying down debt from organic Free Cash Flow steadily reduces risk and transfers enterprise value to equity owners.",
          redFlag: "Issuing new debt just to pay dividends or buy back shares when Free Cash Flow doesn't cover them."
        },
        {
          id: "cf-buyback-line",
          label: "− Share Buybacks",
          amount: "−$100M",
          bucket: "Financing Cash Flow (Bankers & Owners)",
          kind: "minus",
          plain: "Cash used to repurchase and retire shares from the open market.",
          analogy: "Using spare profits to buy back 5% of your shop's shares at a fair price so every remaining owner's stake grows by 5.3%.",
          buffettCheck: "Buffett's golden rule: buybacks are brilliant ONLY when shares trade below conservative intrinsic value — and value-destroying when overpaid.",
          redFlag: "Spending $100M on buybacks while Diluted Share Count STILL rises because of $120M of executive stock grants."
        },
        {
          id: "cf-div-line",
          label: "− Dividends Paid → Net Change in Cash (+$40M)",
          amount: "−$50M",
          bucket: "Financing Cash Flow (Bankers & Owners)",
          kind: "final",
          plain: "Direct cash checks mailed to shareholders. Sum Operating ($315M) + Investing (−$95M) + Financing (−$180M) = +$40M Net Change in Cash, which bridges Beginning Cash to Ending Cash on the Balance Sheet!",
          analogy: "Splitting $50 of leftover year-end register cash with your partners, leaving $40 extra cash added to your savings jar.",
          buffettCheck: "Check Payout Ratio = Dividends ÷ Free Cash Flow ($50M ÷ $245M = 20% — ultra-safe!). High-ROIC businesses (like Berkshire) often pay $0 dividends because reinvesting every dollar compounds faster.",
          redFlag: "Dividends exceeding Free Cash Flow for multiple years — a dividend cut is usually brewing."
        }
      ],
      ownerEarningsBridge: {
        title: "Free Cash Flow vs. Warren Buffett's 'Owner Earnings' (1986 Letter)",
        formulaFcf: "Free Cash Flow = Cash Flow from Operations ($315M) − Total CapEx ($70M) = $245M",
        formulaOe: "True Owner Earnings (Conservative) = Net Income ($240M) + D&A ($40M) − Maintenance CapEx ($45M) − Working Capital Needs ($0M) = $235M (and mentally deduct $20M Stock-Based Comp → $215M true owner cash!)",
        explanation: "Standard Free Cash Flow subtracts ALL CapEx (including optional growth factories). Buffett's Owner Earnings asks a sharper question: 'How much cash could a 100% private owner pull out of the business every year without hurting its competitive position or unit volume?'"
      }
    }
  },

  connections: [
    {
      num: "01",
      title: "Net Income Flows Into BOTH Other Statements",
      from: "Income Statement (Bottom Line)",
      to: "Balance Sheet (Retained Earnings) + Cash Flow (Line 1)",
      plain: "Every dollar of Net Income that isn't paid out as a dividend gets added to Retained Earnings inside Shareholders' Equity — AND simultaneously becomes the opening line at the top of the Cash Flow Statement."
    },
    {
      num: "02",
      title: "Depreciation Bridges Equipment, Profit & Cash",
      from: "Balance Sheet (PP&E) ↔ Income Statement (Expense)",
      to: "Cash Flow Statement (+ Non-Cash Add-Back)",
      plain: "When a machine wears down by $10k: Net PP&E drops $10k on the Balance Sheet, Profit drops $10k on the Income Statement, and Cash Flow adds +$10k back because no cash left the bank today."
    },
    {
      num: "03",
      title: "Ending Cash Seals the Loop Back to Balance Sheet",
      from: "Cash Flow Statement (Bottom Line)",
      to: "Balance Sheet (Top Line: Cash)",
      plain: "Beginning Cash + Operating CF + Investing CF + Financing CF = Ending Cash. That exact dollar number MUST match the Cash line at the very top of the Balance Sheet — proof that no dollar went missing."
    }
  ],

  ratios: [
    {
      name: "Gross Margin",
      formula: "Gross Profit ÷ Revenue",
      plain: "Cents kept from every $1 of sales after direct product costs.",
      omahaTarget: "> 40% signals pricing power & brand moat (See's, Apple, Moody's)."
    },
    {
      name: "Operating Margin",
      formula: "Operating Income (EBIT) ÷ Revenue",
      plain: "True core profitability after overhead, before debt & taxes.",
      omahaTarget: "> 15%–20% and stable or expanding over a 10-year cycle."
    },
    {
      name: "Return on Equity (ROE)",
      formula: "Net Income ÷ Shareholders' Equity",
      plain: "Profit earned per $1 of owners' capital left in the business.",
      omahaTarget: "> 15% consistently WITHOUT excessive debt leverage."
    },
    {
      name: "Return on Invested Capital (ROIC)",
      formula: "NOPAT ÷ (Debt + Equity − Excess Cash)",
      plain: "The ultimate quality meter: profit earned on ALL capital (debt + equity) used in operations.",
      omahaTarget: "> 15%–20% — Munger's #1 predictor of long-term stock compounding."
    },
    {
      name: "Cash Conversion Ratio",
      formula: "Free Cash Flow ÷ Net Income",
      plain: "How much of reported accounting profit turns into spendable cash.",
      omahaTarget: "≥ 90%–100% over 5-year averages; watch out if < 70%."
    },
    {
      name: "Interest Coverage",
      formula: "Operating Income (EBIT) ÷ Interest Expense",
      plain: "How many times over annual profits can pay the lender's interest bill.",
      omahaTarget: "> 8x–10x (fortress safety during recessions & rate spikes)."
    },
    {
      name: "Net Debt / Free Cash Flow",
      formula: "(Total Debt − Cash) ÷ Annual FCF",
      plain: "How many years of surplus cash it would take to become completely debt-free.",
      omahaTarget: "< 3 years (or Net Cash < 0 = debt-free fortress!)."
    },
    {
      name: "Owner Earnings Yield",
      formula: "Owner Earnings ÷ Enterprise Value",
      plain: "The 'equity bond coupon' you earn on Day 1 at today's purchase price.",
      omahaTarget: "Compare against the 10-Yr US Treasury yield + growth rate + Margin of Safety."
    }
  ],

  redFlags: [
    {
      title: "\"Adjusted EBITDA\" Worship",
      clue: "Press release celebrates +40% 'Adjusted EBITDA' while GAAP Net Income and Free Cash Flow are negative.",
      charlieSay: "Charlie Munger: 'Every time you see the word EBITDA, substitute the words bullshit earnings.' Interest, taxes, and replacing worn-out equipment are real."
    },
    {
      title: "Profit Up, Cash Flow Down",
      clue: "Net Income climbs 25% while Accounts Receivable balloons and Operating Cash Flow drops.",
      charlieSay: "Often means customers aren't paying on time or management is 'channel stuffing' distributors before quarter-end."
    },
    {
      title: "Hiding Stock-Based Comp",
      clue: "Management adds back huge employee stock grants as a 'non-cash expense' when reporting Free Cash Flow.",
      charlieSay: "Buffett: 'If compensation isn't an expense, what is it? And if expenses shouldn't go into the calculation of earnings, where in the world should they go?'"
    },
    {
      title: "Perpetual 'One-Time' Charges",
      clue: "'Restructuring' or 'non-recurring' write-offs appear in 4 out of the last 5 years.",
      charlieSay: "If a bad surprise happens every year, it isn't one-time — it's a normal cost of a tough business."
    },
    {
      title: "Debt-Fueled Buybacks at Peak Multiples",
      clue: "Debt rises every year while management buys back stock at 35x earnings to juice EPS.",
      charlieSay: "Leveraging a balance sheet to overpay for shares amplifies risk and destroys intrinsic value per remaining share."
    },
    {
      title: "Goodwill Roll-Up Illusion",
      clue: "Revenue grows 20%/yr solely from buying companies, Goodwill exceeds 50% of Assets, and organic growth is 0%.",
      charlieSay: "Serial acquirers look magical until debt dries up — then goodwill write-downs erase years of reported profits overnight."
    }
  ],

  quiz: [
    {
      id: "q1",
      scenario: "A software company collects $24M cash on Dec 1 for annual customer subscriptions starting Jan 1. How does this show up on Dec 31?",
      options: [
        "Revenue +$24M on the Income Statement immediately",
        "Cash +$24M (Operating CF & Balance Sheet) and Deferred Revenue Liability +$24M; Income Statement stays $0 until delivered",
        "Financing Cash Flow +$24M because customers lent money to the firm",
        "Net Income +$24M, Cash $0"
      ],
      answer: 1,
      explanation: "Because the service hasn't been delivered yet, accounting records $0 Revenue today — yet your bank balance jumps +$24M (Operating Cash Flow) alongside a friendly $24M Deferred Revenue liability (Buffett's favorite float!)."
    },
    {
      id: "q2",
      scenario: "Company X reports Net Income of $50M, up 30% from last year. Yet Accounts Receivable jumped by $45M and Operating Cash Flow was only $8M. What is the likeliest warning sign?",
      options: [
        "The company bought back too many shares",
        "Depreciation was unusually high",
        "Sales were booked on credit that customers haven't actually paid yet (possible channel stuffing or loose credit)",
        "The company paid off its long-term debt early"
      ],
      answer: 2,
      explanation: "When Accounts Receivable eats almost all of Net Income, 'profits' exist only on paper as unpaid IOUs. Always verify Net Income against Operating Cash Flow!"
    },
    {
      id: "q3",
      scenario: "You pay $100k cash to buy a delivery truck that will last 5 years. What happens on Day 1 across the three statements?",
      options: [
        "Income Statement takes an immediate −$100k expense",
        "Cash drops $100k (Investing CF), PP&E rises $100k (Balance Sheet), and Day-1 Income Statement is $0",
        "Liabilities increase by $100k",
        "Operating Cash Flow drops by $100k"
      ],
      answer: 1,
      explanation: "Capital Expenditures (CapEx) swap one Asset (Cash) for another Asset (Truck / PP&E) via Investing Cash Flow. The cost hits the Income Statement gradually over 5 years via Depreciation ($20k/yr)."
    },
    {
      id: "q4",
      scenario: "Why is Depreciation added BACK on the Cash Flow Statement — and why does Buffett STILL warn against ignoring it?",
      options: [
        "Because Depreciation is a tax refund from the government",
        "Because machines never actually wear out",
        "It's added back because no cash left the bank today, BUT machines really wear out and will eventually require real Maintenance CapEx cash",
        "Because Depreciation increases Shareholders' Equity"
      ],
      answer: 2,
      explanation: "Cash Flow adds back Depreciation solely to reconcile today's bank balance. Economically, the truck IS wearing out — which is why Buffett's Owner Earnings subtracts real Maintenance CapEx."
    },
    {
      id: "q5",
      scenario: "A famously profitable retailer has NEGATIVE Shareholders' Equity (Book Value), yet earns $4B/yr of Free Cash Flow with 15x interest coverage. What likely caused negative Book Equity?",
      options: [
        "It is guaranteed to go bankrupt next month",
        "Years of massive share buybacks (Treasury Stock) & dividends reduced accounting Book Equity far below true Economic Value",
        "It forgot to record its Revenue",
        "Its Cash Balance must be negative"
      ],
      answer: 1,
      explanation: "Companies like Moody's, AutoZone, Home Depot, and McDonald's have huge Treasury Stock from decades of profitable share buybacks — making accounting Book Value tiny or negative even though their economic earning power is enormous."
    },
    {
      id: "q6",
      scenario: "Which formula best captures Warren Buffett's 'Owner Earnings' (1986 Berkshire Letter)?",
      options: [
        "Revenue − Cost of Goods Sold",
        "Operating Income + Interest + Taxes + Depreciation (EBITDA)",
        "Net Income + Non-Cash D&A − Average Annual Maintenance CapEx − Needed Working Capital",
        "Total Assets − Total Liabilities"
      ],
      answer: 2,
      explanation: "In his 1986 letter, Buffett defined Owner Earnings as Reported Earnings + D&A − Maintenance CapEx (and any extra working capital required to maintain unit volume and competitive position) — and in modern tech, also mentally deduct Stock-Based Compensation!"
    }
  ]
};
