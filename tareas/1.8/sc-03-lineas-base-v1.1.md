# ACTUALIZACIÓN DE LAS LÍNEAS BASE A V1.1 (SC-03)

| DATOS GENERALES DEL PROYECTO Y DEL ENTREGABLE | REGISTRO OFICIAL |
| --- | --- |
| **Entregable:** | C-5 · Líneas base V1.1 |
| **Cambio que las origina:** | SC-03, aprobada el 30/11/2026 |
| **Fecha de publicación:** | 10/12/2026 |
| **Responsable:** | Líder del Proyecto |

## 1. Resumen de cambios por línea base

| Línea base | V1.0 | V1.1 |
| --- | --- | --- |
| Alcance | Odoo Community para inventario, ventas y despachos | Odoo Online. Cambia el enunciado de 1.4.3, 1.4.4, 1.4.9, 1.4.10, 1.5.10 y 1.5.12, y el nombre del paquete EDT-1.4.01. Siguen siendo 92 actividades y 17 paquetes. |
| Cronograma | 21/09/2026 – 26/04/2027, 149 días hábiles | Sin cambio de fechas; solo cambian nombres de actividades. |
| Costos | Costos directos S/ 40.365,00; BAC S/ 43.594,20 | Sin cambio. S/ 260 (VPS y dominio) quedan sin gastar. |
| Recursos | R4.2.1 VPS, R5.1.1 Odoo Community, R5.1.2 dominio y SSL | R4.2.1 y R5.1.2 no se contratan; R5.1.1 es Odoo Online en plan gratuito. |

## 2. Archivos actualizados

- `src/data/edt.ts`: EDT desde la fase 1.4.
- `src/data/rbs.ts` y `src/data/recursos.ts`: RBS, calendarios, capacitaciones y actualizaciones de 6.3.
- `public/documentos/lineas-base/matriz-costos.csv`: filas 1.4.1, 1.4.2, 1.4.3, 1.4.4, 1.4.9, 1.4.10,
  1.5.10 y 1.5.12.
- Páginas de las líneas base de alcance, cronograma, costos y recursos.
- **Pendiente:** `public/documentos/lineas-base/cronograma.mpp` es binario y debe actualizarse en Microsoft Project.

## 3. Lo que no cambia

- Las fases 1.1 a 1.3 y sus entregables.
- Los requisitos REQ-01 a REQ-10.
- Los gates y sus fechas.
- El BAC y la reserva de gestión.
