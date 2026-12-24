import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { terminalVelocityMs, impactEnergyJ, equivDropM } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.species.map(s => { const v = terminalVelocityMs(s.m_kg, s.a_m2, s.cd, data.rho); return { ...s, v, e: impactEnergyJ(s.m_kg, s.a_m2, s.cd, data.rho), d: equivDropM(v) }; });
fs.writeFileSync(path.join(root, 'results/results.csv'), ['species,mass_kg,vt_ms,equiv_drop_m,energy_j', ...rows.map(r => `"${r.name}",${r.m_kg},${r.v.toFixed(2)},${r.d.toFixed(2)},${r.e.toFixed(4)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Why a Squirrel Survives a Skyscraper Fall', '',
  `A splayed squirrel (0.5 kg) tops out at **${rows[2].v.toFixed(1)} m/s** (**${rows[2].e.toFixed(0)} J**), while a 75 kg human hits at **${rows[4].v.toFixed(1)} m/s** (**${rows[4].e.toFixed(0)} J**).`, '',
  '## What This Calculation Cannot Say',
  '- Ignores limb flexibility, landing surface hardness, and aerodynamic tumbling.', ''
].join('\n'));
console.log('Wrote squirrel fall results');
