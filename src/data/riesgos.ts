// Registro de riesgos: salida del Plan de gestión de los riesgos y fuente del monitoreo (7.6) y del dashboard de
// interesados (5.6). Solo se registran riesgos que pueden ocurrir dentro del proyecto (21/09/2026 – 26/04/2027);
// lo que pueda pasar después del cierre corresponde a la operación de Roma Bag's o a otro proyecto.

export const INICIO_RIESGOS = '2026-09-21';
export const FIN_RIESGOS = '2027-04-26';
/** Última revisión del registro en el comité semanal */
export const REVISION_RIESGOS = '2026-12-11';

export type Nivel = 1 | 2 | 3 | 4 | 5;
export type Semaforo = 'verde' | 'amarillo' | 'rojo';
export type EstadoRiesgo = 'activo' | 'vigilancia' | 'controlado';
export type Estrategia = 'Evitar' | 'Mitigar' | 'Transferir' | 'Aceptar' | 'Escalar';

export const ESCALA_PROBABILIDAD: Record<Nivel, string> = {
  1: 'Muy baja: menos del 10 %',
  2: 'Baja: 10 % a 30 %',
  3: 'Media: 30 % a 50 %',
  4: 'Alta: 50 % a 70 %',
  5: 'Muy alta: más del 70 % o ya se está manifestando',
};

export const ESCALA_IMPACTO: Record<Nivel, string> = {
  1: 'Muy bajo: se absorbe en la semana, sin efecto en hitos',
  2: 'Bajo: retrasa una actividad sin tocar la ruta crítica',
  3: 'Medio: retrasa un paquete de la EDT o exige retrabajo',
  4: 'Alto: pone en riesgo un gate o un requisito REQ',
  5: 'Muy alto: impide cumplir el objetivo del proyecto',
};

export const UMBRALES: Record<Semaforo, { rango: string; accion: string; revision: string }> = {
  verde: { rango: '1 a 6', accion: 'Se acepta y se vigila; no requiere acción inmediata.', revision: 'Quincenal' },
  amarillo: { rango: '8 a 12', accion: 'Respuesta asignada a un responsable y seguimiento en el comité.', revision: 'Semanal' },
  rojo: { rango: '15 a 25', accion: 'Se escala a la Gerencia General y se activa la respuesta de inmediato.', revision: 'Diaria hasta bajar a amarillo' },
};

export const puntaje = (p: Nivel, i: Nivel) => p * i;
export const semaforo = (p: number): Semaforo => (p >= 15 ? 'rojo' : p >= 8 ? 'amarillo' : 'verde');

export interface Riesgo {
  id: string;
  nombre: string;
  categoria: 'Interesados' | 'Técnico' | 'Cronograma' | 'Datos' | 'Recursos';
  /** Causa → riesgo → efecto */
  causa: string;
  efecto: string;
  probabilidad: Nivel;
  impacto: Nivel;
  estrategia: Estrategia;
  respuesta: string;
  disparador: string;
  responsable: string;
  /** Actividades de la EDT expuestas, todas dentro del cronograma */
  edt: string;
  estado: EstadoRiesgo;
  ultimoEvento: string;
}

export const RIESGOS: Riesgo[] = [
  {
    id: 'R-01', nombre: 'Resistencia del Socio de Producción', categoria: 'Interesados',
    causa: 'Tiene veto operativo en el taller y rechaza la solución ante el primer error visible.',
    efecto: 'Se detienen la preprueba y la UAT de Producción y el Gate 2 queda observado.',
    probabilidad: 3, impacto: 4, estrategia: 'Mitigar',
    respuesta: 'Probar solo versiones estables, acompañar la adopción en Integrar y reportarla en el informe semanal.',
    disparador: 'Nueva objeción o inasistencia a una prueba programada.',
    responsable: 'Líder del Proyecto', edt: '1.4.22, 1.4.24', estado: 'vigilancia',
    ultimoEvento: '17/11: aprobó el Gate 1 con acompañamiento de la adopción.',
  },
  {
    id: 'R-02', nombre: 'Pérdida de confianza de la Gerencia en la migración', categoria: 'Interesados',
    causa: 'La pérdida del archivo histórico de 2024 y el cambio de plataforma a Odoo web.',
    efecto: 'La Gerencia frena la carga de datos o pide mantener Excel como registro oficial.',
    probabilidad: 2, impacto: 4, estrategia: 'Mitigar',
    respuesta: 'Respaldos visibles y verificables por la Gerencia, coexistencia con Excel y conciliación en cada carga.',
    disparador: 'Una diferencia no explicada entre Odoo y el Excel.',
    responsable: 'Analista de Infraestructura', edt: '1.4.9–1.4.11', estado: 'vigilancia',
    ultimoEvento: '30/11: aprobó el cambio a Odoo web y revisó la conciliación del catálogo; 04/12: adenda de respaldo.',
  },
  {
    id: 'R-03', nombre: 'Percepción de vigilancia del personal', categoria: 'Interesados',
    causa: 'Los indicadores de uso podrían leerse como control individual.',
    efecto: 'Ventas y Empaque registran menos o con descuido.',
    probabilidad: 2, impacto: 2, estrategia: 'Mitigar',
    respuesta: 'Mostrar las metas por equipo, nunca por persona.',
    disparador: 'Comentarios del personal sobre control o sanciones.',
    responsable: 'Analista de Calidad', edt: '1.4.23', estado: 'controlado',
    ultimoEvento: 'Sin señales; las metas se muestran por equipo.',
  },
  {
    id: 'R-04', nombre: 'Suscripción de Odoo web sin activar a tiempo', categoria: 'Técnico',
    causa: 'El plan Standard se aprobó con contratación escalonada: no se paga hasta que se necesiten las cuentas.',
    efecto: 'Si la cuenta administradora no se activa el 16/12, no se pueden crear los almacenes (1.4.4) y se atrasan las actividades de Inventario.',
    probabilidad: 3, impacto: 4, estrategia: 'Mitigar',
    respuesta: 'Activar la cuenta administradora el 16/12 y sumar cuentas por rol una semana antes de que cada perfil empiece a trabajar.',
    disparador: '16/12/2026 sin la cuenta administradora activa.',
    responsable: 'Gerencia General / Líder del Proyecto', edt: '1.4.4, 1.4.5, 1.4.23–1.4.25', estado: 'vigilancia',
    ultimoEvento: '30/11: escalado y resuelto en el comité; plan Standard aprobado con pago escalonado.',
  },
  {
    id: 'R-05', nombre: 'Retraso en la carga del catálogo y la migración a Odoo Online', categoria: 'Cronograma',
    causa: 'La carga de 194 SKU y de los registros del piloto depende de usuarios configurados y de la disponibilidad de los Data Owners.',
    efecto: 'Se corren la verificación posmigración (1.4.11) y las pruebas del flujo de ventas.',
    probabilidad: 3, impacto: 3, estrategia: 'Mitigar',
    respuesta: 'Cerrar usuarios y perfiles (1.4.5 y 1.4.6) antes de la carga y agendar la revisión del catálogo con una semana de anticipación.',
    disparador: '1.4.9 sin iniciar al 28/12/2026.',
    responsable: 'Analista de Sistemas', edt: '1.4.5–1.4.6, 1.4.9–1.4.11', estado: 'vigilancia',
    ultimoEvento: '30/11: CC-001 reprograma 1.4.4 al 16/12 y 1.4.5 al 18/12.',
  },
  {
    id: 'R-06', nombre: 'Errores al cargar el catálogo y los registros en Odoo Online', categoria: 'Datos',
    causa: '194 SKU con variantes y registros del piloto que se importan desde Excel.',
    efecto: 'Productos duplicados, variantes mal armadas o saldos que no cuadran.',
    probabilidad: 3, impacto: 4, estrategia: 'Mitigar',
    respuesta: 'Importar por lotes, conciliar contra el catálogo de 1.4.8 y descargar un respaldo antes de cada carga.',
    disparador: 'Diferencia mayor a 0 SKU entre el catálogo conciliado y Odoo.',
    responsable: 'Analista de Sistemas', edt: '1.4.9–1.4.11', estado: 'vigilancia',
    ultimoEvento: '26/11: catálogo conciliado (168 de 168 SKU y 26 nuevos explicados).',
  },
  {
    id: 'R-07', nombre: 'Validaciones de venta que necesitan Studio', categoria: 'Técnico',
    causa: 'Studio solo está en el plan Personalizado, de pago.',
    efecto: 'Las reglas de captura del piloto no se pueden replicar tal cual en el formulario de ventas.',
    probabilidad: 3, impacto: 3, estrategia: 'Mitigar',
    respuesta: 'Usar campos obligatorios y opciones estándar de Ventas y reforzar el resto con el SOP.',
    disparador: 'Una regla R-01 a R-12 del piloto sin equivalente estándar.',
    responsable: 'Analista de Sistemas', edt: '1.4.16', estado: 'vigilancia',
    ultimoEvento: 'Pendiente de revisar al configurar Ventas.',
  },
  {
    id: 'R-08', nombre: 'Poca disponibilidad de la Gerencia y el Socio en temporada alta', categoria: 'Recursos',
    causa: 'Campaña de fin de año y producción alta entre diciembre y enero.',
    efecto: 'Se postergan validaciones, accesos por rol y pruebas con Producción.',
    probabilidad: 4, impacto: 3, estrategia: 'Mitigar',
    respuesta: 'Agendar con una semana de anticipación, sesiones cortas y validaciones por WhatsApp cuando se pueda.',
    disparador: 'Una sesión cancelada dos veces.',
    responsable: 'Líder del Proyecto', edt: '1.4.5–1.4.6, 1.4.22–1.4.25', estado: 'vigilancia',
    ultimoEvento: '11/12: formatos, planes y protocolos de Integrar preparados por adelantado.',
  },
  {
    id: 'R-09', nombre: 'Fallas de conectividad durante las pruebas', categoria: 'Técnico',
    causa: 'Odoo Online depende por completo de internet.',
    efecto: 'Pruebas y UAT interrumpidas en el taller.',
    probabilidad: 2, impacto: 3, estrategia: 'Mitigar',
    respuesta: 'Repetidor Wi-Fi instalado y respaldo 4G/5G verificado (1.3.3 y 1.3.4).',
    disparador: 'Corte de más de 30 minutos durante una prueba.',
    responsable: 'Analista de Infraestructura', edt: '1.4.21, 1.4.23–1.4.25', estado: 'controlado',
    ultimoEvento: 'Cobertura total del taller verificada en Cimentar.',
  },
  {
    id: 'R-10', nombre: 'Desalineación entre Excel, piloto y Odoo durante la coexistencia', categoria: 'Datos',
    causa: 'Tres registros conviven hasta el corte.',
    efecto: 'Doble digitación o datos contradictorios que invalidan la migración.',
    probabilidad: 3, impacto: 3, estrategia: 'Evitar',
    respuesta: 'Aplicar el protocolo 1.3.20 y su adenda: Odoo es solo de pruebas hasta el corte y la Gerencia concilia.',
    disparador: 'Un registro operativo nuevo capturado en Odoo antes del corte.',
    responsable: 'Gerencia General', edt: '1.4.10–1.4.11, 1.4.27', estado: 'vigilancia',
    ultimoEvento: '09/12: adenda al protocolo de coexistencia por CC-001.',
  },
  {
    id: 'R-11', nombre: 'Datos de clientes en servidores de terceros', categoria: 'Datos',
    causa: 'Odoo web aloja los datos de clientes en servidores del proveedor (Ley N.º 29733).',
    efecto: 'Observaciones de la Gerencia sobre privacidad y retraso de la carga de datos.',
    probabilidad: 2, impacto: 4, estrategia: 'Mitigar',
    respuesta: 'Revisar las condiciones de privacidad del proveedor y restringir el acceso por rol antes de cargar datos (1.4.9).',
    disparador: 'Inicio de la carga del catálogo sin la revisión de privacidad.',
    responsable: 'Gerencia General / Líder del Proyecto', edt: '1.4.5, 1.4.9', estado: 'vigilancia',
    ultimoEvento: '30/11: identificado en la evaluación de impacto de CC-001.',
  },
  {
    id: 'R-12', nombre: 'Menor dedicación del equipo consultor por el calendario académico', categoria: 'Recursos',
    causa: 'Feriados de diciembre y cierre de ciclo de UNTELS.',
    efecto: 'Menos horas en las semanas de diciembre y enero.',
    probabilidad: 3, impacto: 2, estrategia: 'Aceptar',
    respuesta: 'Planificar con el calendario de recursos y repartir tareas entre analistas.',
    disparador: 'Horas reales de una semana 20 % por debajo del plan.',
    responsable: 'Líder del Proyecto', edt: 'Fase 1.4', estado: 'vigilancia',
    ultimoEvento: 'Feriados del 08, 09 y 25/12 ya descontados en el cronograma.',
  },
];

/** Riesgos que no se registran porque ocurrirían después del cierre del proyecto */
export const FUERA_DEL_DOMINIO = [
  'Falta de soporte técnico o de un equipo de TI cuando el equipo consultor se retire.',
  'Pago de licencias o de un plan de Odoo después del cierre.',
  'Abandono del sistema o vuelta a Excel tras la transferencia al Comité de Datos.',
  'Cambios de versión o de precios de Odoo posteriores al 26/04/2027.',
  'Crecimiento futuro de usuarios, tiendas o canales de venta.',
];

export const riesgoPorId = (id: string) => RIESGOS.find((r) => r.id === id);
export const semaforoDe = (r: Riesgo) => semaforo(puntaje(r.probabilidad, r.impacto));
export const TEXTO_SEMAFORO: Record<Semaforo, string> = { verde: 'Verde', amarillo: 'Amarillo', rojo: 'Rojo' };
export const TEXTO_ESTADO: Record<EstadoRiesgo, string> = { activo: 'Activo', vigilancia: 'En vigilancia', controlado: 'Controlado' };
