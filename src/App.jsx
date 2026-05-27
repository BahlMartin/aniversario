import React, { useState, useEffect } from 'react';
import ParticleSystem from './components/ParticleSystem';
import Tree from './components/Tree';
import Timeline from './components/Timeline';
import Controls from './components/Controls';

const YEAR_DESCRIPTIONS = {
  2019: "27 de Mayo, 2019: ¡El nacimiento del amor! ambos brotes emergen y se juntan para empezar a crecer unidos, estan experimentando la alegria del amor y la experiencia de crecer juntos.",
  2020: "27 de Mayo, 2020: ¡Aislamiento! La cuarentena separa a los arboles en capsulas diferentes, a pesar de la distancia, ambos se mantienen unidos por sus raices, creciendo hacia el medio intentando encontrarse.",
  2021: "27 de Mayo, 2021: ¡AUN CUARENTENA! se empieza a quebrar la burbuja permitiendo que se empiezen a acercar nuevamente, aunque la enfermedad persiste y los sigue mantiendo alejados.",
  2022: "27 de Mayo, 2022: ¡El reencuentro! las burbujas desaparecen y permite que los arboles puedan tocarse,verse y disfrutarse libremente, volviendo a crecer juntos a la vez.",
  2023: "27 de Mayo, 2023: ¡La fusion! los arboles por fin se fusionan, haciendo un tronco con raices firmes y fuertes, un tronco entrelazado que simboliza el respeto y la fortaleza de su amor.",
  2024: "27 de Mayo, 2024: ¡El florecimiento! los arboles comienzan aflorecer viviendo nuevas experiencias, con la floracion los petalos empezaron a volar llevando a un nuevo destino en invierno donde cuenta la historia que se paso mucho frio pero mucho amor y nervios",
  2025: "27 de Mayo, 2025: ¡El arbol de luz! Empiezan a notar su brillo que hace iluminar el bosque.Su amor es tan seguro como el brillo que emanan, se dice que los petalos en este año llegaron a un nuevo destino de altura y aventura donde se vivio experiencias unicas",
  2026: "27 de Mayo, 2026: ¡Unión luminiscente!. El arbol formo una copa que sirve como un faro de luz para guiar y aconsejar a los demas, se viven nuevas experiencias, pero con la seguridad de que ambos se van a sostener para afrontar lo que venga.",
};

function App() {
  const [year, setYear] = useState(2019);
  const [isPlaying, setIsPlaying] = useState(false);
  const [shootingStar, setShootingStar] = useState(false);

  // Auto-play timeline progression
  useEffect(() => {
    let interval = null;

    if (isPlaying) {
      interval = setInterval(() => {
        setYear((currentYear) => {
          if (currentYear >= 2026) {
            setIsPlaying(false); // Stop when reaching present
            return 2026;
          }
          return currentYear + 1;
        });
      }, 4500); // 4.5 seconds to fully enjoy the intertwined growth and domes
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Restart play from beginning if user clicks play at the end
  useEffect(() => {
    if (isPlaying && year === 2026) {
      setYear(2019);
    }
  }, [isPlaying]);

  // Trigger shooting star animation in 2026
  useEffect(() => {
    if (year === 2026) {
      const triggerStar = () => {
        setShootingStar(true);
        setTimeout(() => setShootingStar(false), 2000);
      };

      // Initial trigger
      const delay = setTimeout(triggerStar, 3000);

      // Repeating intervals
      const starInterval = setInterval(triggerStar, 8000);

      return () => {
        clearTimeout(delay);
        clearInterval(starInterval);
      };
    } else {
      setShootingStar(false);
    }
  }, [year]);

  return (
    <div className={`app-container year-${year}`}>
      {/* 2D Canvas Particle System */}
      <ParticleSystem year={year} />

      {/* Shooting Star Effect (2026 Celestial) */}
      <div
        className={`shooting-star ${shootingStar ? 'active' : ''}`}
        style={{
          top: '15%',
          right: '-50px',
        }}
      />
      <div
        className={`shooting-star ${shootingStar ? 'active' : ''}`}
        style={{
          top: '35%',
          right: '-100px',
          animationDelay: '0.5s',
        }}
      />

      {/* Dynamic light sources in the background */}
      <div className="celestial-source" />


      {/* LEFT PANEL: Event Description */}
      <aside className="event-panel">
        {/* Se eliminó el app-header de aquí para centrarlo en la pantalla */}
        <p className="event-description">
          {YEAR_DESCRIPTIONS[year]}
        </p>
      </aside>

      {/* CENTER: Tree Viewport */}
      <main className="main-display">
        {/* NUEVA UBICACIÓN: El header ahora corona el centro de la aplicación */}
        <header className="app-header">
          <h1 className="title">Los Árboles del Tiempo</h1>
          <div className="date-display">
            27 de Mayo de <span className="year-highlight">{year}</span>
          </div>
        </header>

        <div className="tree-viewport">
          <Tree year={year} />
        </div>
      </main>

      {/* RIGHT AREA: Sleek Glassmorphism Navigation Sidebar */}
      <nav className="controls-panel" aria-label="Controles del tiempo">
        <div className="sidebar-title">
          Ciclo del Tiempo
        </div>

        <div className="sidebar-content">
          <Timeline year={year} setYear={setYear} />

          <Controls
            year={year}
            setYear={setYear}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
          />
        </div>

        {year === 2019 && !isPlaying && (
          <div className="helper-prompt">
            ✦ Haz clic en reproducir o avanzar para verlos crecer y unirse ✦
          </div>
        )}
      </nav>
    </div>
  );
}

export default App;
