/* =========================================================
   MINI-JEUX
   Chaque jeu reçoit (el, lv, done). done(étoiles 1 à 3) débloque « Continuer ».
   ========================================================= */
const GAMES = {};
function floatText(ar, x, y, txt, color){
  const f = document.createElement("div"); f.className = "float"; f.textContent = txt;
  f.style.left = x + "px"; f.style.top = y + "px"; f.style.color = color || "#fff";
  ar.appendChild(f); setTimeout(() => f.remove(), 900);
}
const starsFrom = (ratio) => ratio >= .9 ? 3 : ratio >= .6 ? 2 : 1;

/* ---------- 1. Le foie : jeu d’arcade « filtre le sang » + foie malade ---------- */
GAMES.foie = (el, lv, done) => {
  el.innerHTML = `<div class="game-title">Mission : filtre le sang 🩸</div>
    <p class="muted small">Le sang traverse ton foie. Touche les déchets 🦠 🧪 pour les filtrer. Laisse passer ce qui est utile 🍎 💧 ⚡.</p>
    <div class="hud"><span>⏱️ <b id="tm">20</b></span><span>🧹 <b id="sc">0</b></span><span>Sang propre <b id="pr">100</b>%</span></div>
    <div class="arena vessel" id="ar"></div>
    <button class="btn go block" style="margin-top:12px" id="go">▶ Jouer</button>
    <div id="p2" hidden>
      <h3 style="margin-top:16px">Et quand le foie est malade ?</h3>
      <p class="small muted">Baisse la santé du foie pour voir ce qui ralentit.</p>
      <input type="range" min="15" max="100" value="100" id="hp" aria-label="Santé du foie">
      ${[["f","🧹 Filtrer"],["s","🔋 Stocker"],["m","🏭 Fabriquer"]].map(([k,t]) => `<div class="meter"><span>${t}</span><div class="bar"><i data-m="${k}" style="width:100%"></i></div></div>`).join("")}
      <div class="effects" id="fx"></div>
      <div class="info" id="fend" hidden>Quand le foie ne peut plus faire son travail, même avec des médicaments, l’équipe peut proposer une greffe 🫶</div>
    </div>`;
  const ar = el.querySelector("#ar"), BAD = ["🦠","🧪","🦠"], GOOD = ["🍎","💧","⚡"];
  let time = 20, score = 0, clean = 100, spawn = 0, items = [], hitsGood = 0, total = 0;
  el.querySelector("#go").onclick = function(){
    this.remove();
    const W = ar.clientWidth, H = ar.clientHeight;
    loop(dt => {
      time -= dt; spawn -= dt;
      if (spawn <= 0) {
        spawn = Math.max(.32, .6 - (20 - time) * .012);
        const bad = Math.random() < .62; if (bad) total++;
        const o = document.createElement("button"); o.className = "obj"; o.textContent = bad ? BAD[Math.floor(Math.random()*3)] : GOOD[Math.floor(Math.random()*3)];
        const it = {el:o, x:-44, y:10 + Math.random()*(H-60), v:90 + Math.random()*70 + (20-time)*4, bad};
        o.style.transform = `translate(${it.x}px,${it.y}px)`;
        o.onpointerdown = e => {
          e.preventDefault(); if (it.dead) return; it.dead = true; o.remove();
          if (it.bad) { score++; floatText(ar, it.x, it.y, "+1", "#FFD23F"); }
          else { clean = Math.max(0, clean - 4); hitsGood++; floatText(ar, it.x, it.y, "Utile !", "#fff"); }
        };
        ar.appendChild(o); items.push(it);
      }
      items.forEach(it => {
        if (it.dead) return; it.x += it.v * dt; it.el.style.transform = `translate(${it.x}px,${it.y}px)`;
        if (it.x > W) { it.dead = true; it.el.remove(); if (it.bad) clean = Math.max(0, clean - 5); }
      });
      items = items.filter(i => !i.dead);
      el.querySelector("#tm").textContent = Math.max(0, Math.ceil(time));
      el.querySelector("#sc").textContent = score; el.querySelector("#pr").textContent = clean;
      if (time <= 0) {
        items.forEach(i => i.el.remove());
        ar.innerHTML = `<div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center;color:#fff;padding:16px" class="on-grad">
          <div><div style="font-size:50px">🧹</div><h2>${score} déchets filtrés !</h2><p style="font-weight:800">Ton foie fait ça toute la journée, sans pause.</p></div></div>`;
        flow && (flow.stars = starsFrom(clean / 100));
        el.querySelector("#p2").hidden = false;
        return false;
      }
    });
  };
  const E = [[80,"😴 Fatigue"],[65,"🤚 Démangeaisons"],[50,"🟡 Peau et yeux jaunes"],[40,"🟣 Bleus faciles"],[30,"🎈 Ventre gonflé"]];
  el.querySelector("#hp").oninput = e => {
    const v = +e.target.value;
    el.querySelectorAll("[data-m]").forEach(i => { i.style.width = v + "%"; i.style.background = v < 50 ? "var(--rouge)" : "var(--vert)"; });
    el.querySelector("#fx").innerHTML = E.filter(([s]) => v < s).map(([,n]) => `<span class="chip rouge">${n}</span>`).join("");
    if (v <= 45) { el.querySelector("#fend").hidden = false; done(); }
  };
};

/* ---------- 2. Jeu de mémoire : trouve les paires de l’équipe ---------- */
GAMES.memory = (el, lv, done) => {
  const deck = shuffle([...EQUIPE, ...EQUIPE]);
  el.innerHTML = `<div class="game-title">Memory de ton équipe 🃏</div>
    <p class="muted small">Retourne 2 cartes. Si elles sont pareilles, tu gagnes la paire. Sinon, elles se retournent.</p>
    <div class="hud"><span>🔁 Coups <b id="mv">0</b></span><span>✅ Paires <b id="pr">0</b>/${EQUIPE.length}</span></div>
    <div class="mem">${deck.map((c,i) => `<button class="mcard" data-i="${i}" aria-label="Carte"><div class="in"><div class="f">?</div><div class="b"><span>${c.em}</span><small>${c.t}</small></div></div></button>`).join("")}</div>
    <div class="info" id="mi">💡 Chaque paire trouvée t’explique qui fait quoi.</div>`;
  let open = [], lock = false, moves = 0, pairs = 0;
  el.querySelectorAll(".mcard").forEach(b => b.onclick = () => {
    if (lock || b.classList.contains("flip")) return;
    b.classList.add("flip"); open.push(b);
    if (open.length < 2) return;
    moves++; el.querySelector("#mv").textContent = moves;
    const [a, c] = open, ca = deck[+a.dataset.i], cc = deck[+c.dataset.i];
    if (ca.id === cc.id) {
      open = []; pairs++; el.querySelector("#pr").textContent = pairs;
      timers.push(setTimeout(() => { a.classList.add("ok"); c.classList.add("ok"); }, 300));
      el.querySelector("#mi").innerHTML = `<b>${ca.em} ${ca.t}</b><br>${ca.d}`;
      if (!S.cartes.includes(ca.id)) { S.cartes.push(ca.id); save(); }
      if (pairs === EQUIPE.length) { confetti(40); toast(`Toutes les paires en ${moves} coups !`); done(moves <= 12 ? 3 : moves <= 18 ? 2 : 1); }
    } else {
      lock = true;
      timers.push(setTimeout(() => { a.classList.remove("flip"); c.classList.remove("flip"); open = []; lock = false; }, 850));
    }
  });
};

/* ---------- 3. Attrape-les : le sac qui attrape les bons objets ---------- */
GAMES.catch = (el, lv, done) => {
  const g = lv.jeu;
  el.innerHTML = `<div class="game-title">${esc(g.titre)} 🎒</div><p class="muted small">${esc(g.consigne)}</p>
    <div class="hud"><span>⭐ <b id="sc">0</b></span><span id="msg" style="font-size:13px;text-align:right"></span></div>
    <div class="arena sky" id="ar"><div class="bag" id="bag">🎒</div></div>
    <div class="ctrl"><button class="btn" id="l" aria-label="Gauche">◀</button><button class="btn" id="r" aria-label="Droite">▶</button></div>
    <button class="btn go block" style="margin-top:12px" id="go">▶ Jouer</button><div id="res"></div>`;
  const ar = el.querySelector("#ar"), bag = el.querySelector("#bag"), msg = el.querySelector("#msg");
  let W, H, bx, dir = 0, score = 0, caught = new Set(), wrong = new Set();
  const setBag = () => { bx = Math.max(24, Math.min(W - 24, bx)); bag.style.left = bx + "px"; };
  ar.onpointermove = e => { if (W == null) return; const r = ar.getBoundingClientRect(); bx = (e.clientX - r.left) * ar.offsetWidth / r.width; setBag(); };
  ar.onpointerdown = ar.onpointermove;
  [["#l",-1],["#r",1]].forEach(([s,d]) => { const b = el.querySelector(s); b.onpointerdown = () => dir = d; b.onpointerup = b.onpointerleave = () => dir = 0; });
  el.querySelector("#go").onclick = function(){
    this.remove(); W = ar.clientWidth; H = ar.clientHeight; bx = W/2; setBag();
    const queue = shuffle([...g.items, ...g.items]); let spawn = 0, live = [];
    loop(dt => {
      bx += dir * 260 * dt; setBag();
      spawn -= dt;
      if (spawn <= 0 && queue.length) {
        spawn = 1.05; const it = queue.pop();
        const o = document.createElement("div"); o.className = "obj"; o.innerHTML = `${it.e}<small>${esc(it.t)}</small>`;
        ar.appendChild(o); live.push({el:o, it, x:30 + Math.random()*(W-60), y:-50, v:115 + Math.random()*40});
      }
      live.forEach(o => {
        o.y += o.v * dt; o.el.style.transform = `translate(${o.x - 30}px,${o.y}px)`;
        if (!o.dead && o.y > H - 95 && o.y < H - 40 && Math.abs(o.x - bx) < 46) {
          o.dead = true; o.el.remove();
          if (o.it.ok) { score += 10; caught.add(o.it.t); floatText(ar, o.x - 20, H - 120, "+10", "#2BD47D"); msg.textContent = "✓ " + o.it.t; }
          else { score = Math.max(0, score - 10); wrong.add(o.it.t); floatText(ar, o.x - 20, H - 120, "−10", "#FF4D5E"); msg.textContent = "✗ " + o.it.why; bag.classList.remove("shake"); void bag.offsetWidth; bag.classList.add("shake"); }
        }
        if (!o.dead && o.y > H) { o.dead = true; o.el.remove(); }
      });
      live = live.filter(o => !o.dead);
      el.querySelector("#sc").textContent = score;
      if (!queue.length && !live.length) {
        const goodTotal = g.items.filter(i => i.ok).length, ratio = (caught.size - wrong.size) / goodTotal;
        el.querySelector("#res").innerHTML = `<div class="feedback ${ratio>=.6?"ok":"no"}">Score : ${score} ! Voici ce qu’il fallait retenir :</div>
          <div class="result-list">${g.items.map(i => `<div>${i.ok?"✅":"❌"} ${i.e} <b>${esc(i.t)}</b><span class="why">${esc(i.why)}</span></div>`).join("")}</div>`;
        done(starsFrom(Math.max(0, ratio)));
        return false;
      }
    });
  };
};

/* ---------- 4. Scène cachée : trouve les déclencheurs dans la chambre ---------- */
GAMES.scene = (el, lv, done) => {
  const g = lv.jeu, goods = g.items.filter(i => i.ok).length;
  const spots = shuffle([[10,8],[40,6],[70,10],[18,32],[52,30],[80,34],[8,66],[34,70],[60,68],[84,72]]);
  el.innerHTML = `<div class="game-title">${esc(g.titre)} 🔍</div><p class="muted small">${esc(g.consigne)}</p>
    <div class="hud"><span>🔎 Trouvés <b id="fd">0</b>/${goods}</span><span>❌ Erreurs <b id="er">0</b></span></div>
    <div class="arena room" id="ar">
      <div style="position:absolute;left:6%;top:4%;width:30%;height:28%;background:#9AD7FF;border:3px solid #1B1534;border-radius:8px"></div>
      <div style="position:absolute;right:4%;bottom:6%;width:44%;height:22%;background:#FF8FA3;border:3px solid #1B1534;border-radius:12px"></div>
      ${g.items.map((it,i) => `<button class="obj" data-i="${i}" style="left:${spots[i][0]}%;top:${spots[i][1]}%;font-size:38px">${it.e}</button>`).join("")}
    </div><div id="fb"></div>`;
  let found = 0, err = 0;
  el.querySelectorAll("[data-i]").forEach(b => b.onclick = () => {
    const it = g.items[+b.dataset.i]; if (b.dataset.done) return;
    if (it.ok) {
      b.dataset.done = 1; found++; b.style.filter = "drop-shadow(0 0 0 #2BD47D)"; b.innerHTML = `${it.e}<small style="background:#2BD47D;color:#fff">${esc(it.t)}</small>`;
      el.querySelector("#fd").textContent = found;
      el.querySelector("#fb").innerHTML = `<div class="feedback ok">✓ ${esc(it.t)} : ${esc(it.why)}</div>`;
      if (found === goods) { confetti(30); done(err === 0 ? 3 : err <= 2 ? 2 : 1); }
    } else {
      err++; el.querySelector("#er").textContent = err; b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
      el.querySelector("#fb").innerHTML = `<div class="feedback no">${it.e} ${esc(it.t)} : pas un déclencheur.</div>`;
    }
  });
};

/* ---------- 5. Swipe : glisse la carte (gauche / droite / haut). Les erreurs reviennent à la fin ---------- */
GAMES.swipe = (el, lv, done) => {
  const g = lv.jeu, queue = shuffle(g.items), total = queue.length, missed = new Set(); let right = 0;
  const pos = ["left:4px;top:4px","right:4px;top:4px","left:50%;transform:translateX(-50%);bottom:4px"];
  const show = () => {
    if (!queue.length) {
      const first = total - missed.size;
      el.innerHTML = `<div class="game-title">Terminé !</div><div class="feedback ${missed.size?"no":"ok"}">${first}/${total} du premier coup.${missed.size?" Les cartes ratées sont revenues jusqu’à ce que tu les réussisses : bravo de ne pas avoir lâché !":""}</div>`;
      return done(starsFrom(first / total));
    }
    const it = queue[0], again = missed.has(it.t);
    el.innerHTML = `<div class="game-title">${esc(g.consigne)}</div>
      <div class="hud"><span>Réussies <b>${right}</b>/${total}</span>${again?`<span class="combo">↻ Deuxième chance</span>`:`<span>❤️ ${Math.max(0,3-missed.size)}</span>`}</div>
      <div class="swipe-zone">${g.zones.map((z,k) => `<span class="swipe-lbl" style="background:${z.c};${pos[k]}">${z.t}</span>`).join("")}
        <div class="swipe-card" id="sc">${esc(it.t)}</div></div>
      <div class="zones" style="grid-template-columns:repeat(${g.zones.length},1fr)">${g.zones.map(z => `<button class="zone" style="background:${z.c}" data-z="${z.k}">${z.t.replace(/[⬅➡⬆]/g,"").trim()}</button>`).join("")}</div><div id="fb"></div>`;
    const card = el.querySelector("#sc"); let sx, sy, dx = 0, dy = 0, drag = false, answered = false;
    const answer = (z, fly) => {
      if (answered) return; answered = true;
      const ok = z === it.z; queue.shift();
      if (ok) right++; else { missed.add(it.t); queue.push(it); }
      card.style.transition = "transform .3s, opacity .3s"; card.style.transform = fly; card.style.opacity = 0;
      el.querySelector("#fb").innerHTML = `<div class="feedback ${ok?"ok":"no"}">${ok?"Oui !":"Pas tout à fait."} ${esc(it.why)}${ok?"":" Cette carte reviendra à la fin."}</div><button class="btn primary block" style="margin-top:10px" id="nx">Suivant</button>`;
      el.querySelector("#nx").onclick = show;
    };
    const flyFor = k => k === 0 ? "translate(-140%,0) rotate(-25deg)" : k === 1 ? "translate(140%,0) rotate(25deg)" : "translate(0,-140%)";
    card.onpointerdown = e => { drag = true; sx = e.clientX; sy = e.clientY; card.setPointerCapture(e.pointerId); card.style.transition = "none"; };
    card.onpointermove = e => { if (!drag) return; dx = e.clientX - sx; dy = e.clientY - sy; card.style.transform = `translate(${dx}px,${dy}px) rotate(${dx/12}deg)`; };
    card.onpointerup = () => {
      drag = false;
      if (dx < -60) answer(g.zones[0].k, flyFor(0));
      else if (dx > 60) answer(g.zones[1].k, flyFor(1));
      else if (dy < -60 && g.zones[2]) answer(g.zones[2].k, flyFor(2));
      else { card.style.transition = "transform .2s"; card.style.transform = ""; }
      dx = dy = 0;
    };
    el.querySelectorAll("[data-z]").forEach(b => b.onclick = () => { const k = g.zones.findIndex(z => z.k === b.dataset.z); answer(b.dataset.z, flyFor(k)); });
  };
  show();
};

/* ---------- 6. Défense : les doses d’anti-rejet chargent le bouclier ---------- */
GAMES.defense = (el, lv, done) => {
  el.innerHTML = `<div class="game-title">Protège ton nouveau foie 🛡️</div>
    <p class="muted small">Ton système immunitaire 👾 attaque. Touche chaque dose 💊 avant qu’elle disparaisse : elle recharge ton bouclier.</p>
    <div class="hud"><span id="day">Lundi</span><span>🛡️ <b id="sh">60</b></span><span>🫶 <b id="hp">100</b></span></div>
    <div class="arena body" id="ar"><div class="shield-ring" id="ring"></div><div class="core">🫶</div><div id="tip" class="on-grad" style="position:absolute;left:8px;right:8px;bottom:8px;text-align:center;font-weight:900;font-size:14px"></div></div>
    <button class="btn go block" style="margin-top:12px" id="go">▶ Jouer (1 semaine)</button><div id="res"></div>`;
  const ar = el.querySelector("#ar"), ring = el.querySelector("#ring"), tip = el.querySelector("#tip");
  const days = ["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"];
  let shield = 60, hp = 100, t = 0, aSpawn = 1, pSpawn = .6, foes = [], pills = [], taken = 0, offered = 0;
  const upd = () => {
    const s = 70 + shield * .9; ring.style.width = ring.style.height = s + "px"; ring.style.opacity = shield > 5 ? .35 + shield/150 : 0;
    el.querySelector("#sh").textContent = Math.round(shield); el.querySelector("#hp").textContent = Math.round(hp);
  };
  upd();
  el.querySelector("#go").onclick = function(){
    this.remove(); const W = ar.clientWidth, H = ar.clientHeight, cx = W/2, cy = H/2;
    loop(dt => {
      t += dt; const d = Math.min(6, Math.floor(t / 4.3));
      el.querySelector("#day").textContent = days[d];
      tip.textContent = (d === 2 || d === 5) ? "Tu te sens super bien… dose quand même !" : "";
      aSpawn -= dt; pSpawn -= dt;
      if (aSpawn <= 0) {
        aSpawn = Math.max(.55, 1.1 - t * .015); const ang = Math.random() * Math.PI * 2, r = Math.max(W,H) * .65;
        const o = document.createElement("div"); o.className = "obj"; o.textContent = "👾"; o.style.fontSize = "28px"; ar.appendChild(o);
        foes.push({el:o, x:cx + Math.cos(ang)*r, y:cy + Math.sin(ang)*r, v:55 + Math.random()*25});
      }
      if (pSpawn <= 0) {
        pSpawn = 2.6; offered++;
        const o = document.createElement("button"); o.className = "obj"; o.textContent = "💊"; o.style.fontSize = "40px"; o.setAttribute("aria-label","Prendre la dose");
        const p = {el:o, x:20 + Math.random()*(W-80), y:16 + Math.random()*(H-90), life:2.1};
        o.style.transform = `translate(${p.x}px,${p.y}px)`;
        o.onpointerdown = e => { e.preventDefault(); if (p.dead) return; p.dead = true; o.remove(); taken++; shield = Math.min(100, shield + 35); floatText(ar, p.x, p.y, "+35 🛡️", "#2BD47D"); upd(); };
        ar.appendChild(o); pills.push(p);
      }
      pills.forEach(p => { if (p.dead) return; p.life -= dt; p.el.style.opacity = Math.min(1, p.life); if (p.life <= 0) { p.dead = true; p.el.remove(); floatText(ar, p.x, p.y, "Dose oubliée", "#FF4D5E"); } });
      pills = pills.filter(p => !p.dead);
      foes.forEach(f => {
        const dx = cx - f.x, dy = cy - f.y, dist = Math.hypot(dx, dy);
        f.x += dx / dist * f.v * dt; f.y += dy / dist * f.v * dt;
        f.el.style.transform = `translate(${f.x - 14}px,${f.y - 16}px)`;
        const edge = 35 + shield * .45;
        if (dist < Math.max(38, edge) && !f.dead) {
          f.dead = true; f.el.remove();
          if (shield >= 12) { shield -= 12; floatText(ar, f.x, f.y, "Bloqué !", "#fff"); }
          else { hp = Math.max(0, hp - 15); floatText(ar, f.x, f.y, "−15 🫶", "#FF4D5E"); }
          upd();
        }
      });
      foes = foes.filter(f => !f.dead);
      shield = Math.max(0, shield - dt * 2.5); upd();
      if (t >= 30 || hp <= 0) {
        foes.forEach(f => f.el.remove()); pills.forEach(p => p.el.remove()); tip.textContent = "";
        const win = hp >= 55;
        el.querySelector("#res").innerHTML = `<div class="feedback ${win?"ok":"no"}">${win
          ? `Bravo ! ${taken}/${offered} doses prises. Ton nouveau foie est protégé : chaque dose garde la porte fermée.`
          : `${taken}/${offered} doses prises : la protection a faibli. Dans la vraie vie, si tu oublies une dose, appelle ton équipe ou ton pharmacien.`}</div>`;
        done(win ? starsFrom(taken / Math.max(1, offered)) : 1);
        return false;
      }
    });
  };
};

/* ---------- 7. Horloge : prends tes doses au bon moment de la journée ---------- */
GAMES.clock = (el, lv, done) => {
  const meds = (lv.jeu && lv.jeu.meds) || [{n:"Anti-rejet", e:"🛡️", h:8},{n:"Vitamine D (au dîner)", e:"☀️", h:12},{n:"Anti-rejet", e:"🛡️", h:20}];
  const evs = [{h:8.6,e:"🏫",t:"École"},{h:15.8,e:"⚽",t:"Sport"},{h:18,e:"🍝",t:"Souper"}];
  const X = h => (h - 6) / 16 * 100;
  el.innerHTML = `<div class="game-title">Ta journée en accéléré ⏰</div>
    <p class="muted small">La journée défile vite ! Quand l’alarme sonne, touche le gros bouton pour prendre ta dose à temps. Exemple fictif : ton vrai horaire vient de ton équipe.</p>
    <div class="clock" id="ck">06:00</div>
    <div class="timeline" id="tl">${meds.map(m => `<div class="win" style="left:${X(m.h-.75)}%;width:${X(m.h+.75)-X(m.h-.75)}%"></div>`).join("")}
      ${[...meds.map(m => ({h:m.h,e:"💊",t:`${m.h} h`})), ...evs].map(v => `<div class="ev" style="left:${X(v.h)}%">${v.e}<small>${v.t}</small></div>`).join("")}<div class="now" id="now"></div></div>
    <div id="alarm" class="small" style="text-align:center;min-height:22px;font-weight:900"></div>
    <button class="btn accent bigtap" id="tap" disabled>💊 Prendre ma dose</button>
    <div class="result-list" id="ml">${meds.map((m,i) => `<div data-m="${i}">${m.e} ${m.n}, ${m.h} h : <b>à venir</b></div>`).join("")}</div>
    <button class="btn go block" style="margin-top:12px" id="go">▶ Lancer la journée</button>`;
  const state = meds.map(() => "à venir"); let h = 6, misses = 0;
  const setM = (i, s, c) => { state[i] = s; el.querySelector(`[data-m="${i}"]`).innerHTML = `${meds[i].e} ${meds[i].n}, ${meds[i].h} h : <b style="color:${c}">${s}</b>`; };
  el.querySelector("#tap").onclick = () => {
    const i = meds.findIndex((m,k) => state[k] === "à venir" && Math.abs(h - m.h) <= .75);
    if (i >= 0) { setM(i, "prise ✓", "var(--vert-d)"); toast("Dose prise à temps 💪"); }
    else { misses++; toast("Pas maintenant : attends l’alarme ⏰"); }
  };
  el.querySelector("#go").onclick = function(){
    this.remove(); el.querySelector("#tap").disabled = false;
    loop(dt => {
      h += dt * 16 / 26;
      const hh = Math.floor(h), mm = Math.floor((h - hh) * 60);
      el.querySelector("#ck").textContent = `${String(hh).padStart(2,"0")}:${String(mm).padStart(2,"0")}`;
      el.querySelector("#now").style.left = X(h) + "%";
      const active = meds.findIndex((m,k) => state[k] === "à venir" && Math.abs(h - m.h) <= .75);
      el.querySelector("#alarm").textContent = active >= 0 ? `⏰ Alarme : ${meds[active].n} !` : "";
      el.querySelector("#tap").classList.toggle("ring", active >= 0);
      meds.forEach((m,k) => { if (state[k] === "à venir" && h > m.h + .75) setM(k, "oubliée ✗", "var(--rouge)"); });
      if (h >= 22) {
        const ok = state.filter(s => s.startsWith("prise")).length;
        el.querySelector("#alarm").innerHTML = `<div class="feedback ${ok===meds.length?"ok":"no"}">${ok}/${meds.length} doses à temps. Astuce : mets des alarmes sur ton téléphone, c’est ce que font plein de jeunes greffés.</div>`;
        el.querySelector("#tap").disabled = true; el.querySelector("#tap").classList.remove("ring");
        done(ok === meds.length ? (misses ? 2 : 3) : 1);
        return false;
      }
    });
  };
};

/* ---------- 8. Assiette : garde ta glycémie dans la cible ---------- */
GAMES.assiette = (el, lv, done) => {
  const FOODS = [{n:"Jus",e:"🧃",g:25,r:1},{n:"Pâtes",e:"🍝",g:45,r:0},{n:"Pain",e:"🍞",g:15,r:0},{n:"Pomme",e:"🍎",g:20,r:.5},
                 {n:"Poulet",e:"🍗",g:0,r:0},{n:"Brocoli",e:"🥦",g:4,r:0},{n:"Fromage",e:"🧀",g:0,r:0},{n:"Biscuit",e:"🍪",g:20,r:1}];
  const sel = new Set(); let insulin = false, tried = false;
  el.innerHTML = `<div class="game-title">Compose ton assiette 🍽️</div>
    <p class="muted small">Objectif : 3 aliments ou plus, puis ajoute l’insuline et garde la courbe dans la zone verte pour 3 étoiles.</p>
    <div class="foods">${FOODS.map((f,i) => `<button class="food" data-i="${i}"><span>${f.e}</span>${f.n}<span style="font-size:11px">${f.g} g</span></button>`).join("")}</div>
    <div class="curve"><svg viewBox="0 0 300 140" width="100%" id="cv"></svg>
      <div class="row between small"><span id="gl">Glucides : 0 g</span><button class="btn sm" id="ins">💉 Insuline</button></div></div>
    <div id="st" style="text-align:center;font-size:30px;min-height:40px;margin-top:6px"></div>
    <p class="tiny muted">Simulation simplifiée pour comprendre. Ne sert jamais à calculer une vraie dose.</p>`;
  const draw = () => {
    const pts = []; let carbs = 0; sel.forEach(i => carbs += FOODS[i].g);
    for (let m = 0; m <= 180; m += 6) {
      let v = 6;
      sel.forEach(i => { const f = FOODS[i]; v += f.r * f.g * .13 * Math.exp(-Math.pow((m-30)/25,2)) + (1-f.r) * f.g * .08 * Math.exp(-Math.pow((m-80)/45,2)); });
      if (insulin) v -= carbs * .075 * Math.exp(-Math.pow((m-65)/45,2));
      pts.push([m, Math.max(2.5, Math.min(20, v))]);
    }
    const X = m => 20 + m/180*270, Y = v => 130 - (v-2)/18*120, max = Math.max(...pts.map(p => p[1])), min = Math.min(...pts.map(p => p[1]));
    el.querySelector("#cv").innerHTML = `<rect x="20" y="${Y(10)}" width="270" height="${Y(4)-Y(10)}" fill="rgba(43,212,125,.25)"/>
      <text x="24" y="${Y(10)+12}" font-size="10" font-weight="800" fill="var(--ink-2)">Cible (exemple)</text>
      <polyline fill="none" stroke="${max>10||min<4?"#FF4D5E":"#2BD47D"}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" points="${pts.map(([m,v]) => X(m)+","+Y(v)).join(" ")}"/>
      <text x="20" y="139" font-size="10" fill="var(--ink-2)">0 h</text><text x="270" y="139" font-size="10" fill="var(--ink-2)">3 h</text>`;
    el.querySelector("#gl").textContent = `Glucides : ${carbs} g, pic : ${max.toFixed(1)}`;
    if (sel.size >= 3 && tried) {
      const s = insulin && max <= 10 && min >= 4 ? 3 : insulin ? 2 : 1;
      el.querySelector("#st").textContent = "⭐".repeat(s) + "☆".repeat(3-s);
      done(s);
    }
  };
  el.querySelectorAll(".food").forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    if (sel.has(i)) sel.delete(i); else if (sel.size < 4) sel.add(i); else return toast("Maximum 4 aliments.");
    b.classList.toggle("sel", sel.has(i)); draw();
  });
  el.querySelector("#ins").onclick = function(){
    insulin = !insulin; tried = true; this.textContent = insulin ? "💉 Insuline : oui" : "💉 Insuline"; this.classList.toggle("accent", insulin); draw();
    if (insulin) toast("L’insuline fait entrer le sucre dans les cellules 🔑");
  };
  draw();
};

/* ---------- 9. Course contre la montre : remets les étapes dans l’ordre ---------- */
GAMES.ordre = (el, lv, done) => {
  const steps = lv.jeu.steps;
  const start = () => {
    let n = 0, lives = 3, time = 30, over = false;
    el.innerHTML = `<div class="game-title">Course contre la montre ⏱️</div><p class="muted small">${esc(lv.jeu.consigne)}</p>
      <div class="hud"><span id="lv">❤️❤️❤️</span><span>⏱️ <b id="tm">30</b></span></div>
      <div class="timer"><i id="tb" style="width:100%"></i></div>
      <div class="order-list" id="ol"></div>
      <div class="items">${shuffle(steps.map((s,i) => [s,i])).map(([s,i]) => `<button class="item" data-i="${i}">${esc(s)}</button>`).join("")}</div><div id="fb"></div>`;
    const fail = why => {
      over = true;
      el.querySelector("#fb").innerHTML = `<div class="feedback no">${why}</div><button class="btn accent block" style="margin-top:10px" id="rt">↻ Réessayer</button>`;
      el.querySelector("#rt").onclick = () => { clearTimers(); start(); };
    };
    loop(dt => {
      if (over) return false;
      time -= dt; el.querySelector("#tm").textContent = Math.max(0, Math.ceil(time)); el.querySelector("#tb").style.width = Math.max(0, time/30*100) + "%";
      if (time <= 0) { fail("⏰ Temps écoulé !"); return false; }
    });
    el.querySelectorAll(".item").forEach(b => b.onclick = () => {
      if (over) return;
      if (+b.dataset.i === n) {
        el.querySelector("#ol").insertAdjacentHTML("beforeend", `<div>${n+1}. ${esc(steps[n])}</div>`); b.remove(); n++;
        if (n === steps.length) { over = true; confetti(30); el.querySelector("#fb").innerHTML = `<div class="feedback ok">Parfait, en ${Math.round(30 - time)} secondes !</div>`; done(lives === 3 ? 3 : lives === 2 ? 2 : 1); }
      } else {
        lives--; el.querySelector("#lv").textContent = "❤️".repeat(lives) + "🖤".repeat(3 - lives);
        b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
        if (lives <= 0) fail("Plus de vies ! Relis bien l’ordre et recommence.");
      }
    });
  };
  start();
};

/* ---------- 10. Inhalateur : jeu de rythme (agiter, expirer, inspirer lentement, retenir) ---------- */
GAMES.inhaler = (el, lv, done) => {
  el.innerHTML = `<div class="game-title">Le bon geste 🎯</div>
    <div class="hud"><span id="stp">1. Agite la pompe</span><span id="tries">Essai 1</span></div>
    <span class="inhaler" id="inh">🫁</span>
    <div class="gauge"><i id="gg" style="width:0%"></i><span id="gt"></span></div>
    <p class="small" id="hint" style="text-align:center;margin:10px 0;font-weight:800">Touche vite 6 fois pour bien agiter la pompe !</p>
    <button class="btn accent holdbtn" id="hb">🫨 Agiter</button><div id="fb"></div>`;
  const hb = el.querySelector("#hb"), gg = el.querySelector("#gg"), gt = el.querySelector("#gt"), hint = el.querySelector("#hint"), stp = el.querySelector("#stp"), inh = el.querySelector("#inh");
  let phase = "shake", shakes = 0, holding = false, fill = 0, held = 0, tries = 1;
  const setPhase = p => {
    phase = p; fill = 0; held = 0; gg.style.width = "0%"; gt.textContent = "";
    if (p === "exhale") { stp.textContent = "2. Expire doucement"; hint.textContent = "Vide tes poumons… touche quand c’est fait."; hb.textContent = "😮‍💨 J’ai expiré"; inh.textContent = "💨"; }
    if (p === "inhale") { stp.textContent = "3. Appuie et inspire LENTEMENT"; hint.textContent = "Garde le doigt appuyé : la jauge doit monter tranquillement. Ne lâche pas !"; hb.textContent = "👇 Maintiens appuyé"; inh.textContent = "🫁"; }
    if (p === "hold") { stp.textContent = "4. Retiens ton souffle"; hint.textContent = "Continue d’appuyer : retiens ton souffle 10 secondes !"; inh.textContent = "🤐"; }
  };
  const fail = msg => { tries++; el.querySelector("#tries").textContent = "Essai " + tries; toast(msg); setPhase("inhale"); };
  hb.onclick = () => {
    if (phase === "shake") {
      shakes++; inh.style.transform = `rotate(${shakes % 2 ? -18 : 18}deg)`; gg.style.width = shakes/6*100 + "%";
      if (shakes >= 6) { inh.style.transform = ""; setPhase("exhale"); }
    } else if (phase === "exhale") {
      hb.disabled = true; inh.style.transform = "scale(.7)";
      timers.push(setTimeout(() => { inh.style.transform = ""; hb.disabled = false; setPhase("inhale"); }, 1500));
    }
  };
  hb.onpointerdown = e => { if (phase === "inhale" || phase === "hold") { e.preventDefault(); holding = true; } };
  const release = () => {
    if (!holding) return; holding = false;
    if (phase === "inhale" && fill < 100) fail("Trop court : inspire lentement jusqu’au bout.");
    else if (phase === "hold" && held < 10) fail(`Tu as retenu ${Math.floor(held)} s. Il faut environ 10 s pour que le médicament se dépose !`);
  };
  hb.onpointerup = release; hb.onpointerleave = release; hb.onpointercancel = release;
  loop(dt => {
    if (!holding) return;
    if (phase === "inhale") {
      fill += dt * 25; gg.style.width = Math.min(100, fill) + "%"; gt.textContent = "Inspire…"; inh.style.transform = `scale(${1 + fill/300})`;
      if (fill >= 100) { setPhase("hold"); holding = true; }
    } else if (phase === "hold") {
      held += dt; gg.style.width = Math.min(100, held*10) + "%"; gt.textContent = `${Math.max(0, 10 - Math.floor(held))} s`;
      if (held >= 10) {
        holding = false; phase = "done"; inh.textContent = "🌟"; inh.style.transform = "";
        hb.disabled = true; hb.textContent = "✓ Réussi"; stp.textContent = "Bravo !";
        el.querySelector("#fb").innerHTML = `<div class="feedback ok">Parfait ! Agiter, expirer, inspirer lentement, retenir 10 secondes : le médicament va jusqu’au fond des poumons.</div>`;
        confetti(30); done(tries === 1 ? 3 : tries <= 3 ? 2 : 1);
      }
    }
  });
};

/* ---------- 11. Voir / entendre / sentir ---------- */
GAMES.sens = (el, lv, done) => {
  const seen = new Set(["voir"]), Tt = {voir:"👀 Voir", entendre:"👂 Entendre", sentir:"✋ Sentir"};
  const show = k => { el.querySelector("#sl").innerHTML = lv.sens[k].map(x => `<li>${esc(x)}</li>`).join(""); el.querySelectorAll(".tabs button").forEach(b => b.classList.toggle("on", b.dataset.k === k)); };
  el.innerHTML = `<div class="game-title">Ce que tu vas vivre 👀</div><p class="muted small">Explore les trois onglets pour savoir à quoi t’attendre.</p>
    <div class="tabs">${Object.entries(Tt).map(([k,t]) => `<button data-k="${k}">${t}</button>`).join("")}</div><ul class="sense-list" id="sl"></ul>`;
  el.querySelectorAll(".tabs button").forEach(b => b.onclick = () => { seen.add(b.dataset.k); show(b.dataset.k); if (seen.size === 3) done(3); });
  show("voir");
};

/* ---------- 12. Pictos : communiquer sans parler aux soins intensifs ---------- */
GAMES.pictos = (el, lv, done) => {
  const P6 = [["mal","😣","J’ai mal"],["froid","🥶","J’ai froid"],["parents","👨‍👩‍👧","Mes parents"],["dormir","😴","Je veux dormir"],["peur","😨","J’ai peur"],["ok","👍","Ça va"]];
  const needs = shuffle([
    {t:"Ton ventre te fait mal.", k:"mal"},{t:"Tu grelottes sous ta couverture.", k:"froid"},
    {t:"Tu te réveilles et tu cherches ta mère.", k:"parents"},{t:"Les alarmes t’inquiètent.", k:"peur"},
    {t:"L’infirmière te demande si tout va bien, et c’est le cas !", k:"ok"},{t:"Tu es épuisé·e et tu veux qu’on éteigne la lumière.", k:"dormir"}]);
  let i = 0, score = 0, t = 0, ans = false;
  el.innerHTML = `<div class="game-title">Parle sans parler 🤫</div>
    <p class="muted small">Avec le tube pour respirer, tu ne peux pas parler. Montre vite la bonne image à l’infirmière !</p>
    <div class="hud"><span>Situation <b id="pi">1</b>/${needs.length}</span><span>⭐ <b id="ps">0</b></span></div>
    <div class="timer"><i id="pt" style="width:100%"></i></div>
    <div class="tri-card" id="pn"></div>
    <div class="picto-grid">${P6.map(([k,e,l]) => `<button class="picto" data-k="${k}"><span>${e}</span>${l}</button>`).join("")}</div><div id="pf"></div>`;
  const show = () => {
    if (i >= needs.length) {
      el.querySelector("#pf").innerHTML = `<div class="feedback ${score>=4?"ok":"no"}">${score}/${needs.length} ! Dans la vraie vie, l’équipe des soins intensifs peut préparer un tableau d’images comme celui-ci avec toi.</div>`;
      el.querySelector("#pn").textContent = "Bravo !"; return done(starsFrom(score / needs.length));
    }
    ans = false; t = 6; el.querySelector("#pi").textContent = i + 1; el.querySelector("#pn").textContent = needs[i].t;
    el.querySelectorAll(".picto").forEach(b => b.classList.remove("good","bad"));
  };
  const answer = k => {
    if (ans) return; ans = true; const ok = k === needs[i].k; if (ok) score++;
    el.querySelector("#ps").textContent = score;
    el.querySelectorAll(".picto").forEach(b => { if (b.dataset.k === needs[i].k) b.classList.add("good"); else if (b.dataset.k === k) b.classList.add("bad"); });
    timers.push(setTimeout(() => { i++; show(); }, 900));
  };
  el.querySelectorAll(".picto").forEach(b => b.onclick = () => answer(b.dataset.k));
  show();
  loop(dt => { if (i >= needs.length) return false; if (ans) return; t -= dt; el.querySelector("#pt").style.width = Math.max(0, t/6*100) + "%"; if (t <= 0) answer(null); });
};

/* ---------- 13. Émotions : mettre des mots sur ce qu’on ressent ---------- */
GAMES.emotions = (el, lv, done) => {
  const E = [
    ["😄","Content·e","Super ! Profite de ce regain d’énergie, petit à petit."],
    ["😢","Triste","C’est normal après tout ce que tu as vécu. Ça passe, et en parler aide."],
    ["😠","Fâché·e","La colère est une réaction normale au stress des derniers mois."],
    ["😰","Inquiet·ète","Note tes inquiétudes dans Mes questions : ton équipe y répondra."],
    ["😴","Fatigué·e","Ton corps récupère. Un rythme de vie régulier aide beaucoup."],
    ["🌙","Je dors mal","Un sommeil agité est fréquent au retour. Parles-en si ça dure."],
    ["🤩","Plein·e d’énergie","Bravo ! Reprends tes activités progressivement."],
    ["😶","Je ne sais pas","C’est correct aussi. Tu peux revenir plus tard."]];
  const sel = new Set();
  el.innerHTML = `<div class="game-title">Ta météo intérieure 🌦️</div><p class="muted small">Comment tu te sens depuis ton retour ? Choisis tout ce qui te ressemble.</p>
    <div class="emo-grid">${E.map(([e,t],i) => `<button class="emo" data-i="${i}"><span>${e}</span>${t}</button>`).join("")}</div><div id="eo"></div>`;
  el.querySelectorAll(".emo").forEach(b => b.onclick = () => {
    const i = +b.dataset.i; sel.has(i) ? sel.delete(i) : sel.add(i); b.classList.toggle("sel");
    el.querySelector("#eo").innerHTML = [...sel].map(k => `<div class="info">${E[k][0]} <b>${E[k][1]}</b> : ${E[k][2]}</div>`).join("") +
      (sel.size ? `<div class="info">💬 Tu peux en parler à ton infirmière, à la psychologue ou à la travailleuse sociale. Tes parents aussi vivent des émotions : vous pouvez en parler ensemble.</div>
      <button class="btn block" style="margin-top:8px" id="eq">+ En faire une question pour mon équipe</button>` : "");
    el.querySelector("#eq")?.addEventListener("click", () => openQuestionSheet("Mes émotions"));
    if (sel.size) done(3);
  });
};

/* ---------- 14. Que faire si… : scénarios, les mauvais choix montrent la conséquence ---------- */
GAMES.scenario = (el, lv, done) => {
  const SC = [
    {em:"⏰", sit:"Tu oublies ta dose de tacrolimus de 8 h. Tu t’en rends compte à 11 h.", c:[
      {t:"Je la prends tout de suite.", ok:true, why:"Oui ! La prochaine dose est dans 9 heures : tu peux prendre l’oubliée dès que possible."},
      {t:"Je prends deux doses à 20 h.", ok:false, why:"Jamais doubler une dose ! C’est trop de médicament d’un coup."},
      {t:"Je la saute, ce n’est pas grave.", ok:false, why:"On la saute seulement si la prochaine dose est dans 6 heures ou moins."}]},
    {em:"🤢", sit:"Tu vomis 10 minutes après avoir pris tes médicaments.", c:[
      {t:"J’attends 1 heure et je reprends la même dose.", ok:true, why:"C’est la consigne du cahier : vomi dans les 15 premières minutes, on attend une heure puis on reprend la même dose."},
      {t:"Je reprends tout de suite une double dose.", ok:false, why:"On ne double jamais, et on attend une heure avant de reprendre."},
      {t:"Je ne fais rien.", ok:false, why:"Le médicament n’a pas eu le temps d’agir : il faut reprendre la dose après une heure."}]},
    {em:"🤮", sit:"Tu vomis 1 heure après avoir pris tes médicaments.", c:[
      {t:"J’attends ma prochaine dose.", ok:true, why:"Oui. Après 15 minutes, on attend la prochaine dose. Si ça dure plus de 8 heures, on appelle l’équipe."},
      {t:"Je reprends la dose tout de suite.", ok:false, why:"Après 15 minutes, une partie est déjà absorbée : on attend la prochaine dose."}]},
    {em:"🌡️", sit:"Tu fais de la fièvre : 38,8 °C.", c:[
      {t:"J’appelle l’équipe. Je peux prendre de l’acétaminophène (Tylenol).", ok:true, why:"Au-dessus de 38,5 °C, on appelle. Et l’acétaminophène est le bon choix."},
      {t:"Je prends de l’aspirine.", ok:false, why:"Jamais d’aspirine sans l’accord de ton médecin."},
      {t:"J’attends mon prochain rendez-vous.", ok:false, why:"La fièvre peut être un signe d’infection ou de rejet : on appelle tout de suite."}]},
    {em:"🍹", sit:"Un ami t’offre un jus « tropical » qui contient du pamplemousse.", c:[
      {t:"Non merci, je prends autre chose.", ok:true, why:"Bien joué ! Le pamplemousse change la quantité d’anti-rejet dans ton sang."},
      {t:"Juste une gorgée, ce n’est pas grave.", ok:false, why:"Même un peu de pamplemousse peut changer l’effet de ton anti-rejet."}]},
    {em:"🩸", sit:"Demain matin, tu as une prise de sang.", c:[
      {t:"Je prends mon anti-rejet après la prise de sang.", ok:true, why:"La prise de sang mesure ce qui reste dans ton sang avant la dose."},
      {t:"Je le prends avant, comme d’habitude.", ok:false, why:"Le résultat serait faussé : l’équipe ajusterait mal ta dose."}]}];
  let i = 0, errors = 0;
  const show = () => {
    if (i >= SC.length) {
      el.innerHTML = `<div class="game-title">Mission réussie ! 🧭</div><div class="feedback ${errors?"no":"ok"}">${errors ? `${errors} erreur${errors>1?"s":""} en chemin, et tu as trouvé la bonne réponse à chaque fois.` : "Zéro erreur : tu es prêt·e pour les imprévus !"}</div>`;
      return done(errors === 0 ? 3 : errors <= 2 ? 2 : 1);
    }
    const sc = SC[i];
    el.innerHTML = `<div class="hud"><span>Situation <b>${i+1}</b>/${SC.length}</span><span>${"❤️".repeat(Math.max(0,3-errors))}${"🖤".repeat(Math.min(3,errors))}</span></div>
      <div class="scen"><div class="scen-npc">${avatarSVG({kind:"mascotte", mascot:"robot", mcolor:"#7C8CFF", shirt:"#5B5BD6", acc:"aucun"}, 54)}</div>
        <div class="scen-bubble"><span class="scen-em">${sc.em}</span>${esc(sc.sit)}<br><b>Que fais-tu ?</b></div></div>
      ${shuffle(sc.c).map((c,k) => `<button class="quiz-opt" data-ok="${c.ok?1:0}" data-why="${esc(c.why)}">${esc(c.t)}</button>`).join("")}<div id="sf"></div>`;
    el.querySelectorAll(".quiz-opt").forEach(b => b.onclick = () => {
      if (b.disabled) return;
      const ok = b.dataset.ok === "1";
      if (ok) {
        b.classList.add("good"); el.querySelectorAll(".quiz-opt").forEach(x => x.disabled = true);
        el.querySelector("#sf").innerHTML = `<div class="feedback ok">${b.dataset.why}</div><button class="btn primary block" style="margin-top:10px" id="sn">Situation suivante</button>`;
        el.querySelector("#sn").onclick = () => { i++; show(); };
      } else {
        errors++; b.classList.add("bad"); b.disabled = true;
        el.querySelector("#sf").innerHTML = `<div class="feedback no">Oups ! ${b.dataset.why} Essaie une autre réponse.</div>`;
        el.querySelector(".hud span:last-child").innerHTML = "❤️".repeat(Math.max(0,3-errors)) + "🖤".repeat(Math.min(3,errors));
      }
    });
  };
  show();
};

/* ---------- 15. Défi autonomie (passage à l’âge adulte, refait chaque année) ---------- */
GAMES.autonomie = (el, lv, done) => {
  const Q = ["Je connais le nom de mes médicaments et à quoi ils servent","Je connais mes doses et mes heures","Je fais renouveler mes ordonnances avant d’en manquer","Je prends moi-même mes rendez-vous","Je peux expliquer ma greffe à un nouveau médecin","Je parle seul·e avec mon médecin pendant une partie du rendez-vous","Je sais quand appeler l’équipe","Je garde sur moi une preuve de ma greffe (carte ou bracelet)"];
  const L = [["0","Pas encore"],["1","Avec aide"],["2","Seul·e"]], ans = {};
  el.innerHTML = `<div class="game-title">Défi autonomie ${year()} 🧑‍✈️</div><p class="muted small">Sois honnête : c’est pour voir ce que tu peux pratiquer cette année. Ton équipe en parlera avec toi.</p>
    ${Q.map((q,i) => `<div class="auto-row"><p>${q}</p>${seg("au"+i, L, "")}</div>`).join("")}<div id="ar"></div>`;
  Q.forEach((q,i) => bindSeg(el, "au"+i, v => {
    ans[i] = +v; el.querySelectorAll(`[data-seg="au${i}"] button`).forEach(b => b.classList.toggle("on", b.dataset.v === v));
    if (Object.keys(ans).length === Q.length) {
      const score = Math.round(Object.values(ans).reduce((a,b) => a+b, 0) / (Q.length*2) * 100);
      const low = Q.filter((q,k) => ans[k] === 0);
      S.autonomie[year()] = {score, d:today()}; save(); checkBadges();
      el.querySelector("#ar").innerHTML = `<div class="feedback ${score>=60?"ok":"no"}">Ton score d’autonomie : ${score} %.${low.length ? ` À pratiquer cette année : ${low.map(x => x.toLowerCase()).join(" ; ")}.` : " Tu es un·e vrai·e capitaine !"}</div>`;
      done(score >= 80 ? 3 : score >= 50 ? 2 : 1);
    }
  }));
};

/* ---------- Boss de fin de palier : barre de vie, cœurs, et les questions ratées reviennent ---------- */
function runQuiz(el, lv, done){
  const saved = (S.resume[lv.id] || {}).quiz;
  const st = saved || {queue:shuffle(lv.questions.map((q,i) => i)), hits:0, hearts:3, firstOk:0, missed:[], pts:0};
  const total = lv.questions.length;
  const persist = () => { S.resume[lv.id] = Object.assign(S.resume[lv.id] || {}, {quiz:st}); save(); };
  const show = () => {
    if (!st.queue.length) {
      S.quiz[lv.id] = {s:st.firstOk, t:total, d:today()}; save();
      if (S.resume[lv.id]) delete S.resume[lv.id].quiz;
      el.innerHTML = `<div style="text-align:center"><div style="font-size:64px">🏆</div><h2 style="margin:8px 0">${esc(lv.boss || "Le boss")} est vaincu !</h2>
        <p class="muted">${st.firstOk}/${total} du premier coup, ${st.pts} points. Ton infirmière pourra revoir ce boss avec toi.</p></div>`;
      return done(st.hearts >= 3 ? 3 : st.hearts >= 2 ? 2 : 1);
    }
    const qi = st.queue[0], q = lv.questions[qi], order = shuffle(q.c.map((c,k) => k)), retry = st.missed.includes(qi);
    let t = 20, answered = false;
    el.innerHTML = `<div class="boss"><div class="boss-face">${lv.em}</div><div style="flex:1"><b>${esc(lv.boss || "Boss")}</b>
        <div class="hp"><i style="width:${(total - st.hits)/total*100}%"></i></div></div><div class="hearts">${"❤️".repeat(st.hearts)}${"🖤".repeat(3-st.hearts)}</div></div>
      <div class="timer"><i id="tb" style="width:100%"></i></div>
      ${retry ? `<div class="combo">↻ Deuxième chance</div>` : ""}
      <h2 style="margin:12px 0 4px">${esc(q.q)}</h2>
      ${order.map(k => `<button class="quiz-opt" data-k="${k}">${esc(q.c[k])}</button>`).join("")}<div id="qf"></div>`;
    const answer = k => {
      if (answered) return; answered = true;
      const ok = k === q.b; st.queue.shift();
      if (ok) { st.hits++; st.pts += 100 + Math.round(t * 5); if (!retry) st.firstOk++; el.querySelector(".boss-face").classList.add("hit"); }
      else { st.hearts = Math.max(0, st.hearts - 1); if (!st.missed.includes(qi)) st.missed.push(qi); st.queue.push(qi); }
      persist();
      el.querySelectorAll(".quiz-opt").forEach(b => { if (+b.dataset.k === q.b && ok) b.classList.add("good"); else if (+b.dataset.k === k) b.classList.add("bad"); b.disabled = true; });
      el.querySelector("#qf").innerHTML = `<div class="feedback ${ok?"ok":"no"}">${ok ? "Touché ! 💥 " : (k === -1 ? "⏰ Trop tard ! " : "Raté ! ")}${esc(q.e || "")}${ok ? "" : " Cette question reviendra : retiens bien la bonne réponse !"}</div>
        <button class="btn primary block" style="margin-top:10px" id="nq">${st.queue.length ? "Suivante" : "Coup final !"}</button>`;
      if (!ok) { const good = el.querySelector(`.quiz-opt[data-k="${q.b}"]`); if (good) good.classList.add("good"); }
      el.querySelector("#nq").onclick = () => { clearTimers(); show(); };
    };
    el.querySelectorAll(".quiz-opt").forEach(b => b.onclick = () => answer(+b.dataset.k));
    loop(dt => { if (answered) return false; t -= dt; const tb = el.querySelector("#tb"); if (tb) tb.style.width = Math.max(0, t/20*100) + "%"; if (t <= 0) { answer(-1); return false; } });
  };
  show();
}
