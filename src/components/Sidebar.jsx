export default function Sidebar({ onNavigate }) {
    const handleClick = (e) => {
    // Om vi kör i mobil-drawer vill vi stänga den efter klick
    if (onNavigate) onNavigate()
    }
    
    
    return (
    <div id="sidebar">
    <h2>Uppgifter</h2>
    <a className="side-link" href="#task2" onClick={handleClick}>Uppgift 2</a>
    <a className="side-link" href="#task3" onClick={handleClick}>Uppgift 3</a>
    
    
    <section style={{marginTop:16}}>
    <h2 id="task2" style={{fontSize:14, color:'var(--muted)'}}>Uppgift 2</h2>
    <p style={{marginTop:8}}>Förklaring/placeholder-innehåll för Uppgift 2…</p>
    <h2 id="task3" style={{fontSize:14, color:'var(--muted)', marginTop:16}}>Uppgift 3</h2>
    <p style={{marginTop:8}}>Förklaring/placeholder-innehåll för Uppgift 3…</p>
    </section>
    </div>
    )
    }