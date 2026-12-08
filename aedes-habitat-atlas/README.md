# Aedes Habitat Atlas

Where disease-carrying mosquitoes do best, and who lives there.

> *Aedes* habitat suitability can be predicted for any locality in Brazil from
> open satellite data, calibrated by egg counts.

A Jekyll site, built and deployed by GitHub Actions
(`.github/workflows/pages.yml`) to
<https://jinghu1217.github.io/aedes-habitat-atlas/>.

## Local preview

```
bundle install
bundle exec jekyll serve
```

## Editing

* Pages are Markdown in the repository root. Front matter sets `title`,
  `status` and `standfirst`.
* `status` is one of `done`, `running`, `planned`, `provisional`. It renders as
  a chip beside the page title, and the same values work inline:
  `{% raw %}{% include status.html s="running" %}{% endraw %}`.
* Every page opens with a `standfirst`: three sentences, no jargon. Technical
  detail goes in the body; awkward detail goes in a `<details>` block.
* Figures: `{% raw %}{% include figure.html src="/assets/img/x.png" alt="..." caption="..." %}{% endraw %}`
* Headline numbers: `{% raw %}{% include stat.html value="0.426" label="..." note="..." %}{% endraw %}`

## Conventions

Completed results are kept apart from work in progress. Do not move a claim out
of `planned` or `provisional` until the run that supports it has finished.
