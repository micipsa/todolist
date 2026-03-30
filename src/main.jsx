/**
 * ============================================
 * Fichier : main.jsx
 * Description : Point d'entrée principal de l'application React.
 *
 * Ce fichier initialise l'application en :
 * 1. Sélectionnant l'élément DOM racine (#root dans index.html)
 * 2. Enveloppant l'application avec le Provider de react-redux
 *    pour rendre le store accessible à tous les composants
 * 3. Utilisant StrictMode pour détecter les problèmes potentiels
 *
 * Le composant <Provider> de react-redux injecte le store Redux
 * dans l'arbre de composants React via le Context API.
 * Cela permet à tous les composants enfants d'utiliser
 * useSelector() et useDispatch() pour interagir avec le store.
 * ============================================
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Import du Provider de react-redux pour connecter Redux à React
import { Provider } from "react-redux";
// Import du store Redux configuré
import store from "./JS/store";
// Import des styles globaux
import "./index.css";
// Import du composant racine de l'application
import App from "./App.jsx";

// Création de la racine React et rendu de l'application
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Le Provider rend le store Redux disponible pour tous les composants enfants */}
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);
