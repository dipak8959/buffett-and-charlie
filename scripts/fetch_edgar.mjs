#!/usr/bin/env node
/**
 * SEC EDGAR XBRL CompanyFacts Fetcher & 3-Statement Normalizer
 * Fetches official Annual (10-K) and Quarterly (10-Q) statements from data.sec.gov
 * for 44 iconic US public companies spanning all 18 sectors.
 *
 * Usage: node scripts/fetch_edgar.mjs
 */
import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve(process.cwd(), "data/edgar");
const USER_AGENT = "BuffettMungerArchive educational@buffettmungerarchive.org";

const COMPANIES = [
  // Big Tech & Consumer Ecosystem
  { ticker: "AAPL", cik: "0000320193", name: "Apple Inc.", sector: "Consumer Tech & Ecosystem" },
  { ticker: "GOOGL", cik: "0001652044", name: "Alphabet Inc.", sector: "Digital Platforms & AI" },
  { ticker: "MSFT", cik: "0000789019", name: "Microsoft Corp.", sector: "Enterprise Software & Cloud" },
  { ticker: "AMZN", cik: "0001018724", name: "Amazon.com Inc.", sector: "E-Commerce & Cloud" },
  { ticker: "META", cik: "0001326801", name: "Meta Platforms Inc.", sector: "Digital Advertising" },
  // Semiconductors & Hardware
  { ticker: "NVDA", cik: "0001045810", name: "NVIDIA Corp.", sector: "Semiconductors & AI" },
  { ticker: "AVGO", cik: "0001730168", name: "Broadcom Inc.", sector: "Semiconductors & AI" },
  { ticker: "TXN", cik: "0000097476", name: "Texas Instruments", sector: "Semiconductors & Analog" },
  // Software & SaaS
  { ticker: "ORCL", cik: "0001341439", name: "Oracle Corp.", sector: "Enterprise Software & Cloud" },
  { ticker: "CRM", cik: "0001108524", name: "Salesforce Inc.", sector: "Enterprise SaaS" },
  { ticker: "ADBE", cik: "0000796343", name: "Adobe Inc.", sector: "Creative & Enterprise SaaS" },
  // Retail & Consumer Staples
  { ticker: "COST", cik: "0000909832", name: "Costco Wholesale", sector: "Membership Retail" },
  { ticker: "WMT", cik: "0000104169", name: "Walmart Inc.", sector: "Mass Retail" },
  { ticker: "KO", cik: "0000021344", name: "The Coca-Cola Company", sector: "Consumer Staples & Beverages" },
  { ticker: "PG", cik: "0000080424", name: "Procter & Gamble", sector: "Consumer Staples" },
  { ticker: "HD", cik: "0000354950", name: "The Home Depot", sector: "Specialty Retail" },
  { ticker: "MCD", cik: "0000063908", name: "McDonald's Corp.", sector: "Franchise Restaurants" },
  { ticker: "NKE", cik: "0000320187", name: "NIKE Inc.", sector: "Consumer Brands" },
  // Banking & Credit
  { ticker: "JPM", cik: "0000019617", name: "JPMorgan Chase & Co.", sector: "Banking & Financials", isFinancial: true },
  { ticker: "BAC", cik: "0000070858", name: "Bank of America Corp.", sector: "Banking & Financials", isFinancial: true },
  { ticker: "AXP", cik: "0000004962", name: "American Express Co.", sector: "Payments & Credit", isFinancial: true },
  // Insurance & Conglomerates
  { ticker: "BRK-B", cik: "0001067983", name: "Berkshire Hathaway Inc.", sector: "Insurance & Conglomerate", isFinancial: true },
  { ticker: "PGR", cik: "0000080661", name: "Progressive Corp.", sector: "Property & Casualty Insurance", isFinancial: true },
  { ticker: "CB", cik: "0000896159", name: "Chubb Limited", sector: "Property & Casualty Insurance", isFinancial: true },
  // Payments & Financial Toll-Bridges
  { ticker: "V", cik: "0001403161", name: "Visa Inc.", sector: "Payment Networks" },
  { ticker: "MA", cik: "0001141391", name: "Mastercard Inc.", sector: "Payment Networks" },
  { ticker: "MCO", cik: "0001059556", name: "Moody's Corp.", sector: "Credit Ratings & Data" },
  { ticker: "SPGI", cik: "0000064040", name: "S&P Global Inc.", sector: "Credit Ratings & Data" },
  // Healthcare & Pharma
  { ticker: "LLY", cik: "0000059478", name: "Eli Lilly & Co.", sector: "Pharmaceuticals & Biotech" },
  { ticker: "JNJ", cik: "0000200406", name: "Johnson & Johnson", sector: "Healthcare & MedTech" },
  { ticker: "UNH", cik: "0000731766", name: "UnitedHealth Group", sector: "Managed Healthcare" },
  // Energy & Commodities
  { ticker: "XOM", cik: "0000034088", name: "Exxon Mobil Corp.", sector: "Integrated Energy" },
  { ticker: "CVX", cik: "0000093410", name: "Chevron Corp.", sector: "Integrated Energy" },
  { ticker: "OXY", cik: "0000797468", name: "Occidental Petroleum", sector: "Oil & Gas E&P" },
  // Railroads & Logistics
  { ticker: "UNP", cik: "0000100885", name: "Union Pacific Corp.", sector: "Class I Railroads" },
  { ticker: "UPS", cik: "0001090727", name: "United Parcel Service", sector: "Logistics & Parcel" },
  // Industrials & Aerospace
  { ticker: "CAT", cik: "0000018230", name: "Caterpillar Inc.", sector: "Heavy Industrials" },
  { ticker: "DE", cik: "0000315189", name: "Deere & Company", sector: "Agricultural Machinery" },
  { ticker: "GE", cik: "0000040545", name: "GE Aerospace", sector: "Aerospace & Defense" },
  // Utilities & REITs
  { ticker: "NEE", cik: "0000753308", name: "NextEra Energy Inc.", sector: "Utilities & Renewables" },
  { ticker: "PLD", cik: "0001045609", name: "Prologis Inc.", sector: "Industrial REITs" },
  { ticker: "AMT", cik: "0001053507", name: "American Tower Corp.", sector: "Telecom Tower REITs" },
  // Telecom & Media
  { ticker: "NFLX", cik: "0001065280", name: "Netflix Inc.", sector: "Streaming & Media" },
  { ticker: "DIS", cik: "0001744489", name: "The Walt Disney Co.", sector: "Media & Entertainment" }
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function daysBetween(start, end) {
  if (!start || !end) return 0;
  return Math.round((new Date(end) - new Date(start)) / 86400000);
}

function toM(val) {
  return Math.round(Number(val) / 1e6);
}

function getFactList(usGaap, tags, unit = "USD") {
  const out = [];
  for (const tag of tags) {
    const node = usGaap[tag];
    if (!node || !node.units || !node.units[unit]) continue;
    for (const item of node.units[unit]) {
      out.push({ ...item, _tag: tag });
    }
  }
  return out;
}

function pickDuration(usGaap, tags, targetEnd, minDays, maxDays, forms, unit = "USD") {
  const list = getFactList(usGaap, tags, unit);
  const targetTs = new Date(targetEnd).getTime();
  // Prefer earlier tags in the priority list when multiple tags match same period
  for (const tag of tags) {
    const matches = list
      .filter((x) => {
        if (x._tag !== tag) return false;
        if (forms && !forms.includes(x.form)) return false;
        if (!x.start || !x.end) return false;
        const d = daysBetween(x.start, x.end);
        if (d < minDays || d > maxDays) return false;
        const diffDays = Math.abs((new Date(x.end).getTime() - targetTs) / 86400000);
        return diffDays <= 14;
      })
      .sort((a, b) => new Date(b.filed) - new Date(a.filed));
    if (matches.length) return matches[0].val;
  }
  return null;
}

function pickInstant(usGaap, tags, targetEnd, forms, unit = "USD") {
  const list = getFactList(usGaap, tags, unit);
  const targetTs = new Date(targetEnd).getTime();
  for (const tag of tags) {
    const matches = list
      .filter((x) => {
        if (x._tag !== tag) return false;
        if (forms && !forms.includes(x.form)) return false;
        if (!x.end) return false;
        const diffDays = Math.abs((new Date(x.end).getTime() - targetTs) / 86400000);
        return diffDays <= 14;
      })
      .sort((a, b) => new Date(b.filed) - new Date(a.filed));
    if (matches.length) return matches[0].val;
  }
  return null;
}

function findLatestAnchors(usGaap) {
  const niTags = ["NetIncomeLoss", "ProfitLoss", "NetIncomeLossAvailableToCommonStockholdersBasic"];
  const allNi = getFactList(usGaap, niTags, "USD");

  // Annual 10-K anchors (duration 330-385 days)
  const annuals = allNi
    .filter((x) => x.form === "10-K" && x.start && x.end && daysBetween(x.start, x.end) >= 330 && daysBetween(x.start, x.end) <= 385)
    .sort((a, b) => new Date(b.end) - new Date(a.end));
  const annualEnd = annuals[0]?.end || null;
  const annualPriorEnd = annuals.find((x) => annualEnd && daysBetween(x.end, annualEnd) >= 330 && daysBetween(x.end, annualEnd) <= 400)?.end || null;

  // Quarterly 10-Q anchors (duration 70-115 days)
  const quarters = allNi
    .filter((x) => x.form === "10-Q" && x.start && x.end && daysBetween(x.start, x.end) >= 70 && daysBetween(x.start, x.end) <= 115)
    .sort((a, b) => new Date(b.end) - new Date(a.end));
  const qEnd = quarters[0]?.end || null;
  const qPriorEnd = quarters.find((x) => qEnd && daysBetween(x.end, qEnd) >= 330 && daysBetween(x.end, qEnd) <= 400)?.end || null;

  // For quarterly cash flow, SEC 10-Qs often report YTD (3m, 6m, or 9m). Detect the exact duration of qEnd's cash flow!
  const cfoTags = ["NetCashProvidedByUsedInOperatingActivities", "NetCashProvidedByUsedInOperatingActivitiesContinuingOperations"];
  const qCfoMatches = getFactList(usGaap, cfoTags, "USD")
    .filter((x) => x.form === "10-Q" && x.start && x.end && qEnd && Math.abs(daysBetween(x.end, qEnd)) <= 14)
    .sort((a, b) => daysBetween(a.start, a.end) - daysBetween(b.start, b.end));
  const qCfDays = qCfoMatches[0] ? daysBetween(qCfoMatches[0].start, qCfoMatches[0].end) : 90;

  return { annualEnd, annualPriorEnd, qEnd, qPriorEnd, qCfDays };
}

function fmtDateShort(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00Z");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

function buildPeriod(usGaap, meta, mode, currEnd, priorEnd, bsPriorEnd, minDays, maxDays, cfMinDays, cfMaxDays, forms) {
  const dur = (tags, end, unit = "USD", minD = minDays, maxD = maxDays) =>
    end ? pickDuration(usGaap, tags, end, minD, maxD, forms, unit) : null;
  const inst = (tags, end, unit = "USD") =>
    end ? pickInstant(usGaap, tags, end, ["10-K", "10-Q"], unit) : null;

  const REV_TAGS = [
    "RevenueFromContractWithCustomerExcludingAssessedTax",
    "Revenues",
    "SalesRevenueNet",
    "RevenueFromContractWithCustomerIncludingAssessedTax",
    "RevenuesNetOfInterestExpense",
    "RegulatedAndUnregulatedOperatingRevenue",
    "OperatingRevenues"
  ];
  const COGS_TAGS = [
    "CostOfGoodsAndServicesSold",
    "CostOfRevenue",
    "CostOfGoodsAndServiceExcludingDepreciationDepletionAndAmortization",
    "CostOfGoodsSold",
    "BenefitsLossesAndExpenses"
  ];
  const GP_TAGS = ["GrossProfit"];
  const RD_TAGS = ["ResearchAndDevelopmentExpense", "ResearchAndDevelopmentExpenseExcludingAcquiredInProcessCost"];
  const SGA_TAGS = ["SellingGeneralAndAdministrativeExpense", "GeneralAndAdministrativeExpense", "NoninterestExpense"];
  const EBIT_TAGS = ["OperatingIncomeLoss", "IncomeLossFromContinuingOperationsBeforeIncomeTaxesExtraordinaryItemsNoncontrollingInterest"];
  const INT_TAGS = ["InterestExpense", "InterestExpenseDebt", "InterestAndDebtExpense"];
  const EBT_TAGS = ["IncomeLossFromContinuingOperationsBeforeIncomeTaxesExtraordinaryItemsNoncontrollingInterest", "IncomeLossFromContinuingOperationsBeforeIncomeTaxesMinorityInterestAndIncomeLossFromEquityMethodInvestments"];
  const TAX_TAGS = ["IncomeTaxExpenseBenefit"];
  const NI_TAGS = ["NetIncomeLoss", "ProfitLoss", "NetIncomeLossAvailableToCommonStockholdersBasic"];
  const EPS_TAGS = ["EarningsPerShareDiluted", "EarningsPerShareBasic"];
  const SHARES_TAGS = ["WeightedAverageNumberOfDilutedSharesOutstanding", "WeightedAverageNumberOfSharesOutstandingBasic"];

  const revC = dur(REV_TAGS, currEnd);
  const revP = dur(REV_TAGS, priorEnd);
  const cogsC = dur(COGS_TAGS, currEnd);
  const cogsP = dur(COGS_TAGS, priorEnd);
  let gpC = dur(GP_TAGS, currEnd);
  let gpP = dur(GP_TAGS, priorEnd);
  if (gpC === null && revC !== null && cogsC !== null) gpC = revC - cogsC;
  if (gpP === null && revP !== null && cogsP !== null) gpP = revP - cogsP;
  const rdC = dur(RD_TAGS, currEnd);
  const rdP = dur(RD_TAGS, priorEnd);
  const sgaC = dur(SGA_TAGS, currEnd);
  const sgaP = dur(SGA_TAGS, priorEnd);
  const ebitC = dur(EBIT_TAGS, currEnd);
  const ebitP = dur(EBIT_TAGS, priorEnd);
  const intC = dur(INT_TAGS, currEnd);
  const intP = dur(INT_TAGS, priorEnd);
  const ebtC = dur(EBT_TAGS, currEnd);
  const ebtP = dur(EBT_TAGS, priorEnd);
  const taxC = dur(TAX_TAGS, currEnd);
  const taxP = dur(TAX_TAGS, priorEnd);
  const niC = dur(NI_TAGS, currEnd);
  const niP = dur(NI_TAGS, priorEnd);
  const epsC = dur(EPS_TAGS, currEnd, "USD/shares");
  const epsP = dur(EPS_TAGS, priorEnd, "USD/shares");
  const shC = dur(SHARES_TAGS, currEnd, "shares");
  const shP = dur(SHARES_TAGS, priorEnd, "shares");

  const incLines = [];
  if (revC !== null) incLines.push({ concept: "revTotal", label: "Total Revenues", curr: toM(revC), prior: revP !== null ? toM(revP) : null, kind: "total" });
  if (cogsC !== null && !meta.isFinancial) incLines.push({ concept: "cogsTotal", label: "Cost of Revenues / Sales", curr: -Math.abs(toM(cogsC)), prior: cogsP !== null ? -Math.abs(toM(cogsP)) : null, kind: "minus" });
  if (gpC !== null && !meta.isFinancial) incLines.push({ concept: "grossProfit", label: "Gross Profit", curr: toM(gpC), prior: gpP !== null ? toM(gpP) : null, kind: "subtotal" });
  if (rdC !== null) incLines.push({ concept: "rd", label: "Research & Development (R&D)", curr: -Math.abs(toM(rdC)), prior: rdP !== null ? -Math.abs(toM(rdP)) : null, kind: "minus" });
  if (sgaC !== null) incLines.push({ concept: "sga", label: meta.isFinancial ? "Non-Interest / Operating Expenses" : "Selling, General & Administrative", curr: -Math.abs(toM(sgaC)), prior: sgaP !== null ? -Math.abs(toM(sgaP)) : null, kind: "minus" });
  if (ebitC !== null && ebitC !== ebtC) incLines.push({ concept: "ebit", label: "Operating Income (EBIT)", curr: toM(ebitC), prior: ebitP !== null ? toM(ebitP) : null, kind: "subtotal" });
  if (intC !== null && !meta.isFinancial) incLines.push({ concept: "intExp", label: "Interest Expense", curr: -Math.abs(toM(intC)), prior: intP !== null ? -Math.abs(toM(intP)) : null, kind: "minus" });
  if (ebtC !== null) incLines.push({ concept: "ebt", label: "Income Before Income Taxes", curr: toM(ebtC), prior: ebtP !== null ? toM(ebtP) : null, kind: "subtotal" });
  if (taxC !== null) incLines.push({ concept: "tax", label: "Provision for Income Taxes", curr: -toM(taxC), prior: taxP !== null ? -toM(taxP) : null, kind: "minus" });
  if (niC !== null) incLines.push({ concept: "ni", label: "Net Income", curr: toM(niC), prior: niP !== null ? toM(niP) : null, kind: "final" });
  if (epsC !== null) incLines.push({ concept: "epsDiluted", label: "Diluted Earnings Per Share ($)", curr: Number(epsC.toFixed(2)), prior: epsP !== null ? Number(epsP.toFixed(2)) : null, kind: "perShare" });
  if (shC !== null) incLines.push({ concept: "sharesDiluted", label: "Diluted Shares Outstanding (M)", curr: Number((shC / 1e6).toFixed(1)), prior: shP !== null ? Number((shP / 1e6).toFixed(1)) : null, kind: "shares" });

  const revM = revC !== null ? toM(revC) : 1;
  const cogsPct = cogsC !== null && revC ? Math.max(0, Math.min(95, (Math.abs(cogsC) / revC) * 100)) : 0;
  const taxPct = taxC !== null && revC ? Math.max(0, Math.min(35, (Math.max(0, taxC) / revC) * 100)) : 0;
  const netPct = niC !== null && revC ? Math.max(0, Math.min(80, (Math.max(0, niC) / revC) * 100)) : 0;
  const opexPct = Math.max(0, 100 - cogsPct - taxPct - netPct);

  // ── BALANCE SHEET ──
  const cashC = inst(["CashAndCashEquivalentsAtCarryingValue", "CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents", "CashAndDueFromBanks", "Cash"], currEnd);
  const cashP = inst(["CashAndCashEquivalentsAtCarryingValue", "CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents", "CashAndDueFromBanks", "Cash"], bsPriorEnd);
  const mktC = inst(["MarketableSecuritiesCurrent", "ShortTermInvestments", "AvailableForSaleSecuritiesDebtSecuritiesCurrent"], currEnd) || 0;
  const mktP = inst(["MarketableSecuritiesCurrent", "ShortTermInvestments", "AvailableForSaleSecuritiesDebtSecuritiesCurrent"], bsPriorEnd) || 0;
  const arC = inst(["AccountsReceivableNetCurrent", "ReceivablesNetCurrent", "AccountsAndNotesReceivableNet"], currEnd);
  const arP = inst(["AccountsReceivableNetCurrent", "ReceivablesNetCurrent", "AccountsAndNotesReceivableNet"], bsPriorEnd);
  const invC = inst(["InventoryNet", "InventoryFinishedGoodsNetOfReserves"], currEnd);
  const invP = inst(["InventoryNet", "InventoryFinishedGoodsNetOfReserves"], bsPriorEnd);
  const caC = inst(["AssetsCurrent"], currEnd);
  const caP = inst(["AssetsCurrent"], bsPriorEnd);
  const ppeC = inst(["PropertyPlantAndEquipmentNet", "PropertyPlantAndEquipmentAndFinanceLeaseRightOfUseAssetAfterAccumulatedDepreciationAndAmortization"], currEnd);
  const ppeP = inst(["PropertyPlantAndEquipmentNet", "PropertyPlantAndEquipmentAndFinanceLeaseRightOfUseAssetAfterAccumulatedDepreciationAndAmortization"], bsPriorEnd);
  const gwC = inst(["Goodwill"], currEnd);
  const gwP = inst(["Goodwill"], bsPriorEnd);
  const totAC = inst(["Assets"], currEnd);
  const totAP = inst(["Assets"], bsPriorEnd);

  const apC = inst(["AccountsPayableCurrent", "AccountsPayableAndAccruedLiabilitiesCurrent"], currEnd);
  const apP = inst(["AccountsPayableCurrent", "AccountsPayableAndAccruedLiabilitiesCurrent"], bsPriorEnd);
  const defC = inst(["ContractWithCustomerLiabilityCurrent", "DeferredRevenueCurrent"], currEnd);
  const defP = inst(["ContractWithCustomerLiabilityCurrent", "DeferredRevenueCurrent"], bsPriorEnd);
  const stDebtC = inst(["ShortTermBorrowings", "LongTermDebtCurrent", "DebtCurrent", "CommercialPaper"], currEnd);
  const stDebtP = inst(["ShortTermBorrowings", "LongTermDebtCurrent", "DebtCurrent", "CommercialPaper"], bsPriorEnd);
  const clC = inst(["LiabilitiesCurrent"], currEnd);
  const clP = inst(["LiabilitiesCurrent"], bsPriorEnd);
  const ltDebtC = inst(["LongTermDebtNoncurrent", "LongTermDebt", "LongTermDebtAndCapitalLeaseObligations"], currEnd);
  const ltDebtP = inst(["LongTermDebtNoncurrent", "LongTermDebt", "LongTermDebtAndCapitalLeaseObligations"], bsPriorEnd);
  const totEqC = inst(["StockholdersEquity", "StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest"], currEnd);
  const totEqP = inst(["StockholdersEquity", "StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest"], bsPriorEnd);
  let totLC = inst(["Liabilities"], currEnd);
  let totLP = inst(["Liabilities"], bsPriorEnd);
  if (totLC === null && totAC !== null && totEqC !== null) totLC = totAC - totEqC;
  if (totLP === null && totAP !== null && totEqP !== null) totLP = totAP - totEqP;
  const reC = inst(["RetainedEarningsAccumulatedDeficit"], currEnd);
  const reP = inst(["RetainedEarningsAccumulatedDeficit"], bsPriorEnd);
  const aociC = inst(["AccumulatedOtherComprehensiveIncomeLossNetOfTax"], currEnd);
  const aociP = inst(["AccumulatedOtherComprehensiveIncomeLossNetOfTax"], bsPriorEnd);
  const treasC = inst(["TreasuryStockValue", "TreasuryStockCommonValue"], currEnd);
  const treasP = inst(["TreasuryStockValue", "TreasuryStockCommonValue"], bsPriorEnd);

  const bsAssets = [];
  if (cashC !== null) bsAssets.push({ concept: "cash", label: "Cash & Cash Equivalents", curr: toM(cashC), prior: cashP !== null ? toM(cashP) : null, group: "Current Assets" });
  if (mktC) bsAssets.push({ concept: "mktSecCurr", label: "Short-Term Investments / Securities", curr: toM(mktC), prior: toM(mktP), group: "Current Assets" });
  if (arC !== null) bsAssets.push({ concept: "ar", label: "Accounts Receivable, Net", curr: toM(arC), prior: arP !== null ? toM(arP) : null, group: "Current Assets" });
  if (invC !== null) bsAssets.push({ concept: "inv", label: "Inventories", curr: toM(invC), prior: invP !== null ? toM(invP) : null, group: "Current Assets" });
  if (caC !== null) bsAssets.push({ concept: "totCurrAsset", label: "Total Current Assets", curr: toM(caC), prior: caP !== null ? toM(caP) : null, group: "Current Assets", kind: "subtotal" });
  if (ppeC !== null) bsAssets.push({ concept: "ppe", label: "Property, Plant & Equipment, Net", curr: toM(ppeC), prior: ppeP !== null ? toM(ppeP) : null, group: "Non-Current Assets" });
  if (gwC !== null) bsAssets.push({ concept: "goodwill", label: "Goodwill", curr: toM(gwC), prior: gwP !== null ? toM(gwP) : null, group: "Non-Current Assets" });
  if (totAC !== null) bsAssets.push({ concept: "totAssets", label: "TOTAL ASSETS", curr: toM(totAC), prior: totAP !== null ? toM(totAP) : null, group: "Total", kind: "total" });

  const bsClaims = [];
  if (apC !== null) bsClaims.push({ concept: "ap", label: "Accounts Payable", curr: toM(apC), prior: apP !== null ? toM(apP) : null, group: "Current Liabilities" });
  if (defC !== null) bsClaims.push({ concept: "defRev", label: "Deferred Revenue (Customer Float)", curr: toM(defC), prior: defP !== null ? toM(defP) : null, group: "Current Liabilities" });
  if (stDebtC !== null) bsClaims.push({ concept: "shortDebt", label: "Short-Term / Current Debt", curr: toM(stDebtC), prior: stDebtP !== null ? toM(stDebtP) : null, group: "Current Liabilities" });
  if (clC !== null) bsClaims.push({ concept: "totCurrLiab", label: "Total Current Liabilities", curr: toM(clC), prior: clP !== null ? toM(clP) : null, group: "Current Liabilities", kind: "subtotal" });
  if (ltDebtC !== null) bsClaims.push({ concept: "ltDebt", label: "Long-Term Debt", curr: toM(ltDebtC), prior: ltDebtP !== null ? toM(ltDebtP) : null, group: "Non-Current Liabilities" });
  if (totLC !== null) bsClaims.push({ concept: "totLiab", label: "TOTAL LIABILITIES", curr: toM(totLC), prior: totLP !== null ? toM(totLP) : null, group: "Total Liabilities", kind: "subtotal" });
  if (reC !== null) bsClaims.push({ concept: "retainedEarnings", label: "Retained Earnings / (Deficit)", curr: toM(reC), prior: reP !== null ? toM(reP) : null, group: "Shareholders' Equity" });
  if (aociC !== null) bsClaims.push({ concept: "aoci", label: "Accumulated Other Comprehensive Income", curr: toM(aociC), prior: aociP !== null ? toM(aociP) : null, group: "Shareholders' Equity" });
  if (treasC !== null) bsClaims.push({ concept: "treasuryStock", label: "Treasury Stock", curr: -Math.abs(toM(treasC)), prior: treasP !== null ? -Math.abs(toM(treasP)) : null, group: "Shareholders' Equity" });
  if (totEqC !== null) bsClaims.push({ concept: "totEquity", label: "TOTAL SHAREHOLDERS' EQUITY", curr: toM(totEqC), prior: totEqP !== null ? toM(totEqP) : null, group: "Shareholders' Equity", kind: "subtotal" });
  if (totAC !== null) bsClaims.push({ concept: "totLiabEq", label: "TOTAL LIABILITIES & EQUITY", curr: toM(totAC), prior: totAP !== null ? toM(totAP) : null, group: "Total", kind: "total" });

  // ── CASH FLOW STATEMENT ──
  const cfDur = (tags, end) => dur(tags, end, "USD", cfMinDays, cfMaxDays);
  const cfNiC = cfDur(["NetIncomeLoss", "ProfitLoss"], currEnd);
  const cfNiP = cfDur(["NetIncomeLoss", "ProfitLoss"], priorEnd);
  const cfDaC = cfDur(["DepreciationDepletionAndAmortization", "DepreciationAndAmortization", "Depreciation"], currEnd);
  const cfDaP = cfDur(["DepreciationDepletionAndAmortization", "DepreciationAndAmortization", "Depreciation"], priorEnd);
  const cfSbcC = cfDur(["ShareBasedCompensation", "AllocatedShareBasedCompensationExpense"], currEnd);
  const cfSbcP = cfDur(["ShareBasedCompensation", "AllocatedShareBasedCompensationExpense"], priorEnd);
  const cfCfoC = cfDur(["NetCashProvidedByUsedInOperatingActivities", "NetCashProvidedByUsedInOperatingActivitiesContinuingOperations"], currEnd);
  const cfCfoP = cfDur(["NetCashProvidedByUsedInOperatingActivities", "NetCashProvidedByUsedInOperatingActivitiesContinuingOperations"], priorEnd);
  const cfCapexC = cfDur(["PaymentsToAcquirePropertyPlantAndEquipment", "PaymentsToAcquireProductiveAssets", "CapitalExpendituresIncurredButNotYetPaid"], currEnd);
  const cfCapexP = cfDur(["PaymentsToAcquirePropertyPlantAndEquipment", "PaymentsToAcquireProductiveAssets", "CapitalExpendituresIncurredButNotYetPaid"], priorEnd);
  const cfCfiC = cfDur(["NetCashProvidedByUsedInInvestingActivities", "NetCashProvidedByUsedInInvestingActivitiesContinuingOperations"], currEnd);
  const cfCfiP = cfDur(["NetCashProvidedByUsedInInvestingActivities", "NetCashProvidedByUsedInInvestingActivitiesContinuingOperations"], priorEnd);
  const cfBuyC = cfDur(["PaymentsForRepurchaseOfCommonStock"], currEnd);
  const cfBuyP = cfDur(["PaymentsForRepurchaseOfCommonStock"], priorEnd);
  const cfDivC = cfDur(["PaymentsOfDividends", "PaymentsOfDividendsCommonStock"], currEnd);
  const cfDivP = cfDur(["PaymentsOfDividends", "PaymentsOfDividendsCommonStock"], priorEnd);
  const cfCffC = cfDur(["NetCashProvidedByUsedInFinancingActivities", "NetCashProvidedByUsedInFinancingActivitiesContinuingOperations"], currEnd);
  const cfCffP = cfDur(["NetCashProvidedByUsedInFinancingActivities", "NetCashProvidedByUsedInFinancingActivitiesContinuingOperations"], priorEnd);
  const cfFxC = cfDur(["EffectOfExchangeRateOnCashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents", "EffectOfExchangeRateOnCashAndCashEquivalents"], currEnd) || 0;
  const cfFxP = cfDur(["EffectOfExchangeRateOnCashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents", "EffectOfExchangeRateOnCashAndCashEquivalents"], priorEnd) || 0;

  const cfEndCashM = cashC !== null ? toM(cashC) : 0;
  const cfoM = cfCfoC !== null ? toM(cfCfoC) : 0;
  const cfiM = cfCfiC !== null ? toM(cfCfiC) : 0;
  const cffM = cfCffC !== null ? toM(cfCffC) : 0;
  const fxM = toM(cfFxC);
  const netChgM = cfoM + cfiM + cffM + fxM;
  const cfBegCashM = cfEndCashM - netChgM;

  const cfLines = [];
  if (cfNiC !== null) cfLines.push({ concept: "cfNi", label: "Net Income (Start)", curr: toM(cfNiC), prior: cfNiP !== null ? toM(cfNiP) : null, bucket: "Operating Activities (The Engine)", kind: "start" });
  if (cfDaC !== null) cfLines.push({ concept: "cfDa", label: "+ Depreciation & Amortization", curr: Math.abs(toM(cfDaC)), prior: cfDaP !== null ? Math.abs(toM(cfDaP)) : null, bucket: "Operating Activities (The Engine)", kind: "plus" });
  if (cfSbcC !== null) cfLines.push({ concept: "cfSbc", label: "+ Stock-Based Compensation", curr: Math.abs(toM(cfSbcC)), prior: cfSbcP !== null ? Math.abs(toM(cfSbcP)) : null, bucket: "Operating Activities (The Engine)", kind: "warn" });
  cfLines.push({ concept: "cfCfo", label: "= Cash Flow from Operations (CFO)", curr: cfoM, prior: cfCfoP !== null ? toM(cfCfoP) : null, bucket: "Operating Activities (The Engine)", kind: "subtotal" });
  if (cfCapexC !== null) cfLines.push({ concept: "cfCapex", label: "− Capital Expenditures (CapEx)", curr: -Math.abs(toM(cfCapexC)), prior: cfCapexP !== null ? -Math.abs(toM(cfCapexP)) : null, bucket: "Investing Activities (Reinvestment)", kind: "minus" });
  cfLines.push({ concept: "cfCfi", label: "= Cash Flow from Investing (CFI)", curr: cfiM, prior: cfCfiP !== null ? toM(cfCfiP) : null, bucket: "Investing Activities (Reinvestment)", kind: "subtotal" });
  if (cfBuyC !== null) cfLines.push({ concept: "cfBuybacks", label: "− Share Repurchases (Buybacks)", curr: -Math.abs(toM(cfBuyC)), prior: cfBuyP !== null ? -Math.abs(toM(cfBuyP)) : null, bucket: "Financing Activities (Bankers & Owners)", kind: "minus" });
  if (cfDivC !== null) cfLines.push({ concept: "cfDividends", label: "− Cash Dividends Paid", curr: -Math.abs(toM(cfDivC)), prior: cfDivP !== null ? -Math.abs(toM(cfDivP)) : null, bucket: "Financing Activities (Bankers & Owners)", kind: "minus" });
  cfLines.push({ concept: "cfCff", label: "= Cash Flow from Financing (CFF)", curr: cffM, prior: cfCffP !== null ? toM(cfCffP) : null, bucket: "Financing Activities (Bankers & Owners)", kind: "subtotal" });
  if (fxM !== 0) cfLines.push({ concept: "cfFx", label: "± Foreign Exchange Effect on Cash", curr: fxM, prior: toM(cfFxP), bucket: "Cash Tie-Out", kind: "item" });
  cfLines.push({ concept: "cfNetChg", label: "Net Change in Cash", curr: netChgM, prior: null, bucket: "Cash Tie-Out", kind: "item" });
  cfLines.push({ concept: "cfBegCash", label: "Beginning Cash (Implied)", curr: cfBegCashM, prior: null, bucket: "Cash Tie-Out", kind: "item" });
  cfLines.push({ concept: "cfEndCash", label: "= Ending Cash & Equivalents", curr: cfEndCashM, prior: cashP !== null ? toM(cashP) : null, bucket: "Cash Tie-Out", kind: "final" });

  const yrCurr = currEnd ? currEnd.slice(0, 4) : "";
  const yrPrior = priorEnd ? priorEnd.slice(0, 4) : "";
  const isQ = mode === "quarterly";
  const cfSpanNote = isQ && cfMaxDays > 120 ? ` (Note: SEC 10-Q Cash Flows are reported YTD ~${Math.round(cfMaxDays / 30)}M)` : "";

  return {
    label: isQ ? `Quarterly · 10-Q (${fmtDateShort(currEnd)})` : `Annual · FY${yrCurr} (10-K)`,
    shortLabel: isQ ? `10-Q ${fmtDateShort(currEnd)}` : `FY${yrCurr} Annual`,
    currCol: isQ ? `Q Ended ${currEnd.slice(0, 7)}` : `FY${yrCurr}`,
    priorCol: priorEnd ? (isQ ? `Prior ${priorEnd.slice(0, 7)}` : `FY${yrPrior}`) : "Prior",
    asOf: `${isQ ? "Quarter" : "Fiscal Year"} Ended ${fmtDateShort(currEnd)}${priorEnd ? ` (vs. ${fmtDateShort(priorEnd)})` : ""}`,
    secFilingUrl: `https://www.sec.gov/edgar/browse/?CIK=${meta.cik}`,
    periodNote: `Official SEC EDGAR XBRL ${isQ ? "10-Q quarterly" : "10-K annual"} filing for ${meta.name} (${meta.sector}).${cfSpanNote} Every line maps directly to the Plain-English Master Decoder.`,
    income: {
      revenue: revM,
      dollarSplit: { cogs: Number(cogsPct.toFixed(1)), opex: Number(opexPct.toFixed(1)), tax: Number(taxPct.toFixed(1)), net: Number(netPct.toFixed(1)) },
      segments: [],
      lines: incLines
    },
    balance: {
      asOfCurr: fmtDateShort(currEnd),
      asOfPrior: fmtDateShort(bsPriorEnd || priorEnd),
      totalAssets: totAC !== null ? toM(totAC) : 0,
      totalLiab: totLC !== null ? toM(totLC) : 0,
      totalEquity: totEqC !== null ? toM(totEqC) : 0,
      cashAndSec: toM((cashC || 0) + (mktC || 0)),
      totalDebt: toM((stDebtC || 0) + (ltDebtC || 0)),
      currAssets: caC !== null ? toM(caC) : 0,
      currLiab: clC !== null ? toM(clC) : 0,
      assets: bsAssets,
      claims: bsClaims
    },
    cashflow: {
      begCash: cfBegCashM,
      cfo: cfoM,
      cfi: cfiM,
      cff: cffM,
      fx: fxM,
      endCash: cfEndCashM,
      bsCashMatch: cfEndCashM,
      capex: cfCapexC !== null ? Math.abs(toM(cfCapexC)) : 0,
      sbc: cfSbcC !== null ? Math.abs(toM(cfSbcC)) : 0,
      buybacks: cfBuyC !== null ? Math.abs(toM(cfBuyC)) : 0,
      dividends: cfDivC !== null ? Math.abs(toM(cfDivC)) : 0,
      netIncome: cfNiC !== null ? toM(cfNiC) : (niC !== null ? toM(niC) : 0),
      lines: cfLines
    }
  };
}

async function fetchCompany(meta) {
  const url = `https://data.sec.gov/api/xbrl/companyfacts/CIK${meta.cik}.json`;
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT, Accept: "application/json" } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${meta.ticker}`);
  const data = await res.json();
  const usGaap = (data.facts && data.facts["us-gaap"]) || {};
  const { annualEnd, annualPriorEnd, qEnd, qPriorEnd, qCfDays } = findLatestAnchors(usGaap);
  if (!annualEnd) throw new Error(`No 10-K anchor found for ${meta.ticker}`);

  const periods = {
    annual: buildPeriod(usGaap, meta, "annual", annualEnd, annualPriorEnd, annualPriorEnd, 330, 385, 330, 385, ["10-K"])
  };
  if (qEnd) {
    const cfMin = Math.max(70, qCfDays - 15);
    const cfMax = qCfDays + 15;
    periods.quarterly = buildPeriod(usGaap, meta, "quarterly", qEnd, qPriorEnd, annualEnd, 70, 115, cfMin, cfMax, ["10-Q"]);
  } else {
    periods.quarterly = periods.annual;
  }

  return {
    id: meta.ticker.toLowerCase(),
    ticker: meta.ticker,
    cik: meta.cik,
    name: data.entityName || meta.name,
    archetype: meta.sector,
    isFinancial: Boolean(meta.isFinancial),
    source: "sec-edgar-xbrl",
    secUrl: `https://www.sec.gov/edgar/browse/?CIK=${meta.cik}`,
    fetchedAt: new Date().toISOString().slice(0, 10),
    periods
  };
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const index = [];
  const failed = [];

  for (const meta of COMPANIES) {
    try {
      const company = await fetchCompany(meta);
      const outPath = path.join(OUT_DIR, `${meta.ticker}.json`);
      fs.writeFileSync(outPath, JSON.stringify(company));
      index.push({
        id: company.id,
        ticker: company.ticker,
        cik: company.cik,
        name: meta.name,
        sector: meta.sector,
        annualEnd: company.periods.annual.shortLabel,
        quarterlyEnd: company.periods.quarterly.shortLabel
      });
      console.log(`✓ ${meta.ticker.padEnd(6)} | ${meta.name.padEnd(26)} | ${company.periods.annual.shortLabel} | ${company.periods.quarterly.shortLabel}`);
    } catch (err) {
      failed.push({ ticker: meta.ticker, error: err.message });
      console.error(`✗ ${meta.ticker}: ${err.message}`);
    }
    await sleep(140); // Respect SEC EDGAR fair-access <= 10 req/sec limit
  }

  fs.writeFileSync(
    path.join(OUT_DIR, "index.json"),
    JSON.stringify({ updatedAt: new Date().toISOString().slice(0, 10), count: index.length, companies: index }, null, 2)
  );
  console.log(`\nDone: ${index.length} fetched, ${failed.length} failed.`);
  if (failed.length) {
    console.log("Failures:", failed);
  }
}

main();
