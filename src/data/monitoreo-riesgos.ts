// Dashboard de monitoreo de los riesgos (proceso 7.6).
// Sale del frontmatter de src/content/riesgos comparado con el registro del Plan de gestión de los riesgos
// (riesgos.ts). Los cálculos se hacen al compilar el sitio, igual que en monitoreo-recursos.ts.
import type { CollectionEntry } from 'astro:content';
import { FECHA_CORTE, SEMANAS } from './monitoreo-comunicaciones';
import { RIESGOS, puntaje, riesgoPorId, semaforo, type Semaforo } from './riesgos';
import { sumarDias } from './recursos';

export type Snapshot = CollectionEntry<'riesgos'>['data'];
export type Evaluacion = Snapshot['evaluaciones'][number];

export const finSemana = (semana: number) => sumarDias(SEMANAS[semana - 1].fecha, 6);
export const COLORES: Semaforo[] = ['rojo', 'amarillo', 'verde'];

export type KpiId = 'rojos' | 'exposicion' | 'revisados' | 'respuestas' | 'escalamiento';

export interface Kpi {
  id: KpiId;
  nombre: string;
  formato: 'pct' | 'conteo';
  metaTexto: string;
  formula: string;
  fuente: string;
}

export const KPIS: Kpi[] = [
  {
    id: 'rojos', nombre: 'Riesgos en rojo', formato: 'conteo', metaTexto: '0',
    formula: 'Riesgos con probabilidad × impacto de 15 o más en la última revisión', fuente: 'Registro de riesgos',
  },
  {
    id: 'exposicion', nombre: 'Exposición total', formato: 'conteo', metaTexto: 'no sube frente a la semana anterior',
    formula: 'Suma de probabilidad × impacto de todos los riesgos abiertos', fuente: 'Registro de riesgos',
  },
  {
    id: 'revisados', nombre: 'Riesgos revisados en el comité', formato: 'pct', metaTexto: '100 %',
    formula: 'Riesgos evaluados en la revisión ÷ riesgos del registro identificados a esa fecha', fuente: 'Acta del comité semanal',
  },
  {
    id: 'respuestas', nombre: 'Respuestas ejecutadas a tiempo', formato: 'pct', metaTexto: '≥ 90 %',
    formula: 'Respuestas que vencían a la fecha y se ejecutaron hasta su vencimiento ÷ respuestas que vencían', fuente: 'Plan de respuesta',
  },
  {
    id: 'escalamiento', nombre: 'Rojos escalados en 24 h', formato: 'pct', metaTexto: '100 %',
    formula: 'Riesgos en rojo escalados a la Gerencia en 24 horas o menos ÷ riesgos que pasaron a rojo', fuente: 'Registro de escalamientos',
  },
];

/** Fecha en que se identificó cada riesgo: su primera evaluación */
export const identificadoEn = (snapshots: Snapshot[], id: string) =>
  snapshots.find((s) => s.evaluaciones.some((e) => e.id === id))?.semana;

export function ultimoSnapshot(entradas: CollectionEntry<'riesgos'>[]) {
  const vigentes = entradas.filter((e) => SEMANAS[e.data.semana - 1].fecha <= FECHA_CORTE);
  return vigentes.sort((a, b) => b.data.semana - a.data.semana)[0];
}

export const colorDe = (e: Evaluacion) => semaforo(puntaje(e.probabilidad, e.impacto));
export const conteoColores = (s: Snapshot) =>
  Object.fromEntries(COLORES.map((c) => [c, s.evaluaciones.filter((e) => colorDe(e) === c).length])) as Record<Semaforo, number>;
export const exposicion = (s: Snapshot) => s.evaluaciones.reduce((n, e) => n + puntaje(e.probabilidad, e.impacto), 0);

const minutos = (a: string, b: string) => (Date.parse(b.replace(' ', 'T') + 'Z') - Date.parse(a.replace(' ', 'T') + 'Z')) / 60_000;

export function valoresKpi(snapshots: Snapshot[], s: Snapshot): Record<KpiId, number> {
  const hasta = finSemana(s.semana);
  const previos = snapshots.filter((x) => x.semana <= s.semana);
  // Riesgos del registro que ya habían aparecido en alguna revisión hasta esta semana
  const conocidos = new Set(previos.flatMap((x) => x.evaluaciones.map((e) => e.id)));
  const respuestas = previos.flatMap((x) => x.respuestas).filter((r) => r.vence <= hasta);
  const escalamientos = previos.flatMap((x) => x.escalamientos);
  return {
    rojos: conteoColores(s).rojo,
    exposicion: exposicion(s),
    revisados: (s.evaluaciones.length / conocidos.size) * 100,
    respuestas: respuestas.length ? (respuestas.filter((r) => r.ejecutada && r.ejecutada <= r.vence).length / respuestas.length) * 100 : 100,
    escalamiento: escalamientos.length
      ? (escalamientos.filter((e) => e.escalado && minutos(e.detectado, e.escalado) <= 24 * 60).length / escalamientos.length) * 100
      : 100,
  };
}

/** La exposición cumple si no sube frente a la revisión anterior */
export function cumple(id: KpiId, v: number, anterior: number | null) {
  switch (id) {
    case 'rojos': return v === 0;
    case 'exposicion': return anterior === null || v <= anterior;
    case 'revisados': return v >= 100;
    case 'respuestas': return v >= 90;
    case 'escalamiento': return v >= 100;
  }
}

export const formatoValor = (k: Kpi, v: number) =>
  k.formato === 'conteo' ? String(Math.round(v)) : `${(Math.round(v * 10) / 10).toLocaleString('es-ES')} %`;

/** Comprueba que la última revisión coincida con el registro del plan (riesgos.ts) */
export function verificarAlineacion(s: Snapshot) {
  const errores = RIESGOS.flatMap((r) => {
    const e = s.evaluaciones.find((x) => x.id === r.id);
    if (!e) return [`${r.id} no está evaluado en la semana ${s.semana}`];
    return e.probabilidad !== r.probabilidad || e.impacto !== r.impacto || e.estado !== r.estado
      ? [`${r.id} difiere entre semana-${s.semana}.md y riesgos.ts`]
      : [];
  });
  const sobrantes = s.evaluaciones.filter((e) => !riesgoPorId(e.id)).map((e) => `${e.id} no existe en el registro`);
  if (errores.length || sobrantes.length) {
    throw new Error(`Registro de riesgos desalineado: ${[...errores, ...sobrantes].join('; ')}`);
  }
}
