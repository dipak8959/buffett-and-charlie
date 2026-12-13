# Berkshire Line: fact-check status

Page: `timeline.html`. Data: `data/berkshire13f.js`, `data/berkshire13f-moves.js`.
EDGAR checks used Berkshire (CIK 1067983) and Chubb (CIK 896159) filings. The sec-edgar MCP was not available in the cloud session; filing documents were fetched directly with a declared contact. berkshirehathaway.com is not reachable from the cloud session, so the letters and annual reports could not be opened here.

## Checked against EDGAR (primary)

| Card | Result | Evidence |
|---|---|---|
| Chubb: ownership | **Confirmed ≈ 9.0%** | 13F-HR Q3 2026 (acc. 0001193125-26-463399): 34,249,183 shares. Chubb 10-Q cover (acc. 0000896159-26-000021): 382,079,222 shares. 34.25M / 382.08M = 8.96%. Was 8.78% at 12/31/2025 |
| Chubb: start date | **Corrected to Q3 2023** (was 2022–23) | First 13F row is Q3 2023: 8,143,530 shares, in 13F-HR/A acc. 0000950123-24-005653 (filed 2024-05-15); no Chubb row for Q2 2023. Then 20.1M (Q4 2023), 25.9M (Q1 2024), 27.0M (Q2 2024 to Q2 2025), 31.3M (Q3 2025), 34.2M (Q4 2025 on) |
| Chubb: cost ≈ $8B | **Not stated in any filing**; kept as est. | 10-Ks (FY2021, 2023, 2024, 2025) never name Chubb; the 13F reports market value only ($11.1B at 9/30/2026). Derived: 34.2M shares × ≈ $243 average of 13F quarter-end prices ≈ $8.3B. No 13G/13G-A for Chubb turned up in the output reviewed |
| Apple: cost | **Not in the 10-K** | Berkshire's 10-Ks give fair value for the five largest holdings ($119.0B at 2022, $174.3B at 2023) and cost only by sector, not per stock |

## Rests on secondary sources: not independently confirmed

These were set by an earlier pass on main (same day) from sources other than the filings or the original letters. They are marked `chk` on the page; treat them as unverified until the originals are read.

- Apple ≈ $31B at end-2021 / $31.1B: Buffett's 2020 letter (original cost $36B before an ≈ $11B sale) and the annual-report common-stock table, "as quoted by secondary sites"; the PDFs were not opened. The ≈ $6.3B for the remaining 227.9M shares and the 2022–25 figures are still unchecked.
- Illinois National Bank: $190 a share, 81,989 of 100,000 shares (≈ $15.6M) first, 97.7% by year-end 1969 (≈ $18.6M). Source: the 1968 report as quoted in a podcast transcript, and the Chace 1969 letter. One compiled table says $17.7M, the old page said $15.5M.
- National Indemnity $8.6M (March 9, 1967), Nebraska Furniture Mart $55M for 90% (1984 letter), Buffalo News $32.5M (press $32.5–36M): recorded as confirmed from Buffett's letters, not re-opened in this pass. All pre-EDGAR.

## Still open
- Read the original letters and annual reports (1967, 1968–70, 1977, 1983/84, 2018–2025) from a machine that can reach berkshirehathaway.com, or allow that host in the environment.
- Apple: confirm 227.9M shares in the Q3 2026 13F and the ≈ $6.3B cost of the remaining shares.
- Lennar Class A/B split in the Q2 2026 13F (outlets differ).
