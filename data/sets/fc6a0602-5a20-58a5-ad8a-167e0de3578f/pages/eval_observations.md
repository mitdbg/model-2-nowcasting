<!-- Evaluation › Observations against the model, for forecast fc6a0602-5a20-58a5-ad8a-167e0de3578f; the page: https://mitdbg.github.io/model-2-nowcasting/previous/eval_observations.html?set=fc6a0602-5a20-58a5-ad8a-167e0de3578f; inputs f3c80e9cf9cb4e0e -->

World shown  5 of 5 worlds in this bundle

In progress. This page is being rewritten to describe every world of the bundle together. For now it describes one world, chosen above.

# Observations against the model

For every observation it uses (a company's revenue, a plant's output, a published price), the model predicts what the observation should read, and gives a range: its own uncertainty plus the observation's noise. A model that describes the data well has most observations inside that range. This is a weaker test than forecasts against later estimates: the model has already used these observations to correct itself, so it is checked on data it has seen.

Sector Entity Observation

the model's predictionits range: the model's uncertainty plus the observation's noise (90%)an observation inside the rangeoutside it

Entity e0003: 57 of 58 sector_capacity observations fall inside the range. Some are about Sector 01, which covers this entity and others; the model predicts them from all of those entities together.

### Does the range hold the observations?

98 of every 100

observations fell inside the model's 90% range, out of 9,033.

A well-sized 90% range holds about 90. Holding more is expected here, because the model has already used these observations to correct itself.

### How close is the prediction?

23% of the way to the edge

The typical observation sits that far from the middle of its range toward the edge.

predictionedge of the 90% range

With a well-sized range it would be about 41% (dashed mark). Closer is not better: the model has seen these observations, and a fit much tighter than that can mean it chases their noise.

## By kind and by sector

The same two questions for each kind of observation and each sector: how many of every 100 fall in the range, and how close the typical one sits (as a share of the way to the edge). The verdict allows for chance: with few observations the share wanders far from 90 by luck alone, so only a large departure counts, and with very few even 100 of 100 cannot be told apart from a well-sized range ("too few to tell"). Hover a verdict for its reasoning. Yes/no observations (whether a satellite image shows activity) have no range and are not counted.

### By kind of observation

kind | in range  | how close  | count |

Book-to-bill | 94/100 | 21%  | 63 | about right

Capacity announced | 98/100 | 24%  | 64 | generous

Capacity offered | 98/100 | 15%  | 60 | generous

Capacity under construction | 100/100 | 36%  | 65 | generous

Census shipments | 95/100 | 32%  | 43 | about right

Emissions | 100/100 | 7%  | 50 | generous

Employment | 92/100 | 29%  | 51 | about right

Exports | 98/100 | 10%  | 65 | generous

Finished inventory | 97/100 | 14%  | 62 | about right

Input inventory | 97/100 | 29%  | 62 | about right

List price | 100/100 | 14%  | 64 | generous

Load factor | 98/100 | 17%  | 65 | generous

Margin price index | 100/100 | 14%  | 65 | generous

Market vacancy | 91/100 | 45%  | 66 | about right

Occupancy | 98/100 | 15%  | 64 | generous

Order book | 98/100 | 15%  | 65 | generous

Price | 100/100 | 15%  | 64 | generous

Production | 98/100 | 22%  | 66 | generous

Quoted lead time | 98/100 | 20%  | 65 | generous

Rent churn | 89/100 | 40%  | 62 | about right

Revenue | 100/100 | 19%  | 63 | generous

Satellite activity flag | 98/100 | 37%  | 65 | generous

Satellite activity index | 97/100 | 45%  | 64 | about right

Sector inventories | 100/100 | 20%  | 64 | generous

Sector inventories at cost | 100/100 | 22%  | 65 | generous

sector_backlog_value | 99/100 | 24%  | 798 | generous

sector_capacity | 96/100 | 30%  | 812 | generous

sector_load_factor | 99/100 | 21%  | 784 | generous

sector_new_orders_value | 100/100 | 16%  | 798 | generous

sector_output | 97/100 | 30%  | 812 | generous

sector_price | 98/100 | 26%  | 812 | generous

sector_shipments | 99/100 | 27%  | 798 | generous

sector_shipments_value | 99/100 | 22%  | 798 | generous

sector_utilization | 99/100 | 26%  | 812 | generous

Signed not commenced | 100/100 | 17%  | 62 | generous

Stated capacity | 98/100 | 19%  | 63 | generous

Traffic | 98/100 | 14%  | 66 | generous

Vacancy | 100/100 | 15%  | 66 | generous

### By sector

sector | in range  | how close  | count |

Sector 01 | 100/100 | 20%  | 609 | generous

Sector 02 | 100/100 | 20%  | 605 | generous

Sector 03 | 98/100 | 25%  | 604 | generous

Sector 04 | 99/100 | 23%  | 576 | generous

Sector 05 | 97/100 | 26%  | 718 | generous

Sector 06 | 100/100 | 22%  | 631 | generous

Sector 07 | 97/100 | 31%  | 604 | generous

Sector 08 | 99/100 | 21%  | 598 | generous

Sector 09 | 99/100 | 22%  | 594 | generous

Sector 10 | 98/100 | 24%  | 584 | generous

Sector 11 | 95/100 | 26%  | 696 | generous

Sector 12 | 98/100 | 23%  | 639 | generous

Sector 13 | 99/100 | 20%  | 607 | generous

Sector 14 | 100/100 | 23%  | 600 | generous
