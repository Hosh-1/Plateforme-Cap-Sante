/* =========================================================
   DÉROULEMENT D’UN NIVEAU (avec retour en arrière et reprise)
   ========================================================= */
let flow = null;
function buildSteps(lv){
  const steps = [];
  if (!lv.quiz) steps.push({k:"stress", ph:"avant"});
  (lv.slides || []).forEach((s,i) => steps.push({k:"slide", s, first:i===0}));
  steps.push({k: lv.quiz ? "quiz" : "jeu"});
  if (lv.ensuite) steps.push({k:"ensuite"});
  if (!lv.quiz) steps.push({k:"stress", ph:"apres"});
  steps.push({k:"bravo"});
  return steps;
}
function openLevel(id){
  const lv = getLevel(id), r = S.resume[id], steps = buildSteps(lv);
  const start = i => {
    flow = {lv, steps, i, stars:3};
    const ov = document.createElement("section"); ov.className = "overlay"; ov.id = "flow"; phone.appendChild(ov);
    renderFlow();
  };
  if (r && ((r.i > 0 && r.i < steps.length - 1) || (r.quiz && r.quiz.queue.length)) && !S.done.includes(id)) {
    const where = lv.quiz ? `pendant le combat contre ${esc(lv.boss || "le boss")} (${r.quiz ? r.quiz.hits : 0}/${lv.questions.length} coups)` : `à l’étape ${r.i + 1} sur ${steps.length} de « ${esc(lv.titre)} »`;
    openSheet(`<div style="text-align:center"><div style="font-size:48px">⏸️</div><h2>On reprend où tu étais ?</h2>
      <p class="muted" style="margin:8px 0 16px">Tu t’étais arrêté·e ${where}.</p>
      <button class="btn primary block" id="rsY">Reprendre</button><button class="btn block" style="margin-top:8px" id="rsN">Recommencer du début</button></div>`, sh => {
      sh.querySelector("#rsY").onclick = () => { closeSheet(); start(r.i || 0); };
      sh.querySelector("#rsN").onclick = () => { closeSheet(); delete S.resume[id]; save(); start(0); };
    });
  } else start(0);
}
function closeFlow(){
  if (flow && flow.steps[flow.i].k !== "bravo" && flow.i > 0) { S.resume[flow.lv.id] = Object.assign(S.resume[flow.lv.id] || {}, {i:flow.i}); save(); }
  clearTimers(); document.getElementById("flow")?.remove(); flow = null; render();
}
function videoCard(key){
  const v = VID[key]; if (!v) return "";
  return `<a class="vidcard" href="${v.url}" target="_blank" rel="noopener"><span class="vc-play">▶</span><span><b>${esc(v.t)}</b><span class="small">${esc(v.d)}</span><span class="tiny">CHU Sainte-Justine ↗</span></span></a>`;
}
function renderFlow(){
  clearTimers();
  const ov = document.getElementById("flow"), st = flow.steps[flow.i], lv = flow.lv;
  const ready0 = !["stress","jeu","quiz"].includes(st.k) || (st.k === "stress" && S.stress.some(r => r.lv === lv.id && r.ph === st.ph && flow.back));
  if (st.k !== "bravo" && flow.i > 0) { S.resume[lv.id] = Object.assign(S.resume[lv.id] || {}, {i:flow.i}); save(); }
  ov.innerHTML = `<div class="ov-head">
      <button class="x" id="fx" aria-label="Fermer">✕</button>
      <div class="prog"><i style="width:${(flow.i+1)/flow.steps.length*100}%"></i></div>
      <button class="qbtn" id="fq">+ Question</button></div>
    <div class="ov-body" id="fb"></div>
    <div class="ov-foot row">${flow.i > 0 && st.k !== "bravo" ? `<button class="btn back" id="fbk" aria-label="Étape précédente">◀</button>` : ""}
      <button class="btn primary" style="flex:1" id="fn" ${ready0?"":"disabled"}>${st.k==="bravo"?"Retour à la carte":"Continuer"}</button></div>`;
  ov.querySelector("#fx").onclick = closeFlow;
  ov.querySelector("#fq").onclick = () => openQuestionSheet(lv.titre);
  const body = ov.querySelector("#fb"), next = ov.querySelector("#fn");
  const ready = stars => { next.disabled = false; if (stars) flow.stars = stars; };
  next.onclick = () => { if (st.k === "bravo") return closeFlow(); flow.back = false; flow.i++; renderFlow(); };
  ov.querySelector("#fbk")?.addEventListener("click", () => { flow.back = true; flow.i--; renderFlow(); });

  if (st.k === "stress") {
    const faces = ["","😌","🙂","😐","😟","😰"], prev = (S.stress.find(r => r.lv === lv.id && r.ph === st.ph) || {}).v;
    body.innerHTML = `<div class="card-main"><span class="chip p">${st.ph==="avant"?"🌡️ Avant de jouer":"🌡️ Avant de partir"}</span>
      <h2 style="margin-top:12px">Comment tu te sens pour ton prochain rendez-vous ?</h2>
      <div class="thermo">${[1,2,3,4,5].map(v => `<button data-v="${v}" class="${prev===v&&flow.back?"sel":""}" aria-label="${v} sur 5">${faces[v]}</button>`).join("")}</div>
      <div class="thermo-scale"><span>Calme</span><span>Très stressé·e</span></div>
      <p class="tiny muted" style="margin-top:14px">🔒 Ton équipe voit ta réponse à ton rendez-vous, pas en continu. Tes parents la voient seulement si tu le choisis.</p></div>`;
    body.querySelectorAll("[data-v]").forEach(b => b.onclick = () => {
      body.querySelectorAll("[data-v]").forEach(x => x.classList.toggle("sel", x === b));
      const v = +b.dataset.v;
      S.stress = S.stress.filter(r => !(r.lv === lv.id && r.ph === st.ph));
      S.stress.push({lv:lv.id, ph:st.ph, v, t:today()}); save(); ready();
      if (v >= 4) openHelpSheet();
    });
  }
  if (st.k === "slide") {
    const s = st.s;
    const media = s.img && CAHIER_IMG[s.img] ? `<figure class="cahier"><img src="${CAHIER_IMG[s.img]}" alt="${esc(s.cap||"")}"><figcaption>${esc(s.cap||"")}</figcaption></figure>`
      : st.first ? (lv.video ? `${videoCard(lv.video)}${lv.video2?videoCard(lv.video2):""}` : `<div class="video"><div class="play">▶</div><small>Vidéo de 1 minute, à produire avec l’équipe</small></div>`)
      : `<div class="slide-ico">${s.em}</div>`;
    body.innerHTML = `<div class="card-main slide">${media}
      <span class="chip p">${esc(lv.titre)}</span><h2>${esc(s.t)}</h2><p>${esc(s.txt)}</p>
      ${s.plus && S.profile.age === "15-17" ? `<div class="plus"><b>🔎 Pour aller plus loin</b>${esc(s.plus)}</div>` : ""}
      ${s.img && st.first && lv.video ? videoCard(lv.video) : ""}</div>`;
  }
  if (st.k === "jeu") { body.innerHTML = `<div class="card-main" id="gm"></div>`; GAMES[lv.jeu.type](body.querySelector("#gm"), lv, ready); }
  if (st.k === "quiz") { body.innerHTML = `<div class="card-main" id="gm"></div>`; runQuiz(body.querySelector("#gm"), lv, ready); }
  if (st.k === "ensuite") body.innerHTML = `<div class="card-main" style="text-align:center"><div class="slide-ico">🔭</div><br><span class="chip p">Et ensuite ?</span>
      <h2 style="margin:12px 0">Pas de surprise</h2><p style="font-size:17px">${esc(lv.ensuite)}</p></div>`;
  if (st.k === "bravo") {
    const first = !S.done.includes(lv.id), stars = flow.stars || 1;
    delete S.resume[lv.id];
    if (first) { S.done.push(lv.id); markActivity(); }
    if (!lv.quiz) S.stars[lv.id] = Math.max(S.stars[lv.id] || 0, stars);
    save(); confetti();
    const gain = first ? (lv.quiz ? 100 : 50 + stars*10) : 10;
    body.innerHTML = `<div class="card-main bravo"><div class="big">${lv.quiz?"🏆":"🎉"}</div><h1>${lv.quiz?"Boss battu !":"Niveau réussi !"}</h1>
      ${lv.quiz ? "" : `<div style="font-size:40px;margin:6px 0">${"⭐".repeat(stars)}${"☆".repeat(3-stars)}</div>`}
      <div class="xp-gain">+${gain} XP</div>
      <p class="muted" style="margin:6px 0 14px">${first?"Il s’ajoute à ton résumé pour tes parents.":"Bonne révision !"}</p>
      <span class="streak" style="display:inline-flex">🔥 ${streakNow()} jour${streakNow()>1?"s":""} de suite</span>
      <button class="btn block" style="margin-top:14px" id="bvP">👨‍👩‍👧 Montrer à mes parents</button></div>`;
    body.querySelector("#bvP").onclick = () => openParentSummary();
    addXP(gain);
  }
}
function openHelpSheet(){
  openSheet(`<div style="font-size:44px">🫂</div><h2 style="margin:6px 0">Tu n’as pas à attendre ton rendez-vous</h2>
    <p class="muted" style="margin-bottom:12px">C’est normal d’être stressé·e. Parler à quelqu’un aide. Tu peux contacter :</p>
    <div class="panel soft">
      <div class="list-row"><span>Infirmière de greffe<br><span class="small muted">514 345-4931, poste 6337</span></span><a class="btn sm primary" href="tel:5143454931">Appeler</a></div>
      <div class="list-row"><span>Tel-jeunes<br><span class="small muted">24/7, gratuit et confidentiel</span></span><a class="btn sm" href="tel:18002632266">Appeler</a></div>
      <div class="list-row"><span>Jeunesse, J’écoute<br><span class="small muted">24/7, ou texte PARLER au 686868</span></span><a class="btn sm" href="tel:18006686868">Appeler</a></div>
      <div class="list-row"><span>Info-Social 811<br><span class="small muted">Option 2, 24/7</span></span><a class="btn sm" href="tel:811">Appeler</a></div>
    </div>
    <p class="small muted">Si tu es en danger, appelle le 911.</p>
    <button class="btn block" style="margin-top:12px" id="hc">Continuer</button>`, sh => sh.querySelector("#hc").onclick = closeSheet);
}
function openQuestionSheet(ctx){
  openSheet(`<h2>💭 Une question pour ton équipe</h2>
    <p class="muted small" style="margin:6px 0 12px">Elle s’affichera le jour de ton rendez-vous pour que tu la montres au médecin ou à l’infirmière.</p>
    <textarea class="field" id="qt" rows="3" placeholder="Ex. : Est-ce que je pourrai refaire du sport ?">${esc(S.draft || "")}</textarea>
    <p class="tiny muted" id="qd" style="margin-top:4px">${S.draft ? "Ton brouillon a été gardé." : ""}</p>
    <button class="btn primary block" style="margin-top:10px" id="qs">Ajouter à ma liste</button>`, sh => {
    const ta = sh.querySelector("#qt"); ta.focus();
    ta.oninput = () => { S.draft = ta.value; save(); sh.querySelector("#qd").textContent = "Brouillon gardé automatiquement."; };
    sh.querySelector("#qs").onclick = () => {
      const v = ta.value.trim(); if (!v) return ta.focus();
      S.questions.push({id:Date.now(), t:v, ctx:ctx||"Général", d:today(), asked:false}); S.draft = ""; save();
      closeSheet(); toast("Question ajoutée ✓ +5 XP"); addXP(5); if (!flow) render();
    };
  });
}
