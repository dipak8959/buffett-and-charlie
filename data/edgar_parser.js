/* ==========================================================================
   Universal Browser-Side SEC EDGAR XBRL → 3-Statement Parser (v31)
   Used when fetching ANY of ~10,000 US public companies live via a user's
   free Cloudflare Worker CORS proxy, plus copy-paste Worker template.
   ========================================================================== */
window.ARCHIVE_EDGAR_PARSER = (function () {
  function daysBetween(start, end) {
    if (!start || !end) return 0;
    return Math.round((new Date(end) - new Date(start)) / 86400000);
  }

  function toM(val) {
    return Math.round(Number(val) / 1e6);
  }

  function fmtDateShort(iso) {
    if (!iso) return "";
    const d = new Date(iso + "T00:00:00Z");
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
  }

  function getFactList(usGaap, tags, unit = "USD") {
    const out = [];
    for (const tag of tags) {
      const node = usGaap[tag];
      if (!node || !node.units || !node.units[unit]) continue;
      for (const item of node.units[unit]) out.push({ ...item, _tag: tag });
    }
    return out;
  }

  function pickDuration(usGaap, tags, targetEnd, minDays, maxDays, forms, unit = "USD") {
    const list = getFactList(usGaap, tags, unit);
    const targetTs = new Date(targetEnd).getTime();
    for (const tag of tags) {
      const matches = list
        .filter((x) => {
          if (x._tag !== tag) return false;
          if (forms && !forms.includes(x.form)) return false;
          if (!x.start || !x.end) return false;
          const d = daysBetween(x.start, x.end);
          if (d < minDays || d > maxDays) return false;
          return Math.abs((new Date(x.end).getTime() - targetTs) / 86400000) <= 14;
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
          return Math.abs((new Date(x.end).getTime() - targetTs) / 86400000) <= 14;
        })
        .sort((a, b) => new Date(b.filed) - new Date(a.filed));
      if (matches.length) return matches[0].val;
    }
    return null;
  }

  function findLatestAnchors(usGaap) {
    const allNi = getFactList(usGaap, ["NetIncomeLoss", "ProfitLoss", "NetIncomeLossAvailableToCommonStockholdersBasic"], "USD");
    const annuals = allNi
      .filter((x) => x.form === "10-K" && x.start && x.end && daysBetween(x.start, x.end) >= 330 && daysBetween(x.start, x.end) <= 385)
      .sort((a, b) => new Date(b.end) - new Date(a.end));
    const annualEnd = annuals[0]?.end || null;
    const annualPriorEnd = annuals.find((x) => annualEnd && daysBetween(x.end, annualEnd) >= 330 && daysBetween(x.end, annualEnd) <= 400)?.end || null;

    const quarters = allNi
      .filter((x) => x.form === "10-Q" && x.start && x.end && daysBetween(x.start, x.end) >= 70 && daysBetween(x.start, x.end) <= 115)
      .sort((a, b) => new Date(b.end) - new Date(a.end));
    const qEnd = quarters[0]?.end || null;
    const qPriorEnd = quarters.find((x) => qEnd && daysBetween(x.end, qEnd) >= 330 && daysBetween(x.end, qEnd) <= 400)?.end || null;

    const qCfoMatches = getFactList(usGaap, ["NetCashProvidedByUsedInOperatingActivities", "NetCashProvidedByUsedInOperatingActivitiesContinuingOperations"], "USD")
      .filter((x) => x.form === "10-Q" && x.start && x.end && qEnd && Math.abs(daysBetween(x.end, qEnd)) <= 14)
      .sort((a, b) => daysBetween(a.start, a.end) - daysBetween(b.start, b.end));
    const qCfDays = qCfoMatches[0] ? daysBetween(qCfoMatches[0].start, qCfoMatches[0].end) : 90;
    return { annualEnd, annualPriorEnd, qEnd, qPriorEnd, qCfDays };
  }

  function buildPeriod(usGaap, meta, mode, currEnd, priorEnd, bsPriorEnd, minDays, maxDays, cfMinDays, cfMaxDays, forms) {
    const dur = (tags, end, unit = "USD", minD = minDays, maxD = maxDays) => (end ? pickDuration(usGaap, tags, end, minD, maxD, forms, unit) : null);
    const inst = (tags, end, unit = "USD") => (end ? pickInstant(usGaap, tags, end, ["10-K", "10-Q"], unit) : null);

    const revC = dur(["RevenueFromContractWithCustomerExcludingAssessedTax", "Revenues", "SalesRevenueNet", "RevenueFromContractWithCustomerIncludingAssessedTax", "RevenuesNetOfInterestExpense", "RegulatedAndUnregulatedOperatingRevenue", "OperatingRevenues"], currEnd);
    const revP = dur(["RevenueFromContractWithCustomerExcludingAssessedTax", "Revenues", "SalesRevenueNet", "RevenueFromContractWithCustomerIncludingAssessedTax", "RevenuesNetOfInterestExpense", "RegulatedAndUnregulatedOperatingRevenue", "OperatingRevenues"], priorEnd);
    const cogsC = dur(["CostOfGoodsAndServicesSold", "CostOfRevenue", "CostOfGoodsAndServiceExcludingDepreciationDepletionAndAmortization", "CostOfGoodsSold"], currEnd);
    const cogsP = dur(["CostOfGoodsAndServicesSold", "CostOfRevenue", "CostOfGoodsAndServiceExcludingDepreciationDepletionAndAmortization", "CostOfGoodsSold"], priorEnd);
    let gpC = dur(["GrossProfit"], currEnd);
    let gpP = dur(["GrossProfit"], priorEnd);
    if (gpC === null && revC !== null && cogsC !== null) gpC = revC - cogsC;
    if (gpP === null && revP !== null && cogsP !== null) gpP = revP - cogsP;
    const rdC = dur(["ResearchAndDevelopmentExpense", "ResearchAndDevelopmentExpenseExcludingAcquiredInProcessCost"], currEnd);
    const rdP = dur(["ResearchAndDevelopmentExpense", "ResearchAndDevelopmentExpenseExcludingAcquiredInProcessCost"], priorEnd);
    const sgaC = dur(["SellingGeneralAndAdministrativeExpense", "GeneralAndAdministrativeExpense", "NoninterestExpense"], currEnd);
    const sgaP = dur(["SellingGeneralAndAdministrativeExpense", "GeneralAndAdministrativeExpense", "NoninterestExpense"], priorEnd);
    const ebitC = dur(["OperatingIncomeLoss"], currEnd);
    const ebitP = dur(["OperatingIncomeLoss"], priorEnd);
    const intC = dur(["InterestExpense", "InterestExpenseDebt", "InterestAndDebtExpense"], currEnd);
    const intP = dur(["InterestExpense", "InterestExpenseDebt", "InterestAndDebtExpense"], priorEnd);
    const ebtC = dur(["IncomeLossFromContinuingOperationsBeforeIncomeTaxesExtraordinaryItemsNoncontrollingInterest", "IncomeLossFromContinuingOperationsBeforeIncomeTaxesMinorityInterestAndIncomeLossFromEquityMethodInvestments"], currEnd);
    const ebtP = dur(["IncomeLossFromContinuingOperationsBeforeIncomeTaxesExtraordinaryItemsNoncontrollingInterest", "IncomeLossFromContinuingOperationsBeforeIncomeTaxesMinorityInterestAndIncomeLossFromEquityMethodInvestments"], priorEnd);
    const taxC = dur(["IncomeTaxExpenseBenefit"], currEnd);
    const taxP = dur(["IncomeTaxExpenseBenefit"], priorEnd);
    const niC = dur(["NetIncomeLoss", "ProfitLoss", "NetIncomeLossAvailableToCommonStockholdersBasic"], currEnd);
    const niP = dur(["NetIncomeLoss", "ProfitLoss", "NetIncomeLossAvailableToCommonStockholdersBasic"], priorEnd);
    const epsC = dur(["EarningsPerShareDiluted", "EarningsPerShareBasic"], currEnd, "USD/shares");
    const epsP = dur(["EarningsPerShareDiluted", "EarningsPerShareBasic"], priorEnd, "USD/shares");
    const shC = dur(["WeightedAverageNumberOfDilutedSharesOutstanding", "WeightedAverageNumberOfSharesOutstandingBasic"], currEnd, "shares");
    const shP = dur(["WeightedAverageNumberOfDilutedSharesOutstanding", "WeightedAverageNumberOfSharesOutstandingBasic"], priorEnd, "shares");

    const incLines = [];
    if (revC !== null) incLines.push({ concept: "revTotal", label: "Total Revenues", curr: toM(revC), prior: revP !== null ? toM(revP) : null, kind: "total" });
    if (cogsC !== null) incLines.push({ concept: "cogsTotal", label: "Cost of Revenues / Sales", curr: -Math.abs(toM(cogsC)), prior: cogsP !== null ? -Math.abs(toM(cogsP)) : null, kind: "minus" });
    if (gpC !== null) incLines.push({ concept: "grossProfit", label: "Gross Profit", curr: toM(gpC), prior: gpP !== null ? toM(gpP) : null, kind: "subtotal" });
    if (rdC !== null) incLines.push({ concept: "rd", label: "Research & Development (R&D)", curr: -Math.abs(toM(rdC)), prior: rdP !== null ? -Math.abs(toM(rdP)) : null, kind: "minus" });
    if (sgaC !== null) incLines.push({ concept: "sga", label: "Selling, General & Administrative", curr: -Math.abs(toM(sgaC)), prior: sgaP !== null ? -Math.abs(toM(sgaP)) : null, kind: "minus" });
    if (ebitC !== null && ebitC !== ebtC) incLines.push({ concept: "ebit", label: "Operating Income (EBIT)", curr: toM(ebitC), prior: ebitP !== null ? toM(ebitP) : null, kind: "subtotal" });
    if (intC !== null) incLines.push({ concept: "intExp", label: "Interest Expense", curr: -Math.abs(toM(intC)), prior: intP !== null ? -Math.abs(toM(intP)) : null, kind: "minus" });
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
    if (defC !== null) bsClaims.push({ concept: "defRev", label: "Deferred Revenue (Float)", curr: toM(defC), prior: defP !== null ? toM(defP) : null, group: "Current Liabilities" });
    if (stDebtC !== null) bsClaims.push({ concept: "shortDebt", label: "Short-Term / Current Debt", curr: toM(stDebtC), prior: stDebtP !== null ? toM(stDebtP) : null, group: "Current Liabilities" });
    if (clC !== null) bsClaims.push({ concept: "totCurrLiab", label: "Total Current Liabilities", curr: toM(clC), prior: clP !== null ? toM(clP) : null, group: "Current Liabilities", kind: "subtotal" });
    if (ltDebtC !== null) bsClaims.push({ concept: "ltDebt", label: "Long-Term Debt", curr: toM(ltDebtC), prior: ltDebtP !== null ? toM(ltDebtP) : null, group: "Non-Current Liabilities" });
    if (totLC !== null) bsClaims.push({ concept: "totLiab", label: "TOTAL LIABILITIES", curr: toM(totLC), prior: totLP !== null ? toM(totLP) : null, group: "Total Liabilities", kind: "subtotal" });
    if (reC !== null) bsClaims.push({ concept: "retainedEarnings", label: "Retained Earnings / (Deficit)", curr: toM(reC), prior: reP !== null ? toM(reP) : null, group: "Shareholders' Equity" });
    if (aociC !== null) bsClaims.push({ concept: "aoci", label: "Accumulated Other Comprehensive Income", curr: toM(aociC), prior: aociP !== null ? toM(aociP) : null, group: "Shareholders' Equity" });
    if (treasC !== null) bsClaims.push({ concept: "treasuryStock", label: "Treasury Stock", curr: -Math.abs(toM(treasC)), prior: treasP !== null ? -Math.abs(toM(treasP)) : null, group: "Shareholders' Equity" });
    if (totEqC !== null) bsClaims.push({ concept: "totEquity", label: "TOTAL SHAREHOLDERS' EQUITY", curr: toM(totEqC), prior: totEqP !== null ? toM(totEqP) : null, group: "Shareholders' Equity", kind: "subtotal" });
    if (totAC !== null) bsClaims.push({ concept: "totLiabEq", label: "TOTAL LIABILITIES & EQUITY", curr: toM(totAC), prior: totAP !== null ? toM(totAP) : null, group: "Total", kind: "total" });

    const cfDur = (tags, end) => dur(tags, end, "USD", cfMinDays, cfMaxDays);
    const cfNiC = cfDur(["NetIncomeLoss", "ProfitLoss"], currEnd);
    const cfNiP = cfDur(["NetIncomeLoss", "ProfitLoss"], priorEnd);
    const cfDaC = cfDur(["DepreciationDepletionAndAmortization", "DepreciationAndAmortization", "Depreciation"], currEnd);
    const cfDaP = cfDur(["DepreciationDepletionAndAmortization", "DepreciationAndAmortization", "Depreciation"], priorEnd);
    const cfSbcC = cfDur(["ShareBasedCompensation", "AllocatedShareBasedCompensationExpense"], currEnd);
    const cfSbcP = cfDur(["ShareBasedCompensation", "AllocatedShareBasedCompensationExpense"], priorEnd);
    const cfCfoC = cfDur(["NetCashProvidedByUsedInOperatingActivities", "NetCashProvidedByUsedInOperatingActivitiesContinuingOperations"], currEnd);
    const cfCfoP = cfDur(["NetCashProvidedByUsedInOperatingActivities", "NetCashProvidedByUsedInOperatingActivitiesContinuingOperations"], priorEnd);
    const cfCapexC = cfDur(["PaymentsToAcquirePropertyPlantAndEquipment", "PaymentsToAcquireProductiveAssets"], currEnd);
    const cfCapexP = cfDur(["PaymentsToAcquirePropertyPlantAndEquipment", "PaymentsToAcquireProductiveAssets"], priorEnd);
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
    return {
      label: isQ ? `Quarterly · 10-Q (${fmtDateShort(currEnd)})` : `Annual · FY${yrCurr} (10-K)`,
      shortLabel: isQ ? `10-Q ${fmtDateShort(currEnd)}` : `FY${yrCurr} Annual`,
      currCol: isQ ? `Q Ended ${currEnd.slice(0, 7)}` : `FY${yrCurr}`,
      priorCol: priorEnd ? (isQ ? `Prior ${priorEnd.slice(0, 7)}` : `FY${yrPrior}`) : "Prior",
      asOf: `${isQ ? "Quarter" : "Fiscal Year"} Ended ${fmtDateShort(currEnd)}${priorEnd ? ` (vs. ${fmtDateShort(priorEnd)})` : ""}`,
      secFilingUrl: `https://www.sec.gov/edgar/browse/?CIK=${meta.cik}`,
      periodNote: `Live SEC EDGAR XBRL ${isQ ? "10-Q quarterly" : "10-K annual"} filing fetched on-demand for ${meta.name}.`,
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

  function parseCompanyFacts(data, ticker, cik) {
    const usGaap = (data && data.facts && data.facts["us-gaap"]) || {};
    const { annualEnd, annualPriorEnd, qEnd, qPriorEnd, qCfDays } = findLatestAnchors(usGaap);
    if (!annualEnd) throw new Error(`No 10-K XBRL facts found for ${ticker}`);
    const paddedCik = String(cik).padStart(10, "0");
    const meta = { ticker: ticker.toUpperCase(), cik: paddedCik, name: data.entityName || ticker.toUpperCase(), sector: "Live SEC EDGAR Filing" };
    const periods = {
      annual: buildPeriod(usGaap, meta, "annual", annualEnd, annualPriorEnd, annualPriorEnd, 330, 385, 330, 385, ["10-K"])
    };
    periods.quarterly = qEnd
      ? buildPeriod(usGaap, meta, "quarterly", qEnd, qPriorEnd, annualEnd, 70, 115, Math.max(70, qCfDays - 15), qCfDays + 15, ["10-Q"])
      : periods.annual;
    return {
      id: meta.ticker.toLowerCase(),
      ticker: meta.ticker,
      cik: paddedCik,
      name: meta.name,
      archetype: "Live SEC EDGAR Company",
      source: "sec-edgar-live-proxy",
      secUrl: `https://www.sec.gov/edgar/browse/?CIK=${paddedCik}`,
      periods
    };
  }

  const WORKER_TEMPLATE = `// Free Cloudflare Worker SEC EDGAR CORS Proxy (deploy in 60s at dash.cloudflare.com)
export default {
  async fetch(request) {
    const url = new URL(request.url);
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Content-Type": "application/json"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    const ua = { "User-Agent": "MyArchiveApp your-email@domain.com" };
    if (url.pathname === "/tickers") {
      const r = await fetch("https://www.sec.gov/files/company_tickers.json", { headers: ua });
      return new Response(r.body, { status: r.status, headers: cors });
    }
    const cik = url.searchParams.get("cik");
    if (!cik || !/^\\d{1,10}$/.test(cik)) {
      return new Response(JSON.stringify({ error: "Pass ?cik=0000320193" }), { status: 400, headers: cors });
    }
    const padded = cik.padStart(10, "0");
    const r = await fetch(\`https://data.sec.gov/api/xbrl/companyfacts/CIK\${padded}.json\`, { headers: ua });
    return new Response(r.body, { status: r.status, headers: cors });
  }
};`;

  return { parseCompanyFacts, WORKER_TEMPLATE };
})();
