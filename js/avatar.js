/* =========================================================
   AVATAR : humain (style bitmoji), animal ou mascotte
   ========================================================= */
const SKINS = ["#FBE3D0","#F6D2B8","#EBC3A1","#E8B48A","#E0A272","#D3A06E","#C68456","#B07445","#9A6038","#7E4B2B","#6E4126","#4A2C1A"];
const EYES = ["#5B3A21","#8A5A2B","#3C7A3A","#3A6EA5","#6B7B86","#1E1A18"];
const HAIRC = ["#1E1A18","#3B2A20","#7A4A26","#D49A45","#C2452E","#F2D27A","#B9B9B9","#7C5CFF","#FF4F8B","#20C3E3"];
const SHIRTS = ["#5B5BD6","#FF4F8B","#FF7A00","#2E9457","#1E86C2","#FFC93C","#24233A","#E8455A","#FFFFFF"];
const FURS = ["#E8833A","#B5793F","#6E5444","#D9D4CC","#F4C9A0","#8C8C8C"];
const MCOLORS = ["#7C8CFF","#2BD47D","#FF6FA8","#FFB020","#3BC8E8","#B07CFF"];
const HAIRS = [["court","Court"],["meche","Mèche"],["long","Long et lisse"],["ondule","Ondulé"],["boucle","Bouclé"],["crepu","Crépu court"],["afro","Afro"],["puffs","Afro puffs"],["locs","Locs"],["cornrows","Tresses collées"],["boxbraids","Box braids"],["tresses","Deux tresses"],["queue","Queue de cheval"],["chignon","Chignon"],["rase","Rasé"]];
const EYE_SHAPES = [["rond","Ronds"],["amande","En amande"],["fin","Bridés"]];
const NOSES = [["petit","Petit"],["large","Large"],["long","Long"]];
const HEADS = [["aucun","Aucun"],["hijab","Hijab"],["turban","Turban"],["patka","Patka"],["kippa","Kippa"],["foulard","Foulard noué"],["durag","Durag"],["bonnet","Tuque"]];
const HEADCOL = ["#5B5BD6","#1E1A18","#FFFFFF","#E8455A","#FF7A00","#2E9457","#1E86C2","#D4457A","#F2D27A","#8C5A3C"];
const TOPS = [["tshirt","T-shirt"],["hoodie","Hoodie"],["col","Chemise"]];
const ANIMALS = [["renard","🦊 Renard"],["chat","🐱 Chat"],["panda","🐼 Panda"],["lapin","🐰 Lapin"],["ours","🐻 Ours"],["chien","🐶 Chien"],["grenouille","🐸 Grenouille"],["pingouin","🐧 Pingouin"]];
const MASCOTS = [["robot","🤖 Robot"],["alien","👽 Extraterrestre"],["monstre","👾 Monstre"],["etoile","⭐ Étoile"],["blob","🫧 Blob"]];
/* [id, nom, niveau de joueur requis] */
const ACCS = [["aucun","Aucun",1],["lunettes","Lunettes",1],["boucles","Boucles d’oreilles",1],["bandeau","Bandeau",2],["casquette","Casquette",2],["soleil","Lunettes de soleil",3],["ecouteurs","Écouteurs",3],["couronne","Couronne",4]];
function shade(hex, f){
  const n = parseInt(hex.slice(1),16); let r = n>>16, g = (n>>8)&255, b = n&255;
  const m = v => Math.max(0, Math.min(255, Math.round(f < 0 ? v*(1+f) : v + (255-v)*f)));
  return "#" + [m(r),m(g),m(b)].map(v => v.toString(16).padStart(2,"0")).join("");
}
function avBody(a){
  const sh = a.shirt, d = shade(sh, -.18);
  let s = `<path d="M12 104 C13 82 29 73 50 73 C71 73 87 82 88 104Z" fill="${sh}"/>`;
  if (a.top === "hoodie") s += `<path d="M33 75 Q50 88 67 75 Q60 69 50 69 Q40 69 33 75Z" fill="${d}"/><path d="M45 80 v9 M55 80 v9" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>`;
  else if (a.top === "col") s += `<path d="M41 72 L50 82 L44 86 L38 76Z M59 72 L50 82 L56 86 L62 76Z" fill="#fff" stroke="${d}" stroke-width=".8"/>`;
  else s += `<path d="M41 73 Q50 81 59 73" fill="none" stroke="${d}" stroke-width="2"/>`;
  return s;
}
function avAcc(a, eyeY){
  const y = eyeY || 46;
  switch (a.acc) {
    case "lunettes": return `<g fill="rgba(255,255,255,.18)" stroke="#24233A" stroke-width="2"><rect x="34" y="${y-5}" width="13" height="10" rx="4"/><rect x="53" y="${y-5}" width="13" height="10" rx="4"/><path d="M47 ${y-1} h6" fill="none"/></g>`;
    case "soleil": return `<g stroke="#24233A" stroke-width="1.6"><path d="M33 ${y-5} h34 l-2 6 q-6 6-11 0 l-2-2 h-4 l-2 2 q-5 6-11 0Z" fill="#24233A"/></g><path d="M36 ${y-3} l5 0" stroke="#fff" stroke-width="1.2" opacity=".6"/>`;
    case "casquette": return `<path d="M27 37 Q28 14 50 14 Q72 14 73 37Z" fill="${a.shirt}" stroke="${shade(a.shirt,-.3)}" stroke-width="1.2"/><path d="M50 34 Q78 31 88 38 Q76 42 50 38Z" fill="${shade(a.shirt,-.3)}"/><circle cx="50" cy="15" r="2" fill="${shade(a.shirt,-.3)}"/>`;
    case "ecouteurs": return `<path d="M25 48 Q24 13 50 13 Q76 13 75 48" fill="none" stroke="#24233A" stroke-width="4.5"/><rect x="19" y="42" width="11" height="17" rx="5" fill="${a.shirt}" stroke="#24233A" stroke-width="2"/><rect x="70" y="42" width="11" height="17" rx="5" fill="${a.shirt}" stroke="#24233A" stroke-width="2"/>`;
    case "boucles": return `<circle cx="29" cy="58" r="3" fill="#FFC93C" stroke="#B88A00" stroke-width="1"/><circle cx="71" cy="58" r="3" fill="#FFC93C" stroke="#B88A00" stroke-width="1"/>`;
    case "bandeau": return `<path d="M29 33 Q50 22 71 33 L71 39 Q50 28 29 39Z" fill="${a.shirt}" stroke="${shade(a.shirt,-.3)}" stroke-width="1"/>`;
    case "couronne": return `<path d="M35 22 L38 9 L44 17 L50 6 L56 17 L62 9 L65 22Z" fill="#FFC93C" stroke="#B88A00" stroke-width="1.4" stroke-linejoin="round"/><circle cx="50" cy="15" r="2" fill="#FF4F8B"/>`;
  }
  return "";
}
function avHuman(a){
  const hc = a.hairColor, hd = shade(hc, -.25), sk = a.skin, sd = shade(sk, -.14), hcol = a.headColor || "#5B5BD6", hcd = shade(hcol, -.22);
  const topHair = `<path d="M29 46 C27 24 38 14 50 14 C62 14 73 24 71 46 C68 35 64 30 60 28 C54 31 44 31 38 27 C33 31 30 38 29 46Z" fill="${hc}"/>`;
  let back = "", front = "";
  switch (a.hair) {
    case "court": front = topHair; break;
    case "meche": front = `<path d="M28 47 C25 21 40 12 53 13 C67 14 75 26 71 43 C66 31 58 27 47 29 C40 30 33 36 28 47Z" fill="${hc}"/>`; break;
    case "long": back = `<path d="M25 82 C19 46 25 18 50 15 C75 18 81 46 75 82 C66 88 34 88 25 82Z" fill="${hd}"/>`; front = `<path d="M29 54 C25 24 38 14 50 14 C62 14 75 24 71 54 C69 40 67 32 61 28 C55 32 45 32 39 28 C33 33 31 42 29 54Z" fill="${hc}"/>`; break;
    case "ondule": back = `<path d="M24 84 C18 72 24 66 20 56 C16 40 26 16 50 15 C74 16 84 40 80 56 C76 66 82 72 76 84 C66 90 34 90 24 84Z" fill="${hd}"/>`; front = `<path d="M29 52 C24 26 38 14 50 14 C62 14 76 26 71 52 C70 42 66 34 61 30 C57 34 52 30 48 33 C44 30 40 34 36 32 C32 36 30 44 29 52Z" fill="${hc}"/>`; break;
    case "queue": back = `<path d="M66 26 Q94 34 86 74 Q80 52 68 42Z" fill="${hd}"/>`; front = topHair; break;
    case "chignon": back = `<circle cx="50" cy="12" r="10" fill="${hd}"/>`; front = topHair; break;
    case "afro": back = `<circle cx="50" cy="36" r="31" fill="${hc}"/><circle cx="50" cy="36" r="31" fill="url(#afro)" opacity=".25"/>`; front = `<path d="M31 40 C31 24 40 18 50 18 C60 18 69 24 69 40 C63 31 37 31 31 40Z" fill="${hc}"/>`; break;
    case "puffs": back = `<circle cx="27" cy="18" r="13" fill="${hc}"/><circle cx="73" cy="18" r="13" fill="${hc}"/>`; front = `<path d="M30 42 C30 24 40 18 50 18 C60 18 70 24 70 42 C63 30 37 30 30 42Z" fill="${hc}"/>`; break;
    case "crepu": front = `<path d="M30 42 C29 22 40 15 50 15 C60 15 71 22 70 42 C64 30 36 30 30 42Z" fill="${hc}"/>` + [[36,24],[44,19],[52,18],[60,20],[66,27],[40,28],[56,25]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${hd}"/>`).join(""); break;
    case "locs": back = [22,28,34,66,72,78].map((x,k) => `<rect x="${x}" y="30" width="5.5" height="${48 + (k%3)*6}" rx="2.75" fill="${k%2?hd:hc}"/>`).join(""); front = `<path d="M29 46 C28 23 38 14 50 14 C62 14 72 23 71 46 C66 30 34 30 29 46Z" fill="${hc}"/>` + [38,44,50,56,62].map(x => `<rect x="${x-2.5}" y="22" width="5" height="12" rx="2.5" fill="${hd}"/>`).join(""); break;
    case "cornrows": front = `<path d="M30 42 C29 22 40 15 50 15 C60 15 71 22 70 42 C64 33 36 33 30 42Z" fill="${hc}"/>` + [36,43,50,57,64].map(x => `<path d="M${x} 33 Q${x + (x-50)*.15} 24 ${50 + (x-50)*.5} 16" stroke="${hd}" stroke-width="1.6" fill="none" stroke-dasharray="2 1.5"/>`).join(""); break;
    case "boxbraids": back = `<path d="M24 86 C18 50 24 18 50 15 C76 18 82 50 76 86 C66 90 34 90 24 86Z" fill="${hd}"/>` + [28,34,40,60,66,72].map(x => `<path d="M${x} 50 V86" stroke="${hc}" stroke-width="2.4" stroke-dasharray="3 1.5"/>`).join(""); front = `<path d="M29 46 C28 23 38 14 50 14 C62 14 72 23 71 46 C67 32 58 25 50 26 C42 25 33 32 29 46Z" fill="${hc}"/>`; break;
    case "tresses": back = `${[24,68].map(x => `<g fill="${hd}">${[44,52,60,68,76].map(y => `<ellipse cx="${x+4}" cy="${y}" rx="5" ry="4.6"/>`).join("")}</g>`).join("")}`; front = `<path d="M29 46 C28 23 38 14 50 14 C62 14 72 23 71 46 C67 32 58 25 50 26 C42 25 33 32 29 46Z" fill="${hc}"/>`; break;
    case "boucle": front = [[33,30],[40,22],[50,19],[60,22],[67,30],[30,40],[70,40],[45,26],[56,26]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="7.5" fill="${hc}"/>`).join(""); break;
    case "rase": front = `<path d="M30 40 C30 22 40 17 50 17 C60 17 70 22 70 40 C62 30 38 30 30 40Z" fill="${hc}" opacity=".5"/>`; break;
  }
  /* Couvre-chefs : certains cachent les cheveux */
  const head = a.head || "aucun";
  let hBack = "", hFront = "";
  if (head === "hijab") { back = ""; front = "";
    hBack = `<path d="M23 50 C22 22 36 11 50 11 C64 11 78 22 77 50 C79 66 76 78 70 86 L30 86 C24 78 21 66 23 50Z" fill="${hcol}"/>`;
    hFront = `<path d="M29 46 C29 26 38 18 50 18 C62 18 71 26 71 46 C69 34 62 26 50 26 C38 26 31 34 29 46Z" fill="${hcol}"/>
      <path d="M29 44 C28 56 32 64 39 70 L33 74 C26 66 24 56 26 44Z M71 44 C72 56 68 64 61 70 L67 74 C74 66 76 56 74 44Z" fill="${hcol}"/>
      <path d="M33 74 Q50 82 67 74 L66 80 Q50 87 34 80Z" fill="${hcd}"/>`; }
  if (head === "turban") { front = ""; if (["long","queue","chignon","boxbraids","locs","ondule"].includes(a.hair)) back = "";
    hFront = `<path d="M26 42 C24 16 38 6 50 6 C62 6 76 16 74 42 C66 32 34 32 26 42Z" fill="${hcol}"/>
      <path d="M28 36 Q50 14 72 30 M30 30 Q52 10 70 22 M27 40 Q46 22 66 36" stroke="${hcd}" stroke-width="1.8" fill="none"/>
      <path d="M44 34 L50 24 L56 34Z" fill="${hcd}" opacity=".6"/>`; }
  if (head === "patka") { front = ""; back = "";
    hFront = `<path d="M29 42 C28 22 39 15 50 15 C61 15 72 22 71 42 C64 34 36 34 29 42Z" fill="${hcol}"/><circle cx="50" cy="15" r="7.5" fill="${hcol}"/><circle cx="50" cy="15" r="7.5" fill="none" stroke="${hcd}" stroke-width="1.2"/>
      <path d="M31 38 Q50 28 69 38" stroke="${hcd}" stroke-width="1.4" fill="none"/>`; }
  if (head === "kippa") hFront = `<ellipse cx="50" cy="17" rx="11" ry="4.6" fill="${hcol}"/><ellipse cx="50" cy="17" rx="7" ry="2.6" fill="none" stroke="${hcd}" stroke-width="1"/>`;
  if (head === "foulard") { front = ""; if (a.hair !== "afro") back = "";
    hFront = `<path d="M27 40 C23 14 40 3 52 5 C67 7 79 18 73 40 C62 31 38 31 27 40Z" fill="${hcol}"/><path d="M33 30 Q50 18 68 28 M36 22 Q52 12 64 18" stroke="${hcd}" stroke-width="1.5" fill="none"/>
      <circle cx="60" cy="10" r="7" fill="${hcd}"/><path d="M54 8 Q60 0 66 6 Q62 4 60 10Z" fill="${hcol}"/>`; }
  if (head === "bonnet") { front = "";
    hFront = `<path d="M28 40 C27 18 39 10 50 10 C61 10 73 18 72 40Z" fill="${hcol}"/><rect x="26" y="34" width="48" height="9" rx="4.5" fill="${hcd}"/><circle cx="50" cy="8" r="6" fill="#fff"/>`; }
  if (head === "durag") { front = "";
    hFront = `<path d="M29 42 C28 21 39 14 50 14 C61 14 72 21 71 42 C64 35 36 35 29 42Z" fill="${hcol}"/><path d="M36 22 Q50 14 64 22" stroke="#fff" stroke-width="1.2" fill="none" opacity=".5"/>`;
    hBack = `<path d="M66 30 Q80 50 74 72 L70 70 Q74 50 64 34Z" fill="${hcd}"/>`; }
  /* Yeux, nez, taches de rousseur */
  const shapeE = a.eyeShape || "rond";
  const ey = shapeE === "fin" ? 2.4 : shapeE === "amande" ? 3.1 : 3.8, er = shapeE === "fin" ? 2.1 : 2.7;
  const lid = shapeE === "fin" ? `<path d="M36.4 45.2 h9.4 M54.2 45.2 h9.4" stroke="#24233A" stroke-width="1.4" stroke-linecap="round"/>`
    : shapeE === "amande" ? `<path d="M36.4 46 q4.6-3.2 9.2 -.6 M54.4 45.4 q4.6-2.6 9.2 .6" stroke="#24233A" stroke-width="1.3" fill="none"/>`
    : `<path d="M36.6 44.6 q4.4-3.4 8.8 0 M54.6 44.6 q4.4-3.4 8.8 0" stroke="#24233A" stroke-width="1.1" fill="none"/>`;
  const nose = a.nose === "large" ? `<path d="M47 52.6 q-1.6 2.4 1 2.8 M53 52.6 q1.6 2.4 -1 2.8 M48.6 55.4 q1.4 .7 2.8 0" stroke="${sd}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`
    : a.nose === "long" ? `<path d="M50 46 q.6 5 -1.8 8.4 q1.4 1.2 3.4 .4" stroke="${sd}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`
    : `<path d="M50 49 q-1.8 4.4 .8 5.4" stroke="${sd}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
  const freckles = a.freckles ? [[36,52],[39,54],[42,52.5],[58,52.5],[61,54],[64,52]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r=".75" fill="${shade(sk,-.35)}" opacity=".8"/>`).join("") : "";
  const brow = a.lashes ? 1.8 : 2.6;
  return `${hBack}${back}${avBody(a)}
    <path d="M43 60 h14 v14 q-7 4 -14 0Z" fill="${sd}"/>
    ${head === "hijab" ? "" : `<ellipse cx="29.5" cy="48" rx="4" ry="5.5" fill="${sk}"/><ellipse cx="70.5" cy="48" rx="4" ry="5.5" fill="${sk}"/>`}
    <path d="M30 44 C30 25 40 18 50 18 C60 18 70 25 70 44 C70 59 61 68 50 68 C39 68 30 59 30 44Z" fill="${sk}"/>
    <ellipse cx="38" cy="55" rx="4" ry="2.4" fill="#FF8FA3" opacity=".45"/><ellipse cx="62" cy="55" rx="4" ry="2.4" fill="#FF8FA3" opacity=".45"/>${freckles}
    <path d="M36 40.5 q5-3.2 10-.6 M54 39.9 q5-2.6 10 .6" stroke="${hd}" stroke-width="${brow}" fill="none" stroke-linecap="round"/>
    <ellipse cx="41" cy="46.5" rx="4.2" ry="${ey}" fill="#fff"/><ellipse cx="59" cy="46.5" rx="4.2" ry="${ey}" fill="#fff"/>
    <circle cx="41.4" cy="46.8" r="${er}" fill="${a.eyes}"/><circle cx="59.4" cy="46.8" r="${er}" fill="${a.eyes}"/>
    <circle cx="41.5" cy="46.9" r="1.3" fill="#111"/><circle cx="59.5" cy="46.9" r="1.3" fill="#111"/>
    <circle cx="42.4" cy="45.9" r=".85" fill="#fff"/><circle cx="60.4" cy="45.9" r=".85" fill="#fff"/>
    ${lid}
    ${a.lashes ? `<path d="M36.8 44.4 l-2.2-1.6 M37.6 43.4 l-1.4-2 M63.2 44.4 l2.2-1.6 M62.4 43.4 l1.4-2" stroke="#24233A" stroke-width="1.2" stroke-linecap="round"/>` : ""}
    ${nose}
    <path d="M43.5 58 Q50 64.5 56.5 58 Q50 60.2 43.5 58Z" fill="#8E2F3E"/><path d="M44.8 58.4 Q50 60 55.2 58.4 L54.6 59.4 Q50 60.6 45.4 59.4Z" fill="#fff"/>
    ${front}${hFront}${["hijab","turban","patka","foulard","bonnet","durag"].includes(head) && ["casquette","bandeau","couronne"].includes(a.acc) ? avAcc(Object.assign({}, a, {acc:"aucun"})) : avAcc(a)}`;
}
function avAnimal(a){
  const f = a.fur, d = shade(f, -.28), l = shade(f, .6);
  const eyes = (y, c) => `<ellipse cx="41" cy="${y}" rx="3.4" ry="3.8" fill="${c||"#24233A"}"/><ellipse cx="59" cy="${y}" rx="3.4" ry="3.8" fill="${c||"#24233A"}"/><circle cx="42.2" cy="${y-1.2}" r="1.1" fill="#fff"/><circle cx="60.2" cy="${y-1.2}" r="1.1" fill="#fff"/>`;
  const smile = y => `<path d="M45 ${y} Q50 ${y+4} 55 ${y}" stroke="#24233A" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  let s = avBody(Object.assign({}, a, {top:a.top || "hoodie"}));
  switch (a.animal) {
    case "renard": s += `<path d="M28 40 L30 12 L46 28Z M72 40 L70 12 L54 28Z" fill="${f}"/><path d="M31 32 L32 18 L41 28Z M69 32 L68 18 L59 28Z" fill="${d}"/>
      <path d="M26 44 C26 26 38 20 50 20 C62 20 74 26 74 44 C74 58 62 70 50 70 C38 70 26 58 26 44Z" fill="${f}"/>
      <path d="M30 50 C38 52 44 58 50 66 C56 58 62 52 70 50 C68 62 60 70 50 70 C40 70 32 62 30 50Z" fill="#fff"/>${eyes(45)}<ellipse cx="50" cy="56" rx="3.2" ry="2.4" fill="#24233A"/>${smile(60)}`; break;
    case "chat": s += `<path d="M28 38 L30 14 L46 27Z M72 38 L70 14 L54 27Z" fill="${f}"/><path d="M31 32 L32 19 L41 27Z M69 32 L68 19 L59 27Z" fill="#FFB3C1"/>
      <ellipse cx="50" cy="46" rx="24" ry="22" fill="${f}"/>${eyes(45,"#3C7A3A")}<path d="M48 53 h4 l-2 2.4Z" fill="#FF7A95"/>${smile(57)}
      <path d="M30 52 h12 M30 56 h12 M58 52 h12 M58 56 h12" stroke="${d}" stroke-width="1" opacity=".8"/>`; break;
    case "panda": s += `<circle cx="31" cy="27" r="8" fill="#24233A"/><circle cx="69" cy="27" r="8" fill="#24233A"/><ellipse cx="50" cy="46" rx="24" ry="22" fill="#fff"/>
      <ellipse cx="40" cy="46" rx="6" ry="7.5" fill="#24233A" transform="rotate(-20 40 46)"/><ellipse cx="60" cy="46" rx="6" ry="7.5" fill="#24233A" transform="rotate(20 60 46)"/>
      <circle cx="40.5" cy="45.5" r="2.4" fill="#fff"/><circle cx="59.5" cy="45.5" r="2.4" fill="#fff"/><ellipse cx="50" cy="55" rx="3.4" ry="2.4" fill="#24233A"/>${smile(59)}`; break;
    case "lapin": s += `<ellipse cx="40" cy="16" rx="6" ry="17" fill="${f}"/><ellipse cx="60" cy="16" rx="6" ry="17" fill="${f}"/><ellipse cx="40" cy="17" rx="3" ry="12" fill="#FFB3C1"/><ellipse cx="60" cy="17" rx="3" ry="12" fill="#FFB3C1"/>
      <ellipse cx="50" cy="47" rx="23" ry="21" fill="${f}"/>${eyes(45)}<path d="M48 53 h4 l-2 2.4Z" fill="#FF7A95"/><path d="M47 58 h6 v3 h-6z" fill="#fff" stroke="#24233A" stroke-width=".8"/>`; break;
    case "ours": s += `<circle cx="31" cy="28" r="8" fill="${f}"/><circle cx="69" cy="28" r="8" fill="${f}"/><circle cx="31" cy="28" r="4" fill="${d}"/><circle cx="69" cy="28" r="4" fill="${d}"/>
      <ellipse cx="50" cy="47" rx="24" ry="22" fill="${f}"/><ellipse cx="50" cy="56" rx="10" ry="8" fill="${l}"/>${eyes(44)}<ellipse cx="50" cy="53" rx="3.4" ry="2.4" fill="#24233A"/>${smile(57.5)}`; break;
    case "chien": s += `<ellipse cx="50" cy="46" rx="23" ry="22" fill="${f}"/><path d="M27 30 Q18 42 24 58 Q32 52 32 36Z M73 30 Q82 42 76 58 Q68 52 68 36Z" fill="${d}"/>
      <ellipse cx="50" cy="56" rx="11" ry="8" fill="${l}"/>${eyes(44)}<ellipse cx="50" cy="52.5" rx="3.8" ry="2.8" fill="#24233A"/><path d="M47 60 q3 5 6 0" fill="#FF7A95"/>`; break;
    case "grenouille": s += `<circle cx="38" cy="28" r="9" fill="#5CC05C"/><circle cx="62" cy="28" r="9" fill="#5CC05C"/><ellipse cx="50" cy="48" rx="26" ry="20" fill="#5CC05C"/>
      <circle cx="38" cy="28" r="5.5" fill="#fff"/><circle cx="62" cy="28" r="5.5" fill="#fff"/><circle cx="38.5" cy="28.5" r="3" fill="#24233A"/><circle cx="62.5" cy="28.5" r="3" fill="#24233A"/>
      <path d="M36 52 Q50 64 64 52" stroke="#24233A" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="34" cy="50" rx="3.5" ry="2" fill="#FF8FA3" opacity=".6"/><ellipse cx="66" cy="50" rx="3.5" ry="2" fill="#FF8FA3" opacity=".6"/>`; break;
    case "pingouin": s += `<ellipse cx="50" cy="46" rx="24" ry="23" fill="#2B2D42"/><path d="M33 50 C33 34 42 30 50 38 C58 30 67 34 67 50 C67 62 59 68 50 68 C41 68 33 62 33 50Z" fill="#fff"/>
      ${eyes(46)}<path d="M45 53 L55 53 L50 59Z" fill="#FF9F1C"/>`; break;
  }
  return s + avAcc(a, 45);
}
function avMascot(a){
  const c = a.mcolor, d = shade(c, -.3), l = shade(c, .5);
  let s = avBody(Object.assign({}, a, {top:"tshirt"}));
  switch (a.mascot) {
    case "robot": s += `<path d="M50 10 v8" stroke="${d}" stroke-width="2.5"/><circle cx="50" cy="9" r="3.5" fill="#FF4F8B"/>
      <rect x="27" y="18" width="46" height="46" rx="12" fill="${c}"/><rect x="33" y="28" width="34" height="24" rx="7" fill="#1E2240"/>
      <rect x="38" y="35" width="7" height="8" rx="2" fill="#5CF2FF"/><rect x="55" y="35" width="7" height="8" rx="2" fill="#5CF2FF"/><path d="M42 47 h16" stroke="#5CF2FF" stroke-width="2" stroke-linecap="round"/>
      <rect x="22" y="36" width="5" height="12" rx="2" fill="${d}"/><rect x="73" y="36" width="5" height="12" rx="2" fill="${d}"/>`; break;
    case "alien": s += `<path d="M40 22 Q34 10 30 9 M60 22 Q66 10 70 9" stroke="${d}" stroke-width="2" fill="none"/><circle cx="30" cy="9" r="3" fill="${l}"/><circle cx="70" cy="9" r="3" fill="${l}"/>
      <path d="M50 18 C68 18 74 32 72 44 C70 58 60 68 50 68 C40 68 30 58 28 44 C26 32 32 18 50 18Z" fill="${c}"/>
      <ellipse cx="40" cy="44" rx="7" ry="9" fill="#15142A" transform="rotate(-15 40 44)"/><ellipse cx="60" cy="44" rx="7" ry="9" fill="#15142A" transform="rotate(15 60 44)"/>
      <circle cx="38" cy="41" r="2" fill="#fff"/><circle cx="58" cy="41" r="2" fill="#fff"/><path d="M46 59 Q50 62 54 59" stroke="#15142A" stroke-width="1.8" fill="none" stroke-linecap="round"/>`; break;
    case "monstre": s += `<path d="M33 22 L29 10 L40 18Z M67 22 L71 10 L60 18Z" fill="#FFF3C4"/>
      <path d="M26 46 C24 28 36 18 50 18 C64 18 76 28 74 46 C76 50 72 52 74 56 C70 66 60 70 50 70 C40 70 30 66 26 56 C28 52 24 50 26 46Z" fill="${c}"/>
      <circle cx="50" cy="40" r="11" fill="#fff"/><circle cx="51" cy="41" r="6" fill="#24233A"/><circle cx="53" cy="39" r="2" fill="#fff"/>
      <path d="M38 56 Q50 66 62 56 Q50 60 38 56Z" fill="#24233A"/><path d="M42 57 l2 3 l2 -2.5 M54 57 l2 2.5 l2 -3" fill="#fff"/>`; break;
    case "etoile": s += `<path d="M50 12 L59 34 L82 35 L64 49 L70 71 L50 58 L30 71 L36 49 L18 35 L41 34Z" fill="${c}" stroke="${d}" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="44" cy="42" rx="2.6" ry="3.4" fill="#24233A"/><ellipse cx="56" cy="42" rx="2.6" ry="3.4" fill="#24233A"/><path d="M45 50 Q50 54 55 50" stroke="#24233A" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <ellipse cx="40" cy="48" rx="3" ry="1.8" fill="#FF8FA3" opacity=".7"/><ellipse cx="60" cy="48" rx="3" ry="1.8" fill="#FF8FA3" opacity=".7"/>`; break;
    case "blob": s += `<path d="M50 16 C66 16 76 30 75 46 C74 62 62 70 50 70 C36 70 25 62 25 46 C25 30 36 16 50 16Z" fill="${c}"/>
      <ellipse cx="40" cy="30" rx="6" ry="4" fill="#fff" opacity=".45"/><ellipse cx="42" cy="46" rx="4" ry="5" fill="#24233A"/><ellipse cx="58" cy="46" rx="4" ry="5" fill="#24233A"/>
      <circle cx="43.2" cy="44.5" r="1.4" fill="#fff"/><circle cx="59.2" cy="44.5" r="1.4" fill="#fff"/><path d="M45 56 Q50 61 55 56" stroke="#24233A" stroke-width="2" fill="none" stroke-linecap="round"/>`; break;
  }
  return s + avAcc(a, 44);
}
let avUid = 0;
function avatarSVG(a, size){
  const id = "av" + (++avUid);
  const inner = a.kind === "animal" ? avAnimal(a) : a.kind === "mascotte" ? avMascot(a) : avHuman(a);
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true" style="display:block">
    <defs><clipPath id="${id}"><circle cx="50" cy="50" r="50"/></clipPath>
      <radialGradient id="${id}g" cx="35%" cy="25%" r="80%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${T().a}"/></radialGradient>
      <radialGradient id="afro" cx="40%" cy="30%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient></defs>
    <g clip-path="url(#${id})"><rect width="100" height="100" fill="url(#${id}g)"/>${inner}</g></svg>`;
}
const ava = (size, a) => `<span class="ava-ring">${avatarSVG(a || S.profile.avatar, size)}</span>`;
