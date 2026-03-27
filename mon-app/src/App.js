import { useState } from "react";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import TaskList from "./components/tasklist/TaskList";
import TaskModal from "./components/taskmodal/TaskModal";
import DossierModal from "./components/foldermodal/FolderModal";
import StartupScreen from "./components/startup/StartupScreen";
import TaskControls from "./components/taskcontrol/TaskControls";
import AppContext from "./context/AppContext";

import backupJSON from "./data/backup.json";

function App() {
  const [data, setData] = useState({ taches: [], dossiers: [], relations: [] });
  const [showModal, setShowModal] = useState(false);
  const [showDossierModal, setShowDossierModal] = useState(false);
  const [demarre, setDemarre] = useState(false);

  const [filtre, setFiltre] = useState({
    dossiers: [],
    etats: [],
    tri: "dateEcheance",
    croissant: false
  });

  const ETAT_TERMINE = ["Réussi", "Abandonné"];

  const ajouterTache = (tache) => {
    setData(prev => ({ ...prev, taches: [...prev.taches, tache] }));
  };

  const ajouterDossier = (dossier) => {
    setData(prev => ({
      ...prev,
      dossiers: [...prev.dossiers, dossier]
    }));
  };

  const ajouterRelation = (tacheId, dossierId) => {
    setData(prev => ({
      ...prev,
      relations: [...prev.relations, { tache: tacheId, dossier: dossierId }]
    }));
  };

  const enregistrer = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "backup.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const chargerProf = () => { setData(backupJSON); setDemarre(true); };
  const chargerBackup = (json) => {
    if (!json.taches || !json.dossiers || !json.relations) {
      alert("JSON invalide !");
      return;
    }
    setData(json);
    setDemarre(true);
  };
  const demarrerVide = () => {
    if (!window.confirm("Êtes-vous sûr(e) ?")) return;
    setData({ taches: [], dossiers: [], relations: [] });
    setDemarre(true);
  };

  if (!demarre) {
    return (
      <StartupScreen 
        chargerProf={chargerProf}
        chargerBackup={chargerBackup}
        demarrerVide={demarrerVide}
      />
    );
  }

  const tachesTransformees = data.taches.map(t => ({
    id: t.id,
    intitule: t.title,
    description: t.description,
    dateCreation: t.date_creation,
    dateEcheance: t.date_echeance,
    etat: t.etat,
    dossiers: data.relations
      .filter(r => Number(r.tache) === Number(t.id))
      .map(r => {
        const dossier = data.dossiers.find(d => Number(d.id) === Number(r.dossier));
        return dossier;
      })
      .filter(Boolean)
  }));

  const tachesFiltrees = tachesTransformees.filter(t => {
    if (filtre.etats.length === 0 && ETAT_TERMINE.includes(t.etat)) return false;
    if (filtre.dossiers.length > 0) {
      const match = t.dossiers.some(d => filtre.dossiers.includes(d));
      if (!match) return false;
    }
    if (filtre.etats.length > 0 && !filtre.etats.includes(t.etat)) return false;
    return true;
  });

  const tachesTriees = [...tachesFiltrees].sort((a, b) => {
    let valA = a[filtre.tri];
    let valB = b[filtre.tri];

    if (filtre.tri.includes("date")) {
      valA = new Date(valA); valB = new Date(valB);
    }
    if (typeof valA === "string") valA = valA.toLowerCase();
    if (typeof valB === "string") valB = valB.toLowerCase();

    if (valA < valB) return filtre.croissant ? -1 : 1;
    if (valA > valB) return filtre.croissant ? 1 : -1;
    return 0;
  });

  const total = data.taches.length;
  const nonFinies = tachesTransformees.filter(t => !ETAT_TERMINE.includes(t.etat)).length;

  const contextValue = {
    data,
    ajouterTache,
    ajouterDossier,
    ajouterRelation,
    enregistrer,
    showModal,
    setShowModal,
    showDossierModal,
    setShowDossierModal,
    tachesAffichees: tachesTriees,
    filtre,
    setFiltre
  };

  return (
    <AppContext.Provider value={contextValue}>
      <Header total={total} nonFinies={nonFinies} />
      <TaskControls />
      <TaskList />
      <Footer />

      {showModal && <TaskModal />}
      {showDossierModal && <DossierModal close={() => setShowDossierModal(false)} />}
    </AppContext.Provider>
  );
}

export default App;