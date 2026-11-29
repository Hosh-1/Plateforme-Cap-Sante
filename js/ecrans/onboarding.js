/* =========================================================
   ONBOARDING : langue > qui es-tu > perso > univers et fond > parcours
   ========================================================= */
function renderOnboarding(){
  const st = S.obStep, p = S.profile;
  const dots = `<div class="dots">${[0,1,2,3,4].map(i => `<i class="${i===st?"on":""}"></i>`).join("")}</div>`;
  const next = (t, cls) => `<div class="grow"></div><button class="btn ${cls||"primary"} block" data-next style="margin-top:14px">${t}</button>`;
  if (st === 0) return `<div class="ob">${dots}
    <div style="text-align:center;margin:4px 0 10px">${ava(96)}</div>
    <h1 class="on-grad" style="text-align:center">Bienvenue dans Cap’Santé</h1>
    <p class="on-grad" style="text-align:center;margin:6px 0 14px">Ton parcours à l’hôpital, niveau par niveau. Zéro surprise.</p>
    <div class="panel"><h3>Choisis ta langue</h3>
      <p class="tiny muted" style="margin:2px 0 8px">L’IA de ton appareil traduit toute l’appli, sur place.</p>${langGrid()}</div>
    ${next("C’est parti")}</div>`;
  if (st === 1) return `<div class="ob">${dots}
    <h1 class="on-grad">Qui es-tu ?</h1>
    <div class="panel" style="margin-top:12px">
      <label for="nm"><h3>Ton prénom ou surnom</h3></label>
      <input class="field" id="nm" value="${esc(p.name)}" placeholder="Ex. : Sam" maxlength="20" style="margin:8px 0 14px">
      <h3>Ton identité de genre <span class="tiny muted">(facultatif)</span></h3>
      ${seg("ident", IDENTS, p.ident)}
      ${p.ident === "autre" ? `<input class="field" id="identAutre" value="${esc(p.identAutre||"")}" placeholder="Comment tu te décris ?" maxlength="30" style="margin-top:6px">` : ""}
      <h3 style="margin-top:12px">Tes pronoms <span class="tiny muted">(facultatif)</span></h3>
      ${seg("pronom", PRONOMS, p.pronom)}
      ${p.pronom === "autre" ? `<input class="field" id="pronomAutre" value="${esc(p.pronomAutre||"")}" placeholder="Ex. : elle et iel" maxlength="30" style="margin-top:6px">` : ""}
      <p class="tiny muted" style="margin-top:6px">Ton équipe verra ton prénom choisi et tes pronoms pour bien s’adresser à toi. Ton perso peut ensuite être humain, animal ou mascotte.</p>
      <h3 style="margin-top:14px">Ton âge</h3>
      <button class="choice ${p.age==="12-14"?"sel":""}" data-age="12-14"><span class="em">🙂</span><span>12 à 14 ans<br><span class="small muted">L’essentiel, expliqué simplement</span></span></button>
      <button class="choice ${p.age==="15-17"?"sel":""}" data-age="15-17"><span class="em">😎</span><span>15 à 17 ans<br><span class="small muted">Avec des détails « Pour aller plus loin »</span></span></button>
    </div>${next("Continuer")}</div>`;
  if (st === 2) return `<div class="ob">${dots}
    <h1 class="on-grad">Crée ton perso</h1>
    <div style="text-align:center;margin:10px 0" id="avPrev">${ava(130)}</div>
    <div class="panel" id="avEd">${avatarEditor()}</div>${next("Continuer")}</div>`;
  if (st === 3) return `<div class="ob">${dots}
    <h1 class="on-grad">Ton univers</h1>
    <p class="on-grad" style="margin:4px 0 8px">Choisis ce que tu aimes, puis personnalise ton fond : uni, dégradé, motif ou bulles.</p>
    ${themePicker()}${next("Continuer")}</div>`;
  return `<div class="ob">${dots}
    <h1 class="on-grad">Ton parcours</h1>
    <p class="on-grad" style="margin:4px 0 6px">Ton équipe le choisit avec toi. Pour le prototype, choisis-le ici.</p>
    ${Object.entries(PARCOURS).map(([k,v]) => `<button class="choice ${S.cond===k?"sel":""}" data-cond="${k}"><span class="em">${v.em}</span><span style="flex:1">${v.nom}<br><span class="small muted">${k==="greffe"?"Parcours complet, basé sur les cahiers du CHU":"Parcours partiel"}</span></span></button>`).join("")}
    <div class="panel soft" style="margin-top:14px">
      <h3 style="margin-bottom:4px">🔒 Qui voit quoi ?</h3>
      <p class="small">Ton équipe voit ton thermomètre du stress et tes questions, seulement à tes rendez-vous. Tes parents voient seulement ce que tu choisis de partager.</p>
      <button class="btn sm" id="obRights" style="margin-top:8px">Mes droits à 14 ans</button>
    </div>${next("Commencer l’aventure")}</div>`;
}
function themePicker(){
  const vif = !!S.vif;
  return `<div class="themes">${Object.entries(THEMES).map(([k,t]) => { const b = bgCss(t, S.bg, vif, S.accent || (vif ? t.gp : t.p));
      return `<button class="theme-tile ${S.theme===k?"sel":""}" data-th="${k}" style="background:${b.bg};${vif?"color:#fff":""}"><span class="big">${t.em}</span>${t.nom}</button>`; }).join("")}</div>
    <div class="panel bg-panel" style="margin-top:12px">
      <div class="bg-preview"><span class="pv-deco">${S.deco ? T().deco[0] : ""}</span><span class="pv-node">${T().em}</span><span class="pv-btn">Continuer</span></div>
      <h3>Style du fond</h3>${seg("bg", BG_STYLES, S.bg)}
      <h3>Intensité</h3>${seg("vif", [["0","☁️ Doux"],["1","⚡ Vif"]], vif ? "1" : "0")}
      <h3>Décorations de l’univers</h3>${seg("deco", [["0","Aucune"],["1","Un peu"],["2","Beaucoup"]], String(S.deco))}
      <h3>Couleur des boutons</h3>
      <div class="sw-row"><button class="opt ${!S.accent?"sel":""}" data-acc="">Selon l’univers</button>${ACCENTS.map(c => `<button class="sw ${S.accent===c?"sel":""}" style="background:${c}" data-acc="${c}" aria-label="${c}"></button>`).join("")}</div>
    </div>`;
}
function bindThemePicker(root, done){
  root.querySelectorAll("[data-th]").forEach(b => b.onclick = () => { S.theme = b.dataset.th; done(); });
  bindSeg(root, "bg", v => { S.bg = v; done(); });
  bindSeg(root, "vif", v => { S.vif = v === "1"; done(); });
  bindSeg(root, "deco", v => { S.deco = +v; done(); });
  root.querySelectorAll("[data-acc]").forEach(b => b.onclick = () => { S.accent = b.dataset.acc || null; done(); });
}
function avatarEditor(){
  const a = S.profile.avatar;
  const sw = (list, key) => `<div class="sw-row">${list.map(c => `<button class="sw ${a[key]===c?"sel":""}" style="background:${c}" data-av="${key}" data-v="${c}" aria-label="${c}"></button>`).join("")}</div>`;
  const op = (list, key) => `<div class="sw-row">${list.map(([v,t,l]) => { const lock = l && playerLvl() < l;
    return `<button class="opt ${a[key]===v?"sel":""} ${lock?"locked":""}" data-av="${key}" data-v="${v}" ${lock?`data-lock="${l}"`:""}>${lock?"🔒 ":""}${t}${lock?` (niv. ${l})`:""}</button>`; }).join("")}</div>`;
  let body = "";
  if (a.kind === "humain") body = `<h3>Peau</h3>${sw(SKINS,"skin")}<h3>Forme des yeux</h3>${op(EYE_SHAPES,"eyeShape")}<h3>Couleur des yeux</h3>${sw(EYES,"eyes")}
    <h3>Nez</h3>${op(NOSES,"nose")}<h3>Taches de rousseur</h3>${op([["true","Oui"],["false","Non"]],"freckles")}
    <h3>Coiffure</h3>${op(HAIRS,"hair")}<h3>Couleur des cheveux</h3>${sw(HAIRC,"hairColor")}
    <h3>Couvre-chef</h3>${op(HEADS,"head")}${a.head && a.head !== "aucun" ? sw(HEADCOL,"headColor") : ""}
    <h3>Cils</h3>${op([["true","Marqués"],["false","Discrets"]],"lashes")}<h3>Haut</h3>${op(TOPS,"top")}${sw(SHIRTS,"shirt")}`;
  if (a.kind === "animal") body = `<h3>Animal</h3>${op(ANIMALS,"animal")}${["renard","chat","lapin","ours","chien"].includes(a.animal)?`<h3>Pelage</h3>${sw(FURS,"fur")}`:""}<h3>Haut</h3>${sw(SHIRTS,"shirt")}`;
  if (a.kind === "mascotte") body = `<h3>Mascotte</h3>${op(MASCOTS,"mascot")}<h3>Couleur</h3>${sw(MCOLORS,"mcolor")}<h3>Haut</h3>${sw(SHIRTS,"shirt")}`;
  return `${seg("kind", [["humain","🙂 Humain"],["animal","🐾 Animal"],["mascotte","🤖 Mascotte"]], a.kind)}${body}<h3>Accessoire</h3>${op(ACCS,"acc")}
    <p class="tiny muted">Gagne de l’XP en jouant pour débloquer plus d’accessoires.</p>`;
}
function bindAvatarEditor(root, onChange){
  const rebind = () => { root.querySelector("#avBody").innerHTML = avatarEditor(); wire(); onChange(); };
  const wire = () => {
    bindSeg(root.querySelector("#avBody"), "kind", v => { S.profile.avatar.kind = v; save(); rebind(); });
    root.querySelectorAll("#avBody [data-av]").forEach(b => b.onclick = () => {
      if (b.dataset.lock) return toast(`Atteins le niveau ${b.dataset.lock} pour débloquer cet accessoire.`);
      const k = b.dataset.av; let v = b.dataset.v; if (k === "lashes" || k === "freckles") v = v === "true";
      S.profile.avatar[k] = v; save();
      if (k === "animal" || k === "mascot" || k === "head") return rebind();
      root.querySelectorAll(`#avBody [data-av="${k}"]`).forEach(x => x.classList.toggle("sel", x === b));
      onChange();
    });
  };
  const host = root.querySelector("#avEd") || root;
  host.innerHTML = `<div id="avBody">${avatarEditor()}</div>`; wire();
}
function bindOnboarding(){
  const q = s => phone.querySelectorAll(s), nm = () => { const n = phone.querySelector("#nm"); if (n) S.profile.name = n.value.trim(); };
  if (S.obStep === 0) bindLangGrid(phone);
  const keepTxt = () => { const ia = phone.querySelector("#identAutre"), pa = phone.querySelector("#pronomAutre"); if (ia) S.profile.identAutre = ia.value.trim(); if (pa) S.profile.pronomAutre = pa.value.trim(); };
  bindSeg(phone, "ident", v => { nm(); keepTxt(); S.profile.ident = v; const a = S.profile.avatar;
    if (v === "garcon") { a.hair = "court"; a.lashes = false; } else if (v === "fille") { a.hair = "long"; a.lashes = true; } render(); });
  bindSeg(phone, "pronom", v => { nm(); keepTxt(); S.profile.pronom = v; render(); });
  q("[data-age]").forEach(b => b.onclick = () => { nm(); S.profile.age = b.dataset.age; render(); });
  if (S.obStep === 3) bindThemePicker(phone, render);
  q("[data-cond]").forEach(b => b.onclick = () => { S.cond = b.dataset.cond; render(); });
  phone.querySelector("#obRights")?.addEventListener("click", openRights);
  if (S.obStep === 2) bindAvatarEditor(phone, () => phone.querySelector("#avPrev").innerHTML = ava(130));
  phone.querySelector("[data-next]").onclick = () => {
    nm(); keepTxt();
    if (S.obStep < 4) S.obStep++;
    else { S.onboarded = true; S.startDate = sod(Date.now()); S.dayOffset = 0; confetti(); }
    render();
  };
}
