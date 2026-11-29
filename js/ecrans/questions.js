/* =========================================================
   ONGLET QUESTIONS
   ========================================================= */
function renderQuestions(){
  const qs = [...S.questions].reverse();
  return `<h1 class="on-grad">Mes questions 💭</h1>
  <p class="on-grad" style="margin:4px 0 14px">Note ce que tu ne comprends pas ou ce qui t’inquiète. La liste revient le jour de ton rendez-vous.</p>
  <button class="btn primary block" id="addq">+ Ajouter une question${S.draft ? " (brouillon gardé)" : ""}</button>
  <div style="margin-top:12px">${qs.length ? qs.map(q => `<button class="qitem ${q.asked?"asked":""}" data-q="${q.id}">
      <span class="chk">${q.asked?"✓":""}</span><div><p>${esc(q.t)}</p><small>${esc(q.ctx)}, ${fmtShort(q.d)}${q.asked?", posée":""}</small></div></button>`).join("")
    : `<div class="panel" style="text-align:center"><div style="font-size:44px">🤔</div><p class="small">Aucune question pour l’instant. Une question bizarre, ça n’existe pas.</p></div>`}</div>
  <div class="panel soft" style="margin-top:14px"><p class="tiny">🔒 Ton équipe voit cette liste au rendez-vous. Tes parents la voient seulement si tu l’actives dans l’onglet Moi.</p></div>`;
}
function bindQuestions(){
  phone.querySelector("#addq").onclick = () => openQuestionSheet("Général");
  phone.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { const q = S.questions.find(x => x.id == b.dataset.q); q.asked = !q.asked; render(); });
}
