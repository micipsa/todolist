/**
 * ============================================
 * Fichier : todoActionType.js
 * Description : Définition des constantes d'action (action types)
 *               pour le Redux store de l'application ToDo.
 *
 * Chaque constante représente un type d'action que le reducer
 * pourra intercepter via un switch/case.
 * On utilise des constantes pour éviter les erreurs de frappe
 * et faciliter la maintenance du code.
 * ============================================
 */

// Action type pour ajouter une nouvelle tâche au state
export const ADD_TASK = "ADD_TASK";

// Action type pour basculer le statut isDone d'une tâche (toggle)
export const TOGGLE_TASK = "TOGGLE_TASK";

// Action type pour modifier la description d'une tâche existante
export const EDIT_TASK = "EDIT_TASK";
