export const SS_EMPLEADO_PCT = 0.0648;

type TramoRETA = { hastaMensual: number; cuotaMensual: number };

const TRAMOS_RETA_2026: TramoRETA[] = [
  { hastaMensual: 670, cuotaMensual: 200 },
  { hastaMensual: 900, cuotaMensual: 220 },
  { hastaMensual: 1_166.7, cuotaMensual: 260 },
  { hastaMensual: 1_300, cuotaMensual: 291 },
  { hastaMensual: 1_500, cuotaMensual: 294 },
  { hastaMensual: 1_700, cuotaMensual: 294 },
  { hastaMensual: 1_850, cuotaMensual: 350 },
  { hastaMensual: 2_030, cuotaMensual: 370 },
  { hastaMensual: 2_330, cuotaMensual: 390 },
  { hastaMensual: 2_760, cuotaMensual: 415 },
  { hastaMensual: 3_190, cuotaMensual: 440 },
  { hastaMensual: 3_620, cuotaMensual: 465 },
  { hastaMensual: 4_050, cuotaMensual: 490 },
  { hastaMensual: 6_000, cuotaMensual: 530 },
  { hastaMensual: Infinity, cuotaMensual: 590 },
];

/**
 * Cuota mensual RETA según el rendimiento neto mensual previsto.
 * El rendimiento neto mensual se calcula como rdto_neto_anual / 12,
 * donde rdto_neto_anual = facturación − gastos deducibles (sin restar aún la cuota).
 */
export function cuotaRETAMensual(rendimientoNetoMensual: number): number {
  const base = Math.max(0, rendimientoNetoMensual);
  for (const tramo of TRAMOS_RETA_2026) {
    if (base <= tramo.hastaMensual) return tramo.cuotaMensual;
  }
  return TRAMOS_RETA_2026[TRAMOS_RETA_2026.length - 1].cuotaMensual;
}

export function cuotaRETAAnual(rendimientoNetoMensual: number): number {
  return cuotaRETAMensual(rendimientoNetoMensual) * 12;
}
