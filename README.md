# Station Météo — Tableau de Bord Dynamique

**Devoir 2 — LOG3500**

Application web permettant de consulter les conditions météorologiques actuelles de n'importe quelle ville dans le monde, avec un arrière-plan photographique qui s'adapte à la météo affichée.

---

## Fonctionnalités

- Recherche d'une ville par son nom
- Géolocalisation de la ville via l'API **Open-Meteo Geocoding**
- Récupération des conditions météo actuelles via l'API **Open-Meteo Forecast**
- Affichage de la température, de la vitesse du vent et d'un libellé de condition (ensoleillé, nuageux, brumeux, pluvieux, neigeux, orageux)
- Icône météo dynamique correspondant à la condition détectée
- **Photo d'arrière-plan** qui change selon la météo (fondu enchaîné, préchargement de l'image)
- Gestion des états : chargement, ville introuvable, erreur réseau
- Validation du champ de recherche et messages d'erreur accessibles
- Mise en page réactive (ordinateur, tablette, mobile)
- Respect de `prefers-reduced-motion` pour les personnes sensibles aux animations

---

## Structure du projet

```
.
├── index.html          Page principale (structure et contenu)
├── CSS/
│   └── style.css       Feuille de style (mise en page, thème, responsive)
├── JS/
│   └── app.js           Logique applicative (appels API, rendu, validation)
└── README.md
```

>  `index.html` référence les fichiers via `CSS/style.css` et `JS/app.js` : conservez cette arborescence telle quelle.

---

## Utilisation

1. Téléchargez les trois fichiers (`index.html`, `CSS/style.css`, `JS/app.js`) en conservant la structure de dossiers ci-dessus.
2. Ouvrez `index.html` directement dans un navigateur (aucune installation ni serveur requis).
3. Entrez le nom d'une ville (ex. *Jacmel*, *Paris*, *Tokyo*) et cliquez sur **Consulter la météo**.

Une connexion internet est nécessaire : l'application interroge les API Open-Meteo et charge les photos d'arrière-plan depuis Unsplash.

---

## APIs et sources externes

| Source | Usage | Authentification |
|---|---|---|
| [Open-Meteo Geocoding API](https://open-meteo.com/) | Conversion du nom de ville en coordonnées géographiques | Aucune (gratuit, sans clé) |
| [Open-Meteo Forecast API](https://open-meteo.com/) | Relevé météo actuel (température, vent, code météo WMO) | Aucune (gratuit, sans clé) |
| [Unsplash](https://unsplash.com/) | Photos d'arrière-plan par condition météo | Photos libres de droits, hébergées directement (licence Unsplash) |

---

## Technologies

- HTML5 sémantique
- CSS3 (variables personnalisées, Grid, Flexbox, `backdrop-filter`)
- JavaScript vanilla (ES6+, aucune dépendance ni framework)
- Polices : Fraunces, Inter, JetBrains Mono (Google Fonts)

---

## Accessibilité

- Champs de formulaire associés à leurs libellés (`label`/`for`)
- Messages d'erreur annoncés (`role="alert"`, `aria-live`)
- Icônes décoratives masquées aux lecteurs d'écran (`aria-hidden`)
- Contrastes vérifiés sur les panneaux superposés à la photo d'arrière-plan
- Navigation au clavier avec indicateurs de focus visibles

---

## Auteur

Projet réalisé dans le cadre du cours **LOG3500** — Été 2026.
Mathieu
