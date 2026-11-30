<!-- Evaluation › Observations against the model, for forecast ef581f3a-e158-5e04-b11d-7758d88cce56; the page: https://mitdbg.github.io/model-2-nowcasting/previous/eval_observations.html?set=ef581f3a-e158-5e04-b11d-7758d88cce56; inputs d6e1e0519c2eaa67 -->

World shown  5 of 5 worlds in this bundle

In progress. This page is being rewritten to describe every world of the bundle together. For now it describes one world, chosen above.

# Observations against the model

For every observation it uses (a company's revenue, a plant's output, a published price), the model predicts what the observation should read, and gives a range: its own uncertainty plus the observation's noise. A model that describes the data well has most observations inside that range. This is a weaker test than forecasts against later estimates: the model has already used these observations to correct itself, so it is checked on data it has seen.

Sector Entity Observation

the model's predictionits range: the model's uncertainty plus the observation's noise (90%)an observation inside the rangeoutside it

Entity e0002: 58 of 58 sector_capacity observations fall inside the range. Some are about Sector 01, which covers this entity and others; the model predicts them from all of those entities together.

### Does the range hold the observations?

98 of every 100

observations fell inside the model's 90% range, out of 9,026.

A well-sized 90% range holds about 90. Holding more is expected here, because the model has already used these observations to correct itself.

### How close is the prediction?

24% of the way to the edge

The typical observation sits that far from the middle of its range toward the edge.

predictionedge of the 90% range

With a well-sized range it would be about 41% (dashed mark). Closer is not better: the model has seen these observations, and a fit much tighter than that can mean it chases their noise.

## By kind and by sector

The same two questions for each kind of observation and each sector: how many of every 100 fall in the range, and how close the typical one sits (as a share of the way to the edge). The verdict allows for chance: with few observations the share wanders far from 90 by luck alone, so only a large departure counts, and with very few even 100 of 100 cannot be told apart from a well-sized range ("too few to tell"). Hover a verdict for its reasoning. Yes/no observations (whether a satellite image shows activity) have no range and are not counted.

### By kind of observation

kind | in range  | how close  | count |

Book-to-bill | 100/100 | 26%  | 60 | generous

Capacity announced | 98/100 | 30%  | 65 | generous

Capacity offered | 100/100 | 16%  | 65 | generous

Capacity under construction | 98/100 | 21%  | 60 | generous

Census shipments | 98/100 | 24%  | 43 | about right

Emissions | 100/100 | 7%  | 54 | generous

Employment | 91/100 | 34%  | 47 | about right

Exports | 99/100 | 8%  | 67 | generous

Finished inventory | 98/100 | 18%  | 65 | generous

Input inventory | 100/100 | 24%  | 63 | generous

List price | 98/100 | 15%  | 64 | generous

Load factor | 98/100 | 32%  | 63 | generous

Margin price index | 100/100 | 12%  | 65 | generous

Market vacancy | 94/100 | 29%  | 64 | about right

Occupancy | 98/100 | 17%  | 66 | generous

Order book | 100/100 | 14%  | 65 | generous

Price | 98/100 | 16%  | 63 | generous

Production | 98/100 | 22%  | 66 | generous

Quoted lead time | 100/100 | 19%  | 66 | generous

Rent churn | 88/100 | 41%  | 64 | about right

Revenue | 100/100 | 15%  | 61 | generous

Satellite activity flag | 97/100 | 25%  | 64 | about right

Satellite activity index | 94/100 | 40%  | 65 | about right

Sector inventories | 100/100 | 24%  | 62 | generous

Sector inventories at cost | 98/100 | 19%  | 62 | generous

sector_backlog_value | 99/100 | 25%  | 798 | generous

sector_capacity | 97/100 | 30%  | 812 | generous

sector_load_factor | 97/100 | 26%  | 784 | generous

sector_new_orders_value | 100/100 | 15%  | 798 | generous

sector_output | 98/100 | 28%  | 812 | generous

sector_price | 100/100 | 24%  | 812 | generous

sector_shipments | 99/100 | 27%  | 798 | generous

sector_shipments_value | 99/100 | 22%  | 798 | generous

sector_utilization | 97/100 | 29%  | 812 | generous

Signed not commenced | 100/100 | 22%  | 61 | generous

Stated capacity | 100/100 | 19%  | 64 | generous

Traffic | 100/100 | 16%  | 63 | generous

Vacancy | 100/100 | 24%  | 65 | generous

### By sector

sector | in range  | how close  | count |

Sector 01 | 99/100 | 23%  | 613 | generous

Sector 02 | 100/100 | 20%  | 614 | generous

Sector 03 | 99/100 | 26%  | 603 | generous

Sector 04 | 99/100 | 36%  | 581 | generous

Sector 05 | 96/100 | 26%  | 718 | generous

Sector 06 | 97/100 | 25%  | 634 | generous

Sector 07 | 100/100 | 15%  | 599 | generous

Sector 08 | 99/100 | 24%  | 606 | generous

Sector 09 | 99/100 | 25%  | 595 | generous

Sector 10 | 99/100 | 18%  | 570 | generous

Sector 11 | 97/100 | 25%  | 695 | generous

Sector 12 | 99/100 | 21%  | 640 | generous

Sector 13 | 98/100 | 24%  | 601 | generous

Sector 14 | 99/100 | 24%  | 597 | generous
