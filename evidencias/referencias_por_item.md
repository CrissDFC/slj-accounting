# Evidencia por ítem

Rutas relativas a la carpeta del proyecto. El archivo Word contiene estas referencias en la columna de evidencia; las entradas No cumple dejan la celda vacía.
Fecha local: 3 de diciembre de 2026. App: http://127.0.0.1:5173/. Repositorio: https://github.com/CrissDFC/slj-accounting. Versión del código: https://github.com/CrissDFC/slj-accounting/commit/c3a9e0b.
Las páginas citadas corresponden a Informe técnico de accesibilidad SJL.pdf. Para revisar una línea de código, abra el archivo indicado y vaya al número después de los dos puntos.

## A1 — Parcial

**Dónde está:** Informe técnico PDF, p. 1 (caso de portada); src/styles.css:66-80 (foto y capa). Falta medición y captura.

**Cómo comprobarlo:** Comparar el ejemplo de la portada en el informe con la foto y la capa CSS. El contraste sobre la imagen aún necesita medición.

## A2 — Cumple

**Dónde está:** Informe técnico PDF, p. 1 (tabla de 6 barreras); src/styles.css:66-80 y src/App.jsx:430-479 (elementos analizados).

**Cómo comprobarlo:** Revisar las seis filas de la tabla del informe y localizar los elementos citados en el CSS y el diálogo.

## A3 — Cumple

**Dónde está:** Informe técnico PDF, pp. 1-2; src/App.jsx:59-103,380-391,552-573; commit GitHub c3a9e0b.

**Cómo comprobarlo:** Abrir las cinco vistas mediante el menú; probar ajustes y escuchar o leer el resumen de audio.

## A4 — Cumple

**Dónde está:** Informe técnico PDF, p. 1 (tabla POUR); src/App.jsx:241-247, 472-484 y 553-573.

**Cómo comprobarlo:** Comparar cada fila de la tabla POUR del informe con los componentes indicados del código.

## A5 — Cumple

**Dónde está:** src/App.jsx:395-413 (declaración); vista /?view=accessibility; Informe técnico PDF, pp. 1 y 6 (normativa y E5).

**Cómo comprobarlo:** Abrir la vista de accesibilidad desde el pie y comparar su contenido con el anexo E5 del informe.

## B1 — Cumple

**Dónde está:** Informe técnico PDF, p. 2: fichas de Valeria, Andrés y Lucía con objetivo, contexto y tecnología de apoyo.

**Cómo comprobarlo:** Leer las tres fichas; son perfiles hipotéticos de diseño, no personas que hayan participado en pruebas.

## B2 — Parcial

**Dónde está:** Informe técnico PDF, p. 2: 3 mapas de empatía y 6 escenarios. Falta ejecutarlos con participantes.

**Cómo comprobarlo:** Leer mapa y dos tareas por ficha. No hay resultados de ejecución con usuarios.

## B3 — Cumple

**Dónde está:** Informe técnico PDF, p. 2: matriz persona/necesidad/decisión/vista; src/App.jsx:552-573 (vistas).

**Cómo comprobarlo:** Seguir cada fila de la matriz hasta la decisión y la vista implementada.

## B4 — Parcial

**Dónde está:** src/App.jsx:137-155 (navegación), 241-247 (estado), 476-488 (formulario); Informe técnico PDF, p. 2. E3 externo pendiente.

**Cómo comprobarlo:** Navegar entre vistas, expandir servicios y abrir el formulario. El informe relaciona esas acciones con cinco principios.

## B5 — Parcial

**Dónde está:** src/App.jsx:260,316,331,362 (alt); src/styles.css:243-251,376-385 (texto/contraste); src/App.test.jsx:146-160. Falta captura 200%.

**Cómo comprobarlo:** Comprobar los cuatro alt en JSX y las reglas CSS; activar texto al 200 %. Falta captura formal de zoom.

## B6 — Cumple

**Dónde está:** src/App.jsx:380-391 (controles y transcripción); public/assets/accessibility-summary.m4a; src/App.test.jsx:184-188.

**Cómo comprobarlo:** En la portada, reproducir y pausar Audio overview; abrir Read the audio transcript y comparar el texto.

## B7 — Parcial

**Dónde está:** src/App.jsx:435-479 (teclado, foco, etiquetas); src/styles.css:29,62; src/App.test.jsx:109-123. Falta grabación.

**Cómo comprobarlo:** Revisar el control de foco, Escape y campos requeridos. La prueba automatizada cubre el diálogo; falta grabación completa de teclado.

## B8 — Cumple

**Dónde está:** src/App.jsx:44-103,500-510 (menú y guardado); src/styles.css:243-260 (4 ajustes); src/App.test.jsx:133-172.

**Cómo comprobarlo:** Abrir Accessibility options, modificar los cuatro ajustes y recargar; se guardan en localStorage.

## C1 — No cumple

**Pendiente:** Sin exportaciones de tres herramientas para tres vistas antes y después.

## C2 — No cumple

**Pendiente:** Sin tres hallazgos manuales contrastados con los resultados de herramientas.

## C3 — Parcial

**Dónde está:** src/App.jsx:435-462 (Esc y foco); src/App.test.jsx:109-123; src/styles.css:29. Falta auditoría y grabación completas.

**Cómo comprobarlo:** Ejecutar la prueba de foco del diálogo; después realizar el recorrido manual completo y grabarlo, que sigue pendiente.

## C4 — No cumple

**Pendiente:** Sin grabación o transcripción de dos tareas con TalkBack, VoiceOver o NVDA.

## C5 — Parcial

**Dónde está:** Informe técnico PDF, p. 3 (fórmula y 4 pares); src/styles.css:1-15,404-420 (colores). Falta captura CCA.

**Cómo comprobarlo:** Recalcular los cuatro pares con la fórmula del informe y los colores CSS; falta comprobación capturada con CCA.

## C6 — No cumple

**Pendiente:** Sin participantes reales, consentimientos ni métricas; el usuario confirmó que aún no los tiene.

## C7 — Parcial

**Dónde está:** Informe técnico PDF, p. 4 (H01-H10); src/App.jsx:380-391,435-462,552-573. Falta traza de commit por hallazgo.

**Cómo comprobarlo:** Revisar H01-H10 en el informe; las verificaciones faltantes se identifican como pendientes o parciales.

## C8 — Parcial

**Dónde está:** src/styles.css:419-420 (cabecera interior); src/App.jsx:552-573 (vistas); Informe técnico PDF, p. 4. Faltan capturas antes/después.

**Cómo comprobarlo:** Abrir la declaración para ver la cabecera oscura y revisar las cinco vistas; faltan capturas comparativas y auditoría final.

## C9 — Cumple

**Dónde está:** Informe técnico PDF, p. 5 (reflexión ética y social).

**Cómo comprobarlo:** Leer la reflexión completa de la página 5 del informe.
