<div align="center">

<img src="logo-icon.png" alt="NexusCharts" width="120">

# NexusCharts

**Graphiques en temps réel, indicateurs, scripts et alertes — toujours dans ta poche.**
Une app de graphiques rapide et élégante pour iPhone, Android et ordinateur, avec un design noir absolu inspiré des orbites.

[English](README.md) · [Italiano](README.it.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md)

[![Version](https://img.shields.io/badge/version-v1.95.1-d9a441?style=for-the-badge)](../../releases)
![Plateforme](https://img.shields.io/badge/iPhone%20%7C%20Android%20%7C%20Ordinateur-web%20app-2962ff?style=for-the-badge)
![Langues](https://img.shields.io/badge/langues-IT%20%7C%20EN%20%7C%20ES%20%7C%20FR%20%7C%20DE-22ab94?style=for-the-badge)
![Prix](https://img.shields.io/badge/installation-gratuite-111111?style=for-the-badge)

</div>

<div align="center">
<table>
  <tr>
    <td align="center" width="25%"><img src="screenshots/fr/01-welcome.png" width="190" alt="Bienvenue"><br><sub>1. Bienvenue</sub></td>
    <td align="center" width="25%"><img src="screenshots/fr/02-sign-in.png" width="190" alt="Connexion"><br><sub>2. Connexion</sub></td>
    <td align="center" width="25%"><img src="screenshots/fr/03-watchlist.png" width="190" alt="Watchlist"><br><sub>3. Watchlist</sub></td>
    <td align="center" width="25%"><img src="screenshots/fr/04-signals.png" width="190" alt="Signaux"><br><sub>4. Signaux</sub></td>
  </tr>
  <tr>
    <td align="center" width="25%"><img src="screenshots/fr/05-chart-drawings.png" width="190" alt="Graphique et dessins"><br><sub>5. Graphique et dessins</sub></td>
    <td align="center" width="25%"><img src="screenshots/fr/06-indicators.png" width="190" alt="Indicateurs"><br><sub>6. Indicateurs</sub></td>
    <td align="center" width="25%"><img src="screenshots/fr/07-script-editor.png" width="190" alt="Éditeur de scripts"><br><sub>7. Éditeur de scripts</sub></td>
    <td align="center" width="25%"><img src="screenshots/fr/08-bar-replay.png" width="190" alt="Bar Replay"><br><sub>8. Bar Replay</sub></td>
  </tr>
</table>
</div>

---

## 📖 Sommaire

- [Qu'est-ce que NexusCharts](#-quest-ce-que-nexuscharts)
- [Fonctions](#-fonctions)
- [Installation](#-installation)
- [Comment obtenir l'accès](#-comment-obtenir-laccès)
- [Compatibilité](#-compatibilité)
- [Confidentialité et sécurité](#-confidentialité-et-sécurité)
- [Comment elle est faite](#%EF%B8%8F-comment-elle-est-faite)
- [Numéros de version](#-numéros-de-version)
- [Questions fréquentes](#-questions-fréquentes)
- [Prochainement](#-prochainement)
- [Crédits](#-crédits)

---

## ✨ Qu'est-ce que NexusCharts

NexusCharts est une **web app** qui s'installe sur l'écran d'accueil et fonctionne comme une vraie app : en plein écran, avec sa propre icône, sans passer par l'App Store.
Elle est pensée pour les traders qui veulent des **graphiques clairs, des prix en temps réel, des indicateurs et des outils de dessin** sur leur téléphone. La formule Free est gratuite pour toujours, sans publicité.

| | |
|---|---|
| ⚡ **Prix en direct** | Les prix arrivent en direct depuis notre serveur de données, souvent plusieurs fois par seconde |
| 📈 **118 indicateurs + tes scripts** | Bibliothèque intégrée et un moteur compatible Pine Script™ |
| 🔔 **De vraies alertes** | Notifications push même quand l'app est fermée |
| 📱 **Comme une vraie app** | Plein écran, vibration au toucher, animations fluides, pas de barres du navigateur |
| 🔄 **Toujours à jour** | À chaque ouverture tu as la dernière version, automatiquement |
| 🌍 **5 langues · 2 thèmes** | Italien, anglais, espagnol, français, allemand · Sombre et clair |

> 📝 Les nouveautés de chaque version sont sur la page [Releases](../../releases).

### 🆕 Nouveautés de la 1.95.1 — Tous les murs et toutes les bulles

- 🧱 Réglages de NexusDepth : choisis les murs à afficher. Auto, Tous ou à partir d’un montant. Tous montre maintenant aussi les petits ordres.
- 🫧 Le même choix pour les bulles : Auto, Toutes ou à partir d’un montant, pour voir aussi les petits échanges.
- 💾 Ton choix est gardé pour chaque marché.

### Auparavant, dans la 1.95.0 — Le Footprint dans NexusDepth

- 👣 Footprint : les échanges dans chaque bougie, prix par prix, en direct sur Bitcoin, Ethereum, Solana et XRP. Trois vues : Bid/Ask, Volume et Delta.
- 🧭 Un seul bouton en bas de NexusDepth passe de la Heatmap au Footprint. Le guide explique maintenant les deux.
- 👁️ Les aperçus des indicateurs montrent d’abord le dessin : les tableaux ne le cachent plus.

### Auparavant, dans la 1.94.4 — Ta Watchlist en un geste

- 👆 Touche le symbole sous le graphique : la Watchlist s’ouvre avec les prix en direct, tes listes, les signaux et la recherche sur tous les instruments.
- 🎡 En le faisant glisser, la roue des symboles est toujours là, plus épurée.
- 🌡️ NexusDepth a son propre signe, un guide mieux rangé et une carte plus nette : une fois lu, le guide se trouve dans les Réglages.

<details>
<summary>Auparavant, dans la 1.94.3 — NexusDepth plus nette quand tu reviens en arrière</summary>

- ⏪ Reviens en arrière dans NexusDepth : la ligne du prix et les bulles s’arrêtent là où commencent les barres d’ordres.
- 🏷️ Les chiffres de l’échelle ne passent plus sous l’étiquette du prix actuel.
- 〰️ Après une courte pause, la ligne en pointillés passe aussi par les échanges récupérés.

</details>

<details>
<summary>Auparavant, dans la 1.94.2 — NexusDepth plus solide</summary>

- 🧩 De retour dans l’app, la partie manquante se remplit, avec de vraies bougies et les ordres enregistrés.
- 🔖 Un petit signe à côté des noms indique les marchés qui ont NexusDepth.
- 🌌 Touche le logo en bas pour afficher le nom ; le bouton Depth apparaît maintenant avec les bougies.
- 🛠️ Séparateur plus fluide, delta aussi sur un demi-écran, textes mieux rangés.

</details>

<details>
<summary>Auparavant, dans la 1.94.1 — Depth et bougies au même prix</summary>

- 🕯️ Avec NexusDepth sur la moitié de l’écran, les bougies du haut viennent aussi des futures Hyperliquid : même prix en haut et en bas, avec historique, indicateurs et dessins.
- 🔁 Ferme la Depth et le prix habituel revient. Les alertes et le paper trading ne changent jamais de prix.
- 🏷️ Des crédits plus clairs, dans l’app et sur le site.

</details>

---

## 🚀 Fonctions

### 📋 Watchlist
- 79 instruments : Forex, métaux, énergie, indices, crypto et 7 actions américaines, regroupés par catégorie
- Cherche n'importe quel symbole et ajoute-le d'un toucher
- Prix en direct, variation du jour en points et en pourcentage, icônes avec drapeaux et pièces
- Mini lecteur en bas avec le symbole sélectionné et son mini-graphique
- **Plusieurs watchlists** (*Toutes les watchlists* : créer, renommer, supprimer) et **Signaux** en couleur avec leurs onglets
- Appui long sur une paire pour Signal et Retirer

### 📊 Graphique
- Graphique plein écran avec **mise à jour en direct** et **compte à rebours** de la bougie
- **Unités de temps :** minutes 1m · 3m · 5m · 15m · 30m · 45m — heures 1H · 2H · 3H · 4H — jours 1D · 1W · 1M · 3M · 6M · 12M — plus tes **unités personnalisées** (ex. 7m, 90m, 2D) et tes **favoris**
- **Types de graphique (18) :** Bougies · Bougies creuses · Heikin Ashi · Barres · Colonnes · Bougies de volume · Haut-bas · Ligne · Ligne avec points · Ligne en escalier · Aire · Aire HLC · Ligne de base · et basés sur le prix : Renko · Line Break · Kagi · Point & Figure · Range (box ATR ou fixe)
- **Apparence du graphique :** bougies, fond (dont 11 fonds animés), grille et légende sur une seule page avec aperçu en direct
- **Symbole sous le graphique :** touche-le pour ouvrir ta Watchlist, avec prix en direct, listes, signaux et recherche ; fais-le glisser pour la **roue des symboles**
- **Fenêtre des unités de temps :** touche l'unité pour les voir toutes ; maintiens-la sur le graphique pour la roue de tes favoris
- **Réticule** avec étiquettes de prix et d'heure et **bouton « + »** pour créer des alertes rapides
- **Compare** un second symbole en pourcentage
- **Multi-graphique :** deux graphiques l'un au-dessus de l'autre, chacun avec son symbole, son unité de temps, ses indicateurs et ses dessins, réticule lié et échange en un toucher
- Pince pour zoomer, glisse pour défiler, partage le graphique en **photo ou courte vidéo**

### 📈 Indicateurs
- Écran **Indicateurs et métriques** avec recherche, **Favoris** (touche l'étoile) et **Mes scripts**
- **Aperçu** de chaque indicateur et script avant de l'ajouter : mini graphique en direct, explication et « comment le lire » ; bibliothèque en catégories
- **75 Techniques :** moyennes mobiles (SMA, EMA, WMA, HMA, DEMA, TEMA, ALMA, McGinley…), bandes et canaux (Bollinger, Keltner, Donchian, Enveloppes, Régression linéaire), tendance (Supertrend, Ichimoku, Parabolic SAR, Alligator, Fractals, GMMA, Vortex), oscillateurs (RSI, Stoch RSI, Stochastique, MACD, CCI, ADX, TSI, Fisher, KST, Connors RSI…), volume (OBV, CMF, Klinger, A/D, Volume Profile VPVR et SVP) et niveaux (Pivot Points, ZigZag)
- **8 Fondamentaux** (calculés à partir des prix) : plus haut/plus bas de la veille et de la semaine précédente, ouverture du jour, range moyen journalier, variation du jour %, volatilité historique, plus haut/plus bas sur 52 semaines, plus haut/plus bas de la session
- **Légende compacte :** touche un indicateur pour l'**afficher/masquer**, ouvrir ses **réglages** ou le **retirer**
- **Fenêtre de réglages** avec **Paramètres**, **Style** (visibilité, couleur et épaisseur de chaque ligne) et **Visibilité** (minutes / heures / jours)
- **Menu ••• :** réinitialise les réglages ou **enregistre par défaut** pour le prochain ajout

### 🧩 Éditeur de scripts
- Écris tes propres indicateurs dans un langage **compatible Pine Script™** (v5/v6)
- Éditeur de code avec numéros de ligne, vérification des erreurs et console
- Ouvre le code d’un de tes scripts directement depuis le graphique : touche son nom, puis `</>`
- Prend en charge plots, formes, boîtes, lignes, étiquettes, tableaux, remplissages, paramètres, alertes, unités de temps supérieures et sessions
- Enregistre tes scripts et ajoute-les au graphique depuis **Mes scripts**
- **Minicarte** du code à droite : touche ou fais glisser pour parcourir les longs scripts

### ✏️ Outils de dessin
Enregistrés automatiquement pour chaque symbole.

| Groupe | Outils |
|---|---|
| Tendance | Ligne de tendance · Demi-droite · Ligne prolongée · Ligne horizontale · Demi-droite horizontale · Ligne verticale · Canal parallèle · Fourchette d'Andrews |
| Fibonacci | Retracement · Extension |
| Prévision et mesure | Position longue · Position courte (avec objectif, stop et R:R) · VWAP ancré · Profil de volume sur intervalle · Règle |
| Formes | Pinceau · Flèche · Rectangle · Chemin · Ellipse · Triangle |
| Figures chartistes | Tête et épaules · ABCD · XABCD · Elliott impulsion · Elliott correction |
| Annotations | Texte · Note · Étiquette de prix |

Sélectionne un dessin pour le déplacer, changer sa couleur avec une **palette complète avec opacité**, **son épaisseur et son style**, ou le supprimer. La corbeille supprime le dessin définitivement ; le bouton **Annuler** revient jusqu'à 30 modifications sur les dessins restants. « Supprimer tous les dessins » les efface aussi définitivement, après une confirmation.

La **Règle** mesure entre deux points l'écart de prix et en %, ticks et pips, barres, durée et volume, puis disparaît au toucher suivant. Appuie longuement sur un outil pour l'ajouter aux **Favoris**, en haut de la fenêtre des dessins. En haut, tu trouves aussi la **recherche** et les **catégories** (Tous, Favoris, Tendance, Fibonacci, Mesure, Formes, Figures chartistes, Notes).

Les niveaux de **Fibonacci**, c'est toi qui les choisis : active-les ou non, change valeurs et couleurs, ajoutes-en, affiche prix ou pourcentages, prolonge à droite et enregistre-les par défaut.

### 🔔 Alertes
- Crée une alerte de prix depuis le **« + »** du réticule ou depuis le gestionnaire d'**Alertes**
- Ligne de l'alerte sur le graphique : touche-la pour la supprimer
- Liste des alertes actives / inactives, annuler et supprimer
- **Notifications push même quand l'app est fermée** (désactivables dans Profil › Notifications)
- **Notifications des séances de marché :** ouverture et clôture de Sydney, Tokyo, Londres et New York, chacune peut être désactivée

### ⏪ Bar Replay
- Place une **ligne guide** sur la bougie exacte que tu veux et démarre de là, ou touche la date et **choisis le jour et l'heure** : le graphique y saute sur n'importe quelle unité de temps
- Lecture de 1x à 10x ou bougie par bougie : parfait pour le backtest

### 🌡️ NexusDepth
- La carte de chaleur en direct des ordres réels sur Bitcoin, Ethereum, Solana et XRP : murs, delta, CVD et spoofing possible
- Footprint : les échanges dans chaque bougie, en direct, en Bid/Ask, Volume ou Delta

### 🧭 Hub du graphique
| Section | Ce qu'elle fait |
|---|---|
| **Mises en page** | Nouveau · Enregistrer · Ouvrir tes configurations de graphique |
| **Graphique** | Type de graphique · Apparence du graphique · Détails du symbole · Plein écran · Multi-graphique |
| **Analyse** | Comparer · Bar Replay · Journée en 3D · Alertes · Techniques · Éditeur de scripts |
| **Journée en 3D** | Les 20 derniers jours en paysage : à quelles heures et sessions le marché bouge le plus (Premium) |
| **Techniques** | Jauge achat/vente à partir des oscillateurs et des moyennes mobiles |
| **Partager** | Photo ou courte vidéo animée (originale ou verticale 9:16, 6 ou 11 secondes) |

### 👤 Profil et réglages
- **Compte** : e-mail, mot de passe, Face ID, sessions actives et suppression du compte sur une seule page
- **Formule** : visible à côté du nom d’utilisateur ; Free, Advanced ou Premium, avec la comparaison, votre utilisation et la gestion de l’abonnement
- Thème (sombre/clair), langue et notifications
- **Tableau de bord personnel :** trois cases au choix (watchlist, alertes, ADR, variation, séances, clôtures…) et le panneau des séances de marché
- **Terre des séances :** un globe en 3D avec la vraie lumière du soleil et les quatre séances de marché, ouvert depuis le panneau des séances
- **Musique de fond** facultative, créée par l'app
- Connexion avec **Face ID** par clé d'identification
- **À propos de NexusCharts** : version, mises à jour et mentions légales
- **Sessions actives** : les appareils connectés à ton compte, avec la possibilité de les déconnecter
- Formulaire pour signaler un problème ou proposer une idée, avec photos et vidéo
- **Laisser un avis** sur Trustpilot
- Réseaux sociaux : chaîne Telegram, Instagram, TikTok, YouTube et X, qui s'ouvrent directement dans leurs apps
- Réinitialisation sécurisée, déconnexion (mises à jour et mentions légales dans À propos de NexusCharts)

---

## 📲 Installation

> 🌐 L'app est sur **[nexuscharts.app](https://nexuscharts.app)**.

> NexusCharts s'installe depuis le navigateur : pas besoin d'App Store ni de Play Store.

### 🍎 iPhone (Safari)
1. Ouvre le lien de NexusCharts dans **Safari**.
2. Touche **Partager** (le carré avec la flèche). Sur iOS 26, touche d'abord les **trois points ⋯**, puis **Partager**.
3. Touche **Sur l'écran d'accueil** (si tu ne le vois pas, touche **Afficher plus**).
4. Laisse **Ouvrir comme app web** activé, vérifie que le nom est **NexusCharts** et touche **Ajouter**.
5. Ouvre **NexusCharts** depuis l'écran d'accueil.

### 🤖 Android (Chrome)
1. Ouvre le lien de NexusCharts dans **Chrome**.
2. Touche les **trois points ⋮** en haut à droite.
3. Touche **Installer l'application** (ou **Ajouter à l'écran d'accueil**) et confirme.

### 💻 Ordinateur (Chrome / Edge)
1. Ouvre le lien de NexusCharts.
2. Clique sur l'**icône d'installation** dans la barre d'adresse, ou utilise-la dans un onglet normal.

> 💡 Le même guide est dans l'app : touche **Installer** en haut à droite de l'écran de connexion (il apparaît seulement quand l'app est ouverte depuis le navigateur).

---

## 🔑 Comment obtenir l'accès

1. Ouvre **[nexuscharts.app](https://nexuscharts.app)** et touche **Créer un compte**.
2. Choisis un pseudo, un e-mail et un mot de passe, et confirme que tu as au moins 18 ans et que tu as lu la Politique de Confidentialité.
3. Saisis le code à 6 chiffres reçu par e-mail et c'est fait.

Ensuite l'app te connecte toute seule. Sur un nouveau téléphone, connecte-toi avec ton pseudo ou ton e-mail et ton mot de passe : tu retrouves ta watchlist, tes dessins, indicateurs, scripts, mises en page et alertes.

> 💬 Besoin d'aide ? Écris à **support@nexuscharts.app**.

---

## ✅ Compatibilité

| Appareil | Navigateur | État |
|---|---|---|
| iPhone (iOS 16.4 ou ultérieur) | Safari | ✅ Recommandé |
| iPhone | Chrome / Edge | ✅ Fonctionne (installer via Partager) |
| Android 10 ou ultérieur | Chrome | ✅ Pris en charge |
| Android | Samsung Internet / Edge | ✅ Fonctionne |
| iPad | Safari | ⚠️ Fonctionne, pensée pour les téléphones |
| Ordinateur | Chrome / Edge / Safari | ⚠️ Fonctionne, version complète pour ordinateur à venir |

**Prérequis :** une connexion internet. Sur iPhone, les notifications push nécessitent l'app installée sur l'écran d'accueil.

---

## 🔒 Confidentialité et sécurité

- 👤 Un compte demande seulement un **pseudo, un e-mail et un mot de passe**. Nous ne voyons jamais ton mot de passe : le serveur n'en garde qu'une empreinte chiffrée.
- 📜 Tous les détails sont dans la **[Politique de Confidentialité](https://nexuscharts.app/privacy.html)**.
- ☁️ Avec un compte, watchlist, dessins, mises en page, indicateurs, scripts, alertes et réglages sont enregistrés **dans ton compte** et tu les retrouves sur chaque appareil ; quand tu te déconnectes, ils disparaissent de l'appareil. La langue, le thème et les notifications restent sur l'appareil.
- 🙂 **Face ID** utilise une clé d'identification : ton visage ne quitte jamais le téléphone, le serveur ne reçoit qu'une signature.
- 🖥️ Pour chaque connexion nous enregistrons le type d'appareil, l'app ou le navigateur, le système et la **ville approximative** (depuis la connexion, sans GPS) : tu les vois dans **Sessions actives** et tu peux déconnecter tes autres appareils.
- 📡 Le serveur de données ne conserve que les prix du marché : aucune adresse IP ni donnée personnelle.
- 🔔 Si tu actives les notifications, tes alertes actives sont gardées sur le serveur uniquement pour te prévenir ; supprime l'alerte et elle disparaît.
- 🔐 Ce dépôt ne contient aucun mot de passe ni clé privée.
- 🛡️ **Protection contre ceux qui essaient de deviner les codes** : après trop de codes erronés depuis le même réseau, la connexion se met en pause un moment et l'app affiche un message clair. Les codes valides et les appareils liés ne sont jamais touchés.
- 🧹 **Réinitialiser l'app** efface tout ce qui est enregistré sur l'appareil.

---

## 🏗️ Comment elle est faite

- 🖥️ **L'app** (ce que tu vois à l'écran) se trouve dans ce dépôt et est publiée comme web app.
- ⚙️ **Le moteur** tourne sur Cloudflare : un **serveur des comptes** (inscription, connexion, e-mails et données de ton compte), un **serveur de données** qui diffuse les prix en direct et conserve l'historique des bougies, et un serveur pour les alertes. Ils sont gérés à part et ne font pas partie de ce dépôt.
- 🔐 Les clés et mots de passe se trouvent uniquement dans les réglages chiffrés du moteur, jamais dans le code.

---

## 🔢 Numéros de version

Les versions ont trois nombres, **MAJEUR.MINEUR.CORRECTIF** (par exemple 1.95.1) :

- **Premier nombre** : grands changements.
- **Nombre central** : nouvelles fonctions.
- **Dernier nombre** : corrections et améliorations.

---

## ❓ Questions fréquentes

<details>
<summary><b>Dois-je payer ou m'abonner ?</b></summary>
Non. NexusCharts a une formule **Free** : il suffit de créer un compte gratuit avec un nom d’utilisateur, un e-mail et un mot de passe. Pour aller plus loin (indicateurs, graphiques, historique et alertes), vous pouvez vous abonner à **Advanced** ou **Premium** depuis Profil › Compte › Formule et résilier quand vous voulez.
</details>

<details>
<summary><b>Ai-je besoin d'un compte chez un courtier ?</b></summary>
Non. Tu te connectes avec ton compte NexusCharts, sans inscription chez un broker.
</details>

<details>
<summary><b>Puis-je trader depuis l'app ?</b></summary>
Non. NexusCharts sert uniquement aux graphiques et à l'analyse : elle ne passe jamais d'ordres.
</details>

<details>
<summary><b>Puis-je utiliser mes indicateurs Pine Script™ ?</b></summary>
Oui. Colle le script dans l'Éditeur de scripts, enregistre-le et ajoute-le depuis Mes scripts. La plupart des fonctions v5/v6 sont prises en charge ; sinon, la console t'indique la ligne.
</details>

<details>
<summary><b>Les alertes fonctionnent-elles quand l'app est fermée ?</b></summary>
Oui, avec les notifications push activées. Sur iPhone, l'app doit être installée sur l'écran d'accueil.
</details>

<details>
<summary><b>Dois-je mettre à jour l'app ?</b></summary>
Non. Elle se met à jour toute seule à chaque ouverture.
</details>

<details>
<summary><b>Les dessins et indicateurs se synchronisent-ils entre appareils ?</b></summary>
Oui, avec un compte NexusCharts : watchlist, dessins, indicateurs, scripts, mises en page et alertes sont enregistrés dans ton compte et tu les retrouves sur chaque appareil depuis lequel tu te connectes.
</details>

---

## 🗺️ Prochainement

| État | Fonction |
|---|---|
| ✅ | Watchlist, graphique en direct, unités de temps, types de graphique, couleurs personnalisées |
| ✅ | Outils de dessin, Bar Replay, Hub du graphique, mises en page |
| ✅ | 118 indicateurs intégrés, favoris, réglages des indicateurs |
| ✅ | Moteur compatible Pine Script™ et éditeur de scripts |
| ✅ | Alertes de prix avec notifications push |
| ✅ | 5 langues (allemand depuis la 0.44.0), thème sombre et clair |
| ✅ | Design 3.0 : écrans de bienvenue, animation du logo, menu des langues en orbite |
| ✅ | Connexion Design 3.0 : logo en orbite, code en 8 cases, drapeaux ronds |
| ✅ | Design 3.0 dans l'app, plusieurs watchlists, Signaux, épaisseur/style des dessins et Annuler |
| ✅ | Notre propre serveur de données : prix en direct, 79 instruments, noms en 5 langues |
| ✅ | Comptes NexusCharts, nouvelle adresse nexuscharts.app, Politique de Confidentialité |
| ✅ | Actions : Apple, Microsoft, NVIDIA, Amazon, Alphabet, Meta, Tesla, avec les horaires de Bourse |
| ✅ | Des années d'historique des bougies (depuis 2011–2012) pour l'or, l'argent, le pétrole, les indices et l'EURUSD |
| ✅ | Tableau de bord personnel, séances de marché et notifications des séances |
| ✅ | 18 types de graphique (dont Renko, Line Break, Kagi, Point & Figure, Range), Apparence du graphique, unités de temps favorites et personnalisées, plein écran |
| ✅ | Partage en photo ou vidéo, notifications dans ta langue |
| ✅ | Règle, dessins favoris, recherche et catégories des dessins |
| ✅ | Notre propre moteur graphique : NexusCharts Engine |
| ✅ | Multi-graphique sur le téléphone : 2 graphiques avec réticule lié |
| ✅ | Indicateurs et dessins aussi sur le second graphique |
| ✅ | Aperçu et explication de chaque indicateur |
| ✅ | Données du compte sur tous les appareils |
| ✅ | Sessions actives : vois et déconnecte les appareils de ton compte |
| ✅ | Formules : Free, Advanced et Premium |
| 🔜 | 3 et 4 graphiques sur ordinateur et iPad |
| 🔜 | Des années d'historique pour les autres paires Forex |
| 🔜 | Version complète pour ordinateur |

---

## 🙏 Crédits

- Graphiques dessinés par NexusCharts Engine, le moteur graphique écrit pour NexusCharts.
- Une partie de l'historique des prix provient de [Dukascopy Bank SA](https://www.dukascopy.com).
- Les ordres, les échanges et les prix de NexusDepth proviennent de [Hyperliquid](https://hyperliquid.xyz), via son API publique. NexusCharts est indépendante et n'est pas affiliée à Hyperliquid.
- Données de marché fournies par les serveurs NexusCharts. Les prix servent à l'analyse et peuvent différer de ceux de ton courtier.
- Icônes crypto de [cryptocurrency-icons](https://github.com/spothq/cryptocurrency-icons) (CC0 1.0).
- Logos des actions : Apple, NVIDIA, Google, Meta et Tesla de [Simple Icons](https://simpleicons.org) (CC0 1.0) ; Microsoft et Amazon de [Wikimedia Commons](https://commons.wikimedia.org) (domaine public). Les logos sont des marques de leurs propriétaires respectifs et servent seulement à reconnaître le titre ; NexusCharts n'est pas liée à ces entreprises.
- Pine Script est une marque de TradingView, Inc. NexusCharts n'est pas affiliée à TradingView.

---

## ⚠️ Avertissement

NexusCharts est un outil d'analyse. Rien dans l'app ne constitue un conseil financier. Le trading comporte des risques : fais toujours tes propres recherches.

<div align="center">

**© 2026 NexusCharts — Tous droits réservés.**

</div>
