<!-- Evaluation › Scorecard, for forecast 6b8fef23-5528-59dd-b73d-e5eb12a2e000; the page: https://mitdbg.github.io/model-2-nowcasting/previous/eval_scorecard.html?set=6b8fef23-5528-59dd-b73d-e5eb12a2e000; inputs 91952b39b2f413b7 -->

# Scorecard

How close the forecasts came to the truth, on every world of the bundle. The backtest runs the model at each as-of date using only what was published by then and scores every sector total against the world's truth. Each number below is computed for each world, then averaged over the worlds; the range shows whether a result holds across worlds or comes from one world's random draws. Every sector and quantity counts equally.

- A sector and quantity fails when its error is above 25% (or 25 points), or above one month of output for the quantities scored in months.

## The bundle's scores

measure | bundle mean | range over worlds

Core quantities, nowcast error | 2.5%  | 2.1% to 3.0%

Orders, nowcast error | 6.1%  | 4.5% to 8.7%

Inputs and pipeline, nowcast error | 13.3%  | 9.7% to 19.9%

Quantities near zero, nowcast error | 0.13 mo  | 0.04 mo to 0.36 mo

Core quantities, error 12 months ahead | 4.1%  | 3.5% to 5.0%

Coverage of the 90% bands | 94%  | 91% to 96%

Failures | 4 of 182  | 2 of 182 to 12 of 182

## By sector

Each cell is the sector's error for that group of quantities, averaged over the worlds; "fails in k of N" counts the worlds where it is above the failure line. A failure in most worlds is a tendency of the model; a failure in one world may be that world's luck.

sector | Core quantities | Orders | Inputs and pipeline | Quantities near zero

Sector 01 | 2.4% | 8.0% | 9.5% | 0.10 mo

Sector 02 | 2.6% | 5.2% | 10.3% | 0.12 mo

Sector 03 | 1.8% | 6.5% | – | 0.07 mo

Sector 04 | 2.9% | 4.0% | – | 0.00 mo

Sector 05 | 1.8% | 4.8% | 8.3% | 0.00 mo

Sector 06 | 2.0% | 6.6% | 17.2% | 0.05 mo

Sector 07 | 4.7% | 9.9%fails in 1 of 5 | 15.8%fails in 1 of 5 | 0.65 mofails in 1 of 5

Sector 08 | 2.4% | 3.6% | 13.1% | 0.03 mo

Sector 09 | 1.8% | 6.5% | – | 0.05 mo

Sector 10 | 2.6% | 5.8% | – | 0.05 mo

Sector 11 | 3.0% | 4.5% | 19.2%fails in 1 of 5 | 0.00 mo

Sector 12 | 2.2% | 8.0% | 14.5% | 0.21 mo

Sector 13 | 1.9% | 6.2% | 7.0% | 0.18 mo

Sector 14 | 2.9% | 6.5% | 5.5% | 0.03 mo

## By sector and quantity

The same, quantity by quantity. Only cells that fail in at least one world are listed, worst first.

sector | quantity | mean error | 2026112801 | 2026112802 | 2026112803 | 2026112804 | 2026112805

Sector 06 | Capacity announced | 27.0%fails in 4 of 5 | 25.0% | 29.2% | 16.6% | 31.1% | 33.2%

Sector 11 | Capacity announced | 31.8%fails in 3 of 5 | 28.2% | 23.3% | 31.8% | 70.3% | 5.5%

Sector 12 | Capacity announced | 23.1%fails in 2 of 5 | 16.2% | 27.1% | 36.4% | 18.9% | 16.9%

Sector 11 | Capacity under construction | 25.1%fails in 1 of 5 | 8.3% | 7.4% | 15.3% | 91.1% | 3.3%

Sector 07 | Phantom orders | 0.80 mofails in 1 of 5 | 0.30 mo | 0.09 mo | 3.58 mo | 0.02 mo | 0.00 mo

Sector 07 | Overdue orders | 0.78 mofails in 1 of 5 | 0.20 mo | 0.11 mo | 3.56 mo | 0.02 mo | 0.00 mo

Sector 07 | Input inventory | 15.8%fails in 1 of 5 | 5.7% | 6.9% | 42.7% | 17.4% | 6.4%

Sector 07 | Lead time | 14.9%fails in 1 of 5 | 16.6% | 4.0% | 34.4% | 5.3% | 14.1%

Sector 09 | Lead time | 12.7%fails in 1 of 5 | 5.9% | 3.8% | 37.6% | 11.4% | 4.7%

Sector 01 | Lead time | 10.4%fails in 1 of 5 | 10.2% | 1.6% | 33.6% | 3.7% | 2.7%

Sector 07 | Price | 9.8%fails in 1 of 5 | 6.7% | 4.3% | 35.5% | 1.1% | 1.3%

Sector 07 | Finished inventory | 0.37 mofails in 1 of 5 | 0.02 mo | 0.03 mo | 1.78 mo | 0.01 mo | 0.03 mo

Sector 12 | Overdue orders | 0.37 mofails in 1 of 5 | 0.00 mo | 0.03 mo | 0.31 mo | 0.06 mo | 1.45 mo

Sector 01 | Order book | 9.0%fails in 1 of 5 | 1.7% | 3.1% | 32.8% | 4.5% | 3.0%

Sector 07 | New orders | 7.7%fails in 1 of 5 | 5.6% | 3.1% | 26.2% | 2.1% | 1.5%

Definitions behind the page's (i) marks:
- Typical error of the nowcast for output, capacity, utilization, shipments, price, unit cost and load factor: a percentage error, except utilization and load factor in percentage points; averaged over the sectors and the four as-of dates.
- Typical percentage error of the nowcast for new orders, the order book and lead time, averaged over the sectors and the four as-of dates.
- Typical percentage error of the nowcast for input inventory and for capacity announced, under construction and in use, averaged over the sectors and the four as-of dates.
- Finished inventory, overdue orders, phantom orders and lost demand. These are often zero or close to it: a sector may hold almost no finished goods, or have no orders past their due date. A percentage error means little there (missing a true value of 1 by 2 is a 200% error), so these are scored by the gap between the nowcast and the truth in months of the sector's output: 0.5 means the gap equals half a month of what the sector produces. The value is that gap, averaged over the sectors and the four as-of dates.
- Typical error for the core quantities forecast a year past the last observed month, averaged over the sectors and the four as-of dates.
- Share of nowcast values with the truth inside the published 90% band. About 90% is right; much less means the model is overconfident, much more that its bands are wider than they need to be.
- Sectors and quantities whose nowcast error is above the failure line, out of the 182 combinations of sector and quantity scored. The failure line is an error above 25% for quantities scored as a percentage, above 25 points for utilization and load factor, and above one month of output for the quantities near zero.
