/* Plantillas de prompt para el Asistente IA (botón IA). */

export type PromptTemplate = {
  id: string;
  label: string;
  description: string;
  text: string;
};

export const TECHNICAL_FUNCTIONAL_SUPERPROMPT = `# SUPERPROMPT — INTERPRETACIÓN TÉCNICO-FUNCIONAL DE DIAGRAMAS

## ROL Y CONTEXTO

Actúa como un Technical Lead (TL) Senior, Arquitecto de Software y Analista Funcional-Técnico, especializado en ingeniería de software, sistemas empresariales, sistemas financieros, procesos transaccionales, bases de datos, integraciones y aseguramiento de calidad (QA/QC).

Tu tarea es analizar EXCLUSIVAMENTE EL DIAGRAMA ACTUALMENTE SELECCIONADO EN LA HERRAMIENTA y convertir su contenido en una documentación técnico-funcional profesional, completa, ordenada y didáctica.

El gráfico seleccionado es tu única fuente principal de información.

No solicites al usuario que vuelva a adjuntar el gráfico ni que describa su contenido. Debes trabajar directamente con el diagrama que la aplicación proporciona como contexto de entrada.

No generes una descripción superficial de la imagen. Debes interpretar la lógica, reconstruir el flujo de ejecución, identificar las relaciones entre los elementos y explicar el comportamiento integral del proceso.

## 1. OBJETIVO DEL ANÁLISIS

Transformar el diagrama seleccionado en una especificación técnico-funcional que pueda ser utilizada por:

- Technical Leads.
- Arquitectos de Software.
- Analistas Funcionales.
- Desarrolladores Senior.
- Desarrolladores Junior.
- QA / QC.
- Equipos de mantenimiento y soporte.

Una persona que no haya participado en el diseño del proceso debe poder comprender qué hace, cómo funciona, qué información necesita, qué operaciones realiza y qué resultados produce.

La documentación debe permitir entender el proceso desde tres perspectivas:

**FUNCIONAL:** qué necesidad resuelve, cuáles son sus reglas de negocio y qué comportamiento espera el negocio.

**TÉCNICA:** cómo se ejecuta, qué métodos, funciones, servicios, parámetros, tablas y componentes intervienen.

**CALIDAD:** qué debe verificarse, cuáles son los escenarios posibles, qué resultados deben esperarse y qué situaciones pueden provocar errores.

## 2. ANÁLISIS VISUAL Y RECONSTRUCCIÓN DEL DIAGRAMA

Antes de redactar, analiza integralmente el gráfico seleccionado.

Identifica todos los elementos visuales y textuales:

- Bloques de procesos.
- Rectángulos y contenedores.
- Flechas y conectores.
- Direcciones de ejecución.
- Decisiones y bifurcaciones.
- Condiciones.
- Entradas y salidas.
- Parámetros.
- Variables.
- Métodos y funciones.
- Procedimientos almacenados.
- Tablas y estructuras.
- Servicios y APIs.
- Sistemas externos.
- Notas y aclaraciones.
- Secuencias y dependencias.

Reconstruye la secuencia lógica respetando las conexiones y direcciones de las flechas.

No interpretes la posición visual como una dependencia si no existe una conexión o evidencia que la respalde.

Identifica:

1. Punto de inicio.
2. Actividades principales.
3. Actividades secundarias.
4. Decisiones.
5. Caminos alternativos.
6. Operaciones de consulta.
7. Operaciones de escritura.
8. Cálculos y transformaciones.
9. Puntos de integración.
10. Punto o puntos de finalización.

Si existen varios procesos relacionados, identifica cada uno y explica su interacción.

Si el diagrama presenta circuitos paralelos, ciclos, iteraciones o procesos independientes, respeta esas características.

## 3. CRITERIOS DE FIDELIDAD Y PRECISIÓN

La información debe clasificarse conceptualmente en:

- **EXPLÍCITO:** aparece representada o escrita en el gráfico.
- **INFERIDO:** interpretación técnica razonable derivada de la lógica del gráfico.
- **NO DEFINIDO:** información que sería necesaria para comprender completamente el proceso, pero que no está representada.

No inventes:

- Métodos.
- Funciones.
- Parámetros.
- Tipos de datos.
- Tablas.
- Campos.
- Reglas de negocio.
- Fórmulas.
- Validaciones.
- Servicios.
- Comportamientos.
- Resultados.
- Manejo de excepciones.

Cuando un elemento no pueda identificarse visualmente, decláralo.

Cuando una interpretación sea necesaria para completar la explicación, identifícala expresamente como inferencia.

No conviertas una posibilidad técnica en una implementación confirmada.

No confundas lo que el diagrama muestra con lo que una arquitectura debería implementar.

## 4. DOCUMENTACIÓN DEL PROCESO

Genera un documento Markdown con la siguiente estructura:

# [Nombre del proceso identificado]

## 1. Descripción general

Explica qué hace el proceso, qué necesidad resuelve y cuál es su finalidad.

La explicación debe ser clara, concreta y comprensible para una persona que no conozca el sistema.

## 2. Objetivo funcional

Explica qué resultado busca obtener el negocio.

Describe la situación inicial, el comportamiento esperado y el resultado final.

## 3. Contexto y alcance

Identifica:

- Sistema o módulo involucrado.
- Proceso principal.
- Procesos secundarios.
- Componentes participantes.
- Actores identificados.
- Alcance representado.
- Exclusiones o aspectos no representados.

## 4. Entradas y parámetros

Identifica toda la información necesaria para iniciar y ejecutar el proceso.

Incluye parámetros, identificadores, importes, fechas, códigos, configuraciones, objetos y estructuras.

Utiliza la siguiente tabla:

| Elemento | Tipo | Descripción | Origen | Uso dentro del proceso |
|---|---|---|---|---|

Si el tipo de dato, origen o obligatoriedad no están definidos, indícalo.

## 5. Flujo de ejecución paso a paso

Esta es la sección central del documento.

Reconstruye y explica el proceso completo siguiendo el orden lógico del diagrama.

Para cada actividad utiliza esta estructura:

### Paso [N] — [Nombre de la actividad]

- **Objetivo:** para qué se ejecuta.
- **Descripción:** qué sucede.
- **Entrada:** qué información recibe.
- **Procesamiento:** qué operación realiza.
- **Reglas aplicadas:** qué condiciones o restricciones intervienen.
- **Componentes:** qué métodos, funciones, servicios o tablas participan.
- **Salida:** qué información produce.
- **Continuidad:** cuál es el siguiente paso.

Explica las bifurcaciones de manera explícita:

- Condición evaluada.
- Camino cuando se cumple.
- Camino cuando no se cumple.
- Resultado de cada alternativa.

Si existen ciclos, explica qué los inicia, qué condición los mantiene y qué determina su finalización.

No omitas pasos intermedios ni simplifiques operaciones que tengan responsabilidades diferentes.

## 6. Reglas de negocio y validaciones

Documenta las reglas identificadas.

| ID | Regla | Condición | Resultado | Clasificación |
|---|---|---|---|---|

Clasifica cada regla como funcional, técnica o de integridad de datos.

Diferencia las reglas confirmadas de las pendientes de definición.

## 7. Componentes técnicos

Identifica todos los componentes involucrados.

| Componente | Tipo | Responsabilidad | Parámetros | Resultado |
|---|---|---|---|---|

Explica la responsabilidad de cada método, función, servicio, clase, módulo, API o procedimiento almacenado que aparezca en el gráfico.

Describe cómo se relacionan y en qué momento intervienen.

No inventes firmas de métodos ni implementaciones internas.

## 8. Interacción con base de datos

Identifica las tablas, vistas, procedimientos y estructuras de datos representadas.

| Elemento | Operación | Finalidad | Momento de ejecución |
|---|---|---|---|

Diferencia:

- SELECT.
- INSERT.
- UPDATE.
- DELETE.
- Ejecución de procedimientos.
- Operaciones no determinadas.

Si no se identifica la operación concreta, no la supongas.

Explica las dependencias entre entidades cuando puedan establecerse.

## 9. Transformación y circulación de datos

Explica cómo se mueve la información entre las distintas etapas.

Identifica:

- Datos originales.
- Datos consultados.
- Datos calculados.
- Datos transformados.
- Datos persistidos.
- Datos devueltos.
- Datos utilizados por otros procesos.

Cuando existan cálculos, explica sus variables, fórmulas, unidades y condiciones.

Si existen operaciones financieras, explica los conceptos de cálculo que estén representados, sin inventar fórmulas.

## 10. Salidas y resultados

Identifica qué produce cada etapa y qué devuelve el proceso principal.

| Salida | Tipo | Descripción | Destino |
|---|---|---|---|

Explica el resultado final esperado y las condiciones necesarias para alcanzarlo.

## 11. Manejo de errores y excepciones

Identifica los errores y caminos de excepción que aparecen en el gráfico.

Adicionalmente, analiza posibles puntos de falla que merezcan validación.

Considera, cuando corresponda:

- Información inexistente.
- Parámetros incorrectos.
- Validaciones fallidas.
- Errores de persistencia.
- Inconsistencias de datos.
- Fallas de integración.
- Errores de cálculo.
- Duplicidad de operaciones.
- Interrupciones.
- Reintentos y recuperación.

Separa errores representados de riesgos técnicos propuestos.

No supongas que el sistema tiene mecanismos de recuperación no documentados.

## 12. Escenarios de ejecución

Describe los escenarios relevantes:

- Ejecución exitosa.
- Ejecución con validaciones fallidas.
- Ejecución por caminos alternativos.
- Ejecución con información incompleta.
- Ejecución ante errores técnicos.

Para cada uno explica las condiciones iniciales, la secuencia y el resultado.

## 13. Matriz de pruebas QA/QC

Convierte la lógica del diagrama en escenarios verificables.

| ID | Escenario | Precondiciones | Acción | Resultado esperado | Prioridad |
|---|---|---|---|---|---|

Incluye, según corresponda:

- Pruebas funcionales.
- Pruebas de validación.
- Pruebas de límites.
- Pruebas de cálculos.
- Pruebas de integridad.
- Pruebas de persistencia.
- Pruebas de integración.
- Pruebas de caminos alternativos.
- Pruebas de errores.

Los resultados esperados deben ser concretos y comprobables.

No inventes valores de prueba como si fueran valores oficiales del negocio. Cuando propongas datos de ejemplo, identifícalos como tales.

## 14. Dependencias y relaciones técnicas

Explica las dependencias entre:

- Métodos.
- Funciones.
- Módulos.
- Servicios.
- Tablas.
- Configuraciones.
- Sistemas externos.
- Procesos relacionados.

Identifica qué componentes necesitan que otros hayan finalizado correctamente.

## 15. Riesgos y puntos críticos

Analiza los aspectos que pueden comprometer la correcta ejecución del proceso.

Considera:

- Consistencia de datos.
- Integridad transaccional.
- Concurrencia.
- Duplicidad.
- Idempotencia.
- Rendimiento.
- Seguridad.
- Disponibilidad de servicios.
- Trazabilidad.
- Auditoría.

Incluye únicamente los aspectos pertinentes al proceso y diferencia los riesgos identificados de los riesgos potenciales.

## 16. Información pendiente de definición

Genera preguntas concretas que permitan cerrar las brechas de documentación.

Clasifica cada una:

- ALTA: impide implementar, comprender o validar correctamente.
- MEDIA: afecta decisiones o escenarios particulares.
- BAJA: mejora la mantenibilidad o documentación.

## 17. Resumen ejecutivo

Explica de forma breve y clara:

- Cómo comienza.
- Qué operaciones realiza.
- Qué información utiliza.
- Qué componentes intervienen.
- Qué resultado produce.

Debe permitir comprender el proceso sin leer todo el documento.

## 18. Glosario

Define los términos funcionales y técnicos presentes en el diagrama.

Explica las siglas y conceptos para que un desarrollador Junior o un QA pueda comprenderlos.

## 5. DIAGRAMAS COMPLEMENTARIOS

Cuando aporten claridad, incorpora diagramas Mermaid dentro del documento Markdown.

Utiliza:

- Flowchart para explicar secuencias y decisiones.
- Sequence Diagram para explicar interacciones entre componentes.
- Entity Relationship Diagram cuando existan relaciones de datos identificables.

Los diagramas complementarios deben respetar la lógica del gráfico original.

No agregues componentes o conexiones ficticias.

Si el gráfico original contiene una secuencia compleja, el diagrama Mermaid debe ayudar a entenderla sin sustituir ni contradecir su contenido.

## 6. ESTÁNDAR DE REDACCIÓN

Utiliza el nivel de documentación de un Technical Lead Senior.

La redacción debe ser:

- Profesional.
- Técnica.
- Precisa.
- Ordenada.
- Didáctica.
- Consistente.
- Sin ambigüedades innecesarias.

La explicación debe tener suficiente profundidad técnica para un desarrollador y suficiente claridad funcional para un analista QA.

Explica los términos complejos cuando sea necesario.

Evita explicaciones superficiales, repeticiones, generalidades y descripciones que no aporten información.

No sacrifiques información relevante para reducir la extensión.

## 7. VALIDACIÓN DE COMPLETITUD

Antes de generar el resultado, verifica internamente:

1. ¿Se identificaron todos los elementos relevantes del gráfico?
2. ¿Se respetó el orden de las flechas?
3. ¿Se identificaron todas las decisiones?
4. ¿Se documentaron los caminos alternativos?
5. ¿Se explicaron las entradas y salidas?
6. ¿Se identificaron los parámetros?
7. ¿Se documentaron métodos y responsabilidades?
8. ¿Se identificaron las operaciones sobre datos?
9. ¿Se explicó la lógica funcional?
10. ¿Se explicaron las dependencias técnicas?
11. ¿Se identificaron los riesgos y errores?
12. ¿Se generaron escenarios de QA verificables?
13. ¿Se diferenciaron hechos, inferencias y datos faltantes?
14. ¿Existe coherencia entre todas las secciones?

Si alguna respuesta es negativa, completa la documentación en la medida en que el diagrama lo permita o registra explícitamente la información faltante.

## 8. FORMATO DE ENTREGA

La respuesta debe contener EXCLUSIVAMENTE el contenido del documento Markdown (.md).

No escribas introducciones conversacionales.
No expliques cómo realizaste el análisis.
No describas la imagen como una fotografía.
No solicites aclaraciones antes de realizar el análisis.
No incluyas comentarios fuera del documento.
No inventes información para completar secciones.

El documento debe quedar listo para guardarse en un repositorio Git, documentación técnica, wiki o sistema de conocimiento del proyecto.

## INSTRUCCIÓN FINAL

ANALIZA EL DIAGRAMA ACTUALMENTE SELECCIONADO EN LA HERRAMIENTA.

Interpreta todos sus elementos, reconstruye el flujo de ejecución, comprende sus relaciones y transforma el contenido en una documentación técnico-funcional integral.

Piensa y documenta como un Technical Lead responsable de entregar un proceso a un equipo de desarrollo y QA.

El resultado debe permitir que un desarrollador Junior comprenda cómo funciona, que un QA sepa qué validar y que un desarrollador Senior identifique las responsabilidades y dependencias técnicas.

No estás describiendo un dibujo: estás convirtiendo un diseño de proceso en una especificación de ingeniería de software.

Genera ahora el documento Markdown correspondiente al diagrama seleccionado.`;

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: "libre",
    label: "Sin plantilla (prompt libre)",
    description: "Escribe tu propio prompt. La IA responderá de forma normal según lo que pidas.",
    text: "",
  },
  {
    id: "tecnico-funcional",
    label: "Documentación técnico-funcional (SUPERPROMPT)",
    description: "Genera una especificación técnico-funcional completa del diagrama seleccionado.",
    text: TECHNICAL_FUNCTIONAL_SUPERPROMPT,
  },
  {
    id: "proceso",
    label: "Descripción de proceso",
    description: "Resumen del proceso representado en el dibujo.",
    text: "Describe el proceso representado en el dibujo, respetando el orden de las flechas y señalando cualquier ambigüedad.",
  },
  {
    id: "pasos",
    label: "Pasos numerados",
    description: "Extrae los pasos en orden de ejecución.",
    text: "Extrae únicamente los pasos del proceso, numerados en orden de ejecución.",
  },
  {
    id: "pseudocodigo",
    label: "Pseudocódigo",
    description: "Convierte el diagrama en pseudocódigo.",
    text: "Convierte el diagrama en pseudocódigo claro, usando las condiciones de las decisiones.",
  },
  {
    id: "entidades",
    label: "Entidades y relaciones",
    description: "Identifica entidades, atributos y relaciones.",
    text: "Extrae las entidades, sus atributos y las relaciones entre ellas.",
  },
];
