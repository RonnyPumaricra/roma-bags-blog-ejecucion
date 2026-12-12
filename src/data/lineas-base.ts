import type { DominioId } from './procesos';

export type LineaBaseId = 'alcance' | 'cronograma' | 'costos' | 'recursos';

export interface LineaBase {
  id: LineaBaseId;
  nombre: string;
  dominio: DominioId;
  /** Proceso que la controla */
  control: string;
}

/** v1.1: publicada el 10/12/2026, tras aprobar la Gerencia el 30/11/2026 la solicitud de cambio SC-03 (Odoo Online) */
export const VERSION_LINEAS_BASE = 'v1.1';

export const LINEAS_BASE: LineaBase[] = [
  { id: 'alcance', nombre: 'Alcance', dominio: 'alc', control: '2.5' },
  { id: 'cronograma', nombre: 'Cronograma', dominio: 'cro', control: '3.3' },
  { id: 'costos', nombre: 'Costos', dominio: 'fin', control: '4.4' },
  { id: 'recursos', nombre: 'Recursos', dominio: 'rec', control: '6.5' },
];

export const lineaBasePorId = (id: string) => LINEAS_BASE.find((l) => l.id === id);
