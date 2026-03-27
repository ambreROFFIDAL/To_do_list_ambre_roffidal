import { useState } from "react";
import "./StartupScreen.css";
import chat from "../lottie/chat_noir.json";
import Lottie from "lottie-react";

function StartupScreen({ chargerProf, chargerBackup, demarrerVide }) {
  const [fileName, setFileName] = useState("");

  return (
    <div className="startup-container">
      <div className="chat">
        <Lottie animationData={chat} loop={true} />
      </div>
      <div className="startup-card">
        <h2>Bienvenue dans le Todo-List</h2>

        <button onClick={chargerProf}>
          Charger le JSON du prof
        </button>

        <button onClick={demarrerVide}>
          Repartir à zéro
        </button>

        {/* Input file custom */}
        <label className="custom-file-label">
          📂 Choisir un fichier JSON
          <input 
            className="file-input"
            type="file" 
            accept=".json" 
            onChange={e => {
              const file = e.target.files[0];
              if(!file) return;

              setFileName(file.name);

              const reader = new FileReader();
              reader.onload = () => {
                try {
                  const json = JSON.parse(reader.result);
                  chargerBackup(json);
                } catch(e) { 
                  alert("Fichier invalide"); 
                }
              };
              reader.readAsText(file);
            }}
          />
        </label>

        {fileName && (
          <div className="file-name">
            Fichier sélectionné : {fileName}
          </div>
        )}
      
      </div>
    </div>
  );
}

export default StartupScreen;