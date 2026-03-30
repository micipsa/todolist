/**
 * ============================================
 * Fichier : index.js (Root Reducer)
 * Description : Combine tous les reducers de l'application
 *               en un seul reducer racine (root reducer).
 *
 * La fonction combineReducers() de Redux permet de diviser
 * la logique du state en plusieurs reducers indépendants,
 * chacun gérant une partie spécifique du state global.
 *
 * Dans notre cas, on n'a qu'un seul reducer (todoReducer),
 * mais cette structure permet d'ajouter facilement d'autres
 * reducers si l'application grandit (ex: userReducer, authReducer...).
 * ============================================
 */

// Import de combineReducers depuis Redux
import { combineReducers } from "redux";

// Import du reducer responsable de la gestion des tâches
import todoReducer from "./todoReducer";

/**
 * Combinaison de tous les reducers en un rootReducer.
 * Le state global sera structuré comme :
 * {
 *   todoReducer: { tasks: [...] }
 * }
 *
 * On accède donc au state via : state.todoReducer.tasks
 */
const rootReducer = combineReducers({
  todoReducer,
});

// Export du root reducer pour la création du store
export default rootReducer;
