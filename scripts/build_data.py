#!/usr/bin/env python3
"""Generate web/data/study.json for squirrel-terminal-velocity-survive-fall."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"

RAW_JSON = r"""{
  "meta": {
    "num": 412,
    "slug": "squirrel-terminal-velocity-survive-fall",
    "title": "Why a Squirrel Survives a Skyscraper Fall",
    "question": "Can you drop a squirrel from a 100-storey skyscraper and watch it casually run away?",
    "parent": "PowerLawAtlas",
    "section": "V",
    "section_name": "Wild animal, insect & biomechanical engineering",
    "places": [
      "GLOBAL",
      "US",
      "CA",
      "IN"
    ],
    "note": "Parameters from published literature, engineering standards, or exact math; scenario presets are illustrative."
  },
  "rho": 1.225,
  "species": [
    {
      "name": "Ant",
      "m_kg": 5e-06,
      "a_m2": 1.2e-05,
      "cd": 1.1
    },
    {
      "name": "Mouse",
      "m_kg": 0.025,
      "a_m2": 0.0025,
      "cd": 1.0
    },
    {
      "name": "Squirrel (splayed)",
      "m_kg": 0.5,
      "a_m2": 0.06,
      "cd": 1.25
    },
    {
      "name": "House cat",
      "m_kg": 4.2,
      "a_m2": 0.09,
      "cd": 1.0
    },
    {
      "name": "Human (belly-to-earth)",
      "m_kg": 75.0,
      "a_m2": 0.7,
      "cd": 0.72
    },
    {
      "name": "Horse",
      "m_kg": 500.0,
      "a_m2": 1.1,
      "cd": 0.8
    }
  ]
}"""


def main() -> None:
    data = json.loads(RAW_JSON)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
