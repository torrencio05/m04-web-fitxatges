# Web de fitxatges — Endterm M04 (Lenguajes de marcas)

## De qué va la web
Twork es una web sencilla para que los empleados de una empresa fichen su entrada o su salida desde el móvil o el ordenador. Tiene dos partes: "Fichar", con el formulario, e "Información", con una imagen, la tabla de horarios y las normas de fichaje.

## Tabla de requisitos
| Requisito | Dónde está |
|---|---|
| HTML semántico (header, nav, main, section, footer) | `index.html` líneas 11, 13, 20, 21, 52 y 76 |
| meta charset y viewport | `index.html` líneas 4 y 5 |
| CSS con reset y variables en :root | `css/styles.css` líneas 1 (`*`) y 7 (`:root`) |
| Contraste ≥ 4.5 (también en :hover) | Texto #1f2937 sobre blanco; blanco sobre #1e3a8a; `button:hover` blanco sobre #172554 |
| Mobile-first + @media (min-width: 768px) | `css/styles.css` línea 70 |
| Flex en el menú (ul) | `css/styles.css` línea 25 (`nav ul`) |
| Grid con fr | `css/styles.css` línea 73 (`grid-template-columns: 1fr 1fr`) |
| Formulario: label for/id, name, required, button submit | `index.html` líneas 23–48 |
| preventDefault | `js/script.js` línea 4 |
| JS con defer | `index.html` línea 8 |
| fetch con async/await + try/catch + mensaje de error | `js/script.js` líneas 9–23 |
| Imagen con alt y ruta relativa | `index.html` línea 54 (`assets/oficina.jpg`) |
| Bocetos móvil y escritorio | `assets/boceto-movil.png` y `assets/boceto-escritorio.png` |
| Commits en varios días | 2026-12-12 y 2026-12-18 (no he llegado a 4 días distintos) |
| Publicada en Vercel | https://m04-web-fitxatges.vercel.app |

## Cómo funciona
Arriba hay un menú para ir a "Fichar" o a "Información". En "Fichar" el usuario rellena su nombre, su número de empleado, el departamento y si es entrada o salida; todos los campos son obligatorios. Al pulsar "Fichar", el JavaScript evita que la página se recargue, envía los datos con `fetch` a un servidor de pruebas (JSONPlaceholder) y muestra un mensaje de éxito, o uno de error si no se ha podido enviar. En el móvil todo se ve en una columna y en el ordenador las dos secciones salen una al lado de la otra.

## Uso de la IA
He usado Claude como tutor durante todo el proyecto. En cada parte (HTML, CSS y JavaScript) me proponía varias opciones de código, yo elegía la que me parecía correcta y luego me explicaba por qué era buena o dónde estaba el fallo. Así he aprendido cosas que no tenía claras, como la diferencia entre `#`, `.` y `:` en CSS, que `display: flex` va en el contenedor o que hay que usar `.value` para leer un campo. Después probada de hacerla yo y la probaba en el navegador.

También me ha ayudado en otras partes:
- El primer esqueleto del HTML (commit del 17/12) lo generó una sesión de IA; después lo sustituí por mi versión.
- La imagen la generé con IA (FLUX.1 schnell en Hugging Face).
- Los bocetos los hice a partir de mi diseño, porque en ese momento no tenía material para hacerlos a mano.
- La tabla de requisitos la me ayudó a completarla  Claude a partir de mi código, y yo la he revisado.
- Me ayudó a resolver un error al subir los cambios a GitHub y a publicar la web en Vercel.

Los commits son de dos días (12 y 18 de diciembre), no he llegado a los cuatro días que pedía el enunciado.

## Enlaces
- Repositorio: https://github.com/torrencio05/m04-web-fitxatges
- Web publicada (Vercel): https://m04-web-fitxatges.vercel.app
