# SJL Accounting Advice Hub — Diseño de landing

## Objetivo

Crear una landing completa, funcional y exclusivamente local para posicionar a SJL Accounting Advice Hub como una consultora boutique internacional de alta dirección. La experiencia debe comunicar autoridad técnica, confianza institucional y alcance global sin recurrir a códigos visuales de contabilidad tradicional.

## Dirección aprobada

La dirección es **editorial institucional**. Combina una composición sofisticada y espaciosa con fotografía arquitectónica cinematográfica, serif editorial de alto contraste, sans serif precisa, azul marino profundo, blanco cálido, grises minerales y acentos dorados discretos.

El concepto narrativo es **archivo de precisión**: cada sección se presenta como evidencia ordenada de experiencia, método e impacto. Las líneas finas, índices, números editoriales y conexiones globales actúan como recursos de estructura, no como decoración tecnológica genérica.

## Sistema visual

- Paleta: tinta `#071925`, azul profundo `#0c2a3c`, marfil `#f5f3ee`, gris niebla `#e9ecec`, carbón `#16212a`, dorado mate `#c6a66a`.
- Tipografía: una serif editorial de alto contraste para titulares y una sans humanista/geometric para navegación, datos y lectura continua.
- Retícula: ancho máximo de 1440 px, 12 columnas en escritorio, márgenes generosos y divisores de 1 px.
- Botones: rectangulares, sobrios, sin píldoras; versión dorada sólida para la acción principal y versión transparente para acciones secundarias.
- Imagen: arquitectura financiera, reuniones ejecutivas y ciudades globales con gradación fría, contraste controlado y grano muy sutil.
- Movimiento: revelados escalonados y desplazamiento parallax moderado, desactivados cuando el usuario prefiera movimiento reducido.

## Arquitectura de la página

1. **Header + Hero:** navegación sticky, marca tipográfica, propuesta de valor sobre imagen cinematográfica de distrito financiero y dos acciones claras.
2. **Servicios:** seis áreas presentadas en una retícula editorial interactiva con iconografía lineal y descripciones breves.
3. **Trayectoria:** bloque visual de gran formato sobre más de dos décadas de trabajo con instituciones financieras internacionales.
4. **Impacto:** banda de métricas de alta jerarquía, formuladas sin inventar cifras no aportadas.
5. **Diferenciales:** narrativa de por qué SJL, con composición asimétrica y seis principios concretos.
6. **Sectores:** seis sectores institucionales en una matriz sobria y navegable visualmente.
7. **Confianza:** espacio preparado para futuros casos o testimonios, sin atribuciones ni citas ficticias.
8. **CTA + Footer:** cierre oscuro, acción única para solicitar una reunión y datos de navegación corporativa.

## Componentes e interacción

- `Header`: menú de anclas, estado compacto al hacer scroll y panel móvil accesible.
- `Hero`: contenido editorial, CTA primario/secundario y motivo de red global no interactivo.
- `ServiceGrid`: tarjetas reutilizables con estados hover/focus.
- `MetricsStrip`: datos semánticos y responsive.
- `Differentiators`, `SectorsGrid`, `TrustBlock`, `FinalCta`, `Footer`: componentes de contenido declarativo.
- Los enlaces de navegación hacen scroll suave a la sección correspondiente.
- Los botones de reunión abren un diálogo accesible con un formulario local de contacto; el envío muestra una confirmación local y no transmite datos.

## Responsive y accesibilidad

- El hero mantiene el mensaje y la primera acción visibles en portátiles pequeños.
- La retícula pasa de 12 a 6 y después a una columna sin perder jerarquía.
- Contraste AA, foco visible, navegación por teclado, etiquetas de formulario, HTML semántico y soporte de `prefers-reduced-motion`.
- Las imágenes incluyen texto alternativo útil y usan carga diferida fuera del primer viewport.

## Verificación

- Pruebas de render para contenido esencial, navegación móvil y diálogo de reunión.
- Build de producción con Vite.
- Revisión visual en escritorio y móvil mediante navegador local.
- Comprobación manual de anclas, foco, cierre de diálogo y preferencia de movimiento reducido.

## Extracción de las referencias visuales

- Hero: imagen completa, overlay de tinta, navegación de una línea, titular serif de tres líneas y acciones rectangulares.
- Servicios: fondo marfil, titular de gran escala y retícula editorial de tres columnas con divisores finos.
- Trayectoria: división 64/36 entre fotografía humana y panel tipográfico con regla vertical dorada.
- Impacto: fondo tinta, retícula asimétrica y una métrica `+20` de escala monumental sin estadísticas inventadas.
- Diferenciales: fotografía vertical central rodeada por un índice expandible de seis principios.
- Sectores: cabecera 50/50 de tipografía e imagen seguida por una retícula sin huecos.
- Confianza: composición silenciosa con rail vertical, declaración central y marco vacío para futuros casos verificados.
- Cierre: fotografía oscura de gran formato, CTA dorada única y navegación mínima en el pie.

La implementación conserva las proporciones, el contraste tipográfico, la ausencia de radios y el ritmo de fondos claros/oscuros. Las fotografías finales se generaron aparte, sin texto rasterizado, para que todo el contenido permanezca accesible y responsive.
