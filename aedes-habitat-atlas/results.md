---
layout: page
title: Results
status: running
standfirst: >-
  Rio Grande do Sul is finished and reported in full. The national model and
  the twelve state-level models are running now, and their tables will fill in
  here as the Earth Engine exports complete.
---

## Rio Grande do Sul {% include status.html s="done" %}

Headline figures are on [Model & validation]({{ '/model/' | relative_url }}).

### Which predictors carry the signal {% include status.html s="provisional" %}

| Predictor set | n | corr | corrected | share of reliable variance |
|---|---:|---:|---:|---:|
| Coordinates only (lat, lon) | 2 | 0.235 | 0.277 | 7.7% |
| Local only | 17 | 0.278 | 0.328 | 10.7% |
| Climate only | 9 | 0.315 | 0.371 | 13.8% |
| Local + climate | 26 | 0.336 | 0.396 | 15.7% |
| Embeddings only | 64 | 0.334 | 0.394 | 15.5% |
| All | 90 | 0.358 | 0.422 | 17.8% |

<div class="callout warn" markdown="1">
**Do not quote this table yet.** Every row was produced with the untuned
XGBoost configuration later shown to under-perform by 0.064 on the full
predictor set. That penalty is not uniform — it falls hardest on the rows with
most predictors — so the *gaps* between rows may be distorted, not just the
levels. The re-run tunes each predictor set separately, because a configuration
tuned for 90 predictors handicaps a 2-predictor set.
</div>

Latitude and longitude alone reach 0.235, because suitability varies smoothly
across the state. That is the benchmark any environmental model must beat, not
zero.

### Variable importance

The nine highest-gain variables are all climate: `t_max` 0.092, `t_warm` 0.063,
`dewpoint` 0.049, `lst_annual` 0.044, `rain_annual` 0.031, `t_annual` 0.031,
`rain_seasonality` 0.027, `lst_warm` 0.025, `t_min` 0.023. The first
non-climate variable is population, at 0.015.

## The national picture {% include status.html s="running" %}

The de-seasoned score preserves each state's level, so the between-state
gradient is real signal rather than an artifact:

| State | Mean score | Mean eggs | | State | Mean score | Mean eggs |
|---|---:|---:|---|---|---:|---:|
| ES | 2.45 | 42.7 | | DF | 1.57 | 27.2 |
| BA | 2.41 | 53.3 | | SC | 1.37 | 27.3 |
| TO | 2.03 | 36.7 | | AP | 1.27 | 14.8 |
| PA | 1.97 | 34.5 | | CE | 1.24 | 19.6 |
| RJ | 1.92 | 34.9 | | AM | 1.04 | 12.9 |
| MT | 1.88 | 38.4 | | PI | 1.04 | 13.2 |
| MS | 1.85 | 33.3 | | PR | 0.80 | 9.4 |
| MG | 1.67 | 29.4 | | RS | 0.58 | 7.2 |
| GO | 1.61 | 31.6 | | | | |

A national model can learn the response across that whole range; a single-state
model never sees it.

### National model accuracy {% include status.html s="running" %}

Pending. Note that it must be read against the national ceiling of 0.931, not
Rio Grande do Sul's 0.849 — the national target contains the between-state
gradient, so there is more to explain.

### State-level models {% include status.html s="running" %}

One model per state, trained on that state's traps alone, for the twelve states
with at least 1,000 usable traps. Each is scored against **its own**
reliability rather than a shared figure.

The comparison that matters is national versus local, state by state. Where
national wins, pooling across Brazil buys real information about climate
response. Where local wins, protocol differences between states cost more than
the wider climate range gains — which would itself be a finding, and directly
relevant to whether any of this transfers outside Brazil.

### Transferability {% include status.html s="planned" %}

Training on sixteen states and testing on the seventeenth, repeated. This is
the question that decides whether the method generalises beyond places that
already have ovitrap programmes.
