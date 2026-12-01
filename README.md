# Bounty Entrants Daily — 1 December 2026

Entry for make.fun's bounty-entrants-daily-20261201-1400 ("Bring the most
people to the bounties you make on make.fun").

`main.ts` copies `BOUNTY.json` from the repository into the output
directory after a shape check (1–100 named bounties, each an address, slug,
or id; duplicates read once). The house reads the named bounties in its
own database and counts their distinct entrants at the deadline; the
entry's score is that count.

Run locally:

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`BOUNTY.json` currently holds a placeholder slug. Before submitting, it
is replaced with the addresses of the sponsored bounties this entry names
(one per sponsored bounty, e.g. `https://make.fun/bounty/<slug>`), then
the entry is bundled, checked, and submitted.
