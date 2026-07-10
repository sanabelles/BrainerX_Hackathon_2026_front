# Dunia Parapharm & Cosmetics — Guide React (front-end, backend simulé)

Ce projet est une implémentation **React** complète et fonctionnelle du plan de pages fourni
(site public, espace client, espace livreur, back-office admin avec rôles), construite à
partir du design de la maquette HTML. Le backend est **simulé** (mock services en mémoire)
pour que tout soit testable immédiatement ; l'architecture est pensée pour qu'on remplace
ensuite les mocks par de vrais appels API sans toucher aux composants.

---

## 1. Prérequis

- Node.js 18+ et npm installés sur votre machine (ce sandbox n'a pas d'accès réseau pour
  installer les paquets, donc l'installation doit se faire chez vous).

## 2. Installation

```bash
cd dunia-frontend
npm install
npm run dev
```

Ouvrez `http://localhost:5173`. `npm run build` génère le build de production dans `dist/`.

## 3. Structure du projet

```
dunia-frontend/
  src/
    main.jsx              # point d'entrée, monte tous les Providers
    App.jsx                # arborescence complète des routes (React Router)
    i18n.js                 # dictionnaire FR / EN
    styles/theme.css         # design system porté depuis la maquette HTML (couleurs, typo, composants)
    context/
      LanguageContext.jsx    # bascule FR/EN globale (équivalent du data-fr/data-en du HTML)
      CartContext.jsx        # panier + liste de souhaits (état global côté client)
      AuthContext.jsx        # authentification client (site public)
      AdminAuthContext.jsx   # authentification staff + permissions par rôle (back-office)
    data/                    # données mock (produits, catégories, packs, commandes, utilisateurs)
    services/                # couche d'accès aux données : à remplacer par de vrais appels API
    components/              # Header, Footer, ProductCard, AdminLayout, icônes SVG partagées
    pages/                    # une page = un composant, une route
      admin/                  # pages du back-office
```

### Pourquoi cette séparation `services/` ?

Chaque fonction dans `src/services/*.js` retourne une `Promise`, exactement comme le ferait
un `fetch()` vers une vraie API. Les pages appellent uniquement ces fonctions, jamais les
données mock directement. Résultat : pour brancher un vrai backend plus tard, il suffit de
réécrire le **corps** de chaque fonction sans changer sa signature, par exemple :

```js
// src/services/productsService.js — version mock actuelle
export async function listProducts({ category, search, sort } = {}) {
  // ... filtre le tableau products en mémoire
  return mockDelay(result);
}

// version connectée à une vraie API (à venir)
export async function listProducts(params) {
  const res = await fetch(`/api/products?${new URLSearchParams(params)}`);
  if (!res.ok) throw new Error('Failed to load products');
  return res.json();
}
```

Aucun composant n'a besoin d'être modifié : ils font déjà `await listProducts(...)`.

## 4. Les trois espaces (comme dans le plan de pages)

### A. Site public / Espace client — `/`, FR-EN
Routes principales : `/` (accueil), `/boutique`, `/produit/:id`, `/packs`, `/panier`,
`/paiement`, `/confirmation/:id`, `/suivi`, `/fidelite`, `/mes-commandes`,
`/liste-de-souhaits`, `/connexion`, `/inscription`, `/mot-de-passe-oublie`, `/compte`,
`/a-propos`, `/contact`, `/faq`, `/mentions-legales`.

- Le panier (`CartContext`) et la wishlist vivent en mémoire côté client (pas de
  `localStorage`, volontairement, pour rester simple ; à connecter à une session/API plus tard).
- Le checkout (`/paiement`) gère 3 modes de paiement : carte, à la livraison, et
  **paiement facilité** (upload de dossier, comme demandé dans le plan).
- Le suivi (`/suivi`) simule une timeline de statuts (confirmée → préparation → expédiée →
  en livraison → livrée), prête à être branchée sur une vraie API transporteur.

### B. Espace livreur — `/livreur`
Version minimale : liste des commandes en cours de traitement/livraison avec un bouton
"Marquer livrée". À enrichir avec authentification livreur dédiée si besoin.

### C. Back-office administration — `/admin/*`
- `/admin/connexion` : connexion staff (5 comptes de démo, un par rôle, voir plus bas).
- `AdminAuthContext` gère une fonction `can(page)` qui vérifie les permissions du rôle
  connecté (`src/data/users.js` → `rolePermissions`), et `AdminLayout` n'affiche dans la
  barre latérale que les pages autorisées pour ce rôle — exactement le modèle "accès
  modulaire selon le rôle" du plan.
- Pages : Dashboard (KPIs), Produits (CRUD), Stocks (ajustement + alertes rupture), Packs
  promo, Commandes (changement de statut), Documents (BC/BL/Factures — boutons prêts à
  brancher sur une génération PDF/Excel réelle), Fidélité (paramétrage paliers/points),
  Utilisateurs & rôles, Statistiques, Paramètres.

## 5. Comptes de démonstration

**Client** (site public) : `sarah@example.com` + n'importe quel mot de passe (mock).

**Staff** (back-office), n'importe quel mot de passe :
| Email | Rôle | Accès |
|---|---|---|
| admin@dunia.dz | Admin général | tout |
| stock@dunia.dz | Responsable de stock | produits, stocks, packs |
| commandes@dunia.dz | Gestionnaire commandes | commandes, documents |
| compta@dunia.dz | Comptabilité | documents, statistiques |
| avis@dunia.dz | Responsable des avis | produits |

## 6. Prochaines étapes pour brancher un vrai backend

1. Remplacer le contenu de `src/services/*.js` par de vrais appels `fetch`/`axios` vers votre
   API REST (Node/Express, Laravel, Django...).
2. Remplacer `AuthContext`/`AdminAuthContext` pour stocker un vrai token (JWT) après login et
   l'attacher aux requêtes (`Authorization: Bearer ...`).
3. Ajouter la persistance du panier (ex : table `cart_items` liée à l'utilisateur, ou
   `sessionStorage` en attendant mieux — noter que `localStorage`/`sessionStorage` ne
   fonctionnent pas dans les artefacts Claude mais fonctionnent normalement dans ce projet
   Vite classique une fois lancé sur votre machine).
4. Brancher `/suivi` sur l'API réelle du livreur/transporteur.
5. Brancher `/admin/documents` sur un vrai service de génération de PDF/Excel (BC, BL,
   factures).
6. Ajouter une vraie route protégée (`ProtectedRoute`) si vous voulez empêcher l'accès à
   `/compte`, `/mes-commandes` etc. sans connexion stricte (actuellement seule `/compte`
   redirige vers `/connexion` si non connecté).

## 7. Design system

Toutes les couleurs, polices (Fraunces / Inter / JetBrains Mono) et composants visuels
(header, hero "ticket", cartes produits, chips de filtre, bannière paiement facilité,
paliers de fidélité) sont repris fidèlement de la maquette HTML fournie et centralisés dans
`src/styles/theme.css`, réutilisés à l'identique dans le back-office (avec une variante
sombre pour la sidebar admin).

## 8. Nouveautés (v2)

- **Suivi de commande avec carte** (`/suivi`) : entrez un numéro de commande, une carte
  SVG mock affiche la progression entrepôt → wilaya. À remplacer par une vraie carte
  (Leaflet/Mapbox/Google Maps) une fois une API transporteur connectée (`src/components/OrderMap.jsx`).
- **Avis clients** : formulaire public (`/avis`), affichage des avis approuvés sur l'accueil
  et sur `/avis`, historique personnel dans `/mes-avis`. Modération admin (approuver /
  mettre en attente / supprimer) dans `/admin/avis`, réservé au rôle "Responsable des avis"
  et à l'Admin général.
- **Bannière défilante des meilleures ventes** sur l'accueil (`BestSellersMarquee.jsx`).
- **Checkout simplifié** : prénom, nom, téléphone, **wilaya** (58 wilayas), adresse — paiement
  **toujours à la livraison (COD)**.
- **Pop-up de confirmation** à chaque ajout au panier et à chaque commande confirmée
  (`NotificationContext` + composant `Popup`).
- **Anti-abus commandes** : un même numéro de téléphone ne peut pas passer plus de 3
  commandes sur une fenêtre glissante de 30 minutes (`ordersService.js`, à remplacer par une
  vraie règle côté serveur en production).
- **Back-office — fenêtres fonctionnelles** : ajout/édition de produits (avec upload de
  plusieurs photos en bannière défilante), création de packs promotionnels à partir du stock
  existant avec pourcentage de remise (répercuté immédiatement côté client), invitation/édition
  du staff (un Admin général peut créer un autre Admin général), aperçu des documents
  BC/BL/Facture dans une fenêtre imprimable.
- **Graphiques** : le tableau de bord et les statistiques incluent désormais des graphiques
  en anneau (répartition des commandes/catégories) et des courbes (tendance du CA), tous en
  SVG pur sans dépendance externe (`src/components/Charts.jsx`).

### Limite connue (mock)
Les produits ajoutés/modifiés dans `/admin/produits` vivent dans un store admin séparé
(`adminService.js`) et n'apparaissent pas encore automatiquement dans la boutique client
(`/boutique`), qui reste basée sur le catalogue de démonstration (`data/products.js`). Les
deux stores utilisent la même forme de données ; le jour où un vrai backend est branché,
les deux écrans liront la même source et cette limite disparaît d'elle-même. Les **packs
promotionnels**, **catégories** et **marques**, eux, sont déjà partagés en temps réel entre
l'admin et le client.

## 9. Nouveautés (v3)

- **Identité visuelle réelle** : le logo fourni remplace l'ancien logo dessiné, partout
  (header, footer, back-office, favicon `public/brand/favicon.png`).
- **Écran de démarrage (loader)** animé à partir des visuels fournis (`public/brand/loader/`),
  affiché une fois à l'ouverture de l'app (`src/components/Loader.jsx`).
- **Trilingue FR / EN / AR** avec bascule RTL automatique pour l'arabe (`src/context/LanguageContext.jsx`,
  police Cairo). Le dictionnaire `src/i18n.js` est traduit intégralement dans les 3 langues ;
  quelques textes très spécifiques à une page (descriptions de démonstration) basculent sur
  l'anglais en arabe faute de traduction dédiée — à compléter au besoin, le mécanisme est en place.
- **Avis** : les champs auteur/email se remplissent automatiquement depuis la session ; publier
  un avis (comme finaliser une commande) nécessite désormais d'être connecté — la navigation et
  la lecture du site restent libres sans compte.
- **Téléchargements réels** : PDF (BC/BL/Facture) via `jspdf` + `jspdf-autotable`, exports
  CSV et Excel (`xlsx`) pour les commandes, dans `/admin/documents` et `/admin/statistiques`
  (`src/utils/documents.js`).
- **Catégories & marques gérées par l'admin** (`/admin/categories`) : ajoutées ici, elles
  apparaissent immédiatement comme filtres dans la boutique client.
- **Charte graphique appliquée aux graphiques** admin (violet/sarcelle de la marque).
- **Animations & micro-interactions** : survols enrichis (cartes, liens, tableaux), dégradé
  animé derrière le hero, défilement fluide.
- Le bandeau d'accueil qui parlait encore de "paiement facilité" a été remplacé (le paiement
  est désormais toujours à la livraison) par une mise en avant des avis clients et best-sellers.


