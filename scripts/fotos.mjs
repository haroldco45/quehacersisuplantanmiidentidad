// Fotos reales (tarjetas, celulares, bancos, Bogotá) de Wikimedia Commons, con su crédito — ¿Qué hacer si suplantan mi identidad?
// Solo descarga las que faltan. Necesita sharp.
import { readFile, writeFile, access, mkdir } from 'node:fs/promises';
import { CAPA } from './capa.mjs';

const UA = 'SuplantacionAlDia/1.0 (https://github.com/haroldco45/quehacersisuplantanmiidentidad; app ciudadana de Vibras Positivas HM)';
const SLOTS = [
  { id: 'tarjetas', q: ['credit cards close up', 'credit cards wallet', 'tarjetas de crédito', 'payment cards'], debe: /card|tarjeta|credit|visa|mastercard/i, no: /business card|tarjeta de visita|playing|game|pok|sim\b/i },
  { id: 'celular', q: ['smartphone in hand', 'person using smartphone', 'mobile phone hand', 'celular mano'], debe: /phone|smartphone|celular|m[oó]vil|mobile|iphone|android/i, no: /old|antique|museum|nokia 3310|diagram/i },
  { id: 'banco', q: ['Bancolombia sede', 'banco Bogotá edificio', 'Banco de la República Bogotá', 'bank branch Colombia', 'cajero automático Colombia'], debe: /banc|bank|cajero|atm/i, no: /river|r[ií]o|orilla|sand|arena|fish/i },
  { id: 'teclado', q: ['laptop keyboard typing', 'computer keyboard hands', 'hacker computer screen code', 'teclado computador'], debe: /keyboard|teclado|laptop|computer|computador|typing|code/i },
  { id: 'firma', q: ['signing contract pen', 'signing document', 'firma documento', 'contract signature pen'], debe: /sign|firma|contract|contrato|document|pen\b/i },
  { id: 'ciudad', q: ['Bogotá skyline', 'Bogotá centro internacional', 'Bogotá Colombia city'], debe: /bogot/i }
];

const limpiar = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const existe = async p => { try { await access(p); return true; } catch { return false; } };

async function commons(q) {
  const u = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q + ' filetype:bitmap')}&gsrnamespace=6&gsrlimit=12&prop=imageinfo&iiprop=url|extmetadata|size|mime&iiurlwidth=1600&format=json&origin=*`;
  const r = await fetch(u, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error('commons ' + r.status);
  const j = await r.json();
  const pages = Object.values(j.query?.pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
  return pages.map(p => ({ titulo: p.title, ii: p.imageinfo?.[0] })).filter(x => x.ii && /jpeg/.test(x.ii.mime) && x.ii.width >= 1000 && x.ii.width > x.ii.height * 1.15 && !/map|mapa|logo|escudo|bandera|flag|coat|diagram|plano/i.test(x.titulo));
}

async function main() {
  let sharp;
  try { sharp = (await import('sharp')).default; } catch { console.log('sin sharp: no bajo fotos'); return; }
  await mkdir('img', { recursive: true });
  let creditos = [];
  try { creditos = JSON.parse(await readFile('img/creditos.json', 'utf8')); } catch {}
  const usados = new Set(creditos.map(c => c.titulo));
  let nuevas = 0;
  for (const s of SLOTS) {
    const archivo = `img/${s.id}.jpg`;
    if (await existe(archivo) && creditos.some(c => c.archivo === archivo)) continue;
    let hecho = false;
    for (const q of s.q) {
      if (hecho) break;
      let cands = [];
      try { cands = await commons(q); } catch (e) { console.log('fallo', q, e.message); continue; }
      for (const c of cands.filter(c => (!s.debe || s.debe.test(c.titulo)) && (!s.no || !s.no.test(c.titulo))).slice(0, 4)) {
        if (usados.has(c.titulo)) continue;
        try {
          const r = await fetch(c.ii.thumburl || c.ii.url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(30000) });
          if (!r.ok) continue;
          const buf = Buffer.from(await r.arrayBuffer());
          await sharp(buf).rotate().resize(1600, 1000, { fit: 'cover', position: 'attention' }).jpeg({ quality: 80, mozjpeg: true }).toFile(archivo);
          const m = c.ii.extmetadata || {};
          creditos = creditos.filter(x => x.archivo !== archivo);
          creditos.push({
            archivo, slot: s.id,
            titulo: c.titulo,
            autor: limpiar(m.Artist?.value) || 'Wikimedia Commons',
            licencia: limpiar(m.LicenseShortName?.value) || '',
            url: c.ii.descriptionurl
          });
          usados.add(c.titulo);
          console.log('foto', s.id, '←', c.titulo);
          nuevas++; hecho = true; break;
        } catch (e) { console.log('no bajó', c.titulo, e.message); }
      }
    }
    if (!hecho) console.log('sin foto para', s.id);
  }
  await writeFile('img/creditos.json', JSON.stringify(creditos, null, 1));
  console.log('fotos nuevas:', nuevas);
  // Imagen de vista previa (la que sale al compartir el enlace) con foto real
  if (!(await existe('portada.jpg'))) {
    const base = ['img/tarjetas.jpg', 'img/celular.jpg', 'img/banco.jpg', 'img/teclado.jpg'];
    for (const b of base) if (await existe(b)) {
      await sharp(b).resize(1200, 630, { fit: 'cover', position: 'attention' }).composite([{ input: CAPA }]).jpeg({ quality: 84 }).toFile('portada.jpg');
      console.log('portada inicial desde', b); break;
    }
  }
}
main().catch(e => { console.error(e); process.exit(1); });
