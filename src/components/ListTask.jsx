/**
 * ============================================
 * Composant : ListTask
 * Description : Affiche la liste des tâches avec un système
 *               de filtrage (All / Done / UnDone).
 *
 * Ce composant utilise :
 * - useSelector (React-Redux Hook) pour lire les tâches depuis le store
 * - useState pour gérer le filtre actif localement
 * - Le composant Task pour afficher chaque tâche individuellement
 *
 * Le filtrage se fait côté client en utilisant .filter() sur le
 * tableau de tâches récupéré du Redux store.
 * ============================================
 */

import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Button } from "react-bootstrap";
// Import du composant enfant Task pour afficher chaque tâche
import Task from "./Task";

const ListTask = () => {
  /**
   * Hook useSelector() permet de lire une partie du state Redux.
   * Ici, on accède au tableau de tâches via state.todoReducer.tasks
   * (todoReducer est la clé définie dans combineReducers).
   */
  const tasks = useSelector((state) => state.todoReducer.tasks);

  /**
   * State local pour le filtre actif.
   * Valeurs possibles : "All", "Done", "UnDone"
   */
  const [filter, setFilter] = useState("All");

  /**
   * Application du filtre sur le tableau de tâches.
   * - "Done" : ne retourne que les tâches avec isDone = true
   * - "UnDone" : ne retourne que les tâches avec isDone = false
   * - "All" : retourne toutes les tâches (pas de filtrage)
   */
  const filteredTasks = tasks.filter((task) => {
    if (filter === "Done") return task.isDone;
    if (filter === "UnDone") return !task.isDone;
    return true; // "All" → retourne toutes les tâches
  });

  return (
    <div>
      {/* Groupe de boutons de filtrage centré */}
      <div className="d-flex justify-content-center mb-4 gap-2">
        {/* Bouton "All" : afficher toutes les tâches */}
        <Button
          variant={filter === "All" ? "dark" : "outline-dark"}
          onClick={() => setFilter("All")}>
          All
        </Button>

        {/* Bouton "Done" : afficher uniquement les tâches terminées */}
        <Button
          variant={filter === "Done" ? "light" : "outline-light"}
          onClick={() => setFilter("Done")}>
          Done
        </Button>

        {/* Bouton "UnDone" : afficher uniquement les tâches non terminées */}
        <Button
          variant={filter === "UnDone" ? "info" : "outline-info"}
          onClick={() => setFilter("UnDone")}>
          UnDone
        </Button>
      </div>

      {/* Boucle .map() pour rendre chaque tâche filtrée */}
      {/* On passe la tâche en props au composant Task */}
      {/* key={tsk.id} est obligatoire pour que React identifie chaque élément */}
      {filteredTasks.map((tsk) => (
        <Task key={tsk.id} tsk={tsk} />
      ))}
    </div>
  );
};

export default ListTask;
