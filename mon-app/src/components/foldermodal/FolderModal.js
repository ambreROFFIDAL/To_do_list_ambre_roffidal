import { useState, useContext } from "react";
import AppContext from "../../context/AppContext";
import "./FolderModal.css";

export default function DossierModal({ close }) {
  const { ajouterDossier, ajouterRelation, data } = useContext(AppContext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("green");
  const [icon, setIcon] = useState("project");
  const [type, setType] = useState("project");
  const [selectedTaches, setSelectedTaches] = useState([]);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (title.trim().length < 5) {
      setError("Le nom du dossier doit contenir au moins 5 caractères.");
      return;
    }

    const newDossier = { id: Date.now(), title: title.trim(), description, color, icon, type };
    ajouterDossier(newDossier);

    selectedTaches.forEach(tacheId => ajouterRelation(tacheId, newDossier.id));

    close();
  };

  const toggleTache = (id) => {
    setSelectedTaches(prev =>
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  return (
    <div className="modal-overlay">
      <form className="task-modal-card" onSubmit={handleSubmit}>
        <h3>Créer un dossier</h3>

        {error && <p className="task-modal-error">{error}</p>}

        <label>Nom du dossier :</label>
        <input
          placeholder="Titre du dossier"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <label>Description :</label>
        <textarea
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <label>Couleur :</label>
        <select value={color} onChange={e => setColor(e.target.value)}>
          <option value="green">Vert</option>
          <option value="blue">Bleu</option>
          <option value="red">Rouge</option>
          <option value="orange">Orange</option>
          <option value="purple">Violet</option>
        </select>

        <label>Icône :</label>
        <input value={icon} onChange={e => setIcon(e.target.value)} />

        <label>Type :</label>
        <input value={type} onChange={e => setType(e.target.value)} />

        <label>Associer à des tâches :</label>
        <div className="task-modal-dossiers">
          {data.taches.map(t => (
            <label key={t.id} className="dossier-checkbox">
              <input
                type="checkbox"
                checked={selectedTaches.includes(t.id)}
                onChange={() => toggleTache(t.id)}
              />
              {t.title}
            </label>
          ))}
        </div>

        <div className="task-modal-buttons">
          <button type="submit">Créer</button>
          <button type="button" onClick={close}>Annuler</button>
        </div>
      </form>
    </div>
  );
}