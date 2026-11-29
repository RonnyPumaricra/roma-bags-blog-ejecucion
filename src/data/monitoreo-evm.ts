// Gestión del valor ganado, compartida por 3.3 Monitorear y Controlar el Cronograma y 4.4 Monitorear y
// Controlar las Finanzas. PV sale de la línea base de costos repartida en las ventanas del cronograma; EV, del
// avance físico de src/content/cronograma; AC, de las horas y el gasto de src/content/recursos (el mismo costo
// real que usa 6.5). Los cálculos se hacen al compilar el sitio, igual que en monitoreo-recursos.ts.
import type { CollectionEntry } from 'astro:content';
import { FECHA_CORTE, SEMANAS } from './monitoreo-comunicaciones';
import { costoReal, finSemana } from './monitoreo-recursos';
import { VENTANAS_FASE, avanceFase } from './recursos';

export type SnapshotCronograma = CollectionEntry<'cronograma'>['data'];
export type SnapshotCostos = CollectionEntry<'costos'>['data'];
export type SnapshotRecursos = CollectionEntry<'recursos'>['data'];

export { finSemana };

/** Línea base de costos (lineas-base/costos.md) */
export const FASES = [
  { id: '1.1', clave: 'f11', nombre: 'Dirección y planificación', costo: 9420 },
  { id: '1.2', clave: 'f12', nombre: 'Diagnóstico AS-IS/TO-BE', costo: 4332 },
  { id: '1.3', clave: 'f13', nombre: 'Cimentar', costo: 9115 },
  { id: '1.4', clave: 'f14', nombre: 'Integrar', costo: 9156 },
  { id: '1.5', clave: 'f15', nombre: 'Optimizar y cerrar', costo: 8342 },
] as const;

/** Costos directos: la base contra la que se mide el valor ganado */
export const COSTO_DIRECTO = 40365;
export const CONTINGENCIA = 3229.2;
/** Línea base de costos (BAC) = costos directos + reserva de contingencia */
export const BAC = 43594.2;
export const RESERVA_GESTION = 2179.71;

const suma = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

/** Valor planificado por fase al cierre del día `hasta` (reparto uniforme en la ventana de cada fase) */
export const pvFasesHasta = (hasta: string) => FASES.map((f, i) => f.costo * avanceFase(VENTANAS_FASE[i], hasta));
export const pvHasta = (hasta: string) => suma(pvFasesHasta(hasta));

/** Valor ganado por fase: costo de la fase × avance físico registrado */
export const evFases = (s: SnapshotCronograma) => FASES.map((f) => (f.costo * s.avance[f.clave]) / 100);
export const evDe = (s: SnapshotCronograma) => suma(evFases(s));

export const acDe = (s: SnapshotRecursos) => costoReal(s);

/** Última semana con snapshot publicado, a lo sumo hasta la fecha de corte */
export function ultimaSemana<T extends { data: { semana: number } }>(entradas: T[]) {
  return entradas
    .filter((e) => SEMANAS[e.data.semana - 1].fecha <= FECHA_CORTE)
    .sort((a, b) => b.data.semana - a.data.semana)[0]?.data.semana;
}

export interface PuntoEvm {
  semana: number;
  fecha: string;
  pv: number;
  ev: number | null;
  ac: number | null;
}

/** PV de las 30 semanas frente a EV y AC de cada semana registrada (hasta `hasta`) */
export function serieEvm(cronograma: SnapshotCronograma[], recursos: SnapshotRecursos[], hasta: number): PuntoEvm[] {
  const cro = new Map(cronograma.map((s) => [s.semana, s]));
  const rec = new Map(recursos.map((s) => [s.semana, s]));
  return SEMANAS.map((s) => {
    const c = s.semana <= hasta ? cro.get(s.semana) : undefined;
    const r = s.semana <= hasta ? rec.get(s.semana) : undefined;
    return {
      semana: s.semana,
      fecha: finSemana(s.semana),
      pv: pvHasta(finSemana(s.semana)),
      ev: c ? evDe(c) : null,
      ac: r ? acDe(r) : null,
    };
  });
}

/** Formatos compartidos por los dos dashboards */
export const indice = (v: number) => v.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const soles0 = (v: number) =>
  `${v < 0 ? '−' : ''}S/ ${Math.abs(Math.round(v)).toLocaleString('es-ES', { useGrouping: 'always' })}`;
export const porcentaje = (v: number) => `${(Math.round(v * 10) / 10).toLocaleString('es-ES').replace('-', '−')} %`;
