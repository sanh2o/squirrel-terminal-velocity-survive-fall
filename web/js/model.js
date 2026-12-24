export function terminalVelocityMs(massKg, areaM2, cd = 1.0, rho = 1.225) {
  return Math.sqrt((2 * Math.max(1e-7, massKg) * 9.81) / (Math.max(0.05, rho) * Math.max(0.1, cd) * Math.max(1e-7, areaM2)));
}
export function impactEnergyJ(massKg, areaM2, cd = 1.0, rho = 1.225) {
  const v = terminalVelocityMs(massKg, areaM2, cd, rho);
  return 0.5 * massKg * v * v;
}
export function equivDropM(vMs) {
  return (vMs * vMs) / (2 * 9.81);
}
