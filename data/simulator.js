/**
 * The Buffett & Munger Archive — "Sit in Buffett's Chair" Decision Simulator
 * 16 authentic historical turning points (1963–2020) presented strictly with
 * point-in-time facts—no hindsight—cross-linked to real letters, cases & videos.
 */
window.ARCHIVE_SIMULATOR = [
  {
    id: "sim-1963-amex",
    num: 1,
    year: 1963,
    dateLabel: "November 1963 · Omaha",
    title: "American Express & The Salad Oil Scandal",
    pillar: "Margin of Safety",
    setting:
      "A subsidiary of American Express issued warehouse receipts for $150M of phantom vegetable oil owned by fraudster Anthony De Angelis. Wall Street fears the liability could bankrupt AmEx; shares have plunged nearly 50% from $65 to ~$35. You run a $17M investment partnership.",
    facts: [
      "Potential salad-oil loss is estimated at ~$60M–$150M after tax, threatening AmEx's book equity.",
      "Channel checks at Omaha restaurants & banks show travelers' checks and charge cards are still accepted everywhere without hesitation.",
      "AmEx controls ~80% of the U.S. travelers' check float with virtually zero customer defection.",
      "Partnership rules let you commit up to 40% of total assets to a single extraordinary conviction."
    ],
    prompt: "The stock is in freefall and brokerage analysts urge caution. What do you do?",
    options: [
      {
        key: "A",
        label: "Wait on the sidelines until the bankruptcy litigation fully settles",
        summary: "Avoid headline and legal uncertainty until every courtroom dollar is resolved.",
        points: 35,
        feedback: "Safe, but once uncertainty clears, Mr. Market never leaves a 50% discount on the table. Great franchises only go on sale during temporary, solvable crises."
      },
      {
        key: "B",
        label: "Scuttlebutt the core franchise—if customers still trust the card, commit up to 40% of the Partnership",
        summary: "Distinguish a one-time balance-sheet wound from permanent damage to the consumer moat.",
        points: 100,
        feedback: "Pure Buffett & Fisher scuttlebutt! Buffett sat by the cashier at Ross's Steakhouse in Omaha, verified AmEx cards were still dominating wallets, and put 40% of Buffett Partnership Ltd. into AmEx."
      },
      {
        key: "C",
        label: "Short American Express because warehouse-receipt fraud implies systemic accounting rot",
        summary: "Bet that one visible cockroach means the entire parent franchise is compromised.",
        points: 0,
        feedback: "Confusing an isolated subsidiary scandal with franchise destruction can wipe out shorts when a durable consumer monopoly survives and compounds."
      }
    ],
    bestKey: "B",
    actualDecision:
      "Buffett checked local merchants, banks, and travel agencies, concluded AmEx's brand moat was untouched, and committed 40% of Buffett Partnership Ltd. (~$13M) into AmEx shares.",
    actualOutcome:
      "AmEx settled the salad oil claims for ~$60M, its core travelers' check & card franchise soared, and shares quintupled within five years—one of the defining bets of Buffett's career.",
    mentalModelNums: [10, 15, 18],
    relatedCaseId: "case-amex",
    relatedLetterId: "letter-partnership-amex-1963",
    relatedVideoId: "vid-pbs-adam-smith-1985"
  },
  {
    id: "sim-1969-close-bpl",
    num: 2,
    year: 1969,
    dateLabel: "May 1969 · Omaha",
    title: "Closing the Partnership at the Go-Go Peak",
    pillar: "Circle of Competence",
    setting:
      "Your Buffett Partnership has compounded at 29.5% gross annually for 12 years without a single down year, reaching $104M in assets. Now Wall Street is obsessed with 'Go-Go' conglomerates and performance funds trading at 50× earnings. Cheap Ben Graham bargains have vanished.",
    facts: [
      "Your partnership capital has grown 100× since 1957, shrinking your investable universe of small bargains.",
      "Speculative 'Nifty' and conglomerate stocks soar daily while conservative value stocks lag.",
      "You earn substantial incentive fees as long as you keep the partnership open.",
      "You have built relationships with trustworthy bond and value managers like Bill Ruane (Sequoia Fund)."
    ],
    prompt: "With zero compelling bargains in sight and clients happy to keep paying fees, what is your move?",
    options: [
      {
        key: "A",
        label: "Keep the partnership open, lower your return hurdle, and rotate into hot growth stories",
        summary: "Stay in the game so you don't forfeit management upside or disappoint partners.",
        points: 0,
        feedback: "Style drift at a market peak is how great records die. Buffett refused to play a game he didn't understand just to stay active."
      },
      {
        key: "B",
        label: "Hold 80% cash inside the partnership indefinitely and wait out the cycle",
        summary: "Keep collecting partnership status while sitting in Treasury bills for years.",
        points: 60,
        feedback: "Better than forcing bad bets—yet Buffett felt it was unfair to tie up partners' capital while feeling completely out of step with market pricing."
      },
      {
        key: "C",
        label: "Wind down the partnership, return partners' capital (or refer them to Bill Ruane), and focus on Berkshire",
        summary: "Walk away cleanly rather than compromise your standards or speculate with others' savings.",
        points: 100,
        feedback: "Exact Omaha discipline. Walking away at the height of your fame takes rare temperament—and spared partners from the brutal 1973–1974 bear market."
      }
    ],
    bestKey: "C",
    actualDecision:
      "In May 1969, Buffett wrote to partners that he was 'out of step with present conditions' and liquidated Buffett Partnership Ltd., handing partners cash, Berkshire shares, and an introduction to Bill Ruane's Sequoia Fund.",
    actualOutcome:
      "Within four years, the 1973–1974 crash obliterated Go-Go funds—allowing Buffett (via Berkshire Hathaway) to scoop up generational bargains like The Washington Post at 20¢ on the dollar.",
    mentalModelNums: [1, 15, 13],
    relatedCaseId: "case-blue-chip",
    relatedLetterId: "letter-partnership-1969",
    relatedVideoId: "vid-hbo-strategy-2021"
  },
  {
    id: "sim-1972-sees",
    num: 3,
    year: 1972,
    dateLabel: "January 1972 · Los Angeles",
    title: "See's Candies: Pay $25M for Quality or Walk Away?",
    pillar: "Capital Allocation",
    setting:
      "Through Blue Chip Stamps, you and Charlie Munger have a chance to buy See's Candies—California's beloved boxed-chocolate chain. The family asks $30M, while See's net tangible book value is just $8M. As a classic Ben Graham student, you have rarely paid more than book value.",
    facts: [
      "See's earns ~$4.2M pre-tax (~$2.1M after-tax) on just $8M of net tangible assets (~52% pre-tax ROIC).",
      "Paying $25M means paying over 3× tangible book value (~12× after-tax earnings)—far above cigar-butt prices.",
      "See's has ferocious local brand loyalty: Valentine's and Christmas buyers won't switch to cheaper chocolate to save 50¢.",
      "The sellers initially want $30M; you are inclined to draw a hard line at $25M."
    ],
    prompt: "How do you price and decide on See's Candies?",
    options: [
      {
        key: "A",
        label: "Pass completely—paying 3× tangible book value violates Benjamin Graham's net-net rule",
        summary: "Stick strictly to statistical asset bargains selling below liquidation value.",
        points: 20,
        feedback: "Passing would have prevented Berkshire's most important philosophical breakthrough: discovering that a wonderful business requiring almost zero incremental capital is worth far more than tangible assets."
      },
      {
        key: "B",
        label: "Pay $25M (6× pre-tax earnings) for an elite pricing-power moat, but keep price discipline below $30M",
        summary: "Stretch beyond tangible book value for high-ROIC economic goodwill—guided by Charlie Munger.",
        points: 100,
        feedback: "Bullseye! Charlie pushed Warren to pay up for true brand quality at a fair price—reprogramming Berkshire's entire next 50 years."
      },
      {
        key: "C",
        label: "Pay $40M if needed and borrow heavily to expand See's nationwide immediately",
        summary: "Use debt to chase growth across all 50 states regardless of regional brand economics.",
        points: 10,
        feedback: "Overpaying with leverage violates margin of safety—and See's moat proved deeply regional rather than easily franchisable nationwide."
      }
    ],
    bestKey: "B",
    actualDecision:
      "Buffett & Munger held firm at $25M (net of cash) and bought See's Candies in January 1972—Buffett later admitted he nearly walked away if the sellers had insisted on $25.1M.",
    actualOutcome:
      "Over the next five decades, See's generated well over $2 billion in cumulative pre-tax earnings on less than $40M of incremental capital—funding acquisitions across Berkshire and teaching Buffett the power of 'economic goodwill.'",
    mentalModelNums: [5, 16, 24],
    relatedCaseId: "case-sees-candies",
    relatedLetterId: "letter-sees-candies-1972",
    relatedVideoId: "vid-uf-1998-lecture"
  },
  {
    id: "sim-1973-wapo",
    num: 4,
    year: 1973,
    dateLabel: "Spring 1973 · Omaha",
    title: "The Washington Post at 20¢ on the Dollar",
    pillar: "Margin of Safety",
    setting:
      "The 1973–1974 bear market is crushing U.S. equities. The Washington Post Company—owner of the dominant D.C. newspaper, Newsweek, and major CBS/ABC TV stations—now sells on the NYSE for a total market cap of ~$80M. Yet private media buyers would easily pay $400M+ for its assets tomorrow.",
    facts: [
      "Market cap is ~$80M (~$23/share), roughly 20% of conservative private-market liquidation value ($400M–$500M).",
      "After you begin buying, the stock drops another 20%+ as Watergate political pressure and the OPEC oil shock rattle markets.",
      "Publisher Katharine Graham has strong character and controls voting shares, though management has been under-earning margins.",
      "Wall Street strategists warn the bear market has further to fall and advise waiting for momentum to turn."
    ],
    prompt: "The stock keeps sinking right after your first purchase. How do you respond?",
    options: [
      {
        key: "A",
        label: "Cut your losses with a 15% stop-loss and wait for technical momentum to recover",
        summary: "Protect short-term mark-to-market performance until the market bottoms.",
        points: 0,
        feedback: "Stop-losses on 20-cent dollars hand generational wealth to whoever buys your forced panic sales."
      },
      {
        key: "B",
        label: "Keep accumulating up to ~10% of the company—ignoring short-term price quotes—and partner with Katharine Graham",
        summary: "Treat lower quotes on an obvious $400M business selling for $80M as a gift, not a signal you're wrong.",
        points: 100,
        feedback: "Textbook Buffett! Market volatility is your servant, not your instructor—especially when you have an 80% margin of safety."
      },
      {
        key: "C",
        label: "Launch a hostile activist proxy fight to force an immediate breakup and asset sale",
        summary: "Try to unlock the 4× asset discount quickly through public boardroom warfare.",
        points: 30,
        feedback: "Graham controlled the voting shares anyway, and Buffett knew building a trusted partnership with Katharine Graham would unlock vastly more compounding via buybacks and operational discipline."
      }
    ],
    bestKey: "B",
    actualDecision:
      "Buffett invested $10.6M in 1973 for ~10% of The Washington Post Co., sat through a >20% paper drawdown without flinching, joined the board, and guided Katharine Graham on share buybacks and capital allocation.",
    actualOutcome:
      "That $10.6M stake compounded over 100× to more than $1.1 billion (plus dividends)—one of the greatest demonstrations of ignoring Mr. Market in investing history.",
    mentalModelNums: [14, 15, 17],
    relatedCaseId: "case-wapo",
    relatedLetterId: "brk-letter-1985",
    relatedVideoId: "vid-cbs-sunday-morning-2025"
  },
  {
    id: "sim-1988-coke",
    num: 5,
    year: 1988,
    dateLabel: "Autumn 1988 · Omaha",
    title: "Coca-Cola: Sizing a Massive Bet on a 'Mature' Icon",
    pillar: "Capital Allocation",
    setting:
      "Following the October 1987 Black Monday crash, Coca-Cola trades around 15× earnings and 5× book value. Many traditional value investors call Coke 'too expensive' and 'already mature' after a century in business. Yet Roberto Goizueta & Don Keough are refocusing the company on international syrup volume and share buybacks.",
    facts: [
      "Coca-Cola earns >30% ROE with rising global concentrate volume—yet international per-capita consumption is still a fraction of U.S. levels.",
      "At ~15× earnings and ~5× book, Coke looks 'expensive' on Ben Graham statistical screens.",
      "Every 8-ounce serving sold worldwide carries tiny incremental cost and immense consumer mindshare ('share of stomach').",
      "Berkshire has ~$4B in total equity—buying $1B of Coke would equal ~25% of Berkshire's entire net worth."
    ],
    prompt: "Is Coca-Cola an overvalued mature stock, or a rare fat pitch worth sizing huge?",
    options: [
      {
        key: "A",
        label: "Take a tiny 1% 'starter' position so you don't concentrate too much in one consumer brand",
        summary: "Diversify cautiously since Coke trades at 5× book value.",
        points: 40,
        feedback: "As Charlie Munger reminds us: when you find an unmistakable mispriced cinch, 'bet heavily—the world doesn't give you many.' Small nibbles dilute your best insights."
      },
      {
        key: "B",
        label: "Pass—a 102-year-old soda company at 15× earnings cannot be a high-return value investment",
        summary: "Look only for single-digit P/E statistical turnarounds.",
        points: 0,
        feedback: "Equating low P/B with 'value' misses the compounding math of high-ROIC global franchises with decades of international runway."
      },
      {
        key: "C",
        label: "Swing big: commit over $1 billion (~25% of Berkshire's net worth) and plan to hold indefinitely",
        summary: "Recognize an unbeatable global consumer moat + shareholder-aligned management at a fair post-crash price.",
        points: 100,
        feedback: "Iconic fat-pitch execution! Buffett backed up the truck on a business he understood deeply—and never sold a share."
      }
    ],
    bestKey: "C",
    actualDecision:
      "Between 1988 and 1994, Buffett invested $1.3 billion into Coca-Cola—representing over a quarter of Berkshire's equity at purchase—holding 400 million split-adjusted shares permanently.",
    actualOutcome:
      "By 2025, that $1.3B cost basis had grown into a ~$25B+ stake paying over $776M every single year in cash dividends alone (>59% annual yield on original cost).",
    mentalModelNums: [16, 18, 25],
    relatedCaseId: "case-coca-cola",
    relatedLetterId: "brk-letter-1988",
    relatedVideoId: "vid-cnbc-coke-bulletproof-may-2014"
  },
  {
    id: "sim-1991-salomon",
    num: 6,
    year: 1991,
    dateLabel: "August 1991 · New York & Washington",
    title: "The Salomon Brothers Treasury Scandal",
    pillar: "Crisis Temperament",
    setting:
      "Berkshire owns $700M of Salomon Brothers convertible preferred stock. On Sunday morning, you learn Salomon's bond desk submitted illegal bids in U.S. Treasury auctions—and top executives failed to report it for months. The U.S. Treasury just banned Salomon from bidding, threatening bankruptcy by Monday morning.",
    facts: [
      "Salomon has ~$150B in short-term liabilities; a Treasury ban will trigger an immediate funding run.",
      "Berkshire's $700M investment—and your personal reputation built over 40 years—are on the line.",
      "Stepping in as Interim Chairman means leaving peaceful Omaha for 9 months of Congressional hearings and Wall Street chaos.",
      "Lawyers typically advise executives in scandals to say as little as possible and fight regulators defensively."
    ],
    prompt: "The Treasury ban hits Sunday morning. How do you handle the crisis?",
    options: [
      {
        key: "A",
        label: "Step in as Interim Chairman, plead directly with Treasury Secretary Brady, disclose everything candidly to Congress, and set an uncompromising ethics line",
        summary: "Own the problem completely, tell the whole truth fast, and make reputation non-negotiable.",
        points: 100,
        feedback: "One of the finest crisis-leadership case studies in corporate history. Total candor won back the Treasury's reprieve within hours and saved the firm."
      },
      {
        key: "B",
        label: "Stay in Omaha, write down Berkshire's $700M stake, and distance yourself from the board",
        summary: "Protect your personal calendar and avoid testifying before Congress.",
        points: 20,
        feedback: "Walking away would have destroyed $700M of Berkshire shareholders' capital, ruined 8,000 employees' livelihoods, and risked a systemic Treasury-market freeze."
      },
      {
        key: "C",
        label: "Hire aggressive defense counsel to delay disclosure and dispute the Treasury's jurisdiction",
        summary: "Fight a protracted legal battle to minimize admissions of fault.",
        points: 0,
        feedback: "Delay and cover-up are what turned an isolated trader violation into an existential death spiral in the first place."
      }
    ],
    bestKey: "A",
    actualDecision:
      "Buffett stepped in as unpaid Interim Chairman, persuaded Treasury Secretary Nicholas Brady to rescind the ban hours before markets opened, installed Charlie Munger & Deryck Maughan, and told Congress: 'Lose money for the firm, and I will be understanding. Lose a shred of reputation for the firm, and I will be ruthless.'",
    actualOutcome:
      "Salomon survived, avoided systemic contagion, restored profitability, and was later sold to Travelers Group for $9B—turning Berkshire's threatened $700M stake into a substantial gain.",
    mentalModelNums: [1, 11, 22],
    relatedCaseId: "case-salomon",
    relatedLetterId: "brk-letter-1991",
    relatedVideoId: "vid-salomon-testimony-1991"
  },
  {
    id: "sim-1993-dexter",
    num: 7,
    year: 1993,
    dateLabel: "November 1993 · Omaha",
    title: "Dexter Shoe: Pay $433M in Cash or Berkshire Stock?",
    pillar: "Capital Allocation",
    setting:
      "You are acquiring Dexter Shoe Company—a profitable, well-run Maine shoemaker earning ~$40M pre-tax. You admire the founders deeply and believe Dexter has a durable domestic manufacturing niche. The sellers strongly prefer a tax-free exchange for 25,203 shares of Berkshire Hathaway Class A stock (~1.6% of Berkshire) instead of $433M in cash.",
    facts: [
      "Berkshire has plenty of cash and borrowing capacity to pay $433M without issuing a single share.",
      "Issuing 1.6% of Berkshire gives away permanent ownership of See's, GEICO, Coca-Cola, and all future compounding.",
      "Global low-cost footwear imports from Asia are steadily eroding U.S. domestic shoe manufacturing margins.",
      "You have repeatedly written in shareholder letters that you hate issuing Berkshire shares unless you receive equal intrinsic value."
    ],
    prompt: "How do you structure and judge the Dexter Shoe deal?",
    options: [
      {
        key: "A",
        label: "Pay with 25,203 Berkshire shares to please the sellers and close the acquisition tax-free",
        summary: "Accommodate the sellers' tax preference since Dexter currently earns ~10% on purchase price.",
        points: 0,
        feedback: "This is the exact mistake Buffett calls 'the worst deal I ever made'—compounding a moat misjudgment with the permanent dilution of 1.6% of Berkshire."
      },
      {
        key: "B",
        label: "If you buy Dexter at all, insist on paying cash—or walk away if foreign labor imports threaten its moat",
        summary: "Never trade a slice of a fortress conglomerate for an unfortified domestic manufacturer.",
        points: 100,
        feedback: "Spot on! Paying cash would have capped the mistake at $433M; walking away after inverting foreign cost competition would have avoided the loss entirely."
      },
      {
        key: "C",
        label: "Issue twice as many Berkshire shares to buy three more domestic shoe brands for scale",
        summary: "Roll up the U.S. footwear sector using Berkshire's high-priced stock.",
        points: 0,
        feedback: "Scaling an industry facing structural low-cost global disruption multiplies the capital destruction."
      }
    ],
    bestKey: "B",
    actualDecision:
      "Buffett broke his own rule and paid $433M in Berkshire Hathaway stock (25,203 Class A shares)—a blunder he later dissected with legendary candor in his 2007 and 2014 letters.",
    actualOutcome:
      "Low-cost overseas imports wiped out Dexter's competitive moat within years, taking its value near zero—while those 25,203 Berkshire shares given away became worth over $18 billion!",
    mentalModelNums: [2, 13, 16],
    relatedCaseId: "case-dexter",
    relatedLetterId: "brk-letter-1993",
    relatedVideoId: "vid-buffett-dumbest-stock"
  },
  {
    id: "sim-1999-dotcom",
    num: 8,
    year: 1999,
    dateLabel: "December 1999 · Omaha",
    title: "The Dot-Com Peak: 'What's Wrong, Warren?'",
    pillar: "Circle of Competence",
    setting:
      "It is Berkshire's worst relative year in history. The Nasdaq has surged +85% in 1999 while Berkshire Hathaway shares have fallen ~20%. Barron's puts you on its cover asking 'What's Wrong, Warren?' Institutional investors say value investing is dead and the internet changes all valuation rules.",
    facts: [
      "Dot-com IPOs with zero profits trade at 30×–100× revenue; total U.S. market cap hits a record ~190% of GDP.",
      "You genuinely cannot predict which internet startups will hold durable competitive moats 10 years from now.",
      "Berkshire's core operating businesses (GEICO, See's, Gen Re, utilities) are steadily growing intrinsic value.",
      "Press and shareholder pressure to buy 'New Economy' tech stocks is deafening."
    ],
    prompt: "Your stock is down 20% while tech funds double. How do you respond?",
    options: [
      {
        key: "A",
        label: "Allocate 20% of Berkshire's equity portfolio into a basket of leading internet IPOs to hedge career risk",
        summary: "Participate in the New Economy so Berkshire doesn't keep trailing the S&P 500.",
        points: 10,
        feedback: "Investing outside your circle of competence to soothe social proof and institutional envy is the classic late-cycle trap."
      },
      {
        key: "B",
        label: "Short the Nasdaq aggressively using Berkshire's insurance float to profit from the obvious bubble",
        summary: "Bet heavily against irrational tech valuations with leveraged short positions.",
        points: 30,
        feedback: "Even when you're right about a bubble, shorting carries asymmetric ruin risk if euphoria stays irrational longer than you expect. Buffett & Munger never short bubbles."
      },
      {
        key: "C",
        label: "Refuse to step outside your circle of competence, endure the ridicule, and buy real cash-flowing utilities & businesses at sane multiples",
        summary: "Remember autos and aviation: transformative industries rarely make easy picks, and math always reasserts itself.",
        points: 100,
        feedback: "Peak Omaha temperament! In July 1999 at Sun Valley and in the 1999 letter, Buffett stood his ground—and bought MidAmerican Energy right at the bubble's peak."
      }
    ],
    bestKey: "C",
    actualDecision:
      "Buffett refused to buy dot-com stocks, explained at Sun Valley (1999) why revolutionary industries like autos and airlines enriched society while bankrupting investors, and quietly acquired MidAmerican Energy (now Berkshire Hathaway Energy).",
    actualOutcome:
      "From 2000–2002, the Nasdaq collapsed −78% while Berkshire Hathaway gained over +30%—completely vindicating circle-of-competence discipline.",
    mentalModelNums: [8, 15, 25],
    relatedCaseId: "case-bhe",
    relatedLetterId: "brk-letter-1999",
    relatedVideoId: "vid-brk-agm-2000-full"
  },
  {
    id: "sim-2008-gfc",
    num: 9,
    year: 2008,
    dateLabel: "September 2008 · Omaha",
    title: "The Crisis Weekend: Lehman Brothers vs. Goldman Sachs",
    pillar: "Crisis Temperament",
    setting:
      "Global credit markets are seizing up. First, Lehman Brothers calls asking Berkshire to rescue it—you read Lehman's 10-K overnight and see murky, heavily leveraged mortgage assets. Nine days later, after Lehman fails and panic hits peak terror, Goldman Sachs calls offering a $5B structured preferred deal.",
    facts: [
      "Berkshire holds ~$40B+ in liquid U.S. Treasury cash specifically reserved for systemic panics.",
      "Lehman's balance sheet contains vast opaque real-estate marks where downside losses cannot be bounded.",
      "Goldman offers $5B of 10% perpetual preferred stock (callable at a 10% premium) PLUS 5-year warrants to buy $5B of common at $115.",
      "The commercial paper market is freezing and financial pundits warn of a Second Great Depression."
    ],
    prompt: "How do you deploy Berkshire's fortress cash during the darkest week of 2008?",
    options: [
      {
        key: "A",
        label: "Rescue Lehman Brothers immediately—the discount looks huge and the government will backstop everything",
        summary: "Step in on the first distressed call assuming systemic banks cannot fail.",
        points: 0,
        feedback: "Buffett spotted fatal, unquantifiable leverage in Lehman's 10-K and passed immediately—avoiding a catastrophic zero."
      },
      {
        key: "B",
        label: "Pass on opaque Lehman, then deploy $5B into Goldman Sachs' senior 10% preferred + warrants (and GE) while keeping $20B+ fortress cash",
        summary: "Be greedy when others are fearful—but only with senior terms, strong franchises, and unbreakable liquidity reserves.",
        points: 100,
        feedback: "Masterclass in crisis capital allocation! Senior cash flow (10% coupon), upside equity warrants, and an ironclad $20B+ liquidity floor."
      },
      {
        key: "C",
        label: "Hoard 100% of Berkshire's cash in Treasury bills until unemployment peaks in 2010",
        summary: "Wait for macroeconomic headlines to turn unambiguously positive before deploying a dollar.",
        points: 35,
        feedback: "As Buffett wrote in his Oct. 16, 2008 NYT op-ed ('Buy American. I Am.'): 'If you wait for the robins, spring will be over.'"
      }
    ],
    bestKey: "B",
    actualDecision:
      "Buffett passed on Lehman and AIG, then invested $5B in Goldman Sachs 10% preferreds + warrants (Sept. 23, 2008), $3B in GE preferreds, and published 'Buy American. I Am.' in The New York Times.",
    actualOutcome:
      "Goldman Sachs repaid the preferred at a $500M call premium after paying ~$1.2B in dividends—plus warrants converted into ~$2B+ of Goldman equity, netting over $3B profit alongside $44B BNSF a year later.",
    mentalModelNums: [14, 15, 17],
    relatedCaseId: "case-goldman-gfc",
    relatedLetterId: "brk-letter-2008",
    relatedVideoId: "vid-buffett-charlie-rose-2008"
  },
  {
    id: "sim-2011-bofa",
    num: 10,
    year: 2011,
    dateLabel: "August 2011 · Omaha",
    title: "The Bathtub Call: Bank of America's $5B Preferred Deal",
    pillar: "Margin of Safety",
    setting:
      "In August 2011, U.S. debt gets downgraded and European banks wobble. Bank of America shares plunge below $7 (~0.35× book value) amid mortgage-litigation fear from its Countrywide acquisition. While sitting in your bathtub reading BofA's financials, you see a massive low-cost deposit franchise overshadowed by finite legal settlements.",
    facts: [
      "BofA holds over $1 trillion in sticky, low-cost consumer & commercial deposits under new CEO Brian Moynihan.",
      "BofA doesn't urgently need emergency cash, but it urgently needs market confidence—and your seal of approval.",
      "You can propose $5B of 6% cumulative preferred stock PLUS 10-year warrants for 700 million common shares at $7.14.",
      "Short-sellers and commentators warn BofA is insolvent and could face nationalization."
    ],
    prompt: "You don't even have Brian Moynihan's phone number yet. What do you do?",
    options: [
      {
        key: "A",
        label: "Call BofA's switchboard, reach CEO Brian Moynihan directly, and offer $5B for 6% preferred + 700M 10-year warrants at $7.14",
        summary: "Monetize Berkshire's unmatched reputation and liquidity into asymmetric downside-protected upside.",
        points: 100,
        feedback: "Pure genius! You turned Berkshire's credibility itself into a bespoke asset—earning 6% while holding a 10-year free call option on 700M shares."
      },
      {
        key: "B",
        label: "Buy $5B of BofA common stock silently on the open market with zero downside preference",
        summary: "Skip structuring a preferred deal and take plain common-stock risk.",
        points: 60,
        feedback: "Common shares eventually worked too, but without the preferred coupon, seniority, and the instant stabilizing confidence boost that Buffett's headline deal gave BofA."
      },
      {
        key: "C",
        label: "Avoid all U.S. money-center banks forever because mortgage litigation headlines look ugly",
        summary: "Treat Countrywide legal headlines as permanent impairment of BofA's deposit franchise.",
        points: 15,
        feedback: "Distinguishing finite, ring-fenceable legal costs from enduring deposit-gathering earning power is classic Buffett banking analysis."
      }
    ],
    bestKey: "A",
    actualDecision:
      "Buffett phoned BofA's operator on a Monday morning, proposed the $5B 6% preferred + 700M-share warrant package to Brian Moynihan, signed Tuesday, and wired funds Thursday.",
    actualOutcome:
      "In 2017 Berkshire exercised the warrants (essentially swapping the $5B preferred) for 700M shares worth ~$17B at conversion—and later expanded the stake into a ~$30B+ core holding.",
    mentalModelNums: [10, 18, 24],
    relatedCaseId: "case-bofa",
    relatedLetterId: "brk-letter-2011",
    relatedVideoId: "vid-georgetown-2013"
  },
  {
    id: "sim-2016-apple",
    num: 11,
    year: 2016,
    dateLabel: "Spring 2016 · Omaha",
    title: "Apple: Breaking the 'No Tech' Stereotype",
    pillar: "Circle of Competence",
    setting:
      "For 50 years you have avoided technology stocks, and your 2011 IBM stake has disappointed. Now one of your investment deputies (Todd Combs or Ted Weschler) buys $1B of Apple at ~10×–11× earnings. Critics claim iPhone upgrades have peaked. Yet you notice your grandchildren—and everyone at Dairy Queen—would sooner give up their second car than their iPhone.",
    facts: [
      "Apple trades at ~10.5× trailing earnings with massive net cash and aggressive share repurchases (~5%–7% of shares retired annually).",
      "Customer retention rates on iOS exceed 90%, generating extraordinary switching costs and recurring services cash flow.",
      "You previously passed on Google and Amazon—missing tens of billions—even while observing their moats firsthand.",
      "Berkshire has $70B+ in idle cash needing a truly huge, liquid, high-ROIC home."
    ],
    prompt: "Is Apple outside your 'No Tech' rule, or is it the greatest consumer franchise on earth?",
    options: [
      {
        key: "A",
        label: "Leave it as a $1B deputy position—stay strictly loyal to your public identity as a 'non-tech investor'",
        summary: "Avoid inconsistency with decades of past statements about avoiding technology stocks.",
        points: 20,
        feedback: "Beware Munger's Inconsistency-Avoidance Tendency (#5)! Reframing Apple through consumer behavior rather than hardware specs unlocked the single greatest dollar profit in investing history."
      },
      {
        key: "B",
        label: "Reframe Apple as an elite consumer-loyalty franchise at ~11× earnings—and scale Berkshire's stake past $35 billion",
        summary: "Judge businesses by consumer lock-in, ROIC, and buyback math rather than Wall Street sector labels.",
        points: 100,
        feedback: "Masterstroke! Buffett didn't need to design silicon—he understood consumer addiction, ecosystem utility, and Tim Cook's disciplined buybacks."
      },
      {
        key: "C",
        label: "Wait until Apple's P/E expands to 25× so Wall Street confirms Services growth is real",
        summary: "Pay double the multiple later for consensus comfort.",
        points: 35,
        feedback: "You pay a very high price in the stock market for a cheery consensus."
      }
    ],
    bestKey: "B",
    actualDecision:
      "Buffett studied Apple as a consumer-products ecosystem rather than a tech gadget maker and poured ~$36B into Apple between 2016 and 2018—making it Berkshire's largest equity commitment ever.",
    actualOutcome:
      "Apple became the single most profitable stock investment in history—peaking over $175B in value (> $130B+ in realized and unrealized gains plus dividends), proving you can keep learning at age 86.",
    mentalModelNums: [5, 6, 25],
    relatedCaseId: "case-apple",
    relatedLetterId: "brk-letter-2016",
    relatedVideoId: "vid-cnbc-apple-airlines-feb-2017"
  },
  {
    id: "sim-2020-japan",
    num: 12,
    year: 2020,
    dateLabel: "Summer 2020 · Omaha & Tokyo",
    title: "Japan's Five Trading Houses Funded in Yen",
    pillar: "Capital Allocation",
    setting:
      "While flipping through the Japan Company Handbook at age 89 during the 2020 pandemic, you spot Japan's five premier trading houses (Itochu, Marubeni, Mitsubishi, Mitsui, Sumitomo) trading below book value at ~14% earnings yields with ~5% growing dividends—while Berkshire can issue long-term fixed-rate Yen bonds at under 1% interest!",
    facts: [
      "All five sogo shosha are diversified, Berkshire-like conglomerates generating strong cash flow and repurchasing shares.",
      "Funding the equity purchase with matching fixed-rate Yen debt neutralizes USD/JPY currency risk.",
      "The spread between ~5% growing yen dividends and ~0.8% fixed yen bond interest yields immediate positive cash carry.",
      "Global investors have ignored Japanese value equities for 30 years ('Japan is a value trap')."
    ],
    prompt: "Global capital is chasing U.S. hyper-growth software. How do you evaluate this quiet Japanese spread?",
    options: [
      {
        key: "A",
        label: "Buy ~5% of all five trading houses simultaneously and match-fund with ultra-cheap fixed-rate Yen bonds",
        summary: "Lock in a self-funding ~14% earnings yield vs. <1% currency-matched cost of capital with zero FX gamble.",
        points: 100,
        feedback: "Pure Buffett & Munger elegance—Charlie called it 'like having God just opening a chest and just pouring money into it.'"
      },
      {
        key: "B",
        label: "Buy the equities in U.S. dollars unhedged and skip issuing Yen debt because Berkshire dislikes borrowing",
        summary: "Avoid issuing foreign bonds even when borrowing eliminates currency risk.",
        points: 55,
        feedback: "Still a good value purchase, but leaving yen exposure unhedged would have sacrificed billions when the yen weakened from ~106 to ~155 per dollar."
      },
      {
        key: "C",
        label: "Pass—Japan's Nikkei has gone nowhere since 1989 and foreign stocks are outside America",
        summary: "Dismiss an asymmetric math spread because of 30-year rear-view-mirror sentiment.",
        points: 10,
        feedback: "Availability bias (#18) about Japan's 1989 bubble blinded global markets to 14% earnings yields backed by tangible global cash flows."
      }
    ],
    bestKey: "A",
    actualDecision:
      "Buffett quietly accumulated 5% of all five trading houses in 2020 (~$6B), match-funded with fixed-rate Yen debt at <1%, then visited Tokyo with Greg Abel in April 2023 and raised stakes toward ~9%–10%.",
    actualOutcome:
      "By 2025, Berkshire's ~$13.8B cost basis across the five trading houses had soared past $23B+ in value—generating hundreds of millions in annual net positive dividend-over-interest cash flow with zero yen currency drag.",
    mentalModelNums: [6, 18, 24],
    relatedCaseId: "case-japan-five",
    relatedLetterId: "brk-letter-2023",
    relatedVideoId: "vid-cnbc-tokyo-full-2023"
  },
  {
    id: "sim-1976-geico-rescue",
    num: 13,
    year: 1976,
    dateLabel: "Summer 1976 · Washington, D.C. & Omaha",
    title: "GEICO on the Brink of Bankruptcy",
    pillar: "Margin of Safety",
    setting:
      "GEICO—the direct-mail auto insurer you first championed in 1951—has recklessly loosened underwriting standards, under-reserved claims, and lost $126M in 1975. Its stock has crashed from $61 to $2.12 per share. Regulators are hours from seizing the company, and Wall Street expects total wipeout. A tough new CEO, Jack Byrne, has just been hired.",
    facts: [
      "GEICO's direct-to-consumer expense ratio is still ~15 percentage points lower than traditional agency insurers—its structural cost moat is intact.",
      "New CEO Jack Byrne meets you for a marathon evening session and lays out a blunt plan: slash unprofitable policies, hike rates sharply, and raise $75M of rescue convertible preferred equity.",
      "Salomon Brothers needs an anchor buyer to underwrite the rescue offering; without it, GEICO enters receivership.",
      "At $2.12/share, GEICO's market cap is a fraction of its normalized underwriting franchise value if solvency holds."
    ],
    prompt: "Wall Street treats GEICO as a dead insurer. Do you anchor the rescue financing?",
    options: [
      {
        key: "A",
        label: "Commit heavily to both the rescue convertible preferred and common stock once you trust Jack Byrne's turnaround plan",
        summary: "Separate a solvable balance-sheet & pricing crisis from an intact structural low-cost franchise.",
        points: 100,
        feedback: "Classic Buffett courage! Trusting Byrne's underwriting reset and GEICO's unbeatable expense advantage turned ~$45.7M invested across 1976–1980 into a multi-billion-dollar pillar of Berkshire."
      },
      {
        key: "B",
        label: "Wait two years until GEICO posts consecutive GAAP underwriting profits before buying",
        summary: "Avoid solvency risk until earnings recovery is fully visible on quarterly reports.",
        points: 45,
        feedback: "Waiting for certainty feels safe, but once Jack Byrne restored profitability, GEICO shares jumped 10×+ from the 1976 distressed rescue price."
      },
      {
        key: "C",
        label: "Pass permanently—an insurer that under-reserves claims once will always carry hidden reserve rot",
        summary: "Assume past management mispricing permanently destroyed GEICO's business model.",
        points: 10,
        feedback: "Good caution in general, yet GEICO's structural direct-mail cost moat was untouched—only temporary management indiscipline needed replacing."
      }
    ],
    bestKey: "A",
    actualDecision:
      "After an all-night meeting with Jack Byrne, Buffett anchored GEICO's rescue and built a 33% (later 50% via buybacks) stake for $45.7M before acquiring the remaining half for $2.3B in 1995.",
    actualOutcome:
      "Jack Byrne restored underwriting discipline rapidly; GEICO became Berkshire's crown-jewel consumer insurance engine, generating tens of billions in float and underwriting profits over the next 50 years.",
    mentalModelNums: [10, 15, 18],
    relatedCaseId: "case-geico-rescue-1976",
    relatedLetterId: "brk-early-1976",
    relatedVideoId: "vid-pbs-adam-smith-1985"
  },
  {
    id: "sim-1998-genre",
    num: 14,
    year: 1998,
    dateLabel: "June 1998 · Omaha",
    title: "General Re: Paying $22B in Berkshire Stock",
    pillar: "Capital Allocation",
    setting:
      "General Re—America's largest property-casualty reinsurer—is open to merging with Berkshire Hathaway for $22 billion, bringing $15B of fresh insurance float and global reach. Berkshire's own stock is trading at an elevated price-to-book multiple near dot-com highs, making a tax-free stock swap tempting. However, Gen Re also owns a sprawling derivatives dealing unit (General Re Securities) and its loss reserves haven't been audited line-by-line by you.",
    facts: [
      "Issuing $22B of Berkshire shares will dilute existing Berkshire shareholders by ~18.6%—giving away nearly one-fifth of See's, GEICO, Coca-Cola, and National Indemnity.",
      "Gen Re holds over 23,000 complex over-the-counter derivative contracts across hundreds of counterparties.",
      "Gen Re's underwriting culture has drifted toward market-share defense rather than National Indemnity's strict profitability hurdle.",
      "Berkshire's stock is richly valued in 1998—making share currency look 'cheap' on paper."
    ],
    prompt: "How should you structure or decide on the $22 billion General Re acquisition?",
    options: [
      {
        key: "A",
        label: "Issue $22B in Berkshire shares immediately to grab $15B of float and trust Gen Re's legacy brand reputation",
        summary: "Use high-multiple stock to double Berkshire's insurance float in one stroke.",
        points: 15,
        feedback: "This is what Buffett actually did—and later called issuing 272,200 Berkshire shares a 'terrible mistake' after Gen Re suffered massive hidden reserve shortfalls, 9/11 mispricing, and $400M+ in derivatives wind-down losses."
      },
      {
        key: "B",
        label: "Demand full cash/debt terms or require shutting down General Re Securities and auditing reserves before giving up 18.6% of Berkshire",
        summary: "Never trade pieces of Berkshire's crown-jewel compounding empire for an unverified derivatives book and loose underwriting culture.",
        points: 100,
        feedback: "Peak Omaha inversion! Buffett later admitted his biggest error was giving away 18.6% of Berkshire's extraordinary businesses and failing to close Gen Re Securities immediately on Day 1."
      },
      {
        key: "C",
        label: "Acquire General Re and double down on General Re Securities to turn Berkshire into a Wall Street derivatives dealer",
        summary: "Scale up derivatives trading fees alongside reinsurance float.",
        points: 0,
        feedback: "Directly violates Berkshire's survival rule—Buffett later warned in 2002 that opaque derivatives are 'financial weapons of mass destruction'."
      }
    ],
    bestKey: "B",
    actualDecision:
      "Buffett issued $22B of Berkshire stock to buy General Re in 1998 without immediately winding down Gen Re Securities—then spent years cleaning up reserve deficits and shutting down the 23,218 derivative contracts at a ~$400M+ loss.",
    actualOutcome:
      "Under Joe Brandon and Tad Montross, Gen Re eventually became a disciplined, profitable reinsurer—but Buffett candidly noted that issuing 18.6% of Berkshire stock made the real long-term cost far higher than $22B.",
    mentalModelNums: [1, 2, 12],
    relatedCaseId: "case-genre",
    relatedLetterId: "brk-letter-1998",
    relatedVideoId: "vid-brk-agm-2002-full"
  },
  {
    id: "sim-2002-petrochina",
    num: 15,
    year: 2002,
    dateLabel: "2002–2003 · Omaha",
    title: "PetroChina at 3× Earnings: Pure Annual-Report Conviction",
    pillar: "Margin of Safety",
    setting:
      "Reading PetroChina's English-language annual report from your Omaha office, you discover China's largest oil & gas producer owns ~3% of global oil reserves, produces nearly as much crude as ExxonMobil, pays out 45% of net earnings in cash dividends, and carries low debt—yet its entire Hong Kong market capitalization is just $35 billion (~3× earnings), while your conservative sum-of-the-parts valuation is ~$100 billion.",
    facts: [
      "You have never visited PetroChina's headquarters in Beijing and never met its management team.",
      "The company's 2002 annual report clearly discloses reserves, lifting costs, capex, and a transparent 45% dividend payout policy.",
      "Oil is trading near ~$25–$30/barrel; even without oil rising, PetroChina yields ~15% cash dividends on purchase price.",
      "Most U.S. institutions refuse to own Chinese state-owned enterprises due to geopolitical stigma."
    ],
    prompt: "The numbers scream ~$100B of value for $35B—purely from the annual report. What do you do?",
    options: [
      {
        key: "A",
        label: "Buy $488M of PetroChina H-shares (~1.3% of the company) and plan to sell purely when price approaches full intrinsic value",
        summary: "When a $100B business sells for $35B with transparent 45% cash dividends, you don't need a Beijing field trip to spot the fat pitch.",
        points: 100,
        feedback: "Textbook Buffett valuation discipline! Buffett bought $488M purely from reading the annual report—and just as cleanly sold 100% of it in 2007 for $4.0B when its market cap hit ~$275B!"
      },
      {
        key: "B",
        label: "Pass because you haven't met the CEO in person and never invest outside U.S.-domiciled stocks",
        summary: "Avoid foreign equities entirely regardless of a 65% discount to intrinsic value.",
        points: 30,
        feedback: "Respecting Circle of Competence is wise, yet crude oil reserves, cash dividends, and transparent financials are universal global economics."
      },
      {
        key: "C",
        label: "Buy $488M and pledge to hold it 'forever' even if oil surges and valuation reaches $275B",
        summary: "Treat a cyclical commodity producer identically to Coca-Cola or See's Candies.",
        points: 40,
        feedback: "Unlike asset-light consumer franchises, capital-intensive commodity producers should be sold when market mania pushes price far above conservative intrinsic value."
      }
    ],
    bestKey: "A",
    actualDecision:
      "Buffett invested $488M into PetroChina in 2002–2003 solely after reading its annual reports—and sold the entire stake in 2007 for ~$4.0B (~$3.5B pre-tax gain, >8× in 5 years) once valuation exceeded $275B.",
    actualOutcome:
      "Shortly after Buffett sold in 2007, PetroChina's market cap collapsed by over 70% during the 2008 crash—making it one of Buffett's cleanest buy-cheap, sell-fair textbook trades.",
    mentalModelNums: [15, 16, 18],
    relatedCaseId: "case-petrochina-2002",
    relatedLetterId: "brk-letter-2007",
    relatedVideoId: "vid-charlie-rose-oct-2007"
  },
  {
    id: "sim-2020-covid-airlines",
    num: 16,
    year: 2020,
    dateLabel: "April 2020 · Omaha (Lockdown)",
    title: "COVID-19 Panic & The $6B Airlines Exit",
    pillar: "Crisis Temperament",
    setting:
      "Global air travel has collapsed by 95% overnight as COVID-19 locks down the planet. Berkshire owns ~10% each of the four major U.S. airlines (Delta, American, United, Southwest — ~$7B–$8B cost) alongside $137B in cash and massive insurance & railroad liabilities. Airlines are burning billions monthly and taking massive government loans & equity dilution just to survive.",
    facts: [
      "The world has changed structurally for airlines: heavy fixed lease/fleet debt, multibillion-dollar bailout dilution, and multi-year uncertainty over business travel demand.",
      "Unlike 2008, the Federal Reserve acted instantaneously in March 2020—eliminating distressed bespoke rescue deals for Berkshire's $137B cash pile.",
      "Berkshire's own subsidiaries (Precision Castparts, NetJets, GEICO, BNSF) face an unprecedented real-world economic freeze requiring fortress balance-sheet protection.",
      "Selling the airlines now locks in a ~$1.5B–$2B realized loss and guarantees Wall Street ridicule for 'selling at the bottom'."
    ],
    prompt: "Airlines are down ~50% and the market is terrified. What is your decision?",
    options: [
      {
        key: "A",
        label: "Double down on all four airlines immediately because 'be greedy when others are fearful'",
        summary: "Buy more equity in leveraged airlines while passenger traffic is down 95% and dilution is looming.",
        points: 15,
        feedback: "Slogans never override changed economic facts: airlines took on massive survival debt and share dilution that impaired long-term per-share earnings power for years."
      },
      {
        key: "B",
        label: "Admit the thesis broke, exit 100% of all four airlines cleanly, and keep Berkshire's $137B fortress intact for asymmetric pitches like Japan & buybacks",
        summary: "Destroy your own best-loved thesis when downside risk turns existential—never let sunk-cost pride trap capital.",
        points: 100,
        feedback: "Pure Munger & Buffett intellectual honesty! Buffett openly told shareholders at the May 2020 AGM: 'I made a mistake... the world has changed for the airlines,' exited cleanly, then deployed tens of billions into Berkshire buybacks and Japan's trading houses."
      },
      {
        key: "C",
        label: "Hold all four airlines untouched purely so you don't have to publicly admit an investing mistake at the AGM",
        summary: "Avoid embarrassment and hope passenger demand returns before debt swallows equity value.",
        points: 10,
        feedback: "Inconsistency-avoidance (#5) and ego pride are deadly in capital allocation: cutting a broken thesis early frees both mental bandwidth and capital."
      }
    ],
    bestKey: "B",
    actualDecision:
      "In April 2020, Buffett sold 100% of Berkshire's stakes in Delta, American, United, and Southwest, took personal responsibility at the virtual 2020 AGM, and redirected capital into $24.7B of Berkshire buybacks and Japan's five trading houses.",
    actualOutcome:
      "Most U.S. airline stocks lagged the S&P 500 dramatically over the next five years under heavy bailout debt—while Berkshire's 2020–2021 buybacks and Japanese trading houses created tens of billions in permanent shareholder wealth.",
    mentalModelNums: [5, 11, 17],
    relatedCaseId: "case-airlines-paramount-2020",
    relatedLetterId: "brk-letter-2020",
    relatedVideoId: "vid-brk-agm-2020-full"
  }
];
