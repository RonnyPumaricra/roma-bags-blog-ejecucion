// Dashboard de monitoreo y control de los recursos (proceso 6.5).
// Todo sale del frontmatter de src/content/recursos comparado con la línea base de recursos (rbs.ts) y el
// cronograma (recursos.ts). Los cálculos se hacen al compilar el sitio, igual que en monitoreo-alcance.ts.
import type { CollectionEntry } from 'astro:content';
import { FECHA_CORTE, SEMANAS } from './monitoreo-comunicaciones';
import { ROLES } from './rbs';
import { ASIGNACIONES_FISICAS, CLAVES_ROL, gastoPlanHasta, horasPlanHasta, sumarDias } from './recursos';

export type Snapshot = CollectionEntry<'recursos'>['data'];
export type Incidente = Snapshot['incidentes'][number];

/** Último día de la semana de un snapshot (domingo) */
export const finSemana = (semana: number) => sumarDias(SEMANAS[semana - 1].fecha, 6);

export type KpiId = 'utilizacion' | 'disponibilidad' | 'variacionCosto' | 'incidentesCriticos' | 'cambiosResueltos';

export interface Kpi {
  id: KpiId;
  nombre: string;
  formato: 'pct' | 'conteo';
  metaTexto: string;
  cumple: (v: number) => boolean;
  formula: string;
  fuente: string;
}

export const KPIS: Kpi[] = [
  {
    id: 'utilizacion', nombre: 'Utilización del equipo', formato: 'pct', metaTexto: '90 – 110 %', cumple: (v) => v >= 90 && v <= 110,
    formula: 'Horas reales acumuladas del equipo consultor ÷ horas planificadas a la fecha', fuente: 'Hojas de horas y matriz de costos',
  },
  {
    id: 'disponibilidad', nombre: 'Recursos físicos disponibles a tiempo', formato: 'pct', metaTexto: '≥ 95 %', cumple: (v) => v >= 95,
    formula: 'Recursos R2–R5 requeridos a la fecha y disponibles ÷ recursos requeridos a la fecha', fuente: 'Asignaciones de recursos físicos (6.3)',
  },
  {
    id: 'variacionCosto', nombre: 'Variación de costo de recursos', formato: 'pct', metaTexto: '± 5 %', cumple: (v) => Math.abs(v) <= 5,
    formula: '(Costo real − costo planificado) ÷ costo planificado; costo = horas × tarifa + gasto en recursos adquiridos', fuente: 'Línea base de costos',
  },
  {
    id: 'incidentesCriticos', nombre: 'Incidentes críticos abiertos', formato: 'conteo', metaTexto: '0', cumple: (v) => v === 0,
    formula: 'Incidentes de recursos de severidad alta sin fecha de cierre', fuente: 'Registro de incidentes',
  },
  {
    id: 'cambiosResueltos', nombre: 'Solicitudes de cambio resueltas', formato: 'pct', metaTexto: '≥ 90 %', cumple: (v) => v >= 90,
    formula: 'Solicitudes de cambio de recursos resueltas ÷ solicitadas', fuente: 'Registro de cambios',
  },
];

/** Última semana con snapshot publicado, a lo sumo hasta la fecha de corte */
export function ultimoSnapshot(snapshots: CollectionEntry<'recursos'>[]) {
  const vigentes = snapshots.filter((s) => SEMANAS[s.data.semana - 1].fecha <= FECHA_CORTE);
  return vigentes.sort((a, b) => b.data.semana - a.data.semana)[0];
}

const suma = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
export const horasReales = (s: Snapshot) => CLAVES_ROL.map((c) => s.horasReales[c]);
const costoHoras = (horas: number[]) => suma(horas.map((h, i) => h * ROLES[i].tarifa));

/** Costo real acumulado: horas × tarifa + gasto en recursos adquiridos. Es el AC del valor ganado (4.4) */
export const costoReal = (s: Snapshot) => costoHoras(horasReales(s)) + s.gastoReal;

/** Recursos físicos requeridos al cierre de la semana */
export const requeridosHasta = (hasta: string) => ASIGNACIONES_FISICAS.filter((a) => a.disponibleDesde <= hasta);

/** Incidentes registrados hasta el snapshot `s`, con el estado a su fecha */
export function incidentesHasta(snapshots: Snapshot[], s: Snapshot) {
  const corte = finSemana(s.semana);
  return snapshots
    .filter((x) => x.semana <= s.semana)
    .flatMap((x) => x.incidentes)
    .map((i) => ({ ...i, abierto: !i.cerrado || i.cerrado > corte }));
}

export function valoresKpi(snapshots: Snapshot[], s: Snapshot): Record<KpiId, number> {
  const hasta = finSemana(s.semana);
  const plan = horasPlanHasta(hasta);
  const real = horasReales(s);
  const costoPlan = costoHoras(plan) + gastoPlanHasta(hasta);
  const requeridos = requeridosHasta(hasta).length;
  return {
    utilizacion: (suma(real) / suma(plan)) * 100,
    disponibilidad: ((requeridos - s.recursosRetrasados.length) / requeridos) * 100,
    variacionCosto: ((costoReal(s) - costoPlan) / costoPlan) * 100,
    incidentesCriticos: incidentesHasta(snapshots, s).filter((i) => i.abierto && i.severidad === 'alta').length,
    cambiosResueltos: s.cambiosSolicitados ? (s.cambiosResueltos / s.cambiosSolicitados) * 100 : 100,
  };
}

export const formatoValor = (kpi: Kpi, v: number) =>
  kpi.formato === 'conteo' ? String(v) : `${(Math.round(v * 10) / 10).toLocaleString('es-ES')} %`;

export interface PuntoHoras {
  semana: number;
  fecha: string;
  planificado: number;
  real: number | null;
}

/** Horas acumuladas del equipo: plan a lo largo de las 30 semanas frente a lo real de cada snapshot */
export function serieHoras(snapshots: Snapshot[]): PuntoHoras[] {
  const porSemana = new Map(snapshots.map((s) => [s.semana, s]));
  return SEMANAS.map((s) => {
    const snap = porSemana.get(s.semana);
    return {
      semana: s.semana,
      fecha: s.fecha,
      planificado: Math.round(suma(horasPlanHasta(finSemana(s.semana)))),
      real: snap ? suma(horasReales(snap)) : null,
    };
  });
}

/** Brecha por rol en el último snapshot: información de desempeño del trabajo */
export const brechaPorRol = (s: Snapshot) => {
  const plan = horasPlanHasta(finSemana(s.semana));
  return ROLES.map((r, i) => {
    const real = s.horasReales[CLAVES_ROL[i]];
    return { rol: r.nombre, plan: Math.round(plan[i]), real, uso: (real / plan[i]) * 100 };
  });
};
