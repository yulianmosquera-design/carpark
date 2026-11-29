# EVIDENCIA DE APRENDIZAJE 3: DISEÑO SISTEMA DE INFORMACIÓN – ITERACIÓN 3
## PARQUEADERO "AUTOS COLOMBIA"
### GESTIÓN DE PAGOS, FACTURACIÓN ELECTRÓNICA Y CONTROL DE CAJA (INTEGRACIÓN GLOBAL DE LAS 3 ITERACIONES)

---

**Institución Universitaria Digital de Antioquia (IU Digital)**  
**Facultad de Ingeniería**  
**Programa:** Ingeniería de Software y Sistemas  
**Asignatura:** Electiva I – Diseño Sistema de Información  
**Estudiante:** Yulian Germayony Mosquera Cetre  
**Docente Asesor:** Esteban Montolla  
**Fecha de Entrega:** Noviembre de 2026  
**Repositorio Oficial GitHub:** [https://github.com/yulianmosquera-design/carpark](https://github.com/yulianmosquera-design/carpark)

---

## TABLA DE CONTENIDO

1. [PORTADA](#portada)
2. [INTRODUCCIÓN](#1-introducción)
3. [OBJETIVOS DE LA ITERACIÓN 3](#2-objetivos-de-la-iteración-3)
4. [REQUERIMIENTOS FUNCIONALES Y NO FUNCIONALES (GESTIÓN DE PAGOS)](#3-requerimientos-funcionales-y-no-funcionales)
   - 4.1 Requerimientos Funcionales de Gestión de Pagos (RF-PAG)
   - 4.2 Requerimientos No Funcionales (RNF)
5. [DIAGRAMAS DE CASOS DE USO DE GESTIÓN DE PAGOS EN STARUML (UML 2.2)](#4-diagramas-de-casos-de-uso-en-staruml)
   - 5.1 Diagrama de Casos de Uso del Módulo de Pagos
   - 5.2 Especificación Detallada de Casos de Uso Clave
6. [HISTORIAS DE USUARIO DE GESTIÓN DE PAGOS CON CRITERIOS GHERKIN](#5-historias-de-usuario-con-criterios-gherkin)
   - 6.1 HU-PAG-01: Cobro y Liquidación de Estadía por Horas con Cambio
   - 6.2 HU-PAG-02: Cobro y Renovación de Mensualidad de Abonado
   - 6.3 HU-PAG-03: Emisión de Factura / Comprobante Electrónico con IVA
   - 6.4 HU-PAG-04: Cierre de Turno y Arqueo Consolidado de Caja
7. [MOCKUPS DE INTERFAZ DE USUARIO (FIGMA / UI DARK THEME)](#6-mockups-de-interfaz-de-usuario)
   - 7.1 Identidad Visual CarPark (Paleta Rojo #FF0000 y Oro #D4AF37)
   - 7.2 Mockup 1: Pantalla Principal de Pagos, Métricas y Flujo de Caja
   - 7.3 Mockup 2: Checkout de Liquidación y Calculadora de Vueltas
   - 7.4 Mockup 3: Comprobante / Factura Electrónica Simplificada
   - 7.5 Mockup 4: Modal de Cierre y Arqueo de Turno
8. [ACTUALIZACIÓN DEL DIAGRAMA DE SECUENCIA (INTEGRACIÓN 3 ITERACIONES)](#7-actualización-del-diagrama-de-secuencia)
9. [ACTUALIZACIÓN DEL DIAGRAMA DE COMPONENTES (INTEGRACIÓN 3 ITERACIONES)](#8-actualización-del-diagrama-de-componentes)
10. [FORMATO DE PLAN DE PRUEBAS RESUMIDO (GESTIÓN DE PAGOS)](#9-formato-de-plan-de-pruebas-resumido)
    - 10.1 Definición y Alcance
    - 10.2 Matriz de Casos de Prueba Resumidos (CP-01 a CP-10)
    - 10.3 Evidencia de Ejecución Automatizada (28 Pruebas - 100% Éxito)
11. [ANEXO: URL DEL REPOSITORIO GITHUB Y ACTUALIZACIÓN DE CÓDIGO](#10-anexo-url-del-repositorio-github)
12. [CONCLUSIONES](#11-conclusiones)
13. [REFERENCIAS BIBLIOGRÁFICAS](#12-referencias-bibliográficas)

---

## 1. INTRODUCCIÓN

En la culminación del ciclo de ingeniería para el parqueadero comercial **"Autos Colombia"**, la **Iteración 3: Gestión de Pagos** representa la fase medular donde convergen la operatividad física y la sostenibilidad financiera del negocio. Habiendo consolidado con éxito el control de accesos en la *Iteración 1* y la administración avanzada de celdas y usuarios en la *Iteración 2*, esta tercera entrega dota al sistema de capacidades completas de facturación, pasarela de cobro multicanal, liquidación impositiva (desglose de IVA), arqueo diario de caja y trazabilidad patrimonial.

En el contexto actual de digitalización y exigencias tributarias, la gestión de pagos no se limita al intercambio de efectivo: demanda integración armónica con medios electrónicos (tarjetas de crédito/débito, transferencias bancarias y billeteras móviles como Nequi y Daviplata), prevención de fraudes, cuadres de turno sin descuadres y expedición de comprobantes fiscalmente válidos.

El presente documento sintetiza la totalidad de los artefactos requeridos por la **Evidencia de Aprendizaje 3 (EA3)** de la asignatura *Electiva I – Diseño Sistema de Información* en la **IU Digital de Antioquia**, presentando los requerimientos funcionales y no funcionales, historias de usuario bajo el estándar **Gherkin**, mockups de alta fidelidad bajo la identidad **CarPark Dark Theme**, diagramas actualizados en **StarUML (UML 2.2)** que integran holísticamente las 3 iteraciones, el plan de pruebas estructurado con certificación de ejecución al 100% y el repositorio oficial de código fuente sincronizado en **GitHub**.

---

## 2. OBJETIVOS DE LA ITERACIÓN 3

### 2.1 Objetivo General
Diseñar, modelar, validar e implementar el módulo de Gestión de Pagos, Facturación y Control de Caja para el sistema de información del parqueadero "Autos Colombia", integrando holísticamente las tres iteraciones del ciclo de desarrollo bajo estándares formales de Ingeniería de Software.

### 2.2 Objetivos Específicos
1. Levantar y formalizar los Requerimientos Funcionales (RF-PAG) y No Funcionales (RNF) asociados al procesamiento de pagos, cálculo impositivo, arqueos y auditoría financiera.
2. Modelar en StarUML el Diagrama de Casos de Uso específico para la Gestión de Pagos bajo la notación UML 2.2.
3. Actualizar el Diagrama de Secuencia del sistema de modo que ilustre el flujo completo e integrado de las tres iteraciones: Entrada/Celda (It. 1) -> Reasignación/Usuario (It. 2) -> Salida/Pago/Arqueo (It. 3).
4. Actualizar el Diagrama de Componentes arquitectónico que incorpore los subsistemas de facturación, pasarelas de pago, repositorio financiero y base de datos relacional en 3FN.
5. Formular las Historias de Usuario con especificación ejecutable en sintaxis Gherkin (Given-When-Then).
6. Construir mockups de alta fidelidad con paleta CarPark Dark Theme (Acentos Rojo `#FF0000` y Oro `#D4AF37`).
7. Estructurar y diligenciar el Formato de Plan de Pruebas Resumido, respaldado por una suite automatizada de 28 pruebas dinámicas con tasa de aprobación perfecta (100%).
8. Mantener sincronizado y documentado el repositorio oficial del proyecto en GitHub.

---

## 3. REQUERIMIENTOS FUNCIONALES Y NO FUNCIONALES

### 3.1 Requerimientos Funcionales de Gestión de Pagos (RF-PAG)
- **RF-PAG-01 (Liquidación y Cobro por Horas):** El sistema debe liquidar automáticamente el importe a pagar a partir de los minutos de permanencia registrados, aplicando la tarifa correspondiente según el tipo de automotor (Automóvil $4.500/hr, Motocicleta $2.500/hr, Camioneta $6.000/hr) con fracción cobrada como hora completa o según política comercial.
- **RF-PAG-02 (Multi-Medio de Pago):** El sistema debe permitir registrar cobros mediante múltiples modalidades: Efectivo, Tarjeta Débito, Tarjeta Crédito y Transferencia electrónica (Nequi / Daviplata), exigiendo código de autorización o voucher en transacciones electrónicas.
- **RF-PAG-03 (Cálculo de Cambio y Control de Efectivo):** Al recibir pagos en efectivo, el sistema debe validar que el monto entregado sea mayor o igual al total facturado y calcular con exactitud matemática el cambio o vueltas a devolver.
- **RF-PAG-04 (Facturación Electrónica Simplificada e IVA):** El sistema debe emitir un comprobante o factura con numeración consecutiva única (`REC-YYYYMMDD-XXXX`), detallando fecha, hora, datos del vehículo, tiempo de permanencia, subtotal (base gravable), IVA discriminado (19%) y total recaudado.
- **RF-PAG-05 (Cobro y Renovación de Mensualidades):** El sistema debe permitir el cobro de mensualidades para clientes abonados, registrando pagos por períodos de 1, 2, 3 o más meses, emitiendo factura y extendiendo la fecha de vencimiento (`fecha_fin`) del contrato de manera inmediata.
- **RF-PAG-06 (Cierre de Turno y Arqueo de Caja):** El sistema debe consolidar en cualquier momento o al finalizar la jornada el total recaudado por medio de pago (Efectivo, Tarjeta, Transferencias), saldo inicial, cantidad de transacciones y generar el acta de cierre (`CIE-YYYYMMDD-XX`) vinculada al cajero en turno.
- **RF-PAG-07 (Auditoría y Anulación de Pagos):** El sistema debe permitir a usuarios administradores consultar el histórico de transacciones, aplicar filtros por fecha o cajero, y registrar motivos justificados en caso de anulación o ajuste contable sin borrado físico.

### 3.2 Requerimientos No Funcionales (RNF)
- **RNF-01 (Precisión Numérica y Consistencia Financiera):** Todas las operaciones aritméticas de tarifas, bases gravables, IVA y cambio deben redondearse a 2 decimales evitando pérdidas por truncamiento.
- **RNF-02 (Transaccionalidad ACID y Concurrencia):** El registro del pago, la actualización de la estadía a `PAGADO` y la liberación de la celda deben ejecutarse dentro de una transacción atómica; si cualquier paso falla, se debe revertir toda la operación (ROLLBACK).
- **RNF-03 (Tiempos de Respuesta en Caja):** El tiempo de procesamiento de cobro y generación de factura debe ser inferior a 1 segundo para evitar congestiones en la talanquera de salida (medición real obtenida: 1.49 ms).
- **RNF-04 (Seguridad y Trazabilidad):** Cada pago y cierre de caja debe registrar indefectiblemente el identificador del usuario cajero autenticado.
- **RNF-05 (Compatibilidad de Impresión Térmica):** Los comprobantes deben poder generarse en formato estándar de 80mm/58mm para impresoras POS térmicas convencionales.

---

## 4. DIAGRAMAS DE CASOS DE USO DE GESTIÓN DE PAGOS EN STARUML (UML 2.2)

### 4.1 Diagrama de Casos de Uso del Módulo de Pagos
El diagrama modela las interacciones entre los actores *Cajero / Operador de Parqueadero*, *Cliente / Conductor* y *Administrador del Sistema* con los 8 casos de uso especializados del subsistema financiero:

*(Ver Figura 1 en el documento HTML anexo para el diagrama vectorial completo).*

### 4.2 Especificación Detallada de Casos de Uso Clave

| Campo | Especificación: CU-PAG-01 (Liquidar y Cobrar Estadía por Horas) |
|---|---|
| **Actor Principal** | Cajero / Operador de Parqueadero |
| **Precondiciones** | Vehículo presente en parqueadero con estadía en estado `EN_PARQUEADERO` |
| **Flujo Principal** | 1. Cajero digita placa o escanea ticket.<br>2. Sistema calcula minutos transcurridos y totaliza importe según tipo vehicular.<br>3. Cajero selecciona medio de pago e ingresa monto entregado.<br>4. Sistema valida importe, calcula cambio e IVA.<br>5. Sistema emite recibo consecutivo `REC-YYYYMMDD-XXXX`, actualiza estadía a `FINALIZADO` y libera la celda. |
| **Excepciones** | E1: Monto recibido en efectivo inferior al total -> Sistema alerta "Monto insuficiente" y detiene el cobro. |
| **Postcondición** | Celda libre, ticket liquidado y transacción almacenada en tabla `pagos`. |

| Campo | Especificación: CU-PAG-06 (Realizar Cierre / Arqueo de Turno) |
|---|---|
| **Actor Principal** | Cajero / Administrador |
| **Precondiciones** | Turno operativo en ejecución con pagos registrados |
| **Flujo Principal** | 1. Usuario solicita cierre de turno en módulo de caja.<br>2. Sistema totaliza en tiempo real cobros por Efectivo, Tarjetas y Transferencias.<br>3. Usuario valida físico contra pantalla e ingresa observaciones de cuadre.<br>4. Sistema guarda registro oficial `CIE-YYYYMMDD-XX` y congela el período. |
| **Postcondición** | Arqueo archivado en base de datos para auditoría y entrega de turno. |

---

## 5. HISTORIAS DE USUARIO DE GESTIÓN DE PAGOS CON CRITERIOS GHERKIN

### Historia de Usuario HU-PAG-01: Cobro y Liquidación de Estadía con Cambio
- **Como:** Cajero de parqueadero.
- **Quiero:** Registrar el cobro de la estadía ingresando el valor recibido en efectivo.
- **Para:** Calcular automáticamente las vueltas del cliente y formalizar la salida.

```gherkin
Escenario: Cobro exitoso en efectivo con cálculo de vueltas
  Dado un automóvil con placa "HQW103" cuya estadía suma un total de $4.500
  Cuando el Cajero selecciona método de pago "EFECTIVO" e ingresa un monto recibido de $10.000
  Y presiona "Registrar Pago y Facturar"
  Entonces el sistema registra el pago con número de recibo "REC-202611-XXXX"
  Y calcula un cambio a devolver de $5.500
  Y la celda queda liberada en estado "DISPONIBLE"
  Y se muestra el comprobante listo para imprimir.

Escenario: Intento de pago con monto recibido insuficiente
  Dado un vehículo por liquidar con total a pagar de $4.500
  Cuando el Cajero intenta registrar el pago con un monto recibido de $2.000 en efectivo
  Entonces el sistema bloquea la transacción
  Y notifica el error "Monto recibido es inferior al total a pagar".
```

### Historia de Usuario HU-PAG-02: Cobro y Renovación de Mensualidad
- **Como:** Operador / Administrador.
- **Quiero:** Cobrar la cuota de mensualidad a un cliente abonado extendiendo su vigencia.
- **Para:** Mantener actualizado su contrato sin interrupción del servicio.

```gherkin
Escenario: Renovación de mensualidad por 1 mes mediante transferencia Nequi
  Dado un cliente abonado con contrato próximo a vencer o vencido
  Cuando el Operador selecciona el abonado, elige "1 Mes" y medio "Transferencia / Nequi"
  Y confirma la recepción del comprobante bancario por $180.000
  Entonces el sistema emite el recibo de pago por $180.000
  Y actualiza la "fecha_fin" del contrato sumándole 1 mes de vigencia
  Y el estado del abonado pasa a "ACTIVA".
```

### Historia de Usuario HU-PAG-03: Cierre y Arqueo de Turno Consolidado
- **Como:** Cajero / Administrador del sistema.
- **Quiero:** Realizar el arqueo de caja al terminar mi turno de trabajo.
- **Para:** Entregar cuentas claras y discriminadas al administrador.

```gherkin
Escenario: Generación de acta de arqueo de caja sin descuadres
  Dado que en el turno se recaudaron $145.000 en efectivo, $95.000 en tarjeta y $180.000 en transferencias
  Cuando el Cajero presiona "Realizar Cierre / Arqueo de Turno" e ingresa la observación "Cuadre conforme"
  Entonces el sistema genera el código de cierre "CIE-202611-XX"
  Y almacena el gran total recaudado de $420.000 con el balance discriminado
  Y el reporte queda archivado en la tabla histórica de cierres.
```

---

## 6. MOCKUPS DE INTERFAZ DE USUARIO (FIGMA / UI DARK THEME)

La interfaz de usuario implementa estrictamente las especificaciones de diseño solicitadas:
- **Estilo Visual:** CarPark Dark Theme con fondos `#0b0f19` y `#121824`.
- **Acento Rojo (`#FF0000`):** Aplicado a acciones decisivas, celdas ocupadas y botones principales de cobro.
- **Acento Oro (`#D4AF37`):** Aplicado a métricas financieras, facturación, cierres de caja y estados de mantenimiento.
- **Acento Verde (`#10B981`):** Aplicado a valores cobrados exitosamente, celdas disponibles y saldo en caja.

---

## 7. ACTUALIZACIÓN DEL DIAGRAMA DE SECUENCIA (INTEGRACIÓN 3 ITERACIONES)

El diagrama de secuencia actualizado unifica el ciclo de vida completo de un vehículo dentro del parqueadero:
1. **Fase 1 (Iteración 1):** Ingreso vehicular, verificación de mensualidad, expedición de ticket térmico y asignación de celda inicial.
2. **Fase 2 (Iteración 2):** Reasignación atómica de celda por reorganización interna y auditoría por usuario operador.
3. **Fase 3 (Iteración 3):** Solicitud de salida, liquidación de minutos, pasarela de cobro multi-método, desglose impositivo de IVA (19%), cálculo de cambio, expedición de comprobante electrónico, liberación atómica de celda y arqueo de caja.

*(Ver Figura 2 en el documento HTML anexo para el diagrama vectorial completo).*

---

## 8. ACTUALIZACIÓN DEL DIAGRAMA DE COMPONENTES (INTEGRACIÓN 3 ITERACIONES)

El diagrama de componentes de software evidencia la estructura N-Tier de la solución:
1. **Capa Presentación:** `SPA Dashboard UI`, `Cell & User Mgmt UI`, `Payments & Cashier UI`, `Invoice Thermal Print`.
2. **Capa Lógica de Negocio:** `ParqueaderoController`, `ParqueaderoService`, `Billing & Cashier Service`, `User & Cell Service`, `ParqueaderoRepository`.
3. **Capa Persistencia:** Base de datos relacional `autos_colombia.db (SQLite3)` con 11 tablas normalizadas en Tercera Forma Normal (3FN).

*(Ver Figura 3 en el documento HTML anexo para el diagrama vectorial completo).*

---

## 9. FORMATO DE PLAN DE PRUEBAS RESUMIDO

### 9.1 Definición y Alcance
El plan de pruebas adopta los lineamientos del estándar **IEEE 829** adaptado para desarrollo evolutivo ágil, cubriendo validaciones de cobro, desglose de IVA, control de cambio, métodos de pago, consistencia transaccional y arqueo.

### 9.2 Matriz de Casos de Prueba Resumidos (CP-01 a CP-10)

| ID Caso | Módulo | Objetivo / Escenario | Datos de Entrada | Resultado Esperado | Resultado Obtenido | Estado |
|---|---|---|---|---|---|---|
| **CP-01** | Pagos | Liquidación automática y cálculo de tarifa por horas | Placa: "HQW103", Tiempo: 75 min, Tipo: Camioneta | Cobro de 2 horas a $6.000 = $12.000 | Liquidado en $12.000 exactos | **APROBADO** |
| **CP-02** | Pagos | Cálculo exacto de cambio devuelto en efectivo | Total: $4.500, Efectivo: $10.000 | Cambio a devolver = $5.500 | Vueltas calculadas: $5.500 | **APROBADO** |
| **CP-03** | Pagos | Regla: Rechazo de pago con monto insuficiente | Total: $4.500, Efectivo: $2.000 | Error: "Monto recibido inferior al total a pagar" | Bloqueado con mensaje de regla de negocio | **APROBADO** |
| **CP-04** | Pagos | Desglose contable de base gravable e IVA (19%) | Total Facturado: $11.900 | Subtotal Base: $10.000, IVA 19%: $1.900 | Desglose contable exacto sin discrepancias | **APROBADO** |
| **CP-05** | Pagos | Pago electrónico mediante Tarjeta | Total: $6.000, Método: TARJETA_DEBITO | Pago aprobado y registrado con método TARJETA | Transacción grabada exitosamente | **APROBADO** |
| **CP-06** | Pagos | Generación consecutiva de factura / recibo | Pago exitoso de estadía | Recibo con estructura `REC-YYYYMMDD-XXXX` | Recibo emitido con numeración única | **APROBADO** |
| **CP-07** | Pagos | Renovación de contrato de mensualidad | Mensualidad ID: 1, Meses: 1, Valor: $180.000 | Fecha fin extendida 1 mes y recibo emitido | Mensualidad renovada y recibo grabado | **APROBADO** |
| **CP-08** | Pagos | Exención de cobro para vehículos con mensualidad activa | Vehículo con mensualidad vigente al salir | Total a pagar: $0, Estado: EXENTO_MENSUALIDAD | Exento de cobro aplicado correctamente | **APROBADO** |
| **CP-09** | Pagos | Arqueo y cierre de turno consolidado | Petición POST /api/pagos/cierre-caja | Acta de cierre `CIE-YYYYMMDD-XX` con balance | Cierre generado con discriminación por medio | **APROBADO** |
| **CP-10** | Rendimiento | Tiempo de procesamiento de pago y facturación | Ejecución completa de cobro y registro | Tiempo inferior al umbral RNF (800 ms) | Procesado en 1.49 ms (ampliamente superado) | **APROBADO** |

### 9.3 Evidencia de Ejecución Automatizada de la Suite de Pruebas
```bash
node test/pruebas_software.js
====================================================================
 RESULTADO FINAL DE LA SUITE DE PRUEBAS:
 Pruebas Totales Ejecutadas: 28
 Pruebas Exitosas (PASSED): 28
 Pruebas Fallidas (FAILED): 0
 Tasa de Éxito: 100.0%
====================================================================
```

---

## 10. ANEXO: URL DEL REPOSITORIO GITHUB

- **URL Oficial del Proyecto:** [https://github.com/yulianmosquera-design/carpark](https://github.com/yulianmosquera-design/carpark)
- **Rama:** `main`
- **Evidencia de Sincronización:** El repositorio contiene el código completo y refactorizado de las tres iteraciones: backend Node.js, base de datos SQLite con script DDL/DML, modelos StarUML (.MDJ y diagramas vectoriales .SVG), frontend CarPark reactivo y suite de 28 pruebas automatizadas.

---

## 11. CONCLUSIONES

1. **Consolidación Integral del Sistema de Información:** La incorporación de la Gestión de Pagos completa el ecosistema operativo de "Autos Colombia", cerrando el ciclo que inicia con la entrada del vehículo y concluye con la facturación y el arqueo de caja.
2. **Seguridad y Control Tributario:** La separación estricta de subtotal e IVA (19%), junto con el cálculo automatizado de cambio y la inmutabilidad de los comprobantes, mitiga riesgos de fuga de capital y discrepancias contables.
3. **Calidad de Software Certificada:** La ejecución de 28 pruebas automatizadas con una efectividad del 100% y tiempos de respuesta promedio de 1.49 ms demuestra la robustez del diseño por capas N-Tier y la eficiencia del motor relacional SQLite3.

---

## 12. REFERENCIAS BIBLIOGRÁFICAS

1. **Pressman, R. S., & Maxim, B. R. (2020).** *Ingeniería del Software: Un enfoque práctico* (9.ª ed.). McGraw-Hill Education.
2. **Sommerville, I. (2019).** *Ingeniería del Software* (10.ª ed.). Pearson Educación.
3. **Object Management Group (OMG). (2017).** *OMG Unified Modeling Language (OMG UML) Superstructure Specification, Version 2.2*.
4. **IEEE Computer Society. (2008).** *IEEE Standard for Software and System Test Documentation (IEEE Std 829-2008)*. IEEE.
5. **Cohn, M. (2004).** *User Stories Applied: For Agile Software Development*. Addison-Wesley Professional.
