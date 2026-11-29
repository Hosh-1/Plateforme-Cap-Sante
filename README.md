# Cap'Santé

**Comprendre ses soins, un niveau à la fois.**

Cap'Santé est une application mobile de jeux éducatifs pour les patients de 12 à 17 ans suivis pour une maladie chronique ou une greffe. Elle transforme les consignes de soins en un parcours de jeu, avec des niveaux, des badges et des défis. L'ado arrive ainsi à ses rendez-vous mieux préparé, moins stressé et avec ses questions prêtes.

> Projet réalisé par l'équipe D dans le cadre du cours *Entrepreneuriat technologique (IND8137A)*, avec 7 étudiants de Polytechnique Montréal et 4 étudiants de HEC Montréal, en collaboration avec des infirmières du CHU Sainte-Justine.

---

## Le problème

À l'hôpital, l'information médicale est surtout donnée à l'oral, en quelques minutes, souvent dans un moment de stress. Une fois à la maison, le jeune en a oublié une bonne partie : jusqu'à 80 % de l'information médicale donnée à l'oral est oubliée presque aussitôt (Kessels, 2003).

Des outils existent déjà (plus de 400 dépliants, plus de 16 000 pages Web au CHU Sainte-Justine, les infirmières pivots), mais :

- la même information est donnée à tous les patients, peu importe leur âge ;
- elle est difficile à parcourir pour un ado ;
- **aucun outil ne mesure aujourd'hui si le patient a vraiment compris.**

Les conséquences : des rendez-vous manqués, des appels en plus au personnel et plus d'anxiété pour le jeune et sa famille.

## Notre solution

Un **parcours personnalisé par maladie**, découpé en niveaux, qui s'adresse à trois publics :

| Pour qui | Ce que Cap'Santé lui apporte |
|---|---|
| **L'ado** | Des niveaux, des badges et des défis. Il mesure son stress, prépare ses questions et connaît ses droits. |
| **Les parents** | Un résumé en images (et en audio dans la version finale), traduit dans leur langue. |
| **Les soignants** | Ils choisissent les missions de chaque patient et voient si l'information est comprise. |

L'application est **gratuite pour l'ado et sa famille**. Elle est financée par une licence annuelle payée par l'établissement ou sa Fondation.

---

## Visite de l'application

Les captures ci-dessous viennent du prototype (v0.4). L'exemple suit Léa, 15 ans, dans le parcours de **transplantation hépatique**.

### 1. Choisir son parcours

<p align="center"><img src="image/image-1.png" width="280" alt="Écran d'accueil : choix du parcours"></p>

Au premier lancement, l'ado configure l'application en cinq étapes : sa langue, son prénom, son âge et ses pronoms (facultatifs), son personnage (humain, animal ou mascotte), son univers visuel (espace, sport, mode, musique, jeux vidéo, etc.) et enfin son parcours de soins.

Dans la vraie application, c'est l'équipe soignante qui choisit le parcours avec le patient. Trois parcours sont présents dans le prototype :

- **Transplantation hépatique** : parcours complet, basé sur les cahiers du CHU Sainte-Justine (*Une histoire de foie* et *Le retour à la maison*) ;
- **Diabète de type 1** : parcours partiel ;
- **Asthme persistant ou mal contrôlé** : parcours partiel.

Dès cette étape, l'encadré **« Qui voit quoi ? »** explique que l'équipe voit le thermomètre du stress et les questions seulement aux rendez-vous, et que les parents voient seulement ce que l'ado choisit de partager.

L'âge choisi adapte le contenu : les 12 à 14 ans reçoivent l'essentiel, expliqué simplement ; les 15 à 17 ans ont en plus des encadrés « Pour aller plus loin ».

### 2. Le parcours en niveaux (onglet Parcours)

<p align="center">
  <img src="image/image-2.png" width="260" alt="Carte du parcours avant le défi du jour">
  &nbsp;&nbsp;
  <img src="image/image-3.png" width="260" alt="Carte du parcours après le défi du jour réussi">
</p>

C'est l'écran principal. On y retrouve :

- **Le profil du joueur** : son avatar, son niveau (Niv. 1) et sa barre d'XP, ainsi que sa série de jours consécutifs (🔥).
- **Le prochain rendez-vous** : ici, l'évaluation pré-greffe du 24 novembre, dans 2 jours. Les niveaux sont liés aux vrais rendez-vous du patient.
- **« Pour mes parents »** : un raccourci vers le résumé de ce que l'ado a appris.
- **Le défi du jour** : une question éclair d'une minute qui rapporte +20 XP. Une fois réussi (capture de droite), il invite l'ado à revenir le lendemain pour garder sa série.
- **La carte du parcours** : le parcours est divisé en paliers. Pour la greffe du foie, il y en a quatre : *Avant la greffe*, *La greffe*, *Le retour à la maison* et *Vers l'âge adulte*, pour 22 niveaux au total.

Chaque niveau suit la même structure :

1. **Thermomètre du stress** : « Comment tu te sens pour ton prochain rendez-vous ? », sur une échelle de 1 (calme) à 5 (très stressé). Si le stress est élevé, l'application propose de l'aide.
2. **Courtes fiches** illustrées (avec des images des cahiers du CHU et des vidéos du CHU quand elles existent).
3. **Un mini-jeu** pour vérifier la compréhension : glisser une carte (vrai ou faux, ça fait mal ou pas), attraper des objets pour remplir sa valise, remettre des étapes dans l'ordre, trouver les dangers dans une scène, placer ses médicaments sur une horloge, etc.
4. **« Et ensuite ? »** : ce qui s'en vient au prochain niveau, pour qu'il n'y ait pas de surprise.
5. **Bravo** : des étoiles et de l'XP.

À la fin de chaque palier, un **boss** (par exemple *le Brouillard des questions* ou *le Monstre du Trac*) prend la forme d'un quiz qui récapitule ce qui a été appris.

### 3. Le jour du rendez-vous (onglet Jour J)

<p align="center"><img src="image/image-4.png" width="280" alt="Écran Jour J avec la respiration guidée"></p>

L'onglet **Jour J** est pensé pour la salle d'attente, avec un **mode calme** aux couleurs plus douces. Il contient :

- **« Respire avec moi, 1 minute »** : une bulle qui grossit et rétrécit pour guider l'inspiration et l'expiration ;
- **« Ce que tu vas voir, entendre et sentir »** : une préparation sensorielle au rendez-vous (par exemple la clinique et la salle d'attente, son nom appelé, le gel froid de l'échographie, une petite piqûre pour la prise de sang) ;
- **« Mes questions à poser »** : la liste des questions que l'ado a notées, à montrer directement au médecin ou à l'infirmière.

### 4. Préparer ses questions (onglet Questions)

<p align="center"><img src="image/image-5.png" width="280" alt="Liste de questions de l'ado"></p>

Beaucoup d'ados n'osent pas poser leurs questions ou les oublient une fois devant le médecin. Ici, l'ado note tout ce qu'il ne comprend pas ou ce qui l'inquiète, à tout moment (un bouton « + Question » est aussi présent pendant chaque niveau). Par exemple :

- « Est-ce que je serai capable de voir mes amis après l'opération ? »
- « Comment vais-je me sentir après l'opération ? »
- « Vais-je avoir mal lors de la prise de sang ? »

La liste revient automatiquement le jour du rendez-vous, et l'ado coche les questions une fois qu'elles ont été posées. L'équipe soignante voit cette liste au rendez-vous ; les parents la voient seulement si l'ado l'active.

### 5. Son profil et ce qu'il partage (onglet Moi)

<p align="center"><img src="image/image-6.png" width="280" alt="Profil de Léa et réglages de partage"></p>

L'onglet **Moi** regroupe :

- **Le personnage et l'univers** de l'ado, modifiables en tout temps (✏️ Mon perso, 🎨 Mon univers, 🌍 Langue). L'XP gagnée débloque de nouveaux accessoires pour l'avatar.
- **« Résumé pour mes parents »** : une page qui résume ce que l'ado a appris, en images et traduite dans la langue des parents (traduction faite sur l'appareil). La version finale prévoit aussi un audio enregistré par une vraie voix, comme une infirmière.
- **« Ce que je partage avec mes parents »** : trois interrupteurs (mon avancement, mon thermomètre du stress, mes questions). **C'est l'ado qui décide.** Le lien « Mes droits à 14 ans » explique ce qui change au Québec selon l'âge (moins de 14 ans, 14 ans et plus, 18 ans).
- **Mes badges** : 8 badges à débloquer, par exemple *Premier pas*, *Chasseur de boss*, *En feu* (3 jours de suite), *Zen* (faire la respiration) ou *Curieux·se* (noter 3 questions).
- **Ma collection d'équipe** (parcours greffe) : des cartes à collectionner pour connaître chaque membre de l'équipe de greffe (gastro-entérologue, infirmière, chirurgien·ne, anesthésiste, diététiste, etc.).
- **« Ils et elles vivent ça aussi »** : des histoires inspirantes de patients du CHU et de personnalités qui vivent avec la même condition.
- **Le défi autonomie** annuel, pour préparer le passage vers les soins pour adultes.

### 6. Les autres fonctionnalités du prototype

- **Communauté (onglet Commu)** : une messagerie entre jeunes qui vivent la même condition, avec des canaux (#général, #salle-d-attente, #astuces, #jeux, #victoires). Elle est **anonyme** (pseudo aléatoire comme « Loutre Turbo 12 »), **modérée par le CHU** et accessible seulement avec un code de l'hôpital.
- **Vue de l'équipe soignante** (outil de démonstration dans l'onglet Moi) : l'infirmière voit l'avancement du patient, l'évolution de son stress avant et après les niveaux, et elle **coche les missions** qui s'appliquent à ce patient. Elle peut aussi reporter un niveau qui n'est pas encore pertinent.
- **Plus de 20 langues** : l'application entière peut être traduite, y compris les langues qui s'écrivent de droite à gauche comme l'arabe.

---

## Confidentialité et Loi 25

- Les données sont minimales et hébergées au Québec ou au Canada (Loi 25).
- Avant 14 ans, le consentement parental s'applique ; **dès 14 ans, l'ado choisit lui-même ce qu'il partage** avec ses parents.
- L'équipe soignante voit le thermomètre du stress et les questions **seulement aux rendez-vous**, pas en continu.
- Cap'Santé fait de l'éducation : elle ne donne aucune recommandation de traitement propre à un patient. Elle est **complémentaire à Epic**, qui gère le dossier médical.

## Le prototype

- Prototype web (v0.4) présenté dans une maquette d'iPhone, en un seul fichier HTML.
- Les données restent dans le navigateur (stockage local) ; aucune donnée n'est envoyée.
- Des **outils de démonstration** (onglet Moi) permettent d'avancer d'un jour, de débloquer tous les niveaux, d'ajouter de l'XP, de changer de parcours ou de tout réinitialiser.
- Le contenu médical du parcours de greffe vient des cahiers du CHU Sainte-Justine. Le contenu des parcours de diabète et d'asthme est un exemple, **à valider avec les équipes soignantes**.

## Prochaines étapes

| Échéance | Étape |
|---|---|
| Hiver 2027 | Prototype testé auprès d'infirmières et d'anciens patients |
| Été 2027 | Projet pilote gratuit au CHU Sainte-Justine avec 20 à 30 patients |
| Fin 2027 | Lancement sur Android et iOS, et certifications |

## Remerciements

Merci à notre comité aviseur pour son accompagnement : Stéphanie Dion (infirmière en transplantation hépatique), Caroline Boucher (infirmière en diabète), Gladys Dominguez (infirmière clinicienne, Clinique du diabète, CHU Sainte-Justine), Mario Francisco Munoz (analyste informatique au CHU) et Kévin Albert (physiothérapeute).
