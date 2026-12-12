# ADENDA CC-001 AL INFORME DE VALIDACIÓN DE COMPATIBILIDAD DEL MODELO CON ODOO (EDT 1.3.9)

| DATOS DE LA ADENDA | REGISTRO OFICIAL |
| --- | --- |
| **Documento original:** | Informe Técnico de Validación de Compatibilidad del Modelo de Datos del Piloto con Odoo Community (27/10/2026) |
| **Cambio que la origina:** | CC-001, aprobada el 30/11/2026 |
| **Fecha:** | 03/12/2026 |
| **Responsable:** | Analista de Sistemas |

## 1. Qué cambia

El informe validó el modelo contra **Odoo Community**. Con CC-001 el sistema pasa a ser **Odoo Online**, que usa la
edición Enterprise en su última versión. El informe original no se modifica; esta adenda indica cómo se lee
desde ahora.

## 2. Ratificación por entidad

| Entidad del piloto | App de Odoo Online | Plan en que está disponible |
| --- | --- | --- |
| Producto (con variantes) | Ventas (productos y variantes) | Standard (por contratar) |
| Cliente | Ventas (contactos) | Standard (por contratar) |
| Pedido | Ventas (órdenes de venta) | Standard (por contratar) |
| Stock | Inventario | Standard (por contratar) |
| Despacho | Inventario (entregas) | Standard (por contratar) |
| Taller | Inventario (almacenes) | Standard (por contratar) |

## 3. Conclusión

- Las seis entidades siguen siendo compatibles con la configuración estándar, **sin desarrollo a medida**, en el plan Standard,
  que incluye Ventas e Inventario. Es además una condición del servicio, porque Odoo Online no admite módulos personalizados.
- Las reglas de validación se configuran con las opciones estándar. Si alguna necesitara Studio, que solo está en el
  plan Personalizado, se presenta una nueva solicitud de cambio.
