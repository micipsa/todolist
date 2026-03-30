/**
 * ============================================
 * Fichier : todoActions.js
 * Description : Définition des action creators pour l'application ToDo.
 *
 * Les action creators sont des fonctions qui retournent un objet action
 * contenant un "type" et un "payload". Elles sont utilisées avec
 * dispatch() pour envoyer des actions au Redux store.
 * ============================================
 */

// Import des constantes d'action types depuis le fichier dédié
import { ADD_TASK, TOGGLE_TASK, EDIT_TASK } from "../actionType/todoActionType";

/**
 * Action creator pour ajouter une nouvelle tâche.
 * @param {Object} task - L'objet tâche à ajouter, contenant :
 *   - id : identifiant unique (généré avec Math.random())
 *   - description : texte descriptif de la tâche
 *   - isDone : booléen indiquant si la tâche est terminée (false par défaut)
 * @returns {Object} - L'action avec type ADD_TASK et le payload contenant la tâche
 */
export const addTask = (task) => {
  return {
    type: ADD_TASK,
    payload: task,
  };
};

/**
 * Action creator pour basculer le statut d'une tâche (toggle isDone).
 * Permet de marquer une tâche comme "Done" ou "UnDone".
 * @param {number} id - L'identifiant unique de la tâche à modifier
 * @returns {Object} - L'action avec type TOGGLE_TASK et l'id en payload
 */
export const toggleTask = (id) => {
  return {
    type: TOGGLE_TASK,
    payload: id,
  };
};

/**
 * Action creator pour modifier la description d'une tâche existante.
 * @param {number} id - L'identifiant unique de la tâche à modifier
 * @param {string} newDescription - La nouvelle description de la tâche
 * @returns {Object} - L'action avec type EDIT_TASK et un payload contenant l'id et la nouvelle description
 */
export const editTask = (id, newDescription) => {
  return {
    type: EDIT_TASK,
    payload: { id, newDescription },
  };
};
