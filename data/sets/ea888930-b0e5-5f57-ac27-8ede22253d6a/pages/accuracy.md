<!-- Evaluation › Against ground truth, for forecast ea888930-b0e5-5f57-ac27-8ede22253d6a; the page: https://mitdbg.github.io/model-2-nowcasting/previous/accuracy.html?set=ea888930-b0e5-5f57-ac27-8ede22253d6a; inputs 14da9c81133ec9f0 -->

World shown  5 of 5 worlds in this bundle

In progress. This page is being rewritten to describe every world of the bundle together. For now it describes one world, chosen above.

# Against ground truth

No ground truth is available for real worlds.

The backtest runs Model 2 at each as-of date on the synthetic world, using only observations published by then and re-estimating each time, and scores every sector total against the truth. The backtest's runs publish the model's own bands, unwidened. Backtest workspace: dsl-bundle__20261129T050758Z__seed2026112801. As-of dates: 2023-09-30, 2024-09-30, 2025-09-30, 2026-09-30.

- Error of the member median, in one of three units: for most quantities, the absolute log error, shown as a percentage; for utilization and load factor, the absolute difference in percentage points; for overdue orders, phantom orders and lost demand, which are often near zero, the absolute difference in months of the sector's output ("mo"). None where the truth or the median is zero.

- Mean error by horizon averages these over all sectors and quantities.

- Coverage: share of months with the truth inside the 90% band, for the bands as published (widened, see Band widening below) and for the model's own bands before widening ("unwidened"). Green: consistent with 90% or above given the number of values scored (within two binomial standard errors); amber: within four; red: further below. Coverage near 100% is not marked: it means the bands are wide, not wrong. Cells with fewer than 8 values are not colored.

## Errors by horizon

horizon | mean error | coverage, published | coverage, unwidened | values

history (last 12 months) | 0.044 | 92% | 92% | 8,008

nowcast | 0.052 | 93% | 93% | 728

forecast, 3 months ahead | 0.058 | 93% | 93% | 728

forecast, 6 months ahead | 0.066 | 92% | 92% | 728

forecast, 12 months ahead | 0.079 | 94% | 94% | 728

## Errors by sector and quantity

Error at each horizon, then coverage pooled over the horizons, since each horizon has only one value per as-of date: history (the last 12 months before each as-of date) and ahead (the nowcast and the 3-, 6- and 12-month forecasts). Coverage cells show published bands, then unwidened in gray; most rest on 44 values (history) and 16 (ahead), and hovering a cell gives its count.

sector | quantity | history (last 12 months) | nowcast | forecast, 3 months ahead | forecast, 6 months ahead | forecast, 12 months ahead | coverage, history | coverage, ahead

Sector 01 | Order book | 2.1% | 1.7% | 0.8% | 1.9% | 1.1% | 100% 100% | 100% 100%

Sector 01 | Overdue orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 89% 89% | 94% 94%

Sector 01 | Capacity | 1.0% | 2.0% | 1.0% | 2.1% | 3.7% | 100% 100% | 100% 100%

Sector 01 | Finished inventory | 0.02 mo | 0.06 mo | 0.10 mo | 0.25 mo | 0.65 mo | 100% 100% | 94% 94%

Sector 01 | Input inventory | 13.3% | 13.6% | 15.0% | 14.3% | 16.9% | 80% 80% | 75% 75%

Sector 01 | Lead time | 10.1% | 10.2% | 10.6% | 9.1% | 9.1% | 86% 86% | 94% 94%

Sector 01 | New orders | 2.5% | 3.7% | 2.6% | 3.1% | 1.7% | 98% 98% | 100% 100%

Sector 01 | Output | 1.1% | 1.7% | 2.2% | 3.6% | 7.2% | 100% 100% | 100% 100%

Sector 01 | Phantom orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 18% 18% | 19% 19%

Sector 01 | Price | 1.3% | 1.6% | 2.1% | 2.0% | 4.6% | 100% 100% | 100% 100%

Sector 01 | Shipments | 0.9% | 2.2% | 0.9% | 2.5% | 2.5% | 98% 98% | 100% 100%

Sector 01 | Unit cost | 4.9% | 6.6% | 6.3% | 6.3% | 6.3% | 100% 100% | 100% 100%

Sector 01 | Utilization | 0.6 pt | 0.7 pt | 1.6 pt | 1.6 pt | 2.5 pt | 100% 100% | 100% 100%

Sector 02 | Order book | 8.2% | 8.5% | 9.0% | 11.5% | 12.5% | 86% 86% | 81% 81%

Sector 02 | Overdue orders | 0.08 mo | 0.08 mo | 0.09 mo | 0.09 mo | 0.12 mo | 59% 59% | 81% 81%

Sector 02 | Capacity | 1.5% | 1.5% | 2.0% | 2.4% | 2.5% | 100% 100% | 100% 100%

Sector 02 | Finished inventory | 0.01 mo | 0.02 mo | 0.02 mo | 0.02 mo | 0.01 mo | 95% 95% | 100% 100%

Sector 02 | Input inventory | 10.9% | 11.2% | 11.2% | 11.7% | 11.1% | 100% 100% | 100% 100%

Sector 02 | Lead time | 6.9% | 7.4% | 6.4% | 6.1% | 7.2% | 100% 100% | 100% 100%

Sector 02 | New orders | 2.5% | 2.3% | 1.4% | 5.1% | 3.3% | 98% 98% | 94% 94%

Sector 02 | Output | 1.3% | 1.6% | 2.2% | 2.0% | 1.0% | 100% 100% | 100% 100%

Sector 02 | Phantom orders | 0.02 mo | 0.02 mo | 0.03 mo | 0.03 mo | 0.04 mo | 41% 41% | 56% 56%

Sector 02 | Price | 1.8% | 2.7% | 4.6% | 3.3% | 5.7% | 100% 100% | 100% 100%

Sector 02 | Shipments | 1.4% | 1.6% | 1.9% | 2.4% | 0.9% | 100% 100% | 100% 100%

Sector 02 | Unit cost | 20.6% | 19.6% | 16.7% | 18.3% | 17.5% | 23% 23% | 38% 38%

Sector 02 | Utilization | 0.6 pt | 0.5 pt | 0.8 pt | 1.1 pt | 1.3 pt | 100% 100% | 100% 100%

Sector 03 | Order book | 12.8% | 13.6% | 12.9% | 11.4% | 11.9% | 0% 0% | 31% 31%

Sector 03 | Capacity | 1.5% | 1.8% | 2.1% | 3.6% | 4.7% | 100% 100% | 100% 100%

Sector 03 | Finished inventory | 0.11 mo | 0.15 mo | 0.17 mo | 0.19 mo | 0.16 mo | 100% 100% | 100% 100%

Sector 03 | Lead time | 12.2% | 14.6% | 14.9% | 13.0% | 11.4% | 95% 95% | 88% 88%

Sector 03 | Load factor | 1.2 pt | 1.7 pt | 1.1 pt | 1.0 pt | 1.9 pt | 100% 100% | 100% 100%

Sector 03 | Lost demand | 0.01 mo | 0.01 mo | 0.00 mo | 0.00 mo | 0.01 mo | 100% 100% | 100% 100%

Sector 03 | New orders | 2.6% | 4.7% | 5.4% | 4.4% | 2.6% | 95% 95% | 100% 100%

Sector 03 | Output | 0.9% | 0.8% | 0.9% | 2.5% | 3.1% | 100% 100% | 100% 100%

Sector 03 | Price | 2.6% | 1.9% | 3.3% | 6.0% | 6.6% | 100% 100% | 100% 100%

Sector 03 | Shipments | 1.1% | 1.3% | 2.1% | 1.9% | 2.1% | 100% 100% | 100% 100%

Sector 03 | Unit cost | 9.6% | 9.2% | 9.9% | 9.6% | 9.3% | 82% 82% | 88% 88%

Sector 03 | Utilization | 0.7 pt | 0.9 pt | 1.8 pt | 1.9 pt | 1.9 pt | 100% 100% | 100% 100%

Sector 04 | Order book | 6.3% | 6.9% | 7.2% | 7.6% | 7.8% | 43% 43% | 88% 88%

Sector 04 | Capacity | 3.5% | 3.7% | 3.6% | 3.8% | 2.1% | 100% 100% | 100% 100%

Sector 04 | Lead time | 9.3% | 10.3% | 10.8% | 11.1% | 10.9% | 16% 16% | 38% 38%

Sector 04 | Load factor | 1.1 pt | 0.9 pt | 1.7 pt | 1.0 pt | 1.9 pt | 100% 100% | 100% 100%

Sector 04 | Lost demand | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 91% 91% | 100% 100%

Sector 04 | New orders | 1.8% | 1.3% | 2.5% | 3.3% | 2.6% | 100% 100% | 100% 100%

Sector 04 | Output | 1.8% | 1.8% | 2.2% | 2.1% | 3.5% | 100% 100% | 100% 100%

Sector 04 | Price | 2.7% | 2.8% | 4.9% | 5.4% | 5.2% | 100% 100% | 100% 100%

Sector 04 | Shipments | 0.7% | 1.0% | 1.6% | 1.4% | 2.3% | 100% 100% | 100% 100%

Sector 04 | Unit cost | 7.5% | 8.7% | 9.8% | 10.8% | 10.3% | 93% 93% | 81% 81%

Sector 04 | Utilization | 1.4 pt | 1.9 pt | 1.4 pt | 2.3 pt | 2.8 pt | 100% 100% | 100% 100%

Sector 05 | Order book | 1.7% | 2.2% | 2.8% | 3.4% | 2.8% | 98% 98% | 100% 100%

Sector 05 | Overdue orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 100% 100% | 100% 100%

Sector 05 | Capacity | 0.5% | 0.4% | 0.8% | 1.1% | 1.6% | 100% 100% | 100% 100%

Sector 05 | Capacity announced | 20.7% | 15.4% | 21.0% | 22.4% | 18.1% | 89% 89% | 94% 94%

Sector 05 | Capacity in use | 0.2% | 0.2% | 0.2% | 0.3% | 0.4% | 100% 100% | 100% 100%

Sector 05 | Capacity under construction | 13.9% | 13.6% | 13.5% | 13.7% | 13.6% | 75% 75% | 75% 75%

Sector 05 | Lead time | 1.7% | 1.5% | 1.7% | 1.9% | 1.5% | 100% 100% | 100% 100%

Sector 05 | New orders | 2.2% | 1.7% | 3.7% | 2.9% | 2.0% | 95% 95% | 100% 100%

Sector 05 | Output | 0.2% | 0.2% | 0.2% | 0.3% | 0.4% | 100% 100% | 100% 100%

Sector 05 | Phantom orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0% 0% | 0% 0%

Sector 05 | Price | 0.6% | 0.7% | 0.6% | 1.3% | 1.9% | 100% 100% | 100% 100%

Sector 05 | Shipments | 1.1% | 1.6% | 1.2% | 1.6% | 1.4% | 95% 95% | 100% 100%

Sector 05 | Unit cost | 1.6% | 1.6% | 1.4% | 1.0% | 1.6% | 100% 100% | 100% 100%

Sector 05 | Utilization | 0.4 pt | 0.4 pt | 0.8 pt | 1.0 pt | 1.4 pt | 100% 100% | 94% 94%

Sector 06 | Order book | 3.6% | 6.3% | 7.7% | 9.2% | 11.4% | 91% 91% | 100% 100%

Sector 06 | Overdue orders | 0.01 mo | 0.02 mo | 0.02 mo | 0.03 mo | 0.07 mo | 93% 93% | 75% 75%

Sector 06 | Capacity | 0.4% | 0.4% | 0.5% | 0.8% | 0.4% | 100% 100% | 100% 100%

Sector 06 | Capacity announced | 28.4% | 25.0% | 38.6% | 37.2% | 20.9% | 89% 89% | 94% 94%

Sector 06 | Capacity under construction | 9.3% | 10.9% | 10.0% | 11.0% | 10.6% | 100% 100% | 100% 100%

Sector 06 | Finished inventory | 0.02 mo | 0.07 mo | 0.07 mo | 0.07 mo | 0.07 mo | 91% 91% | 81% 81%

Sector 06 | Input inventory | 8.5% | 9.1% | 8.0% | 9.4% | 8.1% | 100% 100% | 100% 100%

Sector 06 | Lead time | 14.1% | 17.5% | 18.2% | 19.9% | 23.1% | 11% 11% | 6% 6%

Sector 06 | New orders | 2.8% | 3.1% | 2.8% | 3.6% | 5.1% | 98% 98% | 100% 100%

Sector 06 | Output | 0.8% | 1.7% | 3.3% | 2.2% | 3.6% | 100% 100% | 100% 100%

Sector 06 | Phantom orders | 0.01 mo | 0.01 mo | 0.00 mo | 0.00 mo | 0.01 mo | 91% 91% | 88% 88%

Sector 06 | Price | 1.4% | 2.4% | 2.7% | 3.1% | 4.0% | 100% 100% | 100% 100%

Sector 06 | Shipments | 1.0% | 3.5% | 2.3% | 2.0% | 2.3% | 100% 100% | 100% 100%

Sector 06 | Unit cost | 7.1% | 6.1% | 6.7% | 7.1% | 6.1% | 73% 73% | 94% 94%

Sector 06 | Utilization | 0.6 pt | 1.0 pt | 1.7 pt | 1.0 pt | 2.3 pt | 100% 100% | 100% 100%

Sector 07 | Order book | 3.8% | 6.5% | 7.7% | 11.3% | 18.1% | 100% 100% | 88% 88%

Sector 07 | Overdue orders | 0.15 mo | 0.20 mo | 0.28 mo | 0.41 mo | 0.82 mo | 100% 100% | 94% 94%

Sector 07 | Capacity | 1.2% | 1.5% | 1.6% | 0.9% | 1.4% | 100% 100% | 100% 100%

Sector 07 | Finished inventory | 0.02 mo | 0.02 mo | 0.03 mo | 0.01 mo | 0.04 mo | 100% 100% | 100% 100%

Sector 07 | Input inventory | 6.2% | 5.7% | 5.9% | 6.1% | 5.3% | 80% 80% | 100% 100%

Sector 07 | Lead time | 14.7% | 16.6% | 19.5% | 22.7% | 29.2% | 89% 89% | 75% 75%

Sector 07 | New orders | 3.1% | 5.6% | 7.1% | 10.7% | 6.7% | 100% 100% | 100% 100%

Sector 07 | Output | 0.9% | 1.7% | 1.6% | 1.4% | 1.8% | 100% 100% | 100% 100%

Sector 07 | Phantom orders | 0.18 mo | 0.30 mo | 0.44 mo | 0.63 mo | 0.99 mo | 75% 75% | 75% 75%

Sector 07 | Price | 4.6% | 6.7% | 8.0% | 11.0% | 11.1% | 100% 100% | 100% 100%

Sector 07 | Shipments | 1.0% | 1.9% | 2.3% | 0.8% | 1.8% | 100% 100% | 100% 100%

Sector 07 | Unit cost | 3.4% | 3.7% | 4.4% | 6.1% | 5.1% | 100% 100% | 100% 100%

Sector 07 | Utilization | 0.7 pt | 0.6 pt | 0.7 pt | 0.8 pt | 1.9 pt | 100% 100% | 100% 100%

Sector 08 | Order book | 7.4% | 6.9% | 7.3% | 7.6% | 7.4% | 64% 64% | 88% 88%

Sector 08 | Overdue orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.01 mo | 89% 89% | 100% 100%

Sector 08 | Capacity | 0.5% | 0.5% | 0.7% | 0.9% | 0.6% | 100% 100% | 100% 100%

Sector 08 | Finished inventory | 0.01 mo | 0.02 mo | 0.04 mo | 0.03 mo | 0.02 mo | 100% 100% | 100% 100%

Sector 08 | Input inventory | 10.0% | 9.6% | 9.8% | 10.3% | 8.5% | 93% 93% | 100% 100%

Sector 08 | Lead time | 4.4% | 4.4% | 4.3% | 3.2% | 3.5% | 98% 98% | 100% 100%

Sector 08 | New orders | 2.5% | 4.9% | 4.7% | 3.1% | 6.5% | 95% 95% | 100% 100%

Sector 08 | Output | 0.8% | 0.8% | 1.6% | 2.5% | 2.4% | 100% 100% | 100% 100%

Sector 08 | Phantom orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0% 0% | 0% 0%

Sector 08 | Price | 2.6% | 3.1% | 2.6% | 3.1% | 5.9% | 100% 100% | 100% 100%

Sector 08 | Shipments | 0.6% | 0.7% | 1.6% | 3.1% | 2.8% | 100% 100% | 100% 100%

Sector 08 | Unit cost | 3.9% | 3.8% | 3.2% | 4.1% | 3.7% | 100% 100% | 100% 100%

Sector 08 | Utilization | 0.4 pt | 0.4 pt | 0.7 pt | 1.5 pt | 1.5 pt | 100% 100% | 100% 100%

Sector 09 | Order book | 2.9% | 1.7% | 0.7% | 1.5% | 1.8% | 100% 100% | 100% 100%

Sector 09 | Capacity | 2.3% | 4.7% | 5.6% | 2.8% | 7.5% | 100% 100% | 100% 100%

Sector 09 | Finished inventory | 0.18 mo | 0.21 mo | 0.23 mo | 0.26 mo | 0.43 mo | 100% 100% | 100% 100%

Sector 09 | Lead time | 6.0% | 5.9% | 6.9% | 7.3% | 5.8% | 100% 100% | 100% 100%

Sector 09 | Load factor | 0.9 pt | 2.8 pt | 1.4 pt | 2.0 pt | 3.3 pt | 98% 98% | 100% 100%

Sector 09 | Lost demand | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 84% 84% | 88% 88%

Sector 09 | New orders | 1.6% | 2.9% | 1.8% | 2.3% | 3.4% | 100% 100% | 100% 100%

Sector 09 | Output | 1.3% | 3.5% | 2.4% | 3.5% | 6.3% | 100% 100% | 100% 100%

Sector 09 | Price | 2.6% | 3.3% | 5.2% | 4.4% | 4.9% | 100% 100% | 100% 100%

Sector 09 | Shipments | 1.0% | 0.8% | 0.9% | 1.6% | 1.8% | 100% 100% | 100% 100%

Sector 09 | Unit cost | 4.1% | 4.1% | 5.8% | 5.3% | 4.0% | 100% 100% | 100% 100%

Sector 09 | Utilization | 1.0 pt | 1.0 pt | 1.9 pt | 2.1 pt | 1.0 pt | 100% 100% | 100% 100%

Sector 10 | Order book | 5.1% | 7.5% | 5.3% | 5.4% | 8.2% | 84% 84% | 88% 88%

Sector 10 | Capacity | 1.5% | 1.4% | 2.3% | 3.0% | 3.8% | 100% 100% | 100% 100%

Sector 10 | Lead time | 9.9% | 11.0% | 9.6% | 9.1% | 10.4% | 45% 45% | 56% 56%

Sector 10 | Load factor | 1.0 pt | 2.4 pt | 1.4 pt | 2.8 pt | 2.1 pt | 98% 98% | 100% 100%

Sector 10 | Lost demand | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 93% 93% | 88% 88%

Sector 10 | New orders | 1.7% | 3.9% | 2.6% | 3.5% | 5.4% | 100% 100% | 100% 100%

Sector 10 | Output | 0.9% | 1.0% | 1.4% | 1.6% | 1.9% | 100% 100% | 100% 100%

Sector 10 | Price | 1.7% | 4.4% | 4.4% | 4.6% | 6.9% | 100% 100% | 100% 100%

Sector 10 | Shipments | 0.8% | 2.4% | 1.7% | 2.0% | 2.1% | 100% 100% | 100% 100%

Sector 10 | Unit cost | 4.1% | 7.1% | 7.6% | 7.0% | 7.4% | 100% 100% | 100% 100%

Sector 10 | Utilization | 0.6 pt | 0.7 pt | 0.8 pt | 1.1 pt | 1.7 pt | 100% 100% | 100% 100%

Sector 11 | Order book | 1.3% | 2.1% | 3.3% | 2.5% | 1.0% | 100% 100% | 100% 100%

Sector 11 | Overdue orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 95% 95% | 94% 94%

Sector 11 | Capacity | 0.6% | 0.7% | 0.9% | 0.7% | 0.8% | 100% 100% | 100% 100%

Sector 11 | Capacity announced | 26.7% | 28.2% | 14.8% | 30.5% | 23.5% | 80% 80% | 75% 75%

Sector 11 | Capacity in use | 0.6% | 0.6% | 0.6% | 0.6% | 0.6% | 100% 100% | 100% 100%

Sector 11 | Capacity under construction | 8.6% | 8.3% | 8.2% | 8.4% | 9.5% | 100% 100% | 100% 100%

Sector 11 | Lead time | 1.1% | 1.3% | 0.9% | 0.6% | 0.9% | 100% 100% | 100% 100%

Sector 11 | New orders | 2.5% | 2.7% | 4.5% | 4.1% | 2.0% | 98% 98% | 100% 100%

Sector 11 | Output | 0.6% | 0.6% | 0.6% | 0.6% | 0.6% | 100% 100% | 100% 100%

Sector 11 | Phantom orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 100% 100% | 88% 88%

Sector 11 | Price | 0.9% | 1.7% | 2.0% | 2.1% | 1.5% | 100% 100% | 100% 100%

Sector 11 | Shipments | 1.2% | 1.6% | 2.6% | 0.6% | 1.5% | 100% 100% | 100% 100%

Sector 11 | Unit cost | 1.1% | 0.8% | 0.6% | 0.6% | 1.2% | 100% 100% | 100% 100%

Sector 11 | Utilization | 0.4 pt | 0.6 pt | 0.6 pt | 0.7 pt | 0.5 pt | 100% 100% | 100% 100%

Sector 12 | Order book | 2.3% | 3.2% | 1.9% | 1.4% | 2.5% | 100% 100% | 100% 100%

Sector 12 | Overdue orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 98% 98% | 75% 75%

Sector 12 | Capacity | 0.5% | 0.7% | 1.1% | 1.5% | 1.0% | 100% 100% | 100% 100%

Sector 12 | Capacity announced | 20.0% | 16.2% | 25.1% | 22.7% | 22.3% | 95% 95% | 94% 94%

Sector 12 | Capacity under construction | 10.5% | 11.7% | 12.4% | 13.3% | 16.0% | 75% 75% | 69% 69%

Sector 12 | Finished inventory | 0.01 mo | 0.02 mo | 0.02 mo | 0.03 mo | 0.02 mo | 98% 98% | 94% 94%

Sector 12 | Input inventory | 7.5% | 8.0% | 6.4% | 6.8% | 8.5% | 84% 84% | 94% 94%

Sector 12 | Lead time | 4.7% | 5.6% | 4.4% | 5.1% | 6.1% | 95% 95% | 88% 88%

Sector 12 | New orders | 2.4% | 0.6% | 1.5% | 2.2% | 1.5% | 93% 93% | 100% 100%

Sector 12 | Output | 0.7% | 1.5% | 0.7% | 1.0% | 1.5% | 98% 98% | 100% 100%

Sector 12 | Phantom orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 93% 93% | 94% 94%

Sector 12 | Price | 1.0% | 2.5% | 3.2% | 2.1% | 3.8% | 100% 100% | 100% 100%

Sector 12 | Shipments | 0.8% | 2.5% | 0.4% | 1.4% | 1.9% | 95% 95% | 100% 100%

Sector 12 | Unit cost | 2.9% | 2.8% | 2.6% | 3.2% | 4.9% | 100% 100% | 100% 100%

Sector 12 | Utilization | 0.4 pt | 0.7 pt | 0.6 pt | 1.2 pt | 1.3 pt | 100% 100% | 100% 100%

Sector 13 | Order book | 5.1% | 6.5% | 7.8% | 8.2% | 8.7% | 100% 100% | 94% 94%

Sector 13 | Overdue orders | 0.48 mo | 0.60 mo | 0.78 mo | 0.92 mo | 0.95 mo | 100% 100% | 81% 81%

Sector 13 | Capacity | 1.0% | 0.9% | 0.6% | 0.9% | 1.0% | 100% 100% | 100% 100%

Sector 13 | Finished inventory | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 98% 98% | 100% 100%

Sector 13 | Input inventory | 8.1% | 8.1% | 8.5% | 8.2% | 8.3% | 100% 100% | 100% 100%

Sector 13 | Lead time | 4.5% | 4.7% | 3.8% | 2.8% | 3.4% | 100% 100% | 100% 100%

Sector 13 | New orders | 3.9% | 6.6% | 10.2% | 5.2% | 7.3% | 100% 100% | 100% 100%

Sector 13 | Output | 0.9% | 0.8% | 0.5% | 0.8% | 0.9% | 100% 100% | 100% 100%

Sector 13 | Phantom orders | 0.52 mo | 0.71 mo | 0.94 mo | 1.13 mo | 1.26 mo | 100% 100% | 100% 100%

Sector 13 | Price | 1.7% | 3.0% | 2.8% | 3.5% | 6.7% | 100% 100% | 100% 100%

Sector 13 | Shipments | 0.9% | 0.8% | 0.5% | 0.8% | 0.9% | 100% 100% | 100% 100%

Sector 13 | Unit cost | 2.4% | 2.7% | 3.5% | 4.1% | 5.3% | 100% 100% | 94% 94%

Sector 13 | Utilization | 0.1 pt | 0.1 pt | 0.0 pt | 0.0 pt | 0.0 pt | 100% 100% | 94% 94%

Sector 14 | Order book | 16.6% | 15.2% | 15.4% | 15.2% | 14.6% | 48% 48% | 69% 69%

Sector 14 | Overdue orders | 0.05 mo | 0.04 mo | 0.03 mo | 0.04 mo | 0.04 mo | 100% 100% | 100% 100%

Sector 14 | Capacity | 1.4% | 1.5% | 2.4% | 2.6% | 2.2% | 100% 100% | 100% 100%

Sector 14 | Finished inventory | 0.01 mo | 0.02 mo | 0.03 mo | 0.07 mo | 0.13 mo | 100% 100% | 100% 100%

Sector 14 | Input inventory | 5.6% | 6.9% | 2.4% | 5.1% | 7.2% | 98% 98% | 100% 100%

Sector 14 | Lead time | 11.9% | 13.0% | 10.3% | 8.8% | 13.3% | 70% 70% | 88% 88%

Sector 14 | New orders | 3.4% | 6.2% | 1.2% | 4.1% | 5.4% | 98% 98% | 100% 100%

Sector 14 | Output | 1.0% | 3.0% | 1.9% | 1.9% | 5.5% | 100% 100% | 100% 100%

Sector 14 | Phantom orders | 0.01 mo | 0.01 mo | 0.01 mo | 0.01 mo | 0.02 mo | 57% 57% | 94% 94%

Sector 14 | Price | 2.9% | 2.7% | 6.0% | 9.9% | 28.2% | 100% 100% | 94% 94%

Sector 14 | Shipments | 1.1% | 1.9% | 2.6% | 2.3% | 3.6% | 100% 100% | 100% 100%

Sector 14 | Unit cost | 13.3% | 14.9% | 16.3% | 16.1% | 19.9% | 70% 70% | 75% 75%

Sector 14 | Utilization | 0.9 pt | 2.5 pt | 1.1 pt | 0.8 pt | 3.8 pt | 100% 100% | 100% 100%

## Band widening

The members omit some uncertainty: weakly identified group means and sector parameters, and model error. The site's run therefore widens each published sector band around its median by a factor per status (PLAN decision 17). This run uses .

## Parameter recovery

Each row compares fitted with true parameters of the tracked entities in this run's fit, in prior sds.

- Bias: mean of fit minus truth.

- RMSE: root mean square of fit minus truth.

- Correlation: correlation of fit and truth across entities, which shows whether the fit recovers differences between entities.

No truth available.
