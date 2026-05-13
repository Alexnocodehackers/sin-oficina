"use client";

import { useMemo, useState } from "react";
import { CCAA, type CCAACodigo } from "@/lib/ccaa";
import { calcularNetoAsalariado } from "@/lib/calcAsalariado";
import { calcularNetoAutonomo } from "@/lib/calcAutonomo";
import { facturacionParaNeto } from "@/lib/solver";

const fmtEUR = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const fmtEUR2 = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 2,
});

export default function HomePage() {
  const [bruto, setBruto] = useState(35_000);
  const [ccaa, setCcaa] = useState<CCAACodigo>("madrid");
  const [diasAno, setDiasAno] = useState(220);
  const [horasDia, setHorasDia] = useState(7);
  const [gastos, setGastos] = useState(3_600);

  const ccaaInfo = useMemo(() => CCAA.find((c) => c.codigo === ccaa)!, [ccaa]);

  const asalariado = useMemo(
    () => calcularNetoAsalariado({ bruto, ccaa }),
    [bruto, ccaa],
  );

  const facturacion = useMemo(
    () =>
      facturacionParaNeto({
        netoObjetivo: asalariado.neto,
        gastos,
        ccaa,
      }),
    [asalariado.neto, gastos, ccaa],
  );

  const autonomo = useMemo(
    () => calcularNetoAutonomo({ facturacion, gastos, ccaa }),
    [facturacion, gastos, ccaa],
  );

  const precioDia = diasAno > 0 ? facturacion / diasAno : 0;
  const precioHora =
    diasAno > 0 && horasDia > 0 ? facturacion / (diasAno * horasDia) : 0;

  return (
    <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10">
          <p className="text-sm font-medium tracking-wide text-indigo-600 uppercase">
            Sin Oficina
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            ¿Cuánto tienes que facturar como autónomo para ganar lo mismo?
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-600">
            Introduce tu salario bruto anual como empleado y descubre cuánto
            tienes que facturar al año (y por hora) para llegar al mismo neto
            siendo autónomo en España.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-5">
          <section className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">Tus datos</h2>
              <div className="mt-6 space-y-6">
                <Field label="Salario bruto anual (asalariado)">
                  <CurrencyInput value={bruto} onChange={setBruto} />
                </Field>

                <Field label="Comunidad autónoma">
                  <select
                    value={ccaa}
                    onChange={(e) => setCcaa(e.target.value as CCAACodigo)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  >
                    {CCAA.map((c) => (
                      <option key={c.codigo} value={c.codigo}>
                        {c.nombre}
                      </option>
                    ))}
                  </select>
                  {ccaaInfo.foral && (
                    <p className="mt-2 text-xs text-amber-700">
                      Régimen foral. Los cálculos aplican directamente los tramos
                      forales (sin sumar IRPF estatal). Aproximación orientativa.
                    </p>
                  )}
                </Field>

                <Field
                  label="Días trabajados al año"
                  hint={`${diasAno} días (asume ~1 mes de vacaciones)`}
                >
                  <input
                    type="range"
                    min={150}
                    max={280}
                    step={5}
                    value={diasAno}
                    onChange={(e) => setDiasAno(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </Field>

                <Field label="Horas por día" hint={`${horasDia} h/día`}>
                  <input
                    type="range"
                    min={4}
                    max={10}
                    step={0.5}
                    value={horasDia}
                    onChange={(e) => setHorasDia(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </Field>

                <Field
                  label="Gastos deducibles anuales"
                  hint="Gestoría, software, material, coworking…"
                >
                  <CurrencyInput value={gastos} onChange={setGastos} />
                </Field>
              </div>
            </div>
          </section>

          <section className="lg:col-span-3">
            <div className="space-y-6">
              <ResultCard
                tone="slate"
                label="Tu neto actual como asalariado"
                value={fmtEUR.format(asalariado.neto)}
                sub={
                  <Breakdown
                    items={[
                      { label: "Bruto", value: fmtEUR.format(asalariado.bruto) },
                      {
                        label: "− Seguridad Social (6,48%)",
                        value: `−${fmtEUR.format(asalariado.ss)}`,
                      },
                      {
                        label: "− IRPF estimado",
                        value: `−${fmtEUR.format(asalariado.irpf)}`,
                      },
                    ]}
                  />
                }
              />

              <ResultCard
                tone="indigo"
                label="Facturación anual necesaria como autónomo"
                value={fmtEUR.format(facturacion)}
                hint="Sin IVA"
                sub={
                  <Breakdown
                    items={[
                      {
                        label: "− Cuota autónomos (RETA)",
                        value: `−${fmtEUR.format(autonomo.cuotaReta)}`,
                      },
                      {
                        label: "− Gastos deducibles",
                        value: `−${fmtEUR.format(autonomo.gastos)}`,
                      },
                      {
                        label: "− IRPF estimado",
                        value: `−${fmtEUR.format(autonomo.irpf)}`,
                      },
                      {
                        label: "= Neto resultante",
                        value: fmtEUR.format(autonomo.neto),
                        emphasis: true,
                      },
                    ]}
                  />
                }
              />

              <div className="grid gap-6 sm:grid-cols-2">
                <ResultCard
                  tone="emerald"
                  label="Precio recomendado por día"
                  value={precioDia > 0 ? fmtEUR2.format(precioDia) : "—"}
                  hint={`${diasAno} días/año`}
                />
                <ResultCard
                  tone="emerald"
                  label="Precio recomendado por hora"
                  value={precioHora > 0 ? fmtEUR2.format(precioHora) : "—"}
                  hint={`${horasDia} h/día × ${diasAno} días`}
                />
              </div>

              <p className="text-xs leading-relaxed text-slate-500">
                Estimaciones orientativas con datos fiscales 2026. Asume perfil
                soltero/a sin hijos (mínimo personal 5.550 €), IRPF estatal +
                autonómico, y cuota RETA por tramos según rendimiento neto. La
                cuota real depende de la base de cotización elegida dentro de
                cada tramo. No es asesoramiento fiscal: consulta con tu gestoría.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label className="text-sm font-medium text-slate-700">{label}</label>
        {hint && <span className="text-xs text-slate-500">{hint}</span>}
      </div>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function CurrencyInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="relative">
      <input
        type="number"
        inputMode="numeric"
        min={0}
        step={100}
        value={Number.isFinite(value) ? value : 0}
        onChange={(e) => {
          const v = Number(e.target.value);
          onChange(Number.isFinite(v) ? Math.max(0, v) : 0);
        }}
        className="tabular w-full rounded-lg border border-slate-300 bg-white px-3 py-2 pr-8 text-right text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
      />
      <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400">
        €
      </span>
    </div>
  );
}

type Tone = "slate" | "indigo" | "emerald";

const toneClasses: Record<Tone, { card: string; label: string; value: string }> = {
  slate: {
    card: "bg-white border-slate-200",
    label: "text-slate-500",
    value: "text-slate-900",
  },
  indigo: {
    card: "bg-indigo-50 border-indigo-200",
    label: "text-indigo-700",
    value: "text-indigo-900",
  },
  emerald: {
    card: "bg-emerald-50 border-emerald-200",
    label: "text-emerald-700",
    value: "text-emerald-900",
  },
};

function ResultCard({
  tone,
  label,
  value,
  hint,
  sub,
}: {
  tone: Tone;
  label: string;
  value: string;
  hint?: string;
  sub?: React.ReactNode;
}) {
  const t = toneClasses[tone];
  return (
    <div className={`rounded-2xl border p-6 shadow-sm ${t.card}`}>
      <div className="flex items-baseline justify-between gap-3">
        <p className={`text-sm font-medium ${t.label}`}>{label}</p>
        {hint && <span className="text-xs text-slate-500">{hint}</span>}
      </div>
      <p className={`tabular mt-2 text-3xl font-bold sm:text-4xl ${t.value}`}>
        {value}
      </p>
      {sub && <div className="mt-4">{sub}</div>}
    </div>
  );
}

function Breakdown({
  items,
}: {
  items: { label: string; value: string; emphasis?: boolean }[];
}) {
  return (
    <dl className="divide-y divide-slate-200/70 border-t border-slate-200/70">
      {items.map((it) => (
        <div
          key={it.label}
          className="flex items-center justify-between py-2 text-sm"
        >
          <dt className={it.emphasis ? "font-semibold text-slate-900" : "text-slate-600"}>
            {it.label}
          </dt>
          <dd
            className={`tabular ${
              it.emphasis ? "font-semibold text-slate-900" : "text-slate-700"
            }`}
          >
            {it.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
