/* =========================================================
   VUE ÉQUIPE SOIGNANTE (démo)
   ========================================================= */
function openPro(){ const ov = document.createElement("section"); ov.className = "overlay pro"; ov.id = "proView"; phone.appendChild(ov); renderPro(); }
function renderPro(){
  const ov = document.getElementById("proView");
  const all = P().paliers.flatMap((p,pi) => p.niveaux.map(n => Object.assign({palier:pi}, n)));
  const lv = levels();
  const withStress = all.filter(l => S.stress.some(r => r.lv === l.id));
  const val = (id, ph) => (S.stress.find(r => r.lv === id && r.ph === ph) || {}).v || 0;
  const av = ph => { const r = S.stress.filter(x => x.ph === ph); return r.length ? (r.reduce((a,x) => a + x.v, 0) / r.length).toFixed(1) : "–"; };
  const high = S.stress.filter(r => r.v >= 4);
  const bw = 14, gap = 16, H = 110, W = Math.max(280, withStress.length * (bw*2 + gap) + 30);
  const chart = withStress.length ? `<svg width="${W}" height="${H+24}">
      ${[1,2,3,4,5].map(v => `<line x1="20" x2="${W}" y1="${H - v*20}" y2="${H - v*20}" stroke="var(--soft)"/><text x="4" y="${H - v*20 + 4}" font-size="10" fill="var(--ink-2)">${v}</text>`).join("")}
      ${withStress.map((l,i) => { const x = 28 + i * (bw*2 + gap), a = val(l.id,"avant"), b = val(l.id,"apres");
        return `<rect x="${x}" y="${H - a*20}" width="${bw}" height="${a*20}" rx="3" fill="#FF9F1C"/><rect x="${x+bw}" y="${H - b*20}" width="${bw}" height="${b*20}" rx="3" fill="#3BA7FF"/><text x="${x}" y="${H+16}" font-size="10" fill="var(--ink-2)">${l.id.toUpperCase()}</text>`; }).join("")}
    </svg>` : `<p class="small muted">Aucune donnée. Faites un niveau pour voir apparaître le thermomètre.</p>`;
  const extras = S.extra.filter(x => x.cond === S.cond);
  const auto = Object.entries(S.autonomie);
  ov.innerHTML = `<div class="ov-head"><button class="x" id="px" aria-label="Fermer">✕</button><div><b class="display" style="font-size:19px">Vue de l’équipe soignante</b><div class="tiny">${esc(name())}${identTxt() ? ` (${esc(identTxt())})` : ""}, ${P().nom}. Consultée au rendez-vous.</div></div></div>
  <div class="ov-body">
    ${high.length ? `<div class="feedback no" style="margin-bottom:12px">⚠️ Stress élevé signalé ${high.length} fois. Les ressources d’aide lui ont été affichées. À aborder au rendez-vous.</div>` : ""}
    <div class="panel"><h3>Thermomètre du stress</h3>
      <p class="small muted">Moyenne avant les niveaux : <b>${av("avant")}</b>, après : <b>${av("apres")}</b> (1 calme, 5 très stressé)</p>
      <div class="chart" style="margin-top:8px">${chart}</div>
      <div class="legend"><span><i style="background:#FF9F1C"></i>Avant</span><span><i style="background:#3BA7FF"></i>Après</span></div></div>
    <div class="panel"><h3>Questions pour le rendez-vous</h3>
      ${S.questions.length ? S.questions.map(q => `<div class="list-row"><span>${esc(q.t)}<br><span class="tiny muted">${esc(q.ctx)}</span></span>${q.asked?`<span class="chip vert">Posée</span>`:`<span class="chip a">À voir</span>`}</div>`).join("") : `<p class="small muted">Aucune question.</p>`}</div>
    <div class="panel"><h3>Boss de fin de palier</h3>
      ${all.filter(l => l.quiz).map(l => `<div class="list-row"><span>${esc(l.titre)}</span>${S.quiz[l.id] ? `<span class="chip ${S.quiz[l.id].s===S.quiz[l.id].t?"vert":"a"}">${S.quiz[l.id].s}/${S.quiz[l.id].t} du 1er coup</span>` : `<span class="chip">Pas fait</span>`}</div>`).join("")}
      ${auto.length ? `<div class="list-row"><span>Défi autonomie</span><span class="chip p">${auto.map(([y,v]) => `${y} : ${v.score} %`).join(", ")}</span></div>` : ""}</div>
    <div class="panel"><h3>➕ Ajouter une étape entre deux étapes</h3>
      <p class="small muted" style="margin-bottom:8px">Par exemple : retour au bilan pré-greffe pendant l’attente. L’ado ne recule pas sur sa carte : une escale s’ajoute.</p>
      <label class="small">Après l’étape</label><select class="field" id="xAfter">${lv.map(l => `<option value="${l.extra ? (S.extra.find(e => e.id===l.id)||{}).after : l.id}">${esc(l.titre)}</option>`).join("")}</select>
      <label class="small">Type</label><select class="field" id="xType">${Object.entries(EXTRA_TYPES).map(([k,t]) => `<option value="${k}">${t.em} ${t.titre}</option>`).join("")}</select>
      <label class="small">Titre affiché</label><input class="field" id="xTitle" placeholder="Retour au bilan">
      <label class="small">Rendez-vous dans (jours, vide si aucun)</label><input class="field" id="xDays" type="number" min="0" value="5">
      <button class="btn primary block" id="xAdd" style="margin-top:10px">Ajouter l’étape</button>
      ${extras.map(x => `<div class="list-row"><span>${(EXTRA_TYPES[x.type]||{}).em||"➕"} ${esc(x.titre)}<br><span class="tiny muted">après « ${esc((all.find(l => l.id===x.after)||{}).titre||x.after)} »</span></span><button class="btn sm" data-xdel="${x.id}">Retirer</button></div>`).join("")}
    </div>
    <div class="panel"><h3>🧑‍✈️ Palier « Vers l’âge adulte »</h3>
      <p class="small muted" style="margin-bottom:8px">Option pour préparer le passage à l’âge adulte et l’autogestion, avec un défi autonomie chaque année.</p>
      ${seg("adult", [["auto","Selon l’âge"],["on","Activé"],["off","Désactivé"]], S.adultOn === null || S.adultOn === undefined ? "auto" : S.adultOn ? "on" : "off")}</div>
    <div class="panel"><h3>Missions du parcours</h3>
      <p class="small muted" style="margin-bottom:4px">Cochez les missions qui s’appliquent. « Reporter » met le niveau en pause avec un message rassurant.</p>
      ${all.map(l => `<div class="list-row"><span>${l.em} ${esc(l.titre)}${S.done.includes(l.id)?` <span class="chip vert">Fait</span>`:""}</span>
        <span class="row" style="gap:6px">${l.rdv?`<button class="btn sm ${S.paused[l.id]?"primary":""}" data-pause="${l.id}">${S.paused[l.id]?"Reporté":"Reporter"}</button>`:""}
        <button class="toggle ${S.off[l.id]?"":"on"}" data-off="${l.id}" role="switch" aria-checked="${!S.off[l.id]}" aria-label="Mission active"></button></span></div>`).join("")}</div>
    <div class="panel soft"><h3>Règle de contenu</h3><p class="small">L’appli annonce les procédures, jamais les résultats d’examens ni les changements de pronostic. Ces annonces passent toujours par un humain.</p></div>
  </div>`;
  const $ = s => ov.querySelector(s);
  $("#px").onclick = () => { ov.remove(); render(); };
  $("#xType").onchange = () => { $("#xTitle").placeholder = EXTRA_TYPES[$("#xType").value].titre; };
  $("#xAdd").onclick = () => {
    const type = $("#xType").value, days = $("#xDays").value;
    S.extra.push({id:"x" + Date.now(), cond:S.cond, after:$("#xAfter").value, type, titre:$("#xTitle").value.trim() || EXTRA_TYPES[type].titre, j: days === "" ? null : S.dayOffset + (+days)});
    save(); renderPro(); toast("Étape ajoutée au parcours de l’ado.");
  };
  ov.querySelectorAll("[data-xdel]").forEach(b => b.onclick = () => { S.extra = S.extra.filter(x => x.id !== b.dataset.xdel); save(); renderPro(); });
  bindSeg(ov, "adult", v => { S.adultOn = v === "auto" ? null : v === "on"; save(); renderPro(); });
  ov.querySelectorAll("[data-pause]").forEach(b => b.onclick = () => { const k = b.dataset.pause; S.paused[k] ? delete S.paused[k] : S.paused[k] = true; save(); renderPro(); });
  ov.querySelectorAll("[data-off]").forEach(b => b.onclick = () => { const k = b.dataset.off; S.off[k] ? delete S.off[k] : S.off[k] = true; save(); renderPro(); });
}
