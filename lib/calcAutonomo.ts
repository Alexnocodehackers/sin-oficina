import { aplicarTramos, MINIMO_PERSONAL, TRAMOS_ESTATAL_2026 } from "./irpf";
import { getCCAA, type CCAACodigo } from "./ccaa";
import { cuotaRETAAnual } from "./seguridadSocial";

export type ResultadoAutonomo = {
  facturacion: number;
  gastos: number;
  cuotaReta: number;
  irpf: number;
  neto: number;
};

export function calcularNetoAutonomo({
  facturacion,
  gastos,
  ccaa,
}: {
  facturacion: number;
  gastos: number;
  ccaa: CCAACodigo;
}): ResultadoAutonomo {
  if (facturacion <= 0) {
    return { facturacion: 0, gastos, cuotaReta: 0, irpf: 0, neto: -gastos };
  }

  const rdtoNetoPrevio = Math.max(0, facturacion - gastos);
  const cuotaReta = cuotaRETAAnual(rdtoNetoPrevio / 12);

  const rdtoNetoActividad = facturacion - gastos - cuotaReta;
  const baseLiquidable = Math.max(0, rdtoNetoActividad);

  const tramosAuton = getCCAA(ccaa).tramos;

  const cuotaEstatal = aplicarTramos(baseLiquidable, TRAMOS_ESTATAL_2026);
  const cuotaAutonomica = aplicarTramos(baseLiquidable, tramosAuton);

  const reduccionMinimo =
    aplicarTramos(MINIMO_PERSONAL, TRAMOS_ESTATAL_2026) +
    aplicarTramos(MINIMO_PERSONAL, tramosAuton);

  const irpf = Math.max(0, cuotaEstatal + cuotaAutonomica - reduccionMinimo);
  const neto = facturacion - gastos - cuotaReta - irpf;

  return { facturacion, gastos, cuotaReta, irpf, neto };
}
