/**
 * ============================================
 * Fichier : store/index.js
 * Description : Création et configuration du Redux store.
 *
 * Le store est l'objet central de Redux qui :
 * - Contient l'état global (state) de l'application
 * - Permet l'accès au state via store.getState()
 * - Permet la mise à jour du state via store.dispatch(action)
 * - Enregistre les listeners via store.subscribe(listener)
 *
 * On utilise createStore() en lui passant le rootReducer
 * qui contient tous nos reducers combinés.
 * ============================================
 */

// Import de createStore depuis Redux pour créer le store
import { createStore } from "redux";

// Import du root reducer qui combine tous les reducers
import rootReducer from "../reducers";

/**
 * Création du store Redux avec le rootReducer.
 * Ce store sera injecté dans l'application via le composant
 * <Provider> de react-redux dans main.jsx.
 */
const store = createStore(rootReducer);

// Export du store pour l'utiliser dans le Provider
export default store;
