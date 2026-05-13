import type { Tramo } from "./irpf";

export type CCAACodigo =
  | "andalucia"
  | "aragon"
  | "asturias"
  | "baleares"
  | "canarias"
  | "cantabria"
  | "castilla_la_mancha"
  | "castilla_leon"
  | "cataluna"
  | "extremadura"
  | "galicia"
  | "la_rioja"
  | "madrid"
  | "murcia"
  | "navarra"
  | "pais_vasco"
  | "valencia";

export type CCAAInfo = {
  codigo: CCAACodigo;
  nombre: string;
  tramos: Tramo[];
  /** true para Navarra y País Vasco (régimen foral, no aplican tramos estatales). */
  foral?: boolean;
};

export const CCAA: CCAAInfo[] = [
  {
    codigo: "andalucia",
    nombre: "Andalucía",
    tramos: [
      { hasta: 13_000, tipo: 0.095 },
      { hasta: 21_000, tipo: 0.12 },
      { hasta: 35_200, tipo: 0.15 },
      { hasta: 60_000, tipo: 0.185 },
      { hasta: Infinity, tipo: 0.225 },
    ],
  },
  {
    codigo: "aragon",
    nombre: "Aragón",
    tramos: [
      { hasta: 13_972, tipo: 0.095 },
      { hasta: 21_521, tipo: 0.12 },
      { hasta: 36_481, tipo: 0.15 },
      { hasta: 60_000, tipo: 0.185 },
      { hasta: 80_000, tipo: 0.22 },
      { hasta: 100_000, tipo: 0.225 },
      { hasta: 130_000, tipo: 0.235 },
      { hasta: Infinity, tipo: 0.25 },
    ],
  },
  {
    codigo: "asturias",
    nombre: "Asturias",
    tramos: [
      { hasta: 12_450, tipo: 0.10 },
      { hasta: 17_707, tipo: 0.12 },
      { hasta: 33_007, tipo: 0.14 },
      { hasta: 53_407, tipo: 0.185 },
      { hasta: 70_000, tipo: 0.215 },
      { hasta: 90_000, tipo: 0.225 },
      { hasta: 175_000, tipo: 0.25 },
      { hasta: Infinity, tipo: 0.255 },
    ],
  },
  {
    codigo: "baleares",
    nombre: "Islas Baleares",
    tramos: [
      { hasta: 10_000, tipo: 0.09 },
      { hasta: 18_000, tipo: 0.1175 },
      { hasta: 30_000, tipo: 0.1475 },
      { hasta: 48_000, tipo: 0.1775 },
      { hasta: 70_000, tipo: 0.1975 },
      { hasta: 90_000, tipo: 0.2275 },
      { hasta: 120_000, tipo: 0.2375 },
      { hasta: 175_000, tipo: 0.2475 },
      { hasta: Infinity, tipo: 0.2525 },
    ],
  },
  {
    codigo: "canarias",
    nombre: "Canarias",
    tramos: [
      { hasta: 12_450, tipo: 0.09 },
      { hasta: 17_707, tipo: 0.115 },
      { hasta: 33_007, tipo: 0.14 },
      { hasta: 53_407, tipo: 0.185 },
      { hasta: 90_000, tipo: 0.235 },
      { hasta: 120_000, tipo: 0.25 },
      { hasta: Infinity, tipo: 0.26 },
    ],
  },
  {
    codigo: "cantabria",
    nombre: "Cantabria",
    tramos: [
      { hasta: 13_000, tipo: 0.085 },
      { hasta: 21_000, tipo: 0.11 },
      { hasta: 35_200, tipo: 0.145 },
      { hasta: 60_000, tipo: 0.18 },
      { hasta: 90_000, tipo: 0.225 },
      { hasta: Infinity, tipo: 0.245 },
    ],
  },
  {
    codigo: "castilla_la_mancha",
    nombre: "Castilla-La Mancha",
    tramos: [
      { hasta: 12_450, tipo: 0.095 },
      { hasta: 20_200, tipo: 0.12 },
      { hasta: 35_200, tipo: 0.15 },
      { hasta: 60_000, tipo: 0.185 },
      { hasta: Infinity, tipo: 0.225 },
    ],
  },
  {
    codigo: "castilla_leon",
    nombre: "Castilla y León",
    tramos: [
      { hasta: 12_450, tipo: 0.09 },
      { hasta: 20_200, tipo: 0.12 },
      { hasta: 35_200, tipo: 0.14 },
      { hasta: 53_407, tipo: 0.185 },
      { hasta: Infinity, tipo: 0.215 },
    ],
  },
  {
    codigo: "cataluna",
    nombre: "Cataluña",
    tramos: [
      { hasta: 12_450, tipo: 0.105 },
      { hasta: 17_707, tipo: 0.12 },
      { hasta: 21_000, tipo: 0.14 },
      { hasta: 33_007, tipo: 0.15 },
      { hasta: 53_407, tipo: 0.188 },
      { hasta: 90_000, tipo: 0.215 },
      { hasta: 120_000, tipo: 0.235 },
      { hasta: 175_000, tipo: 0.245 },
      { hasta: Infinity, tipo: 0.255 },
    ],
  },
  {
    codigo: "extremadura",
    nombre: "Extremadura",
    tramos: [
      { hasta: 12_450, tipo: 0.08 },
      { hasta: 20_200, tipo: 0.10 },
      { hasta: 24_200, tipo: 0.16 },
      { hasta: 35_200, tipo: 0.175 },
      { hasta: 60_000, tipo: 0.21 },
      { hasta: 80_200, tipo: 0.235 },
      { hasta: 99_200, tipo: 0.24 },
      { hasta: 120_200, tipo: 0.245 },
      { hasta: Infinity, tipo: 0.25 },
    ],
  },
  {
    codigo: "galicia",
    nombre: "Galicia",
    tramos: [
      { hasta: 12_985, tipo: 0.09 },
      { hasta: 21_068, tipo: 0.1165 },
      { hasta: 35_200, tipo: 0.149 },
      { hasta: 60_000, tipo: 0.184 },
      { hasta: Infinity, tipo: 0.225 },
    ],
  },
  {
    codigo: "la_rioja",
    nombre: "La Rioja",
    tramos: [
      { hasta: 12_450, tipo: 0.08 },
      { hasta: 20_200, tipo: 0.106 },
      { hasta: 35_200, tipo: 0.136 },
      { hasta: 50_000, tipo: 0.176 },
      { hasta: 60_000, tipo: 0.185 },
      { hasta: 120_000, tipo: 0.245 },
      { hasta: Infinity, tipo: 0.27 },
    ],
  },
  {
    codigo: "madrid",
    nombre: "Comunidad de Madrid",
    tramos: [
      { hasta: 13_362, tipo: 0.085 },
      { hasta: 19_004, tipo: 0.107 },
      { hasta: 35_426, tipo: 0.128 },
      { hasta: 57_320, tipo: 0.174 },
      { hasta: Infinity, tipo: 0.205 },
    ],
  },
  {
    codigo: "murcia",
    nombre: "Región de Murcia",
    tramos: [
      { hasta: 12_450, tipo: 0.095 },
      { hasta: 20_200, tipo: 0.118 },
      { hasta: 34_000, tipo: 0.145 },
      { hasta: 60_000, tipo: 0.178 },
      { hasta: Infinity, tipo: 0.225 },
    ],
  },
  {
    codigo: "navarra",
    nombre: "Navarra (régimen foral)",
    foral: true,
    tramos: [
      { hasta: 4_458, tipo: 0.13 },
      { hasta: 10_030, tipo: 0.22 },
      { hasta: 21_175, tipo: 0.25 },
      { hasta: 35_663, tipo: 0.28 },
      { hasta: 51_265, tipo: 0.355 },
      { hasta: 66_868, tipo: 0.40 },
      { hasta: 89_158, tipo: 0.42 },
      { hasta: 124_822, tipo: 0.445 },
      { hasta: 200_716, tipo: 0.47 },
      { hasta: 300_000, tipo: 0.49 },
      { hasta: Infinity, tipo: 0.52 },
    ],
  },
  {
    codigo: "pais_vasco",
    nombre: "País Vasco (régimen foral)",
    foral: true,
    tramos: [
      { hasta: 17_140, tipo: 0.23 },
      { hasta: 34_280, tipo: 0.28 },
      { hasta: 51_420, tipo: 0.35 },
      { hasta: 68_560, tipo: 0.40 },
      { hasta: 97_650, tipo: 0.45 },
      { hasta: 137_350, tipo: 0.46 },
      { hasta: 206_030, tipo: 0.47 },
      { hasta: Infinity, tipo: 0.49 },
    ],
  },
  {
    codigo: "valencia",
    nombre: "Comunidad Valenciana",
    tramos: [
      { hasta: 12_000, tipo: 0.09 },
      { hasta: 22_000, tipo: 0.12 },
      { hasta: 32_000, tipo: 0.15 },
      { hasta: 42_000, tipo: 0.175 },
      { hasta: 52_000, tipo: 0.20 },
      { hasta: 65_000, tipo: 0.235 },
      { hasta: 80_000, tipo: 0.25 },
      { hasta: 120_000, tipo: 0.275 },
      { hasta: 175_000, tipo: 0.285 },
      { hasta: Infinity, tipo: 0.295 },
    ],
  },
];

export function getCCAA(codigo: CCAACodigo): CCAAInfo {
  const ccaa = CCAA.find((c) => c.codigo === codigo);
  if (!ccaa) throw new Error(`CCAA desconocida: ${codigo}`);
  return ccaa;
}
