/**
 * Notas y tareas (antes «Cosas sueltas»): une la hoja de cálculo privada con la aplicación (página en GitHub).
 * Script vinculado a la hoja: solo puede tocar esa hoja (permiso spreadsheets.currentonly).
 * POST con la clave personal: leer y guardar. GET: no devuelve ningún dato.
 */
const PAGINA = 'https://salvagzpr.github.io/cosas-sueltas/';
const COSAS = { id: 'ID', n: 'Qué hay que hacer', quien: 'Quién me puede ayudar', nota: 'Notas', url: 'Enlace', est: 'Estado', sitio: 'Dónde está ahora', foto: 'Foto', tela: 'Tela', alta: 'Fecha de alta', fin: 'Fecha de cierre', mod: 'Último cambio', tipo: 'Tipo', cuando: 'Fecha y hora', orden: 'Orden', tam: 'Tamaño' };
/** Columnas posteriores a la primera instalación: si faltan, se añaden al final sin tocar las demás. */
const NUEVAS = ['tipo', 'cuando', 'orden', 'tam'];
const HOJA = 'Cosas', FOTOS = 'Fotos', TIT_FOTOS = ['ID', 'Parte', 'Datos'];
const MAX_PARTES = 12, MAX_TROZO = 45000;

/** Se ejecuta a mano al instalar: crea las pestañas y la clave. No borra nada. */
function preparar() {
  const l = SpreadsheetApp.getActive(), p = PropertiesService.getScriptProperties();
  [[HOJA, Object.values(COSAS)], [FOTOS, TIT_FOTOS]].forEach((x, i) => {
    if (l.getSheetByName(x[0])) return;
    const h = l.insertSheet(x[0], i); h.getRange(1, 1, 1, x[1].length).setValues([x[1]]).setFontWeight('bold');
    h.getRange(1, 1, h.getMaxRows(), x[1].length).setNumberFormat('@').setVerticalAlignment('top'); h.setFrozenRows(1);
  });
  if (!p.getProperty('CLAVE')) p.setProperty('CLAVE', (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, ''));
}
/** Después de implementar: guardar la dirección que termina en /exec como propiedad URL del script y ejecutar esta función. */
function verEnlace() {
  const p = PropertiesService.getScriptProperties(), u = p.getProperty('URL');
  console.log(/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u || '') ? PAGINA + '#enlace=' + encodeURIComponent(u + '|' + p.getProperty('CLAVE')) : 'Falta guardar la dirección del script, terminada en /exec (Configuración del proyecto, Propiedades de la secuencia de comandos, propiedad URL).');
}

const hoja_ = n => SpreadsheetApp.getActive().getSheetByName(n), IDOK = /^[\w-]{1,60}$/;
/** Posición de cada campo según la cabecera: las columnas se pueden mover, no renombrar. */
function pos_(h) { const c = h.getRange(1, 1, 1, h.getLastColumn()).getDisplayValues()[0], r = {}; Object.keys(COSAS).forEach(k => { 
  let i = c.indexOf(COSAS[k]);
  if (i < 0) {
    if (NUEVAS.indexOf(k) < 0) throw new Error('Falta la columna ' + COSAS[k]);
    i = c.push(COSAS[k]) - 1; if (i >= h.getMaxColumns()) h.insertColumnsAfter(h.getMaxColumns(), 1);
    h.getRange(1, i + 1, h.getMaxRows(), 1).setNumberFormat('@'); h.getRange(1, i + 1).setValue(COSAS[k]).setFontWeight('bold');
  }
  r[k] = i; }); return r; }
const limpio_ = v => String(v).replace(/^'(?=[=+\-@'])/, '');
const seguro_ = v => { v = String(v === undefined || v === null ? '' : v).slice(0, 20000); return /^[=+\-@']/.test(v) ? "'" + v : v; };
function lee_() {
  const h = hoja_(HOJA), n = h.getLastRow() - 1; if (n < 1) return [];
  const p = pos_(h);
  return h.getRange(2, 1, n, h.getLastColumn()).getDisplayValues().filter(f => IDOK.test(f[p.id])).map(f => { const d = {}; Object.keys(COSAS).forEach(k => { const v = limpio_(f[p[k]]); if (v !== '') d[k] = v; }); return d; });
}
/** Guarda o borra. Si la hoja ya tiene un cambio posterior de la misma cosa (desde otro dispositivo), se queda ese. */
function lote_(cs) {
  const h = hoja_(HOJA), p = pos_(h), n = h.getLastRow() - 1, filas = n < 1 ? [] : h.getRange(2, 1, n, h.getLastColumn()).getDisplayValues();
  const ids = filas.map(f => f[p.id]), sobran = [];
  cs.filter(c => c && IDOK.test(c.id) && c.d).forEach(c => {
    let i = ids.indexOf(String(c.id));
    if (i >= 0 && filas[i][p.mod] > String(c.d.mod || '')) return;
    if (i < 0) { i = ids.length; ids.push(String(c.id)); filas.push([]); if (i + 2 > h.getMaxRows()) h.insertRowsAfter(h.getMaxRows(), 50); }
    const r = h.getRange(i + 2, 1, 1, h.getLastColumn()), f = r.getValues()[0], antes = String(f[p.foto] || '');
    Object.keys(COSAS).forEach(k => f[p[k]] = seguro_(k === 'id' ? c.id : c.d[k])); r.setNumberFormat('@').setValues([f]); filas[i] = f.map(String);
    if (antes && antes !== String(c.d.foto || '')) sobran.push(antes);
  });
  const borra = cs.filter(c => c && c.d === null).map(c => ids.indexOf(String(c.id))).filter(i => i >= 0).sort((a, b) => b - a);
  borra.forEach(i => { if (filas[i][p.foto]) sobran.push(filas[i][p.foto]); h.deleteRow(i + 2); });
  if (sobran.length) quitaFotos_(sobran);
}

// ---------- Fotos ----------
// Van en la propia hoja, en trozos (una celda admite 50.000 caracteres), para no pedir permiso sobre Drive.
function indice_() { const h = hoja_(FOTOS), n = h.getLastRow() - 1; return n < 1 ? [] : h.getRange(2, 1, n, 2).getDisplayValues(); }
function quitaFotos_(ids) { const h = hoja_(FOTOS), s = new Set(ids), x = indice_(); for (let i = x.length; i--;) if (s.has(x[i][0])) h.deleteRow(i + 2); }
function ponFoto_(id, p) {
  if (!IDOK.test(id) || !Array.isArray(p) || !p.length || p.length > MAX_PARTES || p.some(t => typeof t !== 'string' || t.length > MAX_TROZO) || !/^data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+\/]+=*$/.test(p.join(''))) throw new Error('foto no válida');
  quitaFotos_([id]);
  const h = hoja_(FOTOS), n = h.getLastRow(), falta = n + p.length - h.getMaxRows(); if (falta > 0) h.insertRowsAfter(h.getMaxRows(), falta + 50);
  // El apóstrofo evita que un trozo que empiece por + se tome por una fórmula; se quita al leer.
  h.getRange(n + 1, 1, p.length, 3).setNumberFormat('@').setValues(p.map((t, i) => [id, String(i), seguroTrozo_(t)]));
}
const seguroTrozo_ = t => /^[=+\-@']/.test(t) ? "'" + t : t;
function fotos_(ids) {
  const h = hoja_(FOTOS), x = indice_(), r = {};
  ids.slice(0, 6).filter(i => IDOK.test(i)).forEach(id => { const t = []; x.forEach((f, i) => { if (f[0] === id) t[+f[1]] = limpio_(h.getRange(i + 2, 3).getValue()); }); if (t.length) r[id] = t.join(''); });
  return r;
}

// ---------- Entradas ----------
function igual_(a, b) { a = String(a || ''); if (!b || a.length !== b.length) return false; let r = 0; for (let i = 0; i < b.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
const dice_ = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
function doGet() { return dice_({ ok: true }); }
function doPost(e) {
  let q; try { q = JSON.parse(e.postData.contents); } catch (x) { return dice_({ ok: false, error: 'petición no válida' }); }
  if (!q || !igual_(q.k, PropertiesService.getScriptProperties().getProperty('CLAVE'))) return dice_({ ok: false, error: 'clave' });
  const c = LockService.getScriptLock(); if (!c.tryLock(20000)) return dice_({ ok: false, error: 'ocupado' });
  try {
    if (q.op === 'todo') return dice_({ ok: true, r: { cosas: lee_() } });
    if (q.op === 'fotos') return dice_({ ok: true, r: fotos_(q.ids) });
    if (q.op === 'foto') { ponFoto_(String(q.id), q.p); SpreadsheetApp.flush(); return dice_({ ok: true }); }
    if (q.op === 'lote') { lote_(q.c.slice(0, 60)); SpreadsheetApp.flush(); return dice_({ ok: true }); }
    return dice_({ ok: false, error: 'operación desconocida' });
  } catch (x) { return dice_({ ok: false, error: String(x.message || x) }); } finally { c.releaseLock(); }
}
