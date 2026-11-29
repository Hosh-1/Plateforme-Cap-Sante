/* =========================================================
   ONGLET COMMUNAUTÉ : messagerie entre patients de la même condition
   Anonyme (pseudo), modérée par l’équipe, accès par code du CHU.
   Pas de lien vers une appli externe (plusieurs patients ont moins de 13 ans).
   ========================================================= */
const PSEUDO_A = ["Panda","Renard","Loutre","Hibou","Koala","Dauphin","Lynx","Tortue","Pingouin","Castor"];
const PSEUDO_B = ["Zen","Cool","Ninja","Cosmique","Magique","Turbo","Solaire","Pixel"];
const CHANNELS = [["general","général"],["attente","salle-d-attente"],["astuces","astuces"],["jeux","jeux"],["victoires","victoires"]];
const fakeAv = (animal, fur, shirt) => ({kind:"animal", animal, fur, shirt, acc:"aucun", top:"hoodie"});
function seedMsgs(){
  const c = P().court;
  return {
    general:[
      {who:"Loutre Turbo 12", av:fakeAv("chat","#B5793F","#FF4F8B"), t:"il y a 2 h", m:`Salut tout le monde ! Moi c’est ${c.toLowerCase()} depuis l’an passé. Quelqu’un ici joue à Minecraft ?`},
      {who:"Hibou Zen 4", av:fakeAv("ours","#6E5444","#1E86C2"), t:"il y a 1 h", m:"Oui ! On pourrait se faire un serveur des patients 😄"},
      {who:"Modération CHU", av:{kind:"mascotte", mascot:"etoile", mcolor:"#FFB020", shirt:"#5B5BD6", acc:"aucun"}, mod:true, t:"il y a 40 min", m:"Bonne idée ! Rappel : on garde ses vrais noms, son adresse et ses réseaux pour soi 💜"}],
    attente:[
      {who:"Koala Pixel 31", av:fakeAv("panda","#fff","#2E9457"), t:"il y a 3 h", m:"Je suis en salle d’attente depuis 1 h… vos trucs pour passer le temps ?"},
      {who:"Renard Magique 9", av:fakeAv("renard","#E8833A","#FFC93C"), t:"il y a 2 h", m:"La respiration dans Jour J, sérieux ça aide. Et une série téléchargée d’avance."}],
    astuces:[
      {who:"Castor Solaire 7", av:fakeAv("chien","#D9D4CC","#E8455A"), t:"hier", m:"Mon astuce : une alarme avec un nom drôle pour mes médicaments. Je l’oublie plus jamais."},
      {who:"Modération CHU", av:{kind:"mascotte", mascot:"etoile", mcolor:"#FFB020", shirt:"#5B5BD6", acc:"aucun"}, mod:true, t:"hier", m:"Super astuce ! Pour les doses et les médicaments, on suit toujours ce que dit son équipe."}],
    jeux:[{who:"Lynx Ninja 22", av:fakeAv("lapin","#F4C9A0","#9B30E0"), t:"il y a 5 h", m:"Mon record au jeu du sac : 60 points 😎 qui dit mieux ?"}],
    victoires:[{who:"Dauphin Cosmique 3", av:fakeAv("grenouille","#5CC05C","#1E86C2"), t:"il y a 2 jours", m:"Dernier boss battu aujourd’hui !! 🏆"}]
  };
}
const BOT_REPLIES = ["Bienvenue dans le groupe ! 👋","Ah oui, je comprends tellement.","Bonne chance pour ton rendez-vous 💪","Merci de partager 💜"];
function myPseudo(){
  if (!S.community.pseudo) { S.community.pseudo = `${PSEUDO_A[Math.floor(Math.random()*PSEUDO_A.length)]} ${PSEUDO_B[Math.floor(Math.random()*PSEUDO_B.length)]} ${Math.floor(Math.random()*40)+1}`; save(); }
  return S.community.pseudo;
}
let commuChan = "general";
function renderCommu(){
  const seeds = seedMsgs(), mine = (S.community.msgs[S.cond] || {})[commuChan] || [];
  const msgs = [...(seeds[commuChan] || []), ...mine];
  return `<h1 class="on-grad">Communauté 💬</h1>
  <p class="on-grad" style="margin:4px 0 12px">Des jeunes qui vivent la même chose que toi : ${esc(P().nom.toLowerCase())}.</p>
  <div class="panel commu-me">
    <div class="row">${ava(42)}<div style="flex:1"><div class="tiny muted">Tu écris en tant que</div><b data-notr>${esc(myPseudo())}</b></div><button class="btn sm" id="newPs">🎲 Changer</button></div>
    <div class="row" style="gap:6px;margin-top:10px;flex-wrap:wrap"><span class="chip p">🔒 Anonyme</span><span class="chip vert">🛡️ Modéré par le CHU</span><span class="chip">${P().em} Même condition</span></div>
  </div>
  <div class="chans" data-notr>${CHANNELS.map(([k,t]) => `<button class="${commuChan===k?"on":""}" data-ch="${k}"># ${t}</button>`).join("")}</div>
  <div class="chat" id="chat">${msgs.map((m,i) => msgHTML(m, `${commuChan}-${i}`)).join("")}</div>
  <div class="composer"><input class="field" id="cm" maxlength="280" placeholder="Écris un message…"><button class="btn primary" id="cs" aria-label="Envoyer">➤</button></div>
  <details class="panel soft" style="margin-top:12px"><summary><b>Les règles de la commu</b></summary>
    <p class="small" style="margin-top:8px">On reste gentil·le. On ne partage pas son vrai nom, son adresse, son école, son numéro ni ses réseaux. On partage son vécu, pas des conseils sur les doses : ça, c’est ton équipe. Pas de mauvaises nouvelles médicales ici. Un message bizarre ? Touche ⚑ pour le signaler.</p>
    <p class="tiny muted" style="margin-top:6px">Accès réservé aux patients, avec un code donné par l’équipe. Aucune appli externe : c’est sécuritaire même pour les moins de 13 ans.</p></details>`;
}
function msgHTML(m, key){
  const likes = S.community.likes[key] || 0;
  return `<div class="msg ${m.me?"me":""}">${avatarSVG(m.av, 36)}<div class="bub">
    <div class="who" data-notr>${esc(m.who)}${m.mod?`<span class="dc-badge">MODO CHU</span>`:""}<small>${esc(m.t)}</small></div>
    <p>${esc(m.m)}</p>${m.pending?`<span class="tiny muted">⏳ En vérification par la modération…</span>`:""}
    <div class="reacts"><button data-like="${key}">💜 ${likes||""}</button>${m.me?"":`<button data-rep="${key}" aria-label="Signaler">⚑</button>`}</div></div></div>`;
}
const UNSAFE = [/\b\d{3}[\s.-]?\d{3}[\s.-]?\d{4}\b/, /\S+@\S+\.\S+/, /https?:\/\/|www\./i, /\b(j[’']habite|mon adresse|rue |avenue|instagram|insta|snap|tiktok|discord|mon école)\b/i];
function bindCommu(){
  const chat = phone.querySelector("#chat"); chat.scrollTop = chat.scrollHeight;
  phone.querySelectorAll("[data-ch]").forEach(b => b.onclick = () => { commuChan = b.dataset.ch; render(); });
  phone.querySelector("#newPs").onclick = () => { S.community.pseudo = null; myPseudo(); render(); toast("Nouveau pseudo !"); };
  phone.querySelectorAll("[data-like]").forEach(b => b.onclick = () => { const k = b.dataset.like; S.community.likes[k] = (S.community.likes[k] || 0) ? 0 : 1; save(); render(); });
  phone.querySelectorAll("[data-rep]").forEach(b => b.onclick = () => toast("Merci ! Un·e modérateur·rice du CHU va vérifier ce message."));
  const send = () => {
    const inp = phone.querySelector("#cm"), v = inp.value.trim(); if (!v) return;
    if (UNSAFE.some(r => r.test(v))) return openSheet(`<div style="font-size:44px">🛡️</div><h2>Message bloqué pour ta sécurité</h2>
      <p class="muted" style="margin:8px 0 14px">On dirait que ton message contient un numéro, une adresse, un courriel, un lien ou un réseau social. Ici, on garde ces infos pour soi.</p>
      <button class="btn primary block" id="ub">Modifier mon message</button>`, sh => sh.querySelector("#ub").onclick = closeSheet);
    const box = (S.community.msgs[S.cond] = S.community.msgs[S.cond] || {}), arr = (box[commuChan] = box[commuChan] || []);
    const m = {who:myPseudo(), av:S.profile.avatar, me:true, t:"à l’instant", m:v, pending:true};
    arr.push(m); S.community.sent++; save(); render(); addXP(5);
    timers.push(setTimeout(() => { m.pending = false; save(); if (S.tab === "commu") {
      arr.push({who:"Panda Zen 18", av:fakeAv("panda","#fff","#FF7A00"), t:"à l’instant", m:BOT_REPLIES[Math.floor(Math.random()*BOT_REPLIES.length)]}); save(); render(); } }, 2200));
  };
  phone.querySelector("#cs").onclick = send;
  phone.querySelector("#cm").onkeydown = e => { if (e.key === "Enter") send(); };
}
