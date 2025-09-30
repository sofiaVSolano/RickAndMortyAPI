import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Characters from "./pages/Characters";
import Episode from "./pages/Episode";
import Location from "./pages/Location";
import { CharactersProvider } from "./context/Characterscontext";
import { useCharacters } from "./context/Characterscontext";
import { useState } from "react";
import './App.css';

function NavLink({ to, children }) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`nav-link ${isActive ? 'nav-link-active' : ''}`}
    >
      {children}
    </Link>
  );
}


function NavigationBar({ page, setPage }) {
  const { fetchData } = useCharacters();

  return (
    <nav className="main-nav">
      <div className="nav-brand">
        <span className="nav-icon">🌟</span>
        Rick and Morty App
      </div>
      <div className="nav-links">
        <NavLink to="/">
          <span></span>
          Inicio
        </NavLink>
        <NavLink to="/characters">
          <span></span>
          Personajes
        </NavLink>

        <NavLink to="/episodes">
          <span></span>
          Episodios
        </NavLink>

        <NavLink to="/locations">
          <span></span>
          Locaciones
        </NavLink>
      </div>

    </nav>
  );
}

function AppContent() {
  const [page, setPage] = useState(1);

  return (
    <>
      <NavigationBar page={page} setPage={setPage} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/episodes" element={<Episode />} />
          <Route path="/locations" element={<Location />} />
        </Routes>
      </main>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <CharactersProvider>
        <AppContent />
      </CharactersProvider>
    </Router>
  );
}
