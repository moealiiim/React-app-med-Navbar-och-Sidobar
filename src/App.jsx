import { useState } from "react";
import "./styles/global.css"; // all CSS här

// Layout-komponenter
import Navbar from "./components/Navbar.jsx";
import Sidebar from "./components/Sidebar.jsx";

// Nya uppgiftskomponenter
import Header from "./components/Header.jsx";
import PostList from "./components/PostList.jsx";
import TagList from "./components/TagList.jsx";

export default function App() {
  // enkel state om du vill toggla sidomeny i mobil (kan ignoreras om du vill)
  const [showSidebar, setShowSidebar] = useState(false);

  return (
    <div className="app">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="navbar-inner">
          <div className="brand">
            <span className="brand-dot" aria-hidden="true"></span>
            <strong>My React App</strong>
          </div>

          {/* Hamburger för mobil */}
          <button
            className="hamburger"
            onClick={() => setShowSidebar((v) => !v)}
            aria-label="Öppna stäng sidomeny"
          >
            ☰
          </button>

          <Navbar />
        </div>
      </header>

      {/* HUVUDLAYOUT: sidebar (vänster) + main (höger) */}
      <div className="layout">
        <aside className={`side ${showSidebar ? "side--open" : ""}`}>
          <Sidebar />
        </aside>

        <main className="main">
          {/* Component 1 – Header */}
          <Header />

          {/* Två kolumner i main: PostList (mitten) + TagList (höger) */}
          <div className="content">
            <PostList />
            <aside className="tags">
              <TagList />
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
