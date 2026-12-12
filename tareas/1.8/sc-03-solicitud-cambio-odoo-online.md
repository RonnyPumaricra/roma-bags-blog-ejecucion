# SOLICITUD DE CAMBIO SC-03: REEMPLAZAR ODOO COMMUNITY EN SERVIDOR PROPIO POR ODOO ONLINE

| DATOS GENERALES DEL PROYECTO Y DEL ENTREGABLE | REGISTRO OFICIAL |
| --- | --- |
| **Código de la solicitud:** | SC-03 |
| **Entregable:** | C-1 · Solicitud de cambio |
| **Proceso:** | 1.8 Evaluar e Implementar Cambios; control en 2.5, 3.3, 4.4 y 6.5 |
| **Solicitante:** | Líder del Proyecto (Maria Camargo Rojas) |
| **Fecha de presentación:** | 30/11/2026, comité semanal de seguimiento |
| **Destinatario:** | Gerencia General (Nathaly Milagros Rupay Vega), que aprueba los cambios según el Acta de Constitución |
| **Paquetes afectados:** | EDT-1.4.01 a EDT-1.4.05 y EDT-1.5.03; las fases 1.1 a 1.3 no cambian |

## 1. Situación actual

La línea base V1.0 prevé instalar **Odoo Community** en un servidor propio: seleccionarlo y contratarlo (1.4.1),
instalar el sistema operativo y las dependencias (1.4.2) e instalar Odoo (1.4.3), con un VPS (R4.2.1, S/ 200) y un
dominio con certificado SSL (R5.1.2, S/ 60).

Las actividades 1.4.1 y 1.4.2 se ejecutaron sobre una máquina virtual Ubuntu Server 24.04 LTS en Microsoft Azure,
con crédito de evaluación y sin costo. Ese crédito **vence el 01/12/2026**.

## 2. Cambio solicitado

Usar **Odoo Online**, el servicio en la nube de Odoo S.A., en lugar de Odoo Community en servidor propio:

| Plan de Odoo Online | Qué se usa | Costo |
| --- | --- | ---: |
| **Una aplicación gratis** | App Ventas con sus dependencias y usuarios ilimitados | S/ 0 |

No se contrata ningún plan de pago ni se alquila un servidor.

## 3. Justificación

1. **Alquilar una máquina virtual es caro** y el crédito de Azure vence el 01/12/2026. Queda poco tiempo para la
   revisión final y el proyecto no debe pagar nada durante el desarrollo.
2. **Roma Bag's no tiene área de TI**, una restricción del Acta. Un servidor propio deja a la empresa a cargo de las
   actualizaciones, la seguridad, PostgreSQL y los respaldos cuando termine el proyecto, y el soporte posterior al
   cierre está fuera del alcance.
3. **Menos mantenimiento.** Odoo Online incluye hosting, actualizaciones, subdominio con SSL y respaldos
   automáticos. El VPS y el dominio dejan de ser necesarios.
4. **Sin costo.** El plan «Una aplicación gratis» no tiene límite de usuarios ni de tiempo.

## 4. Alternativas consideradas

| Alternativa | Resultado |
| --- | --- |
| Pagar un VPS al vencer el crédito de Azure y seguir con Odoo Community | Descartada: mantiene la carga técnica sin TI interna y obliga a migrar después a Odoo Online. |
| Odoo.sh | Descartada: está pensado para módulos a medida, que el proyecto no necesita, y cuesta más. |
| **Odoo Online, plan gratuito con Ventas** | **Propuesta.** |

## 5. Impacto resumido

El detalle está en el análisis de impacto (C-2).

- **Alcance:** cambia el enunciado de las actividades 1.4.3, 1.4.4, 1.4.9, 1.4.10, 1.5.10 y 1.5.12. Siguen siendo 92
  actividades. 1.4.1 y 1.4.2 quedan como trabajo realizado. Las actividades que requieren Inventario quedan pendientes.
- **Cronograma:** no cambian las fechas de las fases, de los hitos ni de los gates.
- **Costos:** sin costo. El BAC no cambia, no se usan las reservas y los S/ 260 del VPS y del dominio quedan sin gastar.
- **Edición:** el proyecto pasa de Odoo Community a la edición que aloja Odoo Online (Enterprise).

## 6. Decisión solicitada

Aprobar el cambio el 30/11/2026, antes de que venza el crédito, y aplicarlo del 01/12 al 10/12/2026. Las líneas
base V1.1 se publican el 10/12/2026.

## Fuentes

- Acta de Constitución del Proyecto.
- Entregables 1.4.1 (selección del servidor) y 1.4.2 (instalación del sistema operativo).
- Línea base de costos y RBS V1.0.
- Página de precios de Odoo (odoo.com/pricing) y SLA de Odoo Online, consultados en diciembre de 2026.
