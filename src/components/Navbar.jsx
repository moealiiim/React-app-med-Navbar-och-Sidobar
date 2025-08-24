export default function Navbar({ onHamburgerClick }) {
    return (
    <nav aria-label="Huvudmeny" className="nav">
    {/* Hamburger visas bara via CSS på små skärmar */}
    <button
    className="hamburger"
    aria-label="Öppna sidomeny"
    aria-controls="sidebar"
    aria-expanded={false}
    onClick={onHamburgerClick}
    >
    ☰ Meny
    </button>
    
    
    <div className="nav-links" role="menubar">
    <a className="nav-link" role="menuitem" href="#home">Home</a>
    <a className="nav-link" role="menuitem" href="#about">About</a>
    <a className="nav-link" role="menuitem" href="#contact">Contact Us</a>
    </div>
    </nav>
    )
    }