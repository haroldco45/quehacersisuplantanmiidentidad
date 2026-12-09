# ¿Qué hacer si suplantan mi identidad? · Ley 2573 al Día

**Biblioteca Legal Colombiana — Volumen: Suplantación de identidad**
Desarrollada por **Vibras Positivas HM** — Derechos de Autor Reservados

App ciudadana (PWA) para víctimas de suplantación de identidad en Colombia, actualizada con la **Ley Estatutaria 2573 de 2026** (vigente desde el 19 de noviembre de 2026) y la **sentencia C-413 de 2025**. Nació del titular viral «Bancos ya suspenden cobro de cuotas y eliminan reporte de DataCrédito…» (RED+ Noticias, 9 dic 2026), que exagera el alcance de la ley.

URL de Netlify: **https://quehacersisuplantanmiidentidad.netlify.app/**

---

## Qué incluye

| Sección | Contenido |
|---|---|
| **Hoy** | Noticias del día; se actualiza cada vez que se entra, con búsqueda en vivo al abrir y botón **Actualizar** |
| **Lo que circula** | El titular viral con su veredicto: *a medias* |
| **¿Le aplica?** | Tres preguntas que dicen si la Ley 2573 cubre el caso y qué ruta seguir |
| **Verdad o mito** | Nueve afirmaciones contrastadas con el texto de la ley |
| **Plazos** | Calculadora de días hábiles (con festivos de Colombia) desde la fecha del reclamo: 10, 15, 20 y 23 días |
| **La ley** | Artículos 1 a 13 explicados, con los condicionados por la Corte |
| **Línea de tiempo** | De 2022 al titular viral |
| **Guía** | Los 6 pasos con avance guardado, dónde acudir, penas, multas en SMMLV 2026 y relato para la denuncia (lo de la versión de septiembre, actualizado) |
| **Videos** | Videos reales de YouTube que trae el robot |
| **Derecho de petición** | Un solo correo a la entidad que abrió el producto, DataCrédito, TransUnion y la Superfinanciera (copia). La SIC ya no recibe por correo: va el enlace a su formulario |
| **Inglés** | Botón ES / EN |

## Robot (GitHub Actions, cada 30 minutos)

`.github/workflows/robot.yml` ejecuta:

- `scripts/fotos.mjs` → fotos reales de Wikimedia Commons (tarjetas, celular, banco, teclado, firma, Bogotá) con créditos en `img/creditos.json`, y la imagen de vista previa `portada.jpg` (1200×630) que sale al compartir el enlace.
- `scripts/robot.mjs` → noticias de Google News y Bing con su foto real (`data/noticias.json`).
- `scripts/videos.mjs` → videos de YouTube (`data/videos.json`).

**Ahorro de créditos de Netlify:** los commits del robot llevan `[skip netlify]` y la app lee el JSON y las fotos directo de `raw.githubusercontent.com`, con respaldo a la copia local.

## Datos legales verificados (diciembre de 2026)

- Ley Estatutaria 2573 del 19 de mayo de 2026, Diario Oficial 53.496; rige desde el 19 de noviembre de 2026 (art. 13).
- Plazos: respuesta 10 días hábiles (art. 5 num. 4); cotejo y corrección del dato 10 + 10 días hábiles (art. 7 num. 7); petición 15 días hábiles prorrogables 8, con silencio positivo (art. 7 num. 8); denuncia de la víctima 20 días hábiles (art. 8).
- SMMLV 2026: $1.750.905 (Decreto 1469 de 2025).
- El correo contactenos@sic.gov.co ya no está disponible; la SIC recibe por su formulario PQRSDF.

> Al cambiar el salario mínimo (enero) actualice `SMMLV` en `app.js` y los textos `ca_nota`.

## Archivos

```
index.html · styles.css · app.js     → la app
sw.js · manifest.json · icon-*.png    → PWA
netlify.toml                          → sitio estático
scripts/*.mjs · .github/workflows/    → robot
data/ · img/ · portada.jpg            → lo que escribe el robot
```

## Privacidad (Ley 1581 de 2012)

Nada sale del celular: el relato y el avance se guardan en `localStorage` (`vphm_suplantacion_v1`). El derecho de petición se envía desde el correo de la persona.

## Aviso

Contenido informativo con fines educativos. No sustituye la asesoría de un abogado.
