export type Tramo = { hasta: number; tipo: number };

export const TRAMOS_ESTATAL_2026: Tramo[] = [
  { hasta: 12_450, tipo: 0.095 },
  { hasta: 20_200, tipo: 0.12 },
  { hasta: 35_200, tipo: 0.15 },
  { hasta: 60_000, tipo: 0.185 },
  { hasta: 300_000, tipo: 0.225 },
  { hasta: Infinity, tipo: 0.245 },
];

export const MINIMO_PERSONAL = 5_550;

export function aplicarTramos(base: number, tramos: Tramo[]): number {
  if (base <= 0) return 0;
  let cuota = 0;
  let restante = base;
  let suelo = 0;
  for (const { hasta, tipo } of tramos) {
    const anchoTramo = hasta - suelo;
    const importeEnTramo = Math.min(restante, anchoTramo);
    cuota += importeEnTramo * tipo;
    restante -= importeEnTramo;
    suelo = hasta;
    if (restante <= 0) break;
  }
  return cuota;
}
