<!-- Model and Forecast › Introduction, for forecast 6b8fef23-5528-59dd-b73d-e5eb12a2e000; the page: https://mitdbg.github.io/model-2-nowcasting/previous/forecast_overview.html?set=6b8fef23-5528-59dd-b73d-e5eb12a2e000; inputs 38496291d4b1630e -->

# Overview of Forecast Bundle 2a2ce424-3f9c-50c6-998b-592557ab6cef

A forecast bundle is one model's forecasts on every world of a world bundle: for each world, a parameter fit and a forecast at each as-of date, all made with the same model (the same code and configuration). Comparing the worlds shows which results hold across worlds and which come from one world's random draws; a new version of the model makes a new forecast bundle on the same worlds, so the two compare world by world.

Each forecast is made in two steps. First a parameter fit sets the model's parameters (such as how fast each entity's capacity drifts, or how strongly its prices follow its costs) from the observations known on the as-of date. Then the filter runs every entity forward month by month with those parameters, correcting its hidden states with each month's observations, to the last observed month (history), the months since (nowcast) and a year ahead (forecast).

Each forecast runs 2000 copies of its world at once, each with its own random shocks and its own draw of the uncertain parameters; their spread gives the 90% band.

## This forecast bundle

Forecast bundle2a2ce424-3f9c-50c6-998b-592557ab6cefWorld bundle3642208d-0ec8-5fea-b09a-1e8cdcc35274 (5 worlds)Model9375a0ec-53ff-5b03-90f4-04870b20da1b (code version ed5d1d9; the same for every world)As-of dates2023-09-30, 2024-09-30, 2025-09-30, 2026-09-30 (each forecast uses only what was published by its date)Completeyes: every world has a forecast at every as-of dateMonths coveredhistory 2021-11 to 2026-09; nowcast to the as-of date; forecast to 2027-09 (12 months past the last observed month, at the last as-of date)Copies of each world2000 in each forecast, each run with its own shocks and parameter drawBand wideningnone

## Its forecasts

One row per world of the bundle: its forecast at the last as-of date, and the parameter fit that forecast uses. The links show that world's fitted parameters and forecasts.

world | seed | forecast | computed  | time | observations used | fit | fitted | fit time | show

b3f13b1c  | 2026112801  | ea888930  |  | 22.4 min  | 9,044  | 8495780b  |  |   | parameters · forecasts

b53193b5  | 2026112802  | ef581f3a  |  | 23.4 min  | 9,026  | a7329a09  |  |   | parameters · forecasts

75a905c1  | 2026112803  | fc6a0602  |  | 30.9 min  | 9,033  | bf487322  |  |   | parameters · forecasts

b6a8fa77  | 2026112804  | 6b8fef23  |  | 17.6 min  | 9,045  | 5628a0e6  |  |   | parameters · forecasts

fe7993d4  | 2026112805  | 11213366  |  | 21.4 min  | 9,014  | 6f62b665  |  |   | parameters · forecasts

## The fit, sector by sector: Forecast 6b8fef23, world seed 2026112804

Each sector is fitted on its own. The fit works in rounds: first every entity's parameters, holding the sector's numbers fixed, then the sector's numbers, holding the entities fixed. After each round it scores the fit as a whole (the marginal likelihood: how probable the data are under the fitted model, allowing for what remains uncertain), and it keeps the best round, not the last. The small chart traces that score round by round; the dot is the round kept. This table shows one forecast's fit; another row's links above show another forecast.

sector | template | entities | groups  | rounds | round kept | score by round | sector numbers | made (UTC)

Sector 01  | make to order | 15 | 67  | 6 | – |   | 0  |

Sector 02  | make to stock | 15 | 65  | 6 | – |   | 0  |

Sector 03  | distribution | 15 | 66  | 6 | – |   | 0  |

Sector 04  | perishable service | 15 | 56  | 6 | – |   | 0  |

Sector 05  | contracted capacity | 14 | 58  | 6 | – |   | 0  |

Sector 06  | pipeline producer | 14 | 67  | 6 | – |   | 0  |

Sector 07  | make to order | 14 | 60  | 6 | – |   | 0  |

Sector 08  | make to stock | 14 | 56  | 6 | – |   | 0  |

Sector 09  | distribution | 14 | 61  | 6 | – |   | 0  |

Sector 10  | perishable service | 14 | 60  | 6 | – |   | 0  |

Sector 11  | contracted capacity | 14 | 59  | 6 | – |   | 0  |

Sector 12  | pipeline producer | 14 | 56  | 6 | – |   | 0  |

Sector 13  | make to order | 14 | 58  | 6 | – |   | 0  |

Sector 14  | make to stock | 14 | 61  | 6 | – |   | 0  |
