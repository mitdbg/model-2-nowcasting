<!-- Evaluation › Against ground truth, for forecast fc6a0602-5a20-58a5-ad8a-167e0de3578f; the page: https://mitdbg.github.io/model-2-nowcasting/previous/accuracy.html?set=fc6a0602-5a20-58a5-ad8a-167e0de3578f; inputs 5c38c35e85807ad0 -->

World shown  5 of 5 worlds in this bundle

In progress. This page is being rewritten to describe every world of the bundle together. For now it describes one world, chosen above.

# Against ground truth

No ground truth is available for real worlds.

The backtest runs Model 2 at each as-of date on the synthetic world, using only observations published by then and re-estimating each time, and scores every sector total against the truth. The backtest's runs publish the model's own bands, unwidened. Backtest workspace: dsl-bundle__20261129T050758Z__seed2026112803. As-of dates: 2023-09-30, 2024-09-30, 2025-09-30, 2026-09-30.

- Error of the member median, in one of three units: for most quantities, the absolute log error, shown as a percentage; for utilization and load factor, the absolute difference in percentage points; for overdue orders, phantom orders and lost demand, which are often near zero, the absolute difference in months of the sector's output ("mo"). None where the truth or the median is zero.

- Mean error by horizon averages these over all sectors and quantities.

- Coverage: share of months with the truth inside the 90% band, for the bands as published (widened, see Band widening below) and for the model's own bands before widening ("unwidened"). Green: consistent with 90% or above given the number of values scored (within two binomial standard errors); amber: within four; red: further below. Coverage near 100% is not marked: it means the bands are wide, not wrong. Cells with fewer than 8 values are not colored.

## Errors by horizon

horizon | mean error | coverage, published | coverage, unwidened | values

history (last 12 months) | 0.096 | 90% | 90% | 8,008

nowcast | 0.116 | 91% | 91% | 728

forecast, 3 months ahead | 0.127 | 90% | 90% | 728

forecast, 6 months ahead | 0.136 | 91% | 91% | 728

forecast, 12 months ahead | 0.157 | 92% | 92% | 728

## Errors by sector and quantity

Error at each horizon, then coverage pooled over the horizons, since each horizon has only one value per as-of date: history (the last 12 months before each as-of date) and ahead (the nowcast and the 3-, 6- and 12-month forecasts). Coverage cells show published bands, then unwidened in gray; most rest on 44 values (history) and 16 (ahead), and hovering a cell gives its count.

sector | quantity | history (last 12 months) | nowcast | forecast, 3 months ahead | forecast, 6 months ahead | forecast, 12 months ahead | coverage, history | coverage, ahead

Sector 01 | Order book | 29.2% | 32.8% | 33.8% | 32.7% | 30.9% | 11% 11% | 25% 25%

Sector 01 | Overdue orders | 0.72 mo | 0.92 mo | 0.99 mo | 1.08 mo | 1.09 mo | 14% 14% | 25% 25%

Sector 01 | Capacity | 1.6% | 2.5% | 2.9% | 2.8% | 1.6% | 100% 100% | 100% 100%

Sector 01 | Finished inventory | 0.03 mo | 0.04 mo | 0.09 mo | 0.07 mo | 0.11 mo | 100% 100% | 100% 100%

Sector 01 | Input inventory | 8.3% | 7.4% | 7.7% | 7.5% | 6.1% | 93% 93% | 94% 94%

Sector 01 | Lead time | 29.4% | 33.6% | 33.5% | 32.7% | 27.0% | 27% 27% | 56% 56%

Sector 01 | New orders | 4.7% | 3.4% | 4.6% | 4.1% | 3.3% | 77% 77% | 100% 100%

Sector 01 | Output | 1.3% | 2.1% | 1.8% | 2.3% | 1.4% | 98% 98% | 100% 100%

Sector 01 | Phantom orders | 0.19 mo | 0.24 mo | 0.28 mo | 0.32 mo | 0.29 mo | 75% 75% | 75% 75%

Sector 01 | Price | 1.3% | 2.3% | 3.3% | 4.2% | 6.1% | 100% 100% | 94% 94%

Sector 01 | Shipments | 1.5% | 1.8% | 1.1% | 2.3% | 2.2% | 95% 95% | 100% 100%

Sector 01 | Unit cost | 7.1% | 5.9% | 5.7% | 5.1% | 4.5% | 64% 64% | 81% 81%

Sector 01 | Utilization | 1.2 pt | 2.5 pt | 2.1 pt | 2.6 pt | 2.0 pt | 100% 100% | 100% 100%

Sector 02 | Order book | 12.1% | 9.7% | 9.2% | 12.1% | 14.2% | 75% 75% | 88% 88%

Sector 02 | Overdue orders | 0.44 mo | 0.41 mo | 0.37 mo | 0.46 mo | 0.63 mo | 75% 75% | 88% 88%

Sector 02 | Capacity | 1.2% | 1.5% | 2.0% | 2.9% | 5.1% | 100% 100% | 100% 100%

Sector 02 | Finished inventory | 0.03 mo | 0.04 mo | 0.05 mo | 0.06 mo | 0.09 mo | 100% 100% | 100% 100%

Sector 02 | Input inventory | 15.6% | 16.1% | 17.0% | 16.0% | 16.2% | 77% 77% | 75% 75%

Sector 02 | Lead time | 8.4% | 6.8% | 7.4% | 10.2% | 14.0% | 100% 100% | 100% 100%

Sector 02 | New orders | 3.2% | 1.5% | 5.7% | 5.7% | 4.0% | 98% 98% | 100% 100%

Sector 02 | Output | 1.3% | 2.6% | 3.4% | 3.5% | 4.3% | 100% 100% | 94% 94%

Sector 02 | Phantom orders | 0.61 mo | 0.68 mo | 0.70 mo | 0.77 mo | 0.94 mo | 52% 52% | 94% 94%

Sector 02 | Price | 1.6% | 1.6% | 2.9% | 3.1% | 4.2% | 100% 100% | 100% 100%

Sector 02 | Shipments | 1.4% | 2.3% | 3.4% | 3.5% | 4.2% | 100% 100% | 94% 94%

Sector 02 | Unit cost | 3.3% | 2.2% | 2.1% | 2.1% | 2.3% | 100% 100% | 100% 100%

Sector 02 | Utilization | 0.9 pt | 1.3 pt | 1.9 pt | 2.9 pt | 4.1 pt | 100% 100% | 100% 100%

Sector 03 | Order book | 5.6% | 5.7% | 7.8% | 8.0% | 7.5% | 75% 75% | 69% 69%

Sector 03 | Capacity | 1.0% | 1.2% | 1.4% | 2.1% | 2.9% | 100% 100% | 100% 100%

Sector 03 | Finished inventory | 0.02 mo | 0.03 mo | 0.04 mo | 0.06 mo | 0.11 mo | 100% 100% | 100% 100%

Sector 03 | Lead time | 2.6% | 3.6% | 3.5% | 2.8% | 5.1% | 100% 100% | 100% 100%

Sector 03 | Load factor | 0.4 pt | 1.1 pt | 0.8 pt | 1.2 pt | 1.1 pt | 100% 100% | 100% 100%

Sector 03 | Lost demand | 0.03 mo | 0.04 mo | 0.04 mo | 0.04 mo | 0.03 mo | 98% 98% | 94% 94%

Sector 03 | New orders | 3.0% | 3.6% | 3.5% | 3.8% | 2.9% | 98% 98% | 94% 94%

Sector 03 | Output | 1.0% | 1.0% | 0.9% | 0.7% | 1.2% | 100% 100% | 100% 100%

Sector 03 | Price | 0.9% | 1.3% | 1.3% | 1.4% | 1.5% | 100% 100% | 100% 100%

Sector 03 | Shipments | 1.0% | 1.6% | 0.8% | 1.4% | 2.2% | 100% 100% | 100% 100%

Sector 03 | Unit cost | 3.4% | 2.3% | 3.3% | 3.6% | 2.1% | 100% 100% | 100% 100%

Sector 03 | Utilization | 0.3 pt | 0.3 pt | 0.9 pt | 1.6 pt | 2.7 pt | 100% 100% | 81% 81%

Sector 04 | Order book | 1.5% | 3.6% | 5.0% | 1.7% | 3.9% | 100% 100% | 94% 94%

Sector 04 | Capacity | 1.1% | 0.9% | 1.3% | 1.3% | 1.9% | 100% 100% | 100% 100%

Sector 04 | Lead time | 2.5% | 1.9% | 3.5% | 2.0% | 0.4% | 100% 100% | 100% 100%

Sector 04 | Load factor | 0.7 pt | 1.3 pt | 2.3 pt | 2.1 pt | 1.8 pt | 100% 100% | 94% 94%

Sector 04 | Lost demand | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 98% 98% | 75% 75%

Sector 04 | New orders | 1.9% | 4.8% | 5.3% | 0.9% | 4.1% | 98% 98% | 100% 100%

Sector 04 | Output | 0.9% | 1.9% | 1.9% | 3.1% | 1.5% | 100% 100% | 100% 100%

Sector 04 | Price | 4.2% | 4.8% | 6.5% | 6.1% | 5.3% | 82% 82% | 81% 81%

Sector 04 | Shipments | 1.1% | 2.0% | 3.1% | 3.8% | 3.2% | 100% 100% | 94% 94%

Sector 04 | Unit cost | 4.9% | 5.3% | 5.4% | 3.6% | 3.1% | 100% 100% | 94% 94%

Sector 04 | Utilization | 0.5 pt | 0.8 pt | 0.8 pt | 1.4 pt | 0.5 pt | 100% 100% | 100% 100%

Sector 05 | Order book | 3.2% | 4.0% | 3.9% | 3.1% | 2.6% | 93% 93% | 100% 100%

Sector 05 | Overdue orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 68% 68% | 75% 75%

Sector 05 | Capacity | 0.9% | 1.4% | 1.4% | 0.8% | 3.1% | 100% 100% | 100% 100%

Sector 05 | Capacity announced | 19.1% | 14.2% | 13.4% | 33.2% | 17.7% | 91% 91% | 94% 94%

Sector 05 | Capacity in use | 0.5% | 0.5% | 0.5% | 0.5% | 0.4% | 100% 100% | 100% 100%

Sector 05 | Capacity under construction | 14.8% | 14.1% | 13.7% | 13.5% | 12.7% | 98% 98% | 88% 88%

Sector 05 | Lead time | 2.1% | 3.3% | 2.0% | 1.8% | 1.2% | 95% 95% | 100% 100%

Sector 05 | New orders | 3.4% | 2.0% | 2.0% | 3.2% | 2.1% | 89% 89% | 100% 100%

Sector 05 | Output | 0.5% | 0.5% | 0.5% | 0.5% | 0.4% | 100% 100% | 100% 100%

Sector 05 | Phantom orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 45% 45% | 44% 44%

Sector 05 | Price | 0.7% | 1.0% | 1.1% | 1.3% | 1.7% | 100% 100% | 100% 100%

Sector 05 | Shipments | 2.5% | 2.5% | 1.1% | 1.1% | 1.8% | 91% 91% | 100% 100%

Sector 05 | Unit cost | 1.2% | 1.0% | 1.3% | 1.1% | 1.2% | 100% 100% | 100% 100%

Sector 05 | Utilization | 0.6 pt | 0.8 pt | 0.9 pt | 0.5 pt | 2.1 pt | 100% 100% | 100% 100%

Sector 06 | Order book | 2.0% | 4.9% | 4.0% | 3.8% | 5.4% | 100% 100% | 100% 100%

Sector 06 | Overdue orders | 0.08 mo | 0.09 mo | 0.12 mo | 0.12 mo | 0.11 mo | 55% 55% | 75% 75%

Sector 06 | Capacity | 0.7% | 1.3% | 1.2% | 0.8% | 1.1% | 100% 100% | 100% 100%

Sector 06 | Capacity announced | 14.5% | 16.6% | 13.8% | 7.9% | 16.6% | 100% 100% | 100% 100%

Sector 06 | Capacity under construction | 15.6% | 15.6% | 15.3% | 14.3% | 12.7% | 100% 100% | 100% 100%

Sector 06 | Finished inventory | 0.01 mo | 0.01 mo | 0.02 mo | 0.04 mo | 0.01 mo | 100% 100% | 100% 100%

Sector 06 | Input inventory | 4.0% | 4.0% | 4.4% | 4.0% | 2.7% | 100% 100% | 100% 100%

Sector 06 | Lead time | 6.3% | 8.4% | 10.8% | 9.4% | 11.6% | 75% 75% | 75% 75%

Sector 06 | New orders | 2.1% | 3.1% | 2.9% | 1.4% | 3.5% | 100% 100% | 100% 100%

Sector 06 | Output | 0.8% | 1.7% | 1.2% | 2.3% | 2.6% | 100% 100% | 100% 100%

Sector 06 | Phantom orders | 0.01 mo | 0.02 mo | 0.03 mo | 0.03 mo | 0.03 mo | 95% 95% | 94% 94%

Sector 06 | Price | 1.0% | 1.4% | 2.1% | 2.0% | 3.3% | 100% 100% | 100% 100%

Sector 06 | Shipments | 0.9% | 1.6% | 1.5% | 2.1% | 2.9% | 100% 100% | 100% 100%

Sector 06 | Unit cost | 5.2% | 5.1% | 5.4% | 5.8% | 3.3% | 100% 100% | 100% 100%

Sector 06 | Utilization | 0.5 pt | 0.6 pt | 1.0 pt | 1.1 pt | 1.8 pt | 100% 100% | 100% 100%

Sector 07 | Order book | 18.6% | 22.1% | 23.4% | 22.5% | 26.0% | 75% 75% | 75% 75%

Sector 07 | Overdue orders | 2.76 mo | 3.56 mo | 4.01 mo | 4.15 mo | 4.72 mo | 75% 75% | 75% 75%

Sector 07 | Capacity | 1.7% | 1.1% | 1.3% | 1.5% | 3.1% | 100% 100% | 100% 100%

Sector 07 | Finished inventory | 1.41 mo | 1.78 mo | 2.06 mo | 2.29 mo | 3.18 mo | 100% 100% | 100% 100%

Sector 07 | Input inventory | 40.9% | 42.7% | 43.0% | 43.4% | 44.2% | 50% 50% | 56% 56%

Sector 07 | Lead time | 28.5% | 34.4% | 39.7% | 41.9% | 49.1% | 75% 75% | 69% 69%

Sector 07 | New orders | 27.3% | 26.2% | 20.5% | 18.2% | 30.3% | 86% 86% | 94% 94%

Sector 07 | Output | 13.0% | 12.9% | 12.6% | 12.3% | 13.7% | 100% 100% | 100% 100%

Sector 07 | Phantom orders | 2.65 mo | 3.58 mo | 3.92 mo | 3.79 mo | 4.39 mo | 75% 75% | 75% 75%

Sector 07 | Price | 22.7% | 35.5% | 53.5% | 68.6% | 85.1% | 100% 100% | 63% 63%

Sector 07 | Shipments | 14.6% | 19.4% | 21.1% | 24.0% | 25.7% | 100% 100% | 88% 88%

Sector 07 | Unit cost | 14.9% | 18.3% | 18.3% | 21.3% | 23.0% | 77% 77% | 94% 94%

Sector 07 | Utilization | 5.4 pt | 5.9 pt | 5.9 pt | 6.0 pt | 5.4 pt | 100% 100% | 100% 100%

Sector 08 | Order book | 2.9% | 1.3% | 2.8% | 1.9% | 2.1% | 93% 93% | 100% 100%

Sector 08 | Overdue orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 82% 82% | 94% 94%

Sector 08 | Capacity | 0.9% | 0.5% | 0.9% | 0.9% | 0.5% | 100% 100% | 100% 100%

Sector 08 | Finished inventory | 0.02 mo | 0.03 mo | 0.06 mo | 0.04 mo | 0.14 mo | 100% 100% | 94% 94%

Sector 08 | Input inventory | 15.1% | 14.5% | 14.0% | 16.2% | 14.1% | 84% 84% | 100% 100%

Sector 08 | Lead time | 4.3% | 4.5% | 3.3% | 3.5% | 15.8% | 100% 100% | 100% 100%

Sector 08 | New orders | 1.5% | 3.1% | 4.2% | 2.4% | 2.6% | 98% 98% | 100% 100%

Sector 08 | Output | 1.1% | 1.7% | 3.5% | 3.0% | 2.7% | 100% 100% | 100% 100%

Sector 08 | Phantom orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 98% 98% | 100% 100%

Sector 08 | Price | 1.7% | 3.4% | 6.1% | 7.1% | 13.6% | 100% 100% | 88% 88%

Sector 08 | Shipments | 1.2% | 2.0% | 3.2% | 3.5% | 1.5% | 100% 100% | 100% 100%

Sector 08 | Unit cost | 5.8% | 5.7% | 7.4% | 8.0% | 13.7% | 98% 98% | 75% 75%

Sector 08 | Utilization | 0.4 pt | 0.9 pt | 1.9 pt | 2.2 pt | 1.9 pt | 100% 100% | 100% 100%

Sector 09 | Order book | 1.3% | 1.5% | 0.9% | 2.0% | 1.5% | 100% 100% | 100% 100%

Sector 09 | Capacity | 0.6% | 0.9% | 1.5% | 2.2% | 2.6% | 100% 100% | 100% 100%

Sector 09 | Finished inventory | 0.06 mo | 0.06 mo | 0.09 mo | 0.13 mo | 0.22 mo | 100% 100% | 100% 100%

Sector 09 | Lead time | 36.2% | 37.6% | 39.1% | 38.1% | 37.8% | 0% 0% | 6% 6%

Sector 09 | Load factor | 0.7 pt | 0.8 pt | 0.9 pt | 1.7 pt | 1.4 pt | 100% 100% | 100% 100%

Sector 09 | Lost demand | 0.00 mo | 0.00 mo | 0.00 mo | 0.01 mo | 0.01 mo | 100% 100% | 100% 100%

Sector 09 | New orders | 1.4% | 1.7% | 0.4% | 2.3% | 1.7% | 100% 100% | 100% 100%

Sector 09 | Output | 0.6% | 0.7% | 0.9% | 1.3% | 1.5% | 100% 100% | 100% 100%

Sector 09 | Price | 0.9% | 1.2% | 2.0% | 1.0% | 0.9% | 100% 100% | 100% 100%

Sector 09 | Shipments | 0.8% | 0.4% | 1.4% | 1.9% | 1.8% | 100% 100% | 100% 100%

Sector 09 | Unit cost | 3.2% | 2.4% | 2.8% | 2.4% | 2.1% | 100% 100% | 100% 100%

Sector 09 | Utilization | 0.4 pt | 0.4 pt | 0.6 pt | 0.9 pt | 1.2 pt | 100% 100% | 100% 100%

Sector 10 | Order book | 6.8% | 8.2% | 8.5% | 8.8% | 9.9% | 75% 75% | 56% 56%

Sector 10 | Capacity | 0.6% | 0.8% | 0.9% | 0.8% | 2.0% | 100% 100% | 100% 100%

Sector 10 | Lead time | 7.4% | 8.1% | 8.7% | 8.5% | 10.8% | 50% 50% | 31% 31%

Sector 10 | Load factor | 0.6 pt | 0.8 pt | 1.0 pt | 0.8 pt | 1.1 pt | 100% 100% | 100% 100%

Sector 10 | Lost demand | 0.06 mo | 0.07 mo | 0.08 mo | 0.09 mo | 0.11 mo | 50% 50% | 38% 38%

Sector 10 | New orders | 2.3% | 1.4% | 1.3% | 1.6% | 1.6% | 100% 100% | 100% 100%

Sector 10 | Output | 0.8% | 0.8% | 1.6% | 1.9% | 1.1% | 98% 98% | 100% 100%

Sector 10 | Price | 1.1% | 2.1% | 2.6% | 1.9% | 2.5% | 100% 100% | 100% 100%

Sector 10 | Shipments | 0.9% | 1.2% | 1.4% | 2.0% | 1.4% | 100% 100% | 100% 100%

Sector 10 | Unit cost | 7.7% | 7.0% | 6.2% | 6.8% | 5.9% | 75% 75% | 75% 75%

Sector 10 | Utilization | 0.6 pt | 1.0 pt | 0.6 pt | 1.5 pt | 0.9 pt | 100% 100% | 100% 100%

Sector 11 | Order book | 8.3% | 13.3% | 12.7% | 18.9% | 13.4% | 89% 89% | 94% 94%

Sector 11 | Overdue orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.01 mo | 0.00 mo | 100% 100% | 94% 94%

Sector 11 | Capacity | 0.8% | 0.8% | 1.7% | 2.4% | 2.6% | 100% 100% | 94% 94%

Sector 11 | Capacity announced | 24.6% | 31.8% | 23.1% | 28.8% | 15.4% | 75% 75% | 75% 75%

Sector 11 | Capacity in use | 0.7% | 0.9% | 1.0% | 1.0% | 1.1% | 100% 100% | 100% 100%

Sector 11 | Capacity under construction | 14.8% | 15.3% | 15.7% | 16.0% | 16.9% | 75% 75% | 75% 75%

Sector 11 | Lead time | 7.8% | 13.3% | 12.3% | 22.5% | 9.5% | 50% 50% | 75% 75%

Sector 11 | New orders | 2.7% | 5.4% | 4.0% | 1.4% | 4.1% | 100% 100% | 100% 100%

Sector 11 | Output | 0.7% | 0.9% | 1.0% | 1.0% | 1.1% | 100% 100% | 100% 100%

Sector 11 | Phantom orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 91% 91% | 81% 81%

Sector 11 | Price | 0.9% | 1.0% | 1.7% | 1.8% | 2.6% | 100% 100% | 100% 100%

Sector 11 | Shipments | 2.3% | 8.3% | 7.6% | 21.8% | 14.8% | 100% 100% | 88% 88%

Sector 11 | Unit cost | 13.4% | 14.0% | 14.0% | 14.2% | 15.1% | 0% 0% | 19% 19%

Sector 11 | Utilization | 0.6 pt | 0.7 pt | 1.0 pt | 2.2 pt | 2.5 pt | 100% 100% | 88% 88%

Sector 12 | Order book | 3.8% | 2.7% | 2.9% | 3.9% | 6.2% | 86% 86% | 100% 100%

Sector 12 | Overdue orders | 0.33 mo | 0.31 mo | 0.33 mo | 0.32 mo | 0.33 mo | 45% 45% | 56% 56%

Sector 12 | Capacity | 1.2% | 2.5% | 1.5% | 3.1% | 5.0% | 100% 100% | 88% 88%

Sector 12 | Capacity announced | 24.0% | 36.4% | 21.5% | 12.8% | 47.2% | 82% 82% | 94% 94%

Sector 12 | Capacity under construction | 10.3% | 11.2% | 11.2% | 12.9% | 13.3% | 77% 77% | 69% 69%

Sector 12 | Finished inventory | 0.01 mo | 0.02 mo | 0.03 mo | 0.03 mo | 0.06 mo | 98% 98% | 88% 88%

Sector 12 | Input inventory | 11.5% | 12.3% | 11.2% | 11.6% | 13.9% | 52% 52% | 69% 69%

Sector 12 | Lead time | 4.1% | 3.9% | 4.7% | 4.6% | 8.5% | 91% 91% | 94% 94%

Sector 12 | New orders | 3.6% | 1.8% | 3.1% | 4.3% | 1.0% | 95% 95% | 100% 100%

Sector 12 | Output | 1.3% | 2.1% | 1.3% | 2.2% | 1.3% | 98% 98% | 100% 100%

Sector 12 | Phantom orders | 0.14 mo | 0.15 mo | 0.16 mo | 0.17 mo | 0.14 mo | 30% 30% | 56% 56%

Sector 12 | Price | 1.4% | 0.8% | 2.6% | 3.7% | 7.0% | 100% 100% | 100% 100%

Sector 12 | Shipments | 1.3% | 1.9% | 2.0% | 2.1% | 1.8% | 100% 100% | 100% 100%

Sector 12 | Unit cost | 4.0% | 4.7% | 7.6% | 6.5% | 8.9% | 95% 95% | 100% 100%

Sector 12 | Utilization | 0.7 pt | 0.7 pt | 1.5 pt | 1.0 pt | 2.4 pt | 100% 100% | 100% 100%

Sector 13 | Order book | 4.1% | 5.5% | 5.1% | 3.7% | 4.8% | 86% 86% | 100% 100%

Sector 13 | Overdue orders | 0.04 mo | 0.04 mo | 0.05 mo | 0.06 mo | 0.03 mo | 91% 91% | 100% 100%

Sector 13 | Capacity | 0.7% | 0.8% | 1.0% | 1.6% | 3.0% | 100% 100% | 100% 100%

Sector 13 | Finished inventory | 0.01 mo | 0.01 mo | 0.02 mo | 0.02 mo | 0.04 mo | 100% 100% | 100% 100%

Sector 13 | Input inventory | 3.7% | 4.1% | 4.0% | 4.8% | 3.1% | 100% 100% | 100% 100%

Sector 13 | Lead time | 14.7% | 16.3% | 14.3% | 13.5% | 15.6% | 59% 59% | 94% 94%

Sector 13 | New orders | 2.4% | 3.7% | 2.0% | 1.1% | 3.9% | 91% 91% | 100% 100%

Sector 13 | Output | 0.8% | 1.0% | 1.8% | 2.3% | 2.7% | 98% 98% | 100% 100%

Sector 13 | Phantom orders | 0.03 mo | 0.03 mo | 0.05 mo | 0.06 mo | 0.07 mo | 73% 73% | 100% 100%

Sector 13 | Price | 1.6% | 1.7% | 2.0% | 2.2% | 11.1% | 100% 100% | 100% 100%

Sector 13 | Shipments | 0.8% | 1.5% | 2.2% | 2.3% | 3.0% | 100% 100% | 100% 100%

Sector 13 | Unit cost | 2.9% | 2.8% | 3.0% | 3.6% | 3.2% | 100% 100% | 100% 100%

Sector 13 | Utilization | 0.5 pt | 1.0 pt | 0.9 pt | 0.9 pt | 2.6 pt | 100% 100% | 100% 100%

Sector 14 | Order book | 4.8% | 6.2% | 6.2% | 6.5% | 6.3% | 91% 91% | 100% 100%

Sector 14 | Overdue orders | 0.05 mo | 0.08 mo | 0.10 mo | 0.08 mo | 0.15 mo | 89% 89% | 100% 100%

Sector 14 | Capacity | 1.0% | 1.5% | 4.0% | 3.7% | 4.7% | 100% 100% | 100% 100%

Sector 14 | Finished inventory | 0.04 mo | 0.05 mo | 0.10 mo | 0.15 mo | 0.29 mo | 100% 100% | 81% 81%

Sector 14 | Input inventory | 2.1% | 2.5% | 4.3% | 5.7% | 7.2% | 100% 100% | 100% 100%

Sector 14 | Lead time | 2.9% | 4.8% | 6.4% | 8.2% | 13.5% | 100% 100% | 81% 81%

Sector 14 | New orders | 2.9% | 1.9% | 2.5% | 6.7% | 5.2% | 95% 95% | 100% 100%

Sector 14 | Output | 0.9% | 0.9% | 4.5% | 7.9% | 6.6% | 100% 100% | 94% 94%

Sector 14 | Phantom orders | 0.01 mo | 0.01 mo | 0.01 mo | 0.01 mo | 0.01 mo | 93% 93% | 100% 100%

Sector 14 | Price | 1.8% | 4.0% | 4.9% | 5.5% | 3.6% | 100% 100% | 100% 100%

Sector 14 | Shipments | 0.9% | 1.3% | 4.2% | 5.8% | 6.4% | 100% 100% | 81% 81%

Sector 14 | Unit cost | 4.3% | 4.0% | 6.6% | 7.8% | 5.9% | 98% 98% | 100% 100%

Sector 14 | Utilization | 0.5 pt | 0.7 pt | 3.0 pt | 4.7 pt | 3.9 pt | 100% 100% | 94% 94%

## Band widening

The members omit some uncertainty: weakly identified group means and sector parameters, and model error. The site's run therefore widens each published sector band around its median by a factor per status (PLAN decision 17). This run uses .

## Parameter recovery

Each row compares fitted with true parameters of the tracked entities in this run's fit, in prior sds.

- Bias: mean of fit minus truth.

- RMSE: root mean square of fit minus truth.

- Correlation: correlation of fit and truth across entities, which shows whether the fit recovers differences between entities.

No truth available.
