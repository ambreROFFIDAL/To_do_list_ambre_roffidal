import { useContext, useState } from "react";
import AppContext from "../../context/AppContext";
import "./TaskList.css";

export default function TaskList() {
  const { tachesAffichees, data } = useContext(AppContext);
  const [openTask, setOpenTask] = useState(null);

  const toggle = (id) => {
    setOpenTask(prev => (prev === id ? null : id));
  };

  // récupérer les infos complètes d’un dossier (couleur etc.)
  const getDossier = (title) => {
    return data.dossiers.find(d => d.title === title);
  };

  return (
    <div className="tasklist-container">
      {tachesAffichees.map(t => (
        <div
          key={t.id}
          className="tasklist-card"
        >
          {/* TITRE */}
          <div
            className="tasklist-header"
            onClick={() => toggle(t.id)}
          >
            {t.intitule}
          </div>

          {/* DETAILS */}
          {openTask === t.id && (
            <div className="tasklist-details">
              <p><strong>Description :</strong> {t.description || "Aucune"}</p>
              <p><strong>Date création :</strong> {t.dateCreation}</p>
              <p><strong>Date échéance :</strong> {t.dateEcheance}</p>
              <p><strong>État :</strong> {t.etat}</p>
              <p><strong>Équipiers :</strong> {t.equipiers?.join(", ") || "Aucun"}</p>

              {/* DOSSIERS AVEC COULEUR */}
              <div className="tasklist-dossiers">
                <strong>Dossiers :</strong>{" "}
                {t.dossiers.length === 0 ? (
                  "Aucun"
                ) : (
                  t.dossiers.map((d, i) => {
                    const dossierInfo = getDossier(d.title);
                    return (
                      <span
                        key={i}
                        className="tasklist-dossier"
                        style={{ backgroundColor: dossierInfo?.color || "#efe6d6" }}
                      >
                        #{d.title}
                      </span>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}