# ADENDA SC-03 AL PROTOCOLO DE COEXISTENCIA CON EXCEL Y CORTE A ODOO (EDT 1.3.20)

| DATOS DE LA ADENDA | REGISTRO OFICIAL |
| --- | --- |
| **Documento original:** | Protocolo de Coexistencia con Excel y Corte a Odoo (06/11/2026) |
| **Cambio que la origina:** | SC-03, aprobada el 30/11/2026 |
| **Fecha:** | 09/12/2026 |
| **Responsable:** | Líder del Proyecto |

## 1. Qué cambia

Las reglas de coexistencia de la sección 3 no cambian. Cambia cómo se leen los criterios de corte y lo que pasa en
el corte, porque Odoo ya no se instala en un servidor propio.

## 2. Criterios de corte

| Criterio | Cómo se lee con Odoo Online |
| --- | --- |
| Migración conciliada | "Odoo de pruebas" es la base de Odoo Online antes de la salida en vivo. Los registros del piloto se migran y se concilian ahí (1.4.10 y 1.4.11). |
| Pruebas de aceptación aprobadas | La UAT se hace en la misma base. En el plan gratuito solo cubre Ventas; stock y despacho quedan pendientes, así que el corte completo no puede declararse todavía. |
| Responsable de fuente oficial | Sin cambio. Además es la administradora de la base de Odoo Online. |
| Plan de corte aprobado | Debe incluir la limpieza de los datos de prueba y la migración final (1.5.11) antes de declarar la salida en vivo. |

## 3. En el momento del corte

Se agregan dos pasos a la sección 5 del protocolo:

- **Antes del paso 1:** se descarga un respaldo completo de Odoo Online y se guarda en Drive, según la adenda a 1.3.12.
- **Después del paso 3:** las pruebas de cambios posteriores se hacen en bases duplicadas en modo de prueba, que
  desactivan correos, pagos y entregas. Así se mantiene el entorno de pruebas separado del productivo que exige el
  Acta.

## 4. Vuelta atrás

Si el corte falla, el piloto (que queda en solo lectura) y el Excel histórico siguen disponibles, como dice el
protocolo. Odoo Online se restaura desde el respaldo descargado antes del corte.
