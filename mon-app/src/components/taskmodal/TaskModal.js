import { useState, useContext } from "react";
import AppContext from "../../context/AppContext";
import "./TaskModal.css";

export default function TaskModal() {
  const { ajouterTache, data, ajouterRelation, setShowModal } = useContext(AppContext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dateCreation, setDateCreation] = useState("");
  const [dateEcheance, setDateEcheance] = useState("");
  const [etat, setEtat] = useState("Nouveau");
  const [equipiers, setEquipiers] = useState("");
  const [selectedDossiers, setSelectedDossiers] = useState([]);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (title.trim().length < 5) {
      setError("Le titre doit avoir au moins 5 caractères.");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      description,
      date_creation: dateCreation,
      date_echeance: dateEcheance,
      etat,
      equipiers: equipiers ? equipiers.split(",") : []
    };

    ajouterTache(newTask);

    selectedDossiers.forEach(dossierId => {
      ajouterRelation(newTask.id, dossierId);
    });

    setShowModal(false);
  };

  const toggleDossier = (id) => {
    setSelectedDossiers(prev =>
      prev.includes(id)
        ? prev.filter(d => d !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="modal-overlay">
      <form className="task-modal-card" onSubmit={handleSubmit}>
        <h3>Créer une tâche</h3>

        <label>Titre :</label>
        <input value={title} onChange={e => setTitle(e.target.value)} />

        <label>Description :</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} />

        <label>Date création :</label>
        <input type="date" value={dateCreation} onChange={e => setDateCreation(e.target.value)} />

        <label>Date échéance :</label>
        <input type="date" value={dateEcheance} onChange={e => setDateEcheance(e.target.value)} />

        <label>État :</label>
        <select value={etat} onChange={e => setEtat(e.target.value)}>
          <option>Nouveau</option>
          <option>En cours</option>
          <option>Réussi</option>
          <option>Abandonné</option>
        </select>

        <label>Équipiers (séparés par des virgules) :</label>
        <input value={equipiers} onChange={e => setEquipiers(e.target.value)} />

        <label>Dossiers :</label>
        <div className="task-modal-dossiers">
          {data.dossiers.map(d => (
            <label key={d.id} className="dossier-checkbox">
              <input
                type="checkbox"
                checked={selectedDossiers.includes(d.id)}
                onChange={() => toggleDossier(d.id)}
              />
              {d.title}
            </label>
          ))}
        </div>

        {error && <p className="task-modal-error">{error}</p>}

        <div className="task-modal-buttons">
          <button type="submit">Ajouter</button>
          <button type="button" onClick={() => setShowModal(false)}>Annuler</button>
        </div>
      </form>
    </div>
  );
}