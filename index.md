---
layout: page
title: Aedes Habitat Atlas
standfirst: >-
  Mosquitoes that spread dengue lay their eggs in some places far more than
  others. This site maps where, across Brazil, using satellite data calibrated
  against 1.2 million egg counts from field traps. It also says plainly how far
  that map can be trusted.
---

<p class="lede"><em>Aedes</em> habitat suitability can be predicted for any
locality in Brazil from open satellite data, calibrated by egg counts.</p>

That is the claim this site sets out to support, and to bound.

## The findings

<div class="stats">
{% include stat.html value="1.24M" label="ovitrap readings" note="Brazil, 2025, 22 states" %}
{% include stat.html value="76,295" label="traps with enough data" note="4 or more readings, 17 states" %}
{% include stat.html value="0.426" label="correlation, held-out blocks" note="Rio Grande do Sul, tuned random forest" %}
{% include stat.html value="25.2%" label="of reliable variation explained" note="after correcting for measurement noise" %}
</div>

**Climate does nearly all the work.** The nine highest-importance variables are
all temperature, humidity or rainfall. Land cover, buildings, night lights and
64 AlphaEarth embedding bands add little on top.
{% include status.html s="provisional" %} — the ablation is being re-run under
the tuned configuration.

**The measurement has a ceiling, and it is low.** A trap read a dozen times
still only pins down its own long-run value to a reliability of 0.72 in Rio
Grande do Sul. No model can correlate better than √0.72 = 0.85 with a number
that noisy, so every result here is reported against that ceiling rather than
against 1.0.

**Ranking works even where prediction is rough.** Sorting traps into ten groups
by prediction, observed egg counts rise monotonically from 1.8 to 14.0 per
reading — a factor of 7.8 between the extremes.

**The algorithm turned out not to matter.** Tuned honestly, a random forest
reaches 0.426 and gradient boosting 0.422. An earlier 0.06 gap was entirely
hyperparameters. Two very different learners agreeing is good evidence that
≈0.42 is a property of the data rather than of any model.

## Explore the map

{% include status.html s="running" %} The interactive atlas will load here once
the national and state-level Earth Engine exports finish.

<div class="embed">
  <iframe title="Aedes habitat suitability, Brazil"
          src="about:blank"
          loading="lazy" referrerpolicy="no-referrer"></iframe>
</div>

<p class="small muted">Replace the <code>src</code> with the published Earth
Engine App URL. The App reads finished image assets rather than training a
model on load, so it opens in seconds.</p>

## How it works

1. **Collect.** Brazilian municipal health programmes set ovitraps — water
   containers with a paper strip that female *Aedes* lay eggs on. A worker
   returns about a week later and the eggs are counted. Those counts are
   published through [Conta Ovos](https://contaovos.com).
2. **Build a comparable number per trap.** Raw averages are not comparable:
   February is not July, and traps are not all read in the same months. Both
   effects are removed before anything is modelled. See
   [Target & reliability]({{ '/target/' | relative_url }}).
3. **Measure the environment.** About 90 variables per trap — terrain, climate,
   land cover, built surface, population, night lights, surface water and
   AlphaEarth satellite embeddings — averaged over a 100 m circle.
4. **Train and test honestly.** A random forest, validated by holding out whole
   25 km blocks so no trap is predicted by a model that has seen its
   neighbourhood.
5. **Predict everywhere, then mask.** The surface is drawn only within 20 km of
   a real trap. Beyond that a forest cannot extrapolate — it returns its edge
   value with no warning.

## What we can and cannot say

**The unit is the locality, not the street.** Within a municipality the model
has almost no skill. *Aedes* breeds in tyres, drums, gutters and plant pots,
and no satellite resolves a tyre. Use this to compare places; use
entomological surveillance inside one.

**Traps are not placed at random.** Health programmes site them in residential
areas, so predictions extrapolate poorly to farmland, forest and industrial
land. The 20 km mask limits but does not remove this.

**Counting protocols differ between municipalities and states**, and those
differences are confounded with location. The national target deliberately
keeps between-state differences, so it keeps this confound too.

**Vector control is unobserved.** Spraying concentrates where counts are high,
which attenuates the environmental effects we can estimate.

**One year, one country.** Transferability is being tested by holding out whole
states. {% include status.html s="running" %}

## Status

Completed results are kept apart from work in progress. Nothing moves out of
*planned* or *provisional* until the run behind it has finished.

| Component | Status |
|---|---|
| Data collection, cleaning, coverage | {% include status.html s="done" %} |
| Target construction and reliability | {% include status.html s="done" %} |
| Rio Grande do Sul model and validation | {% include status.html s="done" %} |
| Algorithm comparison and tuning | {% include status.html s="done" %} |
| Within-municipality result | {% include status.html s="provisional" %} |
| Predictor ablation | {% include status.html s="provisional" %} |
| Brazil-wide national model | {% include status.html s="running" %} |
| State-level models, 12 states | {% include status.html s="running" %} |
| Population exposure product | {% include status.html s="planned" %} |
| Dengue validation | {% include status.html s="planned" %} |
