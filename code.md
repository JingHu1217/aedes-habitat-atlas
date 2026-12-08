---
layout: page
title: Code
status: done
standfirst: >-
  Everything here runs on public data with free tools — the Conta Ovos API,
  Google Earth Engine, and Python. Nothing requires an institutional licence or
  a paid dataset.
---

All scripts are in the [repository]({{ site.repo }}).

## Collecting the data

| Script | What it does |
|---|---|
| `download_contaovos_2025.py` | Downloads a list of states for one year. Weekly chunks, 2.2 s between requests, JSON cache, duplicate check. Safe to interrupt. Edit one line to change the state list. |
| `make_brazil_trap_targets.py` | Turns 1.24M readings into 76,295 trap scores. Cleaning, the de-seasoning, split-half reliability overall and per state. Writes the CSV uploaded to Earth Engine. |

## Earth Engine

| Script | What it does |
|---|---|
| `gee_brazil_habitat.js` | National model. Samples ~90 covariates per trap (one task per state), trains one model on all states, exports a surface per state. |
| `gee_state_models_all.js` | One model per state, for states with ≥1,000 traps. Exports surfaces and a per-state accuracy table. |
| `gee_state_habitat.js` | A single state, parameterised — the original RS script with the state as a variable. |
| `gee_export_exposure.js` | Exports the 1 km raster the exposure analysis needs: habitat mean, ensemble SD, population, area of applicability. |

## Analysis

| Script | What it does |
|---|---|
| `rs_tune_nested.py` | Nested spatial cross-validation. Tunes both learners honestly and measures the selection bias directly. |
| `rs_rf_ablation.py` | Predictor-set ablation and the within-municipality model, tuned per set. |
| `rs_exposure.py` | Settlement delineation, exposure counts, Monte Carlo rank stability, and the population-versus-suitability diagnostics. |
| `rs_dengue_validation.py` | Fetches InfoDengue and tests both the target and the model against notified cases. |

## Conventions worth knowing before reusing any of it

**Spatial blocks, always.** Any accuracy figure from a random train/test split
on this data is wrong. Neighbouring traps are too alike.

**Report against the ceiling.** A correlation of 0.43 against a ceiling of 0.85
means something different from 0.43 against 1.0. The reliability of the target
is a property of the measurement, and every result is divided by its square
root.

**Mask before mapping.** Predictions outside the area of applicability look
exactly like predictions inside it, and are worthless.

**`casos`, never `casos_est`.** Validating against another model's output
proves nothing.
