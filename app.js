/* ¿Qué hacer si suplantan mi identidad? · Ley 2573 al Día — Vibras Positivas HM
   Biblioteca Legal Colombiana · Volumen: Suplantación de identidad */
'use strict';
const URL_APP = 'https://quehacersisuplantanmiidentidad.netlify.app/';
// Los datos del robot se leen directo de GitHub (sus commits no gastan créditos de Netlify); si falla, copia local
const RAW = 'https://raw.githubusercontent.com/haroldco45/quehacersisuplantanmiidentidad/main/';
const TZ = 'America/Bogota';
const SMMLV = 1750905; // Decreto 1469 de 2025 — salario mínimo 2026
const LEY = 'https://cancilleria.gov.co/normograma/compilacion/docs/ley_2573_2026.htm';
const C413 = 'https://www.valoraanalitik.com/?p=518765';
const KEY = 'vphm_suplantacion_v1';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Idioma ---------- */
const T = {
  es: {
    nav_hoy:'Hoy', nav_aplica:'¿Le aplica?', nav_verdad:'Verdad o mito', nav_plazos:'Plazos', nav_guia:'Guía', nav_peticion:'Petición', actualizar:'Actualizar',
    hero_pildora:'Rige desde el 19 de noviembre de 2026',
    hero_titulo:'¿Le sacaron un crédito o una línea a su nombre?',
    hero_sub:'La Ley Estatutaria 2573 de 2026 obliga a bancos, operadores de celular y comercios a frenar el cobro, los intereses y el reporte negativo mientras se aclara la suplantación. Ojo: no borra las deudas de todo el mundo.',
    hero_b1:'Ver si me aplica', hero_b2:'Enviar derecho de petición',
    hero_pie:'Fotos reales de Wikimedia Commons y de los medios citados.',
    hoy_t:'Hoy', hoy_i:'Lo último sobre la Ley 2573, la suplantación de identidad, los bancos y DataCrédito. Se actualiza cada vez que usted entra y el robot trae noticias nuevas cada 30 minutos.',
    buscar_ph:'Buscar en vivo: Ley 2573, DataCrédito, suplantación…', buscar:'Buscar',
    vi_etq:'Lo que circula',
    vi_titular:'«Bancos ya suspenden cobro de cuotas y eliminan reporte de DataCrédito por nueva ley y sentencia de Corte Constitucional»',
    vi_fuente:'Publicación de RED+ Noticias en Facebook, 9 de diciembre de 2026.',
    vi_sello:'A medias',
    vi_txt:'La ley y la sentencia son reales, pero el alivio es solo para víctimas de suplantación de identidad: personas a las que les abrieron un crédito, una tarjeta o una línea sin saberlo. Si la deuda es suya, el cobro y el reporte siguen.',
    ap_t:'¿Le aplica la Ley 2573?', ap_i:'Responda tres preguntas y le decimos qué camino seguir.',
    vm_t:'Verdad o mito', vm_i:'Lo que se dice de la nueva ley, frente a lo que dice el texto publicado en el Diario Oficial.',
    v_verdad:'Verdad', v_mito:'Mito', v_medias:'A medias',
    pl_t:'Cuente sus plazos', pl_i:'Ponga la fecha en que radicó su reclamo ante el banco, el operador o el comercio. Contamos los días hábiles con los festivos de Colombia.',
    pl_fecha:'Fecha en que radicó el reclamo',
    pl_nota:'Los términos corren desde el día hábil siguiente. Si la entidad le avisó en otra fecha que debe denunciar, el plazo de 20 días cuenta desde ese aviso.',
    pl_vence:'Vence el {f}', pl_quedan:'días hábiles', pl_hoy:'vence hoy', pl_vencido:'vencido', pl_ya:'inmediato',
    ley_t:'La ley, artículo por artículo', ley_i:'Ley Estatutaria 2573 del 19 de mayo de 2026, Diario Oficial 53.496. La Corte Constitucional la revisó en la sentencia C-413 de 2025 y dejó algunos apartes condicionados.',
    cond:'Condicionado por la Corte',
    li_t:'Cómo llegamos hasta aquí',
    gu_t:'Guía de la víctima', gu_i:'Biblioteca Legal Colombiana · Volumen: Suplantación de identidad. Pasos, entidades, penas, multas y su relato para la denuncia.',
    tab_pasos:'Qué hacer', tab_donde:'Dónde acudir', tab_penas:'Penas', tab_calc:'Multas', tab_relato:'Mi relato',
    avance:'{n} de {t} pasos cumplidos', avance_ok:'Todos los pasos están cumplidos',
    pe_sub:'Penas del Código Penal colombiano, con el aumento del artículo 14 de la Ley 890 de 2004.',
    ca_sub:'Las multas penales se fijan en salarios mínimos. Conviértalas a pesos de 2026.',
    ca_n:'Número de salarios mínimos (SMMLV)', ca_nota:'Salario mínimo 2026: $1.750.905 (Decreto 1469 de 2025). La cifra exacta la fija el juez.',
    re_sub:'Un relato ordenado agiliza la denuncia ante la Fiscalía, que la ley le exige presentar dentro de 20 días hábiles.',
    re_aviso:'Lo que escriba aquí se guarda solo en este celular y no se envía a ningún servidor. Ley 1581 de 2012.',
    re_nombre:'Nombre completo', re_doc:'Documento de identidad', re_fecha:'Fecha en que se enteró', re_canal:'Cómo ocurrió', re_hechos:'Qué pasó',
    re_hechos_ph:'En orden: qué ocurrió, quién le avisó, qué pruebas tiene y qué perjuicio le causó.',
    re_pruebas:'Pruebas que conserva', re_mask:'Ocultar mi documento en el texto',
    re_gen:'Generar y copiar', re_wa:'Enviar por WhatsApp', re_aden:'Abrir ADenunciar', re_borrar:'Borrar mis datos',
    re_confirmar:'Se borrarán sus datos y el avance de los pasos en este celular. ¿Continuar?', re_borrado:'Datos borrados', re_copiado:'Relato copiado',
    canales:['Crédito, tarjeta o producto financiero a mi nombre','Línea de celular o plan a mi nombre','Compras o pedidos a mi nombre','Redes sociales o cuenta digital','WhatsApp o mensajería','Uso de mi cédula o documento físico','Trámite ante una entidad pública','Otro'],
    vd_t:'Videos reales', vd_i:'Explicaciones y noticias sobre la suplantación y la nueva ley. El robot busca videos nuevos cada 30 minutos.',
    sin_videos:'El robot todavía no trae videos. Se llenan solos en la próxima búsqueda.', buscar_yt:'Ver videos en YouTube',
    pt_t:'Derecho de petición: que me expliquen qué pasó',
    pt_i:'Una sola petición, enviada a la vez a la entidad que le abrió el producto, a las centrales de riesgo y a la Superintendencia Financiera. Pide suspender el cobro, corregir el reporte y entregarle copia de los documentos con los que aprobaron el crédito.',
    pt_nombre:'Nombre completo', pt_cc:'Cédula', pt_ciudad:'Ciudad', pt_correo:'Su correo para la respuesta', pt_tel:'Celular (opcional)',
    pt_tipo:'Qué le abrieron a su nombre', pt_entidad:'Nombre de la entidad (banco, operador o comercio)', pt_entidad_ph:'Ej.: Banco X, Operador Y',
    pt_ecorreo:'Correo de notificaciones de esa entidad', pt_ecorreo_ph:'Está en su página web o en su certificado de Cámara de Comercio',
    pt_producto:'Número o referencia del producto (si lo sabe)', pt_valor:'Valor que le cobran (si lo sabe)', pt_denuncia:'N.º de denuncia ante Fiscalía (si ya la tiene)',
    pt_sfc:'Es un banco o entidad financiera (copia a la Superfinanciera)',
    pt_dest:'Se envía a', pt_enviar:'Enviar a todas las entidades', pt_gmail:'Abrir en Gmail', pt_copiar:'Copiar texto',
    pt_nota:'La app no guarda estos datos: el correo sale desde su propia cuenta. Adjunte copia de su cédula y la constancia de la denuncia. Revise los correos antes de enviar, pueden cambiar.',
    pt_falta:'Escriba el correo de la entidad que le abrió el producto', pt_sic:'Superintendencia de Industria y Comercio — ya no recibe por correo: si no le responden, radique la queja en su formulario PQRSDF',
    pt_tu:'CIFIN S.A.S. – TransUnion (correo de notificaciones registrado)', pt_dc:'Experian Colombia – DataCrédito',
    pt_ent:'{e} (la entidad que le cobra)', pt_ent0:'La entidad que le cobra', pt_sfc_d:'Superintendencia Financiera de Colombia (copia)',
    tipos:['crédito','tarjeta de crédito','línea de celular o plan','cuenta bancaria','compra a crédito','otro producto o servicio'],
    fu_t:'Todas las noticias', ver_mas:'Ver más', fuente:'Fuente',
    pie_txt:'Biblioteca Legal Colombiana · Volumen: Suplantación de identidad. App ciudadana independiente, no es del Gobierno, de ningún banco ni de ninguna central de riesgo. Contenido informativo: no reemplaza la asesoría de un abogado.',
    creditos:'Fotos: Wikimedia Commons — {c}. Fotos de noticias: de cada medio citado.',
    compartir:'Compartir por WhatsApp',
    hoy_ultimas:'Hoy no hay notas nuevas todavía. Estas son las últimas:', robot:'Robot: última búsqueda {h} (hora Colombia)',
    busc_cargando:'Buscando en vivo en los medios…', busc_ok:'{n} noticias en vivo encontradas', busc_nada:'La búsqueda en vivo no respondió. Mostramos lo que trajo el robot.',
    sin_noticias:'El robot está trayendo las primeras noticias. Toque «Actualizar» en un momento.',
    nueva:'NUEVA', hace_min:'hace {n} min', hace_h:'hace {n} h', hace_d:'hace {n} d',
    copiado:'Texto copiado',
    compartir_txt:'¿Le sacaron un crédito o una línea a su nombre? Con la Ley 2573 de 2026 deben frenar el cobro y el reporte mientras se aclara. Vea si le aplica y envíe el derecho de petición:',
    qz_paso:'Pregunta {n} de 3', qz_otra:'Volver a empezar', qz_ir:'Ir al derecho de petición', qz_plazos:'Contar mis plazos'
  },
  en: {
    nav_hoy:'Today', nav_aplica:'Does it apply?', nav_verdad:'Fact check', nav_plazos:'Deadlines', nav_guia:'Guide', nav_peticion:'Petition', actualizar:'Refresh',
    hero_pildora:'In force since November 19, 2026',
    hero_titulo:'Did someone open a loan or phone line in your name?',
    hero_sub:'Colombia\'s Statutory Law 2573 of 2026 requires banks, mobile carriers and stores to stop collection, interest and negative credit reports while identity theft is cleared up. Careful: it does not wipe out everyone\'s debts.',
    hero_b1:'Check if it applies to me', hero_b2:'Send a right of petition',
    hero_pie:'Real photos from Wikimedia Commons and the cited outlets.',
    hoy_t:'Today', hoy_i:'The latest on Law 2573, identity theft, banks and DataCrédito. It refreshes every time you open the app, and the robot brings new stories every 30 minutes.',
    buscar_ph:'Live search: Law 2573, DataCrédito, identity theft…', buscar:'Search',
    vi_etq:'What is going around',
    vi_titular:'"Banks now suspend installment collection and erase DataCrédito reports under new law and Constitutional Court ruling"',
    vi_fuente:'RED+ Noticias Facebook post, December 9, 2026.',
    vi_sello:'Half true',
    vi_txt:'The law and the ruling are real, but the relief is only for identity-theft victims: people who had a loan, card or phone line opened without knowing. If the debt is yours, collection and the report continue.',
    ap_t:'Does Law 2573 apply to you?', ap_i:'Answer three questions and we will tell you which path to take.',
    vm_t:'Fact check', vm_i:'What people say about the new law, compared with the text published in the Official Gazette.',
    v_verdad:'True', v_mito:'False', v_medias:'Half true',
    pl_t:'Count your deadlines', pl_i:'Enter the date you filed your claim with the bank, carrier or store. We count business days using Colombian public holidays.',
    pl_fecha:'Date you filed the claim',
    pl_nota:'Deadlines start the next business day. If the entity told you on a different date that you must file a criminal complaint, the 20-day period runs from that notice.',
    pl_vence:'Due {f}', pl_quedan:'business days', pl_hoy:'due today', pl_vencido:'overdue', pl_ya:'immediate',
    ley_t:'The law, article by article', ley_i:'Statutory Law 2573 of May 19, 2026, Official Gazette 53,496. The Constitutional Court reviewed it in ruling C-413 of 2025 and attached conditions to some provisions.',
    cond:'Conditioned by the Court',
    li_t:'How we got here',
    gu_t:'Victim\'s guide', gu_i:'Colombian Legal Library · Volume: Identity theft. Steps, agencies, penalties, fines and your statement for the complaint.',
    tab_pasos:'What to do', tab_donde:'Where to go', tab_penas:'Penalties', tab_calc:'Fines', tab_relato:'My statement',
    avance:'{n} of {t} steps done', avance_ok:'All steps are done',
    pe_sub:'Penalties under the Colombian Criminal Code, including the increase in Article 14 of Law 890 of 2004.',
    ca_sub:'Criminal fines are set in minimum wages. Convert them to 2026 pesos.',
    ca_n:'Number of minimum wages (SMMLV)', ca_nota:'2026 minimum wage: COP 1,750,905 (Decree 1469 of 2025). The judge sets the exact amount.',
    re_sub:'An orderly statement speeds up the criminal complaint, which the law requires within 20 business days.',
    re_aviso:'What you type here is stored only on this phone and is never sent to a server. Law 1581 of 2012.',
    re_nombre:'Full name', re_doc:'ID number', re_fecha:'Date you found out', re_canal:'How it happened', re_hechos:'What happened',
    re_hechos_ph:'In order: what happened, who told you, what evidence you have and what harm it caused.',
    re_pruebas:'Evidence you have', re_mask:'Hide my ID number in the text',
    re_gen:'Generate and copy', re_wa:'Send on WhatsApp', re_aden:'Open ADenunciar', re_borrar:'Delete my data',
    re_confirmar:'Your data and step progress on this phone will be deleted. Continue?', re_borrado:'Data deleted', re_copiado:'Statement copied',
    canales:['Loan, card or financial product in my name','Phone line or plan in my name','Purchases or orders in my name','Social media or online account','WhatsApp or messaging','Use of my ID card or physical document','Procedure before a public agency','Other'],
    vd_t:'Real videos', vd_i:'Explainers and news on identity theft and the new law. The robot looks for new videos every 30 minutes.',
    sin_videos:'The robot has not brought videos yet. They fill in on the next search.', buscar_yt:'See videos on YouTube',
    pt_t:'Right of petition: tell me what happened',
    pt_i:'One petition, sent at once to the entity that opened the product, the credit bureaus and the Financial Superintendency. It asks them to stop collection, correct the report and give you copies of the documents used to approve the loan.',
    pt_nombre:'Full name', pt_cc:'ID number (cédula)', pt_ciudad:'City', pt_correo:'Your email for the reply', pt_tel:'Mobile (optional)',
    pt_tipo:'What was opened in your name', pt_entidad:'Name of the entity (bank, carrier or store)', pt_entidad_ph:'E.g.: Bank X, Carrier Y',
    pt_ecorreo:'That entity\'s notifications email', pt_ecorreo_ph:'On its website or its Chamber of Commerce certificate',
    pt_producto:'Product number or reference (if known)', pt_valor:'Amount they are charging (if known)', pt_denuncia:'Prosecutor\'s complaint number (if you have it)',
    pt_sfc:'It is a bank or financial entity (copy to the Financial Superintendency)',
    pt_dest:'Sent to', pt_enviar:'Send to all entities', pt_gmail:'Open in Gmail', pt_copiar:'Copy text',
    pt_nota:'The app does not store this data: the email goes out from your own account. Attach a copy of your ID and the complaint record. Check the addresses before sending; they may change. The petition itself is in Spanish, as Colombian entities require.',
    pt_falta:'Type the email of the entity that opened the product', pt_sic:'Superintendency of Industry and Commerce — no longer takes email: if nobody answers, file a complaint on its PQRSDF form',
    pt_tu:'CIFIN S.A.S. – TransUnion (registered notifications email)', pt_dc:'Experian Colombia – DataCrédito',
    pt_ent:'{e} (the entity charging you)', pt_ent0:'The entity charging you', pt_sfc_d:'Financial Superintendency of Colombia (copy)',
    tipos:['crédito','tarjeta de crédito','línea de celular o plan','cuenta bancaria','compra a crédito','otro producto o servicio'],
    fu_t:'All news', ver_mas:'Show more', fuente:'Source',
    pie_txt:'Colombian Legal Library · Volume: Identity theft. Independent citizen app, not affiliated with the government, any bank or any credit bureau. Information only: not a substitute for a lawyer\'s advice.',
    creditos:'Photos: Wikimedia Commons — {c}. News photos: from each cited outlet.',
    compartir:'Share on WhatsApp',
    hoy_ultimas:'No new stories today yet. Here are the latest:', robot:'Robot: last search {h} (Colombia time)',
    busc_cargando:'Searching live across the media…', busc_ok:'{n} live stories found', busc_nada:'Live search did not respond. Showing what the robot found.',
    sin_noticias:'The robot is fetching the first stories. Tap "Refresh" in a moment.',
    nueva:'NEW', hace_min:'{n} min ago', hace_h:'{n} h ago', hace_d:'{n} d ago',
    copiado:'Text copied',
    compartir_txt:'Did someone open a loan or phone line in your name? Under Colombia\'s Law 2573 of 2026 they must stop collection and the credit report while it is cleared up. Check if it applies and send the petition:',
    qz_paso:'Question {n} of 3', qz_otra:'Start over', qz_ir:'Go to the right of petition', qz_plazos:'Count my deadlines'
  }
};
let LANG = 'es';
try { LANG = localStorage.getItem('vphm_sup_lang') || 'es'; } catch {}
if (!T[LANG]) LANG = 'es';
const t = (k, v = {}) => String(T[LANG][k] ?? T.es[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x]);
const L = o => (o && typeof o === 'object') ? (o[LANG] ?? o.es) : o;
const num = (n, dec = 0) => Number(n).toLocaleString(LANG === 'en' ? 'en-US' : 'es-CO', { minimumFractionDigits: dec, maximumFractionDigits: dec });
const pesos = n => '$' + num(Math.round(n));
function aplicarIdioma() {
  document.documentElement.lang = LANG === 'es' ? 'es-CO' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('[data-i18n-ph]').forEach(el => el.placeholder = t(el.dataset.i18nPh));
  $('#btnLang').textContent = LANG === 'es' ? 'EN' : 'ES';
}

/* ---------- Contenido ---------- */
const MARCADOR = [
  { n: 0, pre: '$', etq: { es: 'de intereses y gastos de cobranza mientras se aclara (art. 8)', en: 'in interest and collection fees while it is cleared up (art. 8)' } },
  { n: 10, suf: { es: 'días', en: 'days' }, etq: { es: 'hábiles para que la entidad le responda (art. 5)', en: 'business days for the entity to answer you (art. 5)' } },
  { n: 15, suf: { es: '+8 días', en: '+8 days' }, etq: { es: 'para resolver su petición; si no responden, se entiende a su favor (art. 7)', en: 'to resolve your petition; silence counts in your favor (art. 7)' } },
  { n: 20, suf: { es: 'días', en: 'days' }, etq: { es: 'hábiles tiene usted para denunciar ante la Fiscalía (art. 8)', en: 'business days you have to report it to prosecutors (art. 8)' } }
];

const VM = [
  { v: 'mito', t: { es: '«Los bancos ya suspendieron el cobro de cuotas a todo el mundo»', en: '"Banks have suspended installment collection for everyone"' },
    x: { es: 'La suspensión es solo para quien informa a la entidad que fue víctima de suplantación. Quien sacó el crédito y está atrasado sigue debiendo.', en: 'Suspension only applies to people who tell the entity they were victims of identity theft. Anyone who took out the loan and is behind still owes it.' },
    f: 'Ley 2573 de 2026, arts. 1 y 8', url: LEY },
  { v: 'medias', t: { es: '«Eliminan el reporte de DataCrédito»', en: '"They erase the DataCrédito report"' },
    x: { es: 'Primero se corrige el dato negativo con la leyenda «Víctima de Falsedad Personal», que no baja su puntaje. El reporte desaparece del todo cuando se confirma la suplantación.', en: 'First the negative entry is corrected with the label "Víctima de Falsedad Personal", which does not lower your score. The report is fully removed once the identity theft is confirmed.' },
    f: 'Ley 2573 de 2026, arts. 7 y 9', url: LEY },
  { v: 'verdad', t: { es: '«Mientras se investiga no le pueden cobrar intereses»', en: '"They cannot charge interest during the investigation"' },
    x: { es: 'Apenas usted informa, la entidad debe suspender el cobro, incluidos intereses y gastos de cobranza.', en: 'As soon as you report it, the entity must suspend collection, including interest and collection fees.' },
    f: 'Ley 2573 de 2026, art. 8', url: LEY },
  { v: 'mito', t: { es: '«Basta con decir que me suplantaron»', en: '"Saying I was impersonated is enough"' },
    x: { es: 'Debe aportar soportes y denunciar ante la Fiscalía dentro de 20 días hábiles. Si no lo hace, el cobro y el reporte pueden reanudarse.', en: 'You must provide supporting documents and file a complaint with prosecutors within 20 business days. Otherwise collection and reporting can resume.' },
    f: 'Ley 2573 de 2026, arts. 6 y 8', url: LEY },
  { v: 'verdad', t: { es: '«El banco tiene que mostrar con qué documentos aprobó el crédito»', en: '"The bank must show the documents it used to approve the loan"' },
    x: { es: 'Debe entregarle copia de la información usada para aprobar el producto y no se puede negar. La carga de la prueba recae en quien está en mejores condiciones de probar.', en: 'It must give you a copy of the information used to approve the product and cannot refuse. The burden of proof falls on whoever is best placed to prove.' },
    f: 'Ley 2573 de 2026, arts. 2 y 5', url: LEY },
  { v: 'mito', t: { es: '«El banco decide si hubo o no suplantación»', en: '"The bank decides whether there was identity theft"' },
    x: { es: 'La entidad debe verificar en detalle, pero no puede declarar que no hubo suplantación: eso le corresponde a un juez.', en: 'The entity must verify in detail, but it cannot declare that no identity theft occurred: only a judge can.' },
    f: 'Ley 2573 de 2026, art. 10', url: LEY },
  { v: 'verdad', t: { es: '«Si no le responden a tiempo, gana usted»', en: '"If they do not answer in time, you win"' },
    x: { es: 'La petición se resuelve en 15 días hábiles, prorrogables 8. Si callan, se entiende concedida y puede pedir sanción ante la SIC o la Superfinanciera.', en: 'The petition must be resolved within 15 business days, extendable by 8. Silence means it is granted, and you can seek sanctions before the SIC or the Financial Superintendency.' },
    f: 'Ley 2573 de 2026, art. 7', url: LEY },
  { v: 'medias', t: { es: '«La ley rige desde mayo»', en: '"The law has been in force since May"' },
    x: { es: 'Se sancionó el 19 de mayo de 2026, pero empezó a regir seis meses después: el 19 de noviembre de 2026.', en: 'It was signed on May 19, 2026, but took effect six months later: November 19, 2026.' },
    f: 'Ley 2573 de 2026, art. 13', url: LEY },
  { v: 'verdad', t: { es: '«La Corte Constitucional le dio el visto bueno»', en: '"The Constitutional Court approved it"' },
    x: { es: 'En la sentencia C-413 de 2025 declaró constitucional el proyecto, con condiciones para algunas expresiones.', en: 'In ruling C-413 of 2025 it found the bill constitutional, with conditions on some wording.' },
    f: 'Valora Analitik — sentencia C-413 de 2025', url: C413 }
];

const ARTS = [
  { n: 1, t: { es: 'Objeto', en: 'Purpose' }, x: { es: 'Proteger a quien le usaron la identidad para sacar productos: frenar el cobro de esas deudas y los reportes negativos.', en: 'Protect people whose identity was used to obtain products: stop collection of those debts and negative reports.' } },
  { n: 2, t: { es: 'Carga dinámica de la prueba', en: 'Dynamic burden of proof' }, c: true, x: { es: 'Prueba quien está en mejores condiciones. Bancos y operadores deben mostrar los documentos que recibieron para aprobar el producto.', en: 'Whoever is best placed must prove. Banks and carriers must show the documents they received to approve the product.' } },
  { n: 4, t: { es: 'Tipos de suplantación', en: 'Types of identity theft' }, x: { es: 'Uso de datos o documentos para fines ilícitos, perfiles digitales falsos y suplantación por medios electrónicos.', en: 'Use of data or documents for illicit ends, fake online profiles and impersonation by electronic means.' } },
  { n: 5, t: { es: 'Deberes de bancos, operadores y comercios', en: 'Duties of banks, carriers and stores' }, x: { es: 'Responder en 10 días hábiles, reportarlo como «víctima de falsedad personal» sin afectar su puntaje, suspender el servicio fraudulento, darle copia de los documentos e informar a la DIAN.', en: 'Answer within 10 business days, report you as a "victim of identity fraud" without hurting your score, suspend the fraudulent service, give you document copies and notify the DIAN.' } },
  { n: 6, t: { es: 'Deberes de la víctima', en: 'Victim\'s duties' }, x: { es: 'Avisar a la entidad, aportar soportes, denunciar ante Fiscalía o Policía, reportar perfiles falsos y hacer la validación de identidad.', en: 'Notify the entity, provide evidence, file a complaint with prosecutors or police, report fake profiles and complete identity verification.' } },
  { n: 7, t: { es: 'Corrección del reporte', en: 'Correcting the report' }, x: { es: 'La entidad coteja en 10 días hábiles y corrige el dato con la leyenda «Víctima de Falsedad Personal». Las peticiones se resuelven en 15 días hábiles (+8); si no, silencio a su favor.', en: 'The entity compares documents within 10 business days and corrects the entry with the label "Víctima de Falsedad Personal". Petitions are resolved in 15 business days (+8); otherwise silence counts in your favor.' } },
  { n: 8, t: { es: 'Suspensión del cobro', en: 'Collection suspended' }, c: true, x: { es: 'Apenas se informa, se suspende el cobro con intereses y gastos. Usted tiene 20 días hábiles para denunciar; si no, el cobro puede volver.', en: 'Once reported, collection stops, including interest and fees. You have 20 business days to file a complaint; otherwise collection may resume.' } },
  { n: 9, t: { es: 'Hasta cuándo dura', en: 'How long it lasts' }, c: true, x: { es: 'Hasta que un juez cierre el caso penal. Si se confirma la suplantación, queda libre de cobros y reportes; si no, el cobro sigue con intereses.', en: 'Until a judge closes the criminal case. If identity theft is confirmed, you are freed from collection and reports; if not, collection resumes with interest.' } },
  { n: 10, t: { es: 'Solo un juez decide', en: 'Only a judge decides' }, x: { es: 'La entidad verifica, y si las pruebas muestran la suplantación lo exonera, pero no puede declarar por su cuenta que no la hubo.', en: 'The entity verifies, and if the evidence shows identity theft it clears you, but it cannot rule on its own that there was none.' } },
  { n: 11, t: { es: 'Ruta de atención', en: 'Support route' }, x: { es: 'Las autoridades deben ofrecer canales virtuales, presenciales y telefónicos, y el Gobierno publicar una ruta de atención a víctimas.', en: 'Authorities must offer online, in-person and phone channels, and the government must publish a victim support route.' } },
  { n: 13, t: { es: 'Vigencia', en: 'Entry into force' }, x: { es: 'Rige seis meses después de su promulgación: desde el 19 de noviembre de 2026.', en: 'In force six months after enactment: from November 19, 2026.' } }
];

const LINEA = [
  { f: '2022', x: { es: 'Se radica en la Cámara el Proyecto de Ley Estatutaria 190 de 2022.', en: 'Statutory Bill 190 of 2022 is filed in the House.' } },
  { f: '2023', x: { es: 'Pasa al Senado como Proyecto 303 de 2023.', en: 'It moves to the Senate as Bill 303 of 2023.' } },
  { f: 'oct. 2025', fen: 'Oct 2025', x: { es: 'La Corte Constitucional, en la sentencia C-413 de 2025, lo declara constitucional con algunos condicionamientos.', en: 'In ruling C-413 of 2025 the Constitutional Court finds it constitutional, with some conditions.' }, url: C413 },
  { f: '19 may. 2026', fen: 'May 19, 2026', x: { es: 'Se sanciona la Ley Estatutaria 2573 de 2026.', en: 'Statutory Law 2573 of 2026 is signed.' }, url: LEY },
  { f: '20 may. 2026', fen: 'May 20, 2026', x: { es: 'Se publica en el Diario Oficial 53.496. Empiezan a correr seis meses para que la SIC, la Superfinanciera y MinTIC expidan los protocolos.', en: 'Published in Official Gazette 53,496. The SIC, Financial Superintendency and ICT Ministry get six months to issue protocols.' } },
  { f: '19 nov. 2026', fen: 'Nov 19, 2026', x: { es: 'La ley entra en vigencia.', en: 'The law takes effect.' } },
  { f: '9 dic. 2026', fen: 'Dec 9, 2026', hoy: true, x: { es: 'Se vuelve viral un titular que exagera su alcance. Esta app lo explica.', en: 'A headline exaggerating its scope goes viral. This app explains it.' } }
];

const PASOS = [
  { t: { es: 'Guarde las pruebas y revise su historial', en: 'Keep the evidence and check your credit history' }, d: { es: 'Capturas, mensajes, correos y extractos con fecha y hora. Consulte gratis su historia en DataCrédito y TransUnion para ver qué le abrieron.', en: 'Screenshots, messages, emails and statements with date and time. Check your history for free at DataCrédito and TransUnion to see what was opened.' } },
  { t: { es: 'Avise a la entidad y pida que frene el cobro', en: 'Notify the entity and ask it to stop collection' }, d: { es: 'Banco, operador o comercio. Por la Ley 2573 deben suspender cobro, intereses y gastos. Pida el número de radicado.', en: 'Bank, carrier or store. Under Law 2573 they must suspend collection, interest and fees. Ask for the filing number.' } },
  { t: { es: 'Denuncie ante la Fiscalía en 20 días hábiles', en: 'File a criminal complaint within 20 business days' }, d: { es: 'Por ADenunciar o en una URI. Guarde el número de noticia criminal: sin él, el cobro puede volver.', en: 'Through ADenunciar or at a URI office. Keep the case number: without it, collection may resume.' } },
  { t: { es: 'Pida copia de los documentos y la corrección del dato', en: 'Request document copies and correction of the entry' }, d: { es: 'Con el derecho de petición de esta app: copia de lo que usaron para aprobar el producto y la leyenda «Víctima de Falsedad Personal».', en: 'With this app\'s petition: copies of what they used to approve the product and the label "Víctima de Falsedad Personal".' } },
  { t: { es: 'Blinde sus cuentas', en: 'Lock down your accounts' }, d: { es: 'Cambie contraseñas, active doble factor y las alertas gratuitas de las centrales de riesgo.', en: 'Change passwords, turn on two-factor authentication and free credit bureau alerts.' } },
  { t: { es: 'Si no le responden, escale', en: 'If they do not answer, escalate' }, d: { es: 'Pasados 15 días hábiles (o 23 con prórroga) se entiende a su favor. Pida sanción ante la Superfinanciera o la SIC.', en: 'After 15 business days (23 if extended) silence counts in your favor. Ask the Financial Superintendency or the SIC for sanctions.' } }
];

const DONDE = [
  { h: 'Fiscalía General de la Nación', p: { es: 'La denuncia penal que exige la Ley 2573. También en las URI y la línea 122.', en: 'The criminal complaint Law 2573 requires. Also at URI offices and line 122.' }, c: [['ADenunciar', 'https://adenunciar.policia.gov.co/']] },
  { h: 'Policía Nacional — CAI Virtual', p: { es: 'Si ocurrió por internet, redes sociales o cuentas digitales. Línea 123.', en: 'If it happened online, on social media or digital accounts. Line 123.' }, c: [['caivirtual.policia.gov.co', 'https://caivirtual.policia.gov.co/']] },
  { h: { es: 'La entidad que le abrió el producto', en: 'The entity that opened the product' }, p: { es: 'Banco, operador de celular o comercio: es la «fuente» del reporte y la que debe frenar el cobro y corregir el dato.', en: 'Bank, mobile carrier or store: it is the "source" of the report and must stop collection and correct the entry.' }, c: [] },
  { h: 'Experian Colombia — DataCrédito', p: { es: 'Consulta gratis de su historial, reclamos y alertas de suplantación.', en: 'Free history check, claims and identity-theft alerts.' }, c: [['midatacredito.com', 'https://www.midatacredito.com/'], ['servicioalciudadano@experian.com', 'mailto:servicioalciudadano@experian.com']] },
  { h: 'CIFIN S.A.S. — TransUnion', p: { es: 'La otra central de riesgo. Consulta de historial y reclamos por sus canales.', en: 'The other credit bureau. History checks and claims through its channels.' }, c: [['transunion.co', 'https://www.transunion.co/']] },
  { h: 'Superintendencia Financiera de Colombia', p: { es: 'Si es un banco o entidad vigilada y no le responden. Línea 01 8000 120 100 o #903.', en: 'If it is a bank or supervised entity and it does not answer. Line 01 8000 120 100 or #903.' }, c: [['super@superfinanciera.gov.co', 'mailto:super@superfinanciera.gov.co'], ['Formule su queja', 'https://www.superfinanciera.gov.co/FormuleSuQueja/faces/registro/registro.xhtml']] },
  { h: 'Superintendencia de Industria y Comercio', p: { es: 'Protección de datos personales y operadores de celular o comercios. Ya no recibe por correo: use el formulario.', en: 'Personal data protection, mobile carriers and stores. No longer takes email: use the form.' }, c: [['Formulario PQRSDF', 'https://servicioslinea.sic.gov.co/servilinea/pqrsf/']] },
  { h: 'Registraduría Nacional del Estado Civil', p: { es: 'Si el caso tiene que ver con su cédula o un documento de identidad falso.', en: 'If the case involves your ID card or a forged identity document.' }, c: [['registraduria.gov.co', 'https://www.registraduria.gov.co/']] }
];

const PENAS = [
  { a: 'ARTÍCULO 296', leve: true, h: { es: 'Falsedad personal', en: 'Personal impersonation' }, p: { es: 'Solo multa · sin prisión', en: 'Fine only · no prison' }, d: { es: 'Suplantar a alguien o atribuirse nombre, edad, estado civil o calidad con efectos jurídicos, siempre que no sea otro delito.', en: 'Impersonating someone or claiming a name, age, marital status or capacity with legal effect, unless it is another crime.' } },
  { a: 'ARTÍCULO 287', h: { es: 'Falsedad material en documento público', en: 'Forgery of a public document' }, p: { es: '4 a 9 años de prisión', en: '4 to 9 years in prison' }, d: { es: 'Falsificar un documento público que pueda servir de prueba.', en: 'Forging a public document that can serve as evidence.' } },
  { a: 'ARTÍCULO 291', h: { es: 'Uso de documento público falso', en: 'Use of a forged public document' }, p: { es: '4 a 12 años de prisión', en: '4 to 12 years in prison' }, d: { es: 'Usar el documento falso aunque no se haya falsificado. Presentar una cédula ajena o adulterada entra aquí.', en: 'Using the forged document even without forging it. Presenting someone else\'s or an altered ID falls here.' } },
  { a: 'ARTÍCULO 246', h: { es: 'Estafa', en: 'Fraud' }, p: { es: '32 a 144 meses de prisión + multa hasta 1.500 SMMLV', en: '32 to 144 months in prison + fine up to 1,500 minimum wages' }, d: { es: 'Obtener provecho ilícito induciendo a alguien en error. Es el delito más común cuando se sacan créditos a nombre ajeno.', en: 'Obtaining unlawful gain by misleading someone. The most common crime when loans are taken out in another\'s name.' } },
  { a: 'ARTÍCULO 453', h: { es: 'Fraude procesal', en: 'Procedural fraud' }, p: { es: '6 a 12 años de prisión + multa', en: '6 to 12 years in prison + fine' }, d: { es: 'Engañar a un servidor público para obtener una decisión contraria a la ley.', en: 'Misleading a public official to obtain an unlawful decision.' } },
  { a: 'ARTÍCULOS 269A–269J · LEY 1273 DE 2009', h: { es: 'Delitos informáticos', en: 'Cybercrimes' }, p: { es: '48 a 96 meses de prisión + multa 100 a 1.000 SMMLV', en: '48 to 96 months in prison + fine of 100 to 1,000 minimum wages' }, d: { es: 'Violación de datos personales, sitios web falsos para capturar datos y acceso abusivo a sistemas.', en: 'Personal data violations, fake websites to capture data and unauthorized system access.' } }
];
const CHIPS = [[100, { es: 'mínimo Ley 1273', en: 'Law 1273 minimum' }], [200, { es: 'mínimo fraude procesal', en: 'procedural fraud minimum' }], [1000, { es: 'tope Ley 1273', en: 'Law 1273 cap' }], [1500, { es: 'tope estafa', en: 'fraud cap' }]];

/* ---------- Fechas en hora de Colombia y días hábiles ---------- */
const fmtDia = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' });
const diaCO = d => fmtDia.format(new Date(d));
const hoyCO = () => diaCO(Date.now());
const loc = () => LANG === 'es' ? 'es-CO' : 'en-US';
function fechaLarga(d, conHora) {
  return new Intl.DateTimeFormat(loc(), { timeZone: TZ, day: 'numeric', month: 'short', year: conHora ? undefined : 'numeric', hour: conHora ? 'numeric' : undefined, minute: conHora ? '2-digit' : undefined }).format(new Date(d));
}
function hace(d) {
  const m = Math.max(1, Math.round((Date.now() - new Date(d)) / 60000));
  if (m < 60) return t('hace_min', { n: m });
  if (m < 1440) return t('hace_h', { n: Math.round(m / 60) });
  return t('hace_d', { n: Math.round(m / 1440) });
}
// Fechas "civiles" (sin hora) como UTC a mediodía para no correrse de día
const ymd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d, 12)); };
const iso = d => d.toISOString().slice(0, 10);
const masDias = (d, n) => new Date(d.getTime() + n * 864e5);
function pascua(y) { // algoritmo de Butcher
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
    mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(y, mes - 1, dia, 12));
}
const lunes = d => { const w = d.getUTCDay(); return w === 1 ? d : masDias(d, (8 - w) % 7); };
const FEST = {};
function festivos(y) { // Ley 51 de 1983 (Ley Emiliani)
  if (FEST[y]) return FEST[y];
  const s = new Set(), D = (m, d) => new Date(Date.UTC(y, m - 1, d, 12)), P = pascua(y);
  [[1, 1], [5, 1], [7, 20], [8, 7], [12, 8], [12, 25]].forEach(([m, d]) => s.add(iso(D(m, d))));
  [[1, 6], [3, 19], [6, 29], [8, 15], [10, 12], [11, 1], [11, 11]].forEach(([m, d]) => s.add(iso(lunes(D(m, d)))));
  [-3, -2, 43, 64, 71].forEach(n => s.add(iso(masDias(P, n))));
  return (FEST[y] = s);
}
const habil = d => { const w = d.getUTCDay(); return w !== 0 && w !== 6 && !festivos(d.getUTCFullYear()).has(iso(d)); };
function sumarHabiles(d, n) { let x = d, c = 0; while (c < n) { x = masDias(x, 1); if (habil(x)) c++; } return x; }
function habilesEntre(desde, hasta) { // días hábiles que faltan desde hoy (sin contar hoy) hasta la fecha, inclusive
  if (hasta <= desde) return iso(hasta) === iso(desde) ? 0 : -1;
  let x = desde, c = 0; while (iso(x) < iso(hasta)) { x = masDias(x, 1); if (habil(x)) c++; } return c;
}

/* ---------- Datos del robot ---------- */
let D = { noticias: { items: [] }, videos: { items: [] }, creditos: [] };
let FOTOS = {};
let enVivo = [];
async function cargarJSON(ruta) {
  for (const base of [RAW, '']) {
    try {
      const r = await fetch(`${base}${ruta}?t=${Date.now()}`, { cache: 'no-store' });
      if (r.ok) return { j: await r.json(), base };
    } catch {}
  }
  throw new Error(ruta);
}
async function cargarTodo() {
  const [n, v, c] = await Promise.allSettled(['data/noticias.json', 'data/videos.json', 'img/creditos.json'].map(cargarJSON));
  if (n.status === 'fulfilled') D.noticias = n.value.j;
  if (v.status === 'fulfilled') D.videos = v.value.j;
  if (c.status === 'fulfilled' && Array.isArray(c.value.j)) {
    D.creditos = c.value.j;
    FOTOS = Object.fromEntries(D.creditos.map(x => [x.slot, c.value.base + x.archivo]));
  }
}
const fotosBase = () => ['tarjetas', 'celular', 'banco', 'teclado', 'firma', 'ciudad'].map(s => FOTOS[s]).filter(Boolean);

/* ---------- Búsqueda en vivo (Google News + Bing por proxies) ---------- */
const SUPL = /suplant|falsedad personal|robo de identidad|identidad|2573|c-413/i;
const TEMA = /banc|cr[eé]dit|datacr|riesgo|cobr|report|deud|financ|fraud|estaf|ley|celular|operador|superintend|\bsic\b|corte|v[ií]ctima/i;
const FUERA = /m[eé]xic|per[uú]\b|chile|argentin|espa[ñn]a|ecuador|venezuel|bolivia|paraguay|uruguay|guatemala|honduras|panam[aá]|costa rica|rep[uú]blica dominicana|el salvador|nicaragua|estados unidos|ee\.? ?uu|cdmx|\binapi\b|\bine\b|diputad|canari|fashion.?s park|the clinic|carabiner|\bpdi\b|\brut\b/i;
const PROXIES = [
  u => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
  u => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
  u => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`
];
async function traerProxy(u) {
  for (const p of PROXIES) {
    try {
      const r = await fetch(p(u), { signal: AbortSignal.timeout(9000) });
      if (r.ok) { const txt = await r.text(); if (txt.includes('<item')) return txt; }
    } catch {}
  }
  throw new Error('proxies');
}
function parsearRSS(xml, bing) {
  const doc = new DOMParser().parseFromString(xml, 'text/xml');
  return [...doc.querySelectorAll('item')].map(it => {
    let titulo = it.querySelector('title')?.textContent?.trim() || '';
    let url = it.querySelector('link')?.textContent?.trim() || '';
    let fuente = it.querySelector('source')?.textContent?.trim() || '';
    if (bing) { try { url = new URL(url).searchParams.get('url') || url; } catch {} }
    else if (titulo.includes(' - ')) { const i = titulo.lastIndexOf(' - '); fuente = fuente || titulo.slice(i + 3); titulo = titulo.slice(0, i); }
    const f = new Date(it.querySelector('pubDate')?.textContent || Date.now());
    let foto = '';
    const media = [...it.getElementsByTagName('*')].find(e => /content|thumbnail|Image/i.test(e.localName) && (e.getAttribute('url') || /^https?:/.test(e.textContent)));
    if (media) foto = media.getAttribute('url') || media.textContent;
    if (/bing\.com\/th/.test(foto)) foto = '';
    if (!fuente) { try { fuente = new URL(url).hostname.replace(/^www\./, ''); } catch {} }
    return { titulo, url, fuente, fecha: isNaN(f) ? new Date().toISOString() : f.toISOString(), imagen: foto, vivo: true };
  }).filter(x => x.titulo && /^https?:/.test(x.url));
}
async function buscarEnVivo(q) {
  const qq = q ? (SUPL.test(q) ? `${q} Colombia` : `${q} suplantación Colombia`) : '"suplantación de identidad" OR "Ley 2573" DataCrédito OR bancos OR cobro Colombia';
  const g = `https://news.google.com/rss/search?q=${encodeURIComponent(qq + ' when:30d')}&hl=es-419&gl=CO&ceid=CO:es-419`;
  const b = `https://www.bing.com/news/search?q=${encodeURIComponent(qq)}&format=rss&setlang=es-CO&cc=CO&qft=sortbydate%3d%221%22`;
  const res = await Promise.allSettled([traerProxy(g).then(x => parsearRSS(x, false)), traerProxy(b).then(x => parsearRSS(x, true))]);
  const out = res.flatMap(r => r.status === 'fulfilled' ? r.value : []).filter(x => !FUERA.test(x.titulo + ' ' + x.fuente));
  return q ? out : out.filter(x => SUPL.test(x.titulo) && TEMA.test(x.titulo));
}
const claveT = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, '').slice(0, 80);
function mezclar(...listas) {
  const m = new Map();
  for (const l of listas) for (const it of l) {
    const k = claveT(it.titulo);
    const prev = m.get(k);
    if (!prev) m.set(k, { ...it }); else if (!prev.imagen && it.imagen) prev.imagen = it.imagen;
  }
  return [...m.values()].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
}
const todas = () => mezclar(enVivo, D.noticias.items || []);

/* ---------- Tarjetas ---------- */
let fotoRelleno = 0;
function tarjeta(n, grandeT) {
  const nueva = Date.now() - new Date(n.fecha) < 6 * 3600e3;
  const sello = `<span class="tj-hace ${nueva ? 'nueva' : ''}">${nueva ? t('nueva') + ' · ' : ''}${hace(n.fecha)}</span>`;
  const fb = fotosBase();
  const img = n.imagen || (fb.length ? fb[(fotoRelleno++) % fb.length] : '');
  const foto = `<div class="tj-foto ${n.imagen ? '' : 'relleno'}" ${img ? `style="background-image:url('${esc(img)}')"` : ''}>${sello}</div>`;
  return `<a class="tj rv ${grandeT ? 'grande' : ''}" href="${esc(n.url)}" target="_blank" rel="noopener">${foto}<div class="tj-cuerpo"><span class="tj-fuente">${esc(n.fuente)}</span><h3>${esc(n.titulo)}</h3></div></a>`;
}

/* ---------- Hero ---------- */
function pintarHero() {
  const deNoticias = todas().filter(n => /^https?:/.test(n.imagen || '')).slice(0, 4).map(n => n.imagen);
  const fotos = [...fotosBase().slice(0, 2), ...deNoticias, ...fotosBase()].filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).slice(0, 7);
  const cont = $('#heroFotos');
  const firma = fotos.join('|');
  if (cont.dataset.f !== firma) {
    cont.dataset.f = firma;
    cont.innerHTML = fotos.map((f, i) => `<div class="${i === 0 ? 'on' : ''}" style="background-image:url('${esc(f)}')"></div>`).join('');
  }
  $('#marcador').innerHTML = MARCADOR.map(c => `<div><span class="m-num">${esc(c.pre || '')}<b class="cuenta" data-fin="${c.n}">0</b><small>${esc(L(c.suf) || '')}</small></span><span class="m-etq">${esc(L(c.etq))}</span></div>`).join('');
  if (FOTOS.tarjetas) $('#viral').style.backgroundImage = `linear-gradient(135deg,rgba(42,12,16,.95),rgba(42,12,16,.84)),url('${FOTOS.tarjetas}')`;
  if (FOTOS.teclado) $('#verdad').style.backgroundImage = `linear-gradient(180deg,rgba(15,31,25,.93),rgba(15,31,25,.97)),url('${FOTOS.teclado}')`;
  if (FOTOS.celular) $('#videos').style.backgroundImage = `linear-gradient(180deg,rgba(15,31,25,.94),rgba(15,31,25,.97)),url('${FOTOS.celular}')`;
}
function animarCuentas() {
  document.querySelectorAll('.cuenta').forEach(el => {
    const fin = +el.dataset.fin || 0, ini = performance.now(), dur = 1600;
    if (!fin) { el.textContent = '0'; return; }
    const paso = ahora => {
      const p = Math.min(1, (ahora - ini) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = num(Math.round(fin * e));
      if (p < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  });
}
let rotador;
function rotarHero() {
  clearInterval(rotador);
  rotador = setInterval(() => {
    const fs = [...document.querySelectorAll('#heroFotos div')];
    if (fs.length < 2) return;
    const i = Math.max(0, fs.findIndex(f => f.classList.contains('on')));
    fs[i].classList.remove('on'); fs[(i + 1) % fs.length].classList.add('on');
  }, 6000);
}
function pintarCinta() {
  const items = todas().slice(0, 14);
  if (!items.length) { $('#cinta').innerHTML = ''; return; }
  const html = items.map(n => `<a href="${esc(n.url)}" target="_blank" rel="noopener"><b>${esc(n.fuente)}</b>${esc(n.titulo)}</a>`).join('');
  $('#cinta').innerHTML = html + html;
}

/* ---------- Hoy ---------- */
const RAPIDAS = ['Ley 2573', 'suplantación de identidad', 'DataCrédito suplantación', 'sentencia C-413', 'reporte negativo bancos', 'Superfinanciera suplantación', 'línea celular a mi nombre', 'fraude crédito a mi nombre'];
function pintarRapidas() { $('#rapidas').innerHTML = RAPIDAS.map(r => `<button data-q="${esc(r)}">${esc(r)}</button>`).join(''); }
function pintarHoy() {
  const lista0 = todas();
  let lista = lista0.filter(n => diaCO(n.fecha) === hoyCO());
  let pre = '';
  if (lista.length < 3) { pre = `<p class="intro" style="grid-column:1/-1;margin:0">${lista0.length ? t('hoy_ultimas') : t('sin_noticias')}</p>`; lista = lista0.slice(0, 7); }
  $('#hoyFecha').textContent = fechaLarga(Date.now(), true);
  fotoRelleno = 0;
  $('#hoyLista').innerHTML = pre + lista.slice(0, 9).map((n, i) => tarjeta(n, i === 0)).join('');
  revelar();
}

/* ---------- ¿Le aplica? ---------- */
const QZ = [
  { p: { es: '¿Quién sacó el crédito, la tarjeta o la línea que le cobran?', en: 'Who took out the loan, card or line you are being charged for?' },
    o: [[{ es: 'Yo no fui: alguien usó mis datos', en: 'Not me: someone used my data' }, 'supl'], [{ es: 'No sé, me llegó un cobro o un reporte que no reconozco', en: 'I don\'t know, I got a bill or report I don\'t recognize' }, 'supl'], [{ es: 'Lo saqué yo, pero no he podido pagar', en: 'I took it out, but I haven\'t been able to pay' }, 'mio']] },
  { p: { es: '¿Ya le avisó a la entidad que le cobra?', en: 'Have you told the entity that is charging you?' },
    o: [[{ es: 'Sí, ya reclamé', en: 'Yes, I filed a claim' }, 'aviso'], [{ es: 'Todavía no', en: 'Not yet' }, 'sinaviso']] },
  { p: { es: '¿Ya puso la denuncia ante la Fiscalía o la Policía?', en: 'Have you filed a complaint with prosecutors or police?' },
    o: [[{ es: 'Sí, tengo el número', en: 'Yes, I have the number' }, 'den'], [{ es: 'Todavía no', en: 'Not yet' }, 'sinden']] }
];
let qz = { i: 0, r: [] };
function pintarQuiz() {
  const caja = $('#quiz');
  if (qz.r[0] === 'mio') {
    caja.innerHTML = `<div class="qz-res"><span class="etq no">${LANG === 'es' ? 'No le aplica' : 'Does not apply'}</span>
      <h3>${LANG === 'es' ? 'La Ley 2573 es para víctimas de suplantación' : 'Law 2573 is for identity-theft victims'}</h3>
      <p>${LANG === 'es' ? 'Si la deuda es suya, el cobro y el reporte siguen. Lo que sí puede hacer:' : 'If the debt is yours, collection and reporting continue. What you can do:'}</p>
      <ol>${(LANG === 'es' ? [
        'Negociar un acuerdo de pago con la entidad y pedirlo por escrito.',
        'Por la Ley 2157 de 2021, el dato negativo dura el doble del tiempo de mora y máximo cuatro años contados desde que paga.',
        'Antes de reportarlo, la entidad debía avisarle con 20 días calendario de anticipación (art. 12 de la Ley 1266 de 2008). Si no lo hizo, puede reclamar.'
      ] : [
        'Negotiate a payment plan with the entity and get it in writing.',
        'Under Law 2157 of 2021, the negative entry lasts twice the time in arrears, up to four years from payment.',
        'Before reporting you, the entity had to give 20 calendar days\' notice (art. 12, Law 1266 of 2008). If it did not, you can file a claim.'
      ]).map(x => `<li>${esc(x)}</li>`).join('')}</ol>
      <button class="btn-sec" id="qzOtra">${t('qz_otra')}</button></div>`;
    return;
  }
  if (qz.i < QZ.length) {
    const q = QZ[qz.i];
    caja.innerHTML = `<div class="qz-barra"><i style="width:${qz.i / 3 * 100}%"></i></div><span class="qz-paso">${t('qz_paso', { n: qz.i + 1 })}</span>
      <p class="qz-p">${esc(L(q.p))}</p><div class="qz-ops">${q.o.map(([o, v]) => `<button data-v="${v}">${esc(L(o))}</button>`).join('')}</div>`;
    return;
  }
  const aviso = qz.r.includes('aviso'), den = qz.r.includes('den');
  const pasos = LANG === 'es' ? [
    aviso ? 'Ya avisó: la entidad debe tener suspendido el cobro, los intereses y los gastos de cobranza. Si le siguen cobrando, recuérdele el artículo 8 de la Ley 2573.' : 'Avísele hoy mismo a la entidad que le cobra y pida que suspenda el cobro (art. 8). Guarde el número de radicado.',
    den ? 'Ya denunció: envíe el número de la denuncia a la entidad como soporte.' : 'Ponga la denuncia en ADenunciar o en una URI. Tiene 20 días hábiles desde que la entidad le avisa; si no, el cobro puede volver.',
    'Envíe el derecho de petición de esta app: pide copia de los documentos con que aprobaron el producto y la leyenda «Víctima de Falsedad Personal».',
    'Si en 15 días hábiles (23 con prórroga) no le responden, se entiende a su favor: escale a la Superfinanciera o la SIC.'
  ] : [
    aviso ? 'You already notified them: the entity must have suspended collection, interest and fees. If they keep charging, cite Article 8 of Law 2573.' : 'Notify the entity charging you today and ask it to suspend collection (art. 8). Keep the filing number.',
    den ? 'You already filed a complaint: send the case number to the entity as support.' : 'File a complaint through ADenunciar or at a URI. You have 20 business days from the entity\'s notice; otherwise collection may resume.',
    'Send this app\'s right of petition: it requests copies of the documents used to approve the product and the label "Víctima de Falsedad Personal".',
    'If they do not answer within 15 business days (23 if extended), silence counts in your favor: escalate to the Financial Superintendency or the SIC.'
  ];
  caja.innerHTML = `<div class="qz-barra"><i style="width:100%"></i></div><div class="qz-res"><span class="etq si">${LANG === 'es' ? 'Sí le aplica' : 'It applies'}</span>
    <h3>${LANG === 'es' ? 'La ley lo protege. Su ruta:' : 'The law protects you. Your route:'}</h3>
    <ol>${pasos.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
    <div class="botones"><a class="btn-prim" href="#peticion">${t('qz_ir')}</a><a class="btn-sec" href="#plazos">${t('qz_plazos')}</a><button class="btn-sec" id="qzOtra">${t('qz_otra')}</button></div></div>`;
}

/* ---------- Verdad o mito, ley, línea ---------- */
function pintarVM() {
  $('#listaVM').innerHTML = VM.map(x => `<article class="vm-c rv v-${x.v}"><span class="vm-v">${t('v_' + x.v)}</span><h3>${esc(L(x.t))}</h3><p>${esc(L(x.x))}</p><a href="${esc(x.url)}" target="_blank" rel="noopener">${t('fuente')}: ${esc(x.f)}</a></article>`).join('');
}
function pintarArts() {
  $('#listaArts').innerHTML = ARTS.map(a => `<article class="art-c rv"><span class="n">${LANG === 'es' ? 'ARTÍCULO' : 'ARTICLE'} ${a.n}</span><h3>${esc(L(a.t))}</h3><p>${esc(L(a.x))}</p>${a.c ? `<span class="cond">${t('cond')}</span>` : ''}</article>`).join('') +
    `<article class="art-c rv" style="border-top-color:var(--sello)"><span class="n">${LANG === 'es' ? 'TEXTO COMPLETO' : 'FULL TEXT'}</span><h3>${LANG === 'es' ? 'Léala usted mismo' : 'Read it yourself'}</h3><p>${LANG === 'es' ? 'Normograma de la Cancillería y Diario Oficial.' : 'Foreign Ministry legal database and Official Gazette.'}</p><a href="${LEY}" target="_blank" rel="noopener">Ley 2573 de 2026</a></article>`;
}
function pintarLinea() {
  $('#lineaT').innerHTML = LINEA.map(x => `<li class="rv ${x.hoy ? 'hoy' : ''}"><time>${esc(LANG === 'en' && x.fen ? x.fen : x.f)}</time><p>${esc(L(x.x))}</p>${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${t('fuente')}</a>` : ''}</li>`).join('');
}

/* ---------- Plazos ---------- */
function pintarPlazos() {
  const v = $('#plFecha').value || hoyCO();
  const F = ymd(v), hoy = ymd(hoyCO());
  const items = [
    { d: null, h: { es: 'Suspender cobro, intereses y gastos de cobranza', en: 'Suspend collection, interest and fees' }, q: { es: 'La entidad', en: 'The entity' }, a: 'art. 8' },
    { d: sumarHabiles(F, 10), h: { es: 'Responder su solicitud y cotejar los documentos', en: 'Answer your request and compare documents' }, q: { es: 'La entidad', en: 'The entity' }, a: 'arts. 5 y 7' },
    { d: sumarHabiles(F, 15), h: { es: 'Resolver su petición', en: 'Resolve your petition' }, q: { es: 'La entidad', en: 'The entity' }, a: 'art. 7 num. 8' },
    { d: sumarHabiles(F, 20), h: { es: 'Poner la denuncia ante la Fiscalía y entregar soportes', en: 'File the criminal complaint and submit evidence' }, q: { es: 'Usted', en: 'You' }, a: 'art. 8' },
    { d: sumarHabiles(F, 20), h: { es: 'Corregir el dato con la leyenda «Víctima de Falsedad Personal» (10 días más después del cotejo)', en: 'Correct the entry with the "Víctima de Falsedad Personal" label (10 more days after the comparison)' }, q: { es: 'La entidad', en: 'The entity' }, a: 'art. 7 num. 7' },
    { d: sumarHabiles(F, 23), h: { es: 'Último día con prórroga. Después, silencio a su favor y puede pedir sanción', en: 'Last day with extension. After that, silence counts in your favor and you may seek sanctions' }, q: { es: 'La entidad', en: 'The entity' }, a: 'art. 7 num. 8' }
  ];
  $('#plLista').innerHTML = items.map(x => {
    if (!x.d) return `<div class="pl ok rv"><div class="pl-n">0<small>${t('pl_ya')}</small></div><div><span class="pl-art">${esc(L(x.q))} · ${x.a}</span><h3>${esc(L(x.h))}</h3></div></div>`;
    const n = habilesEntre(hoy, x.d);
    const cls = n < 0 ? 'vencido' : n <= 3 ? 'cerca' : 'ok';
    const etq = n < 0 ? t('pl_vencido') : n === 0 ? t('pl_hoy') : t('pl_quedan');
    const fecha = new Intl.DateTimeFormat(loc(), { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(x.d);
    return `<div class="pl ${cls} rv"><div class="pl-n">${n < 0 ? '—' : n}<small>${etq}</small></div><div><span class="pl-art">${esc(L(x.q))} · ${x.a}</span><h3>${esc(L(x.h))}</h3><p class="fecha">${t('pl_vence', { f: fecha })}</p></div></div>`;
  }).join('');
  revelar();
}

/* ---------- Guía: pasos, dónde, penas, multas, relato ---------- */
function cargarLocal() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
function guardarLocal(o) { try { localStorage.setItem(KEY, JSON.stringify({ ...cargarLocal(), ...o })); } catch {} }
let estado = cargarLocal().pasos || [];
function pintarPasos() {
  $('#listaPasos').innerHTML = PASOS.map((p, i) => `<div class="paso"><input type="checkbox" id="paso${i}" data-i="${i}" ${estado[i] ? 'checked' : ''}><label for="paso${i}"><span class="n">${LANG === 'es' ? 'PASO' : 'STEP'} ${i + 1}</span><span class="t">${esc(L(p.t))}</span><span class="d">${esc(L(p.d))}</span></label></div>`).join('');
  avance();
}
function avance() {
  const n = PASOS.filter((_, i) => estado[i]).length;
  $('#barraAv').style.width = (n / PASOS.length * 100) + '%';
  $('#avanceTxt').textContent = n === PASOS.length ? t('avance_ok') : t('avance', { n, t: PASOS.length });
}
function pintarDonde() {
  $('#listaDonde').innerHTML = DONDE.map(e => `<div class="ent"><h3>${esc(L(e.h))}</h3><p>${esc(L(e.p))}</p>${e.c.length ? `<p class="canal">${e.c.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(' · ')}</p>` : ''}</div>`).join('');
}
function pintarPenas() {
  $('#listaPenas').innerHTML = PENAS.map(p => `<div class="delito ${p.leve ? 'leve' : ''}"><p class="art">${esc(p.a)}</p><h3>${esc(L(p.h))}</h3><p class="pena">${esc(L(p.p))}</p><p>${esc(L(p.d))}</p></div>`).join('');
}
function pintarCalc() {
  $('#chipsCalc').innerHTML = CHIPS.map(([v, e]) => `<button data-v="${v}">${num(v)} · ${esc(L(e))}</button>`).join('');
  calcular();
}
function calcular() {
  let n = parseFloat($('#smmlv').value); if (isNaN(n) || n < 0) n = 0;
  $('#cifra').textContent = pesos(n * SMMLV);
  $('#pieCalc').textContent = `${num(n)} SMMLV × ${pesos(SMMLV)}`;
}
const CAMPOS_R = ['nombre', 'doc', 'fecha', 'canal', 'hechos', 'pruebas'];
function pintarRelato() {
  const sel = $('#selCanal'), v = sel.selectedIndex;
  sel.innerHTML = T[LANG].canales.map((c, i) => `<option value="${i}">${esc(c)}</option>`).join('');
  const d = cargarLocal().relato || {};
  CAMPOS_R.forEach(k => { const el = $('#formRelato').elements[k]; if (d[k] !== undefined && !el.dataset.cargado) { el.value = d[k]; el.dataset.cargado = 1; } });
  if (v > -1 && !d.canal) sel.selectedIndex = v;
}
function textoRelato() {
  const f = $('#formRelato').elements;
  const v = Object.fromEntries(CAMPOS_R.map(k => [k, (f[k].value || '').trim()]));
  const doc = f.mask.checked && v.doc ? v.doc.slice(0, -3).replace(/\d/g, '•') + v.doc.slice(-3) : v.doc;
  const fecha = v.fecha ? new Intl.DateTimeFormat('es-CO', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).format(ymd(v.fecha)) : '(fecha por indicar)';
  return `RELATO DE LOS HECHOS — SUPLANTACIÓN DE IDENTIDAD
----------------------------------------------
Denunciante: ${v.nombre || '(nombre por indicar)'}
Documento: ${doc || '(documento por indicar)'}
Fecha en que se enteró: ${fecha}
Medio en que ocurrió: ${T.es.canales[+v.canal || 0]}

HECHOS
${v.hechos || '(describa los hechos en orden cronológico)'}

PRUEBAS QUE APORTO
${v.pruebas || '(capturas, correos, extractos u otros soportes)'}

SOLICITO
Que se investigue el uso no autorizado de mi identidad y se determine si los hechos constituyen falsedad personal (art. 296 C.P.), falsedad o uso de documento público falso (arts. 287 y 291 C.P.), estafa (art. 246 C.P.), fraude procesal (art. 453 C.P.) o delitos informáticos (Ley 1273 de 2009). Presento esta denuncia también para los efectos de los artículos 8 y 9 de la Ley Estatutaria 2573 de 2026, y solicito que, aunque no se identifique al autor, se indique si ocurrió la falsedad.

Documento preparado con la Biblioteca Legal Colombiana — Vibras Positivas HM.`;
}

/* ---------- Derecho de petición ---------- */
const DC = 'servicioalciudadano@experian.com';
const TU = 'notificaciones@transunion.com';
const SFC = 'super@superfinanciera.gov.co';
const SIC_WEB = 'https://servicioslinea.sic.gov.co/servilinea/pqrsf/';
const datosPet = () => { const f = $('#formPet'); const o = Object.fromEntries(new FormData(f)); o.sfc = f.elements.sfc.checked; return o; };
const correosEntidad = s => String(s || '').split(/[,;\s]+/).map(x => x.trim()).filter(x => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x));
function destinatarios() { const f = datosPet(); return [...correosEntidad(f.ecorreo), DC, TU, ...(f.sfc ? [SFC] : [])]; }
function pintarSelTipo() {
  const sel = $('#selTipo'), v = sel.value;
  sel.innerHTML = T.es.tipos.map((x, i) => `<option value="${esc(x)}">${esc(T[LANG].tipos[i])}</option>`).join('');
  if (v) sel.value = v;
}
const asunto = () => `Derecho de petición — Víctima de suplantación de identidad: suspensión del cobro, corrección del reporte y copia de documentos (Ley Estatutaria 2573 de 2026)`;
function textoPeticion() {
  const f = datosPet();
  const ent = f.entidad || '[Entidad que le abrió el producto]';
  const hoy = new Intl.DateTimeFormat('es-CO', { timeZone: TZ, day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
  const prod = `${f.tipo || 'producto'}${f.producto ? ' N.º ' + f.producto : ''}`;
  const valor = f.valor ? `, por valor aproximado de $${String(f.valor).replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, '.')}` : '';
  const denuncia = f.denuncia
    ? `Presenté denuncia penal ante la Fiscalía General de la Nación, radicada con el número ${f.denuncia}, de la cual adjunto constancia.`
    : 'Presentaré la denuncia penal ante la Fiscalía General de la Nación dentro de los veinte (20) días hábiles que concede el artículo 8 de la Ley 2573 de 2026, y les remitiré la constancia.';
  return `${f.ciudad || '[Ciudad]'}, ${hoy}

Señores
${ent} (fuente de la información)
Experian Colombia S.A. – DataCrédito (operador de información)
CIFIN S.A.S. – TransUnion (operador de información)${f.sfc ? '\nCon copia: Superintendencia Financiera de Colombia' : ''}

Asunto: ${asunto()}

Yo, ${f.nombre || '[Nombre completo]'}, identificado(a) con cédula de ciudadanía ${f.cc || '[Cédula]'}, en ejercicio del derecho fundamental de petición (artículo 23 de la Constitución Política y Ley 1755 de 2015) y de los derechos que me reconocen la Ley 1266 de 2008 y la Ley Estatutaria 2573 de 2026, les informo que NO solicité, NO autoricé y NO recibí el ${prod} que aparece a mi nombre con ${ent}${valor}. Soy víctima de suplantación de identidad.

${denuncia}

Con base en lo anterior, respetuosamente solicito:

1. A ${ent}: suspender de inmediato el cobro de esa obligación, incluidos intereses y gastos de cobranza, mientras se resuelve el caso (artículo 8 de la Ley 2573 de 2026), y suspender el producto o servicio obtenido de forma fraudulenta (artículo 5, numeral 5).

2. A ${ent}: entregarme copia de toda la información y los documentos con los que se aprobó o abrió el producto: solicitud, firma, validación de identidad o biométrica, grabaciones, dirección IP, dirección de entrega y canal usado (artículo 5, numeral 7, y principio de carga dinámica de la prueba del artículo 2).

3. A ${ent}: cotejar esos documentos con los que aporto y modificar el dato negativo, incluyendo la leyenda «Víctima de Falsedad Personal», sin que ello afecte mi calificación de riesgo (artículo 16 de la Ley 1266 de 2008, modificado por el artículo 7 de la Ley 2573 de 2026), e informar a la DIAN cuando corresponda (artículo 5, numeral 8).

4. A DataCrédito y a TransUnion: registrar este reclamo en mi historia de crédito, dar traslado a la fuente si es necesario e informarme qué obligaciones y consultas aparecen a mi nombre, para identificar otros productos abiertos con mis datos.

5. Responder de fondo dentro de los quince (15) días hábiles siguientes. Si no hay respuesta en ese término o en su prórroga, se entenderá concedida esta solicitud y acudiré a la Superintendencia Financiera o a la Superintendencia de Industria y Comercio (artículo 7, numeral 8, de la Ley 2573 de 2026).

Si alguna de ustedes no es competente para algún punto, solicito dar traslado a la entidad competente e informarme (artículo 21 de la Ley 1755 de 2015).

Anexos: copia de mi cédula${f.denuncia ? ', constancia de la denuncia' : ''} y demás soportes.

Recibiré respuesta en el correo electrónico ${f.correo || '[correo]'}${f.tel ? ' y en el celular ' + f.tel : ''}.

Atentamente,

${f.nombre || '[Nombre completo]'}
C.C. ${f.cc || '[Cédula]'}
${f.ciudad || '[Ciudad]'}`;
}
function pintarPeticion() {
  pintarSelTipo();
  const f = datosPet();
  const ce = correosEntidad(f.ecorreo);
  $('#destinos').innerHTML =
    `<li>${esc(f.entidad ? t('pt_ent', { e: f.entidad }) : t('pt_ent0'))} — <span>${ce.length ? esc(ce.join(', ')) : esc(t('pt_falta'))}</span></li>` +
    `<li>${esc(t('pt_dc'))} — <span>${DC}</span></li>` +
    `<li>${esc(t('pt_tu'))} — <span>${TU}</span></li>` +
    (f.sfc ? `<li>${esc(t('pt_sfc_d'))} — <span>${SFC}</span></li>` : '') +
    `<li><a href="${SIC_WEB}" target="_blank" rel="noopener">${esc(t('pt_sic'))}</a></li>`;
  $('#petTexto').textContent = textoPeticion();
}

/* ---------- Videos ---------- */
function pintarVideos() {
  const vs = D.videos.items || [];
  if (!vs.length) {
    $('#reproductor').innerHTML = `<a class="btn-prim" href="https://www.youtube.com/results?search_query=${encodeURIComponent('suplantación de identidad Ley 2573 DataCrédito')}" target="_blank" rel="noopener">${t('buscar_yt')}</a>`;
    $('#listaVideos').innerHTML = `<p class="intro">${t('sin_videos')}</p>`;
    return;
  }
  const poner = id => {
    $('#reproductor').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0" title="Video" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
    document.querySelectorAll('.vd').forEach(v => v.classList.toggle('on', v.dataset.id === id));
  };
  $('#listaVideos').innerHTML = vs.slice(0, 12).map(v => `<button class="vd" data-id="${esc(v.id)}"><img src="https://i.ytimg.com/vi/${esc(v.id)}/mqdefault.jpg" alt="" loading="lazy"><div>${esc(v.titulo)}<small>${esc(v.canal)}${v.hace ? ' · ' + esc(v.hace) : ''}</small></div></button>`).join('');
  if (!$('#reproductor iframe')) poner(vs[0].id);
  $('#listaVideos').onclick = e => { const b = e.target.closest('.vd'); if (b) poner(b.dataset.id); };
}

/* ---------- Todas las noticias y créditos ---------- */
let cuantas = 20;
function pintarTodas() {
  const ts = todas();
  $('#todas').innerHTML = ts.slice(0, cuantas).map(n => `<a class="lf" href="${esc(n.url)}" target="_blank" rel="noopener"><time>${fechaLarga(n.fecha)}</time><div><span>${esc(n.fuente)}</span><b>${esc(n.titulo)}</b></div></a>`).join('');
  $('#btnMas').style.display = ts.length > cuantas ? '' : 'none';
  const h = D.noticias.actualizado;
  $('#robotHora').textContent = h ? t('robot', { h: fechaLarga(h, true) }) : '';
  const cr = D.creditos.map(c => `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.autor)}${c.licencia ? ' (' + esc(c.licencia) + ')' : ''}</a>`).join(', ');
  $('#creditosFotos').innerHTML = cr ? t('creditos', { c: cr }) : '';
}

/* ---------- Animaciones al bajar ---------- */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('ya'); io.unobserve(e.target);
}), { threshold: .1 }) : null;
function revelar() { document.querySelectorAll('.rv:not(.ya)').forEach(el => { if (io) io.observe(el); else el.classList.add('ya'); }); }

let tRef;
function toast(m) { const el = $('#toast'); el.textContent = m; el.classList.add('on'); clearTimeout(tRef); tRef = setTimeout(() => el.classList.remove('on'), 2400); }
async function copiar(txt, msg) { try { await navigator.clipboard.writeText(txt); toast(msg || t('copiado')); } catch { toast(msg || t('copiado')); } }

function pintarTodo() {
  aplicarIdioma(); pintarHero(); pintarCinta(); pintarRapidas(); pintarHoy(); pintarQuiz(); pintarVM(); pintarPlazos(); pintarArts(); pintarLinea();
  pintarPasos(); pintarDonde(); pintarPenas(); pintarCalc(); pintarRelato(); pintarVideos(); pintarPeticion(); pintarTodas(); revelar();
}

async function vivo(q) {
  const est = $('#estadoBusq');
  est.textContent = t('busc_cargando');
  try {
    const r = await buscarEnVivo(q);
    if (!r.length) throw new Error('vacio');
    est.textContent = t('busc_ok', { n: r.length });
    if (q) {
      fotoRelleno = 0;
      $('#hoyLista').innerHTML = mezclar(r).slice(0, 12).map((n, i) => tarjeta(n, i === 0)).join('');
      revelar();
    } else { enVivo = mezclar(enVivo, r); pintarHoy(); pintarCinta(); pintarHero(); animarCuentas(); pintarTodas(); revelar(); }
  } catch { est.textContent = t('busc_nada'); }
}
function buscarDesde(q) { $('#q').value = q; $('#hoy').scrollIntoView({ behavior: 'smooth' }); vivo(q); }
async function actualizar() {
  const b = $('#btnActualizar');
  b.classList.add('cargando');
  await cargarTodo();
  pintarTodo(); animarCuentas();
  await vivo($('#q').value.trim());
  b.classList.remove('cargando');
}

/* ---------- Arranque ---------- */
document.addEventListener('DOMContentLoaded', async () => {
  $('#plFecha').value = hoyCO();
  aplicarIdioma();
  pintarTodo(); animarCuentas();
  await cargarTodo();
  pintarTodo(); animarCuentas(); rotarHero();
  vivo(''); // búsqueda en vivo al abrir

  $('#btnActualizar').onclick = actualizar;
  $('#btnLang').onclick = () => { LANG = LANG === 'es' ? 'en' : 'es'; try { localStorage.setItem('vphm_sup_lang', LANG); } catch {} pintarTodo(); animarCuentas(); };
  $('#btnBuscar').onclick = () => vivo($('#q').value.trim());
  $('#q').addEventListener('keydown', e => { if (e.key === 'Enter') vivo($('#q').value.trim()); });
  $('#rapidas').addEventListener('click', e => { const b = e.target.closest('button'); if (b) buscarDesde(b.dataset.q); });
  $('#quiz').addEventListener('click', e => {
    if (e.target.closest('#qzOtra')) { qz = { i: 0, r: [] }; pintarQuiz(); return; }
    const b = e.target.closest('.qz-ops button'); if (!b) return;
    qz.r.push(b.dataset.v); qz.i++; pintarQuiz();
  });
  $('#plFecha').addEventListener('change', pintarPlazos);

  // Pestañas de la guía
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  tabs.forEach(tab => tab.addEventListener('click', () => tabs.forEach(x => {
    const on = x === tab; x.setAttribute('aria-selected', on); $('#' + x.getAttribute('aria-controls')).hidden = !on;
  })));
  $('#listaPasos').addEventListener('change', e => { const i = +e.target.dataset.i; estado[i] = e.target.checked; guardarLocal({ pasos: estado }); avance(); });
  $('#smmlv').addEventListener('input', calcular);
  $('#chipsCalc').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { $('#smmlv').value = b.dataset.v; calcular(); } });
  $('#formRelato').addEventListener('input', () => { const f = $('#formRelato').elements; guardarLocal({ relato: Object.fromEntries(CAMPOS_R.map(k => [k, f[k].value])) }); });
  $('#btnRelato').onclick = () => { const s = $('#salida'); s.textContent = textoRelato(); s.hidden = false; copiar(s.textContent, t('re_copiado')); };
  $('#btnRelatoWa').onclick = () => window.open('https://wa.me/?text=' + encodeURIComponent(textoRelato()), '_blank');
  $('#btnBorrar').onclick = () => {
    if (!confirm(t('re_confirmar'))) return;
    try { localStorage.removeItem(KEY); } catch {}
    $('#formRelato').reset(); $('#salida').hidden = true; estado = []; pintarPasos(); toast(t('re_borrado'));
  };

  // Derecho de petición
  $('#formPet').addEventListener('input', pintarPeticion);
  $('#formPet').addEventListener('change', pintarPeticion);
  const sinEntidad = () => { if (!correosEntidad(datosPet().ecorreo).length) { toast(t('pt_falta')); $('#formPet').elements.ecorreo.focus(); return true; } return false; };
  $('#formPet').addEventListener('submit', e => {
    e.preventDefault();
    if (sinEntidad()) return;
    location.href = `mailto:${destinatarios().join(',')}?subject=${encodeURIComponent(asunto())}&body=${encodeURIComponent(textoPeticion())}`;
  });
  $('#btnGmail').onclick = () => {
    if (!$('#formPet').reportValidity() || sinEntidad()) return;
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(destinatarios().join(','))}&su=${encodeURIComponent(asunto())}&body=${encodeURIComponent(textoPeticion())}`, '_blank');
  };
  $('#btnCopiar').onclick = () => copiar(textoPeticion());
  $('#btnMas').onclick = () => { cuantas += 20; pintarTodas(); };
  $('#btnCompartir').onclick = () => window.open(`https://wa.me/?text=${encodeURIComponent(t('compartir_txt') + ' ' + URL_APP)}`, '_blank');

  // Se refresca sola mientras está abierta y al volver a la app
  setInterval(actualizar, 10 * 60 * 1000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') actualizar(); });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
});
