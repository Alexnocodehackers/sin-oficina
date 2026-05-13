import { calcularNetoAutonomo } from "./calcAutonomo";
import type { CCAACodigo } from "./ccaa";

/**
 * Busca la facturación anual (sin IVA) que produce el neto objetivo
 * para un autónomo, vía búsqueda binaria. La cuota RETA salta entre
 * tramos, así que no hay solución cerrada.
 */
export function facturacionParaNeto({
  netoObjetivo,
  gastos,
  ccaa,
}: {
  netoObjetivo: number;
  gastos: number;
  ccaa: CCAACodigo;
}): number {
  if (netoObjetivo <= 0) return 0;

  let low = netoObjetivo + gastos;
  let high = Math.max(netoObjetivo * 3, netoObjetivo + gastos + 10_000) + 50_000;

  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    const { neto } = calcularNetoAutonomo({ facturacion: mid, gastos, ccaa });
    if (neto < netoObjetivo) low = mid;
    else high = mid;
    if (high - low < 0.5) break;
  }
  return (low + high) / 2;
}
