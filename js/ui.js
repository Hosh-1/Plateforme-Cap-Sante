/* =========================================================
   RENDU
   ========================================================= */
const phone = document.getElementById("phone");
let timers = [], stops = [];
function clearTimers(){
  timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = [];
  stops.forEach(f => f()); stops = [];
  try { speechSynthesis.cancel(); } catch(e) {}
}
function loop(fn){
  let on = true, last = performance.now();
  const tick = t => { if (!on) return; const dt = Math.min(.05, (t - last)/1000); last = t; if (fn(dt) === false) { on = false; return; } requestAnimationFrame(tick); };
  requestAnimationFrame(tick); stops.push(() => on = false);
  return () => on = false;
}
/* ---------- Fond personnalisable : style, intensité, décorations, couleur ---------- */
const BG_STYLES = [["uni","Uni"],["degrade","Dégradé"],["motif","Motif"],["bulles","Bulles"]];
const ACCENTS = ["#5B5BD6","#E8455A","#FF7A00","#2E9457","#1E86C2","#9B30E0","#D4457A","#24233A"];
const hexA = (hex, a) => { const n = parseInt(hex.slice(1),16); return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`; };
function patternURL(col){
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><g fill="${col}">
    <path d="M18 8l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/><circle cx="70" cy="20" r="5"/><path d="M44 52h4v-6h4v6h4v4h-4v6h-4v-6h-4z"/>
    <path d="M82 66l8 14h-16z"/><circle cx="18" cy="74" r="3.5"/><rect x="58" y="80" width="8" height="8" rx="2" transform="rotate(20 62 84)"/></g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
function bgCss(th, style, vif, p){
  const c1 = vif ? th.g1 : th.bg2, c2 = vif ? th.g2 : th.a, grad = `linear-gradient(165deg,${c1},${c2})`;
  const soft = vif ? "rgba(255,255,255,.16)" : hexA(p, .13);
  if (style === "uni") return {bg: vif ? th.g1 : th.bg2, solid: vif ? th.g1 : th.bg2};
  if (style === "motif") return {bg: `${patternURL(soft)} 0 0/96px 96px, ${grad}`, solid: c1};
  if (style === "bulles") return {bg: [[12,16,22],[90,34,26],[22,72,20],[78,88,24],[55,52,12]].map(([x,y,r]) => `radial-gradient(circle at ${x}% ${y}%, ${soft} 0 ${r}%, transparent ${r+.5}%)`).join(",") + "," + grad, solid: c1};
  return {bg: grad, solid: c1};
}
function applyTheme(){
  const th = T(), root = document.documentElement, vif = !!S.vif;
  const p = S.accent || (vif ? th.gp : th.p), b = bgCss(th, S.bg, vif, p);
  [["--p",p],["--a",th.a],["--bg1",th.bg1],["--bg2",th.bg2],["--g1",th.g1],["--g2",th.g2],["--phone-bg",b.bg],["--phone-solid",b.solid]].forEach(([k,v]) => root.style.setProperty(k, v));
  root.dataset.bg = S.bg; root.dataset.dark = vif ? "1" : "0"; root.dataset.deco = String(S.deco);
}
function bgDeco(){
  if (S.deco !== 2) return "";
  const d = T().deco, spots = [[6,8],[84,14],[12,38],[88,52],[8,70],[80,82],[45,94],[50,4]];
  return `<div class="bg-deco" aria-hidden="true">${spots.map(([x,y],i) => `<span style="left:${x}%;top:${y}%;animation-delay:${i*.6}s">${d[i % d.length]}</span>`).join("")}</div>`;
}
const NAV = [["parcours","Parcours"],["jourj","Jour J"],["questions","Questions"],["commu","Commu"],["moi","Moi"]];
function render(){
  clearTimers(); save(); applyTheme();
  phone.classList.toggle("calm", S.onboarded && S.tab === "jourj");
  if (!S.onboarded) { phone.innerHTML = renderOnboarding(); bindOnboarding(); scheduleTranslate(); return; }
  const screens = {parcours:renderParcours, jourj:renderJourJ, questions:renderQuestions, commu:renderCommu, moi:renderMoi};
  phone.innerHTML = `${bgDeco()}<main class="screen" id="screen">${screens[S.tab]()}</main>
    <nav class="nav nav5" aria-label="Navigation">
      ${NAV.map(([k,t]) => `<button class="${S.tab===k?"on":""}" data-tab="${k}" aria-current="${S.tab===k?"page":"false"}"><span class="ico"></span>${t}</button>`).join("")}
    </nav>`;
  phone.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { S.tab = b.dataset.tab; render(); });
  ({parcours:bindParcours, jourj:bindJourJ, questions:bindQuestions, commu:bindCommu, moi:bindMoi})[S.tab]();
  scheduleTranslate();
}
function toast(msg){ const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; phone.appendChild(t); setTimeout(() => t.remove(), 2800); }
function confetti(n){
  const c = document.createElement("div"); c.className = "confetti";
  c.innerHTML = Array.from({length:n||50}, () => `<i style="left:${Math.random()*100}%;background:${["#FFC93C","#FF4F8B","#2BD47D","#3BA7FF","#FF7A00","#7C5CFF"][Math.floor(Math.random()*6)]};animation-delay:${Math.random()*.5}s"></i>`).join("");
  phone.appendChild(c); setTimeout(() => c.remove(), 2600);
}
function openSheet(html, onMount){
  closeSheet();
  const scrim = document.createElement("div"); scrim.className = "scrim"; scrim.id = "scrim";
  const sh = document.createElement("div"); sh.className = "sheet"; sh.id = "sheet"; sh.setAttribute("role","dialog");
  sh.innerHTML = `<div class="grab"></div>${html}`; scrim.onclick = closeSheet;
  phone.append(scrim, sh); if (onMount) onMount(sh);
}
function closeSheet(){ document.getElementById("scrim")?.remove(); document.getElementById("sheet")?.remove(); try { speechSynthesis.cancel(); } catch(e) {} }
new MutationObserver(() => { if (S.lang !== "fr") scheduleTranslate(); }).observe(phone, {childList:true, subtree:true});

/* ---------- Petits composants ---------- */
const seg = (name, opts, cur) => `<div class="seg" data-seg="${name}">${opts.map(([v,t]) => `<button class="${cur===v?"on":""}" data-v="${v}">${t}</button>`).join("")}</div>`;
function bindSeg(root, name, fn){ root.querySelectorAll(`[data-seg="${name}"] button`).forEach(b => b.onclick = () => fn(b.dataset.v)); }
const langGrid = () => `<div class="lang-grid" data-notr>${LANGS.map(([k,t]) => `<button class="lang ${S.lang===k?"sel":""}" data-lang="${k}">${t}</button>`).join("")}</div>`;
function bindLangGrid(root, after){
  root.querySelectorAll("[data-lang]").forEach(b => b.onclick = async () => {
    b.classList.add("busy"); const ok = await chooseLang(b.dataset.lang); b.classList.remove("busy");
    if (ok) { root.querySelectorAll("[data-lang]").forEach(x => x.classList.toggle("sel", x === b)); if (after) after(); }
  });
}
function xpBar(){ return `<div class="xp" title="${S.xp} XP"><span class="lvl">Niv. ${playerLvl()}</span><span class="xpb"><i style="width:${xpInLvl()/XP_PER_LVL*100}%"></i></span></div>`; }
