import { calcularNetoAsalariado } from "../lib/calcAsalariado";
import { calcularNetoAutonomo } from "../lib/calcAutonomo";
import { facturacionParaNeto } from "../lib/solver";
import type { CCAACodigo } from "../lib/ccaa";

const fmt = (n: number) =>
  new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

function run(label: string, bruto: number, ccaa: CCAACodigo, dias: number, horas: number, gastos: number) {
  const a = calcularNetoAsalariado({ bruto, ccaa });
  const fact = facturacionParaNeto({ netoObjetivo: a.neto, gastos, ccaa });
  const au = calcularNetoAutonomo({ facturacion: fact, gastos, ccaa });
  console.log(`\n=== ${label} ===`);
  console.log(`Asalariado: bruto=${fmt(bruto)} → SS=${fmt(a.ss)} IRPF=${fmt(a.irpf)} neto=${fmt(a.neto)}`);
  console.log(`Autónomo:   facturación=${fmt(fact)} cuotaRETA=${fmt(au.cuotaReta)} gastos=${fmt(gastos)} IRPF=${fmt(au.irpf)} neto=${fmt(au.neto)}`);
  console.log(`Δ neto:     ${fmt(au.neto - a.neto)} (objetivo: ≈0)`);
  console.log(`€/día:      ${fmt(fact / dias)}`);
  console.log(`€/hora:     ${fmt(fact / (dias * horas))}`);
}

run("Caso 1: 30k Madrid 220d 7h 3.6k gastos", 30_000, "madrid", 220, 7, 3_600);
run("Caso 2: 60k Cataluña 200d 8h 6k gastos", 60_000, "cataluna", 200, 8, 6_000);
run("Caso 3a: 40k Madrid", 40_000, "madrid", 220, 7, 3_600);
run("Caso 3b: 40k Cataluña", 40_000, "cataluna", 220, 7, 3_600);
run("Edge: bruto=0", 0, "madrid", 220, 7, 3_600);
