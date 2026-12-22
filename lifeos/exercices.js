// Base d'exercices : haltères, banc, poulie verticale, poids du corps
const EX={
 "devIncline": {
  "n": "Développé incliné haltères",
  "mu": "Pectoraux supérieurs",
  "g": "pecs",
  "t": "db",
  "s": 4,
  "lo": 8,
  "hi": 10,
  "rest": 120,
  "work": 45,
  "u": "reps",
  "d": [
   "Banc à 30-45°. Assieds-toi avec les haltères sur les cuisses avant de t'allonger.",
   "Bras tendus au-dessus, omoplates serrées, pieds au sol.",
   "Descends lentement en écartant les coudes à 45°, jusqu'à 90° de flexion.",
   "Pousse vers le haut en expirant, sans verrouiller les coudes."
  ],
  "tips": [
   "Coudes à 45°, pas perpendiculaires — protège les épaules",
   "Contrôle la descente sur 2-3 secondes",
   "Garde les poignets droits sous la charge"
  ]
 },
 "devCouche": {
  "n": "Développé couché haltères",
  "mu": "Pectoraux",
  "g": "pecs",
  "t": "db",
  "s": 3,
  "lo": 10,
  "hi": 12,
  "rest": 90,
  "work": 40,
  "u": "reps",
  "d": [
   "Banc plat, haltères au niveau de la poitrine, paumes vers l'avant.",
   "Pieds au sol, omoplates serrées, légère cambrure lombaire.",
   "Descends en fléchissant les coudes à 45°, touche légèrement la poitrine.",
   "Pousse vers le haut en rapprochant légèrement les haltères en fin de mouvement."
  ],
  "tips": [
   "Coudes ni trop écartés ni trop serrés",
   "Évite d'entrechoquer les haltères en haut",
   "Si douleur à l'épaule, réduis l'amplitude"
  ]
 },
 "elevLat": {
  "n": "Élévations latérales",
  "mu": "Deltoïdes latéraux",
  "g": "epaules",
  "t": "db",
  "s": 4,
  "lo": 12,
  "hi": 15,
  "rest": 60,
  "work": 35,
  "u": "reps",
  "d": [
   "Debout, haltères le long du corps, légère flexion des coudes fixe.",
   "Lève les bras latéralement jusqu'à l'horizontal.",
   "Pause 1 seconde en haut en contractant les épaules.",
   "Descends lentement en contrôlant le poids."
  ],
  "tips": [
   "Pas d'élan, reste bien droit",
   "Ne monte pas au-dessus de l'horizontal",
   "Imagine verser deux verres vers l'extérieur"
  ]
 },
 "devMil": {
  "n": "Développé militaire haltères",
  "mu": "Deltoïdes antérieurs",
  "g": "epaules",
  "t": "db",
  "s": 3,
  "lo": 8,
  "hi": 12,
  "rest": 90,
  "work": 40,
  "u": "reps",
  "d": [
   "Assis, dos au dossier, haltères au niveau des épaules, paumes vers l'avant.",
   "Pousse vers le plafond sans verrouiller les coudes en haut.",
   "Descends jusqu'aux oreilles en contrôlant."
  ],
  "tips": [
   "Dos collé au banc, pas de cambrure exagérée",
   "Coudes légèrement devant, pas complètement sur le côté",
   "Réduis l'amplitude si douleur à l'épaule"
  ]
 },
 "extTri": {
  "n": "Extensions triceps au-dessus",
  "mu": "Triceps longue portion",
  "g": "triceps",
  "t": "db1",
  "s": 3,
  "lo": 12,
  "hi": 15,
  "rest": 60,
  "work": 35,
  "u": "reps",
  "d": [
   "Assis, un haltère tenu à deux mains au-dessus de la tête.",
   "Fléchis les coudes pour descendre l'haltère derrière la tête, coudes près des oreilles.",
   "Étends les coudes pour remonter en contractant les triceps."
  ],
  "tips": [
   "Coudes pointés vers le haut, ne les écarte pas",
   "Charge raisonnable pour garder la technique",
   "Concentre-toi sur la contraction en haut"
  ]
 },
 "kickback": {
  "n": "Kickbacks triceps",
  "mu": "Triceps",
  "g": "triceps",
  "t": "db",
  "s": 3,
  "lo": 15,
  "hi": 20,
  "rest": 60,
  "work": 30,
  "u": "reps",
  "d": [
   "Buste penché à 45°, dos plat, coudes le long du corps.",
   "Étends les bras vers l'arrière en contractant les triceps.",
   "Pause 1 seconde en extension complète.",
   "Reviens lentement sans laisser tomber le poids."
  ],
  "tips": [
   "Seuls les avant-bras bougent",
   "Garde le dos plat pour éviter les douleurs lombaires",
   "Exercice d'isolation : poids léger, contraction maximale"
  ]
 },
 "rowingUni": {
  "n": "Rowing unilatéral",
  "mu": "Grand dorsal",
  "g": "dos",
  "t": "db",
  "s": 4,
  "lo": 10,
  "hi": 12,
  "rest": 90,
  "work": 40,
  "u": "reps",
  "d": [
   "Un genou et une main sur le banc, dos plat, bras tendu.",
   "Tire l'haltère vers la hanche en gardant le coude près du corps.",
   "En haut, serre l'omoplate et fais une pause.",
   "Descends en contrôlant jusqu'à extension complète."
  ],
  "tips": [
   "Tire vers la hanche, pas vers l'épaule",
   "Ne tourne pas le buste, hanches parallèles",
   "Ne laisse pas l'épaule tomber en bas de l'amplitude"
  ]
 },
 "rowingPenche": {
  "n": "Rowing buste penché",
  "mu": "Rhomboïdes & Trapèzes",
  "g": "dos",
  "t": "db",
  "s": 3,
  "lo": 10,
  "hi": 12,
  "rest": 90,
  "work": 40,
  "u": "reps",
  "d": [
   "Buste penché à 45°, genoux légèrement fléchis.",
   "Tire les haltères vers le haut de l'abdomen en écartant les coudes.",
   "Serre les omoplates ensemble en haut du mouvement.",
   "Descends lentement en contrôlant."
  ],
  "tips": [
   "Dos droit, ne l'arrondis pas sous la charge",
   "Omoplates : imagine écraser une noix entre elles",
   "Monte les haltères jusqu'au nombril max"
  ]
 },
 "pullOver": {
  "n": "Pull-over haltère",
  "mu": "Grand dorsal & Pectoraux",
  "g": "dos",
  "t": "db1",
  "s": 3,
  "lo": 12,
  "hi": 15,
  "rest": 75,
  "work": 35,
  "u": "reps",
  "d": [
   "Allongé sur banc plat, haltère tenu à deux mains, légère flexion des coudes.",
   "Descends l'haltère derrière la tête en arc de cercle.",
   "Sens l'étirement maximal des dorsaux en bas.",
   "Remonte en contractant le dos jusqu'au point de départ."
  ],
  "tips": [
   "Garde les coudes légèrement fléchis tout le mouvement",
   "Ne descends pas trop bas si tension aux épaules",
   "Poids modéré, c'est un exercice d'étirement"
  ]
 },
 "shrugs": {
  "n": "Shrugs haltères",
  "mu": "Trapèzes",
  "g": "dos",
  "t": "db",
  "s": 4,
  "lo": 15,
  "hi": 20,
  "rest": 60,
  "work": 30,
  "u": "reps",
  "d": [
   "Debout, haltères le long du corps, bras tendus.",
   "Monte les épaules vers les oreilles, pause 1-2 secondes.",
   "Descends lentement en gardant une légère tension."
  ],
  "tips": [
   "Monte droit vers le haut, ne roule pas les épaules",
   "Tête droite pendant tout le mouvement",
   "Prise ferme : les avant-bras sont des 'cordes'"
  ]
 },
 "curlAlterne": {
  "n": "Curl haltères alterné",
  "mu": "Biceps",
  "g": "biceps",
  "t": "db",
  "s": 3,
  "lo": 10,
  "hi": 12,
  "rest": 60,
  "work": 35,
  "u": "reps",
  "d": [
   "Debout, haltères le long du corps, paumes face au corps.",
   "Curl avec un bras en tournant le poignet (supination) en montant.",
   "Monte jusqu'à contraction complète sans bouger le coude.",
   "Alterne les bras en restant droit."
  ],
  "tips": [
   "Ne balance pas le corps, reste droit",
   "Coudes collés au corps pendant tout le mouvement",
   "Tourne bien le poignet pour maximiser la contraction"
  ]
 },
 "curlMarteau": {
  "n": "Curl marteau",
  "mu": "Biceps brachial & Avant-bras",
  "g": "biceps",
  "t": "db",
  "s": 3,
  "lo": 12,
  "hi": 15,
  "rest": 60,
  "work": 35,
  "u": "reps",
  "d": [
   "Debout, haltères en prise neutre (paumes face à face).",
   "Monte les deux haltères simultanément en gardant les poignets neutres.",
   "Descends lentement jusqu'à extension complète."
  ],
  "tips": [
   "Prise neutre tout au long du mouvement",
   "Cible le biceps brachial et les avant-bras",
   "Descente sur 2-3 secondes pour plus d'efficacité"
  ]
 },
 "gobletSquat": {
  "n": "Goblet Squat",
  "mu": "Quadriceps & Fessiers",
  "g": "quads",
  "t": "db1",
  "s": 4,
  "lo": 10,
  "hi": 12,
  "rest": 120,
  "work": 50,
  "u": "reps",
  "d": [
   "Haltère vertical contre la poitrine, pieds écartés largeur épaules, orteils légèrement tournés.",
   "Inspire, abdos contractés, pousse les hanches en arrière.",
   "Descends jusqu'à ce que les cuisses soient sous le parallèle.",
   "Remonte en poussant dans les talons."
  ],
  "tips": [
   "Coudes à l'intérieur des genoux en bas pour ouvrir les hanches",
   "Genoux dans l'axe des orteils, ne les laisse pas rentrer",
   "Travaille la mobilité de chevilles si tu n'arrives pas à descendre bas"
  ]
 },
 "fenteBulgare": {
  "n": "Fentes bulgares",
  "mu": "Quadriceps & Fessiers",
  "g": "quads",
  "t": "db",
  "s": 3,
  "lo": 10,
  "hi": 12,
  "rest": 90,
  "work": 50,
  "u": "reps/jambe",
  "d": [
   "Pied arrière sur le banc, pied avant devant, haltères dans les mains.",
   "Descends en fléchissant le genou avant jusqu'à 90°.",
   "Le genou arrière descend près du sol sans toucher.",
   "Pousse dans le talon avant pour remonter."
  ],
  "tips": [
   "Le genou avant ne dépasse pas trop la pointe du pied",
   "Buste droit, ne te penche pas en avant",
   "Sans haltères d'abord si tu perds l'équilibre"
  ]
 },
 "rdl": {
  "n": "Soulevé de terre roumain",
  "mu": "Ischios & Fessiers",
  "g": "ischios",
  "t": "db",
  "s": 4,
  "lo": 10,
  "hi": 12,
  "rest": 120,
  "work": 45,
  "u": "reps",
  "d": [
   "Debout, haltères devant les cuisses, légère flexion des genoux fixe.",
   "Pousse les hanches en arrière en gardant le dos plat.",
   "Descends les haltères le long des jambes jusqu'à mi-mollet.",
   "Remonte en poussant les hanches vers l'avant, contracte les fessiers."
  ],
  "tips": [
   "Mouvement de hanche, pas de dos",
   "Sens l'étirement dans les ischios, pas dans le bas du dos",
   "Haltères collés aux jambes pendant tout le mouvement"
  ]
 },
 "stepUp": {
  "n": "Step-ups sur banc",
  "mu": "Quadriceps & Fessiers",
  "g": "quads",
  "t": "db",
  "s": 3,
  "lo": 12,
  "hi": 15,
  "rest": 90,
  "work": 45,
  "u": "reps/jambe",
  "d": [
   "Place un pied sur le banc, genou à 90°, haltères optionnels.",
   "Pousse dans le talon pour monter entièrement sur le banc.",
   "Amène l'autre genou en haut sans poser le pied (équilibre).",
   "Descends lentement avec la même jambe de départ."
  ],
  "tips": [
   "Pousse avec le talon, pas la pointe du pied",
   "Ne prends pas d'élan avec la jambe du bas",
   "Commence sans haltères si tu perds l'équilibre"
  ]
 },
 "mollets": {
  "n": "Extensions mollets debout",
  "mu": "Mollets",
  "g": "mollets",
  "t": "db",
  "s": 4,
  "lo": 15,
  "hi": 20,
  "rest": 60,
  "work": 30,
  "u": "reps",
  "d": [
   "Sur une marche, talons dans le vide, haltères dans les mains.",
   "Descends les talons aussi bas que possible — pause 2 secondes.",
   "Remonte sur la pointe en contractant fort — pause 2 secondes."
  ],
  "tips": [
   "Jambes tendues pour cibler le gastrocnémien",
   "Contrôle la phase excentrique (descente)",
   "Sans marche, fais-le à plat avec moins d'amplitude"
  ]
 },
 "planche": {
  "n": "Planche",
  "mu": "Core",
  "g": "abdos",
  "t": "bw",
  "s": 3,
  "lo": 45,
  "hi": 60,
  "rest": 45,
  "work": 60,
  "u": "s",
  "d": [
   "Sur les avant-bras, coudes sous les épaules, corps en ligne droite.",
   "Contracte abdos et fessiers pour maintenir la position.",
   "Respire normalement, regarde le sol."
  ],
  "tips": [
   "Hanches ni trop basses ni trop hautes",
   "Si trop difficile, pose les genoux en gardant le dos droit",
   "Ne bloque pas ta respiration"
  ]
 },
 "devArnold": {
  "n": "Développé Arnold",
  "mu": "Deltoïdes toutes portions",
  "g": "epaules",
  "t": "db",
  "s": 3,
  "lo": 10,
  "hi": 12,
  "rest": 90,
  "work": 40,
  "u": "reps",
  "d": [
   "Assis, haltères devant les épaules, paumes vers toi.",
   "Pousse en écartant les coudes et en tournant les poignets vers l'avant.",
   "En haut, bras tendus, paumes vers l'avant.",
   "Inverse le mouvement en descendant."
  ],
  "tips": [
   "Mouvement fluide, pas deux gestes séparés",
   "Poids plus léger que le développé classique",
   "Excellent pour développer toutes les portions du deltoïde"
  ]
 },
 "russianTwist": {
  "n": "Russian Twist haltère",
  "mu": "Obliques & Core",
  "g": "abdos",
  "t": "db1",
  "s": 3,
  "lo": 20,
  "hi": 30,
  "rest": 45,
  "work": 40,
  "u": "reps",
  "d": [
   "Assis, genoux pliés, buste à 45°, haltère devant la poitrine.",
   "Tourne le buste à droite en touchant l'haltère près du sol.",
   "Reviens au centre puis tourne à gauche."
  ],
  "tips": [
   "Dos droit, ne l'arrondis pas",
   "Regarde tes mains pour ne pas forcer sur la nuque",
   "Lève les pieds pour plus de difficulté"
  ]
 },
 "relJambes": {
  "n": "Relevés de jambes",
  "mu": "Bas des abdos",
  "g": "abdos",
  "t": "bw",
  "s": 3,
  "lo": 12,
  "hi": 15,
  "rest": 45,
  "work": 40,
  "u": "reps",
  "d": [
   "Allongé sur le dos, mains sous les fesses.",
   "Lève les jambes tendues vers le plafond, soulève le bassin.",
   "Contrôle la descente sans poser les jambes entre les reps."
  ],
  "tips": [
   "Plie légèrement les genoux si trop difficile",
   "Ne balance pas, contrôle le mouvement",
   "Expire en montant, inspire en descendant"
  ]
 },
 "crunchHalt": {
  "n": "Crunch avec haltère",
  "mu": "Grand droit abdominal",
  "g": "abdos",
  "t": "db1",
  "s": 3,
  "lo": 15,
  "hi": 20,
  "rest": 45,
  "work": 35,
  "u": "reps",
  "d": [
   "Allongé, genoux pliés, haltère contre la poitrine.",
   "Contracte les abdos pour soulever les omoplates du sol.",
   "Descends lentement sans laisser la tête toucher le sol."
  ],
  "tips": [
   "Ne tire pas sur la nuque",
   "Bas du dos collé au sol en permanence",
   "La montée doit venir des abdos, pas du cou"
  ]
 },
 "fente": {
  "n": "Fentes avant",
  "mu": "Quadriceps & Fessiers",
  "g": "quads",
  "t": "db",
  "s": 3,
  "lo": 10,
  "hi": 12,
  "rest": 90,
  "work": 50,
  "u": "reps/jambe",
  "d": [
   "Debout, haltères le long du corps.",
   "Pas en avant, descends le genou arrière vers le sol.",
   "Pousse dans le talon avant pour revenir à la position initiale."
  ],
  "tips": [
   "Genou avant dans l'axe du pied",
   "Buste droit pendant tout le mouvement",
   "Alterne les jambes ou fais tout un côté puis l'autre"
  ]
 },
 "tirage": {
  "n": "Tirage poitrine à la poulie",
  "mu": "Grand dorsal",
  "g": "dos",
  "t": "cable",
  "s": 4,
  "lo": 8,
  "hi": 12,
  "rest": 90,
  "work": 40,
  "u": "reps",
  "d": [
   "Assis, cuisses calées sous les boudins, mains un peu plus larges que les épaules.",
   "Buste légèrement incliné en arrière, poitrine sortie.",
   "Tire la barre vers le haut de la poitrine en amenant les coudes vers le bas.",
   "Remonte lentement jusqu'à sentir l'étirement des dorsaux."
  ],
  "tips": [
   "Pense à tirer avec les coudes, pas avec les mains",
   "Ne tire pas la barre derrière la nuque",
   "Si tu dois te balancer, la charge est trop lourde"
  ]
 },
 "tirageSerre": {
  "n": "Tirage prise serrée à la poulie",
  "mu": "Grand dorsal et biceps",
  "g": "dos",
  "t": "cable",
  "s": 3,
  "lo": 10,
  "hi": 12,
  "rest": 90,
  "work": 40,
  "u": "reps",
  "d": [
   "Poignée serrée, ou barre tenue paumes vers toi à largeur d'épaules.",
   "Épaules basses, poitrine sortie.",
   "Tire vers le haut de la poitrine, coudes près du corps.",
   "Contrôle la remontée sur 2 à 3 secondes."
  ],
  "tips": [
   "Garde les poignets droits",
   "Ne décolle pas les fesses du siège",
   "Serre les omoplates une seconde en bas"
  ]
 },
 "pullBras": {
  "n": "Tirage bras tendus à la poulie",
  "mu": "Grand dorsal",
  "g": "dos",
  "t": "cable",
  "s": 3,
  "lo": 12,
  "hi": 15,
  "rest": 60,
  "work": 35,
  "u": "reps",
  "d": [
   "Debout face à la poulie haute, buste légèrement penché, bras presque tendus.",
   "Descends la barre en arc de cercle jusqu'aux cuisses.",
   "Serre les dorsaux une seconde.",
   "Remonte lentement jusqu'à hauteur des yeux."
  ],
  "tips": [
   "L'angle des coudes ne change pas",
   "Abdos serrés, ne cambre pas",
   "Commence léger pour sentir le dos travailler"
  ]
 },
 "triPoulie": {
  "n": "Extension triceps à la poulie",
  "mu": "Triceps",
  "g": "triceps",
  "t": "cable",
  "s": 3,
  "lo": 10,
  "hi": 15,
  "rest": 60,
  "work": 35,
  "u": "reps",
  "d": [
   "Debout face à la poulie haute, coudes collés au corps.",
   "Pousse la barre ou la corde vers le bas jusqu'à tendre les bras.",
   "Contracte une seconde.",
   "Remonte jusqu'à ce que les avant-bras dépassent l'horizontale."
  ],
  "tips": [
   "Seuls les avant-bras bougent",
   "Garde les épaules basses",
   "Avec une corde, écarte les mains en bas"
  ]
 },
 "facePull": {
  "n": "Face pull à la poulie haute",
  "mu": "Arrière d'épaule et trapèzes",
  "g": "epaules",
  "t": "cable",
  "s": 3,
  "lo": 12,
  "hi": 15,
  "rest": 60,
  "work": 35,
  "u": "reps",
  "d": [
   "Poulie haute, corde en main, un pas en arrière.",
   "Tire la corde vers ton front en écartant les mains.",
   "Coudes à hauteur d'épaules, serre les omoplates.",
   "Reviens lentement bras tendus."
  ],
  "tips": [
   "Charge légère, mouvement propre",
   "Ne te penche pas en arrière",
   "Très utile pour équilibrer les développés"
  ]
 },
 "crunchPoulie": {
  "n": "Crunch à la poulie",
  "mu": "Abdominaux",
  "g": "abdos",
  "t": "cable",
  "s": 3,
  "lo": 12,
  "hi": 15,
  "rest": 60,
  "work": 40,
  "u": "reps",
  "d": [
   "À genoux face à la poulie haute, corde ou barre tenue près du front.",
   "Enroule le buste en amenant les coudes vers les cuisses.",
   "Expire et serre les abdos en bas.",
   "Remonte lentement sans te redresser complètement."
  ],
  "tips": [
   "Les hanches restent fixes",
   "Ce sont les abdos qui tirent, pas les bras",
   "Arrondis le dos volontairement, sans à-coup"
  ]
 }
};
