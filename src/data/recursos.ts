// Salidas de 6.3 Adquirir Recursos y 6.4 Liderar al Equipo. Las horas, tarifas y recursos salen de la línea base de
// recursos (rbs.ts); las ventanas de cada fase, de la línea base del cronograma.
import { CATEGORIAS, FASES_RBS, ROLES, horasRol, recursosDe, type Recurso } from './rbs';

/** Claves de los roles del equipo consultor, en el orden de ROLES (se usan en el frontmatter de src/content/recursos) */
export const CLAVES_ROL = ['lider', 'sistemas', 'infraestructura', 'calidad'] as const;
export type ClaveRol = (typeof CLAVES_ROL)[number];

/** Ventanas de las fases según la línea base del cronograma, en el orden de FASES_RBS */
export const VENTANAS_FASE: { fase: (typeof FASES_RBS)[number]; inicio: string; fin: string }[] = [
  { fase: '1.1', inicio: '2026-09-21', fin: '2027-04-20' },
  { fase: '1.2', inicio: '2026-09-28', fin: '2026-10-20' },
  { fase: '1.3', inicio: '2026-10-05', fin: '2026-11-17' },
  { fase: '1.4', inicio: '2026-11-18', fin: '2027-03-08' },
  { fase: '1.5', inicio: '2027-02-26', fin: '2027-04-26' },
];

export const INICIO_PROYECTO = '2026-09-21';
export const FIN_PROYECTO = '2027-04-26';

const DIA = 86_400_000;
const ms = (f: string) => Date.parse(`${f}T00:00:00Z`);
export const sumarDias = (f: string, n: number) => new Date(ms(f) + n * DIA).toISOString().slice(0, 10);

/** Fracción de la ventana de una fase transcurrida al cierre del día `hasta` (reparto uniforme por días calendario) */
export const avanceFase = (v: (typeof VENTANAS_FASE)[number], hasta: string) => {
  const total = (ms(v.fin) - ms(v.inicio)) / DIA + 1;
  const transcurrido = (ms(hasta) - ms(v.inicio)) / DIA + 1;
  return Math.min(1, Math.max(0, transcurrido / total));
};

/** Horas planificadas acumuladas por rol (orden de ROLES) al cierre del día `hasta` */
export const horasPlanHasta = (hasta: string) =>
  ROLES.map((r) => VENTANAS_FASE.reduce((n, v, f) => n + r.horas[f] * avanceFase(v, hasta), 0));

// Histograma de recursos: horas del equipo consultor por mes
const MESES = ['2026-09', '2026-10', '2026-11', '2026-12', '2027-01', '2027-02', '2027-03', '2027-04'];
const finDeMes = (m: string) => sumarDias(`${nextMes(m)}-01`, -1);
function nextMes(m: string) {
  const [a, mm] = m.split('-').map(Number);
  return mm === 12 ? `${a + 1}-01` : `${a}-${String(mm + 1).padStart(2, '0')}`;
}
const NOMBRE_MES = new Intl.DateTimeFormat('es-PE', { month: 'short', year: '2-digit', timeZone: 'UTC' });

export const HISTOGRAMA = MESES.map((m, i) => {
  const hasta = horasPlanHasta(finDeMes(m));
  const desde = i === 0 ? ROLES.map(() => 0) : horasPlanHasta(finDeMes(MESES[i - 1]));
  return {
    mes: NOMBRE_MES.format(new Date(`${m}-01T00:00:00Z`)).replace('.', ''),
    horas: hasta.map((h, r) => Math.round(h - desde[r])),
  };
});

// Asignaciones del equipo del proyecto
export type Adquisicion = 'Preasignación' | 'Negociación';

export interface AsignacionEquipo {
  codigo: string;
  rol: string;
  responsable: string;
  responsabilidades: string;
  dedicacion: string;
  adquisicion: Adquisicion;
  /** Con quién se negoció o quién lo preasignó */
  fuente: string;
}

const contraparte = CATEGORIAS[0].grupos[1].recursos;

export const ASIGNACIONES_EQUIPO: AsignacionEquipo[] = [
  ...ROLES.map((r, i) => ({
    codigo: `R1.1.${i + 1}`,
    rol: r.nombre,
    responsable: i === 0 ? 'Maria Camargo Rojas' : 'Equipo consultor UNTELS',
    responsabilidades: r.descripcion,
    dedicacion: `${horasRol(r)} h`,
    adquisicion: 'Preasignación' as const,
    fuente: 'Acta de constitución',
  })),
  ...contraparte.map((r) => ({
    codigo: r.codigo,
    rol: r.nombre,
    responsable: r.codigo === 'R1.2.1' ? 'Nathaly Milagros Rupay Vega' : "Roma Bag's",
    responsabilidades: r.descripcion,
    dedicacion: r.cantidad,
    adquisicion: (r.codigo === 'R1.2.1' ? 'Preasignación' : 'Negociación') as Adquisicion,
    fuente: r.codigo === 'R1.2.1' ? 'Acta de constitución' : 'Negociado con Gerencia General',
  })),
];

// Asignaciones de recursos físicos y virtuales (categorías R2 a R5)
export interface AsignacionFisica {
  recurso: Recurso;
  categoria: string;
  /** Inicio de la fase en que se usa por primera vez */
  disponibleDesde: string;
}

const inicioDeUso = (uso: string) => {
  const fase = uso.match(/1\.(\d)/)?.[1];
  return fase ? VENTANAS_FASE[Number(fase) - 1].inicio : INICIO_PROYECTO;
};

export const ASIGNACIONES_FISICAS: AsignacionFisica[] = CATEGORIAS.slice(1).flatMap((c) =>
  recursosDe(c)
    .filter((r) => !r.proyeccion)
    .map((r) => ({ recurso: r, categoria: c.nombre, disponibleDesde: inicioDeUso(r.uso) })),
);

/** Gasto planificado (recursos adquiridos con cargo al BAC) que ya debía haberse ejecutado al día `hasta` */
export const gastoPlanHasta = (hasta: string) =>
  ASIGNACIONES_FISICAS.filter((a) => a.disponibleDesde <= hasta).reduce((n, a) => n + a.recurso.costo, 0);

// Calendarios de recursos
export const CALENDARIOS: { recurso: string; dias: string; horario: string; ventana: string; notas: string }[] = [
  {
    recurso: 'Equipo consultor UNTELS',
    dias: 'Lunes a viernes',
    horario: 'Jornada parcial, coordinada con el horario académico',
    ventana: '21/09/2026 – 26/04/2027',
    notas: 'Se descuentan los feriados del cronograma: 08/10, 08/12, 09/12 y 25/12/2026; 01/01, 25/03 y 26/03/2027.',
  },
  {
    recurso: 'Gerencia General',
    dias: 'Lunes a viernes',
    horario: 'Comité semanal y gates, previa cita',
    ventana: 'Todo el proyecto',
    notas: 'Firma de acta, SOP, política de respaldo y gates (17/11/2026, 08/03/2027, 21/04/2027).',
  },
  {
    recurso: 'Socio / Jefe de Producción y operarios',
    dias: 'Lunes a sábado',
    horario: 'Horario del taller, fuera de picos de producción',
    ventana: 'Fases 1.3 a 1.5',
    notas: 'Las sesiones en el taller se agendan con una semana de anticipación para no detener la producción.',
  },
  {
    recurso: 'Personal de Ventas y despacho',
    dias: 'Según turnos',
    horario: 'Bloques de 1 h por turno',
    ventana: 'Piloto (1.3), UAT (1.4) y capacitación (1.5)',
    notas: 'La capacitación se programa por turnos para cubrir a todo el personal sin cerrar la tienda.',
  },
  {
    recurso: 'Talleres principal y alterno (R4.1.1)',
    dias: 'Lunes a sábado',
    horario: 'Horario de operación del taller',
    ventana: 'Diagnóstico, piloto, UAT y capacitación',
    notas: 'Acceso coordinado con el Socio de Producción.',
  },
  {
    recurso: 'Odoo web (R5.1.1)',
    dias: 'Todos los días',
    horario: '24/7',
    ventana: 'Desde el 01/12/2026 hasta el cierre',
    notas:
      'Reemplaza a la VM de Azure desde el 01/12/2026 (CC-001). Plan Standard aprobado; se paga desde que se activen las cuentas.',
  },
];

// Análisis de decisiones multicriterio aplicado a la selección del equipo consultor (escala 1–5)
export const CRITERIOS = [
  { nombre: 'Disponibilidad', peso: 0.25 },
  { nombre: 'Habilidades', peso: 0.25 },
  { nombre: 'Experiencia', peso: 0.2 },
  { nombre: 'Costo', peso: 0.15 },
  { nombre: 'Actitud', peso: 0.15 },
];

/** Puntaje por criterio, en el orden de CRITERIOS, para cada rol de ROLES */
export const PUNTAJES_SELECCION: number[][] = [
  [4, 5, 4, 3, 5],
  [4, 5, 4, 4, 4],
  [3, 4, 4, 4, 4],
  [4, 4, 3, 4, 5],
];

export const puntajePonderado = (p: number[]) => p.reduce((n, v, i) => n + v * CRITERIOS[i].peso, 0);

// Solicitudes de cambio y actualizaciones de 6.3
export const ACTUALIZACIONES_63: { documento: string; cambio: string }[] = [
  {
    documento: 'Solicitud de cambio SC-R01',
    cambio:
      'Adelantar la compra del repetidor Wi-Fi y cable de red (R3.2.1) para la implementación de la solución de red (1.3.3). Sin impacto en la línea base de costos.',
  },
  {
    documento: 'Plan de gestión de los recursos',
    cambio: 'Las sesiones con Producción y operarios se agendan con una semana de anticipación (lección aprendida del diagnóstico).',
  },
  {
    documento: 'Calendarios de recursos',
    cambio: 'Se agregan los bloques por turno del personal de Ventas para el piloto y la UAT.',
  },
  {
    documento: 'Registro de riesgos',
    cambio: 'Riesgo de baja disponibilidad del Socio de Producción en temporada alta; respuesta: agendar fuera de picos.',
  },
  {
    documento: 'Registro de interesados',
    cambio: 'El Comité de Datos (Data Owners) queda designado en 1.3.5 como contraparte para validar el catálogo.',
  },
  {
    documento: 'Solicitud de cambio CC-001',
    cambio:
      'Odoo web reemplaza a Odoo Community en servidor. R4.2.1 y R5.1.2 (S/ 260) se reservan para la suscripción, que todavía no se contrata.',
  },
  {
    documento: 'Línea base de costos y RBS',
    cambio: 'V1.1 (CC-001): sin cambio de montos; los costos directos siguen en S/ 40.365,00. La suscripción se tramita por 1.8 antes de contratarla.',
  },
];

// 6.4 Liderar al Equipo: evaluaciones de desempeño (escala 1–5) en dos rondas
export const ASPECTOS = ['Puntualidad', 'Calidad', 'Colaboración', 'Comunicación'] as const;

export const RONDAS = [
  { nombre: 'Ronda 1', fecha: '2026-10-19' },
  { nombre: 'Ronda 2', fecha: '2026-11-13' },
];

/** Notas por rol (orden de ROLES), por ronda (orden de RONDAS), por aspecto (orden de ASPECTOS) */
export const EVALUACIONES: number[][][] = [
  [[4, 4, 4, 3], [4, 4, 5, 4]],
  [[3, 4, 4, 3], [4, 4, 4, 4]],
  [[4, 3, 3, 3], [3, 4, 4, 4]],
  [[4, 4, 4, 4], [4, 5, 4, 4]],
];

export const promedio = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

export const CAPACITACIONES: { fecha: string; tema: string; dirigida: string; estado: 'Realizada' | 'Programada' }[] = [
  { fecha: '2026-10-02', tema: 'Uso de Microsoft Project y línea base del cronograma', dirigida: 'Todo el equipo', estado: 'Realizada' },
  { fecha: '2026-10-23', tema: 'Reglas de calidad de datos y diccionario', dirigida: 'Analistas de Sistemas y Calidad', estado: 'Realizada' },
  { fecha: '2026-11-13', tema: 'Módulos de Inventario y Ventas de Odoo Community', dirigida: 'Analistas de Sistemas e Infraestructura', estado: 'Realizada' },
  // Reprogramada por CC-001: reemplaza a «Despliegue de Odoo en VPS y respaldos» (27/11/2026)
  { fecha: '2026-12-14', tema: 'Administración de Odoo Online: usuarios, base de pruebas y descarga de respaldos', dirigida: 'Analistas de Sistemas e Infraestructura', estado: 'Programada' },
];

/** Indicadores de desempeño del equipo (S09: habilidades, competencias, rotación y cohesión) */
export const KPIS_EQUIPO = (() => {
  const r1 = EVALUACIONES.map((e) => promedio(e[0]));
  const r2 = EVALUACIONES.map((e) => promedio(e[1]));
  const mejoran = r2.filter((v, i) => v > r1[i]).length;
  return [
    {
      nombre: 'Mejora de habilidades',
      valor: `${mejoran} de ${ROLES.length} roles`,
      meta: '≥ 3 de 4 roles',
      cumple: mejoran >= 3,
      formula: 'Roles cuyo promedio sube entre la ronda 1 y la ronda 2',
    },
    {
      nombre: 'Mejora de competencias',
      valor: `${CAPACITACIONES.filter((c) => c.estado === 'Realizada').length} de ${CAPACITACIONES.filter((c) => c.fecha <= RONDAS.at(-1)!.fecha).length} sesiones`,
      meta: 'según plan',
      cumple: true,
      formula: 'Capacitaciones internas realizadas ÷ programadas a la fecha',
    },
    {
      nombre: 'Índice de rotación',
      valor: '0 %',
      meta: '0 %',
      cumple: true,
      formula: 'Integrantes que dejan el proyecto ÷ integrantes del equipo',
    },
    {
      nombre: 'Cohesión del equipo',
      valor: '4,2 / 5',
      meta: '≥ 4,0',
      cumple: true,
      formula: 'Promedio de la encuesta de clima de la retrospectiva (5 integrantes)',
    },
  ];
})();

export const CONFLICTOS: { fecha: string; conflicto: string; tecnica: string; resolucion: string }[] = [
  {
    fecha: '2026-10-14',
    conflicto: 'Desacuerdo sobre el nivel de detalle del AS-IS frente al plazo de la fase 1.2',
    tecnica: 'Colaborar / resolver el problema',
    resolucion: 'Se priorizó el flujo venta–stock–despacho y el resto pasó a anexo.',
  },
  {
    fecha: '2026-11-04',
    conflicto: 'Carga desigual entre analistas durante la limpieza de Excel (1.3.14)',
    tecnica: 'Negociación y reasignación',
    resolucion: 'El Analista de Calidad asumió la verificación de duplicados; se registró en las asignaciones.',
  },
];

export const RECONOCIMIENTOS: { fecha: string; motivo: string }[] = [
  { fecha: '2026-10-23', motivo: 'Aprobación del SOP y de la política de respaldo en la primera revisión con Gerencia.' },
  { fecha: '2026-11-06', motivo: 'Entrega del protocolo de coexistencia con Excel (1.3.20) antes del corte.' },
];

export const ACTUALIZACIONES_64: { documento: string; cambio: string }[] = [
  { documento: 'Asignaciones del equipo del proyecto', cambio: 'Verificación de duplicados en 1.3.14 reasignada al Analista de Calidad.' },
  { documento: 'Calendarios de recursos', cambio: 'Retrospectiva quincenal fija los viernes tras el comité.' },
  { documento: 'Acta de constitución del equipo', cambio: 'Se añade la pauta de escalar al Líder todo desacuerdo que bloquee más de dos días.' },
  { documento: 'Registro de lecciones aprendidas', cambio: 'Repartir la limpieza de datos por tipo de archivo desde el inicio.' },
  { documento: 'Solicitudes de cambio', cambio: 'Ninguna sobre las líneas base: los ajustes quedaron dentro del equipo.' },
];
