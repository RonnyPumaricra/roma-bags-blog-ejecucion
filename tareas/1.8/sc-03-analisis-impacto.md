# ANÁLISIS DE IMPACTO DE LA SOLICITUD DE CAMBIO SC-03

| DATOS GENERALES DEL PROYECTO Y DEL ENTREGABLE | REGISTRO OFICIAL |
| --- | --- |
| **Código de la solicitud:** | SC-03 · De Odoo Community en servidor propio a Odoo Online |
| **Entregable:** | C-2 · Análisis de impacto |
| **Responsable:** | Líder del Proyecto, con los Analistas de Sistemas, Infraestructura y Calidad |
| **Fecha:** | 30/11/2026, presentado en el comité semanal junto con la solicitud |

## 1. Edición y planes de Odoo Online

El Acta y la línea base V1.0 dicen "Odoo Community". **Odoo Online no usa Odoo Community.** Usa la edición que
aloja Odoo S.A. (Enterprise), en su última versión. Desde este cambio, el proyecto usa **Odoo Online**.

| Plan | Qué incluye | Precio de referencia* |
| --- | --- | --- |
| Una aplicación gratis | Una sola app y las apps de las que depende, usuarios ilimitados, sin plazo | Gratis |
| Estándar | Todas las apps, sin módulos personalizados | CAD 35,20 por usuario al mes (pago anual) o CAD 44,00 (pago mensual) |
| Personalizado | Todas las apps, más Studio, multiempresa y API externa | CAD 57,90 (anual) o CAD 73,00 (mensual) |

Nota (*): precios de odoo.com/pricing consultados en diciembre de 2026 para Perú, que el sitio muestra en dólares canadienses.
Se confirman al contratar.

**Reglas que condicionan el proyecto:**

- La app elegida es **Ventas**. Sus dependencias, como Facturación, también son gratis.
- **Inventario no es una dependencia de Ventas.** Instalarla convierte la base en plan Estándar, de pago, así que **no
  se instala**.
- Instalar **Studio** convierte la base en plan Personalizado.
- Odoo Online **no admite módulos personalizados ni módulos de la tienda de apps**.

## 2. Alcance

Las fases 1.1 a 1.3 no cambian. Desde la fase 1.4 Integrar:

| EDT | V1.0 | V1.1 |
| --- | --- | --- |
| 1.4.1 | Seleccionar y contratar servidor de despliegue | Sin cambio. Terminada el 18/11; queda como trabajo realizado. |
| 1.4.2 | Instalar SO y dependencias en servidor | Sin cambio. Terminada el 28/11; queda como trabajo realizado. |
| 1.4.3 | Instalar y verificar Odoo Community | Activar y verificar Odoo Online (plan Una aplicación gratis: Ventas) |
| 1.4.4 | Configuración inicial de Odoo, compañía y almacenes | Configuración inicial de Odoo Online, compañía y equipo de ventas |
| 1.4.9 | Cargar catálogo y variantes en entorno de pruebas | Cargar catálogo y variantes en la base de pruebas de Odoo Online |
| 1.4.10 | Migrar registros del piloto a Odoo de pruebas | Migrar registros del piloto a la base de pruebas de Odoo Online |
| 1.5.10 | Ensayo de corte y respaldo de producción | Ensayo de corte y descarga de respaldo de Odoo Online |
| 1.5.12 | Despliegue final y salida en vivo Odoo | Salida en vivo en Odoo Online |

- El paquete EDT-1.4.01 pasa a llamarse **Odoo Online y base de prueba**.
- Siguen siendo **92 actividades** y 17 paquetes; no se agregan actividades.
- **Pendientes por requerir Inventario:** 1.4.12 a 1.4.15, 1.4.18 y 1.4.19 (stock, talleres y despacho). Siguen en la
  EDT; el stock se sigue en la base del piloto y en Excel.
- Los requisitos REQ-01 a REQ-10 no cambian.

## 3. Cronograma

- No cambian las fechas de las fases, de los hitos ni de los gates. Gate 2 sigue el 08/03/2027 y la salida en vivo
  el 31/03/2027.
- El cambio se aplica del 01/12 al 10/12/2026:

| Fecha | Trabajo |
| --- | --- |
| 01/12 | Se deja de usar la VM de Azure y se inicia la activación de Odoo Online con la app Ventas |
| 07/12 – 09/12 | Se redactan las adendas de 1.3.9, 1.3.12/1.3.13 y 1.3.20 |
| 10/12 | Se publican las líneas base V1.1 y se cierra el cambio |

## 4. Costos

| Partida | V1.0 | V1.1 presupuestado | Gasto previsto |
| --- | ---: | ---: | ---: |
| R4.2.1 VPS / hosting | S/ 200,00 | S/ 200,00 | S/ 0,00 |
| R5.1.2 Dominio y SSL | S/ 60,00 | S/ 60,00 | S/ 0,00 |
| Odoo Online, plan gratuito | — | S/ 0,00 | S/ 0,00 |
| **Costos directos / BAC** | **S/ 40.365,00 / S/ 43.594,20** | **Sin cambio** | **S/ 260,00 de ahorro** |

No se usa la reserva de contingencia ni la de gestión.

## 5. Recursos

- **R4.2.1 y R5.1.2:** no se contratan; el monto queda sin gastar.
- **R5.1.1:** Odoo Online, plan Una aplicación gratis (Ventas), usuarios ilimitados, S/ 0.
- **R5.1.3:** plan Estándar, solo como posibilidad posterior al proyecto.
- **Usuarios:** en el plan gratuito se configuran todos los que se necesiten, porque los usuarios son ilimitados.
  Se crea uno por rol de la contraparte (Gerencia como administradora, Ventas, Producción, Empaque y despacho) y uno
  por integrante del equipo consultor.
- **Equipo:** el Analista de Infraestructura ya no administra un servidor. Se reprograma su capacitación sobre
  "despliegue de Odoo en VPS" y pasa a ser sobre la administración de Odoo Online.

## 6. Riesgos

| Riesgo | Respuesta |
| --- | --- |
| Las validaciones de 1.4.16 a 1.4.18 necesitan Studio, que solo existe en el plan Personalizado | Configurarlas con campos obligatorios, rutas y reglas estándar. Si no alcanza, se presenta una nueva solicitud de cambio. |
| Sin Inventario no se completan el flujo de stock y despacho ni los criterios de Gate 2 | Mantener el stock en la base del piloto y en Excel; decidir más adelante con una nueva solicitud de cambio. |
| Los respaldos los controla un tercero | Odoo guarda 14 respaldos completos por al menos 3 meses (diarios por 7 días, semanales por 4 semanas y mensuales por 3 meses) en varios centros de datos. Además, el equipo descarga una copia semanal (adenda a 1.3.12). |
| Los datos quedan alojados fuera del Perú | Se informa a la Gerencia y al Comité de Datos. Los datos de clientes ya están clasificados en 1.3.6. |
| Las bases duplicadas para pruebas expiran a los 15 días (máximo 5 por base) | Se usan solo para ensayos puntuales (1.5.10). La base de pruebas principal es la propia base de Odoo Online hasta la salida en vivo. |

## 7. Calidad y documentos aprobados afectados

| Documento | Tratamiento |
| --- | --- |
| 1.3.9 Compatibilidad del modelo con Odoo Community | Adenda. Las seis entidades siguen siendo compatibles sin desarrollo a medida. Producto, Cliente y Pedido van en Ventas; Stock, Despacho y Taller necesitan Inventario y quedan pendientes. |
| 1.3.12 y 1.3.13 Política de respaldo | Adenda. Los respaldos automáticos de Odoo cubren el respaldo diario y una descarga semanal cubre el completo. La Gerencia sigue pudiendo verificarlos por sí misma. |
| 1.3.20 Protocolo de coexistencia y corte | Adenda. "Odoo de pruebas" pasa a ser la base de Odoo Online antes de la salida en vivo. El plan de vuelta atrás agrega la descarga del respaldo antes del corte. |
| Restricción del Acta "entorno de pruebas separado del productivo" | Se cumple. Hasta la salida en vivo la fuente oficial es el piloto y el Excel, y la base de Odoo Online es solo de pruebas. Desde la salida en vivo, las pruebas se hacen en bases duplicadas en modo de prueba, sin correos ni pagos reales. |

El Acta de Constitución firmada no se reescribe. El cambio queda registrado en 1.8 y en las líneas base V1.1.

## 8. Recomendación

Aprobar SC-03 solo con el plan gratuito, sin ningún pago, y aplicarlo del 01/12 al 10/12/2026.

## Fuentes

- Solicitud de cambio SC-03 (C-1).
- Líneas base de alcance, cronograma, costos y recursos V1.0.
- Odoo: precios (odoo.com/pricing), documentación de Odoo Online y SLA de Odoo Online.
