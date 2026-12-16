/**
 * The Buffett & Munger Archive — Buffett TV: Other Great Value Investors (v32)
 *
 * Curated full-length interviews, lectures, and annual meetings from the
 * Superinvestors of Graham-and-Doddsville & Buffett-Munger disciples.
 * Every YouTube ID is verified live & embeddable via YouTube oEmbed.
 */

(function () {
  const SUPERINVESTORS_META = [
    {
      id: "mohnish-pabrai",
      name: "Mohnish Pabrai",
      firm: "Pabrai Investment Funds",
      role: "Founder & Managing Partner · Author of The Dhandho Investor",
      buffettConnection: "Won the 2007 Warren Buffett charity lunch ($650K with Guy Spier), became a close friend of Charlie Munger, and built his entire fund structure by cloning Buffett's 1950s partnerships (0% management fee, 6% hurdle).",
      signatureEdge: "Shameless Cloning, 'Heads I win, tails I don't lose much' asymmetric bets, and Spawners / 10-to-100-bagger compounding."
    },
    {
      id: "li-lu",
      name: "Li Lu",
      firm: "Himalaya Capital",
      role: "Founder & Chairman · Columbia MBA '96",
      buffettConnection: "The only outside money manager Charlie Munger ever entrusted with his family's fortune; introduced Berkshire Hathaway to BYD in 2008.",
      signatureEdge: "Invest like an investigative journalist — deep scuttlebutt, multi-decade compounding in Asia & the U.S., and extreme patience."
    },
    {
      id: "todd-combs",
      name: "Todd Combs",
      firm: "Berkshire Hathaway / GEICO",
      role: "Berkshire Hathaway Investment Manager & GEICO CEO",
      buffettConnection: "Handpicked by Warren Buffett and Charlie Munger in 2010 to manage billions of Berkshire's equity portfolio and later tapped to modernize GEICO.",
      signatureEdge: "Reading 500+ pages a day, insurance underwriting discipline, and focusing on businesses with durable competitive moats and rational capital allocation."
    },
    {
      id: "ted-weschler",
      name: "Ted Weschler",
      firm: "Berkshire Hathaway",
      role: "Berkshire Hathaway Investment Manager · Former Peninsula Capital Founder",
      buffettConnection: "Won two consecutive Warren Buffett charity lunches ($5.25M total) before Buffett recruited him in 2011 to co-manage Berkshire's investment portfolio; famously compounded his IRA from $70K to $264M.",
      signatureEdge: "Concentrated 10-idea portfolios, reading obscure industry trade journals nobody else reads, and sizing up when conviction is overwhelming."
    },
    {
      id: "howard-marks",
      name: "Howard Marks",
      firm: "Oaktree Capital Management",
      role: "Co-Chairman & Co-Founder · Author of The Most Important Thing",
      buffettConnection: "Warren Buffett famously said: 'When I see memos from Howard Marks in my mail, they're the first thing I open and read.'",
      signatureEdge: "Second-level thinking, mastering market cycles, and lopping off the left tail of risk in credit and distressed investing."
    },
    {
      id: "seth-klarman",
      name: "Seth Klarman",
      firm: "The Baupost Group",
      role: "CEO & Portfolio Manager · Author of Margin of Safety",
      buffettConnection: "Edited the 6th edition of Graham & Dodd's Security Analysis; widely regarded as the foremost modern heir to Benjamin Graham's absolute margin-of-safety discipline.",
      signatureEdge: "Risk-first bottom-up investing, holding substantial cash when bargains are scarce, and exploiting forced institutional selling."
    },
    {
      id: "joel-greenblatt",
      name: "Joel Greenblatt",
      firm: "Gotham Capital / Columbia Business School",
      role: "Founder & Adjunct Professor · Author of You Can Be a Stock Market Genius",
      buffettConnection: "Compounded Gotham Capital at ~50% annually (1985–1994) and taught a generation of Buffett-style value investors at Columbia Business School.",
      signatureEdge: "Special situations (spinoffs, restructurings), high Return on Invested Capital (ROIC) at cheap earnings yields, and radical patience."
    },
    {
      id: "guy-spier",
      name: "Guy Spier",
      firm: "Aquamarine Capital",
      role: "Managing Partner · Author of The Education of a Value Investor",
      buffettConnection: "Co-won the 2007 Warren Buffett lunch with Mohnish Pabrai; transformed his life and fund by moving to Zurich to escape Wall Street noise and emulate Buffett's environment.",
      signatureEdge: "Engineering your environment for rationality, compounding human goodwill, and checklist-driven temperament."
    },
    {
      id: "chuck-akre",
      name: "Chuck Akre",
      firm: "Akre Capital Management",
      role: "Founder & Former Chief Investment Officer",
      buffettConnection: "Architected the famous 'Three-Legged Stool' framework directly inspired by Buffett & Munger's shift from cigar butts to long-term compounding machines.",
      signatureEdge: "Extraordinary businesses + talented, aligned management + long runways to reinvest free cash flow at high rates of return."
    },
    {
      id: "terry-smith",
      name: "Terry Smith",
      firm: "Fundsmith LLP",
      role: "Founder & Chief Executive · 'Britain's Warren Buffett'",
      buffettConnection: "Built the UK's largest equity fund on a three-step Buffett/Munger mantra: Buy good companies, don't overpay, do nothing.",
      signatureEdge: "Relentless focus on high Return on Capital Employed (ROCE), high cash conversion, low leverage, and zero market timing."
    },
    {
      id: "tom-gayner",
      name: "Tom Gayner",
      firm: "Markel Group",
      role: "CEO & Former Chief Investment Officer",
      buffettConnection: "Built Markel into the quintessential 'Mini-Berkshire' — pairing disciplined specialty insurance float with long-term public equities and wholly owned Markel Ventures.",
      signatureEdge: "Four-lens equity filter: profitable business with good ROC, honest & talented management, reinvestment dynamics, and fair price."
    },
    {
      id: "peter-lynch",
      name: "Peter Lynch",
      firm: "Fidelity Magellan Fund",
      role: "Legendary Former Portfolio Manager (29.2% CAGR, 1977–1990)",
      buffettConnection: "Warren Buffett personally called Lynch in 1989 to ask permission to quote his famous line: 'Selling your winners and holding your losers is like cutting the flowers and watering the weeds.'",
      signatureEdge: "Know what you own, scuttlebutt in everyday life, tenbaggers, and tuning out macroeconomic forecasts."
    },
    {
      id: "bruce-greenwald",
      name: "Bruce Greenwald",
      firm: "Columbia Business School",
      role: "Robert Heilbrunn Professor Emeritus of Finance & Asset Management",
      buffettConnection: "Hailed by the NYT as 'a guru to Wall Street's gurus'; revitalized Benjamin Graham & David Dodd's historic Columbia value investing curriculum where Li Lu, Buffett, and Greenblatt lectured.",
      signatureEdge: "Three-tier valuation (Asset Value, Earnings Power Value, Franchise Growth) and local economies of scale as the truest moat."
    }
  ];

  const SUPERINVESTORS_VIDEOS = [
    // ── Mohnish Pabrai ──
    {
      id: "si-pabrai-cnbc-buffett-2026",
      title: "Celebrating Warren Buffett (1930–2026) — Mohnish Pabrai's Reflections",
      author: "Mohnish Pabrai",
      investorIds: ["mohnish-pabrai"],
      type: "video",
      year: 2026,
      topics: ["Life & Ethics", "Compounding", "Capital Allocation"],
      summary: "Mohnish Pabrai reflects on Warren Buffett's extraordinary life, teaching legacy, and the timeless habits that separate great investors from the crowd.",
      sourceName: "Mohnish Pabrai (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=wusFAHaePxs",
      youtubeId: "wusFAHaePxs",
      tvChannel: "superinvestors",
      duration: "Full Interview",
      featured: true
    },
    {
      id: "si-pabrai-new-money-2026",
      title: "You Only Need to Get Rich Once — Full 2-Hour Interview with Mohnish Pabrai",
      author: "Mohnish Pabrai",
      investorIds: ["mohnish-pabrai"],
      type: "video",
      year: 2026,
      topics: ["Compounding", "Market Psychology", "Capital Allocation"],
      summary: "Deep-dive two-hour conversation covering asymmetric Dhandho bets (including IPSCO), letting winners run, cloning superinvestors, and avoiding permanent capital loss.",
      sourceName: "New Money (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=ugwLvcyRPKc",
      youtubeId: "ugwLvcyRPKc",
      tvChannel: "superinvestors",
      duration: "2h 05m",
      featured: true
    },
    {
      id: "si-pabrai-knowledge-inside-ep2-2026",
      title: "Do You Have Your Owner's Manual? — Knowledge Inside Podcast (Ep. 2)",
      author: "Mohnish Pabrai",
      investorIds: ["mohnish-pabrai"],
      type: "video",
      year: 2026,
      topics: ["Mental Models", "Life & Ethics", "Compounding"],
      summary: "Pabrai explains how his evolution moved from Benjamin Graham cigar butts toward Charlie Munger's quality compounders, and why every investor needs a personal owner's manual.",
      sourceName: "Mohnish Pabrai (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=SnA_1RBZY7M",
      youtubeId: "SnA_1RBZY7M",
      tvChannel: "superinvestors",
      duration: "Full Interview",
      featured: false
    },
    {
      id: "si-pabrai-checklist-aviation-2026",
      title: "The Investment Checklist: Lessons from Aviation & Lunch with Buffett",
      author: "Mohnish Pabrai",
      investorIds: ["mohnish-pabrai"],
      type: "video",
      year: 2026,
      topics: ["Mental Models", "Circle of Competence", "Market Psychology"],
      summary: "How studying fatal airline crashes inspired Pabrai's 100+ point investing checklist—built from his own mistakes and those of Buffett, Munger, and other superinvestors.",
      sourceName: "Mohnish Pabrai (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=NVD-m9seDe4",
      youtubeId: "NVD-m9seDe4",
      tvChannel: "superinvestors",
      duration: "Full Interview",
      featured: false
    },
    {
      id: "si-pabrai-tip812-2026",
      title: "Berkshire, Big Mistakes & Letting Winners Run (TIP812)",
      author: "Mohnish Pabrai",
      investorIds: ["mohnish-pabrai"],
      type: "video",
      year: 2026,
      topics: ["Capital Allocation", "Compounding", "Economic Moats"],
      summary: "Mohnish Pabrai breaks down the cost of selling great compounders too early, lessons from Berkshire Hathaway, and spotting high-ROIC spawners globally.",
      sourceName: "The Investor's Podcast (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=IBzSnyJ9z9M",
      youtubeId: "IBzSnyJ9z9M",
      tvChannel: "superinvestors",
      duration: "Full Podcast",
      featured: false
    },
    {
      id: "si-pabrai-diary-ceo-2025",
      title: "Mental Models 101 & Cloning — Mohnish Pabrai on The Diary of a CEO",
      author: "Mohnish Pabrai",
      investorIds: ["mohnish-pabrai"],
      type: "video",
      year: 2025,
      topics: ["Mental Models", "Compounding", "Life & Ethics"],
      summary: "Pabrai walks through cloning as a superpower, the Rule of 72, Dhandho low-risk/high-uncertainty bets, and the mental models he absorbed directly from Charlie Munger.",
      sourceName: "Mohnish Pabrai (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=vNBluvpgphs",
      youtubeId: "vNBluvpgphs",
      tvChannel: "superinvestors",
      duration: "Full Interview",
      featured: false
    },

    // ── Li Lu ──
    {
      id: "si-lilu-graham-dodd-2026",
      title: "36th Annual Graham & Dodd Event with Li Lu '96 (Himalaya Capital)",
      author: "Li Lu",
      investorIds: ["li-lu"],
      type: "video",
      year: 2026,
      topics: ["Compounding", "Circle of Competence", "Market Psychology"],
      summary: "Official Columbia Business School fireside chat with Li Lu covering his decades-long friendship with Charlie Munger, value investing in China & AI, and building Himalaya Capital.",
      sourceName: "Columbia Business School (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=YRhnX_JAbC8",
      youtubeId: "YRhnX_JAbC8",
      tvChannel: "superinvestors",
      duration: "1h 32m",
      featured: true
    },
    {
      id: "si-lilu-columbia-2023",
      title: "Value Investing Lecture by Li Lu: Rare Insights & Real Case Studies",
      author: "Li Lu",
      investorIds: ["li-lu"],
      type: "video",
      year: 2023,
      topics: ["Economic Moats", "Capital Allocation", "Circle of Competence"],
      summary: "Li Lu breaks down how to analyze return on invested capital, competitive dynamics, and long-term business durability using real-world investment examples.",
      sourceName: "Columbia Lecture Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=_4UmXu8ftrM",
      youtubeId: "_4UmXu8ftrM",
      tvChannel: "superinvestors",
      duration: "Full Lecture",
      featured: false
    },
    {
      id: "si-lilu-columbia-2006",
      title: "Li Lu's Legendary 2006 Columbia Business School Guest Lecture (Greenwald's Class)",
      author: "Li Lu",
      investorIds: ["li-lu"],
      type: "video",
      year: 2006,
      topics: ["Circle of Competence", "Market Psychology", "Compounding"],
      summary: "The classic 2006 Columbia lecture where Li Lu teaches students to 'invest like an investigative journalist' and walks through Timberland and Korean deep-value case studies.",
      sourceName: "Columbia Business School Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=-jF5au0-JiY",
      youtubeId: "-jF5au0-JiY",
      tvChannel: "superinvestors",
      duration: "Full Lecture",
      featured: true
    },

    // ── Todd Combs ──
    {
      id: "si-combs-nfm-podcast-2025",
      title: "Todd Combs on Meeting Charlie Munger & Warren Buffett and Joining Berkshire",
      author: "Todd Combs",
      investorIds: ["todd-combs"],
      type: "video",
      year: 2025,
      topics: ["Circle of Competence", "Capital Allocation", "Life & Ethics"],
      summary: "Rare full-length interview on the Nebraska Furniture Mart 'I Am Home' podcast where Todd Combs shares how a cold letter to Charlie Munger led to managing billions at Berkshire and leading GEICO.",
      sourceName: "NFM — I Am Home Podcast (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=fD0vz9FtKnY",
      youtubeId: "fD0vz9FtKnY",
      tvChannel: "superinvestors",
      duration: "Full Podcast",
      featured: true
    },
    {
      id: "si-combs-weschler-berkshire-2019",
      title: "Todd Combs & Ted Weschler Describe Working for Berkshire Hathaway",
      author: "Todd Combs & Ted Weschler",
      investorIds: ["todd-combs", "ted-weschler"],
      type: "video",
      year: 2019,
      topics: ["Capital Allocation", "Economic Moats", "Life & Ethics"],
      summary: "Rare joint conversation with both of Buffett's investment deputies discussing how they evaluate businesses, share ideas with Warren, and operate inside Berkshire's decentralized culture.",
      sourceName: "Value Investing Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=aAmRTiYZNpM",
      youtubeId: "aAmRTiYZNpM",
      tvChannel: "superinvestors",
      duration: "Full Interview",
      featured: true
    },

    // ── Ted Weschler ──
    {
      id: "si-weschler-nfm-podcast-2025",
      title: "Ted Weschler on Berkshire Hathaway, Warren Buffett & Big Investments",
      author: "Ted Weschler",
      investorIds: ["ted-weschler"],
      type: "video",
      year: 2025,
      topics: ["Capital Allocation", "Circle of Competence", "Compounding"],
      summary: "Ted Weschler's rare, candid full-length interview on NFM's 'I Am Home' podcast—covering Peninsula Capital, reading obscure trade journals, sizing 10-stock portfolios, and working alongside Buffett.",
      sourceName: "NFM — I Am Home Podcast (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=z4pKKqfZyYc",
      youtubeId: "z4pKKqfZyYc",
      tvChannel: "superinvestors",
      duration: "Full Podcast",
      featured: true
    },

    // ── Howard Marks ──
    {
      id: "si-marks-next-40-years-2026",
      title: "Howard Marks: AI, Debt vs. Equity & The Next 40 Years of Investing",
      author: "Howard Marks",
      investorIds: ["howard-marks"],
      type: "video",
      year: 2026,
      topics: ["Market Psychology", "Capital Allocation", "Mental Models"],
      summary: "Wide-ranging full podcast interview exploring sea changes in interest rates, credit versus equity risk, AI bubbles, and surviving market extremes.",
      sourceName: "WTF is Finance? (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=2HIJlD46Kig",
      youtubeId: "2HIJlD46Kig",
      tvChannel: "superinvestors",
      duration: "Full Podcast",
      featured: true
    },
    {
      id: "si-marks-wonk-2025",
      title: "Making Sense of Today's Markets — Full Interview with Howard Marks",
      author: "Howard Marks",
      investorIds: ["howard-marks"],
      type: "video",
      year: 2025,
      topics: ["Market Psychology", "Capital Allocation"],
      summary: "Oaktree's co-chairman breaks down investor psychology, risk control, and why knowing where we stand in the cycle matters more than macro forecasting.",
      sourceName: "Public Policy Forum / WONK (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=bfgNtbr2KuE",
      youtubeId: "bfgNtbr2KuE",
      tvChannel: "superinvestors",
      duration: "Full Interview",
      featured: false
    },
    {
      id: "si-marks-nbim-2024",
      title: "Howard Marks on Investment Philosophy, Risk & Randomness",
      author: "Howard Marks",
      investorIds: ["howard-marks"],
      type: "video",
      year: 2024,
      topics: ["Mental Models", "Market Psychology", "Life & Ethics"],
      summary: "Nicolai Tangen interviews Howard Marks on judging decision quality separately from outcomes, building Oaktree's culture, and writing his legendary client memos.",
      sourceName: "Norges Bank Investment Management (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=vZJHQrGS7PE",
      youtubeId: "vZJHQrGS7PE",
      tvChannel: "superinvestors",
      duration: "Full Podcast",
      featured: false
    },
    {
      id: "si-marks-gs-cycles-2018",
      title: "Mastering the Market Cycle — Talks at Goldman Sachs",
      author: "Howard Marks",
      investorIds: ["howard-marks"],
      type: "video",
      year: 2018,
      topics: ["Market Psychology", "Mental Models"],
      summary: "Howard Marks explains the pendulum of market psychology, credit cycles, and how disciplined investors tilt the odds in their favor when others panic.",
      sourceName: "Goldman Sachs (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=hMNxBHuzl4k",
      youtubeId: "hMNxBHuzl4k",
      tvChannel: "superinvestors",
      duration: "Full Talk",
      featured: false
    },
    {
      id: "si-marks-google-2015",
      title: "The Most Important Thing: Origins & Inspirations — Talks at Google",
      author: "Howard Marks",
      investorIds: ["howard-marks"],
      type: "video",
      year: 2015,
      topics: ["Market Psychology", "Mental Models", "Compounding"],
      summary: "Marks's signature Talks at Google lecture on second-level thinking, lopping off the left tail of bad outcomes, and his three greatest investing adages.",
      sourceName: "Talks at Google (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=6WroiiaVhGo",
      youtubeId: "6WroiiaVhGo",
      tvChannel: "superinvestors",
      duration: "Full Talk",
      featured: false
    },

    // ── Seth Klarman ──
    {
      id: "si-klarman-mib-2026",
      title: "Value Investing Legend Seth Klarman — Masters in Business",
      author: "Seth Klarman",
      investorIds: ["seth-klarman"],
      type: "video",
      year: 2026,
      topics: ["Market Psychology", "Capital Allocation", "Circle of Competence"],
      summary: "Barry Ritholtz sits down with Baupost Group CEO Seth Klarman for a rare full-length conversation on margin of safety, avoiding AI losers, and staying anchored in bottom-up bargains.",
      sourceName: "Bloomberg Podcasts (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=EkpBGR0zVHw",
      youtubeId: "EkpBGR0zVHw",
      tvChannel: "superinvestors",
      duration: "Full Podcast",
      featured: true
    },
    {
      id: "si-klarman-gs-2025",
      title: "Seth Klarman on Finding Value and Maintaining Discipline",
      author: "Seth Klarman",
      investorIds: ["seth-klarman"],
      type: "video",
      year: 2025,
      topics: ["Market Psychology", "Mental Models", "Life & Ethics"],
      summary: "Goldman Sachs Talks interview with Seth Klarman on intellectual honesty, patient cash reserves, and cultivating lifelong curiosity.",
      sourceName: "Goldman Sachs (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=IPvTrsFDPvE",
      youtubeId: "IPvTrsFDPvE",
      tvChannel: "superinvestors",
      duration: "Full Talk",
      featured: false
    },
    {
      id: "si-klarman-cnbc-2023",
      title: "Seth Klarman Rare Full TV Interview (2023)",
      author: "Seth Klarman",
      investorIds: ["seth-klarman"],
      type: "video",
      year: 2023,
      topics: ["Market Psychology", "Capital Allocation"],
      summary: "Rare extended television interview with Seth Klarman on the 7th edition of Security Analysis, risk management, and long-term temperament.",
      sourceName: "CNBC Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=Nll8JeK7oIA",
      youtubeId: "Nll8JeK7oIA",
      tvChannel: "superinvestors",
      duration: "Full Interview",
      featured: false
    },
    {
      id: "si-klarman-charlie-rose-2011",
      title: "Seth Klarman Full Interview with Charlie Rose (2011)",
      author: "Seth Klarman",
      investorIds: ["seth-klarman"],
      type: "video",
      year: 2011,
      topics: ["Market Psychology", "Capital Allocation", "Economic Moats"],
      summary: "Classic Charlie Rose sit-down covering why some cheap stocks are value traps, management alignment, and the core principles behind Margin of Safety.",
      sourceName: "Charlie Rose Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=ohtAnE8C4Ao",
      youtubeId: "ohtAnE8C4Ao",
      tvChannel: "superinvestors",
      duration: "Full Interview",
      featured: false
    },
    {
      id: "si-klarman-hbs-2006",
      title: "Seth Klarman at Harvard Business School: The Psychology of Leadership",
      author: "Seth Klarman",
      investorIds: ["seth-klarman"],
      type: "video",
      year: 2006,
      topics: ["Life & Ethics", "Market Psychology"],
      summary: "Klarman discusses moral compass in finance, returning cash to clients rather than lowering standards, and building an institutional culture that resists herd pressure.",
      sourceName: "Harvard Business School Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=VEAGT7X010M",
      youtubeId: "VEAGT7X010M",
      tvChannel: "superinvestors",
      duration: "Full Interview",
      featured: false
    },

    // ── Joel Greenblatt ──
    {
      id: "si-greenblatt-money-maze-2024",
      title: "Joel Greenblatt on Patience, Franchises & Valuation in Investing",
      author: "Joel Greenblatt",
      investorIds: ["joel-greenblatt"],
      type: "video",
      year: 2024,
      topics: ["Compounding", "Economic Moats", "Market Psychology"],
      summary: "Joel Greenblatt reflects on network-effect franchises, the law of large numbers, and why behavioral patience remains the rarest edge in markets.",
      sourceName: "Money Maze Podcast (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=2QpmFm8h7Sg",
      youtubeId: "2QpmFm8h7Sg",
      tvChannel: "superinvestors",
      duration: "Full Podcast",
      featured: false
    },
    {
      id: "si-greenblatt-google-2017",
      title: "The Little Book That Beats the Market — Talks at Google",
      author: "Joel Greenblatt",
      investorIds: ["joel-greenblatt"],
      type: "video",
      year: 2017,
      topics: ["Compounding", "Capital Allocation", "Market Psychology"],
      summary: "Greenblatt distills Buffett's formula—buying good businesses (high ROIC) at bargain prices (high earnings yield)—and explains why most investors can't stick with it.",
      sourceName: "Talks at Google (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=bZfPJCAVQg0",
      youtubeId: "bZfPJCAVQg0",
      tvChannel: "superinvestors",
      duration: "Full Talk",
      featured: true
    },
    {
      id: "si-greenblatt-columbia-1-2005",
      title: "Columbia Business School Lecture 1: Value & Special Situations (2005)",
      author: "Joel Greenblatt",
      investorIds: ["joel-greenblatt"],
      type: "video",
      year: 2005,
      topics: ["Capital Allocation", "Circle of Competence"],
      summary: "Opening lecture of Greenblatt's celebrated Columbia MBA class covering spinoffs, corporate restructurings, and real-world special situation case studies.",
      sourceName: "Columbia Business School Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=5kLAPBo_hZY",
      youtubeId: "5kLAPBo_hZY",
      tvChannel: "superinvestors",
      duration: "Full Lecture",
      featured: false
    },
    {
      id: "si-greenblatt-columbia-2-2005",
      title: "Columbia Business School Lecture 2: Value Investors Club Writeups (2005)",
      author: "Joel Greenblatt",
      investorIds: ["joel-greenblatt"],
      type: "video",
      year: 2005,
      topics: ["Capital Allocation", "Economic Moats"],
      summary: "Greenblatt dissects actual Value Investors Club (VIC) investment theses line-by-line to show how great analysts isolate what truly drives intrinsic value.",
      sourceName: "Columbia Business School Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=YRd3vGZq-JQ",
      youtubeId: "YRd3vGZq-JQ",
      tvChannel: "superinvestors",
      duration: "Full Lecture",
      featured: false
    },

    // ── Guy Spier ──
    {
      id: "si-spier-tip735-2025",
      title: "Outperforming the Market with Integrity, Friendship & Wisdom (TIP735)",
      author: "Guy Spier",
      investorIds: ["guy-spier"],
      type: "video",
      year: 2025,
      topics: ["Life & Ethics", "Compounding", "Market Psychology"],
      summary: "Guy Spier discusses his 28-year Aquamarine Fund track record, designing a calm research environment, and the lifelong friendships forged through Buffett's community.",
      sourceName: "The Investor's Podcast (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=VZ86U7LILrU",
      youtubeId: "VZ86U7LILrU",
      tvChannel: "superinvestors",
      duration: "Full Podcast",
      featured: false
    },
    {
      id: "si-spier-rwh042-2024",
      title: "How to Build Enduring Wealth w/ Guy Spier (Richer, Wiser, Happier)",
      author: "Guy Spier",
      investorIds: ["guy-spier"],
      type: "video",
      year: 2024,
      topics: ["Compounding", "Life & Ethics", "Mental Models"],
      summary: "William Green interviews Guy Spier on compounding both capital and character, learning from Buffett and Munger, and protecting yourself from behavioral blind spots.",
      sourceName: "The Investor's Podcast (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=Nps8i1Pl9hU",
      youtubeId: "Nps8i1Pl9hU",
      tvChannel: "superinvestors",
      duration: "Full Podcast",
      featured: false
    },
    {
      id: "si-spier-google-2014",
      title: "The Education of a Value Investor — Talks at Google",
      author: "Guy Spier",
      investorIds: ["guy-spier"],
      type: "video",
      year: 2014,
      topics: ["Life & Ethics", "Market Psychology", "Mental Models"],
      summary: "Guy Spier's iconic Talks at Google address on his $650,100 lunch with Warren Buffett, leaving Wall Street for Zurich, and the power of compounding human goodwill.",
      sourceName: "Talks at Google (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=ifDCmRBElPY",
      youtubeId: "ifDCmRBElPY",
      tvChannel: "superinvestors",
      duration: "Full Talk",
      featured: true
    },

    // ── Chuck Akre ──
    {
      id: "si-akre-moi-2025",
      title: "Chuck Akre on Winning Big by Investing in High-Quality Businesses",
      author: "Chuck Akre",
      investorIds: ["chuck-akre"],
      type: "video",
      year: 2025,
      topics: ["Compounding", "Economic Moats", "Capital Allocation"],
      summary: "Extended Latticework interview with Chuck Akre on identifying true compounding machines, evaluating management integrity, and resisting the urge to trim winners.",
      sourceName: "Latticework by MOI Global (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=PEfZfdWV9x0",
      youtubeId: "PEfZfdWV9x0",
      tvChannel: "superinvestors",
      duration: "Full Interview",
      featured: true
    },
    {
      id: "si-akre-google-2017",
      title: "Trying to Solve the Investment Puzzle — Talks at Google",
      author: "Chuck Akre",
      investorIds: ["chuck-akre"],
      type: "video",
      year: 2017,
      topics: ["Compounding", "Economic Moats", "Mental Models"],
      summary: "Chuck Akre unveils his famous 'Three-Legged Stool' mental model (business quality, people, reinvestment runway) and traces his 50-year compounding journey.",
      sourceName: "Talks at Google (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=O38I7QIc_eQ",
      youtubeId: "O38I7QIc_eQ",
      tvChannel: "superinvestors",
      duration: "Full Talk",
      featured: true
    },
    {
      id: "si-akre-wealthtrack-2014",
      title: "Chuck Akre: Finding Compounding Machines (WEALTHTRACK)",
      author: "Chuck Akre",
      investorIds: ["chuck-akre"],
      type: "video",
      year: 2014,
      topics: ["Compounding", "Economic Moats"],
      summary: "Consuelo Mack interviews Chuck Akre on how a small number of exceptional reinvestment engines drive virtually all long-term equity wealth.",
      sourceName: "WEALTHTRACK (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=eEO5G1SjCeU",
      youtubeId: "eEO5G1SjCeU",
      tvChannel: "superinvestors",
      duration: "Full Broadcast",
      featured: false
    },

    // ── Terry Smith ──
    {
      id: "si-terry-smith-agm-2026",
      title: "Fundsmith Annual Shareholders' Meeting 2026 (Full Broadcast)",
      author: "Terry Smith",
      investorIds: ["terry-smith"],
      type: "video",
      year: 2026,
      topics: ["Compounding", "Economic Moats", "Capital Allocation"],
      summary: "Terry Smith and Julian Robins present Fundsmith's 2026 annual meeting at Central Hall Westminster—covering ROCE, portfolio discipline, and live shareholder Q&A.",
      sourceName: "Fundsmith LLP UK (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=W8vYeazBox4",
      youtubeId: "W8vYeazBox4",
      tvChannel: "superinvestors",
      duration: "Full AGM",
      featured: true
    },
    {
      id: "si-terry-smith-agm-2025",
      title: "Fundsmith Annual Shareholders' Meeting 2025 (Full Broadcast)",
      author: "Terry Smith",
      investorIds: ["terry-smith"],
      type: "video",
      year: 2025,
      topics: ["Compounding", "Economic Moats", "Market Psychology"],
      summary: "Full 2025 Fundsmith AGM featuring Terry Smith's candid analysis of quality compounding, AI hype versus fundamentals, and avoiding value traps.",
      sourceName: "Fundsmith LLP UK (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=NaFU5F8hI6E",
      youtubeId: "NaFU5F8hI6E",
      tvChannel: "superinvestors",
      duration: "Full AGM",
      featured: false
    },
    {
      id: "si-terry-smith-rwh054-2025",
      title: "Winners Keep Winning w/ Billionaire Terry Smith (Richer, Wiser, Happier)",
      author: "Terry Smith",
      investorIds: ["terry-smith"],
      type: "video",
      year: 2025,
      topics: ["Compounding", "Economic Moats", "Life & Ethics"],
      summary: "William Green's deep-dive interview with Terry Smith on 'Buy good companies, don't overpay, do nothing', accounting red flags, and ignoring short-term noise.",
      sourceName: "The Investor's Podcast (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=CyTgOuuyLUQ",
      youtubeId: "CyTgOuuyLUQ",
      tvChannel: "superinvestors",
      duration: "Full Podcast",
      featured: false
    },

    // ── Tom Gayner ──
    {
      id: "si-gayner-ivey-keynote-2026",
      title: "Tom Gayner Keynote — 6th European Value Investing Conference (Ben Graham Centre)",
      author: "Tom Gayner",
      investorIds: ["tom-gayner"],
      type: "video",
      year: 2026,
      topics: ["Capital Allocation", "Compounding", "Life & Ethics"],
      summary: "Markel Group CEO Tom Gayner delivers the Ben Graham Centre keynote on building a 'Mini-Berkshire' across insurance float, public equities, and private businesses.",
      sourceName: "Ivey Business School (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=85Lvdxieb_s",
      youtubeId: "85Lvdxieb_s",
      tvChannel: "superinvestors",
      duration: "Full Keynote",
      featured: true
    },
    {
      id: "si-gayner-william-green-aug-2026",
      title: "Markel's Tom Gayner: The Difference Between Bluster and Real Success",
      author: "Tom Gayner",
      investorIds: ["tom-gayner"],
      type: "video",
      year: 2026,
      topics: ["Life & Ethics", "Compounding", "Capital Allocation"],
      summary: "William Green speaks with Tom Gayner about compounding trust over 40+ years, quiet integrity, and building enduring corporate culture.",
      sourceName: "William Green — Richer, Wiser, Happier (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=lCCMdjT0q3A",
      youtubeId: "lCCMdjT0q3A",
      tvChannel: "superinvestors",
      duration: "Full Podcast",
      featured: false
    },
    {
      id: "si-gayner-munger-playbook-2026",
      title: "Rationality & the Munger/Buffett Playbook — Tom Gayner",
      author: "Tom Gayner",
      investorIds: ["tom-gayner"],
      type: "video",
      year: 2026,
      topics: ["Mental Models", "Capital Allocation", "Compounding"],
      summary: "How Tom Gayner applies Charlie Munger's rationality and Buffett's four-filter investing discipline to Markel's multi-billion-dollar equity portfolio.",
      sourceName: "William Green — Richer, Wiser, Happier (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=Wu-gxMkdv-M",
      youtubeId: "Wu-gxMkdv-M",
      tvChannel: "superinvestors",
      duration: "Full Podcast",
      featured: false
    },
    {
      id: "si-gayner-knowledge-project-2024",
      title: "Tom Gayner: Lessons That Every Investor Needs to Learn (The Knowledge Project)",
      author: "Tom Gayner",
      investorIds: ["tom-gayner"],
      type: "video",
      year: 2024,
      topics: ["Compounding", "Mental Models", "Life & Ethics"],
      summary: "Shane Parrish interviews Tom Gayner on long-term decision making, avoiding blowups, and why directional correctness beats false precision.",
      sourceName: "The Knowledge Project Podcast (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=vRXW9FUxfjU",
      youtubeId: "vRXW9FUxfjU",
      tvChannel: "superinvestors",
      duration: "Full Podcast",
      featured: false
    },

    // ── Peter Lynch ──
    {
      id: "si-lynch-charlie-rose-2013",
      title: "Peter Lynch on Investing, Business & Education — Charlie Rose",
      author: "Peter Lynch",
      investorIds: ["peter-lynch"],
      type: "video",
      year: 2013,
      topics: ["Circle of Competence", "Market Psychology", "Life & Ethics"],
      summary: "Fidelity Magellan legend Peter Lynch sits down with Charlie Rose to reflect on bottom-up research, individual investor advantages, and lifelong philanthropy.",
      sourceName: "Charlie Rose (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=djnlONlzMxQ",
      youtubeId: "djnlONlzMxQ",
      tvChannel: "superinvestors",
      duration: "Full Interview",
      featured: false
    },
    {
      id: "si-lynch-lecture-1997",
      title: "Peter Lynch Full Lecture on the Stock Market & Live Q&A (1997)",
      author: "Peter Lynch",
      investorIds: ["peter-lynch"],
      type: "video",
      year: 1997,
      topics: ["Circle of Competence", "Compounding", "Market Psychology"],
      summary: "Classic full conference lecture and Q&A covering how earnings drive stock prices over decades, turning over rocks, and why macro forecasts waste time.",
      sourceName: "Investor Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=myu4Nv0pt0U",
      youtubeId: "myu4Nv0pt0U",
      tvChannel: "superinvestors",
      duration: "Full Lecture",
      featured: false
    },
    {
      id: "si-lynch-press-club-1994",
      title: "Peter Lynch's Famous 1994 National Press Club Lecture & Q&A",
      author: "Peter Lynch",
      investorIds: ["peter-lynch"],
      type: "video",
      year: 1994,
      topics: ["Market Psychology", "Circle of Competence", "Compounding"],
      summary: "One of the greatest investing speeches ever filmed: 'Know what you own, and know why you own it,' surviving 1987's crash, and why stomach beats brain in stocks.",
      sourceName: "Investor Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=2GqVXPtx9Rw",
      youtubeId: "2GqVXPtx9Rw",
      tvChannel: "superinvestors",
      duration: "Full Lecture",
      featured: true
    },

    // ── Bruce Greenwald ──
    {
      id: "si-greenwald-murray-lecture-2020",
      title: "1st Annual Roger Murray Lecture: Bruce Greenwald & Tano Santos",
      author: "Bruce Greenwald",
      investorIds: ["bruce-greenwald"],
      type: "video",
      year: 2020,
      topics: ["Economic Moats", "Capital Allocation", "Compounding"],
      summary: "Official Columbia Business School conversation examining how value investing has evolved from Graham's net-nets to modern franchise moats and local scale economies.",
      sourceName: "Columbia Business School (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=HHEpq55JtZ0",
      youtubeId: "HHEpq55JtZ0",
      tvChannel: "superinvestors",
      duration: "1h 00m",
      featured: true
    },
    {
      id: "si-greenwald-motley-fool-2013",
      title: "Value in the U.S. Market — Full Interview with Prof. Bruce Greenwald",
      author: "Bruce Greenwald",
      investorIds: ["bruce-greenwald"],
      type: "video",
      year: 2013,
      topics: ["Economic Moats", "Capital Allocation", "Market Psychology"],
      summary: "Extended interview with Columbia's 'guru to Wall Street's gurus' on barriers to entry, competitive advantage, and avoiding valuation traps.",
      sourceName: "The Motley Fool (Official YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=vVdBATXxbBg",
      youtubeId: "vVdBATXxbBg",
      tvChannel: "superinvestors",
      duration: "1h 07m",
      featured: false
    },
    {
      id: "si-greenwald-columbia-lec1-2010",
      title: "Columbia Value Investing Course: Lecture 1 — Asset Value & Earnings Power",
      author: "Bruce Greenwald",
      investorIds: ["bruce-greenwald"],
      type: "video",
      year: 2010,
      topics: ["Capital Allocation", "Economic Moats", "Circle of Competence"],
      summary: "Opening lecture of Greenwald's famed Columbia MBA course introducing Reproduction Asset Value versus Earnings Power Value (EPV) as a disciplined alternative to fragile DCFs.",
      sourceName: "Columbia Value Investing Archive (YouTube)",
      sourceUrl: "https://www.youtube.com/watch?v=NG_BdWV-S4w",
      youtubeId: "NG_BdWV-S4w",
      tvChannel: "superinvestors",
      duration: "Full Lecture",
      featured: false
    }
  ];

  // Tag existing Todd Combs + Charlie Munger conversation in ARCHIVE_CATALOG so it also appears under Todd Combs
  window.ARCHIVE_SUPERINVESTORS_META = SUPERINVESTORS_META;
  window.ARCHIVE_SUPERINVESTORS_VIDEOS = SUPERINVESTORS_VIDEOS;

  if (Array.isArray(window.ARCHIVE_CATALOG)) {
    const existingIds = new Set(window.ARCHIVE_CATALOG.map((item) => item.id));
    const existingYt = new Set(window.ARCHIVE_CATALOG.map((item) => item.youtubeId).filter(Boolean));
    for (const item of window.ARCHIVE_CATALOG) {
      if (item.youtubeId === "m7CkqR8CLhs") {
        item.investorIds = Array.from(new Set([...(item.investorIds || []), "todd-combs"]));
      }
    }
    for (const vid of SUPERINVESTORS_VIDEOS) {
      if (!existingIds.has(vid.id) && !existingYt.has(vid.youtubeId)) {
        window.ARCHIVE_CATALOG.push(vid);
        existingIds.add(vid.id);
        existingYt.add(vid.youtubeId);
      }
    }
  }
})();
