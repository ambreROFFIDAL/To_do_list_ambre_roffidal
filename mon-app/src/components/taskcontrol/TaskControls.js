import { useContext } from "react";
import AppContext from "../../context/AppContext";
import "./TaskControls.css";

function TaskControls() {
  const { filtre, setFiltre } = useContext(AppContext);

  const trierPar = (champ) => {
    setFiltre(prev => ({
      ...prev,
      tri: champ,
      croissant: prev.tri === champ ? !prev.croissant : true
    }));
  };

  return (
    <div className="task-controls-container">
      <button onClick={() => trierPar("dateCreation")}>Date création</button>
      <button onClick={() => trierPar("dateEcheance")}>Date échéance</button>
      <button onClick={() => trierPar("intitule")}>Nom</button>
    </div>
  );
}

export default TaskControls;