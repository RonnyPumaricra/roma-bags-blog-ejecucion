# ADENDA SC-03 A LA POLÍTICA DE RESPALDO, RETENCIÓN Y SEGURIDAD (EDT 1.3.12 Y 1.3.13)

| DATOS DE LA ADENDA | REGISTRO OFICIAL |
| --- | --- |
| **Documentos originales:** | Política de Respaldo, Retención y Seguridad (1.3.12) y su acta de aprobación (1.3.13, 23/10/2026) |
| **Cambio que la origina:** | SC-03, aprobada el 30/11/2026 |
| **Fecha:** | 08/12/2026 |
| **Responsable:** | Analista de Infraestructura, con la Gerencia General |

## 1. Qué cambia

La política se aprobó pensando en una base que administraba el equipo. Con SC-03, Odoo S.A. aloja la base de Odoo y
hace los respaldos automáticos. La base central del piloto (R4.2.2) mantiene su esquema hasta que se retire en 1.5.13.

## 2. Cumplimiento de cada componente en Odoo Online

| Componente aprobado en 1.3.13 | Cómo se cumple en Odoo Online |
| --- | --- |
| Respaldo diario incremental | Lo hace Odoo automáticamente y lo replica en más de un centro de datos. |
| Respaldo semanal completo | Odoo conserva respaldos semanales por 4 semanas. Además, cada lunes se descarga un respaldo completo (ZIP) desde el gestor de bases de datos y se guarda en la carpeta del proyecto en Google Drive (R5.2.3). |
| Plazos de retención | Odoo guarda 14 respaldos completos por al menos 3 meses: diarios por 7 días, semanales por 4 semanas y mensuales por 3 meses. Las copias descargadas se conservan hasta el cierre y después pasan al Comité de Datos. |
| Acceso por roles | Solo la Gerencia (administradora de la base) y el responsable técnico pueden descargar respaldos. La carpeta de Drive tiene el mismo acceso restringido. |
| Respaldo visible y verificable por la Gerencia | La Gerencia hace por sí misma la primera descarga, con acompañamiento del equipo, antes del 10/12/2026. |

## 3. Límites que se aceptan

- Odoo declara un objetivo de recuperación de 24 horas de datos y de 6 a 24 horas de servicio, sin garantía
  contractual. La descarga semanal propia reduce esa dependencia.
- La restauración de un respaldo se coordina con el soporte de Odoo o se prueba en una base duplicada. El
  procedimiento exacto se verifica en el ensayo de corte (1.5.10).
- Cuando se escribió esta adenda no se había confirmado que la descarga de respaldos esté disponible en el plan
  gratuito. Si no lo estuviera, no se contrata otro plan: el
  respaldo del proyecto siguen siendo la base del piloto y el Excel.
