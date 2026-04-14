import React, { useState } from 'react';
import './App.css'; // Carichiamo lo stile separato

function App() {
  const [likes, setLikes] = useState(0);

  return (
    <div className="layout">
      {/* Intestazione */}
      <nav className="navbar">
        <div className="logo">PIACENZ SITO</div>
        <div className="nav-menu">
          <button className="btn-main" style={{padding: '0.5rem 1rem'}}>Menu</button>
        </div>
      </nav>

      {/* Sezione Principale */}
      <header className="hero">
        <h1>Benvenuti nel Piacenz sito </h1>
        <button className="btn-main" onClick={() => setLikes(likes + 1)}>
          Ti piaciono i draghi di komodo 🔥 {likes}
        </button>
      </header>

      {/* Griglia Funzionalità */}
      <section className="grid-container">
        <Card 
          emoji="🐉" 
          title="DRAGHI" 
          text="sono belli" 
        />
        <Card 
  
          title="DI" 
          text="magiano kapre" 
        />
        <Card 
          emoji="🏝️" 
          title="KOMODO" 
          text="vengono da komodo" 
        />
      </section>

      <footer>
        <p>© I DRAGHI DI KOMODO SPAKKANO 🔥🔥🔥🔥🔥🔥</p>
      </footer>
    </div>
  );
}

// Sotto-componente per le card (riutilizzabile)
function Card({ emoji, title, text }) {
  return (
    <div className="feature-card">
      <div className="icon-box">{emoji}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

export default App;