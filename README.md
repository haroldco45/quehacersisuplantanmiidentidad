# ¿Qué hacer si suplantan mi identidad?

**Biblioteca Legal Colombiana — Volumen: Suplantación de identidad**
Desarrollada por **Vibras Positivas HM** — Derechos de Autor Reservados

App web (PWA) de una sola página que explica, en lenguaje claro, qué debe hacer una persona en Colombia cuando alguien usa su nombre, su cédula o sus datos sin autorización.

---

## Qué incluye

| Sección | Contenido |
|---|---|
| **Qué hacer** | Los 5 pasos de la víctima, con checklist y barra de avance guardada en `localStorage` |
| **Dónde denunciar** | Fiscalía, Policía – CAI Virtual, SIC, Registraduría y centrales de riesgo, con el canal de cada una |
| **Penas** | Arts. 296, 287, 291, 246 y 453 del Código Penal + delitos informáticos (Ley 1273 de 2009) |
| **Multas** | Calculadora de SMMLV a pesos con el valor 2026 y atajos de 100 / 200 / 1.000 / 1.500 SMMLV |
| **Mi relato** | Formulario que arma un relato de hechos listo para copiar o enviar por WhatsApp |

---

## Datos legales verificados (septiembre de 2026)

- **SMMLV 2026: $1.750.905** — Decreto 1469 de 2025, vigente desde el 1 de enero de 2026.
- **1.500 SMMLV (tope multa estafa, art. 246) = $2.626.357.500.**
- Las penas de prisión incluyen el aumento del **art. 14 de la Ley 890 de 2004**.
- **Art. 296 (falsedad personal): solo multa**, sin pena de prisión, siempre que la conducta no constituya otro delito.

> ⚠️ Al cambiar el SMMLV (enero de cada año) hay que actualizar la constante `SMMLV` en el `<script>` y el texto de la carátula y el pie de la calculadora.

---

## Archivos

```
index.html      → la app completa (HTML + CSS + JS en un solo archivo)
manifest.json   → manifiesto PWA
README.md       → este archivo
```

Pendientes de subir junto al proyecto:

- `og-image.jpg` — **1200×630 px**, URL absoluta ya declarada en las meta tags
- `icon-192.png`, `icon-512.png`, `icon-512-maskable.png`

---

## Despliegue

**GitHub Pages:** subir los archivos a la raíz del repo → Settings → Pages → rama `main` / carpeta `/root`.

**Hostinger / dominio propio:** cargar en `public_html/apps/suplantacion-identidad/`.

Si la ruta final cambia, actualizar `og:url`, `og:image` y `twitter:image` en el `<head>` para que la vista previa de WhatsApp y redes funcione.

**Nota:** siguiendo la regla del proyecto, esta app **no incluye chat de IA** (CORS bloqueado en GitHub Pages para apps de leyes colombianas).

---

## Privacidad — Habeas Data (Ley 1581 de 2012)

- Ningún dato sale del dispositivo: todo se guarda en `localStorage` bajo la clave `vphm_suplantacion_v1`.
- El documento de identidad se **enmascara por defecto** en el texto generado (interruptor visible para el usuario).
- Botón «Borrar datos» que elimina el almacenamiento local con confirmación previa.
- Aviso de tratamiento de datos visible en el formulario.

---

## Aspectos técnicos

- Sin dependencias ni frameworks. Tipografías: Zilla Slab + Source Sans 3 (Google Fonts).
- Pestañas accesibles con `role="tab"` / `aria-selected`, foco visible y `prefers-reduced-motion` respetado.
- Responsive desde 320 px.
- Paleta: papel de seguridad `#E7EDE6`, tinta `#14261F`, sello `#A5202B`, oficial `#1B4F8C`, oro `#9A7420`.

---

## Aviso

Contenido informativo con fines educativos. No sustituye la asesoría de un abogado ni constituye consulta jurídica.

Fuente del contenido base: infografía de La República (Sondeo LR). Normativa verificada contra el Código Penal colombiano y el decreto de salario mínimo vigente.
