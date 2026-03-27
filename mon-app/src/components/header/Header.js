import { useContext } from "react";
import AppContext from "../../context/AppContext";
import "./Header.css";

function Header() {
  const { data, enregistrer, darkMode, setDarkMode } = useContext(AppContext);

  const total = data.taches.length;
  const nonFinies = data.taches.filter(t => t.statut !== "TERMINE").length;

  return (
    <header>
      <div>
        <strong>Total:</strong> {total} | <strong>Non finies:</strong> {nonFinies}
      </div>
      <div>
        <button onClick={enregistrer}>💾 Enregistrer</button>
      </div>
    </header>
  );
}

export default Header;