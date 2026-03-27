import { useState } from "react";
import "./TaskItem.css";

function TaskItem({ tache, setFiltreDossier }) {
  const [open, setOpen] = useState(false);
  const dossiers = tache.dossiers || [];

  const couleurStatut = {
    A_FAIRE: "#a0a0a0",    
    EN_COURS: "#f5a623",   
    TERMINE: "#4caf50" 
  };

  return (
    <div className="task-item-card">
      
      <div 
        className="task-item-header"
        onClick={() => setOpen(!open)}
      >
        <span className="task-title">▶ {tache.intitule} - {tache.dateEcheance}</span>
        <span 
          className="task-status" 
          style={{ color: couleurStatut[tache.statut] }}
        >
          {tache.statut.replace("_", " ")}
        </span>
      </div>

      {!open && (
        <div className="task-dossiers">
          {dossiers.slice(0, 2).map((d, i) => (
            <span 
              key={i} 
              className="task-dossier" 
              onClick={() => setFiltreDossier(d)}
            >
              #{d}
            </span>
          ))}
        </div>
      )}

      {open && (
        <div className="task-details">
          <p>{tache.description}</p>
          <div className="task-dossiers">
            {dossiers.map((d, i) => (
              <span 
                key={i} 
                className="task-dossier" 
                onClick={() => setFiltreDossier(d)}
              >
                #{d}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default TaskItem;