import React, { useState, useEffect } from "react";
import "./App.css";

// __define-ocg__
function App() {
  const [cicekler, setCicekler] = useState([]);
  const [skor, setSkor] = useState(0);
  const cicekEmojileri = ["🌸", "🌻", "🌼", "🌷", "🌹"];

  // Çiçek üretme
  useEffect(() => {
    const interval = setInterval(() => {
      const yeniCicek = {
        id: Date.now(),
        emoji: cicekEmojileri[Math.floor(Math.random() * cicekEmojileri.length)],
        x: Math.random() * 90,
        y: Math.random() * 90,
      };
      setCicekler((eski) => [...eski, yeniCicek]);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Çiçeğe tıklama
  const cicekTikla = (id) => {
    setCicekler((onceki) => onceki.filter((c) => c.id !== id));
    setSkor((s) => s + 1);
  };

  return (
    <div className="oyun">
      <h1>🌼 Çiçek Toplama Oyunu 🌼</h1>
      <h2>Skor: {skor}</h2>
      <div className="alan">
        {cicekler.map((cicek) => (
          <span
            key={cicek.id}
            className="cicek"
            style={{ top: `${cicek.y}%`, left: `${cicek.x}%` }}
            onClick={() => cicekTikla(cicek.id)}
          >
            {cicek.emoji}
          </span>
        ))}
      </div>
    </div>
  );
}

export default App;
