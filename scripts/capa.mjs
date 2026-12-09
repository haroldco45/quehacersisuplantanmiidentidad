// Capa de texto de la imagen de vista previa (la que sale al compartir el enlace) — ¿Qué hacer si suplantan mi identidad?
export const CAPA = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0.05" stop-color="#0f1f19" stop-opacity="0.15"/><stop offset="1" stop-color="#0f1f19" stop-opacity="0.97"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="60" y="56" width="372" height="46" rx="23" fill="#c2202e"/>
  <text x="246" y="87" text-anchor="middle" font-family="DejaVu Sans, Arial" font-weight="700" font-size="21" fill="#ffffff">Ley 2573 de 2026 · ya rige</text>
  <rect x="60" y="372" width="12" height="200" fill="#ffd36b"/>
  <text x="96" y="430" font-family="DejaVu Sans, Arial" font-weight="700" font-size="54" fill="#ffffff">¿Le sacaron un crédito</text>
  <text x="96" y="490" font-family="DejaVu Sans, Arial" font-weight="700" font-size="54" fill="#ffd36b">o una línea a su nombre?</text>
  <text x="96" y="548" font-family="DejaVu Sans, Arial" font-size="23" fill="#d6e3db">Vea si le aplica · plazos · derecho de petición · noticias cada 30 min</text>
  <text x="96" y="580" font-family="DejaVu Sans, Arial" font-size="19" fill="#9fb5a9">Biblioteca Legal Colombiana · Vibras Positivas HM</text>
</svg>`);
