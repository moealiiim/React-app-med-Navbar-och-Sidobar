import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Sidebar from './components/Sidebar.jsx'


export default function App() {
const [isSidebarOpen, setIsSidebarOpen] = useState(false)


const openSidebar = () => setIsSidebarOpen(true)
const closeSidebar = () => setIsSidebarOpen(false)


return (
<div className="app-shell">
<header className="navbar">
<div className="navbar-inner">
<div className="brand" aria-label="Brand">
<span className="brand-badge" aria-hidden="true" />
<span>My React App</span>
</div>


<Navbar onHamburgerClick={openSidebar} />
</div>
</header>


<div className="shell-row" role="presentation">
{/* Desktop sidebar */}
<aside className="sidebar" aria-label="Sidomeny (desktop)" role="complementary">
<Sidebar />
</aside>


<main role="main" aria-live="polite">
<h1>Välkommen 👋</h1>
<p>
Detta är en enkel demoview. Enligt uppgiften behövs ingen router – länkarna
i navbar & sidebar kan peka till sektioner eller vara platshållare.
</p>
<section style={{marginTop: 16}}>
<h2 id="home">Home</h2>
<p>Startsida / information…</p>
<h2 id="about" style={{marginTop: 24}}>About</h2>
<p>Om projektet…</p>
<h2 id="contact" style={{marginTop: 24}}>Contact Us</h2>
<p>Kontaktinformation…</p>
</section>
</main>
</div>


{/* Mobile drawer (off‑canvas) */}
<div
className="sidebar-drawer"
aria-hidden={!isSidebarOpen}
aria-label="Sidomeny (mobil)"
>
<div className="drawer-backdrop" onClick={closeSidebar} />
<aside className="drawer-panel" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
<div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12}}>
<h2 id="drawer-title" style={{fontSize:16, margin:0, color:'var(--muted)'}}>Meny</h2>
<button onClick={closeSidebar} aria-label="Stäng meny" className="hamburger">✕</button>
</div>
<Sidebar onNavigate={closeSidebar} />
</aside>
</div>
</div>
)
}