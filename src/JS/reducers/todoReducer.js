/**
 * ============================================
 * Fichier : todoReducer.js
 * Description : Le reducer principal de l'application ToDo.
 *
 * Un reducer est une fonction pure qui prend le state actuel
 * et une action, puis retourne un nouveau state.
 * Il ne modifie JAMAIS le state directement (immutabilité),
 * on retourne toujours un nouvel objet via le spread operator (...).
 * ============================================
 */

// Import des action types pour les utiliser dans le switch/case
import { ADD_TASK, TOGGLE_TASK, EDIT_TASK } from "../actionType/todoActionType";

/**
 * État initial du reducer.
 * Contient un tableau vide de tâches qui sera rempli
 * au fur et à mesure que l'utilisateur ajoute des tâches.
 */
const initialState = {
  tasks: [],
};

/**
 * Fonction reducer pour gérer les tâches.
 * @param {Object} state - L'état actuel (initialState par défaut)
 * @param {Object} action - L'action dispatchée contenant type et payload
 * @returns {Object} - Le nouveau state mis à jour
 */
const todoReducer = (state = initialState, action) => {
  switch (action.type) {
    /**
     * Cas ADD_TASK : Ajouter une nouvelle tâche au tableau.
     * On utilise le spread operator pour copier le state existant
     * et on ajoute la nouvelle tâche à la fin du tableau tasks.
     */
    case ADD_TASK:
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };

    /**
     * Cas TOGGLE_TASK : Basculer le statut isDone d'une tâche.
     * On utilise .map() pour parcourir toutes les tâches :
     * - Si l'id correspond, on inverse la valeur de isDone
     * - Sinon, on retourne la tâche sans modification
     */
    case TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload ? { ...task, isDone: !task.isDone } : task,
        ),
      };

    /**
     * Cas EDIT_TASK : Modifier la description d'une tâche.
     * On utilise .map() pour trouver la tâche par son id
     * et mettre à jour sa description avec la nouvelle valeur.
     */
    case EDIT_TASK:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, description: action.payload.newDescription }
            : task,
        ),
      };

    /**
     * Cas par défaut : Retourner le state sans modification.
     * Ceci est obligatoire pour que Redux fonctionne correctement
     * avec des actions qu'on ne gère pas dans ce reducer.
     */
    default:
      return state;
  }
};

// Export du reducer pour l'utiliser dans le combineReducers
export default todoReducer;
