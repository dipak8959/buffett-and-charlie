# Berkshire Line: fact-check status

Page: `timeline.html`. Data: `data/berkshire13f.js`, `data/berkshire13f-moves.js`.
Checked against EDGAR (Berkshire CIK 1067983, Chubb CIK 896159). Filing documents were fetched with a declared contact; the sec-edgar MCP was not available in the cloud session.

| Card | Result | Evidence / why not confirmed |
|---|---|---|
| Chubb: ownership | **Confirmed ≈ 9.0%** | 13F-HR Q3 2026 (acc. 0001193125-26-463399): 34,249,183 shares. Chubb 10-Q (acc. 0000896159-26-000021) cover: 382,079,222 shares. 34.25M / 382.08M = 8.96%. Was 8.78% at 12/31/2025 |
| Chubb: start date | **Corrected to Q3 2023** (was 2022–23) | First 13F row is Q3 2023: 8,143,530 shares, in 13F-HR/A acc. 0000950123-24-005653 (filed 2024-05-15). No Chubb row for Q2 2023. Then 20.1M (Q4 2023), 25.9M (Q1 2024), 27.0M (Q2 2024 to Q2 2025), 31.3M (Q3 2025), 34.2M (Q4 2025 on) |
| Chubb: cost ≈ $8B | **Not confirmed**, kept as est. | Page's own 13F-based estimate: 34.2M shares × ≈ $243 avg ≈ $8.3B, consistent with ≈ $8B. 10-Ks (FY2021, 2023, 2024, 2025) never name Chubb. 13F gives market value only ($11.1B at 9/30/2026). 13G/13G-A: none found in the pasted output; rerun if wanted |
| Apple: ≈ $31B cost by 2021; ≈ $6.3B for the remaining shares | **Not confirmed**, kept | 10-K gives fair value for the five largest holdings ($119.0B at 2022, $174.3B at 2023) and cost only by sector, not per stock. Per-stock cost is in Buffett's annual letters (berkshirehathaway.com, not reachable from the cloud session). 227.9M share count not re-checked against the Q3 2026 13F |
| Illinois National Bank: ≈ $15.5M for 97.7% (1969) | **Not confirmed**, kept | Pre-EDGAR. 1969/1970 annual report and letter not reachable (berkshirehathaway.com blocked in the cloud session) |

## Cards tagged "unchecked" (pre-2000, non-13F, no chk flag)

National Indemnity ($8.6M, 1967), Buffalo Evening News ($32.5M; some sources say $35.5M, 1977), Nebraska Furniture Mart (≈ $55–60M for 80%, 1983). All pre-EDGAR; none verified, so no `chk` flag was set.

## Still open
- Read the Berkshire annual letters (1967, 1969/70, 1977, 1983 and the Apple cost in the 2018–2022 letters) from a machine that can reach berkshirehathaway.com, or add that host to the environment's allowlist.
- Lennar Class A/B split in the Q2 2026 13F (outlets differ).
- Apple: confirm 227.9M shares in the Q3 2026 13F.
