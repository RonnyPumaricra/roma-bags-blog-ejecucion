// Dashboard de monitoreo y control del cronograma (proceso 3.3).
// Compara el avance físico de src/content/cronograma con la línea base del cronograma (lineas-base/cronograma.md)
// mediante el valor ganado de monitoreo-evm.ts. Las actividades terminadas salen de src/content/alcance.
import { FASES, evDe, finSemana, pvHasta, type SnapshotCronograma } from './monitoreo-evm';
import { FIN_PROYECTO, VENTANAS_FASE, avanceFase } from './recursos';

/** Hitos de la línea base del cronograma */
export const HITOS = [
  { id: '1.1.2', nombre: 'Aprobar y firmar el acta de constitución', plan: '2026-09-25' },
  { id: '1.3.24', nombre: 'Gate 1 · Aprobación Cimentar', plan: '2026-11-17' },
  { id: '1.4.28', nombre: 'Certificado de cero defectos críticos abiertos', plan: '2027-03-05' },
  { id: '1.4.29', nombre: 'Gate 2 · Aprobación Integrar', plan: '2027-03-08' },
  { id: '1.5.12', nombre: 'Despliegue final y salida en vivo de Odoo', plan: '2027-03-31' },
  { id: '1.5.21', nombre: 'Gate 3 · Acta de conformidad y cierre', plan: '2027-04-21' },
  { id: '1.5.23', nombre: 'Archivo administrativo y fin del proyecto', plan: '2027-04-26' },
];

const DIA = 86_400_000;
const ms = (f: string) => Date.parse(`${f}T00:00:00Z`);
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

/** Suma `n` días hábiles (lunes a viernes) a una fecha */
export function sumarHabiles(fecha: string, n: number) {
  let t = ms(fecha);
  for (let i = 0; i < n; ) {
    t += DIA;
    const d = new Date(t).getUTCDay();
    if (d !== 0 && d !== 6) i++;
  }
  return iso(t);
}

/** Días hábiles entre dos fechas (positivo si `b` es posterior a `a`) */
export function habilesEntre(a: string, b: string) {
  const signo = b >= a ? 1 : -1;
  const [desde, hasta] = signo > 0 ? [a, b] : [b, a];
  let n = 0;
  for (let t = ms(desde) + DIA; t <= ms(hasta); t += DIA) {
    const d = new Date(t).getUTCDay();
    if (d !== 0 && d !== 6) n++;
  }
  return signo * n;
}

export type KpiId = 'spi' | 'sv' | 'hitosATiempo' | 'actividadesATiempo' | 'finPronosticado' | 'cambiosResueltos';

export interface Kpi {
  id: KpiId;
  nombre: string;
  metaTexto: string;
  formula: string;
  fuente: string;
}

export const KPIS: Kpi[] = [
  {
    id: 'spi', nombre: 'Índice de desempeño del cronograma (SPI)', metaTexto: '≥ 0,95',
    formula: 'EV ÷ PV. EV = Σ costo de la fase × avance físico; PV = costo de la fase repartido en su ventana del cronograma',
    fuente: 'Avance físico semanal y línea base de costos',
  },
  {
    id: 'sv', nombre: 'Variación del cronograma (SV)', metaTexto: '≥ −5 % del PV',
    formula: 'EV − PV, en soles; negativo indica atraso', fuente: 'Avance físico semanal y línea base de costos',
  },
  {
    id: 'hitosATiempo', nombre: 'Hitos alcanzados a tiempo', metaTexto: '100 %',
    formula: 'Hitos alcanzados en o antes de su fecha ÷ hitos cuya fecha de la línea base ya pasó', fuente: 'Hitos de la línea base del cronograma',
  },
  {
    id: 'actividadesATiempo', nombre: 'Actividades terminadas a tiempo', metaTexto: '≥ 90 %',
    formula: 'Actividades terminadas en o antes de su fecha de fin ÷ actividades terminadas', fuente: 'Act.md y snapshot de alcance',
  },
  {
    id: 'finPronosticado', nombre: 'Fin pronosticado del proyecto', metaTexto: '≤ 26/04/2027',
    formula: 'Fin de la línea base + días hábiles de retraso acumulado en la ruta crítica', fuente: 'Cronograma del proyecto (.mpp)',
  },
  {
    id: 'cambiosResueltos', nombre: 'Solicitudes de cambio de cronograma resueltas', metaTexto: '≥ 90 %',
    formula: 'Solicitudes de cambio al cronograma resueltas ÷ solicitadas', fuente: 'Registro de cambios',
  },
];

export interface Valores {
  pv: number;
  ev: number;
  spi: number;
  sv: number;
  hitosATiempo: number;
  hitosVencidos: number;
  actividadesATiempo: number;
  finPronosticado: string;
  cambiosResueltos: number;
}

export function valoresKpi(s: SnapshotCronograma, completadas: number): Valores {
  const hasta = finSemana(s.semana);
  const pv = pvHasta(hasta);
  const ev = evDe(s);
  const vencidos = HITOS.filter((h) => h.plan <= hasta);
  const real = new Map(s.hitos.map((h) => [h.id, h.real]));
  const aTiempo = vencidos.filter((h) => real.has(h.id) && real.get(h.id)! <= h.plan).length;
  return {
    pv,
    ev,
    spi: ev / pv,
    sv: ev - pv,
    hitosATiempo: vencidos.length ? (aTiempo / vencidos.length) * 100 : 100,
    hitosVencidos: vencidos.length,
    actividadesATiempo: completadas ? (s.terminadasATiempo / completadas) * 100 : 100,
    finPronosticado: sumarHabiles(FIN_PROYECTO, s.retrasoRutaCritica),
    cambiosResueltos: s.cambiosSolicitados ? (s.cambiosResueltos / s.cambiosSolicitados) * 100 : 100,
  };
}

export const cumple = (id: KpiId, v: Valores) =>
  ({
    spi: v.spi >= 0.95,
    sv: v.sv / v.pv >= -0.05,
    hitosATiempo: v.hitosATiempo >= 100,
    actividadesATiempo: v.actividadesATiempo >= 90,
    finPronosticado: v.finPronosticado <= FIN_PROYECTO,
    cambiosResueltos: v.cambiosResueltos >= 90,
  })[id];

export type EstadoHito = 'a-tiempo' | 'con-retraso' | 'vencido' | 'pendiente';

/** Hitos con su fecha real o, si faltan, la pronosticada según el retraso de la ruta crítica */
export function estadoHitos(s: SnapshotCronograma) {
  const hasta = finSemana(s.semana);
  const real = new Map(s.hitos.map((h) => [h.id, h.real]));
  return HITOS.map((h) => {
    const r = real.get(h.id);
    const fecha = r ?? sumarHabiles(h.plan, s.retrasoRutaCritica);
    const estado: EstadoHito = r ? (r <= h.plan ? 'a-tiempo' : 'con-retraso') : h.plan < hasta ? 'vencido' : 'pendiente';
    return { ...h, real: r, fecha, desvio: habilesEntre(h.plan, fecha), estado };
  });
}

/** Avance planificado frente al real por fase */
export const avancePorFase = (s: SnapshotCronograma) => {
  const hasta = finSemana(s.semana);
  return FASES.map((f, i) => ({
    ...f,
    ventana: VENTANAS_FASE[i],
    plan: avanceFase(VENTANAS_FASE[i], hasta) * 100,
    real: s.avance[f.clave],
  }));
};
