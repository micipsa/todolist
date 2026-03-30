# 📝 ToDo List - Application React avec Redux

Une application de gestion de tâches (ToDo List) construite avec **React** et **Redux** pour la gestion de l'état global.

## 📸 Aperçu

L'application permet de gérer une liste de tâches avec une interface moderne et intuitive :

- Arrière-plan stylisé avec effet parallax
- Formulaire d'ajout de tâches
- Filtrage par statut (All / Done / UnDone)
- Tâches en accordéon dépliables

## 🚀 Fonctionnalités

- ✅ **Ajouter** une nouvelle tâche
- 🔄 **Basculer** le statut d'une tâche (Done / UnDone)
- ✏️ **Modifier** la description d'une tâche
- 🔍 **Filtrer** les tâches par statut (All, Done, UnDone)

## 🛠️ Technologies utilisées

| Technologie         | Utilisation                                                         |
| ------------------- | ------------------------------------------------------------------- |
| **React**           | Bibliothèque UI (composants, hooks)                                 |
| **Redux**           | Gestion de l'état global (store, reducers, actions)                 |
| **React-Redux**     | Connexion entre React et Redux (Provider, useSelector, useDispatch) |
| **React-Bootstrap** | Composants UI stylisés (Button, Form, Accordion)                    |
| **Vite**            | Outil de build rapide pour le développement                         |

## 📁 Structure du projet

```
src/
├── components/
│   ├── AddTask.jsx          # Formulaire d'ajout de tâche
│   ├── ListTask.jsx         # Liste des tâches + filtres
│   └── Task.jsx             # Composant tâche individuelle (Accordion)
├── JS/
│   ├── actionType/
│   │   └── todoActionType.js    # Constantes des types d'actions
│   ├── actions/
│   │   └── todoActions.js       # Action creators (addTask, toggleTask, editTask)
│   ├── reducers/
│   │   ├── index.js             # Root reducer (combineReducers)
│   │   └── todoReducer.js      # Reducer de gestion des tâches
│   └── store/
│       └── index.js             # Configuration du store Redux
├── App.jsx                  # Composant racine
├── App.css                  # Styles personnalisés
├── main.jsx                 # Point d'entrée + Provider Redux
└── index.css                # Styles globaux (reset CSS)
```

## 📊 Architecture Redux

```
Composant (dispatch) → Action Creator → Action → Reducer → Store → Composant (useSelector)
```

### Flux de données :

1. L'utilisateur interagit avec un composant (ex: clic sur "Add Task")
2. Le composant **dispatch** une action via un **action creator**
3. Le **reducer** reçoit l'action et retourne un nouveau **state**
4. Le **store** met à jour l'état global
5. Les composants connectés via **useSelector** se re-rendent automatiquement

## 🏗️ Installation et lancement

### Prérequis

- [Node.js](https://nodejs.org/) (v16 ou supérieur)
- npm (inclus avec Node.js)

### Installation

```bash
# Cloner le repository
git clone https://github.com/micipsa/todolist.git

# Accéder au dossier
cd todolist

# Installer les dépendances
npm install
```

### Lancement en mode développement

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173/`

### Build de production

```bash
npm run build
```

## 📋 Modèle de données

Chaque tâche possède les attributs suivants :

| Attribut      | Type    | Description                                                |
| ------------- | ------- | ---------------------------------------------------------- |
| `id`          | Number  | Identifiant unique (généré par `Math.random()`)            |
| `description` | String  | Description de la tâche                                    |
| `isDone`      | Boolean | Statut de la tâche (`true` = terminée, `false` = en cours) |

## 🧩 Composants

### `AddTask`

Formulaire contrôlé (controlled input) permettant d'ajouter une nouvelle tâche. Utilise `useState` pour le state local et `useDispatch` pour envoyer l'action au store.

### `ListTask`

Affiche la liste des tâches avec un système de filtrage. Utilise `useSelector` pour lire les tâches depuis le store et `useState` pour gérer le filtre actif.

### `Task`

Composant Accordion affichant une tâche individuelle avec la possibilité de :

- Voir les détails en dépliant l'accordéon
- Basculer le statut Done/UnDone
- Modifier la description en mode édition inline

## 📄 Licence

Ce projet a été réalisé dans le cadre d'un checkpoint GoMyCode.
