<!-- Evaluation › Against ground truth, for forecast 11213366-40dc-5dde-a2fa-53ad1231b496; the page: https://mitdbg.github.io/model-2-nowcasting/previous/accuracy.html?set=11213366-40dc-5dde-a2fa-53ad1231b496; inputs 797a60295efb88c3 -->

World shown  5 of 5 worlds in this bundle

In progress. This page is being rewritten to describe every world of the bundle together. For now it describes one world, chosen above.

# Against ground truth

No ground truth is available for real worlds.

The backtest runs Model 2 at each as-of date on the synthetic world, using only observations published by then and re-estimating each time, and scores every sector total against the truth. The backtest's runs publish the model's own bands, unwidened. Backtest workspace: dsl-bundle__20261129T050758Z__seed2026112805. As-of dates: 2023-09-30, 2024-09-30, 2025-09-30, 2026-09-30.

- Error of the member median, in one of three units: for most quantities, the absolute log error, shown as a percentage; for utilization and load factor, the absolute difference in percentage points; for overdue orders, phantom orders and lost demand, which are often near zero, the absolute difference in months of the sector's output ("mo"). None where the truth or the median is zero.

- Mean error by horizon averages these over all sectors and quantities.

- Coverage: share of months with the truth inside the 90% band, for the bands as published (widened, see Band widening below) and for the model's own bands before widening ("unwidened"). Green: consistent with 90% or above given the number of values scored (within two binomial standard errors); amber: within four; red: further below. Coverage near 100% is not marked: it means the bands are wide, not wrong. Cells with fewer than 8 values are not colored.

## Errors by horizon

horizon | mean error | coverage, published | coverage, unwidened | values

history (last 12 months) | 0.045 | 92% | 92% | 8,008

nowcast | 0.050 | 94% | 94% | 728

forecast, 3 months ahead | 0.055 | 94% | 94% | 728

forecast, 6 months ahead | 0.063 | 93% | 93% | 728

forecast, 12 months ahead | 0.075 | 92% | 92% | 728

## Errors by sector and quantity

Error at each horizon, then coverage pooled over the horizons, since each horizon has only one value per as-of date: history (the last 12 months before each as-of date) and ahead (the nowcast and the 3-, 6- and 12-month forecasts). Coverage cells show published bands, then unwidened in gray; most rest on 44 values (history) and 16 (ahead), and hovering a cell gives its count.

sector | quantity | history (last 12 months) | nowcast | forecast, 3 months ahead | forecast, 6 months ahead | forecast, 12 months ahead | coverage, history | coverage, ahead

Sector 01 | Order book | 2.7% | 3.0% | 3.2% | 2.8% | 2.4% | 100% 100% | 100% 100%

Sector 01 | Overdue orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 100% 100% | 100% 100%

Sector 01 | Capacity | 1.3% | 1.1% | 1.3% | 1.8% | 2.2% | 100% 100% | 100% 100%

Sector 01 | Finished inventory | 0.02 mo | 0.05 mo | 0.05 mo | 0.06 mo | 0.09 mo | 100% 100% | 94% 94%

Sector 01 | Input inventory | 7.5% | 7.4% | 7.3% | 7.4% | 7.7% | 100% 100% | 94% 94%

Sector 01 | Lead time | 2.7% | 2.7% | 4.1% | 4.1% | 6.3% | 100% 100% | 100% 100%

Sector 01 | New orders | 2.2% | 2.6% | 2.7% | 3.0% | 2.0% | 100% 100% | 100% 100%

Sector 01 | Output | 1.4% | 1.6% | 2.0% | 2.9% | 2.0% | 100% 100% | 94% 94%

Sector 01 | Phantom orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 100% 100% | 100% 100%

Sector 01 | Price | 2.6% | 2.2% | 2.6% | 3.6% | 1.9% | 100% 100% | 100% 100%

Sector 01 | Shipments | 1.3% | 1.2% | 2.3% | 1.8% | 1.9% | 100% 100% | 100% 100%

Sector 01 | Unit cost | 4.9% | 4.2% | 5.8% | 5.3% | 2.8% | 100% 100% | 100% 100%

Sector 01 | Utilization | 0.5 pt | 0.4 pt | 0.5 pt | 1.0 pt | 0.8 pt | 100% 100% | 100% 100%

Sector 02 | Order book | 6.8% | 10.5% | 12.0% | 10.0% | 6.5% | 82% 82% | 81% 81%

Sector 02 | Overdue orders | 0.08 mo | 0.11 mo | 0.17 mo | 0.17 mo | 0.07 mo | 86% 86% | 81% 81%

Sector 02 | Capacity | 1.9% | 1.9% | 2.3% | 2.2% | 2.5% | 100% 100% | 100% 100%

Sector 02 | Finished inventory | 0.02 mo | 0.06 mo | 0.08 mo | 0.06 mo | 0.12 mo | 100% 100% | 75% 75%

Sector 02 | Input inventory | 11.7% | 10.7% | 11.1% | 11.8% | 8.7% | 98% 98% | 94% 94%

Sector 02 | Lead time | 6.5% | 12.4% | 13.4% | 9.8% | 10.0% | 100% 100% | 94% 94%

Sector 02 | New orders | 3.5% | 3.2% | 2.1% | 2.1% | 3.5% | 98% 98% | 100% 100%

Sector 02 | Output | 1.5% | 0.6% | 1.8% | 2.2% | 2.6% | 100% 100% | 100% 100%

Sector 02 | Phantom orders | 0.01 mo | 0.02 mo | 0.03 mo | 0.02 mo | 0.02 mo | 100% 100% | 94% 94%

Sector 02 | Price | 2.3% | 3.1% | 4.6% | 5.0% | 5.3% | 100% 100% | 100% 100%

Sector 02 | Shipments | 1.4% | 2.3% | 1.8% | 3.0% | 1.8% | 100% 100% | 100% 100%

Sector 02 | Unit cost | 11.3% | 11.1% | 13.0% | 11.2% | 10.6% | 75% 75% | 94% 94%

Sector 02 | Utilization | 1.0 pt | 1.3 pt | 2.6 pt | 2.3 pt | 2.5 pt | 100% 100% | 100% 100%

Sector 03 | Order book | 3.8% | 3.4% | 4.2% | 4.1% | 3.6% | 100% 100% | 100% 100%

Sector 03 | Capacity | 0.7% | 0.6% | 0.6% | 1.2% | 1.8% | 100% 100% | 100% 100%

Sector 03 | Finished inventory | 0.08 mo | 0.08 mo | 0.12 mo | 0.16 mo | 0.21 mo | 100% 100% | 100% 100%

Sector 03 | Lead time | 6.7% | 7.5% | 8.3% | 7.9% | 8.7% | 100% 100% | 100% 100%

Sector 03 | Load factor | 0.7 pt | 1.3 pt | 1.7 pt | 1.5 pt | 1.3 pt | 100% 100% | 100% 100%

Sector 03 | Lost demand | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 100% 100% | 100% 100%

Sector 03 | New orders | 1.6% | 3.7% | 1.5% | 1.7% | 2.4% | 100% 100% | 100% 100%

Sector 03 | Output | 0.9% | 0.6% | 0.9% | 0.6% | 1.3% | 100% 100% | 100% 100%

Sector 03 | Price | 1.0% | 1.1% | 2.1% | 1.1% | 2.4% | 100% 100% | 100% 100%

Sector 03 | Shipments | 1.1% | 1.1% | 1.4% | 1.7% | 0.6% | 100% 100% | 100% 100%

Sector 03 | Unit cost | 3.7% | 4.6% | 5.5% | 3.7% | 4.5% | 100% 100% | 100% 100%

Sector 03 | Utilization | 0.4 pt | 0.5 pt | 0.5 pt | 0.5 pt | 0.4 pt | 100% 100% | 100% 100%

Sector 04 | Order book | 0.9% | 1.2% | 1.3% | 1.6% | 1.0% | 100% 100% | 100% 100%

Sector 04 | Capacity | 1.8% | 2.2% | 3.3% | 3.7% | 5.2% | 100% 100% | 100% 100%

Sector 04 | Lead time | 2.4% | 3.2% | 4.2% | 4.9% | 3.5% | 100% 100% | 100% 100%

Sector 04 | Load factor | 0.6 pt | 2.3 pt | 2.6 pt | 1.6 pt | 1.4 pt | 100% 100% | 94% 94%

Sector 04 | Lost demand | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 98% 98% | 100% 100%

Sector 04 | New orders | 2.4% | 1.9% | 2.3% | 1.0% | 2.3% | 100% 100% | 100% 100%

Sector 04 | Output | 1.8% | 2.3% | 2.8% | 2.7% | 3.8% | 100% 100% | 100% 100%

Sector 04 | Price | 0.9% | 1.4% | 1.4% | 2.3% | 2.6% | 100% 100% | 100% 100%

Sector 04 | Shipments | 1.8% | 1.7% | 0.8% | 2.3% | 2.1% | 100% 100% | 100% 100%

Sector 04 | Unit cost | 8.7% | 8.5% | 8.3% | 8.8% | 8.8% | 77% 77% | 94% 94%

Sector 04 | Utilization | 0.2 pt | 0.4 pt | 0.4 pt | 0.8 pt | 1.2 pt | 100% 100% | 100% 100%

Sector 05 | Order book | 5.6% | 6.0% | 6.3% | 6.7% | 6.4% | 77% 77% | 75% 75%

Sector 05 | Overdue orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 86% 86% | 100% 100%

Sector 05 | Capacity | 1.2% | 1.2% | 1.6% | 2.1% | 2.2% | 100% 100% | 94% 94%

Sector 05 | Capacity announced | 13.1% | 13.4% | 17.0% | 12.6% | 15.0% | 100% 100% | 100% 100%

Sector 05 | Capacity in use | 1.2% | 1.3% | 1.3% | 1.3% | 1.3% | 100% 100% | 100% 100%

Sector 05 | Capacity under construction | 4.3% | 4.3% | 4.3% | 4.5% | 4.7% | 100% 100% | 100% 100%

Sector 05 | Lead time | 5.7% | 5.7% | 5.7% | 5.7% | 5.8% | 50% 50% | 50% 50%

Sector 05 | New orders | 1.7% | 0.4% | 1.7% | 2.0% | 1.4% | 100% 100% | 100% 100%

Sector 05 | Output | 1.2% | 1.3% | 1.3% | 1.3% | 1.3% | 100% 100% | 100% 100%

Sector 05 | Phantom orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 27% 27% | 25% 25%

Sector 05 | Price | 1.4% | 1.1% | 2.9% | 3.2% | 3.8% | 100% 100% | 100% 100%

Sector 05 | Shipments | 0.9% | 1.1% | 1.3% | 1.2% | 1.2% | 100% 100% | 100% 100%

Sector 05 | Unit cost | 3.4% | 2.5% | 1.7% | 3.5% | 3.7% | 100% 100% | 100% 100%

Sector 05 | Utilization | 0.3 pt | 0.2 pt | 0.5 pt | 1.0 pt | 1.1 pt | 100% 100% | 100% 100%

Sector 06 | Order book | 10.2% | 7.5% | 8.7% | 8.6% | 7.1% | 32% 32% | 100% 100%

Sector 06 | Overdue orders | 0.11 mo | 0.11 mo | 0.10 mo | 0.10 mo | 0.11 mo | 68% 68% | 100% 100%

Sector 06 | Capacity | 1.4% | 1.5% | 2.2% | 1.8% | 2.4% | 100% 100% | 100% 100%

Sector 06 | Capacity announced | 17.5% | 33.2% | 30.1% | 28.6% | 24.3% | 82% 82% | 94% 94%

Sector 06 | Capacity under construction | 5.9% | 6.4% | 8.4% | 10.5% | 12.0% | 100% 100% | 94% 94%

Sector 06 | Finished inventory | 0.01 mo | 0.01 mo | 0.02 mo | 0.03 mo | 0.08 mo | 93% 93% | 88% 88%

Sector 06 | Input inventory | 6.1% | 7.4% | 5.3% | 5.6% | 5.3% | 100% 100% | 100% 100%

Sector 06 | Lead time | 12.0% | 10.2% | 11.7% | 11.8% | 10.4% | 59% 59% | 94% 94%

Sector 06 | New orders | 3.6% | 0.5% | 3.8% | 2.9% | 2.7% | 95% 95% | 100% 100%

Sector 06 | Output | 1.0% | 1.9% | 1.2% | 1.3% | 1.4% | 100% 100% | 100% 100%

Sector 06 | Phantom orders | 0.03 mo | 0.04 mo | 0.03 mo | 0.03 mo | 0.01 mo | 100% 100% | 100% 100%

Sector 06 | Price | 1.9% | 1.0% | 3.2% | 7.4% | 8.6% | 100% 100% | 100% 100%

Sector 06 | Shipments | 1.1% | 1.9% | 1.6% | 1.6% | 1.9% | 100% 100% | 100% 100%

Sector 06 | Unit cost | 2.6% | 4.9% | 4.1% | 6.7% | 4.7% | 100% 100% | 100% 100%

Sector 06 | Utilization | 0.6 pt | 1.2 pt | 0.9 pt | 1.3 pt | 1.3 pt | 100% 100% | 100% 100%

Sector 07 | Order book | 1.3% | 1.1% | 0.6% | 1.0% | 1.2% | 100% 100% | 100% 100%

Sector 07 | Overdue orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 89% 89% | 94% 94%

Sector 07 | Capacity | 1.1% | 1.4% | 1.4% | 1.4% | 1.6% | 100% 100% | 100% 100%

Sector 07 | Finished inventory | 0.01 mo | 0.03 mo | 0.04 mo | 0.03 mo | 0.04 mo | 100% 100% | 100% 100%

Sector 07 | Input inventory | 5.3% | 6.4% | 5.6% | 6.7% | 7.4% | 100% 100% | 100% 100%

Sector 07 | Lead time | 13.8% | 14.1% | 11.9% | 13.1% | 12.4% | 25% 25% | 31% 31%

Sector 07 | New orders | 1.7% | 1.5% | 0.7% | 1.7% | 1.2% | 100% 100% | 100% 100%

Sector 07 | Output | 1.0% | 1.0% | 1.1% | 2.2% | 1.9% | 100% 100% | 100% 100%

Sector 07 | Phantom orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 100% 100% | 100% 100%

Sector 07 | Price | 1.5% | 1.3% | 2.0% | 2.4% | 1.6% | 100% 100% | 100% 100%

Sector 07 | Shipments | 1.0% | 0.7% | 0.6% | 0.8% | 0.8% | 100% 100% | 100% 100%

Sector 07 | Unit cost | 2.9% | 1.6% | 1.6% | 1.8% | 1.6% | 100% 100% | 100% 100%

Sector 07 | Utilization | 0.4 pt | 0.5 pt | 0.9 pt | 0.8 pt | 0.7 pt | 100% 100% | 100% 100%

Sector 08 | Order book | 3.3% | 3.5% | 4.1% | 5.4% | 3.3% | 100% 100% | 100% 100%

Sector 08 | Overdue orders | 0.01 mo | 0.01 mo | 0.02 mo | 0.02 mo | 0.02 mo | 93% 93% | 100% 100%

Sector 08 | Capacity | 1.6% | 1.5% | 3.1% | 3.9% | 5.5% | 100% 100% | 94% 94%

Sector 08 | Finished inventory | 0.05 mo | 0.09 mo | 0.14 mo | 0.16 mo | 0.26 mo | 100% 100% | 94% 94%

Sector 08 | Input inventory | 24.1% | 23.2% | 21.5% | 21.9% | 21.4% | 55% 55% | 69% 69%

Sector 08 | Lead time | 5.7% | 5.2% | 2.6% | 5.3% | 8.6% | 98% 98% | 100% 100%

Sector 08 | New orders | 2.0% | 2.1% | 0.6% | 1.4% | 2.2% | 98% 98% | 100% 100%

Sector 08 | Output | 1.1% | 2.2% | 2.2% | 2.6% | 4.7% | 100% 100% | 100% 100%

Sector 08 | Phantom orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 64% 64% | 75% 75%

Sector 08 | Price | 2.0% | 4.5% | 9.4% | 18.1% | 27.8% | 100% 100% | 75% 75%

Sector 08 | Shipments | 1.2% | 1.7% | 1.3% | 1.2% | 1.6% | 100% 100% | 100% 100%

Sector 08 | Unit cost | 10.0% | 9.4% | 10.9% | 14.2% | 19.2% | 57% 57% | 50% 50%

Sector 08 | Utilization | 0.7 pt | 0.8 pt | 1.9 pt | 2.7 pt | 6.3 pt | 100% 100% | 94% 94%

Sector 09 | Order book | 4.5% | 5.3% | 6.0% | 5.7% | 6.5% | 98% 98% | 100% 100%

Sector 09 | Capacity | 0.9% | 1.0% | 1.7% | 2.5% | 2.9% | 100% 100% | 100% 100%

Sector 09 | Finished inventory | 0.01 mo | 0.01 mo | 0.03 mo | 0.04 mo | 0.06 mo | 100% 100% | 100% 100%

Sector 09 | Lead time | 4.0% | 4.7% | 5.3% | 6.3% | 7.2% | 100% 100% | 100% 100%

Sector 09 | Load factor | 0.3 pt | 0.3 pt | 0.4 pt | 0.3 pt | 0.5 pt | 98% 98% | 100% 100%

Sector 09 | Lost demand | 0.03 mo | 0.04 mo | 0.04 mo | 0.04 mo | 0.04 mo | 100% 100% | 100% 100%

Sector 09 | New orders | 3.3% | 4.0% | 4.5% | 3.7% | 2.4% | 93% 93% | 100% 100%

Sector 09 | Output | 0.8% | 0.6% | 1.9% | 2.6% | 4.6% | 100% 100% | 88% 88%

Sector 09 | Price | 0.9% | 0.7% | 1.3% | 2.0% | 3.5% | 100% 100% | 100% 100%

Sector 09 | Shipments | 0.8% | 0.5% | 1.5% | 2.2% | 4.3% | 100% 100% | 94% 94%

Sector 09 | Unit cost | 1.9% | 1.5% | 1.4% | 2.3% | 3.1% | 100% 100% | 100% 100%

Sector 09 | Utilization | 0.6 pt | 0.6 pt | 0.9 pt | 1.5 pt | 2.5 pt | 98% 98% | 100% 100%

Sector 10 | Order book | 7.5% | 7.4% | 5.4% | 6.7% | 8.6% | 66% 66% | 94% 94%

Sector 10 | Capacity | 2.1% | 1.7% | 2.0% | 2.1% | 2.9% | 100% 100% | 100% 100%

Sector 10 | Lead time | 7.0% | 4.9% | 3.4% | 4.9% | 6.8% | 75% 75% | 94% 94%

Sector 10 | Load factor | 0.2 pt | 0.1 pt | 0.2 pt | 0.2 pt | 0.1 pt | 64% 64% | 88% 88%

Sector 10 | Lost demand | 0.14 mo | 0.14 mo | 0.09 mo | 0.07 mo | 0.11 mo | 75% 75% | 94% 94%

Sector 10 | New orders | 6.9% | 9.6% | 4.5% | 6.2% | 7.9% | 98% 98% | 100% 100%

Sector 10 | Output | 1.9% | 2.0% | 2.2% | 2.1% | 3.3% | 100% 100% | 100% 100%

Sector 10 | Price | 2.7% | 2.4% | 6.2% | 4.0% | 5.7% | 100% 100% | 100% 100%

Sector 10 | Shipments | 1.8% | 2.0% | 2.1% | 1.9% | 3.3% | 100% 100% | 100% 100%

Sector 10 | Unit cost | 7.8% | 7.4% | 7.3% | 9.2% | 10.6% | 100% 100% | 100% 100%

Sector 10 | Utilization | 0.3 pt | 0.5 pt | 0.7 pt | 0.6 pt | 0.4 pt | 93% 93% | 100% 100%

Sector 11 | Order book | 1.2% | 2.7% | 1.3% | 2.2% | 1.4% | 100% 100% | 100% 100%

Sector 11 | Overdue orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 80% 80% | 100% 100%

Sector 11 | Capacity | 1.0% | 1.8% | 1.8% | 1.8% | 1.6% | 100% 100% | 100% 100%

Sector 11 | Capacity announced | 6.1% | 5.5% | 4.8% | 6.4% | 4.2% | 100% 100% | 100% 100%

Sector 11 | Capacity in use | 0.6% | 0.6% | 0.6% | 0.6% | 0.6% | 100% 100% | 100% 100%

Sector 11 | Capacity under construction | 3.3% | 3.3% | 3.1% | 3.0% | 2.9% | 100% 100% | 100% 100%

Sector 11 | Lead time | 0.6% | 0.4% | 0.5% | 0.6% | 0.5% | 100% 100% | 100% 100%

Sector 11 | New orders | 1.9% | 2.5% | 1.4% | 2.2% | 1.1% | 98% 98% | 100% 100%

Sector 11 | Output | 0.6% | 0.6% | 0.6% | 0.6% | 0.6% | 100% 100% | 100% 100%

Sector 11 | Phantom orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 25% 25% | 25% 25%

Sector 11 | Price | 0.5% | 0.9% | 0.6% | 0.8% | 1.7% | 100% 100% | 100% 100%

Sector 11 | Shipments | 1.3% | 2.2% | 0.6% | 1.5% | 1.4% | 100% 100% | 100% 100%

Sector 11 | Unit cost | 8.3% | 8.8% | 8.6% | 8.7% | 9.2% | 75% 75% | 81% 81%

Sector 11 | Utilization | 0.7 pt | 1.3 pt | 1.2 pt | 1.2 pt | 1.1 pt | 100% 100% | 100% 100%

Sector 12 | Order book | 14.4% | 14.7% | 18.4% | 23.8% | 30.8% | 34% 34% | 38% 38%

Sector 12 | Overdue orders | 1.38 mo | 1.45 mo | 1.44 mo | 1.60 mo | 2.09 mo | 23% 23% | 25% 25%

Sector 12 | Capacity | 0.7% | 1.3% | 1.6% | 1.3% | 2.0% | 100% 100% | 100% 100%

Sector 12 | Capacity announced | 24.6% | 16.9% | 15.7% | 23.9% | 35.2% | 61% 61% | 75% 75%

Sector 12 | Capacity under construction | 4.5% | 6.0% | 6.2% | 6.2% | 7.1% | 100% 100% | 100% 100%

Sector 12 | Finished inventory | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.04 mo | 57% 57% | 50% 50%

Sector 12 | Input inventory | 9.3% | 9.3% | 9.2% | 9.0% | 9.8% | 70% 70% | 75% 75%

Sector 12 | Lead time | 12.7% | 17.2% | 18.2% | 21.0% | 26.7% | 84% 84% | 63% 63%

Sector 12 | New orders | 11.8% | 23.6% | 19.6% | 28.3% | 13.6% | 89% 89% | 94% 94%

Sector 12 | Output | 0.8% | 1.3% | 1.5% | 1.2% | 3.5% | 100% 100% | 100% 100%

Sector 12 | Phantom orders | 0.48 mo | 0.79 mo | 1.02 mo | 1.41 mo | 2.01 mo | 100% 100% | 94% 94%

Sector 12 | Price | 4.7% | 5.3% | 7.6% | 11.5% | 23.1% | 100% 100% | 88% 88%

Sector 12 | Shipments | 0.8% | 1.3% | 1.4% | 1.2% | 5.1% | 100% 100% | 94% 94%

Sector 12 | Unit cost | 4.0% | 6.2% | 7.8% | 8.5% | 9.4% | 100% 100% | 88% 88%

Sector 12 | Utilization | 0.1 pt | 0.1 pt | 0.2 pt | 0.2 pt | 1.6 pt | 100% 100% | 94% 94%

Sector 13 | Order book | 1.8% | 0.7% | 2.3% | 3.4% | 2.9% | 100% 100% | 100% 100%

Sector 13 | Overdue orders | 0.02 mo | 0.02 mo | 0.03 mo | 0.04 mo | 0.04 mo | 100% 100% | 100% 100%

Sector 13 | Capacity | 1.0% | 0.8% | 1.2% | 1.7% | 1.4% | 100% 100% | 100% 100%

Sector 13 | Finished inventory | 0.05 mo | 0.04 mo | 0.05 mo | 0.03 mo | 0.08 mo | 100% 100% | 100% 100%

Sector 13 | Input inventory | 14.7% | 13.5% | 14.7% | 13.8% | 12.7% | 75% 75% | 75% 75%

Sector 13 | Lead time | 3.9% | 3.4% | 4.2% | 4.2% | 6.8% | 100% 100% | 100% 100%

Sector 13 | New orders | 2.9% | 3.4% | 3.7% | 1.7% | 3.4% | 100% 100% | 100% 100%

Sector 13 | Output | 1.3% | 1.8% | 1.2% | 1.8% | 1.4% | 100% 100% | 100% 100%

Sector 13 | Phantom orders | 0.02 mo | 0.02 mo | 0.02 mo | 0.02 mo | 0.02 mo | 66% 66% | 75% 75%

Sector 13 | Price | 2.4% | 4.4% | 3.9% | 5.0% | 6.7% | 100% 100% | 100% 100%

Sector 13 | Shipments | 1.5% | 0.7% | 0.6% | 2.0% | 1.8% | 100% 100% | 100% 100%

Sector 13 | Unit cost | 1.9% | 3.3% | 4.0% | 4.7% | 7.4% | 100% 100% | 100% 100%

Sector 13 | Utilization | 0.7 pt | 1.3 pt | 0.8 pt | 1.0 pt | 1.7 pt | 100% 100% | 100% 100%

Sector 14 | Order book | 14.0% | 13.8% | 12.9% | 14.7% | 11.1% | 0% 0% | 44% 44%

Sector 14 | Overdue orders | 0.01 mo | 0.01 mo | 0.01 mo | 0.02 mo | 0.04 mo | 100% 100% | 100% 100%

Sector 14 | Capacity | 1.3% | 1.6% | 1.6% | 2.0% | 2.7% | 100% 100% | 100% 100%

Sector 14 | Finished inventory | 0.06 mo | 0.06 mo | 0.04 mo | 0.09 mo | 0.16 mo | 100% 100% | 94% 94%

Sector 14 | Input inventory | 7.7% | 6.5% | 8.5% | 10.2% | 11.0% | 66% 66% | 50% 50%

Sector 14 | Lead time | 12.4% | 11.4% | 9.5% | 11.4% | 12.1% | 75% 75% | 94% 94%

Sector 14 | New orders | 1.9% | 1.1% | 2.5% | 2.1% | 2.7% | 98% 98% | 100% 100%

Sector 14 | Output | 1.1% | 1.3% | 2.1% | 1.6% | 2.3% | 100% 100% | 100% 100%

Sector 14 | Phantom orders | 0.00 mo | 0.00 mo | 0.00 mo | 0.00 mo | 0.01 mo | 57% 57% | 88% 88%

Sector 14 | Price | 1.8% | 2.7% | 4.3% | 6.0% | 10.1% | 100% 100% | 100% 100%

Sector 14 | Shipments | 1.1% | 1.7% | 1.4% | 1.2% | 1.3% | 100% 100% | 100% 100%

Sector 14 | Unit cost | 1.6% | 4.2% | 4.1% | 5.3% | 9.0% | 100% 100% | 100% 100%

Sector 14 | Utilization | 0.6 pt | 2.1 pt | 2.2 pt | 2.1 pt | 3.4 pt | 98% 98% | 69% 69%

## Band widening

The members omit some uncertainty: weakly identified group means and sector parameters, and model error. The site's run therefore widens each published sector band around its median by a factor per status (PLAN decision 17). This run uses .

## Parameter recovery

Each row compares fitted with true parameters of the tracked entities in this run's fit, in prior sds.

- Bias: mean of fit minus truth.

- RMSE: root mean square of fit minus truth.

- Correlation: correlation of fit and truth across entities, which shows whether the fit recovers differences between entities.

No truth available.
