/* =========================================================
   ONGLET MOI
   ========================================================= */
let showAllInsp = false;
function renderMoi(){
  const p = P(), age = S.profile.age;
  const insp = p.inspirations.filter(x => showAllInsp || x.age === "tous" || x.age === age);
  const auto = S.autonomie[year()];
  return `<div style="text-align:center">${ava(110)}
    <h1 class="on-grad" style="margin-top:8px" data-notr>${esc(name())}</h1>
    <p class="on-grad small">${p.nom}, ${age} ans, univers ${T().em} ${T().nom}</p>
    ${identTxt() ? `<p class="on-grad tiny" data-notr>${esc(identTxt())}</p>` : ""}
    <div style="max-width:220px;margin:8px auto 0">${xpBar()}</div>
    <div class="row" style="justify-content:center;margin-top:10px"><button class="btn sm" id="edAv">✏️ Mon perso</button><button class="btn sm" id="edTh">🎨 Mon univers</button><button class="btn sm" id="edLg">🌍 Langue</button></div></div>
  <button class="parent-hero" id="parentHero" style="margin-top:16px"><span class="ph-ico">👨‍👩‍👧</span>
    <span class="ph-txt"><strong>Résumé pour mes parents</strong><span class="small">En images et dans leur langue</span></span><span class="ph-go">›</span></button>
  <div class="panel">
    <h3>🔐 Ce que je partage avec mes parents</h3>
    <p class="small muted" style="margin:4px 0 6px">C’est toi qui décides. <button class="linkbtn" id="rights">Mes droits à 14 ans ›</button></p>
    ${[["progress","Mon avancement"],["stress","Mon thermomètre du stress"],["questions","Mes questions"]].map(([k,t]) =>
      `<div class="list-row"><span>${t}</span><button class="toggle ${S.share[k]?"on":""}" data-sh="${k}" role="switch" aria-checked="${S.share[k]}" aria-label="${t}"></button></div>`).join("")}
  </div>
  <div class="panel"><div class="row between"><h3>🏅 Mes badges</h3><span class="chip p">${S.badges.length}/${BADGES.length}</span></div>
    <div class="badges">${BADGES.map(b => `<div class="badge-i ${S.badges.includes(b.id)?"on":""}" title="${esc(b.d)}"><span>${S.badges.includes(b.id)?b.em:"🔒"}</span><small>${b.t}</small></div>`).join("")}</div></div>
  ${S.cond === "greffe" ? `<div class="panel"><div class="row between"><h3>🃏 Ma collection d’équipe</h3><span class="chip p">${S.cartes.length}/${EQUIPE.length}</span></div>
    <div class="mini-cards">${EQUIPE.map(c => S.cartes.includes(c.id) ? `<span class="chip vert">${c.em} ${c.t}</span>` : `<span class="chip">🔒 ???</span>`).join("")}</div></div>` : ""}
  ${adultOn() ? `<button class="panel annual" id="annual"><span class="em">🧑‍✈️</span><span style="flex:1;text-align:left"><b>Défi autonomie ${year()}</b><br>
    <span class="small muted">${auto ? `Fait : ${auto.score} %. Tu peux le refaire pour t’améliorer.` : "Un défi par année pour devenir le capitaine de ta santé."}</span></span><span class="ph-go">›</span></button>` : ""}
  <h2 class="on-grad" style="margin:4px 0 8px">⭐ Ils et elles vivent ça aussi</h2>
  <div class="insp">${insp.map(x => `<${x.url?`a href="${x.url}" target="_blank" rel="noopener"`:"div"} class="icard">
      <span class="em">${x.em}</span><b>${esc(x.t)}</b><span class="tag">${esc(x.tag)}</span><p>${esc(x.d)}</p>${x.todo?`<span class="chip">À valider</span>`:""}${x.url?`<span class="src">Lire son histoire ↗</span>`:""}</${x.url?"a":"div"}>`).join("")}</div>
  <button class="linkbtn on-grad" id="allInsp" style="margin:0 0 14px">${showAllInsp?"Voir seulement mon groupe d’âge":"Voir aussi l’autre groupe d’âge"}</button>
  <div class="panel soft">
    <h3>🛠️ Outils de démonstration</h3>
    <p class="small muted" style="margin:4px 0 8px">Date simulée : ${fmtDate(today())}${S.dayOffset?` (+${S.dayOffset} j)`:""}</p>
    <div class="stack">
      <button class="btn block" id="pro">🩺 Vue de l’équipe soignante</button>
      <button class="btn block" id="day">⏩ Avancer d’un jour</button>
      <button class="btn block" id="unl">${S.demoUnlock?"🔒 Remettre les verrous":"🔓 Débloquer tous les niveaux"}</button>
      <button class="btn block" id="xp">⚡ +200 XP (tester les déblocages)</button>
      <button class="btn block" id="cond">🔁 Changer de parcours</button>
      <button class="btn block" id="reset">♻️ Tout réinitialiser</button>
    </div></div>`;
}
function bindMoi(){
  const $ = s => phone.querySelector(s);
  $("#edAv").onclick = () => openSheet(`<h2>Mon perso</h2><div style="text-align:center;margin:10px 0" id="avP">${ava(110)}</div><div id="avEd"></div><button class="btn primary block" id="avOk">Terminé</button>`,
    sh => { bindAvatarEditor(sh, () => sh.querySelector("#avP").innerHTML = ava(110)); sh.querySelector("#avOk").onclick = () => { closeSheet(); render(); }; });
  $("#edTh").onclick = () => { const open = () => openSheet(`<h2>Mon univers et mon fond</h2>${themePicker()}<button class="btn primary block" style="margin-top:12px" id="thOk">Terminé</button>`,
    sh => { bindThemePicker(sh, () => { applyTheme(); render(); open(); }); sh.querySelector("#thOk").onclick = closeSheet; }); open(); };
  $("#edLg").onclick = () => openSheet(`<h2>🌍 Langue de l’appli</h2><p class="small muted" style="margin:4px 0 10px">L’IA de ton appareil traduit tout, sur place, sans envoyer tes données.</p>${langGrid()}`, sh => bindLangGrid(sh, () => { closeSheet(); render(); }));
  $("#parentHero").onclick = () => openParentSummary();
  $("#rights").onclick = openRights;
  phone.querySelectorAll("[data-sh]").forEach(b => b.onclick = () => { S.share[b.dataset.sh] = !S.share[b.dataset.sh]; render(); });
  $("#annual")?.addEventListener("click", openAnnual);
  $("#allInsp").onclick = () => { showAllInsp = !showAllInsp; render(); };
  $("#pro").onclick = openPro;
  $("#day").onclick = () => { S.dayOffset++; render(); toast("Date simulée : " + fmtDate(today())); };
  $("#unl").onclick = () => { S.demoUnlock = !S.demoUnlock; render(); };
  $("#xp").onclick = () => { addXP(200); render(); };
  $("#cond").onclick = () => openSheet(`<h2>Changer de parcours</h2>${Object.entries(PARCOURS).map(([k,v]) => `<button class="choice ${S.cond===k?"sel":""}" data-c="${k}"><span class="em">${v.em}</span>${v.nom}</button>`).join("")}`,
    sh => sh.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { S.cond = b.dataset.c; closeSheet(); S.tab = "parcours"; render(); }));
  $("#reset").onclick = () => { if (confirm("Effacer toutes les données du prototype ?")) { try { localStorage.removeItem(KEY); } catch(e) {} S = defaults(); render(); } };
}
function openAnnual(){
  const ov = document.createElement("section"); ov.className = "overlay"; ov.id = "flow";
  ov.innerHTML = `<div class="ov-head"><button class="x" id="ax" aria-label="Fermer">✕</button><b class="display on-grad" style="flex:1">Défi autonomie ${year()}</b></div>
    <div class="ov-body"><div class="card-main" id="gm"></div></div><div class="ov-foot"><button class="btn primary block" id="aOk" disabled>Terminer</button></div>`;
  phone.appendChild(ov);
  const close = () => { clearTimers(); ov.remove(); render(); };
  ov.querySelector("#ax").onclick = close;
  GAMES.autonomie(ov.querySelector("#gm"), {}, () => { ov.querySelector("#aOk").disabled = false; });
  ov.querySelector("#aOk").onclick = () => { addXP(40); close(); };
}

/* ---------- Mes droits (14 ans) ---------- */
function openRights(){
  const show = k => {
    const box = document.querySelector("#rgBox"); if (!box) return;
    document.querySelectorAll('[data-seg="rg"] button').forEach(b => b.classList.toggle("on", b.dataset.v === k));
    box.innerHTML = {
      moins:`<div class="right-card"><b>👨‍👩‍👧 Tes parents décident avec toi</b><p class="small">Tes parents (ou ton tuteur) consentent à tes soins et peuvent consulter ton dossier médical. Tu as quand même le droit de donner ton avis, de poser toutes tes questions et de recevoir des explications claires.</p></div>
        <div class="right-card"><b>🤫 Tes confidences</b><p class="small">Même avant 14 ans, ton équipe peut garder certaines confidences pour elle si c’est dans ton intérêt. Demande-lui !</p></div>`,
      plus:`<div class="right-card"><b>✅ Tu peux consentir seul·e</b><p class="small">Dès 14 ans, tu peux accepter seul·e les soins dont ta santé a besoin, et tu as aussi le droit de les refuser.</p></div>
        <div class="right-card"><b>📂 Ton dossier médical</b><p class="small">Tu as le droit de consulter ton dossier. Si tes parents demandent à le voir, l’hôpital doit d’abord tenir compte de ton avis.</p></div>
        <div class="right-card"><b>⚠️ Les exceptions</b><p class="small">Si tu dois rester à l’hôpital plus de 12 heures, tes parents en sont informés. Et si ta sécurité est en danger, ton équipe peut partager certaines informations pour te protéger.</p></div>`,
      dixhuit:`<div class="right-card"><b>🔒 À 18 ans</b><p class="small">Tes parents n’ont en principe plus accès à ton dossier médical sans ton accord, même pour les soins reçus quand tu étais plus jeune.</p></div>`
    }[k];
  };
  openSheet(`<h2>🔐 Tes droits : qui voit quoi ?</h2>
    <p class="small muted" style="margin:4px 0 10px">Au Québec, l’âge de 14 ans change beaucoup de choses.</p>
    ${seg("rg", [["moins","Moins de 14 ans"],["plus","14 ans et plus"],["dixhuit","18 ans"]], "plus")}
    <div id="rgBox" style="margin-top:10px"></div>
    <div class="panel soft" style="margin-top:12px"><b>📱 Dans Cap’Santé</b><p class="small" style="margin-top:4px">Ton thermomètre du stress et tes questions sont vus par ton équipe à tes rendez-vous. Tes parents voient seulement ce que tu actives dans « Ce que je partage avec mes parents ».</p></div>
    <p class="tiny muted" style="margin-top:8px">Source : <a href="https://educaloi.qc.ca/capsules/qui-peut-consulter-un-dossier-medical/" target="_blank" rel="noopener">Éducaloi</a>. Une question ? Parles-en à ton infirmière.</p>
    <button class="btn primary block" style="margin-top:10px" id="rgOk">Compris</button>`, sh => {
    bindSeg(sh, "rg", show); show(S.profile.age === "15-17" ? "plus" : "moins");
    sh.querySelector("#rgOk").onclick = closeSheet;
  });
}

/* ---------- Résumé pour les parents : images + audio, dans leur langue ---------- */
let parentLang = "fr";
async function openParentSummary(){
  const done = levels().filter(l => S.done.includes(l.id)), st = S.stress.filter(r => r.ph === "apres");
  const avg = st.length ? (st.reduce((a,r) => a + r.v, 0) / st.length).toFixed(1) : null;
  S.seenParent = done.length; save();
  const items = [];
  if (S.share.progress) done.forEach(l => items.push({em:l.em, t:l.parent.fr}));
  if (S.share.stress && avg) items.push({em:"🌡️", t:`Comment je me sens avant mes rendez-vous : ${avg} sur 5.`});
  if (S.share.questions) S.questions.forEach(q => items.push({em:"💭", t:`Ma question : ${q.t}`}));
  const title = S.profile.name ? `Ce que ${S.profile.name} a appris` : "Ce que j’ai appris";
  openSheet(`<h2 data-notr id="psT">${esc(title)}</h2>
    <p class="small muted" style="margin:4px 0 8px">C’est moi qui choisis ce qui est partagé.</p>
    <label class="small"><b>Langue des parents</b></label>
    <select class="field" id="psL" data-notr style="margin:4px 0 10px">${LANGS.map(([k,t]) => `<option value="${k}" ${parentLang===k?"selected":""}>${t}</option>`).join("")}</select>
    <div id="psList" data-notr>${items.length ? items.map((it,i) => `<div class="parent-card"><span class="em">${it.em}</span><p data-i="${i}">${esc(it.t)}</p></div>`).join("") : `<p class="muted">Rien à montrer pour l’instant : termine un niveau ou active le partage.</p>`}</div>
    <div class="panel soft audio-note"><span>🎙️</span><p class="small"><b>Version audio</b><br>Dans la vraie appli, ce résumé sera lu par une vraie voix enregistrée (par exemple une infirmière), dans les langues principales. Pas de voix robot.</p></div>
    <p class="tiny muted" style="margin-top:8px" id="psS"></p>`, sh => {
    const apply = async () => {
      const lang = sh.querySelector("#psL").value; parentLang = lang;
      if (lang === "fr") { items.forEach((it,i) => { const p = sh.querySelector(`[data-i="${i}"]`); if (p) p.textContent = it.t; }); sh.querySelector("#psT").textContent = title; sh.querySelector("#psS").textContent = ""; return; }
      sh.querySelector("#psS").textContent = "Traduction par l’IA de l’appareil…";
      try {
        sh.querySelector("#psT").textContent = await translateText(title, lang);
        for (let i = 0; i < items.length; i++) { const p = sh.querySelector(`[data-i="${i}"]`); if (p) p.textContent = await translateText(items[i].t, lang); }
        sh.querySelector("#psS").textContent = "Traduit sur l’appareil.";
      } catch(e) { sh.querySelector("#psL").value = "fr"; parentLang = "fr"; sh.querySelector("#psS").textContent = "Traduction pas disponible dans ce navigateur (essayer Chrome 138+)."; }
    };
    sh.querySelector("#psL").onchange = apply;
    if (parentLang !== "fr") apply();
  });
}
