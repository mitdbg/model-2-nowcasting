<!-- Evaluation › Against ground truth, for forecast 6b8fef23-5528-59dd-b73d-e5eb12a2e000; the page: https://mitdbg.github.io/model-2-nowcasting/previous/accuracy.html?set=6b8fef23-5528-59dd-b73d-e5eb12a2e000; inputs 5fc755da08ff4fb5 -->

World shown  5 of 5 worlds in this bundle

In progress. This page is being rewritten to describe every world of the bundle together. For now it describes one world, chosen above.

# Against ground truth

No ground truth is available for real worlds.

The backtest runs Model 2 at each as-of date on the synthetic world, using only observations published by then and re-estimating each time, and scores every sector total against the truth. The backtest's runs publish the model's own bands, unwidened. Backtest workspace: dsl-bundle__20261129T050758Z__seed2026112804. As-of dates: 2023-09-30, 2024-09-30, 2025-09-30, 2026-09-30.

- Error of the member median, in one of three units: for most quantities, the absolute log error, shown as a percentage; for utilization and load factor, the absolute difference in percentage points; for overdue orders, phantom orders and lost demand, which are often near zero, the absolute difference in months of the sector's output ("mo"). None where the truth or the median is zero.

- Mean error by horizon averages these over all sectors and quantities.

- Coverage: share of months with the truth inside the 90% band, for the bands as published (widened, see Band widening below) and for the model's own bands before widening ("unwidened"). Green: consistent with 90% or above given the number of values scored (within two binomial standard errors); amber: within four; red: further below. Coverage near 100% is not marked: it means the bands are wide, not wrong. Cells with fewer than 8 values are not colored.

## Errors by horizon

horizon | mean error | coverage, published | coverage, unwidened | values

history (last 12 months) | 0.049 | 94% | 94% | 8,008

nowcast | 0.057 | 95% | 95% | 728

forecast, 3 months ahead | 0.061 | 95% | 95% | 728

forecast, 6 months ahead | 0.065 | 95% | 95% | 728

forecast, 12 months ahead | 0.074 | 93% | 93% | 728

## Errors by sector and quantity

Error at each horizon, then coverage pooled over the horizons, since each horizon has only one value per as-of date: history (the last 12 months before each as-of date) and ahead (the nowcast and the 3-, 6- and 12-month forecasts). Coverage cells show published bands, then unwidened in gray; most rest on 44 values (history) and 16 (ahead), and hovering a cell gives its count.

sector | quantity | history (last 12 months) | nowcast | forecast, 3 months ahead | forecast, 6 months ahead | forecast, 12 months ahead | coverage, history | coverage, ahead

Sector 01 | Order book | 1.7% | 4.5% | 3.4% | 3.6% | 6.0% | 100% 100% | 88% 88%

Sector 01 | Overdue orders | 0.02 mo | 0.02 mo | 0.04 mo | 0.03 mo | 0.06 mo | 91% 91% | 94% 94%

Sector 01 | Capacity | 1.4% | 1.9% | 1.8% | 2.0% | 3.5% | 100% 100% | 100% 100%

Sector 01 | Finished inventory | 0.02 mo | 0.03 mo | 0.02 mo | 0.03 mo | 0.03 mo | 91% 91% | 88% 88%

Sector 01 | Input inventory | 6.7% | 8.9% | 9.0% | 7.3% | 3.9% | 77% 77% | 88% 88%

Sector 01 | Lead time | 2.5% | 3.7% | 1.1% | 6.0% | 5.9% | 100% 100% | 94% 94%

Sector 01 | New orders | 3.3% | 8.0% | 1.5% | 5.4% | 8.9% | 95% 95% | 88% 88%

Sector 01 | Output | 1.3% | 1.4% | 2.5% | 5.1% | 3.7% | 100% 100% | 100% 100%

Sector 01 | Phantom orders | 0.00 mo | 0.01 mo | 0.01 mo | 0.01 mo | 0.01 mo | 95% 95% | 100% 100%

Sector 01 | Price | 2.7% | 3.1% | 3.0% | 3.8% | 9.2% | 100% 100% | 100% 100%

Sector 01 | Shipments | 1.2% | 1.2% | 3.1% | 4.3% | 3.2% | 100% 100% | 94% 94%

Sector 01 | Unit cost | 6.5% | 6.9% | 3.9% | 7.2% | 11.5% | 95% 95% | 94% 94%

Sector 01 | Utilization | 0.7 pt | 0.7 pt | 1.0 pt | 2.3 pt | 2.6 pt | 100% 100% | 100% 100%

Sector 02 | Order book | 3.7% | 2.5% | 3.1% | 4.2% | 9.0% | 100% 100% | 100% 100%

Sector 02 | Overdue orders | 0.07 mo | 0.10 mo | 0.12 mo | 0.18 mo | 0.54 mo | 100% 100% | 100% 100%

Sector 02 | Capacity | 1.0% | 1.2% | 1.3% | 1.9% | 3.6% | 100% 100% | 100% 100%

Sector 02 | Finished inventory | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 100% 100% | 100% 100%

Sector 02 | Input inventory | 6.6% | 6.3% | 6.4% | 7.3% | 9.8% | 100% 100% | 100% 100%

Sector 02 | Lead time | 3.4% | 3.1% | 3.2% | 2.5% | 8.7% | 100% 100% | 100% 100%

Sector 02 | New orders | 2.3% | 3.3% | 4.2% | 4.9% | 3.5% | 100% 100% | 100% 100%

Sector 02 | Output | 1.0% | 1.5% | 2.1% | 2.9% | 4.3% | 100% 100% | 100% 100%

Sector 02 | Phantom orders | 0.11 mo | 0.17 mo | 0.21 mo | 0.29 mo | 0.60 mo | 100% 100% | 100% 100%

Sector 02 | Price | 1.2% | 1.9% | 3.1% | 3.8% | 5.3% | 100% 100% | 100% 100%

Sector 02 | Shipments | 1.1% | 1.6% | 2.1% | 2.9% | 4.3% | 100% 100% | 100% 100%

Sector 02 | Unit cost | 1.5% | 2.0% | 1.9% | 1.6% | 1.8% | 100% 100% | 100% 100%

Sector 02 | Utilization | 0.4 pt | 0.7 pt | 1.0 pt | 1.0 pt | 0.5 pt | 100% 100% | 100% 100%

Sector 03 | Order book | 2.7% | 5.4% | 3.3% | 5.4% | 3.3% | 98% 98% | 94% 94%

Sector 03 | Capacity | 1.9% | 1.9% | 2.6% | 3.4% | 3.8% | 100% 100% | 100% 100%

Sector 03 | Finished inventory | 0.02 mo | 0.04 mo | 0.06 mo | 0.06 mo | 0.11 mo | 98% 98% | 81% 81%

Sector 03 | Lead time | 3.6% | 3.9% | 4.7% | 5.7% | 5.7% | 98% 98% | 100% 100%

Sector 03 | Load factor | 0.5 pt | 1.2 pt | 1.5 pt | 0.9 pt | 1.3 pt | 95% 95% | 94% 94%

Sector 03 | Lost demand | 0.05 mo | 0.08 mo | 0.10 mo | 0.07 mo | 0.12 mo | 82% 82% | 94% 94%

Sector 03 | New orders | 4.3% | 15.9% | 8.5% | 13.9% | 12.5% | 95% 95% | 88% 88%

Sector 03 | Output | 1.7% | 1.5% | 2.2% | 2.3% | 3.0% | 100% 100% | 94% 94%

Sector 03 | Price | 1.8% | 2.7% | 2.5% | 4.4% | 4.0% | 100% 100% | 100% 100%

Sector 03 | Shipments | 1.7% | 1.8% | 2.5% | 2.8% | 2.8% | 100% 100% | 100% 100%

Sector 03 | Unit cost | 2.5% | 3.3% | 4.0% | 3.6% | 4.0% | 100% 100% | 100% 100%

Sector 03 | Utilization | 0.4 pt | 0.5 pt | 0.7 pt | 0.9 pt | 0.5 pt | 100% 100% | 100% 100%

Sector 04 | Order book | 5.0% | 5.4% | 4.3% | 4.8% | 5.2% | 100% 100% | 100% 100%

Sector 04 | Capacity | 1.7% | 1.7% | 1.8% | 1.8% | 2.0% | 100% 100% | 100% 100%

Sector 04 | Lead time | 2.0% | 1.8% | 1.9% | 2.4% | 2.4% | 100% 100% | 100% 100%

Sector 04 | Load factor | 0.7 pt | 0.8 pt | 1.2 pt | 1.2 pt | 1.7 pt | 100% 100% | 100% 100%

Sector 04 | Lost demand | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 100% 100% | 100% 100%

Sector 04 | New orders | 2.2% | 3.1% | 1.5% | 4.5% | 4.1% | 100% 100% | 100% 100%

Sector 04 | Output | 1.6% | 1.3% | 0.8% | 2.1% | 1.5% | 100% 100% | 100% 100%

Sector 04 | Price | 1.7% | 2.0% | 2.2% | 2.7% | 3.6% | 100% 100% | 100% 100%

Sector 04 | Shipments | 1.8% | 2.2% | 2.2% | 1.6% | 2.6% | 100% 100% | 100% 100%

Sector 04 | Unit cost | 4.8% | 4.1% | 4.5% | 4.7% | 5.9% | 100% 100% | 100% 100%

Sector 04 | Utilization | 0.5 pt | 0.9 pt | 1.2 pt | 1.0 pt | 1.3 pt | 100% 100% | 100% 100%

Sector 05 | Order book | 11.1% | 11.1% | 8.3% | 11.1% | 17.5% | 30% 30% | 63% 63%

Sector 05 | Overdue orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 82% 82% | 75% 75%

Sector 05 | Capacity | 1.1% | 1.4% | 1.7% | 2.0% | 2.1% | 100% 100% | 100% 100%

Sector 05 | Capacity announced | 9.8% | 9.2% | 6.5% | 9.2% | 3.7% | 100% 100% | 100% 100%

Sector 05 | Capacity in use | 0.7% | 0.6% | 0.7% | 0.8% | 1.2% | 100% 100% | 100% 100%

Sector 05 | Capacity under construction | 13.9% | 15.0% | 15.2% | 15.3% | 15.7% | 84% 84% | 75% 75%

Sector 05 | Lead time | 10.3% | 9.5% | 7.8% | 10.2% | 13.1% | 27% 27% | 56% 56%

Sector 05 | New orders | 2.2% | 5.8% | 4.8% | 2.5% | 7.2% | 98% 98% | 88% 88%

Sector 05 | Output | 0.7% | 0.6% | 0.7% | 0.8% | 1.2% | 100% 100% | 100% 100%

Sector 05 | Phantom orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 100% 100% | 81% 81%

Sector 05 | Price | 0.6% | 0.7% | 0.8% | 0.9% | 1.4% | 100% 100% | 100% 100%

Sector 05 | Shipments | 2.2% | 2.5% | 3.4% | 3.3% | 3.0% | 98% 98% | 100% 100%

Sector 05 | Unit cost | 5.6% | 5.3% | 5.1% | 5.0% | 5.0% | 100% 100% | 100% 100%

Sector 05 | Utilization | 0.8 pt | 1.0 pt | 1.2 pt | 1.4 pt | 0.9 pt | 98% 98% | 94% 94%

Sector 06 | Order book | 2.5% | 2.1% | 2.3% | 5.0% | 2.9% | 100% 100% | 100% 100%

Sector 06 | Overdue orders | 0.02 mo | 0.03 mo | 0.05 mo | 0.08 mo | 0.10 mo | 100% 100% | 100% 100%

Sector 06 | Capacity | 0.8% | 0.8% | 0.8% | 1.0% | 1.6% | 100% 100% | 100% 100%

Sector 06 | Capacity announced | 20.2% | 31.1% | 36.3% | 18.3% | 36.2% | 100% 100% | 94% 94%

Sector 06 | Capacity under construction | 18.5% | 20.5% | 21.0% | 21.3% | 20.2% | 73% 73% | 75% 75%

Sector 06 | Finished inventory | 0.02 mo | 0.03 mo | 0.03 mo | 0.03 mo | 0.03 mo | 100% 100% | 100% 100%

Sector 06 | Input inventory | 18.9% | 20.1% | 18.6% | 18.7% | 20.4% | 50% 50% | 44% 44%

Sector 06 | Lead time | 9.0% | 10.9% | 11.7% | 13.2% | 11.0% | 100% 100% | 100% 100%

Sector 06 | New orders | 3.8% | 3.0% | 4.4% | 4.5% | 0.9% | 86% 86% | 100% 100%

Sector 06 | Output | 0.9% | 0.6% | 1.6% | 0.8% | 1.1% | 100% 100% | 100% 100%

Sector 06 | Phantom orders | 0.09 mo | 0.10 mo | 0.13 mo | 0.18 mo | 0.11 mo | 70% 70% | 94% 94%

Sector 06 | Price | 3.7% | 4.0% | 6.6% | 9.8% | 10.8% | 100% 100% | 100% 100%

Sector 06 | Shipments | 1.1% | 0.5% | 1.8% | 1.0% | 1.0% | 100% 100% | 100% 100%

Sector 06 | Unit cost | 9.1% | 8.9% | 9.6% | 10.2% | 10.3% | 93% 93% | 100% 100%

Sector 06 | Utilization | 0.7 pt | 0.8 pt | 1.1 pt | 1.2 pt | 1.8 pt | 100% 100% | 94% 94%

Sector 07 | Order book | 3.0% | 2.2% | 2.9% | 2.1% | 1.8% | 100% 100% | 100% 100%

Sector 07 | Overdue orders | 0.02 mo | 0.02 mo | 0.02 mo | 0.02 mo | 0.02 mo | 100% 100% | 100% 100%

Sector 07 | Capacity | 1.4% | 1.0% | 1.7% | 2.3% | 2.8% | 100% 100% | 100% 100%

Sector 07 | Finished inventory | 0.01 mo | 0.01 mo | 0.01 mo | 0.02 mo | 0.01 mo | 98% 98% | 94% 94%

Sector 07 | Input inventory | 17.1% | 17.4% | 16.5% | 19.6% | 15.3% | 100% 100% | 94% 94%

Sector 07 | Lead time | 5.0% | 5.3% | 6.6% | 6.1% | 6.6% | 100% 100% | 100% 100%

Sector 07 | New orders | 2.1% | 2.1% | 2.5% | 1.5% | 1.9% | 98% 98% | 100% 100%

Sector 07 | Output | 1.6% | 1.0% | 1.4% | 1.1% | 0.7% | 100% 100% | 100% 100%

Sector 07 | Phantom orders | 0.01 mo | 0.02 mo | 0.02 mo | 0.02 mo | 0.02 mo | 100% 100% | 100% 100%

Sector 07 | Price | 1.5% | 1.1% | 2.1% | 1.8% | 2.5% | 100% 100% | 100% 100%

Sector 07 | Shipments | 1.7% | 0.7% | 1.3% | 0.7% | 0.7% | 100% 100% | 100% 100%

Sector 07 | Unit cost | 6.0% | 5.3% | 4.6% | 4.7% | 4.0% | 100% 100% | 100% 100%

Sector 07 | Utilization | 0.7 pt | 1.0 pt | 0.5 pt | 1.8 pt | 2.0 pt | 100% 100% | 100% 100%

Sector 08 | Order book | 2.6% | 2.9% | 2.2% | 2.4% | 3.0% | 100% 100% | 100% 100%

Sector 08 | Overdue orders | 0.03 mo | 0.03 mo | 0.02 mo | 0.02 mo | 0.03 mo | 98% 98% | 100% 100%

Sector 08 | Capacity | 1.1% | 0.7% | 0.8% | 1.0% | 1.5% | 100% 100% | 100% 100%

Sector 08 | Finished inventory | 0.00 mo | 0.01 mo | 0.01 mo | 0.01 mo | 0.01 mo | 100% 100% | 100% 100%

Sector 08 | Input inventory | 12.0% | 11.7% | 13.2% | 12.3% | 10.8% | 100% 100% | 100% 100%

Sector 08 | Lead time | 1.2% | 1.5% | 1.6% | 1.0% | 2.4% | 100% 100% | 100% 100%

Sector 08 | New orders | 2.2% | 1.6% | 1.9% | 2.3% | 1.6% | 98% 98% | 100% 100%

Sector 08 | Output | 1.3% | 2.4% | 1.8% | 1.6% | 1.4% | 100% 100% | 100% 100%

Sector 08 | Phantom orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 100% 100% | 100% 100%

Sector 08 | Price | 1.4% | 2.0% | 1.9% | 1.9% | 1.6% | 100% 100% | 100% 100%

Sector 08 | Shipments | 1.3% | 2.2% | 1.7% | 1.3% | 1.1% | 100% 100% | 100% 100%

Sector 08 | Unit cost | 1.5% | 1.3% | 1.5% | 1.7% | 1.9% | 100% 100% | 100% 100%

Sector 08 | Utilization | 0.6 pt | 0.9 pt | 0.6 pt | 0.8 pt | 1.5 pt | 100% 100% | 100% 100%

Sector 09 | Order book | 2.9% | 2.9% | 4.0% | 4.0% | 3.9% | 100% 100% | 100% 100%

Sector 09 | Capacity | 1.0% | 0.6% | 1.5% | 1.1% | 1.3% | 100% 100% | 100% 100%

Sector 09 | Finished inventory | 0.08 mo | 0.09 mo | 0.12 mo | 0.10 mo | 0.09 mo | 100% 100% | 100% 100%

Sector 09 | Lead time | 9.0% | 11.4% | 11.6% | 10.3% | 14.0% | 100% 100% | 100% 100%

Sector 09 | Load factor | 0.9 pt | 2.3 pt | 1.9 pt | 1.3 pt | 1.5 pt | 100% 100% | 100% 100%

Sector 09 | Lost demand | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 100% 100% | 100% 100%

Sector 09 | New orders | 1.9% | 2.7% | 4.4% | 2.5% | 2.7% | 100% 100% | 100% 100%

Sector 09 | Output | 1.0% | 0.8% | 1.6% | 2.6% | 3.6% | 100% 100% | 100% 100%

Sector 09 | Price | 3.6% | 5.0% | 4.2% | 5.8% | 7.6% | 100% 100% | 100% 100%

Sector 09 | Shipments | 1.2% | 2.7% | 3.1% | 3.6% | 4.7% | 100% 100% | 100% 100%

Sector 09 | Unit cost | 6.8% | 6.3% | 7.6% | 9.0% | 8.4% | 100% 100% | 100% 100%

Sector 09 | Utilization | 0.5 pt | 0.9 pt | 1.2 pt | 1.9 pt | 2.8 pt | 100% 100% | 100% 100%

Sector 10 | Order book | 5.0% | 3.4% | 4.0% | 3.9% | 1.0% | 91% 91% | 100% 100%

Sector 10 | Capacity | 4.7% | 3.3% | 2.7% | 3.4% | 6.6% | 100% 100% | 94% 94%

Sector 10 | Lead time | 4.6% | 6.4% | 6.3% | 6.2% | 9.3% | 100% 100% | 94% 94%

Sector 10 | Load factor | 1.6 pt | 2.0 pt | 1.2 pt | 4.6 pt | 3.4 pt | 100% 100% | 94% 94%

Sector 10 | Lost demand | 0.02 mo | 0.02 mo | 0.03 mo | 0.03 mo | 0.03 mo | 73% 73% | 88% 88%

Sector 10 | New orders | 3.6% | 3.0% | 4.7% | 3.8% | 2.6% | 98% 98% | 100% 100%

Sector 10 | Output | 3.9% | 2.7% | 2.2% | 3.2% | 5.5% | 100% 100% | 94% 94%

Sector 10 | Price | 2.4% | 4.4% | 6.7% | 5.8% | 6.1% | 100% 100% | 94% 94%

Sector 10 | Shipments | 2.7% | 3.8% | 3.0% | 2.9% | 2.6% | 98% 98% | 100% 100%

Sector 10 | Unit cost | 8.1% | 6.5% | 6.0% | 8.9% | 7.3% | 84% 84% | 100% 100%

Sector 10 | Utilization | 0.9 pt | 0.6 pt | 0.5 pt | 0.4 pt | 1.0 pt | 100% 100% | 94% 94%

Sector 11 | Order book | 2.2% | 2.3% | 2.7% | 2.1% | 2.3% | 100% 100% | 100% 100%

Sector 11 | Overdue orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 100% 100% | 100% 100%

Sector 11 | Capacity | 0.6% | 1.1% | 1.4% | 1.5% | 1.5% | 100% 100% | 100% 100%

Sector 11 | Capacity announced | 66.0% | 70.3% | 75.0% | 57.2% | 69.1% | 25% 25% | 25% 25%

Sector 11 | Capacity in use | 0.5% | 0.5% | 0.6% | 0.6% | 0.6% | 100% 100% | 100% 100%

Sector 11 | Capacity under construction | 90.9% | 91.1% | 91.4% | 91.9% | 92.5% | 0% 0% | 0% 0%

Sector 11 | Lead time | 1.4% | 1.6% | 1.5% | 1.4% | 1.5% | 100% 100% | 100% 100%

Sector 11 | New orders | 2.3% | 1.7% | 2.6% | 2.2% | 2.8% | 100% 100% | 100% 100%

Sector 11 | Output | 0.5% | 0.5% | 0.6% | 0.6% | 0.6% | 100% 100% | 100% 100%

Sector 11 | Phantom orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0% 0% | 0% 0%

Sector 11 | Price | 1.1% | 1.3% | 1.3% | 2.2% | 1.7% | 100% 100% | 100% 100%

Sector 11 | Shipments | 1.3% | 3.0% | 1.6% | 2.8% | 2.0% | 100% 100% | 100% 100%

Sector 11 | Unit cost | 9.3% | 9.3% | 9.6% | 9.3% | 9.8% | 75% 75% | 75% 75%

Sector 11 | Utilization | 0.4 pt | 0.4 pt | 0.8 pt | 1.2 pt | 1.3 pt | 100% 100% | 94% 94%

Sector 12 | Order book | 6.0% | 8.5% | 8.8% | 8.3% | 4.4% | 95% 95% | 81% 81%

Sector 12 | Overdue orders | 0.09 mo | 0.06 mo | 0.13 mo | 0.19 mo | 0.13 mo | 100% 100% | 100% 100%

Sector 12 | Capacity | 0.6% | 1.2% | 1.1% | 1.0% | 2.4% | 100% 100% | 100% 100%

Sector 12 | Capacity announced | 23.6% | 18.9% | 33.3% | 29.0% | 43.3% | 95% 95% | 75% 75%

Sector 12 | Capacity under construction | 14.8% | 19.1% | 20.6% | 22.4% | 25.7% | 75% 75% | 75% 75%

Sector 12 | Finished inventory | 0.00 mo | 0.01 mo | 0.01 mo | 0.01 mo | 0.04 mo | 100% 100% | 100% 100%

Sector 12 | Input inventory | 9.4% | 8.4% | 8.3% | 8.1% | 10.3% | 100% 100% | 100% 100%

Sector 12 | Lead time | 10.3% | 11.0% | 11.5% | 14.3% | 11.5% | 89% 89% | 75% 75%

Sector 12 | New orders | 4.5% | 6.1% | 5.6% | 7.5% | 5.4% | 100% 100% | 94% 94%

Sector 12 | Output | 0.5% | 0.5% | 1.4% | 1.9% | 4.3% | 100% 100% | 100% 100%

Sector 12 | Phantom orders | 0.22 mo | 0.31 mo | 0.37 mo | 0.43 mo | 0.18 mo | 100% 100% | 88% 88%

Sector 12 | Price | 4.6% | 6.8% | 8.1% | 11.8% | 14.2% | 100% 100% | 100% 100%

Sector 12 | Shipments | 0.5% | 0.7% | 1.3% | 1.8% | 3.0% | 100% 100% | 100% 100%

Sector 12 | Unit cost | 3.3% | 3.9% | 6.1% | 7.9% | 5.7% | 100% 100% | 100% 100%

Sector 12 | Utilization | 0.4 pt | 0.9 pt | 0.8 pt | 1.4 pt | 1.9 pt | 100% 100% | 100% 100%

Sector 13 | Order book | 13.2% | 14.9% | 16.1% | 17.2% | 19.6% | 55% 55% | 69% 69%

Sector 13 | Overdue orders | 0.70 mo | 0.78 mo | 0.86 mo | 0.98 mo | 1.05 mo | 59% 59% | 69% 69%

Sector 13 | Capacity | 0.7% | 1.0% | 1.4% | 1.4% | 2.4% | 100% 100% | 100% 100%

Sector 13 | Finished inventory | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 82% 82% | 81% 81%

Sector 13 | Input inventory | 4.1% | 3.6% | 5.2% | 6.3% | 5.2% | 100% 100% | 94% 94%

Sector 13 | Lead time | 10.8% | 12.3% | 14.3% | 16.7% | 16.8% | 61% 61% | 75% 75%

Sector 13 | New orders | 5.8% | 8.1% | 7.2% | 5.7% | 8.0% | 93% 93% | 100% 100%

Sector 13 | Output | 1.5% | 3.1% | 2.5% | 3.3% | 5.2% | 100% 100% | 88% 88%

Sector 13 | Phantom orders | 0.27 mo | 0.36 mo | 0.49 mo | 0.41 mo | 0.41 mo | 100% 100% | 94% 94%

Sector 13 | Price | 4.5% | 3.0% | 3.3% | 5.9% | 6.5% | 100% 100% | 100% 100%

Sector 13 | Shipments | 1.5% | 3.2% | 2.5% | 3.3% | 5.2% | 100% 100% | 88% 88%

Sector 13 | Unit cost | 4.2% | 4.5% | 3.7% | 5.2% | 4.3% | 98% 98% | 100% 100%

Sector 13 | Utilization | 0.6 pt | 1.5 pt | 1.6 pt | 1.5 pt | 1.8 pt | 100% 100% | 88% 88%

Sector 14 | Order book | 4.5% | 4.6% | 5.7% | 5.8% | 5.2% | 82% 82% | 100% 100%

Sector 14 | Overdue orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 100% 100% | 100% 100%

Sector 14 | Capacity | 1.4% | 1.5% | 2.2% | 2.1% | 2.1% | 100% 100% | 100% 100%

Sector 14 | Finished inventory | 0.02 mo | 0.04 mo | 0.02 mo | 0.03 mo | 0.05 mo | 100% 100% | 100% 100%

Sector 14 | Input inventory | 4.1% | 5.9% | 6.0% | 4.5% | 6.2% | 100% 100% | 100% 100%

Sector 14 | Lead time | 6.6% | 6.7% | 5.8% | 7.4% | 7.7% | 75% 75% | 81% 81%

Sector 14 | New orders | 2.1% | 2.2% | 3.5% | 2.7% | 1.7% | 100% 100% | 100% 100%

Sector 14 | Output | 1.2% | 3.9% | 1.3% | 1.4% | 3.1% | 100% 100% | 100% 100%

Sector 14 | Phantom orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 100% 100% | 94% 94%

Sector 14 | Price | 1.6% | 6.4% | 6.5% | 6.0% | 4.8% | 100% 100% | 100% 100%

Sector 14 | Shipments | 1.2% | 2.2% | 2.2% | 2.5% | 1.9% | 100% 100% | 100% 100%

Sector 14 | Unit cost | 9.9% | 7.0% | 7.0% | 7.0% | 7.5% | 82% 82% | 100% 100%

Sector 14 | Utilization | 0.8 pt | 1.1 pt | 1.4 pt | 0.8 pt | 2.0 pt | 100% 100% | 100% 100%

## Band widening

The members omit some uncertainty: weakly identified group means and sector parameters, and model error. The site's run therefore widens each published sector band around its median by a factor per status (PLAN decision 17). This run uses .

## Parameter recovery

Each row compares fitted with true parameters of the tracked entities in this run's fit, in prior sds.

- Bias: mean of fit minus truth.

- RMSE: root mean square of fit minus truth.

- Correlation: correlation of fit and truth across entities, which shows whether the fit recovers differences between entities.

No truth available.
