<!-- Evaluation › What the data pin down, for forecast 6b8fef23-5528-59dd-b73d-e5eb12a2e000; the page: https://mitdbg.github.io/model-2-nowcasting/previous/evaluation.html?set=6b8fef23-5528-59dd-b73d-e5eb12a2e000; inputs 017777d13dd4f3f3 -->

World shown  5 of 5 worlds in this bundle

In progress. This page is being rewritten to describe every world of the bundle together. For now it describes one world, chosen above.

# What the data pin down

Before it sees any data, the model has a rough idea of each entity parameter: a prior, a range of plausible values. Fitting the model to the observations narrows that range. The sd ratio compares the two: the width of the range after fitting divided by its width before. A parameter is labeled

- Informative when its sd ratio is below 0.8: the data narrowed its range by at least a fifth;

- Uninformative when it is 0.8 or more: its estimate is about as uncertain as before, so it rests on the prior rather than on the data.

An example. The normal markup mu of Entity e0000 (Sector 01):
before the data (prior)

-0.0645 to 0.265 after fitting

-0.0549 to 0.134
Ranges are 90% ranges. The fitted range is 0.57 times as wide as the prior's, so the sd ratio is 0.57 and the parameter is Informative.

Only tracked entities have their own parameters; representative entities take their group's averages. Part of the narrowing comes from the pull toward the entity's group average (L14), so a sparsely observed entity can look informative because it borrowed from similar entities. The stricter sd ratio removes that part: it divides the width after fitting by the width the parameter would have from its group average alone (the spread of entities around their group's average). Below 0.8, the entity's own observations narrowed its range beyond what its group already says. The two ratios differ only for the parameters pooled toward the group average; observation parameters and starting states have no group average, so their two ratios are the same.

4,058

entity parameters fitted

2,942

informative (72%)

1,116

uninformative (28%)

2,942

informative by the stricter ratio (72%)

## Entity parameters

By parameter By sector By entity Every parameter

Sector

parameter | meaning | entities | informative |  | median sd ratio  | informative, stricter | median stricter ratio

m0 | Starting markup: markup in the first month, log scale. | 200 |   | 22 of 200 | 0.87 | 22 of 200 | 0.87

emissions.emisb | emissions slope on log output | 200 |   | 23 of 200 | 0.89 | 23 of 200 | 0.89

listprice.listgap | log list price minus price | 200 |   | 32 of 200 | 0.89 | 32 of 200 | 0.89

emissions.emisa | emissions intercept | 200 |   | 44 of 200 | 0.89 | 44 of 200 | 0.89

leadtime.ltbias | log bias of quoted lead times | 200 |   | 56 of 200 | 0.89 | 56 of 200 | 0.89

employment.lpu | employees per unit of monthly output (L29) | 200 |   | 93 of 200 | 0.82 | 93 of 200 | 0.82

exportvolume.exportshare | share of shipments exported | 200 |   | 94 of 200 | 0.82 | 94 of 200 | 0.82

oA | Announcement rate: capacity announced per unit of capacity, relative to replacement, log scale (L19). | 56 |   | 28 of 56 | 0.80 | 28 of 56 | 0.80

lfnorm | Normal load factor: share of seat-miles sold in a normal month (L17). | 29 |   | 15 of 29 | 0.73 | 15 of 29 | 0.73

z0 | Starting utilization: utilization in the first month relative to normal, logit scale. | 200 |   | 183 of 200 | 0.00 | 183 of 200 | 0.00

ell | Normal order-book cover: months of output the order book holds in a normal month (L8–L9). | 200 |   | 184 of 200 | 0.45 | 184 of 200 | 0.45

c0 | Starting unit cost: unit cost in the first month, log scale. | 200 |   | 195 of 200 | 0.16 | 195 of 200 | 0.16

w | pass-through of input cost to unit cost | 200 |   | 200 of 200 | 0.44 | 200 of 200 | 0.44

mu | Normal markup: price over unit cost in a normal month, log scale (L5). | 200 |   | 200 of 200 | 0.63 | 200 of 200 | 0.63

o | Order level: new orders relative to the level that keeps the order book steady, log scale (L6). | 200 |   | 200 of 200 | 0.33 | 200 of 200 | 0.33

betaO | Order response: elasticity of new orders to real demand (L6). | 200 |   | 200 of 200 | 0.62 | 200 of 200 | 0.62

k0 | Starting capacity: capacity in the first month, log scale. | 200 |   | 200 of 200 | 0.11 | 200 of 200 | 0.11

Bs0 | log starting scheduled book relative to balance | 200 |   | 200 of 200 | 0.00 | 200 of 200 | 0.00

delta | Capacity drift: monthly change in capacity outside announced projects (L1). | 144 |   | 144 of 144 | 0.54 | 144 of 144 | 0.54

alpha | Normal utilization: utilization in a month of normal demand, logit scale (L3). | 172 |   | 172 of 172 | 0.44 | 172 of 172 | 0.44

beta | Demand response: how far utilization rises with demand pressure (L3). | 172 |   | 172 of 172 | 0.63 | 172 of 172 | 0.63

G0 | starting finished stock beyond target, months of output | 143 |   | 143 of 143 | 0.00 | 143 of 143 | 0.00

S0 | log starting input stock relative to target | 114 |   | 114 of 114 | 0.00 | 114 of 114 | 0.00

unorm | Normal occupancy: share of capacity leased in a normal month (L18). | 28 |   | 28 of 28 | 0.45 | 28 of 28 | 0.45

Least informed first.

## Sector totals

The same question for the sector totals the forecasts show, such as a sector's output or its order book. The model runs its filter twice over the same history, once with the observations and once without, and compares how much its copies of the world disagree. Where the observations barely narrow that disagreement, the total is mostly from the model: its estimate comes from the equations and drivers, not from data, and it would look stable from one run to the next even if it were wrong. The forecast charts carry the same tag.

pinned by the data (ratio 0.5 or less) partly (0.5 to 0.8) mostly from the model (0.8 to 1.2) wider with the data than without (above 1.2): not a measure of data, a sign the filter is unsettled there Each number: spread with the observations ÷ spread without them. Blank: not part of the sector's template.

sector
