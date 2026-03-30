/**
 * ============================================
 * Composant : AddTask
 * Description : Formulaire permettant à l'utilisateur d'ajouter
 *               une nouvelle tâche à la liste.
 *
 * Ce composant utilise :
 * - useState (React Hook) pour gérer l'état local du champ de saisie
 * - useDispatch (React-Redux Hook) pour envoyer des actions au store
 * - React-Bootstrap pour le style du formulaire (Form, Button)
 * ============================================
 */

import React, { useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useDispatch } from "react-redux";
// Import de l'action creator pour ajouter une tâche
import { addTask } from "../JS/actions/todoActions";

const AddTask = () => {
  /**
   * State local pour stocker la description saisie par l'utilisateur.
   * Initialisé avec une chaîne vide.
   */
  const [description, setDescription] = useState("");

  /**
   * Hook useDispatch() retourne la fonction dispatch
   * qui permet d'envoyer des actions au Redux store.
   */
  const dispatch = useDispatch();

  /**
   * Gestionnaire de soumission du formulaire.
   * - Empêche le rechargement de la page (preventDefault)
   * - Crée un nouvel objet tâche avec un id unique, la description et isDone: false
   * - Dispatch l'action addTask pour ajouter la tâche au store
   * - Réinitialise le champ de saisie
   *
   * @param {Event} e - L'événement de soumission du formulaire
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    // Création de l'objet tâche avec un id généré par Math.random()
    const newTask = { id: Math.random(), description, isDone: false };
    // Envoi de l'action au store Redux via dispatch
    dispatch(addTask(newTask));
    // Réinitialisation du champ input après l'ajout
    setDescription("");
  };

  return (
    <div>
      {/* Formulaire avec l'événement onSubmit lié à handleSubmit */}
      <Form onSubmit={handleSubmit}>
        <div className="d-flex align-items-center gap-3">
          {/* Champ de saisie contrôlé (controlled input) */}
          <Form.Control
            type="text"
            className="mb-0"
            placeholder="Enter your description..."
            required
            value={description} // Valeur liée au state local
            onChange={(e) => setDescription(e.target.value)} // Mise à jour du state à chaque frappe
          />
          {/* Bouton de soumission du formulaire */}
          <Button variant="primary" type="submit">
            Add Task
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default AddTask;
