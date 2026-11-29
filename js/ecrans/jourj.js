/* =========================================================
   ONGLET JOUR J
   ========================================================= */
function renderJourJ(){
  const a = nextAppt(), qs = S.questions.filter(q => !q.asked), d = a ? daysUntil(apptDate(a)) : null;
  return `<h1 class="on-grad">Jour J 🫧</h1>
  <p class="on-grad" style="margin:4px 0 14px">${a ? (d===0 ? `C’est aujourd’hui : ${esc(a.rdv.quoi)}.` : `${esc(a.rdv.quoi)}, ${fmtDate(apptDate(a))}.`) : "Aucun rendez-vous à venir."} Le mode calme est fait pour la salle d’attente.</p>
  <div class="panel"><h3>Respire avec moi, 1 minute</h3>
    <div class="breath"><div class="orb" id="orb"></div><div class="lbl" id="blbl">Prêt·e ?</div></div>
    <button class="btn primary block" id="bgo" style="margin-top:12px">Commencer</button></div>
  ${a && a.sens ? `<div class="panel"><h3>Ce que tu vas voir, entendre et sentir</h3><div id="sensBox"></div></div>` : ""}
  <div class="panel"><div class="row between"><h3>Mes questions à poser</h3><span class="chip p">${qs.length}</span></div>
    ${qs.length ? qs.map(q => `<div class="qitem"><div><p>${esc(q.t)}</p><small>${esc(q.ctx)}</small></div></div>`).join("") : `<p class="small muted" style="margin-top:8px">Aucune question pour l’instant. Ajoute-en dans l’onglet Questions ou pendant un niveau.</p>`}
    <p class="tiny muted" style="margin-top:10px">Montre cet écran au médecin ou à l’infirmière.</p></div>`;
}
function bindJourJ(){
  const a = nextAppt();
  if (a && a.sens) { const box = phone.querySelector("#sensBox"); GAMES.sens(box, a, () => {}); box.querySelector(".game-title")?.remove(); box.querySelector("p.muted")?.remove(); }
  phone.querySelector("#bgo").onclick = function(){
    this.disabled = true;
    const orb = phone.querySelector("#orb"), lbl = phone.querySelector("#blbl"); let left = 60;
    const cycle = () => { orb.className = "orb in"; lbl.textContent = "Inspire…"; timers.push(setTimeout(() => { orb.className = "orb out"; lbl.textContent = "Expire doucement…"; }, 4000)); };
    cycle(); timers.push(setInterval(cycle, 10000));
    timers.push(setInterval(() => { if (--left <= 0) { clearTimers(); orb.className = "orb"; lbl.textContent = "Bien joué 💜"; this.disabled = false; this.textContent = "Recommencer"; S.zen = true; markActivity(); addXP(10); } }, 1000));
  };
}
