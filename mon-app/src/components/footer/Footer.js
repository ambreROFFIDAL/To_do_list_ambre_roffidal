import { useContext, useState } from "react";
import AppContext from "../../context/AppContext";
import "./Footer.css";

export default function Footer() {
  const { setShowModal, setShowDossierModal } = useContext(AppContext);
  const [openMenu, setOpenMenu] = useState(false);

  const handleAddTask = () => {
    setShowModal(true);
    setOpenMenu(false);
  };

  const handleAddDossier = () => {
    setShowDossierModal(true);
    setOpenMenu(false);
  };

return (
  <div className="footer-container">
    <div>
      <button 
        className="add-button"
        onClick={() => setOpenMenu(prev => !prev)}
      >
        + Ajouter
      </button>

      {openMenu && (
        <div className="add-menu">
          <button onClick={handleAddTask}>
            📝 Créer une tâche
          </button>

          <button onClick={handleAddDossier}>
            📁 Créer un dossier
          </button>
        </div>
      )}
    </div>
  </div>
);
}