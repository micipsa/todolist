/**
 * ============================================
 * Composant : App
 * Description : Composant racine de l'application ToDo List.
 *
 * Il structure la page principale avec :
 * - Un arrière-plan (background image) stylé
 * - Le titre de l'application
 * - Le composant AddTask (formulaire d'ajout)
 * - Le composant ListTask (liste + filtres)
 *
 * Les imports CSS :
 * - bootstrap : pour les styles de React-Bootstrap
 * - App.css : pour les styles personnalisés de l'application
 * ============================================
 */

import React from "react";
// Import du CSS Bootstrap nécessaire pour les composants React-Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
// Import des styles personnalisés de l'application
import "./App.css";
// Import des composants enfants
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  return (
    // Container principal avec l'image d'arrière-plan
    <div className="app-container">
      {/* Overlay semi-transparent pour améliorer la lisibilité */}
      <div className="overlay">
        {/* Container Bootstrap pour centrer le contenu avec du padding */}
        <div className="container py-5">
          {/* Titre principal de l'application */}
          <h1 className="text-center title mb-4">TODO LIST</h1>

          {/* Section du formulaire d'ajout de tâche */}
          <div className="task-form-container mb-4 p-4">
            <AddTask />
          </div>

          {/* Section de la liste des tâches avec les filtres */}
          <ListTask />
        </div>
      </div>
    </div>
  );
}

export default App;
