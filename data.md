---
layout: page
title: Data
status: done
standfirst: >-
  Every number here comes from ovitraps — simple water containers that female
  mosquitoes lay eggs in, checked weekly by municipal health workers. Brazil
  publishes those counts openly. We downloaded all of 2025: 1.24 million
  readings from 22 states.
---

## What an ovitrap reading is

A worker sets a black container holding water and a paper strip. Female
*Aedes* lay eggs on the strip at the waterline. About seven days later the
worker collects the strip and the eggs are counted under magnification.

Each published record carries the egg count, the trap's GPS position, both
dates, and the municipality. Records go to the
[Conta Ovos](https://contaovos.com) platform, whose API is public and needs no
key.

## Coverage

| | |
|---|---|
| Readings, 2025 | 1,244,341 |
| States with any data | 22 |
| Traps | 97,484 |
| Traps with ≥ 4 readings | **76,295** in 17 states |
| Readings behind those traps | 1,207,538 (97%) |

Coverage is very uneven. Paraná alone contributes 22,676 usable traps and Rio
Grande do Sul 17,619; Amapá contributes 86.

| State | Traps (≥4 readings) | | State | Traps |
|---|---:|---|---|---:|
| PR | 22,676 | | PA | 1,186 |
| RS | 17,619 | | AM | 1,120 |
| RJ | 6,314 | | PI | 946 |
| MG | 6,215 | | SC | 730 |
| MS | 5,219 | | BA | 494 |
| DF | 3,941 | | MT | 460 |
| TO | 2,530 | | AP | 86 |
| ES | 2,423 | | | |
| GO | 2,219 | | | |
| CE | 2,117 | | | |

São Paulo returned 543 readings for the entire year, which almost certainly
means the state programme does not publish to Conta Ovos rather than that
nobody is trapping there. Alagoas and Roraima returned nothing at all, and Acre
one record. Those are results of the query, not failed downloads.

## Downloading it

The API is rate limited: about seven rapid requests earn an HTTP 429, after
which retries return repeated pages while other records are silently skipped.
Our first attempt lost 40% of one city's records this way before we noticed.

The downloader therefore waits 2.2 seconds between requests, fetches in weekly
chunks, caches each completed week as JSON, and checks for duplicate
`counting_id` values. It is safe to interrupt and re-run. The Brazil-wide
download was split between two people by state and took about three hours each.

<details>
<summary>How the missing records were diagnosed</summary>

137 June records were absent, concentrated in cities whose data contained
apparently duplicated rows. That pattern — duplicates *and* absences together —
is the signature of paging under rate limiting: the server returns page 1 again
instead of page 3, so some records arrive twice and others never. Adding the
2.2 s pause and weekly chunking produced a clean re-download: 27 pages, 2,057
records, zero duplicates.
</details>

## Cleaning

Coordinates are mostly sound. Of 1,244,341 rows, 928 (0.07%) fell outside
Brazil or sat at exactly 0,0, and were dropped rather than repaired — at that
share, a wrong repair costs more than a dropped row. A further 98 rows were not
dated 2025.

Trap identity is the triple `state | municipality_code | ovitrap_website_id`.
Website IDs are not guaranteed unique outside their municipality, and while it
makes no practical difference in the current data, assuming it nationally would
be unwise.

Traps with fewer than four readings are excluded: 21,189 of them, 22% of traps
but only 3% of readings.
