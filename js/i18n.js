/* =========================================================
   TRADUCTION PAR L’IA, SUR L’APPAREIL
   Utilise l’IA intégrée au navigateur (API Translator de Chrome) :
   aucune donnée ne quitte le téléphone. Le texte de l’appli est
   écrit en français puis traduit à l’écran, au besoin.
   ========================================================= */
const I18N = {cache:{}, tr:{}, orig:new WeakMap(), run:0, timer:null, failed:false};
async function getTranslator(lang){
  if (I18N.tr[lang]) return I18N.tr[lang];
  if (!("Translator" in self)) throw new Error("unsupported");
  const av = await Translator.availability({sourceLanguage:"fr", targetLanguage:lang});
  if (av === "unavailable") throw new Error("unavailable");
  I18N.tr[lang] = await Translator.create({sourceLanguage:"fr", targetLanguage:lang,
    monitor(m){ m.addEventListener("downloadprogress", e => toast(`Téléchargement de la langue : ${Math.round(e.loaded*100)} %`)); }});
  return I18N.tr[lang];
}
async function translateText(text, lang){
  if (!lang || lang === "fr") return text;
  const c = (I18N.cache[lang] = I18N.cache[lang] || {});
  if (c[text]) return c[text];
  const tr = await getTranslator(lang);
  return (c[text] = await tr.translate(text));
}
function textNodes(root){
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode:n => {
    const p = n.parentElement;
    if (!p || p.closest("[data-notr],script,style,textarea,svg")) return NodeFilter.FILTER_REJECT;
    return /[A-Za-zÀ-ÿ]{2}/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
  }});
  const out = []; while (w.nextNode()) out.push(w.currentNode); return out;
}
async function translateDOM(){
  const lang = S.lang, run = ++I18N.run, nodes = textNodes(phone);
  phone.setAttribute("dir", RTL.includes(lang) ? "rtl" : "ltr");
  for (const n of nodes) {
    if (!I18N.orig.has(n)) I18N.orig.set(n, n.nodeValue);
    const src = I18N.orig.get(n), key = src.trim();
    if (lang === "fr") { if (n.nodeValue !== src) n.nodeValue = src; continue; }
    const c = I18N.cache[lang] && I18N.cache[lang][key];
    if (c) n.nodeValue = src.replace(key, c);
  }
  if (lang === "fr") return;
  for (const n of nodes) {
    if (run !== I18N.run) return;
    const src = I18N.orig.get(n), key = src.trim();
    if (I18N.cache[lang] && I18N.cache[lang][key]) continue;
    try { const r = await translateText(key, lang); if (n.isConnected) n.nodeValue = src.replace(key, r); }
    catch(e) { return trFailed(e); }
  }
}
function scheduleTranslate(){ if (S.lang === "fr" && !I18N.dirty) return; if (I18N.timer) return; I18N.timer = setTimeout(() => { I18N.timer = null; translateDOM(); }, 80); }
function trFailed(e){
  if (I18N.failed) return; I18N.failed = true;
  const lang = S.lang; S.lang = "fr"; save(); translateDOM();
  openSheet(`<div style="font-size:44px">🌍</div><h2>Traduction pas disponible ici</h2>
    <p class="muted" style="margin:8px 0 12px">La traduction par l’IA se fait directement sur l’appareil, avec l’IA intégrée au navigateur. Dans ce navigateur, elle n’est pas disponible${e && e.message === "unavailable" ? " pour cette langue" : ""}.</p>
    <div class="panel soft"><p class="small">Pour la tester : ouvre le prototype dans <b>Google Chrome</b> (version 138 ou plus récente) sur ordinateur. Dans la vraie appli, la traduction pourrait aussi passer par un service d’IA sécurisé du CHU.</p></div>
    <button class="btn primary block" id="trOk">Compris</button>`, sh => sh.querySelector("#trOk").onclick = closeSheet);
  I18N.failed = false; void lang;
}
async function chooseLang(code){
  if (code === "fr") { S.lang = "fr"; I18N.dirty = true; save(); translateDOM(); return true; }
  try { await getTranslator(code); S.lang = code; I18N.dirty = true; save(); translateDOM(); return true; }
  catch(e) { trFailed(e); return false; }
}
