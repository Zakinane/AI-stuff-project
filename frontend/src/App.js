import { useState } from "react";

import Sidebar from './components/Sidebar';
import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Prediction from "./pages/Prediction";
import Recommendations from "./pages/Recommendations";
import Evaluation from "./pages/Evaluation";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  function renderPage() {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard />;

      case "Students":
        return <Students />;

      case "Prediction":
        return <Prediction />;

      case "Recommendations":
        return <Recommendations />;

      case "Evaluation":
        return <Evaluation />;

      default:
        return <Dashboard />;
    }
  }

  return (
    <div className="app">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        <Header activePage={activePage} />

        {renderPage()}
      </main>
    </div>
  );
}

export default App;