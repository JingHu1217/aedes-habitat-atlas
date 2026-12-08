---
layout: page
title: Target & reliability
status: done
standfirst: >-
  You cannot compare raw egg counts between traps. February is not July, and
  not every trap is checked in the same months. This page explains the number
  we actually model, and how precisely it can be measured at all.
---

## Why a raw average will not do

Writing `y = ln(1 + eggs)` for each reading, the total variation splits into a
part that differs between traps and a part that is one trap varying over time.
In Rio Grande do Sul the between-trap part is only **23.5%**. Static satellite
layers hold one value per location, so only that 23.5% is addressable at all —
which is why the analysis uses one row per trap, not per reading.

Season is large and shared by every trap: monthly means in RS run from 1.74 in
February to 0.06 in July, accounting for **17.7%** of variation and carrying no
information about location.

And traps are not read on the same calendar. Let `w` be the share of a trap's
readings falling in the warm season. Before adjustment `corr(w, trap mean) =
0.265` in RS — about 7% of the variation in unadjusted trap averages comes from
the visit schedule alone.

## The adjustment

<div class="formula">
y*<sub>ij</sub> &nbsp;=&nbsp; y<sub>ij</sub> &nbsp;&minus;&nbsp; mean(y | state, month) &nbsp;+&nbsp; mean(y | state)<br>
s<sub>i</sub> &nbsp;=&nbsp; mean over j of y*<sub>ij</sub>
</div>

where `s` is the state and `m` the month. Writing the state-month mean as a
level plus a seasonal deviation, `mean(y | s,m) = μ_s + σ_{s,m}`, the
expression reduces to `y − σ_{s,m}`: **the season comes off and the state's
level stays**.

That second term matters only nationally. With one state, `μ_s` is a single
constant that shifts every trap equally, changing no correlation and no tree
split — which is why the choice never arose in the RS analysis.

It has to be per state because seasonality is not the same shape everywhere:

| month | Amazonas | Espírito Santo | Rio Grande do Sul |
|---|---:|---:|---:|
| January | 1.28 | 3.24 | 1.31 |
| April | 0.77 | 2.78 | 1.06 |
| July | 1.03 | 1.99 | **0.06** |
| October | 1.27 | 2.31 | 0.25 |

RS collapses in winter; Amazonas is flat all year. One national curve
under-corrects RS and over-corrects AM. Measured within each state, the mean
absolute residual `corr(warm share, score)` is 0.118 using state-month means
against 0.170 using a national curve.

<details>
<summary>The three variants, and what each discards</summary>

| variant | residual timing bias | between-state share of variance |
|---|---:|---:|
| no adjustment | +0.200 | 30.8% |
| state-month, level kept (**used**) | +0.048 | 31.1% |
| state-month, level dropped | +0.014 | 0.9% |
| one national curve | +0.020 | 30.3% |

Dropping the state level removes the protocol confound between states — and
the real climate gradient with it. The default keeps both. Any conclusion that
matters should be checked against the level-dropped variant.
</details>

## How precisely a trap can be measured

A trap's score is a finite sample of its true long-run value: `s = τ + ε`.
**Reliability** is `ρ = Var(τ)/Var(s)`.

Estimated by split-half — readings ordered by date, assigned alternately to two
halves, each half scored independently, the two correlated, then corrected from
half-length to full-length by Spearman-Brown `2r/(1+r)`.

Nationally `ρ = 0.866`, so the ceiling on any correlation with the truth is
√0.866 = **0.931**. But that figure is inflated by between-state differences,
which are estimated from huge samples and are nearly noise-free. Within a
state it is far lower:

| State | ρ | | State | ρ |
|---|---:|---|---|---:|
| DF | 0.933 | | SC | 0.763 |
| AM | 0.898 | | TO | 0.753 |
| BA | 0.880 | | MS | 0.737 |
| PR | 0.864 | | RJ | 0.735 |
| ES | 0.852 | | RS | **0.723** |
| MG | 0.838 | | PI | 0.690 |
| CE | 0.837 | | MT | 0.622 |
| PA | 0.833 | | AP | 0.769 |
| GO | 0.816 | | | |

Rio Grande do Sul's 0.723 reproduces the 0.72 measured in the original
single-state analysis, from a separately built dataset — a useful check that
the pipeline is consistent.

<div class="callout warn" markdown="1">
**A discrepancy worth recording.** The original RS build reported
`corr(warm share, score)` falling from 0.265 to −0.026 after month-centring.
Rebuilding RS from the national file gives **+0.074**. Trap keying, `date`
versus `date_collect`, and the scope of the monthly means were all tested and
none recovers −0.026; the two input files genuinely differ (179,098 RS readings
against 178,112). Either way the conclusion holds — 0.074² is 0.5% of variance
against 7% before adjustment — but the published figure should be the current
one.
</div>

## Where the adjustment works less well

Residual `corr(warm share, score)` by state, after adjustment:

| Works | | Struggles | |
|---|---:|---|---:|
| PR | −0.012 | SC | **−0.542** |
| DF | +0.012 | PA | −0.206 |
| RJ | +0.034 | CE | +0.171 |
| MG | +0.059 | TO | +0.164 |
| RS | +0.074 | AM | −0.162 |

Santa Catarina is the worst by a distance. With 730 usable traps and readings
concentrated in a few months, its monthly means are estimated from very little
and the correction is noisy. SC, PA, AM, CE and TO together are about 10% of
traps. Treat state-specific results for them as unreliable.
