import React from 'react';

const Controls = ({ year, setYear, isPlaying, setIsPlaying, minYear = 2019, maxYear = 2026 }) => {
  const handleBackward = () => {
    if (year > minYear) {
      setYear((prev) => prev - 1);
    }
  };

  const handleForward = () => {
    if (year < maxYear) {
      setYear((prev) => prev + 1);
    }
  };

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    <div className="buttons-group sidebar-buttons">
      {/* Retroceder Tiempo */}
      <button
        onClick={handleBackward}
        disabled={year === minYear}
        className="action-button"
        title="Retroceder 1 año (27 de Mayo)"
        aria-label="Retroceder tiempo"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        <span className="btn-text">Retroceder</span>
      </button>

      {/* Auto-Play Toggle */}
      <button
        onClick={togglePlay}
        className={`action-button play-button ${isPlaying ? 'active' : ''}`}
        title={isPlaying ? 'Pausar ciclo del tiempo' : 'Reproducir ciclo del tiempo'}
        aria-label={isPlaying ? 'Pausar reproducción automática' : 'Iniciar reproducción automática'}
      >
        {isPlaying ? (
          // Pause Icon
          <svg viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
        ) : (
          // Play Icon
          <svg viewBox="0 0 24 24" fill="currentColor" style={{ transform: 'translateX(2px)' }}>
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>

      {/* Avanzar Tiempo */}
      <button
        onClick={handleForward}
        disabled={year === maxYear}
        className="action-button"
        title="Avanzar 1 año (27 de Mayo)"
        aria-label="Avanzar tiempo"
      >
        <span className="btn-text">Avanzar</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>
  );
};

export default Controls;
