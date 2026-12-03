# SJL Accounting Advice Hub

## Examen de accesibilidad

Ejecuta la aplicación con `npm run dev -- --host 127.0.0.1` y abre `http://127.0.0.1:5173/`. La página principal y las vistas `?view=about`, `?view=services`, `?view=experience`, `?view=sectors` y `?view=accessibility` son navegables desde la interfaz. La última contiene la declaración de accesibilidad.

El botón **Accessibility options** permite ampliar texto hasta 200 %, activar alto contraste, aumentar espaciado y reducir movimiento. El audio tiene transcripción. El formulario valida campos localmente y no envía datos.

La evidencia y los límites del examen están en [Informe técnico de accesibilidad SJL.pdf](./Informe%20técnico%20de%20accesibilidad%20SJL.pdf) y [Examen Final – Lista de Chequeo diligenciada.docx](./Examen%20Final%20%E2%80%93%20Lista%20de%20Chequeo%20diligenciada.docx). La meta es WCAG 2.1 AA; no se declara conformidad integral sin auditoría completa ni pruebas con participantes.

La ruta exacta de cada evidencia del Word y el modo de comprobarla están en [evidencias/referencias_por_item.md](./evidencias/referencias_por_item.md).

Repositorio remoto: [CrissDFC/slj-accounting](https://github.com/CrissDFC/slj-accounting). La aplicación aún se ejecuta localmente.

Landing editorial institucional creada en React + Vite. Funciona únicamente en local y no incluye publicación, backend, analítica ni envío real de formularios.

## Ejecutar

```bash
npm install
npm run dev
```

Abra `http://127.0.0.1:5173/` en el navegador.

## Verificar

```bash
npm test
npm run build
```

Las referencias visuales generadas están en `docs/design-references/` y los documentos de diseño e implementación en `docs/plans/`.

## Accesibilidad

La página sigue como objetivo [WCAG 2.2 nivel AA](https://www.w3.org/TR/WCAG22/). Incluye regiones y encabezados semánticos, enlace para saltar al contenido, nombres y estados accesibles en los controles, paneles ocultos fuera del árbol de accesibilidad, navegación por teclado, foco visible y gestión del foco en el diálogo. La franja animada se puede pausar y se muestra estática cuando el sistema solicita reducir el movimiento. El diseño se adapta a 320 píxeles de ancho y no bloquea el zoom del navegador.

TalkBack y otros lectores de pantalla son funciones del dispositivo; la web expone HTML y estados accesibles para que puedan interpretarlos. Antes de declarar conformidad WCAG, conviene completar una revisión manual con TalkBack en Android, VoiceOver en iOS/macOS, teclado sin ratón, zoom al 400 %, contraste forzado y comprobación de contrastes sobre las fotografías en los navegadores de destino.

El botón **Accessibility options** está fijo en la esquina inferior derecha. Abre un panel para ampliar el texto del 100 % al 200 %, activar alto contraste y espaciado adicional, reducir el movimiento o restablecer los valores. Las preferencias se guardan en el almacenamiento local del navegador y se aplican al recargar la página.
