// Dashboard de monitoreo y control de las finanzas (proceso 4.4).
// Valor ganado de monitoreo-evm.ts contra la línea base de costos (lineas-base/costos.md); las reservas y los
// pagos salen de src/content/costos.
import {
  BAC, CONTINGENCIA, COSTO_DIRECTO, FASES, acDe, evDe, evFases, finSemana, pvFasesHasta, pvHasta,
  type SnapshotCostos, type SnapshotCronograma, type SnapshotRecursos,
} from './monitoreo-evm';

/** Pagos del cliente por gate (lineas-base/costos.md) */
export const PAGOS = [
  { pago: 1, vinculo: 'Inicio y Gate 1', fecha: '2026-11-17', porcentaje: 40, monto: 18489.56 },
  { pago: 2, vinculo: 'Gate 2', fecha: '2027-03-08', porcentaje: 35, monto: 16178.37 },
  { pago: 3, vinculo: 'Gate 3 y cierre', fecha: '2027-04-21', porcentaje: 25, monto: 11555.98 },
];

export type KpiId = 'cpi' | 'cv' | 'eac' | 'tcpi' | 'contingencia' | 'reservaGestion';

export interface Kpi {
  id: KpiId;
  nombre: string;
  metaTexto: string;
  formula: string;
  fuente: string;
}

export const KPIS: Kpi[] = [
  {
    id: 'cpi', nombre: 'Índice de desempeño del costo (CPI)', metaTexto: '≥ 0,95',
    formula: 'EV ÷ AC. AC = horas reales × tarifa + gasto en recursos adquiridos', fuente: 'Avance físico y hojas de horas (6.5)',
  },
  {
    id: 'cv', nombre: 'Variación del costo (CV)', metaTexto: '≥ −5 % del EV',
    formula: 'EV − AC, en soles; negativo indica sobrecosto', fuente: 'Avance físico y hojas de horas (6.5)',
  },
  {
    id: 'eac', nombre: 'Estimación a la conclusión (EAC)', metaTexto: '≤ BAC (S/ 43.594)',
    formula: 'AC + (costos directos − EV) ÷ CPI; VAC = BAC − EAC', fuente: 'Línea base de costos',
  },
  {
    id: 'tcpi', nombre: 'Índice de desempeño del trabajo por completar (TCPI)', metaTexto: '≤ 1,05',
    formula: '(costos directos − EV) ÷ (costos directos − AC): eficiencia necesaria para terminar dentro de los costos directos',
    fuente: 'Línea base de costos',
  },
  {
    id: 'contingencia', nombre: 'Reserva de contingencia consumida', metaTexto: '≤ 50 %',
    formula: 'Contingencia usada ÷ S/ 3.229,20', fuente: 'Registro de cambios y de riesgos',
  },
  {
    id: 'reservaGestion', nombre: 'Reserva de gestión usada', metaTexto: 'S/ 0 sin aprobación de 1.8',
    formula: 'Reserva de gestión liberada por la Gerencia mediante 1.8 Evaluar e Implementar Cambios', fuente: 'Solicitudes de cambio aprobadas',
  },
];

export interface Valores {
  pv: number;
  ev: number;
  ac: number;
  cpi: number;
  cv: number;
  eac: number;
  vac: number;
  tcpi: number;
  contingencia: number;
  reservaGestion: number;
}

export function valoresKpi(cro: SnapshotCronograma, rec: SnapshotRecursos, cos: SnapshotCostos): Valores {
  const pv = pvHasta(finSemana(cro.semana));
  const ev = evDe(cro);
  const ac = acDe(rec);
  const cpi = ev / ac;
  const eac = ac + (COSTO_DIRECTO - ev) / cpi;
  return {
    pv, ev, ac, cpi,
    cv: ev - ac,
    eac,
    vac: BAC - eac,
    tcpi: (COSTO_DIRECTO - ev) / (COSTO_DIRECTO - ac),
    contingencia: (cos.contingenciaUsada / CONTINGENCIA) * 100,
    reservaGestion: cos.reservaGestionUsada,
  };
}

export const cumple = (id: KpiId, v: Valores) =>
  ({
    cpi: v.cpi >= 0.95,
    cv: v.cv / v.ev >= -0.05,
    eac: v.eac <= BAC,
    tcpi: v.tcpi <= 1.05,
    contingencia: v.contingencia <= 50,
    reservaGestion: v.reservaGestion === 0,
  })[id];

/** Presupuesto, PV y EV por fase */
export const costosPorFase = (cro: SnapshotCronograma) => {
  const pv = pvFasesHasta(finSemana(cro.semana));
  const ev = evFases(cro);
  return FASES.map((f, i) => ({ ...f, pv: pv[i], ev: ev[i], avance: cro.avance[f.clave] }));
};

/** Pagos con su estado a la fecha del snapshot */
export const estadoPagos = (cos: SnapshotCostos) => {
  const hasta = finSemana(cos.semana);
  const recibidos = new Map(cos.pagosRecibidos.map((p) => [p.pago, p.fecha]));
  return PAGOS.map((p) => {
    const recibido = recibidos.get(p.pago);
    return { ...p, recibido, estado: recibido ? 'recibido' : p.fecha < hasta ? 'por-cobrar' : 'pendiente' } as const;
  });
};
