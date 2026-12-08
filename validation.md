---
layout: page
title: Dengue validation
status: planned
standfirst: >-
  Egg counts are a means, not an end. The test that matters is whether places
  the model rates highly actually report more disease. Brazil publishes
  municipality-level dengue counts weekly, which makes that test possible.
---

## Two questions, not one

**A. Do the ovitrap readings predict dengue?** This tests the target itself,
independently of any model. If egg counts do not track dengue, the whole chain
rests on something unverified.

**B. Do the model's predictions predict dengue?** This tests the full pipeline,
using out-of-fold predictions so each trap was predicted by a model that never
saw its neighbourhood.

They have to be read together. If A holds and B fails, the covariates are the
weak link. If A fails, no model can rescue it.

## Why dengue and not yellow fever

*Aedes aegypti* is a yellow fever vector in principle — it drives the **urban**
cycle. But Brazil has recorded **no urban yellow fever since 1942**. Every
modern Brazilian case comes from the **sylvatic** cycle, in which the virus
circulates among forest primates and is carried by *Haemagogus janthinomys* and
*Sabethes chloropterus*, canopy mosquitoes that are not *Aedes*. People are
infected on entering forest, not in cities.

Validating an urban container-breeding model against a forest-canopy disease
would compare two nearly opposite geographies. This model's strongest local
predictors are built surface, population and night lights; yellow fever risk
rises with *forest*, which the model treats as unsuitable. A correct *Aedes*
model could show a **negative** correlation with yellow fever and be judged a
failure when it was not.

Dengue, chikungunya and Zika are the *Ae. aegypti* diseases. Dengue is much the
most numerous, and therefore the most powerful test.

## Source and one trap to avoid

[InfoDengue](https://info.dengue.mat.br) publishes municipality × epidemiological
week counts for the whole country, with no API key, joining to the trap table
by IBGE municipality code.

The analysis uses `casos` — cases actually notified — and **not** `casos_est`.
The estimated fields are InfoDengue's own nowcast, which takes temperature and
humidity as inputs. Validating a climate-driven habitat model against a
climate-driven case model would demonstrate only that two climate models agree.

## What would make the result believable

Dengue incidence depends on whether the virus was introduced at all, on
immunity from past outbreaks, and on how completely each municipality reports.
None of those are in the model. So:

- Every correlation is reported twice — raw, and after removing population and
  trap count. The second is the one to believe; without it, a positive result
  may only be saying that cities have both more people and better reporting.
- Confidence intervals come from a **spatial block bootstrap** over whole 1°
  blocks. Neighbouring municipalities share weather, introductions and
  reporting habits; treating them as independent would give an interval far too
  narrow.
- AUC for "reported any dengue at all" is reported alongside, since it is
  robust to the zero-inflation expected in southern states.

A strong correlation would be convincing. A weak one would be ambiguous rather
than disproving — worth knowing before the test is run, not after.

## Expected limitation in Rio Grande do Sul

RS is historically a low-dengue state, though transmission has been expanding
southward. If most municipalities report zero cases, the correlation will rest
on a handful of places and the interval will be wide. That is a limitation of
testing in RS, and the argument for repeating the test in Minas Gerais, Goiás,
Mato Grosso do Sul and Rio de Janeiro, where there is far more disease to
predict.
