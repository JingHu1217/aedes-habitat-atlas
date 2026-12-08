---
layout: page
title: Maps & downloads
status: running
standfirst: >-
  Every surface here is a prediction, not an observation. Read the mask before
  reading the colours: areas more than 20 km from a real trap are left blank on
  purpose.
---

## How to read the surface

The score is relative, not an egg count. **0 is a typical trap in the same
state and months.** The value is on a natural-log scale, so +0.7 is about
exp(0.7) ≈ 2× the eggs of a typical trap and −0.7 about 0.5×.

Blue is below average, red above, with the midpoint at 0.

## Why parts are blank

A random forest cannot extrapolate. Beyond the range it was trained on, every
tree returns its edge value — confidently, with no indication that it is
outside its evidence. Drawing those pixels would be inventing information, so
anything more than 20 km from a trap is masked out.

That is also why an unmasked early version of this map showed saturated high
suitability across the Argentine pampas, where there has never been a trap.

## Downloads {% include status.html s="running" %}

GeoTIFF per state, EPSG:4326, float32, 100 m. Links appear here as the Earth
Engine exports finish.

| State | National model | State-only model |
|---|---|---|
| — | pending | pending |

## Resolution, honestly

The exports are written at 100 m, but the model's **effective** resolution is
set by its strongest inputs: ERA5-Land at about 11 km, CHIRPS at 5.5 km, MODIS
LST at 1 km. The 11 km grid is visible as faint rectangular patches in the
surface. A 100 m file is convenient to overlay; it is not evidence of 100 m
skill.

## Reuse

Data and code are public — see [Code]({{ '/code/' | relative_url }}). If you
use a surface, please carry the mask and the status with it.
