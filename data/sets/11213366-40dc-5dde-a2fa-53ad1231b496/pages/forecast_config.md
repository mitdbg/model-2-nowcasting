<!-- Inputs › Model Configuration, for forecast 11213366-40dc-5dde-a2fa-53ad1231b496; the page: https://mitdbg.github.io/model-2-nowcasting/previous/forecast_config.html?set=11213366-40dc-5dde-a2fa-53ad1231b496; inputs eb25438a1da2d9d8 -->

# Model Configuration

The model and forecast require several fixed values. These are not learned from the data. Some values are set by hand in the configuration, while some come from outside sources (such as geography or Census counts). A few are computed once from the data at the start of the fit window and then held fixed.

The configuration also includes starting ranges for parameters that will be learned during model fitting.

The configuration is the same for every world of the bundle. The few fixed values computed from each world's own data are on Model and Forecast, Values Computed From Input Data.

## Fixed values in the equations

The symbols marked "Fixed, not learned" on Model Structure that are set by hand or from outside sources, sector by sector. Hover over (or tap) the ⓘ beside a value for what it means.

sector  | template  | transit (days)

Sector 01 | make to order  | 17

Sector 02 | make to stock  | 16

Sector 03 | distribution  | 18

Sector 04 | perishable service  | 15

Sector 05 | contracted capacity  | 17

Sector 06 | pipeline producer  | 12

Sector 07 | make to order  | 17

Sector 08 | make to stock  | 17

Sector 09 | distribution  | 17

Sector 10 | perishable service  | 14

Sector 11 | contracted capacity  | 15

Sector 12 | pipeline producer  | 17

Sector 13 | make to order  | 17

Sector 14 | make to stock  | 15

- transit: shipping time, from geography (L13), part of every quoted lead time; shown in days.

- Congestion (L13), the extra wait as utilization nears full: on (κ_C = 1).

## How the forecast runs

Copies of the world2000, each with its own shocks and parameter draw (each copy its own)Fit window5 years of historyForecast horizon12 months past the last observed monthRandom seed0Orders follow capacity shareno: L6 as first writtenStarting stockseach copy starts its order book, input inventory and project pipeline spread by null (log) around the fitted startOrder level in the filtermoves with a spread of null (log) where a sector lets the filter correct itSector input deliveryat most null days older than the as-of date; an older one stops the runBand wideningnoneOrder book in the filterno sector

## How the fit runs

Copies of the world2000 while fittingRoundsup to 7, stopping after null rounds without improvement or a relative change below null; the best round is keptSteps per roundnull optimizer steps per entity, null for the sector parametersPull toward the groupas strong as null entities' worth of data, before the fit adjusts it (L25)Capacity growth priorsfrom the catalogPer-sector settingsnone

## Starting ranges for the learned parameters

Before fitting, each parameter has a prior: a center and a 90% range of plausible values. The fit starts from the center and the range sets how far the data must push to move it (see What the data pin down for how far they did). Most come from the model's catalog; some are set for a sector, with a recorded reason. Entity parameters' ranges also bound how much entities in a group may differ.

Sector  0 set for this sector, the rest from the catalog

symbol  | meaning  | kind  | center  | 90% range  | set by

## Observation noise

How much each kind of observation is expected to wander from the truth, as a fraction of its value (an observation with noise 0.05 is typically within about 5%). These are set, not fitted; the observations' fit to the model (Observations against the model) shows whether they are about right.

kind of observation  | noise

Book-to-bill | 0.05

Capacity announced | 0.1

Capacity offered | 0.02

Capacity under construction | 0.1

Census shipments | 0.03

Emissions | 0.1

Employment | 0.05

Exports | 0.1

Finished inventory | 0.1

Input inventory | 0.1

List price | 0.05

Load factor | 0.02

Margin price index | 0.0124

Market vacancy | 0.02

Occupancy | 0.02

Order book | 0.05

Price | 0.03

Production | 0.05

Quoted lead time | 0.15

Rent churn | 0.1

Revenue | 0.03

Satellite activity index | 0.1

Sector inventories | 0.03

Sector inventories at cost | 0.025

Signed not commenced | 0.05

Stated capacity | 0.02

Traffic | 0.02

Vacancy | 0.02

Satellite yes/no readings have no noise size: they are a probability, set by each sensor's curve.

## Official statistics

The statistics the model checks its sector totals against as it runs (L16). Each enters with the statistic's own uncertainty plus a floor; where the statistic already contains a tracked company's reports, its uncertainty is widened so the same information is not counted twice.

sector  | statistic  | floor  | widened

## Representative entities

The capacity of one establishment of each size, by sector: with the Census establishment counts, it sizes the representative entities that stand for untracked establishments.

sector  | small  | medium  | large  | unit

Definitions behind the page's (i) marks:
- Shipping time (L13): added to every lead time a firm quotes, so it is part of how long a customer waits.
- About 17 days of shipping, part of every quoted lead time.
- About 16 days of shipping, part of every quoted lead time.
- About 18 days of shipping, part of every quoted lead time.
- About 15 days of shipping, part of every quoted lead time.
- About 12 days of shipping, part of every quoted lead time.
- About 14 days of shipping, part of every quoted lead time.
- The parameter as it appears in the equations on Model Structure.
- What the parameter controls, and the equation it appears in.
- Entity: each firm gets its own value. Starting state: a firm's level in the first month of the window. Sector: one value shared by every firm in the sector.
- Where the fit starts: the most plausible value before seeing any data.
- Values the model finds plausible before seeing data. The narrower the range, the harder the data must push to move the parameter outside it.
- Catalog: the model's default for every sector. This sector: chosen for this sector, with the reason given.
- A kind of data the model reads, such as a company's revenue or a plant's stated capacity.
- How far an observation of this kind typically strays from the truth, as a fraction of its value. Larger noise means the model trusts each reading less and moves less when it disagrees.
- The official series, by its code in the sector input delivery.
- Extra uncertainty, as a fraction of the statistic's value, combined with the uncertainty the delivery gives it, so the model never treats the statistic as exact. A larger floor makes the model follow it less closely.
- How much the statistic's uncertainty is multiplied when it already includes tracked companies' own reports, so the same information is not counted twice.
- Monthly capacity of one small establishment. Multiplied by the Census count of small establishments in a region, it sizes that region's small representative entity.
- Monthly capacity of one medium establishment, used the same way.
- Monthly capacity of one large establishment, used the same way.
- The sector's own unit of output.
