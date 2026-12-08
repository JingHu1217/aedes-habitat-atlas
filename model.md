---
layout: page
title: Model & validation
status: done
standfirst: >-
  The model learns which environmental conditions go with high egg counts, then
  applies that to places with no trap. Testing it fairly is harder than
  building it, because nearby traps resemble each other and will flatter any
  model scored carelessly.
---

## The predictors

About 90 variables, each averaged over a **100 m circle** around the trap —
chosen because GPS is imprecise, *Aedes* disperse 100–300 m, and a single 10 m
pixel is unrepresentative. All are annual summaries or time-invariant, matching
a target defined over a full year.

| Group | n | Contents |
|---|---:|---|
| Local | 17 | Elevation, slope; Dynamic World and WorldCover class fractions; built surface (GHSL); population (WorldPop); night lights (VIIRS); surface-water occurrence within 500 m |
| Climate | 9 | Mean, min, max and warm-season air temperature, dew point (ERA5-Land, ~11 km); annual rainfall and rainfall seasonality (CHIRPS, ~5.5 km); annual and warm-season land-surface temperature (MODIS, 1 km) |
| Embeddings | 64 | AlphaEarth annual satellite embedding bands, 10 m |

## Why ordinary cross-validation would lie

Two traps 200 m apart share weather, land cover and very likely a health
programme. Split them at random and one lands in training, the other in test,
and the model appears to predict something it has effectively memorised.

So whole **0.25° (~25 km) blocks** are held out. Every trap is predicted by a
model that never saw its own neighbourhood. Widening the blocks to 55 km and
111 km does not degrade performance, which suggests the skill is not an
artifact of the block size.

## Results, Rio Grande do Sul

<div class="stats">
{% include stat.html value="0.426" label="correlation" note="nested spatial CV, tuned random forest" %}
{% include stat.html value="0.502" label="corrected for noise" note="divided by the 0.849 ceiling" %}
{% include stat.html value="25.2%" label="of reliable variance" note="corr squared over reliability" %}
</div>

Target SD 0.588; RMSE 0.533; MAE 0.403, a factor of exp(0.403) = 1.50 in egg
counts — a true value of 10 eggs is typically predicted between 6.7 and 15.0.

Sorting traps by prediction into ten equal groups, observed counts rise
monotonically across all ten:

| Predicted decile | Mean eggs per reading | Readings with ≥1 egg |
|---|---:|---:|
| 1 (lowest) | 1.78 | 5% |
| 5 | 7.75 | 21% |
| 10 (highest) | 13.96 | 29% |

The model also passes the obvious confound checks: `corr(prediction, readings
per trap) = 0.069` and `corr(absolute error, readings per trap) = 0.074`, so it
is not simply tracking how much surveillance a place receives.

## Random forest or gradient boosting

An early comparison showed random forest at 0.420 and XGBoost at 0.358, which
looked like a real algorithmic difference. It was not. Neither had been tuned,
and the XGBoost configuration was badly suited to a weak signal.

Tuned by **nested** cross-validation — an inner split chooses the
configuration, an outer split scores it, so the reported number is never chosen
on the data it is reported against:

| | untuned | tuned, nested |
|---|---:|---:|
| Random forest | 0.420 | **0.426** |
| XGBoost | 0.358 | **0.422** |

The gap closed from 0.062 to 0.004. Tuning moved XGBoost by +0.064 and the
forest by +0.006. Two learners with opposite inductive biases, searched
independently, landing on the same value is strong evidence that ≈0.42 is a
property of the data rather than of any model.

What the search chose is the more interesting result: XGBoost picked
`colsample_bytree = 0.2` in all four folds and depth 2 or 3 in three of them,
with 72–123 rounds rather than 700. The forest picked `min_samples_leaf = 50`
in three of four. **Both searches ran to the most heavily regularised corner of
the grid available** — which is what a weak signal in noisy data demands.

<details>
<summary>How much does tuning on your test set inflate a result?</summary>

Measured directly, by also running the search the wrong way — tuning on the
outer folds and keeping the best — and differencing:

| | nested (honest) | tuned on outer folds | bias |
|---|---:|---:|---:|
| Random forest | 0.426 | 0.428 | +0.002 |
| XGBoost | 0.422 | 0.436 | +0.014 |

Small here, and smaller than the 0.01–0.03 rule of thumb would suggest. Worth
measuring rather than assuming.
</details>

## Where the model has no skill

{% include status.html s="provisional" %} Subtracting each municipality's own
mean removes the regional gradient and leaves the question a health department
actually asks: which sites inside *this* town are worst?

The variance is there — SD 0.443 within municipalities against 0.588 overall,
so `0.443²/0.588² = 56.7%` of between-trap variance lies within municipalities.
The skill is not: correlation ≈ **0.068**.

This is consistent with *Aedes aegypti* breeding in artificial containers —
tyres, drums, gutters, plant pots — which are not observable from orbit at any
resolution.

Marked provisional because it was produced with the configuration later shown
to be mis-specified, and is being re-run.
