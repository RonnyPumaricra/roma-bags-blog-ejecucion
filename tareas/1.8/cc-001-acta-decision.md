# ACTA DE DECISIÓN DE LA GERENCIA: SOLICITUD DE CAMBIO CC-001

| DATOS GENERALES DEL PROYECTO Y DEL ENTREGABLE | REGISTRO OFICIAL |
| --- | --- |
| **Código EDT:** | 1.1.6 Registro de cambios, incidentes y decisiones · Proceso PMBOK 8: 1.8 Evaluar e Implementar Cambios |
| **Identificador del cambio:** | CC-001 |
| **Organización / Cliente:** | ROMA BAG'S |
| **Nombre del Proyecto:** | Transformación Digital y Gobernanza de Datos ROMA BAG'S |
| **Nombre del Entregable:** | Acta de decisión de la Gerencia sobre la solicitud de cambio CC-001 |
| **Documento evaluado:** | Solicitud de cambio CC-001 y evaluación de impacto (30/11/2026) |
| **Fecha de la reunión:** | 30/11/2026, comité semanal de seguimiento |
| **Modalidad:** | Presencial, en el taller |

## 1. Propósito

Dejar constancia de la decisión de la Gerencia General sobre la solicitud de cambio CC-001, que propone pasar de Odoo Community instalado en un servidor propio a Odoo web (Odoo Online), y de las condiciones con que se aprueba. El Acta de constitución exige que los cambios de alcance, cronograma o presupuesto los apruebe la Gerencia en el Registro de Control de Cambios.

## 2. Participantes

| Rol | Nombre |
| --- | --- |
| Gerencia General (patrocinadora) | Nathaly Milagros Rupay Vega |
| Socio / Jefe de Producción | Eliud Cavero |
| Líder del Proyecto | Maria Camargo Rojas |
| Analista de Infraestructura | Equipo Consultor UNTELS |

## 3. Resumen de lo presentado

| Aspecto | Contenido de CC-001 |
| --- | --- |
| Motivo | El crédito de evaluación de Azure del servidor (1.4.1 y 1.4.2) vence el 01/12/2026 y Roma Bag's no tiene personal de TI para administrar un servidor después del cierre. |
| Alternativa recomendada | Odoo web (Odoo Online), alojado y mantenido por el proveedor. Se descartan el hosting de pago y la continuidad en Azure. |
| Alcance | Sale la contratación, instalación y administración del servidor. Funciones, exclusiones y criterios de los gates no cambian. |
| Cronograma | 1.4.1 a 1.4.3 se reemplazan por el aprovisionamiento de la instancia (01/12/2026). 1.4.4 pasa al 16/12/2026 y 1.4.5 al 18/12/2026. El Gate 2 se mantiene el 08/03/2027. |
| Costos | El BAC (S/ 43.594,20) no cambia. Los S/ 260,00 de R4.2.1 y R5.1.2 se reservan para la suscripción del plan Standard. Pagar desde ahora las 19 cuentas de la matriz de 1.4.5 sería un gasto innecesario en la etapa de construcción, cuando solo trabaja el equipo en la base de pruebas. |
| Riesgos | Se registran la activación de la suscripción a tiempo (R-04) y los datos de clientes en servidores de terceros (R-11). |

## 4. Decisión

| Interesado | Decisión |
| --- | --- |
| Gerencia General | **Aprueba** el cambio de plataforma a Odoo web, el plan Standard y la reprogramación del cronograma, con las condiciones de la sección 5. |
| Socio / Jefe de Producción | Conforme, siempre que la base de pruebas siga separada de la de producción antes de la UAT. |
| Líder del Proyecto | Registra la decisión en el Registro de Control de Cambios y publica las líneas base V1.1. |

**Resultado: CC-001 aprobado el 30/11/2026.**

## 5. Condiciones de la aprobación

| N.º | Condición | Responsable | Plazo | Estado al 11/12/2026 |
| --- | --- | --- | --- | --- |
| 1 | Contratar el plan Standard de forma escalonada: se activa con la cuenta administradora al configurar Inventario (1.4.4) y las demás cuentas se suman por rol cuando cada perfil entra a trabajar, a más tardar antes de la UAT (1.4.23 a 1.4.25). El pago se cubre primero con los S/ 260,00 de R4.2.1 y R5.1.2; un excedente se tramita contra la contingencia por 1.8. | Gerencia General | Desde 1.4.4 (16/12/2026) | Aprobada · pago diferido hasta su uso |
| 2 | Actualizar la política de respaldo (1.3.12 y 1.3.13) y el protocolo de corte (1.3.20) antes del ensayo de corte. | Analista de Infraestructura / Líder del Proyecto | Antes de 1.5.10 | Cumplida: adendas del 04/12 y 07/12/2026 |
| 3 | Mantener el Gate 2 el 08/03/2027 como fecha objetivo. | Líder del Proyecto | Hasta el Gate 2 | En cumplimiento |

## 6. Acuerdos

- Crear la instancia de Odoo web el 01/12/2026 a nombre de Roma Bag's, con la Gerencia como titular (acta 1.4.1 a 1.4.3).
- No pagar suscripciones antes de que se necesiten: durante la construcción no se activan las 19 cuentas.
- No cargar datos reales en Odoo web hasta revisar las condiciones de privacidad del proveedor (R-11).
- Revalidar el modelo de datos del piloto (1.3.9) con la plataforma nueva.
- Conservar las actas de 1.4.1 y 1.4.2 como evidencia y como lección aprendida (1.5.19).

## 7. Aprobación

| Rol | Nombre | Firma | Fecha |
| --- | --- | --- | --- |
| Gerencia General | Nathaly Milagros Rupay Vega | | 30/11/2026 |
| Socio / Jefe de Producción | Eliud Cavero | | 30/11/2026 |
| Líder del Proyecto | Maria Camargo Rojas | | 30/11/2026 |

## Fuentes

- Acta de Constitución del Proyecto.
- Solicitud de cambio CC-001 y evaluación de impacto (EDT 1.1.6).
- Registro de Control de Cambios (EDT 1.1.6).
