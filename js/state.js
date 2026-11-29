/* =========================================================
   ÉTAT + STOCKAGE LOCAL
   ========================================================= */
const DAY = 864e5;
const KEY = "xx-proto-v3";
const sod = t => { const d = new Date(t); d.setHours(0,0,0,0); return d.getTime(); };
function defaultAvatar(){ return {eyeShape:"rond", nose:"petit", freckles:false, head:"aucun", headColor:"#5B5BD6", kind:"humain", skin:"#E0A272", eyes:"#5B3A21", hair:"long", hairColor:"#3B2A20", lashes:true, top:"hoodie", shirt:"#5B5BD6", acc:"aucun", animal:"renard", fur:"#E8833A", mascot:"robot", mcolor:"#7C8CFF"}; }
function defaults(){
  return {onboarded:false, obStep:0, theme:"espace", bg:"degrade", vif:true, deco:1, accent:null, lang:"fr",
    profile:{name:"", age:"12-14", ident:"nr", identAutre:"", pronom:"nr", pronomAutre:"", avatar:defaultAvatar()},
    cond:"greffe", startDate:sod(Date.now()), dayOffset:0,
    done:[], stars:{}, paused:{}, off:{}, stress:[], questions:[], quiz:{}, cartes:[],
    streak:{count:0,last:null}, defi:null, share:{progress:true, stress:false, questions:false},
    demoUnlock:false, tab:"parcours", xp:0, badges:[], resume:{}, extra:[], adultOn:null,
    autonomie:{}, community:{pseudo:null, msgs:{}, likes:{}, sent:0}, draft:"", seenParent:0, zen:false};
}
let S;
try {
  const saved = JSON.parse(localStorage.getItem(KEY)) || {};
  S = Object.assign(defaults(), saved);
  S.profile = Object.assign(defaults().profile, saved.profile || {});
  S.profile.avatar = Object.assign(defaultAvatar(), (saved.profile || {}).avatar || {});
  S.community = Object.assign(defaults().community, saved.community || {});
} catch(e) { S = defaults(); }
if (S.vif === undefined) S.vif = S.bg === "degrade";
/* Options inspirées des formulaires inclusifs du réseau de la santé (F, M, X non binaire, pronom « iel ») */
const IDENTS = [["fille","Fille"],["garcon","Garçon"],["nb","Non binaire"],["autre","Autre"],["nr","Je préfère ne pas répondre"]];
const PRONOMS = [["elle","Elle"],["il","Il"],["iel","Iel"],["autre","Autre"],["nr","Je préfère ne pas répondre"]];
function identTxt(){
  const p = S.profile, i = p.ident === "autre" ? p.identAutre : (IDENTS.find(x => x[0] === p.ident) || [,""])[1];
  const pr = p.pronom === "autre" ? p.pronomAutre : (PRONOMS.find(x => x[0] === p.pronom) || [,""])[1];
  return [p.ident !== "nr" && i ? i : "", p.pronom !== "nr" && pr ? `pronom : ${pr.toLowerCase()}` : ""].filter(Boolean).join(", ");
}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) {} }

const today = () => S.startDate + S.dayOffset*DAY;
const dayKey = t => new Date(t).toISOString().slice(0,10);
const fmtDate = t => new Date(t).toLocaleDateString("fr-CA",{weekday:"long", day:"numeric", month:"long"});
const fmtShort = t => new Date(t).toLocaleDateString("fr-CA",{day:"numeric", month:"short"});
const apptDate = lv => S.startDate + lv.rdv.j*DAY;
const daysUntil = t => Math.round((t - today())/DAY);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
const P = () => PARCOURS[S.cond];
const T = () => THEMES[S.theme] || THEMES.espace;
const name = () => S.profile.name || "toi";
const year = () => new Date(today()).getFullYear();

/* ---------- Palier « Vers l’âge adulte » : option activée par l’équipe (auto selon l’âge) ---------- */
function adultOn(){ return (S.adultOn === null || S.adultOn === undefined) ? S.profile.age === "15-17" : S.adultOn; }
function paliers(){ return P().paliers.map((p,pi) => Object.assign({pi}, p)).filter(p => !p.optionnel || adultOn()); }

/* ---------- Étapes ajoutées par l’équipe (entre deux étapes, sans reculer) ---------- */
const EXTRA_TYPES = {
  rebilan:{em:"🔁", titre:"Retour au bilan", slides:[
    {em:"🔁", t:"Une escale de plus", txt:"Ton équipe a ajouté cette étape à ton parcours. Ça arrive souvent : certains examens doivent être refaits pour que tout soit à jour."},
    {em:"🧭", t:"Ce n’est pas un recul", txt:"Tu ne recules pas sur ta carte : on ajoute simplement une escale. Ton équipe t’expliquera ce que ça change pour toi."}]},
  examen:{em:"🔬", titre:"Examen supplémentaire", slides:[
    {em:"🔬", t:"Un examen de plus", txt:"Ton équipe a besoin d’une information de plus. Tu peux demander à quoi sert l’examen, s’il fait mal et combien de temps il dure."}]},
  hospit:{em:"🏥", titre:"Séjour à l’hôpital", slides:[
    {em:"🏥", t:"Un séjour à l’hôpital", txt:"Ton équipe a prévu un séjour à l’hôpital. Prépare ton sac comme pour l’appel et note tes questions."}]},
  suivi:{em:"📅", titre:"Rendez-vous de suivi", slides:[
    {em:"📅", t:"Un rendez-vous de plus", txt:"Ton équipe veut te voir pour faire le point. C’est le bon moment pour poser tes questions."}]},
  autre:{em:"➕", titre:"Étape ajoutée", slides:[
    {em:"➕", t:"Une nouvelle étape", txt:"Ton équipe a ajouté une étape à ton parcours. Elle t’expliquera ce qui se passe."}]}
};
const SENS_GENERIC = {voir:["La clinique et la salle d’attente","Les personnes de ton équipe"],entendre:["Ton nom appelé pour ton tour","Des explications sur ce qui se passe"],sentir:["Peut-être une prise de sang","Un peu d’attente : apporte de quoi t’occuper"]};
function extraLevel(x, pi){
  const tp = EXTRA_TYPES[x.type] || EXTRA_TYPES.autre, titre = x.titre || tp.titre;
  return {id:x.id, extra:true, palier:pi, em:tp.em, titre,
    rdv: x.j != null ? {j:x.j, quoi:titre, lieu:"Indiqué par ton équipe"} : null,
    slides:tp.slides, sens:SENS_GENERIC, jeu:{type:"sens"},
    ensuite:"Ensuite, on reprend ton parcours là où tu étais.",
    parent:{fr:`Mon équipe a ajouté une étape à mon parcours (${titre}) et j’ai appris à quoi m’attendre.`, en:`My team added a step to my journey (${titre}) and I learned what to expect.`}};
}
function levels(){
  const out = [];
  paliers().forEach(p => p.niveaux.forEach(n => {
    if (!S.off[n.id]) out.push(Object.assign({palier:p.pi}, n));
    S.extra.filter(x => x.after === n.id && x.cond === S.cond).forEach(x => out.push(extraLevel(x, p.pi)));
  }));
  return out;
}
function getLevel(id){ return levels().find(l => l.id === id); }
function levelState(lv, i, list){
  if (S.done.includes(lv.id)) return "done";
  if (S.paused[lv.id]) return "paused";
  if (S.demoUnlock) return "open";
  if (i > 0 && !S.done.includes(list[i-1].id) && !S.paused[list[i-1].id]) return "locked";
  if (lv.rdv && today() < apptDate(lv) - 3*DAY) return "soon";
  return "open";
}
function nextAppt(){ return levels().filter(l => l.rdv && !S.done.includes(l.id) && apptDate(l) >= today()).sort((a,b) => apptDate(a) - apptDate(b))[0]; }
function streakNow(){ const k = S.streak.last; if (!k) return 0; return (k === dayKey(today()) || k === dayKey(today() - DAY)) ? S.streak.count : 0; }
function markActivity(){
  const k = dayKey(today()); if (S.streak.last === k) return;
  S.streak.count = (S.streak.last === dayKey(today() - DAY)) ? S.streak.count + 1 : 1; S.streak.last = k;
}

/* ---------- XP, niveaux de joueur et badges ---------- */
const XP_PER_LVL = 200;
const playerLvl = () => Math.floor(S.xp / XP_PER_LVL) + 1;
const xpInLvl = () => S.xp % XP_PER_LVL;
function addXP(n){
  const before = playerLvl(); S.xp += n; save();
  if (playerLvl() > before) {
    confetti(60);
    const un = ACCS.filter(([k,,l]) => l === playerLvl()).map(([,t]) => t);
    toast(`⬆️ Niveau ${playerLvl()} atteint !${un.length ? " Débloqué : " + un.join(", ") : ""}`);
  }
  checkBadges();
}
const BADGES = [
  {id:"premier", em:"🥇", t:"Premier pas", d:"Réussir un premier niveau", test:() => S.done.length >= 1},
  {id:"boss", em:"⚔️", t:"Chasseur de boss", d:"Battre un boss", test:() => Object.keys(S.quiz).length >= 1},
  {id:"serie3", em:"🔥", t:"En feu", d:"3 jours de suite", test:() => streakNow() >= 3},
  {id:"collec", em:"🃏", t:"Collection complète", d:"Toutes les cartes de l’équipe", test:() => S.cartes.length >= EQUIPE.length},
  {id:"zen", em:"🫧", t:"Zen", d:"Faire la respiration", test:() => S.zen},
  {id:"curieux", em:"💭", t:"Curieux·se", d:"Noter 3 questions", test:() => S.questions.length >= 3},
  {id:"capitaine", em:"🧑‍✈️", t:"Capitaine", d:"Faire le défi autonomie", test:() => Object.keys(S.autonomie).length > 0},
  {id:"solidaire", em:"💬", t:"Solidaire", d:"Écrire dans la communauté", test:() => S.community.sent > 0}
];
function checkBadges(){
  BADGES.forEach(b => { if (!S.badges.includes(b.id) && b.test()) { S.badges.push(b.id); save(); setTimeout(() => toast(`🏅 Badge débloqué : ${b.t}`), 900); } });
}
