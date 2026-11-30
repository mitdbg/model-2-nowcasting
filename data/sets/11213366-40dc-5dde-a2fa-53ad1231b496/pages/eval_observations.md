<!-- Evaluation › Observations against the model, for forecast 11213366-40dc-5dde-a2fa-53ad1231b496; the page: https://mitdbg.github.io/model-2-nowcasting/previous/eval_observations.html?set=11213366-40dc-5dde-a2fa-53ad1231b496; inputs 2bf6880c73e9ed22 -->

World shown  5 of 5 worlds in this bundle

In progress. This page is being rewritten to describe every world of the bundle together. For now it describes one world, chosen above.

# Observations against the model

For every observation it uses (a company's revenue, a plant's output, a published price), the model predicts what the observation should read, and gives a range: its own uncertainty plus the observation's noise. A model that describes the data well has most observations inside that range. This is a weaker test than forecasts against later estimates: the model has already used these observations to correct itself, so it is checked on data it has seen.

Sector Entity Observation

the model's predictionits range: the model's uncertainty plus the observation's noise (90%)an observation inside the rangeoutside it

Entity e0010: 56 of 58 sector_capacity observations fall inside the range. Some are about Sector 01, which covers this entity and others; the model predicts them from all of those entities together.

### Does the range hold the observations?

98 of every 100

observations fell inside the model's 90% range, out of 9,014.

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

Book-to-bill | 97/100 | 22%  | 64 | about right

Capacity announced | 97/100 | 29%  | 62 | about right

Capacity offered | 100/100 | 15%  | 66 | generous

Capacity under construction | 100/100 | 24%  | 62 | generous

Census shipments | 97/100 | 19%  | 32 | too few to tell

Emissions | 100/100 | 9%  | 54 | generous

Employment | 100/100 | 35%  | 48 | generous

Exports | 100/100 | 9%  | 64 | generous

Finished inventory | 97/100 | 17%  | 64 | about right

Input inventory | 100/100 | 23%  | 61 | generous

List price | 100/100 | 11%  | 64 | generous

Load factor | 95/100 | 20%  | 65 | about right

Margin price index | 100/100 | 17%  | 65 | generous

Market vacancy | 97/100 | 32%  | 62 | about right

Occupancy | 100/100 | 23%  | 66 | generous

Order book | 100/100 | 13%  | 58 | generous

Price | 100/100 | 14%  | 63 | generous

Production | 97/100 | 19%  | 63 | about right

Quoted lead time | 100/100 | 23%  | 62 | generous

Rent churn | 95/100 | 42%  | 63 | about right

Revenue | 100/100 | 14%  | 65 | generous

Satellite activity flag | 100/100 | 29%  | 65 | generous

Satellite activity index | 97/100 | 30%  | 67 | about right

Sector inventories | 100/100 | 25%  | 65 | generous

Sector inventories at cost | 100/100 | 21%  | 63 | generous

sector_backlog_value | 98/100 | 24%  | 798 | generous

sector_capacity | 97/100 | 32%  | 812 | generous

sector_load_factor | 97/100 | 24%  | 784 | generous

sector_new_orders_value | 100/100 | 17%  | 798 | generous

sector_output | 98/100 | 30%  | 812 | generous

sector_price | 98/100 | 23%  | 812 | generous

sector_shipments | 98/100 | 29%  | 798 | generous

sector_shipments_value | 98/100 | 25%  | 798 | generous

sector_utilization | 98/100 | 27%  | 812 | generous

Signed not commenced | 100/100 | 23%  | 63 | generous

Stated capacity | 98/100 | 15%  | 66 | generous

Traffic | 100/100 | 14%  | 62 | generous

Vacancy | 100/100 | 16%  | 66 | generous

### By sector

sector | in range  | how close  | count |

Sector 01 | 95/100 | 32%  | 618 | generous

Sector 02 | 100/100 | 22%  | 593 | generous

Sector 03 | 100/100 | 17%  | 604 | generous

Sector 04 | 99/100 | 22%  | 590 | generous

Sector 05 | 96/100 | 26%  | 705 | generous

Sector 06 | 99/100 | 24%  | 648 | generous

Sector 07 | 98/100 | 24%  | 598 | generous

Sector 08 | 99/100 | 22%  | 597 | generous

Sector 09 | 97/100 | 26%  | 595 | generous

Sector 10 | 98/100 | 30%  | 584 | generous

Sector 11 | 98/100 | 26%  | 688 | generous

Sector 12 | 97/100 | 29%  | 632 | generous

Sector 13 | 99/100 | 22%  | 629 | generous

Sector 14 | 99/100 | 21%  | 602 | generous
