/**
 * ============================================
 * Composant : Task
 * Description : Affiche une tâche individuelle dans un Accordion
 *               (composant dépliable de React-Bootstrap).
 *
 * Fonctionnalités :
 * - Afficher la description de la tâche (barrée si isDone = true)
 * - Basculer le statut Done/UnDone via le bouton toggle
 * - Modifier la description via le mode édition (inline editing)
 *
 * Ce composant utilise :
 * - useState pour gérer le mode édition et la description modifiée
 * - useDispatch pour envoyer les actions toggle et edit au store
 * - Accordion de React-Bootstrap pour l'affichage dépliable
 * ============================================
 */

import React, { useState } from "react";
import { Accordion, Button, Form } from "react-bootstrap";
import { useDispatch } from "react-redux";
// Import des action creators pour toggle et edit
import { toggleTask, editTask } from "../JS/actions/todoActions";

/**
 * Composant Task - Reçoit un objet tâche en props.
 * @param {Object} props.tsk - L'objet tâche contenant id, description, isDone
 */
const Task = ({ tsk }) => {
  // Hook pour dispatcher des actions au store Redux
  const dispatch = useDispatch();

  /**
   * State local pour gérer le mode édition.
   * isEditing = true : le champ input apparaît pour modifier la description
   * isEditing = false : la description est affichée normalement
   */
  const [isEditing, setIsEditing] = useState(false);

  /**
   * State local pour stocker temporairement la description modifiée.
   * Initialisé avec la description actuelle de la tâche.
   */
  const [editedDescription, setEditedDescription] = useState(tsk.description);

  /**
   * Gestionnaire pour basculer le statut isDone de la tâche.
   * Dispatch l'action toggleTask avec l'id de la tâche.
   */
  const handleToggle = () => {
    dispatch(toggleTask(tsk.id));
  };

  /**
   * Gestionnaire pour le bouton Edit/Save.
   * - Si on est en mode édition et que la description n'est pas vide :
   *   on dispatch l'action editTask pour sauvegarder la modification
   * - On bascule le mode édition (toggle isEditing)
   */
  const handleEdit = () => {
    if (isEditing && editedDescription.trim() !== "") {
      // Sauvegarde de la nouvelle description dans le store Redux
      dispatch(editTask(tsk.id, editedDescription));
    }
    // Bascule entre le mode édition et le mode affichage
    setIsEditing(!isEditing);
  };

  return (
    // Composant Accordion de React-Bootstrap pour l'affichage dépliable
    <Accordion className="mb-2">
      <Accordion.Item eventKey="0">
        {/* En-tête de l'accordion : affiche la description */}
        <Accordion.Header>
          {/* Style conditionnel : texte barré si la tâche est terminée */}
          <span
            style={{
              textDecoration: tsk.isDone ? "line-through" : "none",
              color: tsk.isDone ? "#999" : "inherit",
            }}>
            {tsk.description}
          </span>
        </Accordion.Header>

        {/* Corps de l'accordion : détails et boutons d'action */}
        <Accordion.Body>
          {/* Affichage conditionnel : champ input en mode édition, texte sinon */}
          {isEditing ? (
            <Form.Control
              type="text"
              value={editedDescription}
              onChange={(e) => setEditedDescription(e.target.value)}
              className="mb-3"
            />
          ) : (
            <p>
              <strong>Description:</strong> {tsk.description}
            </p>
          )}

          {/* Affichage du statut avec un badge coloré (vert = Done, jaune = Not Done) */}
          <p>
            <strong>Status:</strong>{" "}
            <span
              className={`badge ${tsk.isDone ? "bg-success" : "bg-warning"}`}>
              {tsk.isDone ? "Done" : "Not Done"}
            </span>
          </p>

          {/* Boutons d'action : Toggle Done/UnDone et Edit/Save */}
          <div className="d-flex gap-2">
            {/* Bouton pour basculer le statut de la tâche */}
            <Button
              variant={tsk.isDone ? "warning" : "success"}
              size="sm"
              onClick={handleToggle}>
              {tsk.isDone ? "Mark Undone" : "Mark Done"}
            </Button>

            {/* Bouton pour activer/sauvegarder le mode édition */}
            <Button
              variant={isEditing ? "primary" : "info"}
              size="sm"
              onClick={handleEdit}>
              {isEditing ? "Save" : "Edit"}
            </Button>
          </div>
        </Accordion.Body>
      </Accordion.Item>
    </Accordion>
  );
};

export default Task;
