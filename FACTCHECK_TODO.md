# Berkshire Line: fact-check status

Page: `timeline.html`. Data: `data/berkshire13f.js`, `data/berkshire13f-moves.js`.
EDGAR checks used Berkshire (CIK 1067983) and Chubb (CIK 896159) filings. The sec-edgar MCP was not available in the cloud session; filing documents were fetched directly with a declared contact. berkshirehathaway.com is not reachable from the cloud session, so the letters and annual reports could not be opened here.

## Checked against EDGAR (primary)

| Card | Result | Evidence |
|---|---|---|
| Chubb: ownership | **Confirmed ≈ 9.0%** | Schedule 13G (acc. 0001193125-24-258561, filed 2024-11-14): 27,033,784 shares, 6.7%. 13G/A No. 1 (acc. 0001193125-25-283631, filed 2025-11-14): 31,332,895 shares, 8.0%; both match the 13F counts and Chubb's own share counts. No later amendment listed. 13F-HR Q3 2026 (acc. 0001193125-26-463399): 34,249,183 shares. Chubb 10-Q cover (acc. 0000896159-26-000021): 382,079,222 shares. 34.25M / 382.08M = 8.96%. Was 8.78% at 12/31/2025 |
| Chubb: start date | **Corrected to Q3 2023** (was 2022–23) | First 13F row is Q3 2023: 8,143,530 shares, in 13F-HR/A acc. 0000950123-24-005653 (filed 2024-05-15); no Chubb row for Q2 2023. Then 20.1M (Q4 2023), 25.9M (Q1 2024), 27.0M (Q2 2024 to Q2 2025), 31.3M (Q3 2025), 34.2M (Q4 2025 on) |
| Chubb: cost ≈ $8B | **Not stated in any filing**; kept as est. | 10-Ks (FY2021, 2023, 2024, 2025) never name Chubb; the 13F reports market value only ($11.1B at 9/30/2026). Derived: 34.2M shares × ≈ $243 average of 13F quarter-end prices ≈ $8.3B. The two Schedule 13G filings above state shares and percent of class, not cost |
| Apple: shares | **227,917,808 in each 13F, Q4 2025 to Q3 2026** (≈ $76B at 9/30/2026) | Accessions 0001193125-26-054580, -226661, -352200, -463399. Share counts and values come from third-party copies of the filings (sec-edgar returned only the cover pages); matches the page's 13F data (227.92M). Not read from the information tables themselves |
| Apple: cost | **Not in the 10-K** | Note 4 names Apple only with fair value ($161.2B 2021, $119.0B 2022, $174.3B 2023) and gives cost only by industry group ("Consumer products" cost $40.5B 2022, $34.2B 2023, $12.7B 2024, $11.9B 2025, which is not Apple's cost) |

## Rests on secondary sources: not independently confirmed

These were set by an earlier pass on main (same day) from sources other than the filings or the original letters. They are marked `chk` on the page; treat them as unverified until the originals are read.

- Apple ≈ $31B at end-2021 / $31.1B: Buffett's 2020 letter (original cost $36B before an ≈ $11B sale) and the annual-report common-stock table, "as quoted by secondary sites"; the PDFs were not opened. The ≈ $6.3B for the remaining 227.9M shares and the 2022–25 figures are still unchecked.
- Illinois National Bank: $190 a share, 81,989 of 100,000 shares (≈ $15.6M) first, 97.7% by year-end 1969 (≈ $18.6M). Source: the 1968 report as quoted in a podcast transcript, and the Chace 1969 letter. One compiled table says $17.7M, the old page said $15.5M.
- National Indemnity $8.6M (March 9, 1967), Nebraska Furniture Mart $55M for 90% (1984 letter), Buffalo News $32.5M (press $32.5–36M): recorded as confirmed from Buffett's letters, not re-opened in this pass. All pre-EDGAR.

## Still open
- Read the original letters and annual reports (1967, 1968–70, 1977, 1983/84, 2018–2025) from a machine that can reach berkshirehathaway.com, or allow that host in the environment.
- Apple: read the 13F information tables directly (sec.gov index pages for the four accessions above) to confirm the 227,917,808 rows, and find the ≈ $6.3B cost of the remaining shares, which no filing states.
- Lennar Class A/B split in the Q2 2026 13F (outlets differ).
