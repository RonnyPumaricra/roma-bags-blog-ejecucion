// Registro de control de cambios (actividad 1.1.6), salida de 1.8 Evaluar e Implementar Cambios.
// Lo leen la página de 1.8 y, como fuente, los indicadores de cambios de 2.5, 3.3, 4.4 y 6.5.

export type EstadoCambio = 'Aprobado' | 'Rechazado' | 'Pendiente';

export interface SolicitudCambio {
  codigo: string;
  titulo: string;
  /** Líneas base o áreas que toca */
  afecta: string[];
  solicitante: string;
  solicitada: string;
  /** Fecha de la decisión de la Gerencia; vacía mientras está pendiente */
  decidida?: string;
  estado: EstadoCambio;
  /** Impacto en el costo con cargo a la línea base o a las reservas, en soles */
  impactoCosto: number;
  resumen: string;
  /** Ventana en que se aplicó el cambio aprobado */
  implementada?: { desde: string; hasta: string };
  /** Proceso de control donde se sigue el cambio */
  control: string[];
}

export const SOLICITUDES_CAMBIO: SolicitudCambio[] = [
  {
    codigo: 'SC-R01',
    titulo: 'Adelantar la compra del repetidor Wi-Fi y cable de red (R3.2.1)',
    afecta: ['Recursos'],
    solicitante: 'Analista de Infraestructura',
    solicitada: '2026-10-07',
    decidida: '2026-10-14',
    estado: 'Aprobado',
    impactoCosto: 0,
    resumen: 'La compra bloqueaba 1.3.3. Se adquirió con el presupuesto ya asignado, sin impacto en la línea base de costos.',
    control: ['6.5'],
  },
  {
    codigo: 'SC-R02',
    titulo: 'Reprogramar el despliegue de la base central del piloto (1.3.16)',
    afecta: ['Cronograma', 'Recursos'],
    solicitante: 'Líder del Proyecto',
    solicitada: '2026-11-02',
    decidida: '2026-11-30',
    implementada: { desde: '2026-11-03', hasta: '2026-11-13' },
    estado: 'Aprobado',
    impactoCosto: 0,
    resumen:
      'La base central no quedó desplegada el 30/10 (IR-03). Se reprogramó el despliegue con horas del Analista de Sistemas, dentro de la holgura y sin mover el Gate 1. El comité del 30/11 la cerró formalmente junto con SC-03.',
    control: ['3.3', '6.5'],
  },
  {
    codigo: 'SC-03',
    titulo: 'Reemplazar Odoo Community en servidor propio por Odoo Online',
    afecta: ['Alcance', 'Cronograma', 'Costos', 'Recursos'],
    solicitante: 'Líder del Proyecto',
    solicitada: '2026-11-30',
    decidida: '2026-11-30',
    implementada: { desde: '2026-12-01', hasta: '2026-12-10' },
    estado: 'Aprobado',
    impactoCosto: 0,
    resumen:
      'Alquilar una máquina virtual es caro y el crédito de Azure venció el 01/12/2026. Se usa Odoo Online en su plan gratuito con la app Ventas, sin ningún pago. Las actividades que requieren Inventario quedan pendientes. Aplicado del 01/12 al 10/12/2026, con las líneas base V1.1 publicadas el 10/12/2026.',
    control: ['2.5', '3.3', '4.4', '6.5'],
  },
];

export const cambioPorCodigo = (codigo: string) => SOLICITUDES_CAMBIO.find((c) => c.codigo === codigo);
