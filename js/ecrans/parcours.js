/* =========================================================
   ONGLET PARCOURS
   ========================================================= */
function parentNews(){ return levels().filter(l => S.done.includes(l.id)).length - (S.seenParent || 0); }
function renderParcours(){
  const list = levels(), p = P(), appt = nextAppt(), pl = paliers();
  const d = appt ? daysUntil(apptDate(appt)) : null;
  const curIdx = list.findIndex(l => !S.done.includes(l.id));
  const curPalier = curIdx < 0 ? pl[pl.length-1].pi : list[curIdx].palier;
  const defiOk = S.defi === dayKey(today()), news = Math.max(0, parentNews());
  return `
  <div class="topbar">
    <div class="hello">${ava(50)}<div><div class="who on-grad" data-notr>${esc(name())}</div>${xpBar()}</div></div>
    <div class="streak" title="Jours de suite">🔥 ${streakNow()}</div>
  </div>
  ${appt ? `<div class="appt">
      <div class="cal"><span>${new Date(apptDate(appt)).toLocaleDateString("fr-CA",{month:"short"})}</span><b>${new Date(apptDate(appt)).getDate()}</b></div>
      <div class="txt"><strong>${esc(appt.rdv.quoi)}</strong>${d===0?"C’est aujourd’hui !":`Dans ${d} jour${d>1?"s":""}`}, ${esc(appt.rdv.lieu)}</div></div>` : ""}
  <button class="parent-hero" id="parentHero">
    <span class="ph-ico">👨‍👩‍👧</span>
    <span class="ph-txt"><strong>Pour mes parents</strong><span class="small">${news ? `${news} nouveauté${news>1?"s":""} à leur montrer` : "Le résumé de ce que j’ai appris, en images"}</span></span>
    ${news ? `<span class="ph-badge">${news}</span>` : `<span class="ph-go">›</span>`}
  </button>
  <button class="defi ${defiOk?"ok":""}" id="defi"><span class="em">${defiOk?"✅":"⚡"}</span>
    <span><strong>${defiOk?"Défi du jour réussi !":"Défi du jour, 1 minute"}</strong><span class="small">${defiOk?"Reviens demain pour garder ta série.":"Une question éclair, +20 XP"}</span></span></button>
  <div class="panel">
    <div class="row between"><h3>${p.em} ${p.nom}</h3><span class="chip p">${S.done.filter(id => list.some(l => l.id===id)).length}/${list.length}</span></div>
    <div class="overview" style="grid-template-columns:repeat(${pl.length},1fr)">${pl.map(pa => {
      const ls = list.filter(l => l.palier === pa.pi), n = ls.filter(l => S.done.includes(l.id)).length;
      return `<div class="ov-step ${pa.pi===curPalier?"here":""}"><div class="ov-bar"><i style="width:${ls.length?n/ls.length*100:0}%"></i></div><p>${pa.pi===curPalier?"📍 ":""}${pa.titre}</p></div>`;
    }).join("")}</div>
  </div>
  ${renderMap(list, curIdx)}
  <p class="tiny muted on-grad" style="text-align:center;margin-bottom:10px">Source : ${esc(p.source || "")}</p>`;
}
function renderMap(list, curIdx){
  const W = 330, stepY = 120, deco = T().deco;
  let y = 40, last = -1, html = "", pts = [];
  list.forEach((lv, i) => {
    if (lv.palier !== last) {
      if (i > 0) y += 26;
      const pa = P().paliers[lv.palier];
      html += `<div class="palier-tag" style="top:${y-24}px"><b>${pa.titre}</b><span>${pa.sous}</span></div>`;
      y += 90; last = lv.palier;
    }
    const x = W/2 + Math.sin(i * 1.2) * 92;
    pts.push([x, y]);
    const st = levelState(lv, i, list), isCur = i === curIdx && st === "open";
    const cls = [st, isCur ? "current" : "", lv.quiz ? "quiz" : "", lv.extra ? "extra" : ""].join(" ");
    let sub = "";
    if (lv.extra) sub = "Ajoutée par ton équipe";
    else if (st === "soon") sub = `🔓 le ${fmtShort(apptDate(lv) - 3*DAY)}`;
    else if (st === "paused") sub = "En pause";
    else if (lv.rdv) sub = `📅 ${fmtShort(apptDate(lv))}`;
    else if (lv.quiz && S.quiz[lv.id]) sub = `${S.quiz[lv.id].s}/${S.quiz[lv.id].t} du premier coup`;
    if (S.resume[lv.id] && !S.done.includes(lv.id)) sub = "⏸ À reprendre";
    const stars = S.stars[lv.id] ? `<span class="stars">${"⭐".repeat(S.stars[lv.id])}</span>` : "";
    html += `<button class="node ${cls}" style="left:${x}px;top:${y}px" data-lv="${lv.id}" data-st="${st}" aria-label="${esc(lv.titre)}">
        <span>${st==="locked"||st==="soon"?"🔒":st==="paused"?"⏸️":lv.em}</span>${st==="done"?`<span class="badge">✓</span>`:""}${lv.quiz?"":stars}</button>
      <div class="node-label" style="left:${x}px;top:${y + (isCur?52:46)}px">${esc(lv.titre)}${sub?`<small>${sub}</small>`:""}</div>`;
    if (isCur) html += `<div class="me-pin" style="left:${x + (x > W/2 ? -60 : 60)}px;top:${y+6}px">${ava(46)}</div>`;
    y += stepY;
  });
  for (let k = 0; k < Math.floor(y / 150); k++) html += `<span class="deco" style="top:${80 + k*150}px;${k%2===0?"left:-6px":"right:-6px"};animation-delay:${k*.7}s">${deco[k % deco.length]}</span>`;
  const pathOf = arr => arr.map(([x,yy], i) => i === 0 ? `M${x} ${yy}` : `C${arr[i-1][0]} ${arr[i-1][1]+stepY/2} ${x} ${yy-stepY/2} ${x} ${yy}`).join(" ");
  const doneUpTo = curIdx < 0 ? pts.length : curIdx + 1;
  return `<div class="map" style="width:${W}px;height:${y}px">
    <svg class="trail-svg" width="${W}" height="${y}" aria-hidden="true"><path class="trail" d="${pathOf(pts)}"/><path class="trail-done" d="${pathOf(pts.slice(0, doneUpTo))}"/></svg>${html}</div>`;
}
function bindParcours(){
  phone.querySelector("#defi").onclick = openDefi;
  phone.querySelector("#parentHero").onclick = () => openParentSummary();
  phone.querySelectorAll("[data-lv]").forEach(b => b.onclick = () => {
    const lv = getLevel(b.dataset.lv), st = b.dataset.st;
    if (st === "open" || st === "done") openLevel(lv.id);
    else if (st === "soon") toast(`Ce niveau s’ouvre 3 jours avant ton rendez-vous, le ${fmtDate(apptDate(lv) - 3*DAY)}.`);
    else if (st === "paused") openSheet(`<div style="text-align:center"><div style="font-size:52px">🧭</div><h2>Ton parcours a changé</h2>
      <p class="muted" style="margin:10px 0 18px">Ce niveau est en pause. Ton équipe va t’expliquer la suite. Tu peux noter tes questions en attendant.</p>
      <button class="btn primary block" id="pq">Noter une question</button></div>`, sh => sh.querySelector("#pq").onclick = () => { closeSheet(); openQuestionSheet(lv.titre); });
    else { b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); toast("Termine d’abord le niveau précédent."); }
  });
  const cur = phone.querySelector(".node.current");
  if (cur) setTimeout(() => cur.scrollIntoView({block:"center", behavior:"smooth"}), 350);
}

/* ---------- Défi du jour : un vrai QCM ---------- */
function openDefi(){
  const pool = P().defis, d = pool[Math.floor(today()/DAY) % pool.length], already = S.defi === dayKey(today());
  const order = shuffle(d.c.map((c,k) => k));
  openSheet(`<span class="chip p">⚡ Défi du jour</span><h2 style="margin:10px 0 6px">${esc(d.q)}</h2>
    ${order.map(k => `<button class="quiz-opt" data-k="${k}">${esc(d.c[k])}</button>`).join("")}<div id="df"></div>`, sh => {
    sh.querySelectorAll(".quiz-opt").forEach(b => b.onclick = () => {
      if (sh.querySelector("#df").innerHTML) return;
      const ok = +b.dataset.k === d.b;
      b.classList.add(ok ? "good" : "bad"); sh.querySelector(`[data-k="${d.b}"]`).classList.add("good");
      sh.querySelector("#df").innerHTML = `<div class="feedback ${ok?"ok":"no"}">${ok?"Bonne réponse !":"Pas tout à fait."} ${esc(d.e)}</div>
        <button class="btn primary block" style="margin-top:10px" id="dOk">${ok?"Super !":"J’ai compris"}</button>`;
      sh.querySelector("#dOk").onclick = () => {
        if (!already) { S.defi = dayKey(today()); markActivity(); addXP(ok ? 20 : 10); }
        closeSheet(); render(); if (!already) { confetti(30); toast(`🔥 Série gardée ! +${ok?20:10} XP`); }
      };
    });
  });
}
