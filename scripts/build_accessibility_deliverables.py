from pathlib import Path
from xml.sax.saxutils import escape

from docx import Document
from docx.oxml import OxmlElement
from docx.shared import Pt
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether

ROOT = Path('/Users/cristianfonseca/Documents/landing test')
SOURCE = Path('/Users/cristianfonseca/Downloads/Examen Final – Lista de Chequeo de Aplicabilidad y Documentación.docx')
OUT_DOCX = ROOT / 'Examen Final – Lista de Chequeo diligenciada.docx'
OUT_PDF = ROOT / 'Informe técnico de accesibilidad SJL.pdf'

# Only answer cells are edited. The original questions and visual template remain intact.
d = Document(SOURCE)
project = {
    1: 'SJL Accounting Advice Hub',
    2: 'Cristian Danilo Fonseca Castro',
    3: 'Web; React, Vite, HTML, CSS y JavaScript.',
    4: 'App local: 127.0.0.1:5173; GitHub: CrissDFC/slj-accounting. Despliegue pendiente.',
    5: 'Instituciones financieras; asesoría contable y operativa.',
    6: 'Meta WCAG 2.1 AA; auditoría integral pendiente.',
}
for row, answer in project.items():
    d.tables[0].cell(row, 1).text = answer
    for paragraph in d.tables[0].cell(row, 1).paragraphs:
        for run in paragraph.runs:
            run.font.size = Pt(8)

statuses = {
    'A1': 'Parcial', 'A2': 'Cumple', 'A3': 'Cumple', 'A4': 'Cumple', 'A5': 'Cumple',
    'B1': 'Cumple', 'B2': 'Parcial', 'B3': 'Cumple', 'B4': 'Parcial', 'B5': 'Parcial',
    'B6': 'Cumple', 'B7': 'Parcial', 'B8': 'Cumple',
    'C1': 'No cumple', 'C2': 'No cumple', 'C3': 'Parcial', 'C4': 'No cumple',
    'C5': 'Parcial', 'C6': 'No cumple', 'C7': 'Parcial', 'C8': 'Parcial', 'C9': 'Cumple',
}
evidence = {
    'A1': 'Informe técnico PDF, p. 1 (caso de portada); src/styles.css:66-80 (foto y capa). Falta medición y captura.',
    'A2': 'Informe técnico PDF, p. 1 (tabla de 6 barreras); src/styles.css:66-80 y src/App.jsx:430-479 (elementos analizados).',
    'A3': 'Informe técnico PDF, pp. 1-2; src/App.jsx:59-103,380-391,552-573; commit GitHub c3a9e0b.',
    'A4': 'Informe técnico PDF, p. 1 (tabla POUR); src/App.jsx:241-247, 472-484 y 553-573.',
    'A5': 'src/App.jsx:395-413 (declaración); vista /?view=accessibility; Informe técnico PDF, pp. 1 y 6 (normativa y E5).',
    'B1': 'Informe técnico PDF, p. 2: fichas de Valeria, Andrés y Lucía con objetivo, contexto y tecnología de apoyo.',
    'B2': 'Informe técnico PDF, p. 2: 3 mapas de empatía y 6 escenarios. Falta ejecutarlos con participantes.',
    'B3': 'Informe técnico PDF, p. 2: matriz persona/necesidad/decisión/vista; src/App.jsx:552-573 (vistas).',
    'B4': 'src/App.jsx:137-155 (navegación), 241-247 (estado), 476-488 (formulario); Informe técnico PDF, p. 2. E3 externo pendiente.',
    'B5': 'src/App.jsx:260,316,331,362 (alt); src/styles.css:243-251,376-385 (texto/contraste); src/App.test.jsx:146-160. Falta captura 200%.',
    'B6': 'src/App.jsx:380-391 (controles y transcripción); public/assets/accessibility-summary.m4a; src/App.test.jsx:184-188.',
    'B7': 'src/App.jsx:435-479 (teclado, foco, etiquetas); src/styles.css:29,62; src/App.test.jsx:109-123. Falta grabación.',
    'B8': 'src/App.jsx:44-103,500-510 (menú y guardado); src/styles.css:243-260 (4 ajustes); src/App.test.jsx:133-172.',
    'C3': 'src/App.jsx:435-462 (Esc y foco); src/App.test.jsx:109-123; src/styles.css:29. Falta auditoría y grabación completas.',
    'C5': 'Informe técnico PDF, p. 3 (fórmula y 4 pares); src/styles.css:1-15,404-420 (colores). Falta captura CCA.',
    'C7': 'Informe técnico PDF, p. 4 (H01-H10); src/App.jsx:380-391,435-462,552-573. Falta traza de commit por hallazgo.',
    'C8': 'src/styles.css:419-420 (cabecera interior); src/App.jsx:552-573 (vistas); Informe técnico PDF, p. 4. Faltan capturas antes/después.',
    'C9': 'Informe técnico PDF, p. 5 (reflexión ética y social).',
}
assert set(evidence) == {code for code, status in statuses.items() if status != 'No cumple'}
import re
for code, detail in evidence.items():
    for relative_path, line in re.findall(r'(src/[A-Za-z.]+):(\d+)', detail):
        path = ROOT / relative_path
        assert path.exists() and 1 <= int(line) <= len(path.read_text().splitlines()), (code, relative_path, line)
for table in d.tables[1:]:
    for row in table.rows[1:]:
        code = row.cells[0].text.strip()
        row.cells[2].text = evidence.get(code, '')
        row.cells[3].text = statuses[code]
        for paragraph in row.cells[2].paragraphs:
            for run in paragraph.runs:
                run.font.size = Pt(8)
        for paragraph in row.cells[3].paragraphs:
            for run in paragraph.runs:
                run.font.size = Pt(8)
for table in d.tables:
    for row in table.rows:
        row._tr.get_or_add_trPr().append(OxmlElement('w:cantSplit'))
d.save(OUT_DOCX)

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name='CoverTitleCustom', parent=styles['Title'], fontName='Helvetica-Bold', fontSize=24, leading=29, textColor=colors.HexColor('#173b43'), spaceAfter=14))
styles.add(ParagraphStyle(name='SectionCustom', parent=styles['Heading1'], fontName='Helvetica-Bold', fontSize=15, leading=19, textColor=colors.HexColor('#173b43'), spaceBefore=15, spaceAfter=8))
styles.add(ParagraphStyle(name='SubCustom', parent=styles['Heading2'], fontName='Helvetica-Bold', fontSize=11.5, leading=15, textColor=colors.HexColor('#173b43'), spaceBefore=11, spaceAfter=5))
styles.add(ParagraphStyle(name='BodyCustom', parent=styles['BodyText'], fontName='Helvetica', fontSize=9.5, leading=14, spaceAfter=7))
styles.add(ParagraphStyle(name='SmallCustom', parent=styles['BodyText'], fontName='Helvetica', fontSize=8, leading=11, spaceAfter=3))
styles.add(ParagraphStyle(name='CellCustom', parent=styles['BodyText'], fontName='Helvetica', fontSize=7.5, leading=10))
styles.add(ParagraphStyle(name='CellHeadCustom', parent=styles['BodyText'], fontName='Helvetica-Bold', fontSize=7.5, leading=10, textColor=colors.white))

story = []
def p(text, style='BodyCustom'):
    story.append(Paragraph(text, styles[style]))
def h(text):
    p(text, 'SectionCustom')
def sub(text):
    p(text, 'SubCustom')
def bullet(text):
    p('• ' + text)
def table(headers, rows, widths):
    cells = [[Paragraph(escape(str(x)), styles['CellHeadCustom']) for x in headers]]
    cells += [[Paragraph(escape(str(x)), styles['CellCustom']) for x in row] for row in rows]
    t = Table(cells, colWidths=widths, repeatRows=1, hAlign='LEFT')
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#173b43')),
        ('GRID', (0,0), (-1,-1), .35, colors.HexColor('#cbd4d5')),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 5),
        ('RIGHTPADDING', (0,0), (-1,-1), 5),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#f2f6f5')]),
    ]))
    story.append(t)
    story.append(Spacer(1, 7))

p('Informe técnico de accesibilidad<br/>SJL Accounting Advice Hub', 'CoverTitleCustom')
p('Cristian Danilo Fonseca Castro · 3 de diciembre de 2026')
p('Aplicación local: http://127.0.0.1:5173/ · Repositorio: https://github.com/CrissDFC/slj-accounting · Tecnologías: React 19, Vite 7, HTML, CSS y JavaScript.')
p('<b>Conclusión.</b> El prototipo incorpora cinco vistas navegables además de una declaración de accesibilidad, formulario con validación nativa, imágenes descriptivas, audio con transcripción y controles de personalización. La compilación y 15 pruebas automatizadas pasan. No hay base para declarar conformidad integral WCAG 2.1 AA: faltan auditorías completas, pruebas reales y publicación de la aplicación.')
h('1. Fundamentación y alcance')
p('La usabilidad considera si una persona logra una tarea con claridad y eficiencia. La accesibilidad exige además que pueda realizarla con distintas capacidades y tecnologías de apoyo. En la portada, el texto sobre una fotografía puede resultar legible para una persona sin baja visión, pero su contraste cambia según la zona de la imagen; por ello este caso requiere medición visual y no se da por aprobado. La meta técnica es WCAG 2.1 nivel AA, no una certificación.')
p('Enfoque de diseño centrado en el usuario: se priorizaron tareas de explorar servicios, conocer la experiencia y preparar una consulta. Diseño para Todos: se incorporó una ruta clara entre vistas, preferencias de lectura persistentes y equivalencia textual del audio. Estas decisiones están visibles en las rutas de la app y en src/App.jsx.')
table(['Principio POUR', 'Ejemplo verificable', 'Criterio WCAG 2.1'], [
    ('Perceptible', 'Imágenes con alt y audio con transcripción', '1.1.1, 1.2.1'),
    ('Operable', 'Menús, acordeones y diálogo con teclado', '2.1.1, 2.1.2'),
    ('Comprensible', 'Etiquetas visibles y validación nativa del formulario', '3.3.2'),
    ('Robusto', 'Landmarks, encabezados y estados aria-expanded', '4.1.2'),
], [88, 285, 142])
p('Referencias normativas consultadas el 3 de diciembre de 2026: W3C, WCAG 2.1 (https://www.w3.org/TR/WCAG21/); MinTIC, Resolución 1519 de 2020 (https://normograma.mintic.gov.co/mintic/compilacion/docs/resolucion_mintic_1519_2020.htm). La aplicabilidad jurídica concreta a esta consultoría privada no se presume; se usa como referencia colombiana de accesibilidad digital.')
h('2. Barreras potenciales de la versión inicial')
p('La siguiente lista es un análisis preventivo del estado inicial; no sustituye hallazgos de participantes ni una auditoría manual completa.')
table(['Tipo', 'Elemento o riesgo inicial', 'Impacto posible'], [
    ('Sensorial', 'Texto sobre fotografía en portada', 'Contraste variable para baja visión'),
    ('Sensorial', 'Sin recurso auditivo ni transcripción', 'Faltaba alternativa multimedia solicitada'),
    ('Sensorial', 'Sin declaración de accesibilidad', 'Difícil conocer límites y canales de ayuda'),
    ('Motora', 'Diálogo modal con secuencia de foco', 'Necesita verificación en teclado real'),
    ('Cognitiva', 'Portada extensa y terminología financiera', 'Mayor carga de lectura y orientación'),
    ('Motora/visual', 'Texto al 200% en móvil', 'Riesgo de pérdida de contenido o controles'),
], [90, 205, 220])
story.append(PageBreak())
h('3. Personas, empatía y escenarios')
p('Las fichas siguientes son perfiles hipotéticos de diseño, no participantes reales. Los escenarios se definieron para pruebas futuras y aún no se ejecutaron con personas.')
personas = [
    ('Valeria', 'Baja visión; analista financiera', 'Consulta desde portátil con ampliación y alto contraste; desea comparar servicios sin perder el contexto.', 'Piensa: “Necesito ver el detalle”; siente fatiga ante texto pequeño; observa bloques densos; usa zoom y lector de pantalla cuando hace falta.', 'Aumentar texto al 200% y localizar servicios; abrir la declaración de accesibilidad y encontrar límites conocidos.', 'Texto redimensionable, contraste alternativo, encabezados y declaración.'),
    ('Andrés', 'Limitación motora de manos; coordinador', 'Usa teclado y control por pulsador; busca preparar una consulta sin movimientos precisos.', 'Piensa: “No quiero perder el foco”; siente frustración ante diálogos que lo atrapan; observa controles pequeños; navega secuencialmente.', 'Recorrer servicios con Tab y Enter; abrir, completar y cerrar el diálogo con teclado.', 'Foco visible, controles de 44 px en menú móvil, cierre con Esc y retorno del foco.'),
    ('Lucía', 'Dificultades de atención y comprensión; asistente de proyectos', 'Explora desde teléfono con lectura en voz alta del sistema; necesita una ruta simple y mensajes previsibles.', 'Piensa: “¿Qué sigue?”; siente sobrecarga con jerga; observa secciones largas; prefiere instrucciones breves.', 'Identificar la vista de sectores y un servicio; preparar una solicitud y reconocer la confirmación local.', 'Vistas separadas, títulos claros, etiquetas visibles y retroalimentación explícita.'),
]
for name, profile, context, empathy, scenarios, decision in personas:
    sub(f'{name}: {profile}')
    p('<b>Objetivo y contexto:</b> ' + escape(context))
    p('<b>Mapa de empatía:</b> ' + escape(empathy))
    p('<b>Dos escenarios medibles:</b> ' + escape(scenarios))
    p('<b>Necesidad a decisión y vista:</b> ' + escape(decision))
table(['Persona', 'Necesidad', 'Decisión y vista'], [
    ('Valeria', 'Lectura ampliada', 'Tamaño 100–200 % y alto contraste; todas las vistas'),
    ('Andrés', 'Operación sin ratón', 'Foco, teclado y Escape; servicios y formulario'),
    ('Lucía', 'Orientación simple', 'Vistas separadas y mensajes explícitos; sectores y formulario'),
], [80, 150, 285])
h('4. Prototipo y decisiones de diseño')
p('El prototipo navegable es la propia aplicación local. Las rutas por parámetro son /?view=home, about, services, experience y sectors; /?view=accessibility contiene E5. No existe todavía un enlace externo público a Figma o equivalente. La página principal mantiene su narrativa original.')
table(['Heurística de usabilidad', 'Aplicación observable'], [
    ('Simplicidad', 'Vistas temáticas con encabezados únicos'),
    ('Consistencia', 'Mismo encabezado, pie y menú de accesibilidad'),
    ('Retroalimentación', 'Estados expandido/colapsado y confirmación del formulario'),
    ('Control', 'Pausa de banda animada, ajustes y cierre con Esc'),
    ('Prevención de errores', 'Campos obligatorios y correo con type=email'),
], [145, 370])
h('5. Implementación accesible')
p('Imágenes informativas tienen textos alternativos; la portada decorativa se implementa como fondo. El idioma raíz es inglés. La navegación incluye enlace de salto, encabezados y regiones semánticas. El menú de accesibilidad permite 100–200% de texto, alto contraste, espacio adicional y menos movimiento, con preferencias guardadas localmente. El formulario usa etiquetas visibles, required y type=email; es una demostración y no envía datos. El audio /assets/accessibility-summary.m4a usa controles nativos, no se reproduce automáticamente y tiene transcripción en details.')
p('La declaración E5 está dentro de la aplicación en /?view=accessibility. Expone el objetivo WCAG 2.1 AA, funciones, límites conocidos, ausencia de canal monitorizado y fecha de revisión. TalkBack es una función del dispositivo Android, no un complemento que pueda integrarse o activar automáticamente desde una web; la app debe exponer estructura y nombres para que funcione.')
h('6. Metodología de evaluación y resultados')
p('Entorno local: servidor Vite en http://127.0.0.1:5173/, fecha 3 de diciembre de 2026. Se ejecutaron npm test -- --run (15 pruebas aprobadas) y npm run build (compilación aprobada). Se inspeccionó en navegador la portada y la declaración, incluida su estructura accesible. No se ejecutaron WAVE, axe y Lighthouse en tres vistas antes y después; tampoco se realizó un recorrido completo con TalkBack/VoiceOver ni pruebas con tres usuarios. Por tanto C1, C4 y C6 figuran como No cumple.')
p('Las pruebas automatizadas de componentes cubren enlace de salto, menú móvil, estados de acordeón, foco del diálogo, Escape, pausa de movimiento, personalización, cinco vistas y transcripción. Estas pruebas no reemplazan una auditoría con teclado físico o lector de pantalla.')
sub('Contraste calculado con el procedimiento WCAG')
p('Para cada canal sRGB C = valor hexadecimal/255; si C ≤ 0,04045, Clineal = C/12,92; de lo contrario Clineal = ((C+0,055)/1,055)^2,4. L = 0,2126 R + 0,7152 G + 0,0722 B; razón = (Lclara+0,05)/(Loscura+0,05). Umbrales AA: 4,5:1 para texto normal, 3:1 para texto grande e indicadores de interfaz. Son pares planos del CSS; no equivalen a la medición del texto sobre fotos ni sustituyen captura de CCA.')
table(['Par y uso', 'L1 / L2', 'Razón', 'AA'], [
    ('#15222c / #f4f1ea, texto normal', '0,0149 / 0,8808', '14,35:1', 'Sí'),
    ('#142b2f / #f8f5ee, texto normal', '0,0208 / 0,9143', '13,62:1', 'Sí'),
    ('#ffffff / #163236, texto grande', '1 / 0,0272', '13,60:1', 'Sí'),
    ('#ffffff / #071925, botón', '1 / 0,0087', '17,88:1', 'Sí'),
], [270, 95, 70, 80])
p('C5 queda Parcial porque falta la captura de Colour Contrast Analyser solicitada en la plantilla.')
story.append(PageBreak())
h('7. Hallazgos, trazabilidad y rediseño')
p('Esta matriz reúne observaciones del código y riesgos verificables. No representa una auditoría completa. “Pendiente” significa que falta prueba independiente; ningún número equivale a una medición con usuarios.')
table(['Hallazgo / criterio', 'Gravedad', 'Mejora y verificación', 'Estado'], [
    ('H01 portada sobre foto / 1.4.3', 'Alta', 'Capa oscura existente; falta medición sobre imagen', 'Pendiente'),
    ('H02 cinta en movimiento / 2.2.2', 'Media', 'Botón pausa; prueba automatizada', 'Mitigado'),
    ('H03 foco modal / 2.1.2', 'Alta', 'Esc y retorno; prueba automatizada', 'Mitigado'),
    ('H04 lectura al 200% / 1.4.4', 'Alta', 'CSS adaptable; falta captura a zoom', 'Parcial'),
    ('H05 etiquetas formulario / 3.3.2', 'Media', 'label y validación HTML; prueba automatizada', 'Mitigado'),
    ('H06 audio sin equivalente / 1.2.1', 'Media', 'Transcripción añadida; inspección DOM', 'Mitigado'),
    ('H07 navegación de vistas / 2.4.5', 'Media', 'Cinco rutas con enlaces; prueba automatizada', 'Mitigado'),
    ('H08 alto contraste / 1.4.3', 'Media', 'Opción persistente; prueba automatizada', 'Parcial'),
    ('H09 logo en vista clara / 1.4.3', 'Alta', 'Encabezado oscuro añadido; inspección visual', 'Mitigado'),
    ('H10 lector de pantalla / 4.1.2', 'Alta', 'Estructura semántica; prueba real pendiente', 'Pendiente'),
], [166, 48, 227, 74])
p('Las dos áreas de mayor riesgo son la portada fotográfica y la navegación/formulario. Se añadieron vistas y mejoró el contraste del encabezado interior. La portada aún requiere contraste medido sobre cada imagen; faltan capturas comparativas y una auditoría final de tres herramientas, por lo que C8 solo es Parcial.')
h('8. Pruebas con usuarios')
p('No se realizaron. El usuario confirmó que aún no dispone de participantes. Protocolo propuesto: tres personas adultas voluntarias, consentimiento informado antes de empezar, seis tareas derivadas de las personas, registro de éxito, tiempo, errores y observaciones sin datos sensibles. Los resultados y citas permanecerán vacíos hasta que existan pruebas reales.')
h('9. Estado de los entregables')
table(['Entregable', 'Estado comprobado'], [
    ('E1 informe técnico PDF', 'Este archivo; apartados y limitaciones explícitos'),
    ('E2 app y repositorio', 'App local activa; GitHub: CrissDFC/slj-accounting; despliegue público pendiente'),
    ('E3 prototipo', 'App local navegable; enlace externo pendiente'),
    ('E4 evidencias', 'Código, pruebas y este informe; grabaciones y exportaciones pendientes'),
    ('E5 declaración', 'Visible en /?view=accessibility'),
], [150, 365])
story.append(PageBreak())
h('10. Reflexión ética y social')
p('La accesibilidad se evalúa por lo que una persona puede hacer, no por la presencia de un botón de ajustes. El menú para ampliar letra y cambiar contraste ofrece opciones útiles, pero no garantiza que el contenido sea perceptible, operable y comprensible en todos los contextos. En particular, el texto sobre una fotografía puede tener contraste variable, el formulario local no concreta una consulta real y la estructura semántica no prueba por sí sola que un lector de pantalla anuncie cada estado de forma clara. Declarar “WCAG AA cumplido” sin resolver estas dudas daría a usuarios y evaluadores una seguridad que el proyecto no puede sostener.')
p('La ausencia de personas participantes es una limitación importante. Las tres personas descritas en este informe son hipótesis de diseño para planear tareas; no sustituyen la experiencia de quienes usan ampliación, teclados alternativos, TalkBack u otras ayudas. Tampoco sería ético atribuirles tiempos, citas u opiniones inventadas. Para la siguiente fase se necesitan participantes voluntarios, con información clara sobre objetivo, duración, grabación y retiro del consentimiento. Si una persona desea participar sin grabación, se debe ofrecer otra forma de documentar los hallazgos.')
p('Las pruebas deberán evitar recopilar nombres, correos u otros datos que no sean necesarios para medir la tarea. Los registros de errores pueden describir el obstáculo sin identificar a la persona. El equipo debe proteger el consentimiento y las grabaciones, limitar su acceso y eliminar datos cuando ya no sean necesarios. Los resultados no se pueden generalizar a toda la población: una muestra de tres personas ayuda a descubrir barreras, pero no certifica que todas las tecnologías de apoyo o combinaciones de dispositivo y navegador funcionen.')
p('Los beneficios reales de esta revisión son concretos: una persona puede ampliar el texto, detener movimiento, navegar por teclado, leer una transcripción y consultar una declaración honesta. Los límites también son concretos: faltan mediciones completas, pruebas manuales con lector de pantalla, comparación antes/después con tres herramientas, una versión pública y un canal de contacto operativo. La siguiente decisión responsable es ejecutar esas comprobaciones, corregir hallazgos y actualizar la declaración con resultados verificables antes de afirmar conformidad. La mejora continua importa porque una interfaz puede cambiar y volver a crear barreras incluso después de una auditoría favorable.')
h('Referencias y anexos')
p('World Wide Web Consortium. (2025). Web Content Accessibility Guidelines (WCAG) 2.1. https://www.w3.org/TR/WCAG21/ (consulta: 3 de diciembre de 2026).')
p('Ministerio de Tecnologías de la Información y las Comunicaciones. (2020). Resolución 1519 de 2020. https://normograma.mintic.gov.co/mintic/compilacion/docs/resolucion_mintic_1519_2020.htm (consulta: 3 de diciembre de 2026).')
p('Anexos locales: src/App.jsx, src/styles.css, src/App.test.jsx, public/assets/accessibility-summary.m4a, docs/a2.md y la plantilla Word diligenciada. Se utilizó IA como apoyo para revisión, redacción y desarrollo; las afirmaciones de prueba se limitan a verificaciones realmente realizadas.')
story.append(PageBreak())
h('Anexo E5 Declaración de accesibilidad')
p('Esta declaración corresponde a SJL Accounting Advice Hub, aplicación web local revisada el 3 de diciembre de 2026. Su versión visible se encuentra en http://127.0.0.1:5173/?view=accessibility. La meta de desarrollo es WCAG 2.1 nivel AA. El equipo no declara conformidad integral porque todavía no se ha realizado una auditoría completa de todas las vistas.')
sub('Medidas disponibles')
p('El sitio dispone de regiones semánticas, encabezados, texto alternativo para imágenes informativas y un enlace para saltar al contenido principal. La navegación, los paneles de servicios, el diálogo de consulta y los controles de accesibilidad se pueden operar con teclado según las pruebas de componentes disponibles. El texto se puede ampliar hasta 200 %. El usuario puede activar contraste alto, espaciado adicional y reducción de movimiento; las preferencias se conservan en el dispositivo. El resumen en audio tiene controles nativos y transcripción escrita.')
sub('Limitaciones conocidas')
p('El formulario de consulta demuestra validación local, pero no envía solicitudes a un servidor. No se ha completado la prueba de todas las vistas con TalkBack, VoiceOver o NVDA; faltan mediciones completas de contraste, auditorías antes y después con tres herramientas, capturas a zoom y pruebas con tres participantes. Por ello, una persona podría encontrar barreras no detectadas todavía, especialmente al usar combinaciones particulares de navegador, dispositivo y tecnología de apoyo.')
sub('Comentarios y revisión')
p('Si una persona encuentra una barrera, debería registrar la vista, la tarea, el dispositivo y la tecnología de apoyo utilizada. Esta versión local no dispone aún de un canal de contacto monitorizado. La declaración se actualizará cuando exista un canal operativo y se completen las auditorías y pruebas pendientes. Referencia técnica: WCAG 2.1, https://www.w3.org/TR/WCAG21/.')

def footer(canvas, document):
    canvas.saveState()
    canvas.setFont('Helvetica', 8)
    canvas.setFillColor(colors.HexColor('#526569'))
    canvas.drawString(40, 24, 'SJL · Informe técnico de accesibilidad · 3 dic 2026')
    canvas.drawRightString(A4[0]-40, 24, str(document.page))
    canvas.restoreState()

SimpleDocTemplate(str(OUT_PDF), pagesize=A4, leftMargin=40, rightMargin=40, topMargin=44, bottomMargin=42, title='Informe técnico de accesibilidad SJL').build(story, onFirstPage=footer, onLaterPages=footer)

checks = {
    'A1': 'Comparar el ejemplo de la portada en el informe con la foto y la capa CSS. El contraste sobre la imagen aún necesita medición.',
    'A2': 'Revisar las seis filas de la tabla del informe y localizar los elementos citados en el CSS y el diálogo.',
    'A3': 'Abrir las cinco vistas mediante el menú; probar ajustes y escuchar o leer el resumen de audio.',
    'A4': 'Comparar cada fila de la tabla POUR del informe con los componentes indicados del código.',
    'A5': 'Abrir la vista de accesibilidad desde el pie y comparar su contenido con el anexo E5 del informe.',
    'B1': 'Leer las tres fichas; son perfiles hipotéticos de diseño, no personas que hayan participado en pruebas.',
    'B2': 'Leer mapa y dos tareas por ficha. No hay resultados de ejecución con usuarios.',
    'B3': 'Seguir cada fila de la matriz hasta la decisión y la vista implementada.',
    'B4': 'Navegar entre vistas, expandir servicios y abrir el formulario. El informe relaciona esas acciones con cinco principios.',
    'B5': 'Comprobar los cuatro alt en JSX y las reglas CSS; activar texto al 200 %. Falta captura formal de zoom.',
    'B6': 'En la portada, reproducir y pausar Audio overview; abrir Read the audio transcript y comparar el texto.',
    'B7': 'Revisar el control de foco, Escape y campos requeridos. La prueba automatizada cubre el diálogo; falta grabación completa de teclado.',
    'B8': 'Abrir Accessibility options, modificar los cuatro ajustes y recargar; se guardan en localStorage.',
    'C3': 'Ejecutar la prueba de foco del diálogo; después realizar el recorrido manual completo y grabarlo, que sigue pendiente.',
    'C5': 'Recalcular los cuatro pares con la fórmula del informe y los colores CSS; falta comprobación capturada con CCA.',
    'C7': 'Revisar H01-H10 en el informe; las verificaciones faltantes se identifican como pendientes o parciales.',
    'C8': 'Abrir la declaración para ver la cabecera oscura y revisar las cinco vistas; faltan capturas comparativas y auditoría final.',
    'C9': 'Leer la reflexión completa de la página 5 del informe.',
}
missing = {
    'C1': 'Sin exportaciones de tres herramientas para tres vistas antes y después.',
    'C2': 'Sin tres hallazgos manuales contrastados con los resultados de herramientas.',
    'C4': 'Sin grabación o transcripción de dos tareas con TalkBack, VoiceOver o NVDA.',
    'C6': 'Sin participantes reales, consentimientos ni métricas; el usuario confirmó que aún no los tiene.',
}
lines = [
    '# Evidencia por ítem',
    '',
    'Rutas relativas a la carpeta del proyecto. El archivo Word contiene estas referencias en la columna de evidencia; las entradas No cumple dejan la celda vacía.',
    'Fecha local: 3 de diciembre de 2026. App: http://127.0.0.1:5173/. Repositorio: https://github.com/CrissDFC/slj-accounting. Versión del código: https://github.com/CrissDFC/slj-accounting/commit/c3a9e0b.',
    'Las páginas citadas corresponden a Informe técnico de accesibilidad SJL.pdf. Para revisar una línea de código, abra el archivo indicado y vaya al número después de los dos puntos.',
    '',
]
for code, status in statuses.items():
    lines += [f'## {code} — {status}', '']
    if code in evidence:
        lines += [f'**Dónde está:** {evidence[code]}', '', f'**Cómo comprobarlo:** {checks[code]}', '']
    else:
        lines += [f'**Pendiente:** {missing[code]}', '']
(ROOT / 'evidencias' / 'referencias_por_item.md').write_text('\n'.join(lines), encoding='utf-8')
print(OUT_DOCX)
print(OUT_PDF)
