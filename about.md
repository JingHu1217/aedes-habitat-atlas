---
layout: page
title: About
status: done
standfirst: >-
  A research project mapping where Aedes mosquitoes do best, built from public
  Brazilian surveillance data and open satellite archives. It is a working
  project, and the site says plainly which parts are finished.
---

## The project

Brazilian municipal health programmes run tens of thousands of ovitraps and
publish the counts openly. That is an unusually direct measurement of mosquito
activity — not where a species has been recorded, but how many eggs were
actually laid, repeatedly, at a known point.

Most existing *Aedes* maps are built from occurrence records and answer "has
this species been found here?". This one is built from counts and asks "how
good is this place for them, and by how much?"

The long-term aim is to extend the method beyond Brazil. Whether that is
possible is an open question, and the first evidence on it will come from
holding out whole states.

## Author

Jing Hu.

The Brazil-wide 2025 download was split between two people by state. Data
collection would have taken twice as long otherwise.

## Data sources

| Source | Used for |
|---|---|
| [Conta Ovos](https://contaovos.com) | Ovitrap egg counts, the target |
| Copernicus DEM GLO-30 | Elevation, slope |
| ERA5-Land | Air temperature, dew point |
| CHIRPS | Rainfall, rainfall seasonality |
| MODIS MOD11A2 | Land-surface temperature |
| Dynamic World, ESA WorldCover | Land cover |
| GHSL, WorldPop, VIIRS | Built surface, population, night lights |
| JRC Global Surface Water | Standing water |
| AlphaEarth Foundations | Satellite embeddings |
| [InfoDengue](https://info.dengue.mat.br) | Dengue cases, for validation |

## How to read the status chips

| Chip | Meaning |
|---|---|
| {% include status.html s="done" %} | Run, checked, and stable. Quotable. |
| {% include status.html s="provisional" %} | A number exists but was produced under a configuration now known to be wrong. Being re-run. |
| {% include status.html s="running" %} | Computation under way; results will appear here. |
| {% include status.html s="planned" %} | Designed and coded, not yet run. |

Completed results are deliberately kept apart from work in progress. Nothing
moves out of *planned* or *provisional* until the run behind it finishes.

## Corrections

Errors found and fixed during the work are recorded rather than quietly
amended — the yellow fever reasoning on the
[validation page]({{ '/validation/' | relative_url }}), the random forest
versus XGBoost comparison on the
[model page]({{ '/model/' | relative_url }}), and the RS timing-bias
discrepancy on the [target page]({{ '/target/' | relative_url }}).

## Licence

Code under MIT. Text and figures under CC BY 4.0. The underlying Conta Ovos and
Earth-observation data carry their own terms.
