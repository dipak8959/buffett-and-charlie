/**
 * The Buffett & Munger Archive — Official 61-Year Berkshire Hathaway Track Record (1965–2025)
 *
 * Primary Source: Berkshire Hathaway Inc. 2025 Annual Report,
 * "Berkshire's Performance vs. the S&P 500" (https://www.berkshirehathaway.com/2025ar/2025ar.pdf)
 * & 2025 CEO Letter (https://www.berkshirehathaway.com/letters/2025ltr.pdf).
 *
 * Notes:
 * - Data are calendar years except 1965 and 1966 (fiscal years ended 9/30) and 1967 (15 months ended 12/31).
 * - Berkshire column = Annual Percentage Change in Per-Share Market Value of Berkshire Hathaway (Class A).
 * - S&P 500 column = Annual Percentage Change in S&P 500 with Dividends Included.
 * - Educational & historical record only — never financial or investment advice.
 */

window.ARCHIVE_PERFORMANCE_META = {
  periodLabel: "1965–2025 (Complete 61-Year Buffett CEO Era)",
  officialBrkCagr: 19.7,
  officialSpCagr: 10.5,
  officialBrkOverallPct: 6099294,
  officialSpOverallPct: 46061,
  sourceName: "Berkshire Hathaway 2025 Annual Report (Official PDF)",
  sourceUrl: "https://www.berkshirehathaway.com/2025ar/2025ar.pdf",
  letterUrl: "https://www.berkshirehathaway.com/letters/2025ltr.pdf",
  footnote:
    "Official Berkshire Hathaway annual table (1965–2025): Berkshire compounded at 19.7%/yr (+6,099,294% cumulative) vs. 10.5%/yr (+46,061%) for the S&P 500 with dividends. Slight difference between compounded rounded yearly columns and official totals reflects one-decimal rounding in the published table."
};

window.ARCHIVE_PERFORMANCE = [
  { year: 1965, brk: 49.5, sp500: 10.0, era: "1965-1979", note: "Buffett Partnership takes control of Berkshire Hathaway." },
  { year: 1966, brk: -3.4, sp500: -11.7, era: "1965-1979", note: "Bear market; Berkshire outperforms S&P 500 by +8.3 pts." },
  { year: 1967, brk: 13.3, sp500: 30.9, era: "1965-1979", note: "National Indemnity acquired ($8.6M); sole cash dividend paid." },
  { year: 1968, brk: 77.8, sp500: 11.0, era: "1965-1979", note: "Insurance float & early equity portfolio propel +77.8% surge." },
  { year: 1969, brk: 19.4, sp500: -8.4, era: "1965-1979", note: "Buffett Partnership winds down; Berkshire shares distributed." },
  { year: 1970, brk: -4.6, sp500: 3.9, era: "1965-1979", note: "Textiles struggle while Illinois National Bank & insurance grow." },
  { year: 1971, brk: 80.5, sp500: 14.6, era: "1965-1979", note: "Strong insurance underwriting cycle drives +80.5% market gain." },
  { year: 1972, brk: 8.1, sp500: 18.9, era: "1965-1979", note: "See's Candies acquired ($25M) — pivot toward wonderful franchises." },
  { year: 1973, brk: -2.5, sp500: -14.8, era: "1965-1979", note: "Washington Post stake initiated during early bear market." },
  { year: 1974, brk: -48.7, sp500: -26.4, era: "1965-1979", note: "Worst calendar drawdown (-48.7%); Buffett buys bargains aggressively." },
  { year: 1975, brk: 2.5, sp500: 37.2, era: "1965-1979", note: "Market rebounds sharply while Berkshire's holdings lag briefly." },
  { year: 1976, brk: 129.3, sp500: 23.6, era: "1965-1979", note: "Best single year (+129.3%); GEICO rescued near insolvency." },
  { year: 1977, brk: 46.8, sp500: -7.4, era: "1965-1979", note: "Earliest letter on berkshirehathaway.com; +54.2 pt outperformance." },
  { year: 1978, brk: 14.5, sp500: 6.4, era: "1965-1979", note: "Charlie Munger becomes Vice Chairman of Berkshire Hathaway." },
  { year: 1979, brk: 102.5, sp500: 18.2, era: "1965-1979", note: "Second triple-digit year (+102.5%) amid peak stagflation pessimism." },

  { year: 1980, brk: 32.8, sp500: 32.3, era: "1980-1994", note: "High-ROE franchise businesses outpace inflationary 'tapeworm'." },
  { year: 1981, brk: 31.8, sp500: -5.0, era: "1980-1994", note: "Beats a falling S&P 500 by +36.8 percentage points." },
  { year: 1982, brk: 38.4, sp500: 21.4, era: "1980-1994", note: "Secular U.S. bull market begins; Buffett adds R.J. Reynolds & GEICO." },
  { year: 1983, brk: 69.0, sp500: 22.4, era: "1980-1994", note: "Nebraska Furniture Mart acquired; Economic Goodwill appendix." },
  { year: 1984, brk: -2.7, sp500: 6.1, era: "1980-1994", note: "'Superinvestors of Graham-and-Doddsville' delivered at Columbia." },
  { year: 1985, brk: 93.7, sp500: 31.6, era: "1980-1994", note: "Textile mills closed; Capital Cities/ABC deal fuels +93.7% gain." },
  { year: 1986, brk: 14.2, sp500: 18.6, era: "1980-1994", note: "Owner Earnings formula introduced; Ajit Jain joins Berkshire." },
  { year: 1987, brk: 4.6, sp500: 5.1, era: "1980-1994", note: "Black Monday crash; Buffett introduces Graham's 'Mr. Market'." },
  { year: 1988, brk: 59.3, sp500: 16.6, era: "1980-1994", note: "Berkshire begins buying Coca-Cola; 'favorite holding period is forever'." },
  { year: 1989, brk: 84.6, sp500: 31.7, era: "1980-1994", note: "Borsheims acquired; 'Mistakes of the First Twenty-Five Years'." },
  { year: 1990, brk: -23.1, sp500: -3.1, era: "1980-1994", note: "Banking panic; Berkshire buys major Wells Fargo stake at distressed P/E." },
  { year: 1991, brk: 35.6, sp500: 30.5, era: "1980-1994", note: "Buffett steps in as interim Chairman to save Salomon Brothers." },
  { year: 1992, brk: 29.8, sp500: 7.6, era: "1980-1994", note: "Debunks 'Value vs. Growth' divide in the annual shareholder letter." },
  { year: 1993, brk: 38.9, sp500: 10.1, era: "1980-1994", note: "Dexter Shoe acquisition (later cited as Buffett's worst stock-swap deal)." },
  { year: 1994, brk: 25.0, sp500: 1.3, era: "1980-1994", note: "First recorded Berkshire AGM in CNBC Archive; American Express stake grows." },

  { year: 1995, brk: 57.4, sp500: 37.6, era: "1995-2009", note: "Full acquisition of GEICO; Munger delivers '25 Tendencies' at Harvard." },
  { year: 1996, brk: 6.2, sp500: 23.0, era: "1995-2009", note: "Class B shares created; 'An Owner's Manual' published." },
  { year: 1997, brk: 34.9, sp500: 33.4, era: "1995-2009", note: "FlightSafety & Dairy Queen era; 'Hamburger Quiz' on stock prices." },
  { year: 1998, brk: 52.2, sp500: 28.6, era: "1995-2009", note: "General Re merger ($22B); celebrated Univ. of Florida MBA talk." },
  { year: 1999, brk: -19.9, sp500: 21.0, era: "1995-2009", note: "Peak dot-com mania: Berkshire trails S&P by -40.9 pts as Buffett refuses tech bubbles." },
  { year: 2000, brk: 26.6, sp500: -9.1, era: "1995-2009", note: "Dot-com bust vindicates discipline: +35.7 pt outperformance; MidAmerican Energy closes." },
  { year: 2001, brk: 6.5, sp500: -11.9, era: "1995-2009", note: "Resilience through 9/11 insurance losses and tech recession (+18.4 pts)." },
  { year: 2002, brk: -3.8, sp500: -22.1, era: "1995-2009", note: "Third straight S&P bear year; Berkshire outperforms by +18.3 pts." },
  { year: 2003, brk: 15.8, sp500: 28.7, era: "1995-2009", note: "Clayton Homes & McLane acquired; PetroChina deep-value stake." },
  { year: 2004, brk: 4.3, sp500: 10.9, era: "1995-2009", note: "Cash builds to $43B as Buffett waits patiently for 'fat pitches'." },
  { year: 2005, brk: 0.8, sp500: 4.9, era: "1995-2009", note: "Hurricane Katrina insurance losses; 'Gotrocks Family' fee parable." },
  { year: 2006, brk: 24.1, sp500: 15.8, era: "1995-2009", note: "ISCAR acquired (first major overseas deal); Buffett pledges 85%+ to philanthropy." },
  { year: 2007, brk: 28.7, sp500: 5.5, era: "1995-2009", note: "Marmon Group acquired; 'Great, Good, and Gruesome' essay." },
  { year: 2008, brk: -31.8, sp500: -37.0, era: "1995-2009", note: "Global Financial Crisis: 'Buy American. I Am.' & Goldman/GE/BYD deals." },
  { year: 2009, brk: 2.7, sp500: 26.5, era: "1995-2009", note: "BNSF Railway announced ($44B enterprise value); 'all-in wager on America'." },

  { year: 2010, brk: 21.4, sp500: 15.1, era: "2010-2025", note: "BNSF closes; 50-for-1 Class B split; The Giving Pledge launched." },
  { year: 2011, brk: -4.7, sp500: 2.1, era: "2010-2025", note: "Lubrizol acquired; Bank of America $5B preferred investment; formal buyback policy." },
  { year: 2012, brk: 16.8, sp500: 16.0, era: "2010-2025", note: "Todd Combs & Ted Weschler expand portfolio management; 'Why Stocks Beat Gold'." },
  { year: 2013, brk: 32.7, sp500: 32.4, era: "2010-2025", note: "NV Energy & Heinz partnership; classic Nebraska farm & NYU real-estate lessons." },
  { year: 2014, brk: 27.0, sp500: 13.7, era: "2010-2025", note: "50th anniversary under Buffett; beats S&P 500 by +13.3 percentage points." },
  { year: 2015, brk: -12.5, sp500: 1.4, era: "2010-2025", note: "50th Anniversary Special Letters by Buffett & Munger; Precision Castparts agreed." },
  { year: 2016, brk: 23.4, sp500: 12.0, era: "2010-2025", note: "Berkshire initiates landmark Apple investment; first live AGM webcast." },
  { year: 2017, brk: 21.9, sp500: 21.8, era: "2010-2025", note: "Buffett wins 10-year S&P 500 hedge-fund wager decisively; Pilot stake begins." },
  { year: 2018, brk: 2.8, sp500: -4.4, era: "2010-2025", note: "Greg Abel & Ajit Jain named Vice Chairmen; Berkshire positive in down market." },
  { year: 2019, brk: 11.0, sp500: 31.5, era: "2010-2025", note: "Five Japanese trading houses initiated quietly; mega-cap tech leads index." },
  { year: 2020, brk: 2.4, sp500: 18.4, era: "2010-2025", note: "Pandemic year; $24.7B Berkshire buybacks; Japanese sogo shosha disclosed." },
  { year: 2021, brk: 29.6, sp500: 28.7, era: "2010-2025", note: "Record operating earnings & $27B share repurchases; AGM from Los Angeles." },
  { year: 2022, brk: 4.0, sp500: -18.1, era: "2010-2025", note: "Rate-hike bear market: Berkshire beats S&P 500 by +22.1 pts; Alleghany acquired." },
  { year: 2023, brk: 15.8, sp500: 26.3, era: "2010-2025", note: "Charlie Munger passes at 99; Buffett honors 'The Architect of Berkshire Hathaway'." },
  { year: 2024, brk: 25.5, sp500: 25.0, era: "2010-2025", note: "60th year: operating earnings hit $47.4B; Berkshire tops $1T market value." },
  { year: 2025, brk: 10.9, sp500: 17.9, era: "2010-2025", note: "Final year of Buffett's 61-year CEO tenure; $370B+ cash & $176B float handed to Greg Abel." }
];

window.ARCHIVE_CORE_HOLDINGS_2025 = [
  {
    company: "Apple Inc.",
    yearInitiated: 2016,
    ownershipPct: 1.6,
    costMillions: 6255,
    marketMillions: 61962,
    dividendsMillions: 280
  },
  {
    company: "American Express Co.",
    yearInitiated: 1995,
    ownershipPct: 22.1,
    costMillions: 1287,
    marketMillions: 56088,
    dividendsMillions: 479
  },
  {
    company: "The Coca-Cola Company",
    yearInitiated: 1988,
    ownershipPct: 9.3,
    costMillions: 1299,
    marketMillions: 27964,
    dividendsMillions: 816
  },
  {
    company: "Moody's Corporation",
    yearInitiated: 2000,
    ownershipPct: 13.9,
    costMillions: 248,
    marketMillions: 12603,
    dividendsMillions: 93
  }
];
