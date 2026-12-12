---
layout: ../../layouts/LineaBase.astro
id: costos
---

## Presupuesto

Estimación académica aproximada por analogía, en soles.

| Concepto | Monto |
| --- | ---: |
| Recursos humanos | S/ 39.680,00 |
| Materiales, servicios y logística | S/ 685,00 |
| **Costos directos** | **S/ 40.365,00** |
| Reserva de contingencia (8 %) | S/ 3.229,20 |
| **Línea base de costos (BAC)** | **S/ 43.594,20** |
| Gastos de representación | S/ 450,00 |
| Reserva de gestión (5 % del BAC) | S/ 2.179,71 |
| **Presupuesto total** | **S/ 46.223,91** |

**V1.1 (CC-001):** el BAC no cambia. El proyecto usa Odoo web, así que no se paga servidor. Los S/ 200 del VPS y los
S/ 60 del dominio se reservan para la suscripción. El plan Standard está aprobado
con pago escalonado: no se paga durante la construcción y se activa con la cuenta administradora al configurar
Inventario (16/12/2026); las demás cuentas se suman por rol antes de la UAT. Un excedente se tramita contra la
contingencia por 1.8, sin cambiar el BAC.

La reserva de gestión no forma parte del BAC: usarla requiere aprobación de la Gerencia mediante
[1.8 Evaluar e Implementar Cambios](/proceso/1.8).

## Costo directo por fase

| Fase | Actividades e hitos | Horas | Costo directo |
| --- | ---: | ---: | ---: |
| 1.1 Dirección y planificación | 7 | 314 | S/ 9.420,00 |
| 1.2 Diagnóstico AS-IS/TO-BE | 9 | 168 | S/ 4.332,00 |
| 1.3 Cimentar | 24 | 346 | S/ 9.115,00 |
| 1.4 Integrar | 29 | 350 | S/ 9.156,00 |
| 1.5 Optimizar y cerrar | 23 | 300 | S/ 8.342,00 |
| **Total** | **92** | **1.478** | **S/ 40.365,00** |

## Pagos por gate

| Pago | Vinculado a | Porcentaje | Monto |
| --- | --- | ---: | ---: |
| Pago 1 | Inicio y Gate 1 (17/11/2026) | 40 % | S/ 18.489,56 |
| Pago 2 | Gate 2 (08/03/2027) | 35 % | S/ 16.178,37 |
| Pago 3 | Gate 3 y cierre (21/04/2027) | 25 % | S/ 11.555,98 |

## Documentos

- [Matriz de costos (92 actividades e hitos).csv](/documentos/lineas-base/matriz-costos.csv)
