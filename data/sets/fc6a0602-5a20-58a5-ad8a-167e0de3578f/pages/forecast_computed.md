<!-- Model and Forecast › Values Computed From Input Data, for forecast fc6a0602-5a20-58a5-ad8a-167e0de3578f; the page: https://mitdbg.github.io/model-2-nowcasting/previous/forecast_computed.html?set=fc6a0602-5a20-58a5-ad8a-167e0de3578f; inputs dfeddbb8a04a8207 -->

Forecast shown  one forecast for each of the bundle's 5 worlds

# Values Computed From Input Data

A few values in the equations are neither learned by the fit nor set by hand: each is measured once from the world's own data at the start of the fit window and then held fixed. The rule is the same for every world of the bundle; the numbers are each world's own, so this page shows one forecast at a time, with the values its fit started from. The sentences behind each ⓘ also use the forecast's fitted responses and where demand and capacity stood at its last observed month.

sector  | template  | D̄ (index)  | x̄  | K₀

Sector 01 | make to order  | 22998.2 | 1.43  | 55.08 units of output/month

Sector 02 | make to stock  | 10939.9 | 1.83  | 17.46 units of output/month

Sector 03 | distribution  | 11049.8 | 1.73  | 19.53 units of output/month

Sector 04 | perishable service  | 11477.8 | 1.94  | 16.54 units of output/month

Sector 05 | contracted capacity  | 5465.3 | 0.715  | 26.75 units of output/month

Sector 06 | pipeline producer  | 19933.8 | 2.35  | 18.98 units of output/month

Sector 07 | make to order  | 16451.5 | 1.7  | 30.16 units of output/month

Sector 08 | make to stock  | 16077.4 | 2.33  | 15.57 units of output/month

Sector 09 | distribution  | 4256.4 | 0.645  | 22.33 units of output/month

Sector 10 | perishable service  | 13618.3 | 1.49  | 30.55 units of output/month

Sector 11 | contracted capacity  | 15065.6 | 2.11  | 18.28 units of output/month

Sector 12 | pipeline producer  | 8460.6 | 0.722  | 41.09 units of output/month

Sector 13 | make to order  | 3156.3 | 0.644  | 16.57 units of output/month

Sector 14 | make to stock  | 30399.2 | 2.77  | 19.14 units of output/month

- D̄: average real sector demand over the fit window's first two years (L6), shown as a demand index (January 2010 = 100). Orders move with demand against this level.

- x̄: the sector's demand pressure at the start of the window: that average demand against the starting capacity (L3). Utilization rises when pressure is above it.

- K₀: sector capacity at the start of the window (L6), in the sector's own units. An entity's share of orders follows its share of capacity measured against it.

The other fixed values, set by hand or from outside sources such as geography, are the same for every world: see Inputs, Model Configuration.

Definitions behind the page's (i) marks:
- Normal demand (L6). The sector's demand, adjusted for prices, averaged over the first two years of the fit window and written as an index: 100 is the January 2010 level, so 108 means 8% more. The model treats this as normal: firms get orders equal to their normal output when demand is here, more when it is higher, fewer when lower.
- Starting demand-to-capacity ratio (L3): how much demand there was for each unit of capacity when the window began. Each month the model compares the current ratio with this one. If demand has grown faster than capacity, the ratio is higher and firms run their plants harder than normal; if capacity has grown faster, they run below normal. The number itself is the log of the ratio of a demand index to capacity, so its size depends on the units and means nothing alone; only changes from it matter.
- The sector's capacity at the start of the window: the most all its firms together could produce in a month. It is the yardstick for market share: a firm's share of orders follows its capacity measured against it (L6).
- From Nov 2021 to Oct 2023 this sector's demand, adjusted for prices, averaged 22998.2 (January 2010 = 100). That is its normal demand: at this level firms get orders equal to their normal output, and each 1% more demand adds about –% to their orders.
- The ratio of demand to capacity when the window began. At this ratio the sector's firms run at their normal rate; a higher ratio makes them run harder. (The number itself only marks the starting point: it depends on the units and means nothing alone.)
- The sector's capacity when the window began: 55.08 units of output a month. It is the yardstick for market share: a firm whose capacity grows 10% faster than the sector's since then gets about 10% more orders.
- From Nov 2021 to Oct 2023 this sector's demand, adjusted for prices, averaged 10939.9 (January 2010 = 100). That is its normal demand: at this level firms get orders equal to their normal output, and each 1% more demand adds about –% to their orders.
- The sector's capacity when the window began: 17.46 units of output a month. It is the yardstick for market share: a firm whose capacity grows 10% faster than the sector's since then gets about 10% more orders.
- From Nov 2021 to Oct 2023 this sector's demand, adjusted for prices, averaged 11049.8 (January 2010 = 100). That is its normal demand: at this level firms get orders equal to their normal output, and each 1% more demand adds about –% to their orders.
- The sector's capacity when the window began: 19.53 units of output a month. It is the yardstick for market share: a firm whose capacity grows 10% faster than the sector's since then gets about 10% more orders.
- From Nov 2021 to Oct 2023 this sector's demand, adjusted for prices, averaged 11477.8 (January 2010 = 100). That is its normal demand: at this level firms get orders equal to their normal output, and each 1% more demand adds about –% to their orders.
- The sector's capacity when the window began: 16.54 units of output a month. It is the yardstick for market share: a firm whose capacity grows 10% faster than the sector's since then gets about 10% more orders.
- From Nov 2021 to Oct 2023 this sector's demand, adjusted for prices, averaged 5465.3 (January 2010 = 100). That is its normal demand: at this level firms get orders equal to their normal output, and each 1% more demand adds about –% to their orders.
- Not used here: a data center's utilization is set by how much is leased, not by how hard its sites run.
- The sector's capacity when the window began: 26.75 units of output a month. It is the yardstick for market share: a firm whose capacity grows 10% faster than the sector's since then gets about 10% more orders.
- From Nov 2021 to Oct 2023 this sector's demand, adjusted for prices, averaged 19933.8 (January 2010 = 100). That is its normal demand: at this level firms get orders equal to their normal output, and each 1% more demand adds about –% to their orders.
- The sector's capacity when the window began: 18.98 units of output a month. It is the yardstick for market share: a firm whose capacity grows 10% faster than the sector's since then gets about 10% more orders.
- From Nov 2021 to Oct 2023 this sector's demand, adjusted for prices, averaged 16451.5 (January 2010 = 100). That is its normal demand: at this level firms get orders equal to their normal output, and each 1% more demand adds about –% to their orders.
- The sector's capacity when the window began: 30.16 units of output a month. It is the yardstick for market share: a firm whose capacity grows 10% faster than the sector's since then gets about 10% more orders.
- From Nov 2021 to Oct 2023 this sector's demand, adjusted for prices, averaged 16077.4 (January 2010 = 100). That is its normal demand: at this level firms get orders equal to their normal output, and each 1% more demand adds about –% to their orders.
- The sector's capacity when the window began: 15.57 units of output a month. It is the yardstick for market share: a firm whose capacity grows 10% faster than the sector's since then gets about 10% more orders.
- From Nov 2021 to Oct 2023 this sector's demand, adjusted for prices, averaged 4256.4 (January 2010 = 100). That is its normal demand: at this level firms get orders equal to their normal output, and each 1% more demand adds about –% to their orders.
- The sector's capacity when the window began: 22.33 units of output a month. It is the yardstick for market share: a firm whose capacity grows 10% faster than the sector's since then gets about 10% more orders.
- From Nov 2021 to Oct 2023 this sector's demand, adjusted for prices, averaged 13618.3 (January 2010 = 100). That is its normal demand: at this level firms get orders equal to their normal output, and each 1% more demand adds about –% to their orders.
- The sector's capacity when the window began: 30.55 units of output a month. It is the yardstick for market share: a firm whose capacity grows 10% faster than the sector's since then gets about 10% more orders.
- From Nov 2021 to Oct 2023 this sector's demand, adjusted for prices, averaged 15065.6 (January 2010 = 100). That is its normal demand: at this level firms get orders equal to their normal output, and each 1% more demand adds about –% to their orders.
- The sector's capacity when the window began: 18.28 units of output a month. It is the yardstick for market share: a firm whose capacity grows 10% faster than the sector's since then gets about 10% more orders.
- From Nov 2021 to Oct 2023 this sector's demand, adjusted for prices, averaged 8460.6 (January 2010 = 100). That is its normal demand: at this level firms get orders equal to their normal output, and each 1% more demand adds about –% to their orders.
- The sector's capacity when the window began: 41.09 units of output a month. It is the yardstick for market share: a firm whose capacity grows 10% faster than the sector's since then gets about 10% more orders.
- From Nov 2021 to Oct 2023 this sector's demand, adjusted for prices, averaged 3156.3 (January 2010 = 100). That is its normal demand: at this level firms get orders equal to their normal output, and each 1% more demand adds about –% to their orders.
- The sector's capacity when the window began: 16.57 units of output a month. It is the yardstick for market share: a firm whose capacity grows 10% faster than the sector's since then gets about 10% more orders.
- From Nov 2021 to Oct 2023 this sector's demand, adjusted for prices, averaged 30399.2 (January 2010 = 100). That is its normal demand: at this level firms get orders equal to their normal output, and each 1% more demand adds about –% to their orders.
- The sector's capacity when the window began: 19.14 units of output a month. It is the yardstick for market share: a firm whose capacity grows 10% faster than the sector's since then gets about 10% more orders.
