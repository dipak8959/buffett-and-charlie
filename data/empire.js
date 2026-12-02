/**
 * The Buffett & Munger Archive — Berkshire Hathaway Empire & Insurance Float Atlas
 * Official verified figures from Berkshire Hathaway Annual Reports (2013, 2015, 2016, 2023, 2025),
 * official Shareholder Letters (2013ltr.pdf, 2025ltr.pdf), Operating Subsidiaries Directory
 * (berkshirehathaway.com/subs/sublinks.html), and 2026 official press releases (2026news.html).
 * Strictly non-commercial educational reference.
 */

window.ARCHIVE_EMPIRE_META = {
  float2025Billions: 176,
  float1967Millions: 19,
  floatMultiple: 9263,
  combinedRatio2025: 87.1,
  statutorySurplusBillions: 333,
  totalRevenue2025Millions: 368372,
  totalPreTaxSegmentEarningsMillions: 51714,
  afterTaxOperatingEarningsBillions: 44.5,
  operatingCashFlowBillions: 46.0,
  cashAndTreasuriesBillions: 370,
  globalEmployees: 387800,
  sourceUrl: "https://www.berkshirehathaway.com/2025ar/2025ar.pdf",
  letterUrl: "https://www.berkshirehathaway.com/letters/2025ltr.pdf",
  subsDirectoryUrl: "https://www.berkshirehathaway.com/subs/sublinks.html",
  news2026Url: "https://www.berkshirehathaway.com/news/2026news.html",
  footnote:
    "Float history compiled from official Berkshire Hathaway Shareholder Letters (2013 & 2025) and 2025 Form 10-K. Segment revenue ($368.4B) and pre-tax operating earnings ($51.7B; $44.5B consolidated after-tax operating earnings) reflect audited FY 2025 results."
};

window.ARCHIVE_FLOAT_HISTORY = [
  {
    year: 1967,
    floatMillions: 19,
    milestone: "National Indemnity acquired for $8.6M — Berkshire's insurance float engine is born."
  },
  {
    year: 1970,
    floatMillions: 39,
    milestone: "Early commercial auto & general liability float doubles in three years."
  },
  {
    year: 1980,
    floatMillions: 237,
    milestone: "Disciplined underwriting grows specialty insurance float past $230M."
  },
  {
    year: 1990,
    floatMillions: 1632,
    milestone: "Ajit Jain scales super-catastrophe reinsurance; float crosses $1.6B."
  },
  {
    year: 2000,
    floatMillions: 27871,
    milestone: "Post-GEICO (1995) and General Re (1998) acquisitions propel float near $28B."
  },
  {
    year: 2010,
    floatMillions: 65832,
    milestone: "Cost-free float exceeds $65B while funding the BNSF Railway acquisition."
  },
  {
    year: 2013,
    floatMillions: 77240,
    milestone: "11 consecutive years of underwriting profit; BH Specialty Insurance launches."
  },
  {
    year: 2015,
    floatMillions: 88000,
    milestone: "Float reaches $88B (benchmark cited in Berkshire's 2025 Shareholder Letter)."
  },
  {
    year: 2016,
    floatMillions: 91577,
    milestone: "Primary and reinsurance underwriting expands float above $91B."
  },
  {
    year: 2017,
    floatMillions: 114500,
    milestone: "Landmark AIG retroactive reinsurance transaction lifts float past $114B."
  },
  {
    year: 2020,
    floatMillions: 138000,
    milestone: "Resilient underwriting and investment strength lift float to $138B."
  },
  {
    year: 2022,
    floatMillions: 164000,
    milestone: "$11.6B Alleghany acquisition (TransRe, RSUI, CapSpecialty) closes in October."
  },
  {
    year: 2023,
    floatMillions: 169000,
    milestone: "GEICO underwriting turnaround & catastrophe pricing boost float to $169B."
  },
  {
    year: 2024,
    floatMillions: 171000,
    milestone: "Float reaches $171B alongside record U.S. Treasury investment income."
  },
  {
    year: 2025,
    floatMillions: 176000,
    milestone: "Float reaches $176B (~9,263x 1967) with 87.1% P&C combined ratio & $333B surplus."
  }
];

window.ARCHIVE_SEGMENTS_2025 = [
  {
    id: "seg-insurance",
    name: "Insurance (Underwriting & Investment)",
    revenueMillions: 104212,
    preTaxEarningsMillions: 24721,
    highlight: "87.1% P&C combined ratio · $176B float · $333B U.S. statutory surplus"
  },
  {
    id: "seg-manufacturing",
    name: "Manufacturing",
    revenueMillions: 78487,
    preTaxEarningsMillions: 12571,
    highlight: "Precision Castparts, Marmon, Lubrizol, IMC/ISCAR, Clayton Homes, Duracell, Shaw, Forest River"
  },
  {
    id: "seg-bnsf",
    name: "BNSF Railway",
    revenueMillions: 23533,
    preTaxEarningsMillions: 7175,
    highlight: "34.5% rail operating margin · $8.1B operating cash flow · 32,500 route miles"
  },
  {
    id: "seg-service-retail",
    name: "Service & Retailing",
    revenueMillions: 42647,
    preTaxEarningsMillions: 4039,
    highlight: "NetJets, FlightSafety, TTI, BH Automotive, NFM, See's Candies, Dairy Queen & Borsheims"
  },
  {
    id: "seg-bhe",
    name: "Berkshire Hathaway Energy (BHE)",
    revenueMillions: 26297,
    preTaxEarningsMillions: 2342,
    highlight: "5.4M retail utility customers · $8.4B operating cash flow · Rates 24% below U.S. average"
  },
  {
    id: "seg-mclane",
    name: "McLane Company",
    revenueMillions: 50998,
    preTaxEarningsMillions: 676,
    highlight: "High-volume U.S. wholesale grocery, convenience & foodservice logistics network"
  },
  {
    id: "seg-pilot",
    name: "Pilot Travel Centers",
    revenueMillions: 42198,
    preTaxEarningsMillions: 190,
    highlight: "North America's largest travel center network · $1.7B operating cash flow · 100% owned"
  }
];

window.ARCHIVE_SUBSIDIARIES = [
  // INSURANCE (6)
  {
    id: "sub-nico",
    name: "National Indemnity Company",
    year: 1967,
    sector: "Insurance",
    dealNote: "Purchased from Jack Ringwalt for $8.6M with $19M in float.",
    moat: "Cornerstone of Berkshire's fortress balance sheet and disciplined commercial P&C underwriting culture.",
    url: "https://www.nationalindemnity.com/"
  },
  {
    id: "sub-bh-reinsurance",
    name: "Berkshire Hathaway Reinsurance Group",
    year: 1985,
    sector: "Insurance",
    dealNote: "Built from scratch by Ajit Jain inside National Indemnity in Omaha/Stamford.",
    moat: "Unmatched capacity to underwrite mega-catastrophe and retroactive risks instantaneously on Berkshire's capital.",
    url: "https://www.berkshirehathaway.com/subs/sublinks.html"
  },
  {
    id: "sub-geico",
    name: "GEICO",
    year: 1995,
    sector: "Insurance",
    dealNote: "First studied by Buffett in 1951; acquired remaining 49% for $2.3B in 1995.",
    moat: "Direct-to-consumer low-cost auto insurance powerhouse with iconic brand awareness and massive durable float.",
    url: "https://www.geico.com/"
  },
  {
    id: "sub-genre",
    name: "General Re",
    year: 1998,
    sector: "Insurance",
    dealNote: "Acquired for $22B in stock; rebuilt under strict underwriting discipline.",
    moat: "Global property/casualty and life/health reinsurer backed by Berkshire's unmatched financial strength.",
    url: "https://www.genre.com/"
  },
  {
    id: "sub-bhsi",
    name: "Berkshire Hathaway Specialty Insurance",
    year: 2013,
    sector: "Insurance",
    dealNote: "Launched organically in 2013 under Peter Eastwood with Berkshire's AA+/A++ balance sheet.",
    moat: "Rapidly scaled global commercial specialty insurer leveraging fortress claims-paying reputation.",
    url: "https://www.bhspecialty.com/"
  },
  {
    id: "sub-alleghany",
    name: "Alleghany Corp. (TransRe & RSUI)",
    year: 2022,
    sector: "Insurance",
    dealNote: "Acquired for $11.6B in cash after Buffett read Alleghany's annual reports for 60 years.",
    moat: "Adds premier specialty wholesale insurer RSUI, global reinsurer TransRe, and $25B+ in fresh float.",
    url: "https://www.alleghany.com/"
  },

  // RAIL & ENERGY (2)
  {
    id: "sub-bhe",
    name: "Berkshire Hathaway Energy",
    year: 2000,
    sector: "Rail & Energy",
    dealNote: "Entered via MidAmerican Energy alongside Walter Scott Jr. & Greg Abel.",
    moat: "Regulated utilities, interstate pipelines, and renewable transmission deploying massive capital at steady returns.",
    url: "https://www.brkenergy.com/"
  },
  {
    id: "sub-bnsf",
    name: "BNSF Railway",
    year: 2010,
    sector: "Rail & Energy",
    dealNote: "All-in bet on America's economic future; remaining 77.4% acquired for ~$26.5B.",
    moat: "Irreplaceable 32,500-mile western U.S. freight rail network moving vital goods at a fraction of trucking fuel cost.",
    url: "https://www.bnsf.com/"
  },

  // MANUFACTURING (13)
  {
    id: "sub-scott-fetzer",
    name: "Scott Fetzer Companies",
    year: 1985,
    sector: "Manufacturing",
    dealNote: "Acquired for $315M in 1985; home of Kirby, Campbell Hausfeld, and World Book.",
    moat: "Diversified industrial and consumer businesses generating high returns on unleveraged tangible capital.",
    url: "https://www.berkshirehathaway.com/subs/sublinks.html"
  },
  {
    id: "sub-benjamin-moore",
    name: "Benjamin Moore & Co.",
    year: 2000,
    sector: "Manufacturing",
    dealNote: "Acquired for ~$1B in cash during the dot-com peak.",
    moat: "Premium architectural coatings distributed through thousands of fiercely loyal independent paint retailers.",
    url: "https://www.benjaminmoore.com/"
  },
  {
    id: "sub-shaw",
    name: "Shaw Industries",
    year: 2001,
    sector: "Manufacturing",
    dealNote: "Acquired 87% initially for ~$2B (now 100%) from founder Bob Shaw.",
    moat: "America's largest carpet and flooring manufacturer with vertical manufacturing scale and dealer reach.",
    url: "https://shawinc.com/"
  },
  {
    id: "sub-johns-manville",
    name: "Johns Manville",
    year: 2001,
    sector: "Manufacturing",
    dealNote: "Acquired for ~$1.8B after asbestos trust cleanly insulated liabilities.",
    moat: "Leading global manufacturer of commercial roofing, building insulation, and engineered fiberglass materials.",
    url: "https://www.jm.com/"
  },
  {
    id: "sub-mitek",
    name: "MiTek Inc.",
    year: 2001,
    sector: "Manufacturing",
    dealNote: "Acquired 90% in 2001 under Gene Toombs; expanded globally through bolt-on deals.",
    moat: "Mission-critical structural connector plates and CAD engineering software embedded in homebuilder workflows.",
    url: "https://www.mitek-us.com/"
  },
  {
    id: "sub-clayton",
    name: "Clayton Homes",
    year: 2003,
    sector: "Manufacturing",
    dealNote: "Acquired for $1.7B after Buffett read founder Jim Clayton's autobiography from a student.",
    moat: "America's largest factory-built & site-built affordable homebuilder backed by Berkshire's low-cost funding.",
    url: "https://www.claytonhomes.com/"
  },
  {
    id: "sub-forest-river",
    name: "Forest River",
    year: 2005,
    sector: "Manufacturing",
    dealNote: "Founder Pete Liegl closed a handshake deal with Buffett in under one week.",
    moat: "Lean, entrepreneurial North American leader across recreational vehicles, cargo trailers, and commercial buses.",
    url: "https://forestriverinc.com/"
  },
  {
    id: "sub-imc",
    name: "IMC / ISCAR Metalworking",
    year: 2006,
    sector: "Manufacturing",
    dealNote: "Berkshire's first major non-U.S. operating acquisition (80% for $4B; 100% in 2013).",
    moat: "Proprietary carbide precision cutting tools with intense R&D cadence and essential global factory demand.",
    url: "https://www.imc-companies.com/"
  },
  {
    id: "sub-marmon",
    name: "Marmon Holdings",
    year: 2007,
    sector: "Manufacturing",
    dealNote: "Acquired from the Pritzker family starting at $4.5B for 60% (100% by 2014).",
    moat: "Federation of 100+ niche industrial businesses spanning rail tank cars, foodservice gear, wire, and medical tech.",
    url: "https://www.marmon.com/"
  },
  {
    id: "sub-lubrizol",
    name: "Lubrizol Corporation",
    year: 2011,
    sector: "Manufacturing",
    dealNote: "Acquired for ~$9B cash; global specialty chemicals leader headquartered in Ohio.",
    moat: "Formulated lubricant additives and specialty polymers with high switching costs and deep OEM certifications.",
    url: "https://www.lubrizol.com/"
  },
  {
    id: "sub-pcc",
    name: "Precision Castparts Corp.",
    year: 2016,
    sector: "Manufacturing",
    dealNote: "Acquired for ~$37B enterprise value — Berkshire's largest industrial acquisition.",
    moat: "Complex investment castings, forgings, and airframe fasteners mission-critical to jet engines and power turbines.",
    url: "https://www.precast.com/"
  },
  {
    id: "sub-oxychem",
    name: "OxyChem",
    year: 2026,
    sector: "Manufacturing",
    dealNote: "Acquisition from Occidental Petroleum completed January 2, 2026 under Greg Abel.",
    moat: "Scale-advantaged North American chlor-alkali, PVC, and basic industrial chemicals producer with durable cash flows.",
    url: "https://www.berkshirehathaway.com/news/2026news.html"
  },
  {
    id: "sub-taylor-morrison",
    name: "Taylor Morrison Home Corp.",
    year: 2026,
    sector: "Manufacturing",
    dealNote: "Acquired for $8.5B cash (completed July 24, 2026), expanding Berkshire's U.S. homebuilding platform.",
    moat: "Top-tier national residential builder serving first-time, move-up, and active-lifestyle buyers across high-growth metros.",
    url: "https://www.berkshirehathaway.com/news/2026news.html"
  },

  // CONSUMER & RETAIL (8)
  {
    id: "sub-sees",
    name: "See's Candies",
    year: 1972,
    sector: "Consumer & Retail",
    dealNote: "Bought for $25M at Charlie Munger's urging — pivot from 'cigar butts' to wonderful businesses.",
    moat: "Unrivaled West Coast gift-box pricing power generating >$2B in cumulative pre-tax profits on minimal capital.",
    url: "https://www.sees.com/"
  },
  {
    id: "sub-nfm",
    name: "Nebraska Furniture Mart",
    year: 1983,
    sector: "Consumer & Retail",
    dealNote: "Acquired 80% from 89-year-old founder Rose Blumkin ('Mrs. B') on a one-page contract.",
    moat: "Massive single-site home furnishings superstores built on 'sell cheap, tell the truth, don't cheat nobody.'",
    url: "https://www.nfm.com/"
  },
  {
    id: "sub-borsheims",
    name: "Borsheims Fine Jewelry",
    year: 1989,
    sector: "Consumer & Retail",
    dealNote: "Acquired 80% from Ike Friedman (Mrs. B's nephew) without an audit or inventory count.",
    moat: "Single-location Omaha destination jeweler pairing enormous inventory with ultra-low operating expenses.",
    url: "https://www.borsheims.com/"
  },
  {
    id: "sub-dq",
    name: "International Dairy Queen",
    year: 1998,
    sector: "Consumer & Retail",
    dealNote: "Acquired for $585M; iconic soft-serve & quick-service franchisor beloved in Omaha.",
    moat: "Capital-light global franchise royalty model across 7,000+ restaurants with nostalgic brand equity.",
    url: "https://www.dairyqueen.com/"
  },
  {
    id: "sub-fruit-of-loom",
    name: "Fruit of the Loom",
    year: 2002,
    sector: "Consumer & Retail",
    dealNote: "Acquired out of bankruptcy for $835M after debt-heavy prior buyout collapsed.",
    moat: "Everyday basic apparel staples (Fruit of the Loom, Russell Athletic, Vanity Fair) with low-cost global manufacturing.",
    url: "https://www.fruit.com/"
  },
  {
    id: "sub-brooks",
    name: "Brooks Running",
    year: 2006,
    sector: "Consumer & Retail",
    dealNote: "Entered via Russell Corp. in 2006; elevated to standalone Berkshire subsidiary in 2012.",
    moat: "Laser focus on performance running biomechanics earning #1 adult performance running share in U.S. specialty retail.",
    url: "https://www.brooksrunning.com/"
  },
  {
    id: "sub-duracell",
    name: "Duracell",
    year: 2016,
    sector: "Consumer & Retail",
    dealNote: "Acquired via tax-efficient swap of Berkshire's legacy Procter & Gamble shares.",
    moat: "Globally recognized Coppertop household battery brand commanding strong retail shelf leadership.",
    url: "https://www.duracell.com/"
  },
  {
    id: "sub-jazwares",
    name: "Jazwares",
    year: 2022,
    sector: "Consumer & Retail",
    dealNote: "Joined Berkshire via the 2022 Alleghany acquisition; creator of Squishmallows.",
    moat: "Fast-moving global toy and licensing powerhouse bridging iconic entertainment IP with high-velocity retail execution.",
    url: "https://www.jazwares.com/"
  },

  // SERVICES & LOGISTICS (7)
  {
    id: "sub-flightsafety",
    name: "FlightSafety International",
    year: 1996,
    sector: "Services & Logistics",
    dealNote: "Acquired for $1.5B from visionary founder Al Ueltschi.",
    moat: "World leader in full-flight simulator training where aviation safety makes cutting corners unthinkable.",
    url: "https://www.flightsafety.com/"
  },
  {
    id: "sub-netjets",
    name: "NetJets",
    year: 1998,
    sector: "Services & Logistics",
    dealNote: "Buffett bought a fractional jet share as a customer in 1995, then bought the whole company for $725M.",
    moat: "Dominant global fractional private aviation fleet with unmatched dispatch reliability and safety standards.",
    url: "https://www.netjets.com/"
  },
  {
    id: "sub-mclane",
    name: "McLane Company",
    year: 2003,
    sector: "Services & Logistics",
    dealNote: "Purchased from Walmart for $1.5B in 2003 on a 2-hour handshake negotiation.",
    moat: "Ultra-efficient $51B-revenue national supply chain distributing groceries & foodservice staples at razor-thin cost.",
    url: "https://www.mclaneco.com/"
  },
  {
    id: "sub-business-wire",
    name: "Business Wire",
    year: 2006,
    sector: "Services & Logistics",
    dealNote: "Founder Lorry Lokey wrote Buffett a direct letter and agreed to a deal within days.",
    moat: "Trusted regulatory press-release and investor-disclosure distribution network with high recurring reliability.",
    url: "https://www.businesswire.com/"
  },
  {
    id: "sub-tti",
    name: "TTI, Inc.",
    year: 2007,
    sector: "Services & Logistics",
    dealNote: "Acquired from founder Paul Andrews (Fort Worth, TX); includes Mouser Electronics.",
    moat: "World's premier specialty distributor of passive, interconnect, and electromechanical electronic components.",
    url: "https://www.tti.com/"
  },
  {
    id: "sub-bh-automotive",
    name: "Berkshire Hathaway Automotive",
    year: 2015,
    sector: "Services & Logistics",
    dealNote: "Acquired Van Tuyl Group (largest privately owned U.S. auto dealer group) in 2015.",
    moat: "80+ high-volume franchised auto dealerships with durable parts, service, and local brand scale.",
    url: "https://www.berkshirehathawayautomotive.com/"
  },
  {
    id: "sub-pilot",
    name: "Pilot Travel Centers",
    year: 2017,
    sector: "Services & Logistics",
    dealNote: "Initial 38.6% stake in 2017; reached 80% in 2023 and 100% ownership in Jan. 2024.",
    moat: "750+ strategic interstate travel centers serving North America's commercial freight corridors.",
    url: "https://pilotflyingj.com/"
  }
];
