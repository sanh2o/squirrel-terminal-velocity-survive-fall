# Why a Squirrel Survives a Skyscraper Fall

> **Can you drop a squirrel from a 100-storey skyscraper and watch it casually run away?**

Yes — air drag caps a 0.5 kg splayed squirrel at ~10.3 m/s (37 km/h), just 26 J of impact energy! A 75 kg human hits at ~54 m/s (195 km/h) with 110,000 J (4,200× higher!).

- **Live interactive site:** [https://sanh2o.github.io/squirrel-terminal-velocity-survive-fall/](https://sanh2o.github.io/squirrel-terminal-velocity-survive-fall/)
- **Study ID:** Tier 3 `#412` · Wild animal, insect & biomechanical engineering · Parent: `PowerLawAtlas`
- **Coverage:** GLOBAL, US, CA, IN

## Practical takeaway

- Square-cube scaling explains why ant bridges hold hundreds of times body weight, why elephants can't jump, and why bigger drones drain batteries faster.
- Note: for a squirrel to starve in a fall, you'd need to drop it from roughly 8,000+ km up (where air doesn't even exist yet!).

## Reproduce locally

```bash
python3 scripts/build_data.py
node --test tests/model.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

Generated numbers and commentary are written deterministically to [`results/RESULTS.md`](results/RESULTS.md) and [`results/results.csv`](results/results.csv). Zero LLM calls run in this pipeline.

## What this calculation cannot say

- Assumes steady sea-level air density and fixed splayed posture; ignores landing surface softness, limb cushioning, and tumble dynamics.

## License

MIT License — see [`LICENSE`](LICENSE).
