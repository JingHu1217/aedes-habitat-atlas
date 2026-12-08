---
layout: page
title: Exposure
status: planned
standfirst: >-
  A suitability map on its own does not tell anyone what to do. This turns it
  into a count — which settlements sit in high-suitability areas, and how many
  people live in them — with an explicit test of whether the ranking reflects
  mosquitoes or simply reflects population.
---

## What it produces

For every settlement in the analysis area: resident population,
population-weighted mean habitat score, and the number of people living in
cells above two suitability thresholds. Ranked, with a probability attached to
each ranking.

## How settlements are defined

Not by administrative boundary, which varies in meaning between states, but by
the **Degree of Urbanisation** rule used by the EU and UN: contiguous 1 km
cells of at least 300 inhabitants per km², eight-connected, totalling at least
5,000 people. This is the definition behind GHSL urban clusters, computed here
from WorldPop so it is reproducible without an extra dataset.

## Why 1 km and not 100 m

The model is driven by ERA5-Land at roughly 11 km. Publishing a 100 m exposure
map would assert detail the inputs do not contain. The grid is 1 km and the
methods say so.

## Uncertainty is propagated, not mentioned

Ten random forests are trained, each on a different half of the traps. Their
spread at each pixel is the uncertainty that matters here: how much the answer
depends on which traps happen to exist.

The ranking is then re-derived 500 times, perturbing every cell within that
spread, and each settlement gets a probability of genuinely belonging in the
top 20. A settlement appearing at p = 0.3 is not a finding.

<div class="callout" markdown="1">
**The test this product has to pass.** An exposure count is population ×
suitability. If ranking by exposed population simply reproduces ranking by
total population, the suitability model is contributing nothing and the result
should not be presented as risk mapping.

The analysis therefore reports, every time: the rank correlation between the
two orderings, the overlap of their top-20 lists, and a variance decomposition
of log(exposed count) into log(population) and log(share in high suitability).
Those numbers are published whatever they say.
</div>

## Thresholds

The suitability percentiles defining "elevated" and "high" are
**population-weighted** — the question is what a typical *person* is exposed
to, not what a typical square kilometre contains.

## Limitation carried from the model

Within a municipality the model has almost no skill, so these counts rank
towns, not neighbourhoods. A settlement appearing high on the list is a
candidate for closer entomological surveillance, not a map of where to spray.
