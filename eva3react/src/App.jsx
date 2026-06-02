import { useState, useEffect } from "react";
import "./App.css";

import Home from "./pages/Home";

function App() {

  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {

    setDarkMode(!darkMode);
  };

  useEffect(() => {

    if (darkMode) {

      document.body.classList.add("dark-mode");

    } else {

      document.body.classList.remove("dark-mode");
    }

  }, [darkMode]);

  return (

    <Home toggleDarkMode={toggleDarkMode} />

  );
}

export default App;