# Notes d'architecture — Analyse du Starter Code

## Vue d'ensemble

Le starter code est composé d'un **unique fichier** `src/App.tsx` de **354 lignes** qui contient :
- les données hardcodées (tableau d'objets olympiques)
- deux composants (`Home` et `Country`)
- le routing
- la logique métier (calculs de médailles, préparation de graphiques)
- la configuration Chart.js

L'application démarre correctement avec `npm run dev` et affiche une page d'accueil avec un graphique Pie Chart. La page de détail pays (`Country`) existe dans le code mais **n'est pas accessible** car aucune route ne pointe vers elle.

---

## Problèmes identifiés

### Anti-pattern 1 — Données hardcodées dans le composant
- **Où** : `App.tsx`, lignes 25-145 (~120 lignes de données JSON directement dans le fichier)
- **Problème** : Les données olympiques sont définies comme une constante directement dans le composant. Cela mélange les responsabilités (données vs UI) et rend le fichier illisible.
- **Impact** : Impossible de réutiliser ces données ailleurs, difficile à maintenir. Dans un vrai projet, ces données viendraient d'une API back-end.
- **Solution** : Externaliser dans un fichier `data/olympics.json` ou un module dédié, et créer un service/hook pour le fetching.

### Anti-pattern 2 — Composant incohérent avec le nom du fichier
- **Où** : `App.tsx` contient le composant `Home`
- **Problème** : Le nom du fichier (`App.tsx`) ne correspond pas au composant principal qu'il contient (`Home`). Cela crée de la confusion pour les développeurs.
- **Solution** : Séparer `Home` dans `pages/Home.tsx` et garder `App.tsx` uniquement pour le point d'entrée de l'application.

### Anti-pattern 3 — Utilisation de `any` partout
- **Où** : `useState<any>(null)`, paramètres de fonctions (`country: any`, `sum: any`, `p: any`, `d: any`)
- **Problème** : L'utilisation massive de `any` annule tous les bénéfices de TypeScript : pas d'autocomplétion, pas de vérification de types, pas de détection d'erreurs à la compilation.
- **Solution** : Créer des interfaces TypeScript (`Country`, `Participation`) dans un dossier `models/` et les utiliser partout.

### Anti-pattern 4 — useEffect avec logique lourde et simulation de fetch
- **Où** : `Home` composant, le `useEffect` simule un chargement avec `setTimeout`
- **Problème** : La logique de chargement de données est directement dans le composant. En mode strict de React, ce code s'exécute deux fois. Le `setTimeout` simule un appel API mais sans gestion d'erreur.
- **Référence** : [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)
- **Solution** : Extraire dans un custom hook (`useOlympicsData`) qui gère les états `loading`, `error`, et `data`.

### Anti-pattern 5 — console.log laissés dans le code (×4 occurrences)
- **Où** : Dans `Home` (2×), dans `Country` (2×), et dans `App` (1×)
- **Problème** : Les `console.log` de debug doivent être retirés avant la mise en production. Ils polluent la console et peuvent exposer des données sensibles.
- **Solution** : Supprimer tous les `console.log` ou utiliser un logger configurable.

### Anti-pattern 6 — Logique métier dans le composant
- **Où** : `calculateTotalMedals()` définie directement dans `Home`
- **Problème** : La logique de calcul est couplée au composant UI. Impossible de la réutiliser ou de la tester unitairement.
- **Solution** : Extraire dans un service (`services/olympicsService.ts`) ou dans un custom hook.

### Anti-pattern 7 — État de chargement dérivé au lieu d'un état dédié
- **Où** : `if (!data) { return <div>Chargement...</div> }`
- **Problème** : L'état de chargement est déterminé par l'absence de données (`data === null`). Pas de distinction entre "en cours de chargement" et "erreur" ou "données vides".
- **Solution** : Utiliser des états explicites `loading` et `error` dans un custom hook.

### Anti-pattern 8 — Cartes UI dupliquées (×2 composants)
- **Où** : Les cartes indicateurs (Pays participants, Éditions des JO) dans `Home` et (Participations, Médailles, Athlètes) dans `Country` utilisent le même pattern HTML/CSS.
- **Problème** : Code dupliqué → maintenance double, risque d'incohérence visuelle.
- **Solution** : Créer un composant réutilisable `Indicator` avec des props (`title`, `value`, `color`).

### Anti-pattern 9 — Plusieurs composants dans le même fichier
- **Où** : `Home`, `Country` et `App` sont tous dans `App.tsx`
- **Problème** : Un fichier de 354 lignes contenant 3 composants est difficile à naviguer et à maintenir. Le composant `Country` est marqué `eslint-disable` car non utilisé.
- **Solution** : Un composant par fichier, organisés dans `pages/` et `components/`.

### Anti-pattern 10 — Préparation des données graphiques dans le composant
- **Où** : `chartData`, `chartOptions` dans `Home` ; `evolutionData`, `evolutionOptions` dans `Country`
- **Problème** : La configuration des graphiques Chart.js est mélangée avec le JSX. Cela alourdit les composants et rend la logique de présentation difficile à isoler.
- **Solution** : Extraire la configuration dans des fonctions utilitaires ou dans la logique du hook/service.

### Anti-pattern 11 — Routing dans App.tsx sans module dédié
- **Où** : `BrowserRouter`, `Routes`, `Route` directement dans le composant `App`
- **Problème** : Le routing est mélangé avec le composant racine. Pas de page 404. Le composant `Country` n'est pas routé (pas de `<Route path="/country/:id">`).
- **Solution** : Créer un module `router/AppRouter.tsx` dédié avec toutes les routes, y compris une page `NotFound` (404).

---

## Autres observations

### Pas de gestion d'erreur
- Si le pays n'est pas trouvé dans `Country`, le code fait `country.participations` sur `undefined` → crash.
- Aucun try/catch, aucun état d'erreur.

### Pas de page 404
- Les routes non reconnues n'affichent rien.

### Nombre d'éditions hardcodé
- `totalGamesEditions = 5` est hardcodé au lieu d'être calculé dynamiquement.

### Structure de dossiers absente
- Tout est dans `src/` sans organisation : pas de `components/`, `pages/`, `hooks/`, `models/`, `services/`.

---

## Plan de refactorisation proposé

```
src/
├── components/        # Composants réutilisables (dumb)
│   ├── Indicator.tsx
│   ├── Loading.tsx
│   └── ErrorMessage.tsx
├── pages/             # Pages (smart components)
│   ├── Home.tsx
│   ├── CountryDetail.tsx
│   └── NotFound.tsx
├── hooks/             # Custom hooks
│   ├── useOlympicsData.ts
│   └── useCountryData.ts
├── models/            # Interfaces TypeScript
│   └── olympics.ts
├── data/              # Données statiques
│   └── olympics.data.ts
├── services/          # Logique métier
│   └── olympicsService.ts
├── router/            # Configuration du routing
│   └── AppRouter.tsx
├── config/            # Configuration (Chart.js, etc.)
│   └── chartConfig.ts
├── App.tsx            # Point d'entrée simplifié
└── main.tsx
```

### Principes directeurs
1. **Séparation des responsabilités** : UI ≠ logique ≠ données
2. **Un composant par fichier**
3. **Typage strict TypeScript** : zéro `any`
4. **Custom hooks** pour la logique métier et le fetching
5. **Composants dumb/smart** : les composants UI reçoivent des props, les pages orchestrent la logique
6. **Architecture prête pour une API REST** : le service simule un appel async
