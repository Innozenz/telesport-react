# Architecture Front-End — TéléSport

## Vue d'ensemble

L'application TéléSport est construite avec **React 19**, **TypeScript** et **Vite**. L'architecture suit les principes de **séparation des responsabilités**, de **modularité** et de **scalabilité**, en s'appuyant sur des composants fonctionnels, des custom hooks et un typage strict.

## Structure des dossiers

```
src/
├── config/              # Configuration des librairies tierces
│   └── chartjs.config.ts    # Enregistrement des modules Chart.js (+ Filler)
├── models/              # Interfaces et types TypeScript
│   └── olympic.model.ts     # Interfaces Country et Participation
├── data/                # Données statiques (mock / simulation API)
│   └── olympics.data.ts     # Données olympiques typées
├── services/            # Logique métier et accès aux données
│   └── olympic.service.ts   # Fonctions de fetching et calculs
├── hooks/               # Custom Hooks React
│   ├── useOlympicsData.ts   # Hook pour les données de tous les pays
│   └── useCountryData.ts    # Hook pour les données d'un pays
├── components/          # Composants UI réutilisables (dumb components)
│   ├── HeaderComponent.tsx  # En-tête réutilisable (titre + indicateurs)
│   ├── Indicator.tsx        # Carte indicateur (titre + valeur)
│   ├── Loading.tsx          # Spinner de chargement
│   └── ErrorMessage.tsx     # Affichage d'erreur avec lien retour
├── pages/               # Composants de pages (smart components)
│   ├── Home.tsx             # Dashboard avec Pie chart
│   ├── CountryDetail.tsx    # Détail d'un pays avec Line/Area chart
│   └── NotFound.tsx         # Page 404
├── router/              # Configuration du routing
│   └── AppRouter.tsx        # Définition des routes
├── App.tsx              # Point d'entrée de l'application
├── main.tsx             # Rendu React (createRoot)
└── index.css            # Styles globaux (Tailwind CSS)
```

## Principes d'architecture

### 1. Séparation des responsabilités

- **Models** : Définissent la structure des données avec des interfaces TypeScript strictes (pas de `any`).
- **Data** : Isole les données statiques, simulant une source de données externe.
- **Services** : Contiennent la logique métier (calculs, accès aux données). Prêts à être connectés à une API REST.
- **Hooks** : Encapsulent la logique d'état et les effets de bord (fetching, loading, error).
- **Components** : Composants purement présentationnels (dumb), réutilisables et sans logique métier.
- **Pages** : Composants intelligents (smart) qui orchestrent les hooks et composent l'UI.

### 2. Smart Components vs Dumb Components

| Type | Rôle | Exemples |
|------|------|----------|
| **Smart** (Pages) | Utilisent les hooks, gèrent la logique | `Home`, `CountryDetail` |
| **Dumb** (Components) | Reçoivent des props, affichent l'UI | `HeaderComponent`, `Indicator`, `Loading`, `ErrorMessage` |

### 3. HeaderComponent — Composant réutilisable

Le `HeaderComponent` est un composant dumb partagé entre le Dashboard et la page Détail. Il affiche :
- un **titre** de page (ex. "Historique des Jeux Olympiques" ou le nom du pays) ;
- un **sous-titre** optionnel ;
- une **liste d'indicateurs** (KPIs) avec grille responsive adaptative.

Chaque indicateur est défini par l'interface `IndicatorData` (`title`, `value`, `color?`) et est rendu via le composant `Indicator`.

### 4. Custom Hooks

Les custom hooks centralisent la logique de récupération de données :

- **`useOlympicsData`** : Récupère la liste complète des pays avec gestion des états `loading` et `error`.
- **`useCountryData`** : Récupère un pays par ID avec validation de l'identifiant et gestion d'erreur (pays introuvable).

### 5. Typage TypeScript strict

- Toutes les données sont typées via les interfaces `Country` et `Participation`.
- Les props des composants sont typées avec des interfaces dédiées (`IndicatorProps`, `HeaderComponentProps`, `IndicatorData`, `ErrorMessageProps`).
- Aucune utilisation de `any` dans le code.

### 6. Gestion des erreurs et des états

- **Loading** : Spinner animé affiché pendant le chargement (composant `Loading`).
- **Empty** : Message "Aucune donnée disponible" si les données sont vides.
- **Error** : Message d'erreur clair avec lien retour (composant `ErrorMessage`).
- **404** : Page `NotFound` pour les routes inexistantes.
- **ID invalide** : Le hook `useCountryData` détecte les IDs invalides et les pays introuvables.

### 7. Routing (SPA)

Les routes sont centralisées dans `AppRouter.tsx` :

| Route | Page | Description |
|-------|------|-------------|
| `/` | `Home` | Dashboard avec pie chart des médailles |
| `/country/:id` | `CountryDetail` | Détail d'un pays avec graphique d'évolution |
| `*` | `NotFound` | Page 404 |

La navigation entre les pages est fluide (SPA) grâce à React Router :
- Clic sur un pays dans le pie chart → navigation vers `/country/:id`
- Lien "Retour à l'accueil" sur la page détail → retour au Dashboard
- Saisie directe d'URL → le pays est vérifié ; si introuvable, message d'erreur

### 8. Responsive Design

L'interface s'adapte à 3 breakpoints :

| Appareil | Largeur | Comportement |
|----------|---------|--------------|
| Mobile | ≤ 640px | Pile verticale, padding réduit |
| Tablette | 640–1024px | Grille 2 colonnes pour indicateurs |
| Desktop | ≥ 1024px | Grille complète, graphique large |

### 9. Accessibilité (A11y)

- `aria-label` sur les graphiques (descriptions textuelles).
- `aria-label` sur le lien de retour.
- Contrastes AA respectés (texte blanc sur fond sombre).
- Focus visibles par défaut (Tailwind).

## Préparation API REST

L'architecture est conçue pour faciliter la transition vers une API REST :

1. Le fichier `data/olympics.data.ts` peut être remplacé par des appels `fetch`/`axios` dans `services/olympic.service.ts`.
2. Les custom hooks n'auront pas besoin d'être modifiés car ils consomment déjà des Promises.
3. Les composants UI restent inchangés car ils reçoivent des données typées via les props.

## Anti-patterns corrigés

| # | Anti-pattern | Solution |
|---|-------------|----------|
| 1 | Données hardcodées dans le composant | Extraction dans `data/olympics.data.ts` |
| 2 | Composant incohérent avec le nom du fichier | Un fichier par composant dans `pages/` |
| 3 | Utilisation de `any` | Interfaces TypeScript strictes dans `models/` |
| 4 | `useEffect` avec logique lourde | Custom hooks dédiés (`useOlympicsData`, `useCountryData`) |
| 5 | `console.log` en production | Suppression de tous les `console.log` |
| 6 | Logique métier dans le composant | Extraction dans `services/olympic.service.ts` |
| 7 | État de chargement dérivé | États `loading` et `error` explicites |
| 8 | Cartes UI dupliquées | Composant réutilisable `HeaderComponent` + `Indicator` |
| 9 | Plusieurs composants par fichier | Un fichier = un composant |
| 10 | Préparation des données chart dans le composant | Séparation logique/UI via services et hooks |
| 11 | Routing dans App.tsx | Module dédié `router/AppRouter.tsx` |
