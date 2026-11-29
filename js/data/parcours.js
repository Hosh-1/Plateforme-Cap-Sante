/* =========================================================
   CONTENU DU PARCOURS (à valider avec l’équipe soignante)
   Illustrations des cahiers, vidéos du CHU, équipe de greffe
   et parcours par maladie. Chargé avant le script principal.
   ========================================================= */

// Illustrations tirées des cahiers du CHU Sainte-Justine
const CAHIER_IMG = {digestif: "images/cahiers/digestif.jpg", foie: "images/cahiers/foie.jpg", bile: "images/cahiers/bile.jpg"};

/* =========================================================
   VIDÉOS ET RESSOURCES DU CHU SAINTE-JUSTINE
   ========================================================= */
const VID = {
  chir: {t:"Se préparer à une chirurgie au CHU Sainte-Justine", d:"Les vidéos explicatives du CHU sur le bloc opératoire.", url:"https://www.chusj.org/fr/Visite-sejour/se-preparer-chirurgie-intervention"},
  eli: {t:"L’opération d’Éli", d:"L’album du CHU qui raconte une opération, étape par étape.", url:"https://chusj.org/CORPO/files/3c/3c0585ac-ff7e-409c-9ca6-3a6a1f5efd9d.pdf"},
  toutdoux: {t:"Stratégies Tout doux", d:"Les trucs du CHU pour des piqûres et des soins plus doux.", url:"https://www.chusj.org/fr/soins-services/D/Douleur/Tout-doux-Pour-des-soins-en-douceur/Strategies-Tout-doux"}
};

/* =========================================================
   ÉQUIPE DE GREFFE (cahier « Une histoire de foie »)
   ========================================================= */
const EQUIPE = [
  {id:"gastro", em:"🔬", t:"Gastro-entérologue", d:"Le médecin de ton foie. Il évalue ta maladie, t’inscrit sur la liste et te suit toute ta vie."},
  {id:"pivot", em:"🧭", t:"Infirmière", d:"Ta première ressource. Elle t’explique chaque étape et répond à tes questions."},
  {id:"psy", em:"💬", t:"Pédopsychiatre", d:"T’aide à te préparer et à parler de ce que tu ressens."},
  {id:"ts", em:"🤝", t:"Travailleuse sociale", d:"Aide ta famille pour le transport, l’hébergement et l’argent."},
  {id:"chir", em:"🩺", t:"Chirurgien·ne", d:"Fait l’opération et te suit après."},
  {id:"anest", em:"😴", t:"Anesthésiste", d:"T’endort et surveille ton cœur et ta pression pendant toute l’opération."},
  {id:"diet", em:"🥗", t:"Diététiste", d:"Adapte tes repas avant et après la greffe."},
  {id:"dent", em:"🦷", t:"Dentiste", d:"Soigne tes dents : une bouche en santé, c’est moins d’infections."}
];

/* =========================================================
   PARCOURS
   Types de jeux : foie, memory, catch, scene, swipe, defense, clock,
   assiette, ordre, inhaler, sens, pictos, emotions, scenario, autonomie
   (+ boss de fin de palier)
   ========================================================= */
const SRC = "Cahiers « Une histoire de foie » et « Le retour à la maison », CHU Sainte-Justine";
const PARCOURS = {
greffe:{
  nom:"Transplantation hépatique", court:"Greffe du foie", em:"🫶", source:SRC,
  paliers:[
  {titre:"Avant la greffe", sous:"Comprendre et se préparer", niveaux:[
    {id:"g1", em:"🏭", titre:"Ton foie, l’usine du corps", jeu:{type:"foie"},
      slides:[
        {em:"🧭", t:"Le plus gros organe", txt:"Ton foie est le plus gros organe de ton corps. Il est en haut à droite de ton ventre, caché derrière tes côtes qui le protègent.", img:"digestif", cap:"Le système digestif. Image : cahier « Une histoire de foie », CHU Sainte-Justine."},
        {em:"🏭", t:"Une usine à 5 métiers", txt:"Produire (des protéines et la bile), régulariser (le sucre et des hormones), entreposer (du sucre, des vitamines et du fer), transformer (les vieux globules rouges) et nettoyer (les médicaments usés et les bactéries).", img:"foie", cap:"Le foie et ses vaisseaux sanguins. Image : cahier du CHU."},
        {em:"🟡", t:"Pourquoi la peau devient jaune", txt:"Quand le foie est malade, il élimine mal la bilirubine. Elle s’accumule et colore la peau et les yeux en jaune : c’est la jaunisse.", plus:"C’est aussi la bilirubine qui donne leur couleur brune aux selles. Des selles très pâles sont donc un signe à surveiller.", img:"bile", cap:"La bile passe du foie à l’intestin. Image : cahier du CHU."},
        {em:"🔁", t:"Pourquoi une greffe ?", txt:"Aucun appareil ne peut remplacer un foie très malade. Quand les médicaments ne suffisent plus, l’équipe peut proposer de le remplacer par un foie en santé.", plus:"On peut réduire un foie d’adulte à la bonne taille. Ça augmente les chances de trouver un donneur compatible."}],
      ensuite:"L’évaluation pré-greffe : environ 5 jours pour rencontrer ton équipe et passer des examens.",
      parent:{fr:"J’ai appris les 5 métiers du foie et pourquoi une greffe est proposée.", en:"I learned the liver’s 5 jobs and why a transplant is proposed."}},
    {id:"g2", em:"🃏", titre:"L’évaluation pré-greffe", rdv:{j:2, quoi:"Évaluation pré-greffe", lieu:"Clinique de greffe hépatique"}, jeu:{type:"memory"},
      slides:[
        {em:"🗓️", t:"Environ 5 jours", txt:"Pendant à peu près cinq jours, tu passes des examens et tu rencontres l’équipe de greffe. Le but : savoir si une greffe est la bonne solution pour toi maintenant."},
        {em:"👥", t:"Une grande équipe", txt:"Gastro-entérologue, infirmière, pédopsychiatre, travailleuse sociale, chirurgien·ne, et d’autres comme l’anesthésiste, la diététiste ou le dentiste. Chacun regarde une partie de ta santé."}],
      sens:{voir:["La clinique et la salle d’attente","Plusieurs professionnels, un à la fois","Des appareils d’examen avec des écrans"],
            entendre:["Ton nom appelé pour ton tour","Des questions sur ta santé, l’école et ta famille","Des explications sur la greffe"],
            sentir:["Quelques petites piqûres pour les prises de sang","Le gel froid de l’échographie","De la fatigue : ce sont de longues journées"]},
      ensuite:"Les examens du bilan : lesquels font un peu mal, et lesquels pas du tout.",
      parent:{fr:"J’ai appris à quoi sert l’évaluation pré-greffe et qui fait partie de mon équipe.", en:"I learned what the pre-transplant assessment is for and who is on my team."}},
    {id:"g3", em:"🔬", titre:"Les examens du bilan", video:"toutdoux",
      slides:[
        {em:"🧪", t:"Tout un bilan", txt:"Prises de sang, collecte d’urine, échographie Doppler, scan, radiographie du poignet, test PPD et un test qui mesure le travail de tes reins."},
        {em:"💡", t:"Tu as le droit de demander", txt:"Avant chaque examen, tu peux demander : « Ça sert à quoi ? Est-ce que ça fait mal ? Ça dure combien de temps ? »", plus:"La radiographie du poignet vérifie la croissance de tes os. Le test PPD vérifie si tu as déjà été en contact avec la tuberculose."}],
      jeu:{type:"swipe", consigne:"Ça fait mal ou pas ? Glisse la carte !",
        zones:[{k:"n",t:"⬅ Pas de douleur",c:"var(--vert)"},{k:"p",t:"Petite piqûre ➡",c:"var(--orange)"}],
        items:[
          {t:"🔊 Échographie", z:"n", why:"Un gel froid et une sonde sur ton ventre. Ça ne fait pas mal."},
          {t:"🍩 Scan", z:"n", why:"Tu restes couché·e sans bouger dans un grand anneau. Aucune douleur."},
          {t:"🩸 Prise de sang", z:"p", why:"Une petite piqûre de quelques secondes. Demande les trucs Tout doux !"},
          {t:"✋ Radiographie du poignet", z:"n", why:"Une photo de tes os, sans douleur."},
          {t:"💉 Test PPD", z:"p", why:"Une toute petite piqûre sous la peau de l’avant-bras."},
          {t:"🧴 Collecte d’urine", z:"n", why:"Tu fais pipi dans un contenant. Rien de douloureux."}]},
      ensuite:"Le comité et la liste d’attente de Québec-Transplant.",
      parent:{fr:"J’ai découvert les examens du bilan et ceux qui ne font pas mal.", en:"I learned about the assessment tests and which ones don’t hurt."}},
    {id:"g4", em:"🎒", titre:"Le comité et la liste", rdv:{j:12, quoi:"Rencontre avec l’infirmière", lieu:"Clinique de greffe hépatique"},
      slides:[
        {em:"🤝", t:"Le comité d’évaluation", txt:"Après ton bilan, tous les spécialistes se réunissent pour décider si la greffe est la meilleure option maintenant. Un membre de l’équipe vous annonce la décision."},
        {em:"📋", t:"Québec-Transplant", txt:"Si la greffe est choisie, ton gastro-entérologue t’inscrit sur la liste de Québec-Transplant. Cet organisme cherche les organes partout au Québec, au Canada et aux États-Unis."},
        {em:"⏳", t:"Combien de temps ?", txt:"L’attente peut durer une journée ou plusieurs mois. Ça dépend du nombre de donneurs. Ton équipe te suit pendant tout ce temps."},
        {em:"🏠", t:"Si tu habites loin", txt:"Ta famille peut loger au Manoir Ronald McDonald ou à la Maison des greffés, près de l’hôpital. La travailleuse sociale aide pour le transport et les frais."}],
      jeu:{type:"catch", titre:"Ta valise prête d’avance", consigne:"Glisse la valise pour attraper ce que tu apportes. Évite le reste !",
        items:[
          {e:"🪥", t:"Brosse à dents neuve", ok:true, why:"Neuve, pour éviter les microbes."},
          {e:"🧸", t:"Objet favori", ok:true, why:"Un objet réconfortant aide beaucoup."},
          {e:"🎧", t:"Ta musique", ok:true, why:"Le cahier parle de cassettes : aujourd’hui, c’est ton téléphone et des écouteurs !"},
          {e:"🖼️", t:"Photos de famille", ok:true, why:"Pour avoir les tiens près de toi."},
          {e:"🩴", t:"Pantoufles et pyjama", ok:true, why:"Pour être à l’aise pendant ton séjour."},
          {e:"📚", t:"Livres ou jeux", ok:true, why:"Pour passer le temps."},
          {e:"🍔", t:"Gros repas", ok:false, why:"Le jour de l’appel, tu dois rester à jeun."},
          {e:"📴", t:"Téléphone éteint", ok:false, why:"L’appel peut arriver la nuit."}]},
      ensuite:"L’appel : ce qui se passe quand le téléphone sonne.",
      parent:{fr:"J’ai appris comment se passe l’inscription sur la liste et j’ai préparé ma valise.", en:"I learned how the waiting list works and packed my bag."}},
    {id:"q1", quiz:true, em:"🌫️", titre:"Boss : le Brouillard", boss:"Le Brouillard des questions",
      questions:[
        {q:"Où se trouve ton foie ?", c:["En haut à droite du ventre, derrière les côtes","Dans la poitrine, à gauche","Dans le dos"], b:0, e:"Tes côtes le protègent."},
        {q:"Lequel n’est PAS un métier du foie ?", c:["Pomper le sang","Nettoyer les médicaments usés","Entreposer des vitamines","Fabriquer la bile"], b:0, e:"C’est le cœur qui pompe le sang."},
        {q:"Combien de temps dure l’évaluation pré-greffe ?", c:["Environ 5 jours","Une heure","Six mois"], b:0, e:"Environ cinq jours d’examens et de rencontres."},
        {q:"Qui cherche un foie compatible pour toi ?", c:["Québec-Transplant","Ton école","Personne"], b:0, e:"Québec-Transplant coordonne la recherche d’organes."},
        {q:"L’attente d’un foie peut durer…", c:["D’une journée à plusieurs mois","Toujours exactement un an","Une semaine pile"], b:0, e:"Ça dépend du nombre de donneurs."}],
      parent:{fr:"J’ai battu le boss du palier 1 sur la préparation à la greffe.", en:"I beat the level 1 boss about getting ready for the transplant."}}
  ]},
  {titre:"La greffe", sous:"L’appel, l’opération et le réveil", niveaux:[
    {id:"g5", em:"📞", titre:"L’appel",
      slides:[
        {em:"💓", t:"Le téléphone sonne", txt:"De jour ou de nuit, une personne de l’équipe vous appelle : un donneur est annoncé. C’est normal de ressentir de la joie et de la peur en même temps."},
        {em:"🚫", t:"Les consignes", txt:"Tu restes à jeun : rien à manger, rien à boire. Ta famille organise le transport le plus rapide et la garde des frères et sœurs, puis vous prenez la valise prête d’avance."},
        {em:"🏥", t:"Où aller", txt:"Vous allez directement à l’étage que l’équipe vous indique au téléphone. Vous lui donnez aussi votre moyen de transport et votre heure d’arrivée."}],
      jeu:{type:"ordre", consigne:"Vite ! Remets les étapes dans l’ordre, de l’appel jusqu’à l’hôpital.",
        steps:["📞 Répondre à l’appel","🚫 Arrêter de manger et de boire","👨‍👩‍👧 Organiser la garde et le transport","🎒 Prendre la valise prête","🏥 Aller directement à l’étage indiqué"]},
      ensuite:"L’arrivée à l’hôpital et l’opération.",
      parent:{fr:"J’ai appris quoi faire quand l’appel pour la greffe arrive.", en:"I learned what to do when the transplant call comes."}},
    {id:"g6", em:"🛏️", titre:"L’arrivée et l’opération", video:"chir", video2:"eli",
      slides:[
        {em:"🩺", t:"À ton arrivée", txt:"Un médecin vérifie que tu n’as pas d’infection. Radiographie des poumons, prise de sang, un petit tube (cathéter) dans une veine, puis un bain avec un savon désinfectant."},
        {em:"👥", t:"Deux équipes en même temps", txt:"Une équipe va chercher le foie du donneur pendant que l’autre te prépare. Quand le foie est jugé excellent, l’opération commence."},
        {em:"⏱️", t:"9 à 12 heures", txt:"L’anesthésiste prend environ 2 heures pour t’endormir et installer les appareils. Ensuite, l’opération dure plusieurs heures. Tu dors tout le long et tu ne sens rien.", plus:"Très rarement, l’opération est annulée parce que le foie ne convient plus. Tu rentres à la maison et tu attends un autre appel. Ce n’est la faute de personne."}],
      sens:{voir:["Une salle très éclairée","Des personnes en bonnet et en masque","Des écrans et des machines"],
            entendre:["Des bips de machines","L’anesthésiste qui te parle doucement","L’équipe qui se présente"],
            sentir:["Un masque ou un petit soluté dans la main","Il fait parfois frais dans la salle","Tu t’endors en quelques secondes"]},
      jeu:{type:"swipe", consigne:"Vrai ou faux ? Glisse la carte !",
        zones:[{k:"f",t:"⬅ Faux",c:"var(--rouge)"},{k:"v",t:"Vrai ➡",c:"var(--vert)"}],
        items:[
          {t:"Je vais sentir l’opération.", z:"f", why:"Grâce à l’anesthésie, tu dors et tu ne sens rien."},
          {t:"Il y a deux équipes de chirurgie.", z:"v", why:"Une pour le foie du donneur, une pour toi."},
          {t:"L’opération dure environ 10 minutes.", z:"f", why:"Elle dure de 9 à 12 heures environ."},
          {t:"On me donne un bain avec un savon spécial avant.", z:"v", why:"Un savon désinfectant, pour éloigner les microbes."},
          {t:"Si le foie ne convient pas, c’est ma faute.", z:"f", why:"Ce n’est la faute de personne. On attend simplement un autre appel."}]},
      ensuite:"Le réveil aux soins intensifs.",
      parent:{fr:"J’ai appris comment se passe l’arrivée à l’hôpital et l’opération.", en:"I learned how arrival at the hospital and the surgery work."}},
    {id:"g7", em:"🖥️", titre:"Les soins intensifs", jeu:{type:"pictos"},
      slides:[
        {em:"👩‍⚕️", t:"Environ une semaine", txt:"Après l’opération, tu vas directement aux soins intensifs. Une infirmière reste près de toi tout le temps."},
        {em:"😶", t:"Un tube pour respirer", txt:"Pendant 24 à 48 heures, une machine t’aide à respirer avec un tube dans la bouche ou le nez. Tu ne pourras pas parler pendant ce temps. Pas de panique : on peut communiquer avec des images !"},
        {em:"🔌", t:"Tubes et capteurs", txt:"Un tube du nez à l’estomac contre les nausées, une sonde pour l’urine, des drains sur le ventre et des cathéters dans les bras et le cou. On les retire un à un."},
        {em:"💊", t:"La douleur et les visites", txt:"Tu reçois des médicaments contre la douleur régulièrement. Tes parents et tes grands-parents peuvent venir te voir."}],
      sens:{voir:["Un écran avec ton rythme cardiaque et ta pression","Des tubes reliés à tes bras et à ton ventre","Tes parents, dès que c’est possible"],
            entendre:["Des alarmes qui sonnent souvent : la plupart ne sont pas graves","L’infirmière qui t’explique ce qu’elle fait","La machine qui t’aide à respirer"],
            sentir:["De la douleur au ventre, qu’on soulage","Le tube dans la gorge, qu’on enlève vite","Beaucoup de fatigue les premiers jours"]},
      ensuite:"L’unité de soins : ta chambre et la chasse aux microbes.",
      parent:{fr:"J’ai appris comment communiquer aux soins intensifs quand je ne peux pas parler.", en:"I learned how to communicate in intensive care when I can’t talk."}},
    {id:"g8", em:"🧼", titre:"L’unité de soins",
      slides:[
        {em:"🛏️", t:"Ta chambre", txt:"Dès que possible, tu passes à l’unité de soins, dans une chambre privée. Tu continues à récupérer et tes parents peuvent être là en tout temps."},
        {em:"🧼", t:"Stop aux microbes", txt:"Tes médicaments anti-rejet te rendent plus fragile aux infections. Tout le monde se lave les mains avant de te toucher. Tu portes un masque quand tu sors de ta chambre."},
        {em:"👫", t:"Frères et sœurs", txt:"Ils peuvent venir te voir à certaines conditions : s’ils ne sont pas malades et n’ont pas été en contact avec la varicelle."}],
      jeu:{type:"swipe", consigne:"À l’unité de soins : OK ou pas OK ?",
        zones:[{k:"n",t:"⬅ Pas OK",c:"var(--rouge)"},{k:"o",t:"OK ➡",c:"var(--vert)"}],
        items:[
          {t:"Tout le monde se lave les mains avant de me toucher.", z:"o", why:"C’est la mesure la plus importante contre les infections."},
          {t:"Je porte un masque quand je sors de ma chambre.", z:"o", why:"Ça protège ton nouveau foie des microbes."},
          {t:"Mon cousin qui a la varicelle vient me voir.", z:"n", why:"La varicelle est très contagieuse et dangereuse pour toi."},
          {t:"Je vais à la salle de jeux avec les autres enfants dès le début.", z:"n", why:"Au début, la salle de jeux est évitée pour limiter les microbes."},
          {t:"Mes repas arrivent emballés.", z:"o", why:"Une nourriture emballée et individuelle, c’est plus sûr."}]},
      ensuite:"Le retour à la maison, en commençant par tes émotions.",
      parent:{fr:"J’ai appris les règles contre les microbes à l’unité de soins.", en:"I learned the germ rules on the hospital unit."}},
    {id:"q2", quiz:true, em:"👹", titre:"Boss : le Monstre du Trac", boss:"Le Monstre du Trac",
      questions:[
        {q:"Quand l’appel arrive, tu dois…", c:["Rester à jeun","Manger un gros repas","Dormir encore un peu"], b:0, e:"Il faut l’estomac vide pour l’anesthésie."},
        {q:"Combien de temps dure l’opération environ ?", c:["9 à 12 heures","30 minutes","3 jours"], b:0, e:"C’est une longue opération, et tu dors tout le long."},
        {q:"Combien de temps environ aux soins intensifs ?", c:["Environ une semaine","Un mois","Une heure"], b:0, e:"Puis tu passes à l’unité de soins."},
        {q:"Pourquoi tu ne peux pas parler au réveil ?", c:["Un tube t’aide à respirer pendant 24 à 48 h","On te l’interdit","Tu as perdu ta voix pour toujours"], b:0, e:"On l’enlève dès que tu respires bien seul·e."},
        {q:"Quelle est la mesure la plus importante contre les infections ?", c:["Le lavage des mains","Prendre des vitamines","Fermer la fenêtre"], b:0, e:"Le cahier du CHU le répète : se laver les mains avant tout contact."}],
      parent:{fr:"J’ai battu le boss du palier 2 sur le jour de la greffe.", en:"I beat the level 2 boss about transplant day."}}
  ]},
  {titre:"Le retour à la maison", sous:"Prendre soin de ton nouveau foie", niveaux:[
    {id:"g9", em:"🌦️", titre:"Tes émotions", jeu:{type:"emotions"},
      slides:[
        {em:"🌦️", t:"Plein d’émotions", txt:"Tu auras sûrement plus d’énergie. Mais c’est normal d’être triste, fâché·e ou de mal dormir pendant un temps. Ton corps et ta tête s’adaptent."},
        {em:"👨‍👩‍👧", t:"Toute la famille s’adapte", txt:"Tes parents peuvent être très fatigués. Tes frères et sœurs peuvent être un peu jaloux de l’attention que tu reçois. C’est normal et ça passe."}],
      ensuite:"Ton système de défense et les signes de rejet.",
      parent:{fr:"J’ai appris que mes émotions après la greffe sont normales et à qui en parler.", en:"I learned my feelings after the transplant are normal and who to talk to."}},
    {id:"g10", em:"🛡️", titre:"Ton système de défense", jeu:{type:"defense"},
      slides:[
        {em:"🧱", t:"Tes globules blancs", txt:"Ton système immunitaire te défend contre les virus et les bactéries. Mais il voit ton nouveau foie comme un envahisseur et voudrait l’attaquer."},
        {em:"💊", t:"Les anti-rejet", txt:"Les immunosuppresseurs, comme le tacrolimus, calment tes défenses pour protéger ton foie. On les prend toute la vie."},
        {em:"🔎", t:"5 signes de rejet", txt:"Peau ou blanc des yeux plus jaunes, urine foncée, selles blanches ou pâles, fièvre au-dessus de 38,5 °C, mal de ventre avec fatigue. Si tu les vois, tu appelles l’équipe.", plus:"Ces signes ne veulent pas toujours dire un rejet : ça peut être une infection ou un autre problème. Et un rejet se traite avec des médicaments plus forts."}],
      ensuite:"La chasse aux microbes à la maison.",
      parent:{fr:"J’ai appris pourquoi je prends des anti-rejet et les 5 signes de rejet à surveiller.", en:"I learned why I take anti-rejection medicine and the 5 signs of rejection."}},
    {id:"g11", em:"🦠", titre:"Chasse aux microbes",
      slides:[
        {em:"🦠", t:"Où vivent les microbes ?", txt:"Dans la salive, le sang, l’urine, les gouttelettes quand on tousse, mais aussi dans la nourriture, la poussière et l’eau sale. Ils entrent par la bouche, le nez, les yeux ou une plaie."},
        {em:"📆", t:"Les 6 premiers mois", txt:"Évite les gens malades et les foules. Pas de bisous sur la bouche, un masque quand tu viens à l’hôpital, pas de piscine publique ni de lac. L’école reprend quand ton médecin est d’accord."},
        {em:"♾️", t:"Pour toute la vie", txt:"Lave tes mains avant de manger, après la toilette et après avoir toussé. Avec les animaux : attention aux griffures, aux léchages au visage et à la litière du chat."}],
      jeu:{type:"scene", titre:"Les 6 premiers mois", consigne:"Trouve les 6 situations à éviter pendant les 6 premiers mois !",
        items:[
          {e:"🛍️", t:"Centre d’achat bondé", ok:true, why:"Évite les foules les 6 premiers mois."},
          {e:"🏊", t:"Piscine publique", ok:true, why:"Pas de piscine publique ni de lac pendant 6 mois."},
          {e:"🤒", t:"Ami avec la varicelle", ok:true, why:"Très contagieuse. Avise ton équipe si tu as été en contact."},
          {e:"💋", t:"Bisou d’un visiteur", ok:true, why:"Pas de bisous sur la bouche ou le visage."},
          {e:"🐈", t:"Litière du chat", ok:true, why:"Elle peut transmettre la toxoplasmose : lave bien tes mains."},
          {e:"🐢", t:"Tortue", ok:true, why:"Les tortues portent souvent des microbes."},
          {e:"📚", t:"Lire", ok:false, why:"Aucun problème !"},
          {e:"🎮", t:"Jeux vidéo", ok:false, why:"Aucun problème, amuse-toi !"},
          {e:"🎨", t:"Dessiner", ok:false, why:"Aucun problème !"},
          {e:"🧼", t:"Savon", ok:false, why:"Au contraire : le lavage des mains te protège."}]},
      ensuite:"Tes médicaments, au bon moment.",
      parent:{fr:"J’ai appris comment éviter les infections les 6 premiers mois et pour toute la vie.", en:"I learned how to avoid infections in the first 6 months and for life."}},
    {id:"g12", em:"⏰", titre:"Tes médicaments", jeu:{type:"clock", meds:[{n:"Tacrolimus", e:"🛡️", h:8},{n:"Nystatine (après le dîner)", e:"👄", h:13},{n:"Tacrolimus", e:"🛡️", h:20}]},
      slides:[
        {em:"🕗", t:"Aux mêmes heures", txt:"Le tacrolimus se prend aux 12 heures, aux mêmes heures chaque jour, toujours de la même façon par rapport aux repas. Ta dose est ajustée selon tes prises de sang."},
        {em:"🍊", t:"Jamais de pamplemousse", txt:"Le pamplemousse change la quantité d’anti-rejet dans ton sang. Attention aussi aux mélanges de jus qui en contiennent."},
        {em:"👥", t:"Deux personnes qui savent", txt:"Au moins deux personnes doivent connaître tes médicaments. Garde toujours une réserve et utilise une seule pharmacie."}],
      ensuite:"Que faire si tu oublies une dose, si tu vomis ou si tu fais de la fièvre ?",
      parent:{fr:"J’ai appris à prendre mes anti-rejet aux mêmes heures, sans pamplemousse.", en:"I learned to take my medicine at the same times, with no grapefruit."}},
    {id:"g13", em:"🧭", titre:"Que faire si…", jeu:{type:"scenario"},
      slides:[{em:"🤔", t:"Les imprévus arrivent", txt:"Une dose oubliée, un vomissement, de la fièvre… Il y a une bonne façon de réagir à chaque fois. On s’entraîne !"}],
      ensuite:"La vie active : sports, alimentation et hygiène.",
      parent:{fr:"Je me suis entraîné·e à réagir à une dose oubliée, un vomissement ou de la fièvre.", en:"I practiced what to do about a missed dose, vomiting or fever."}},
    {id:"g14", em:"🚴", titre:"La vie active",
      slides:[
        {em:"🏃", t:"Bouger, petit à petit", txt:"Reprendre tes activités te fait du bien. Pendant les 6 premiers mois, évite les sports violents et de contact comme le hockey, le football ou le judo."},
        {em:"🧂", t:"Ton assiette", txt:"Pas de sel ajouté et peu d’aliments très salés, à cause de la pression. Limite aussi le très gras et le très sucré, comme la poutine : la prednisone donne faim."},
        {em:"🦷", t:"Prendre soin de toi", txt:"Brosse tes dents après chaque repas, va chez le dentiste aux 6 mois et mets de la crème solaire si tu prends de la prednisone."}],
      jeu:{type:"swipe", consigne:"Pendant les 6 premiers mois : OK ou pas encore ?",
        zones:[{k:"n",t:"⬅ Pas encore",c:"var(--orange)"},{k:"o",t:"OK ➡",c:"var(--vert)"}],
        items:[
          {t:"🏒 Hockey", z:"n", why:"Sport de contact : on attend 6 mois."},
          {t:"🥋 Judo", z:"n", why:"Sport de contact : on attend 6 mois."},
          {t:"🚶 Marche et vélo tranquille", z:"o", why:"Parfait pour reprendre petit à petit."},
          {t:"💃 Danse", z:"o", why:"Pas de contact : vas-y doucement."},
          {t:"🏈 Football", z:"n", why:"Sport de contact : on attend 6 mois."}]},
      ensuite:"Les suivis à l’hôpital.",
      parent:{fr:"J’ai appris quels sports attendre et comment bien manger après la greffe.", en:"I learned which sports to wait for and how to eat well after the transplant."}},
    {id:"g15", em:"📅", titre:"Les suivis", rdv:{j:75, quoi:"Suivi en clinique de greffe", lieu:"Clinique de greffe hépatique"}, video:"toutdoux",
      slides:[
        {em:"🩸", t:"Des prises de sang régulières", txt:"Elles vérifient ton foie, tes reins, tes globules et la quantité d’anti-rejet dans ton sang. Elles peuvent se faire près de chez toi."},
        {em:"🔬", t:"D’autres examens", txt:"Échographie du foie, test des reins une fois par année, dentiste aux 6 mois, ophtalmologiste une fois par année si tu prends de la prednisone. Une biopsie seulement s’il y a un problème."}],
      sens:{voir:["Le laboratoire de prélèvement","Un garrot autour de ton bras"],entendre:["« Petite piqûre ! »","Ton nom appelé"],sentir:["Une piqûre de quelques secondes","Le garrot qui serre un peu"]},
      jeu:{type:"ordre", consigne:"Ton matin de prise de sang : remets les étapes dans l’ordre.",
        steps:["⏰ Je me lève","✋ Je ne prends pas encore mon anti-rejet","🩸 Je fais ma prise de sang","💊 Je prends mon anti-rejet juste après"]},
      ensuite:"Quand appeler ton équipe.",
      parent:{fr:"J’ai appris pourquoi je prends mon anti-rejet après ma prise de sang du matin.", en:"I learned why I take my medicine after my morning blood test."}},
    {id:"g16", em:"☎️", titre:"Quand appeler l’équipe",
      slides:[{em:"☎️", t:"Tu peux toujours appeler", txt:"Ton équipe veut savoir si quelque chose cloche : fièvre, signes de rejet, plaie qui s’infecte, erreur de médicament, contact avec la varicelle, allergie ou sang dans les selles."}],
      jeu:{type:"swipe", consigne:"Tu appelles tout de suite, ou ça peut attendre ton rendez-vous ?",
        zones:[{k:"a",t:"⬅ J’attends mon rendez-vous",c:"var(--bleu)"},{k:"c",t:"J’appelle ➡",c:"var(--rouge)"}],
        items:[
          {t:"🌡️ Fièvre à 38,7 °C", z:"c", why:"Au-dessus de 38,5 °C, on appelle."},
          {t:"🟡 Mes yeux sont plus jaunes", z:"c", why:"C’est un signe possible de rejet."},
          {t:"🤒 J’ai été en contact avec la varicelle", z:"c", why:"Il faut parfois un traitement rapide."},
          {t:"💊 Je me suis trompé·e de médicament", z:"c", why:"Une erreur de médicament, ça se signale tout de suite."},
          {t:"🏒 Quand pourrai-je refaire du hockey ?", z:"a", why:"Bonne question pour ton rendez-vous : note-la dans Mes questions !"},
          {t:"🏕️ Est-ce que je peux aller au camp l’été prochain ?", z:"a", why:"À poser au prochain rendez-vous."}]},
      ensuite:"Le boss final !",
      parent:{fr:"J’ai appris quand appeler l’équipe tout de suite et quand attendre mon rendez-vous.", en:"I learned when to call the team right away and when to wait."}},
    {id:"q3", quiz:true, em:"👑", titre:"Boss : le Roi des Microbes", boss:"Le Roi des Microbes",
      questions:[
        {q:"Pourquoi ton système immunitaire est-il diminué après la greffe ?", c:["À cause des médicaments anti-rejet","Parce que le nouveau foie est fatigué","Ce n’est pas vrai"], b:0, e:"Les anti-rejet calment tes défenses pour protéger ton foie."},
        {q:"Vrai ou faux : tous les microbes sont dangereux pour une personne greffée.", c:["Faux","Vrai"], b:0, e:"Certains sont sans danger. On évite surtout ceux des gens malades."},
        {q:"Vrai ou faux : tous les animaux sont défendus.", c:["Faux","Vrai"], b:0, e:"Tu peux avoir des animaux en faisant attention : griffures, léchages, litière du chat, tortues."},
        {q:"Lequel de ces médicaments prévient le rejet ?", c:["Tacrolimus","Ursofalk","Mycostatin"], b:0, e:"L’Ursofalk aide la bile, le Mycostatin combat les champignons dans la bouche."},
        {q:"Vrai ou faux : un rejet ne se soigne jamais.", c:["Faux","Vrai"], b:0, e:"Des médicaments plus puissants existent. C’est pour ça qu’il faut appeler vite."},
        {q:"Peux-tu recevoir le vaccin contre la rougeole (RRO) ?", c:["Non, sauf avec l’accord du médecin","Oui, comme tout le monde"], b:0, e:"Les vaccins vivants sont défendus sans accord. Le vaccin contre la grippe chaque automne est recommandé."},
        {q:"À quel rythme vas-tu chez le dentiste ?", c:["Aux 6 mois","Tous les 5 ans","Seulement si j’ai mal"], b:0, e:"Une bouche en santé évite les infections."},
        {q:"Le tacrolimus peut-il affecter tes reins ?", c:["Oui, c’est pour ça qu’on les surveille","Non, jamais"], b:0, e:"Tes prises de sang vérifient aussi tes reins."}],
      parent:{fr:"J’ai battu le boss final sur la vie après la greffe.", en:"I beat the final boss about life after the transplant."}}
  ]},
  {titre:"Vers l’âge adulte", sous:"Devenir le capitaine de ta santé", optionnel:true, niveaux:[
    {id:"t1", em:"🧑‍✈️", titre:"Le capitaine de ta santé", jeu:{type:"autonomie"},
      slides:[
        {em:"🧭", t:"Petit à petit, c’est toi qui gères", txt:"En grandissant, tu prends le relais de tes parents : connaître tes médicaments, renouveler tes ordonnances, prendre tes rendez-vous et parler seul·e avec ton médecin."},
        {em:"🆔", t:"Toujours sur toi", txt:"En cas d’accident, dis au médecin que tu es greffé·e et que tu prends des immunosuppresseurs. Un bracelet MedicAlert peut parler pour toi."}],
      ensuite:"Le passage à 18 ans.",
      parent:{fr:"J’ai fait le point sur mon autonomie avec mes médicaments et mes rendez-vous.", en:"I checked how independent I am with my medicine and appointments."}},
    {id:"t2", em:"🎓", titre:"Le passage à 18 ans",
      slides:[
        {em:"🏥", t:"Une nouvelle équipe", txt:"Vers 18 ans, ton suivi passe de l’hôpital pour enfants à une équipe pour adultes. Ton équipe prépare ce transfert avec toi, à l’avance."},
        {em:"🔒", t:"Ta vie privée", txt:"À partir de 18 ans, tes parents n’ont en principe plus accès à ton dossier médical sans ton accord."},
        {em:"🌱", t:"Ta vie d’adulte", txt:"Une personne greffée du foie peut avoir des enfants. Une grossesse se planifie avec le médecin, et la contraception se choisit avec l’équipe.", plus:"Protège-toi toujours avec le condom : tes défenses sont plus faibles face aux ITSS."}],
      jeu:{type:"swipe", consigne:"Vrai ou faux ? Glisse la carte !",
        zones:[{k:"f",t:"⬅ Faux",c:"var(--rouge)"},{k:"v",t:"Vrai ➡",c:"var(--vert)"}],
        items:[
          {t:"À 18 ans, mes parents reçoivent automatiquement mes résultats.", z:"f", why:"Ils ont besoin de ton accord."},
          {t:"Je prendrai des anti-rejet toute ma vie.", z:"v", why:"Oui, pour protéger ton foie."},
          {t:"Je peux demander à voir mon médecin seul·e.", z:"v", why:"C’est même une bonne façon de pratiquer ton autonomie."},
          {t:"Je peux arrêter mes médicaments si je me sens bien.", z:"f", why:"Jamais sans ton médecin : un rejet peut commencer sans symptômes."}]},
      ensuite:"Le boss de l’autonomie.",
      parent:{fr:"J’ai appris comment se passe le passage vers les soins pour adultes.", en:"I learned how the move to adult care works."}},
    {id:"q4", quiz:true, em:"🌀", titre:"Boss : le Labyrinthe", boss:"Le Labyrinthe de l’autonomie",
      questions:[
        {q:"Pourquoi utiliser une seule pharmacie ?", c:["Pour que le pharmacien voie toutes les interactions","Pour avoir des points","Ça ne change rien"], b:0, e:"Un dossier complet permet de repérer les mélanges dangereux."},
        {q:"En cas d’accident, tu dis au médecin…", c:["Que tu es greffé·e et que tu prends des immunosuppresseurs","Rien, c’est privé","Seulement ton nom"], b:0, e:"Il pourra appeler ton équipe de greffe."},
        {q:"Ta réserve de médicaments baisse. Tu…", c:["Fais renouveler avant d’en manquer","Attends d’être à zéro","Coupes tes doses en deux"], b:0, e:"Ne jamais manquer d’anti-rejet."}],
      parent:{fr:"J’ai battu le boss de l’autonomie.", en:"I beat the independence boss."}}
  ]}],
  defis:[
    {q:"Combien de temps dure environ l’évaluation pré-greffe ?", c:["Environ 5 jours","Une heure","Un mois"], b:0, e:"Cinq jours d’examens et de rencontres avec l’équipe."},
    {q:"Qui cherche un foie pour toi au Québec ?", c:["Québec-Transplant","Ton médecin de famille","Ton école"], b:0, e:"Cet organisme coordonne les dons d’organes."},
    {q:"Le tacrolimus se prend…", c:["Aux 12 heures, aux mêmes heures","Quand j’y pense","Seulement si j’ai mal"], b:0, e:"La régularité garde la bonne quantité dans ton sang."},
    {q:"Quel fruit faut-il éviter avec ton anti-rejet ?", c:["Le pamplemousse","La banane","La pomme"], b:0, e:"Le pamplemousse change la quantité de médicament dans ton sang."},
    {q:"Tu fais de la fièvre. Quel médicament peux-tu prendre ?", c:["De l’acétaminophène (Tylenol)","De l’aspirine"], b:0, e:"Jamais d’aspirine sans l’accord de ton médecin. Et au-dessus de 38,5 °C, tu appelles l’équipe."},
    {q:"Ta prise de sang du matin se fait…", c:["Avant ta dose d’anti-rejet","Après ta dose d’anti-rejet"], b:0, e:"Elle mesure ce qui reste dans ton sang avant la dose."},
    {q:"Le foie est l’organe le plus…", c:["Gros du corps","Petit du corps","Bruyant du corps"], b:0, e:"C’est le plus gros organe du corps !"}],
  inspirations:[
    {em:"🌟", t:"Jennily", tag:"Patiente du CHU Sainte-Justine", age:"tous", d:"Greffée du foie à Sainte-Justine, elle a retrouvé son enfance. Sa mère rappelle que tout a été possible grâce à quelqu’un qui avait signé sa carte de don.", url:"https://www.fondationstejustine.org/nouvelle/18e-edition-du-grand-sapin-de-sainte-justine-575-000-lumieres-a-allumer-dici-le-11-decembre/"},
    {em:"🤝", t:"Giancarlo et son oncle Vito", tag:"Histoire du CHU Sainte-Justine", age:"tous", d:"Un premier foie n’était pas adéquat et tout le monde était déçu. Puis son oncle lui a donné une partie de son foie, lors d’une opération de 15 heures.", url:"https://www.fondationstejustine.org/blogue/le-fil-invisible/"},
    {em:"🏂", t:"Chris Klug", tag:"Snowboardeur, greffe du foie", age:"12-14", d:"Greffé du foie en 2000, il a gagné une médaille olympique en 2002, moins de deux ans plus tard."},
    {em:"🎤", t:"Selena Gomez", tag:"Chanteuse et actrice, greffe de rein", age:"15-17", d:"En 2017, elle a reçu un rein donné par son amie Francia Raísa. Elle en parle ouvertement."},
    {em:"🏀", t:"Alonzo Mourning", tag:"Joueur NBA, greffe de rein", age:"15-17", d:"Greffé en 2003, il est revenu au jeu et a gagné le championnat de la NBA en 2006."},
    {em:"🎮", t:"Ton créateur ou ta créatrice de contenu ?", tag:"À choisir avec le CHU", age:"12-14", todo:true, d:"Un streamer ou une streameuse qui vit avec une greffe : à sélectionner et valider avec l’équipe avant de l’afficher."}]
},

diabete:{
  nom:"Diabète de type 1", court:"Diabète type 1", em:"🩸", source:"Contenu d’exemple, à valider avec la clinique de diabète",
  paliers:[
  {titre:"Comprendre", sous:"Le sucre et l’insuline", niveaux:[
    {id:"d1", em:"🔑", titre:"Le sucre et l’insuline",
      slides:[
        {em:"⚡", t:"Le sucre, c’est ton carburant", txt:"Ce que tu manges devient du sucre dans ton sang. Tes cellules s’en servent comme énergie."},
        {em:"🔑", t:"L’insuline, c’est la clé", txt:"L’insuline ouvre la porte des cellules pour faire entrer le sucre. Avec le diabète de type 1, ton pancréas n’en fabrique plus : tu la reçois en injection ou avec une pompe."}],
      jeu:{type:"swipe", consigne:"Bas, dans la cible ou haut ? (Cible d’exemple : 4 à 10 mmol/L)",
        zones:[{k:"b",t:"⬅ Bas",c:"var(--orange)"},{k:"h",t:"Haut ➡",c:"var(--rouge)"},{k:"c",t:"⬆ Dans la cible",c:"var(--vert)"}],
        items:[{t:"3,2 mmol/L",z:"b",why:"Sous 4, c’est une hypoglycémie : il faut du sucre rapide."},{t:"6,5 mmol/L",z:"c",why:"Parfait, c’est dans la cible."},{t:"15,8 mmol/L",z:"h",why:"C’est haut. On suit le plan de son équipe."},{t:"9,1 mmol/L",z:"c",why:"Encore dans la cible de l’exemple."}]},
      ensuite:"Mesurer ta glycémie, étape par étape.",
      parent:{fr:"J’ai appris le rôle du sucre et de l’insuline.", en:"I learned what sugar and insulin do."}},
    {id:"d2", em:"🩸", titre:"Mesurer sa glycémie", rdv:{j:2, quoi:"Enseignement en clinique de diabète", lieu:"Clinique de diabète"},
      slides:[{em:"📟", t:"Lecteur ou capteur", txt:"Tu peux mesurer avec une petite piqûre au bout du doigt ou avec un capteur collé sur la peau qui mesure en continu."}],
      sens:{voir:["Ton lecteur ou ton capteur","Une infirmière qui te montre le geste"],entendre:["Le bip du lecteur","Des explications sur tes chiffres"],sentir:["Une petite piqûre sur le côté du doigt","Rien de spécial avec un capteur une fois posé"]},
      jeu:{type:"ordre", consigne:"Vite ! Remets les étapes dans l’ordre.", steps:["🧼 Se laver les mains","📟 Préparer le lecteur","👆 Piquer le côté du doigt","🩸 Déposer la goutte","📝 Lire et noter le résultat"]},
      ensuite:"Composer ton assiette.",
      parent:{fr:"J’ai appris à mesurer ma glycémie.", en:"I learned how to check my blood sugar."}},
    {id:"dq1", quiz:true, em:"🏆", titre:"Boss du palier 1", boss:"Le Boss du palier",
      questions:[
        {q:"Une glycémie de 3,2 mmol/L, c’est…", c:["Bas","Dans la cible","Haut"], b:0, e:"C’est une hypoglycémie."},
        {q:"L’insuline sert à…", c:["Faire entrer le sucre dans les cellules","Faire monter le sucre","Remplacer un repas"], b:0, e:"C’est la clé des cellules."}],
      parent:{fr:"J’ai battu le premier boss du diabète.", en:"I completed the first diabetes review."}}
  ]},
  {titre:"Au quotidien", sous:"Repas, hypo, école", niveaux:[
    {id:"d3", em:"🍽️", titre:"Composer son assiette", jeu:{type:"assiette"},
      slides:[{em:"🍞", t:"Les glucides", txt:"Pain, pâtes, fruits, jus : ce sont des glucides. Ils font monter ton sucre. Les jus montent très vite, les pâtes plus lentement."}],
      ensuite:"Reconnaître une hypoglycémie et réagir vite.",
      parent:{fr:"J’ai appris quels aliments font monter mon sucre et comment l’insuline aide.", en:"I learned which foods raise my sugar and how insulin helps."}},
    {id:"d4", em:"⚠️", titre:"Hypo ou hyper ?",
      slides:[{em:"🍬", t:"La règle des 15", txt:"En hypoglycémie : 15 g de sucre rapide, on attend 15 minutes, on revérifie. On prévient un adulte."}],
      jeu:{type:"swipe", consigne:"Ce signe fait penser à… Glisse !",
        zones:[{k:"o",t:"⬅ Hypo (trop bas)",c:"var(--orange)"},{k:"r",t:"Hyper (trop haut) ➡",c:"var(--rouge)"}],
        items:[{t:"🫨 Tremblements",z:"o",why:"Signe typique d’un sucre trop bas."},{t:"🥤 Très soif",z:"r",why:"Le corps essaie d’éliminer le surplus de sucre."},{t:"😰 Faim soudaine et sueurs",z:"o",why:"Signes d’hypo : prends du sucre rapide."},{t:"🚽 Envie d’uriner souvent",z:"r",why:"Signe d’un sucre trop haut."}]},
      ensuite:"Sport, école et amis.",
      parent:{fr:"J’ai appris à reconnaître une hypo et une hyper.", en:"I learned to spot highs and lows."}},
    {id:"d5", em:"🏀", titre:"Sport et école", rdv:{j:14, quoi:"Suivi en clinique de diabète", lieu:"Clinique de diabète"},
      slides:[{em:"🏃", t:"Le sport fait baisser le sucre", txt:"Une collation peut être nécessaire avant ou pendant le sport. Ton plan vient de ton équipe."}],
      jeu:{type:"catch", titre:"Mon sac d’école", consigne:"Attrape ce qui doit être dans ton sac !",
        items:[{e:"📟",t:"Lecteur",ok:true,why:"Pour vérifier ta glycémie à tout moment."},{e:"🧃",t:"Sucre rapide",ok:true,why:"Ton médicament en cas d’hypo."},{e:"🍌",t:"Collation",ok:true,why:"Utile avant le sport."},{e:"💉",t:"Matériel d’insuline",ok:true,why:"Stylo ou fournitures de pompe."},{e:"🚫",t:"Aucun sucre",ok:false,why:"Le sucre rapide est ton médicament en cas d’hypo."}]},
      ensuite:"Bravo, tu as terminé ce parcours.",
      parent:{fr:"J’ai préparé mon sac d’école pour gérer mon diabète.", en:"I packed my school bag to manage my diabetes."}}
  ]}],
  defis:[{q:"Combien de sucre rapide en hypo ?",c:["15 g, puis on revérifie après 15 minutes","Un gros repas","Rien, ça passe tout seul"],b:0,e:"C’est la règle des 15."},{q:"Le sport fait souvent…",c:["Baisser la glycémie","Monter la glycémie","Rien du tout"],b:0,e:"D’où la collation avant ou pendant le sport."},{q:"Un jus de pomme agit…",c:["Très vite","Très lentement"],b:0,e:"C’est pour ça qu’il sert en hypo."}],
  inspirations:[
    {em:"🎤", t:"Nick Jonas", tag:"Chanteur, diabète de type 1", age:"15-17", d:"Diagnostiqué à 13 ans en pleine tournée. Il porte un capteur et en parle souvent à ses fans.", },
    {em:"🏒", t:"Max Domi", tag:"Hockeyeur, ancien joueur du Canadien de Montréal", age:"tous", d:"Diagnostiqué à 12 ans, il joue dans la LNH avec son diabète de type 1 et en parle aux jeunes.", },
    {em:"🎮", t:"Ton créateur ou ta créatrice de contenu ?", tag:"À choisir avec le CHU", age:"12-14", todo:true, d:"Un streamer ou une streameuse qui vit avec le diabète : à sélectionner et valider avec l’équipe avant de l’afficher."},
    {em:"👗", t:"Lila Moss", tag:"Mannequin, diabète de type 1", age:"15-17", d:"Elle a défilé avec sa pompe à insuline bien visible pour montrer qu’on n’a pas à la cacher.", }]
},
asthme:{
  nom:"Asthme persistant ou mal contrôlé", court:"Asthme", em:"🌬️", source:"Contenu d’exemple, à valider avec la clinique d’asthme",
  paliers:[
  {titre:"Comprendre", sous:"Tes poumons et tes déclencheurs", niveaux:[
    {id:"a1", em:"🔍", titre:"Tes poumons et l’asthme",
      slides:[{em:"🌬️", t:"Des bronches sensibles", txt:"Avec l’asthme, tes bronches s’irritent et se resserrent plus facilement. L’air passe moins bien."}],
      jeu:{type:"scene", titre:"Chasse aux déclencheurs", consigne:"Trouve tout ce qui peut déclencher une crise dans cette chambre !",
        items:[{e:"🚬",t:"Fumée",ok:true,why:"Un irritant majeur, même de loin."},{e:"🐈",t:"Poils de chat",ok:true,why:"Une allergie fréquente."},{e:"🌼",t:"Pollen",ok:true,why:"Surtout au printemps."},{e:"🧸",t:"Poussière",ok:true,why:"Les acariens se cachent dans les peluches."},{e:"🕯️",t:"Bougie parfumée",ok:true,why:"La fumée et les parfums irritent."},{e:"❄️",t:"Air très froid",ok:true,why:"Il irrite les bronches."},{e:"📚",t:"Livre",ok:false,why:"Aucun lien."},{e:"💧",t:"Eau",ok:false,why:"Aucun lien."},{e:"🎮",t:"Manette",ok:false,why:"Aucun lien."},{e:"🍎",t:"Pomme",ok:false,why:"Aucun lien."}]},
      ensuite:"Les trois zones : vert, jaune, rouge.",
      parent:{fr:"J’ai appris ce qu’est l’asthme et ce qui peut le déclencher.", en:"I learned what asthma is and what can trigger it."}},
    {id:"a2", em:"🚦", titre:"Les trois zones", rdv:{j:2, quoi:"Clinique d’asthme", lieu:"Clinique d’asthme"},
      slides:[{em:"🚦", t:"Ton plan d’action", txt:"Vert : tout va bien. Jaune : prends ta pompe de secours. Rouge : pompe de secours et aide tout de suite."}],
      jeu:{type:"swipe", consigne:"Dans quelle zone es-tu ? Glisse !",
        zones:[{k:"v",t:"⬅ Vert",c:"var(--vert)"},{k:"r",t:"Rouge ➡",c:"var(--rouge)"},{k:"j",t:"⬆ Jaune",c:"var(--orange)"}],
        items:[{t:"😌 Je respire bien et je dors bien",z:"v",why:"Zone verte."},{t:"😮‍💨 Je tousse et je siffle en jouant",z:"j",why:"Zone jaune : pompe de secours."},{t:"🆘 J’ai du mal à parler, mes lèvres bleuissent",z:"r",why:"Urgence : pompe de secours et 911."}]},
      ensuite:"La bonne technique de l’inhalateur.",
      parent:{fr:"J’ai appris mon plan d’action en trois zones.", en:"I learned my three-zone action plan."}},
    {id:"a3", em:"🎯", titre:"La technique de l’inhalateur", jeu:{type:"inhaler"},
      slides:[{em:"⏸️", t:"Le secret : retenir son souffle", txt:"Après avoir inspiré le médicament, tu retiens ton souffle environ 10 secondes pour qu’il se dépose dans tes poumons."}],
      ensuite:"Le boss du palier.",
      parent:{fr:"J’ai appris la bonne technique pour ma pompe.", en:"I learned the right inhaler technique."}},
    {id:"aq1", quiz:true, em:"🏆", titre:"Boss du palier 1", boss:"Le Boss du palier",
      questions:[
        {q:"Zone rouge, tu…", c:["Prends ta pompe de secours et demandes de l’aide","Continues normalement","Vas te coucher"], b:0, e:"Si ça ne s’améliore pas : 911."},
        {q:"La pompe de contrôle se prend…", c:["Tous les jours, même si tu vas bien","Seulement pendant une crise"], b:0, e:"Elle calme l’inflammation au quotidien."}],
      parent:{fr:"J’ai battu le boss de l’asthme.", en:"I completed the asthma review."}}
  ]}],
  defis:[{q:"Combien de temps retenir ton souffle après l’inhalation ?",c:["Environ 10 secondes","1 seconde","1 minute"],b:0,e:"Le médicament a le temps de se déposer dans tes poumons."},{q:"Zone jaune, tu fais quoi ?",c:["Je prends ma pompe de secours et je suis mon plan","Je continue comme si de rien n’était","J’arrête ma pompe de contrôle"],b:0,e:"Et si ça ne s’améliore pas, tu demandes de l’aide."}],
  inspirations:[
    {em:"⚽", t:"David Beckham", tag:"Légende du soccer, asthme", age:"tous", d:"Il a parlé de son asthme et de sa pompe pendant sa carrière de joueur.", },
    {em:"🏃‍♀️", t:"Paula Radcliffe", tag:"Marathonienne, asthme d’effort", age:"15-17", d:"Elle a battu des records du monde en gérant son asthme avec son plan.", }]
}
};
