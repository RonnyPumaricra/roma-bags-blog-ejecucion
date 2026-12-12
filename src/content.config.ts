import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Informes del proceso 5.7 (Monitorear las comunicaciones). El frontmatter de cada .md alimenta los indicadores
// del dashboard; los archivos que empiezan con "_" (plantillas) no se publican.

/** YAML convierte 2026-10-12 en Date; se normaliza a texto ISO (AAAA-MM-DD) */
const fecha = z
  .union([z.date(), z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Usa el formato AAAA-MM-DD')])
  .transform((f) => (f instanceof Date ? f.toISOString().slice(0, 10) : f));

/** Fecha y hora; se normaliza a AAAA-MM-DD HH:mm */
const fechaHora = z
  .union([z.date(), z.string().regex(/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}$/, "Usa el formato 'AAAA-MM-DD HH:mm'")])
  .transform((f) => (f instanceof Date ? f.toISOString().slice(0, 16) : f).replace('T', ' '));

const evidencia = z.string().optional();

/** Comunicaciones registradas junto con cada informe: K3, K4 y K5 */
const registros = {
  actas: z
    .array(z.object({ reunion: z.string(), fecha, enviada: fecha.optional(), evidencia }))
    .default([]),
  consultas: z
    .array(z.object({ tema: z.string(), recibida: fecha, respondida: fecha.optional(), evidencia }))
    .default([]),
  incidentes: z
    .array(z.object({ descripcion: z.string(), detectado: fechaHora, escalado: fechaHora.optional(), evidencia }))
    .default([]),
};

const informes = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/comunicaciones/informes' }),
  schema: z.object({
    semana: z.number().int().min(1).max(30),
    fecha_envio: fecha,
    elaborado_por: z.string(),
    evidencia,
    ...registros,
  }),
});

const nota = z.number().int().min(1).max(5);

const gates = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/comunicaciones/gates' }),
  schema: z.object({
    gate: z.number().int().min(1).max(3),
    fecha,
    decision: z.enum(['aprobado', 'aprobado-con-pendientes', 'observado']),
    asistencia: z.object({ requeridos: z.array(z.string()).min(1), presentes: z.array(z.string()) }),
    encuesta: z.array(z.object({ claridad: nota, utilidad: nota, oportunidad: nota })).default([]),
    evidencia,
    ...registros,
  }),
});

// Alcance (procesos 2.5 y 2.6). Un snapshot acumulado por semana: cada campo es el total acumulado a esa
// fecha, no el delta de la semana. Permite dibujar el Scope Burnup Chart y calcular los 12 indicadores sin
// recalcular históricos cada vez que se agrega una semana nueva.
const alcance = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/alcance' }),
  schema: z.object({
    semana: z.number().int().min(1).max(30),
    // EDT-1.3.01 etc.: cumplimiento físico y adherencia a la EDT (línea base: 92 actividades)
    edtCompletadas: z.number().int().min(0),
    edtAgregadas: z.number().int().min(0),
    // REQ-01 a REQ-10: índice de volatilidad de requisitos
    requisitosModificados: z.number().int().min(0),
    // CCB: solicitudes de cambio
    cambiosSolicitados: z.number().int().min(0),
    cambiosAprobados: z.number().int().min(0),
    cambiosResueltos: z.number().int().min(0),
    costoCambiosAprobados: z.number().min(0),
    // Hitos de alcance (línea base: 7 hitos del cronograma)
    hitosAlcanzados: z.number().int().min(0),
    // Validación del alcance: entregables, QA y trazabilidad
    entregablesInspeccionados: z.number().int().min(0),
    entregablesValidados: z.number().int().min(0),
    verificacionesQAaprobadas: z.number().int().min(0),
    aceptacionesPrimeraInspeccion: z.number().int().min(0),
    noConformidades: z.number().int().min(0),
    trazabilidadCubierta: z.number().int().min(0),
    evidencia,
  }),
});

// Recursos (proceso 6.5). Las horas y el gasto son acumulados a esa fecha; los incidentes son los detectados
// en la semana (al cerrarlos se agrega `cerrado` en el archivo de la semana en que se detectaron).
const horas = z.number().min(0);

const recursos = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/recursos' }),
  schema: z.object({
    semana: z.number().int().min(1).max(30),
    // Horas reales acumuladas del equipo consultor (R1.1)
    horasReales: z.object({ lider: horas, sistemas: horas, infraestructura: horas, calidad: horas }),
    // Gasto real acumulado en recursos adquiridos con cargo al BAC (R2 a R5)
    gastoReal: z.number().min(0),
    // Códigos RBS requeridos a la fecha que no estaban disponibles a tiempo
    recursosRetrasados: z.array(z.string().regex(/^R\d(\.\d+)+$/, 'Usa un código de la RBS, p. ej. R3.2.1')).default([]),
    cambiosSolicitados: z.number().int().min(0),
    cambiosResueltos: z.number().int().min(0),
    incidentes: z
      .array(
        z.object({
          codigo: z.string(),
          recurso: z.string(),
          severidad: z.enum(['baja', 'media', 'alta']),
          problema: z.string(),
          analisis: z.string(),
          accion: z.string(),
          detectado: fecha,
          cerrado: fecha.optional(),
        }),
      )
      .default([]),
    evidencia,
  }),
});

// Cronograma (proceso 3.3). Snapshot acumulado por semana: el avance físico de cada fase alimenta el valor
// ganado (EV) que usan 3.3 y 4.4; los hitos llevan la fecha real en que se alcanzaron.
const pct = z.number().min(0).max(100);

const cronograma = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/cronograma' }),
  schema: z.object({
    semana: z.number().int().min(1).max(30),
    // Avance físico acumulado por fase de la EDT, en %
    avance: z.object({ f11: pct, f12: pct, f13: pct, f14: pct, f15: pct }),
    // Actividades que según la línea base debían terminar a la fecha, y de las terminadas, cuántas a tiempo
    actividadesPlanificadas: z.number().int().min(0),
    terminadasATiempo: z.number().int().min(0),
    // Hitos de la línea base alcanzados, con su fecha real
    hitos: z.array(z.object({ id: z.string(), real: fecha })).default([]),
    // Días hábiles de retraso acumulado en la ruta crítica
    retrasoRutaCritica: z.number().int().min(0),
    cambiosSolicitados: z.number().int().min(0),
    cambiosResueltos: z.number().int().min(0),
    evidencia,
  }),
});

// Finanzas (proceso 4.4). El costo real (AC) no se registra aquí: sale de las horas y el gasto de
// src/content/recursos, para que 4.4 y 6.5 usen la misma cifra. Montos acumulados a la fecha.
const costos = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/costos' }),
  schema: z.object({
    semana: z.number().int().min(1).max(30),
    contingenciaUsada: z.number().min(0),
    reservaGestionUsada: z.number().min(0),
    // Pagos del cliente por gate recibidos a la fecha (1, 2 o 3)
    pagosRecibidos: z.array(z.object({ pago: z.number().int().min(1).max(3), fecha })).default([]),
    evidencia,
  }),
});

// Riesgos (proceso 7.6). Un snapshot por comité semanal: cómo quedó evaluado cada riesgo del registro
// (src/data/riesgos.ts), las respuestas comprometidas y los escalamientos de riesgos en rojo.
const nivel = z.number().int().min(1).max(5);

const riesgos = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/riesgos' }),
  schema: z.object({
    semana: z.number().int().min(1).max(30),
    // Fecha del comité en que se revisó el registro
    revision: fecha,
    evaluaciones: z
      .array(
        z.object({
          id: z.string().regex(/^R-\d{2}$/, 'Usa un código del registro, p. ej. R-04'),
          probabilidad: nivel,
          impacto: nivel,
          estado: z.enum(['activo', 'vigilancia', 'controlado']),
        }),
      )
      .min(1),
    // Respuestas comprometidas: cumple si `ejecutada` es, a más tardar, `vence`
    respuestas: z
      .array(z.object({ riesgo: z.string(), accion: z.string(), vence: fecha, ejecutada: fecha.optional() }))
      .default([]),
    // Riesgos que pasaron a rojo: cumple si se escalaron a la Gerencia en 24 horas o menos
    escalamientos: z
      .array(z.object({ riesgo: z.string(), detectado: fechaHora, escalado: fechaHora.optional() }))
      .default([]),
    evidencia,
  }),
});

export const collections = { informes, gates, alcance, recursos, cronograma, costos, riesgos };
