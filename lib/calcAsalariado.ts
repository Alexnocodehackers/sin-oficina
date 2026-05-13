import { aplicarTramos, MINIMO_PERSONAL, TRAMOS_ESTATAL_2026 } from "./irpf";
import { getCCAA, type CCAACodigo } from "./ccaa";
import { SS_EMPLEADO_PCT } from "./seguridadSocial";

const GASTOS_DEDUCIBLES_TRABAJO = 2_000;

export type ResultadoAsalariado = {
  bruto: number;
  ss: number;
  irpf: number;
  neto: number;
};

export function calcularNetoAsalariado({
  bruto,
  ccaa,
}: {
  bruto: number;
  ccaa: CCAACodigo;
}): ResultadoAsalariado {
  if (bruto <= 0) return { bruto: 0, ss: 0, irpf: 0, neto: 0 };

  const ss = bruto * SS_EMPLEADO_PCT;
  const rdtoNetoTrabajo = Math.max(0, bruto - ss - GASTOS_DEDUCIBLES_TRABAJO);
  const baseLiquidable = rdtoNetoTrabajo;

  const tramosAuton = getCCAA(ccaa).tramos;

  const cuotaEstatal = aplicarTramos(baseLiquidable, TRAMOS_ESTATAL_2026);
  const cuotaAutonomica = aplicarTramos(baseLiquidable, tramosAuton);

  const reduccionMinimo =
    aplicarTramos(MINIMO_PERSONAL, TRAMOS_ESTATAL_2026) +
    aplicarTramos(MINIMO_PERSONAL, tramosAuton);

  const irpf = Math.max(0, cuotaEstatal + cuotaAutonomica - reduccionMinimo);
  const neto = bruto - ss - irpf;

  return { bruto, ss, irpf, neto };
}
