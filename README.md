# Tests ASIR

Aplicación web progresiva para repasar los tests de **2º de ASIR** (Administración de Sistemas Informáticos en Red). Se abre en el navegador y se puede instalar en la pantalla de inicio del iPhone. Las preguntas, las opciones y las explicaciones viven dentro de `index.html`.

El banco de preguntas es material de estudio personal. No está auditado como fuente académica: si una solución no coincide con los apuntes o con el criterio del profesor, manda el temario de clase.

## Cómo abrirla

### En el navegador

La versión publicada está en [https://rubenr4.github.io/tests-asir/](https://rubenr4.github.io/tests-asir/).

Para ver una copia local, abre `index.html` con el navegador (doble clic o arrastrar el archivo a una ventana). La aplicación arranca igual; el service worker solo se registra en direcciones `http` o `https`, así que al abrir el archivo con `file://` no queda instalada la caché offline.

### En el iPhone

1. Abre [https://rubenr4.github.io/tests-asir/](https://rubenr4.github.io/tests-asir/) con **Safari**.
2. Pulsa **Compartir → Añadir a pantalla de inicio → Añadir**.
3. Abre la app una primera vez con conexión, para que el service worker guarde la caché.

El icono y el nombre de la pantalla de inicio salen de `manifest.webmanifest` (`Tests ASIR`).

### GitHub Pages

El sitio ya se publica desde la rama **main**, carpeta raíz (`/`). La URL es [https://rubenr4.github.io/tests-asir/](https://rubenr4.github.io/tests-asir/).

Si hubiera que volver a activarlo: **Settings → Pages → Build and deployment → Deploy from a branch**, rama **main** y carpeta **`/(root)`**. El repositorio tiene que seguir siendo público para usar Pages gratis en una cuenta personal.

## Uso sin conexión

`sw.js` guarda en caché `index.html`, `manifest.webmanifest`, `icon-192.png` e `icon-512.png`. La estrategia es red primero y caché si no hay red: con conexión se actualiza la copia guardada; sin conexión se sirve la última copia buena.

- Las preguntas siguen disponibles sin red, porque van dentro de `index.html`.
- Chart.js, canvas-confetti y las fuentes de Google se cargan desde CDN. Sin red pueden faltar las gráficas, la animación de acierto y la tipografía externa. Si Chart.js no carga, la pantalla de inicio lo indica y los tests siguen funcionando.
- El progreso (XP, errores, pesos del repaso, estadísticas, historial, logros, racha, clasificación local y tema) se guarda en `localStorage` del navegador, en ese dispositivo y en ese origen. No se sincroniza con otros aparatos ni con WhatsApp. Borrar los datos del sitio lo elimina.
- Hace falta haber abierto la app al menos una vez con conexión para que exista caché. Un marcador de `file://` no instala el service worker.

## Cómo está organizada

Todo el interfaz, los estilos, la lógica y el banco de preguntas están en un solo `index.html`. El resto de archivos solo sirven para instalarla como PWA.

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Aplicación y banco de preguntas |
| `manifest.webmanifest` | Nombre, colores, iconos y modo `standalone` |
| `sw.js` | Caché offline |
| `icon-192.png`, `icon-512.png` | Iconos de la pantalla de inicio |
| `LICENSE` | Licencia MIT del código |
| `README.md` | Esta guía |
| `LEEME.txt` | Apunte que remite aquí |

Dentro de `index.html`, el objeto `TESTS` agrupa las asignaturas. `CATALOG` las reparte por curso y trimestre. Hoy el catálogo es **2º ASIR**:

| Trimestre | Asignaturas |
| --- | --- |
| 1er trimestre | SAD (Seguridad y Alta Disponibilidad, UF1–UF6), ASO (Administración de Sistemas Operativos, UF1–UF6) |
| 2º trimestre | Vacío |
| 3er trimestre | Sostenibilidad, ASGBD, Ciberseguridad, Empresa (itinerario de empleabilidad) |

Al entrar en una asignatura se puede hacer un repaso inteligente (prioriza lo más fallado), un test completo mezclado, un test personalizado (número de preguntas y temas), muerte súbita (un fallo termina el intento), un repaso solo de errores y tarjetas en orden aleatorio o en lista. En la pantalla de inicio hay gráficas de dominio, racha, logros y una clasificación local.

Los comentarios encima de `CATALOG` explican cómo añadir otro curso o módulo: una asignatura nueva en `TESTS` y su id en el trimestre que corresponda. Una asignatura solo debe aparecer en un trimestre.

## Licencia

El archivo [`LICENSE`](LICENSE) es la licencia **MIT** y cubre el código de la aplicación: el marcado, los estilos y la lógica de la interfaz, el service worker, el manifiesto y los iconos.

El banco de preguntas, opciones y explicaciones incluido en `index.html` es material de estudio. Esa parte no está cubierta por la licencia MIT.

## Privacidad

GitHub Pages, en un repositorio público, deja visibles el código y el banco de preguntas. No subas datos personales, soluciones de un examen en curso ni material que no tengas permiso para compartir.
