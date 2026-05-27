import React, { useState, useEffect } from 'react';

const Timeline = ({ year, setYear, minYear = 2019, maxYear = 2026 }) => {
  const [isMobile, setIsMobile] = useState(false);

  // Detectamos si la resolución es menor a 900px
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 900);
    };

    handleResize(); // Ejecución inicial
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const yearsRange = [];
  for (let y = minYear; y <= maxYear; y++) {
    yearsRange.push(y);
  }

  const fillPercent = ((year - minYear) / (maxYear - minYear)) * 100;

  // REQUERIMIENTO 2: Si es mobile no invertimos con .reverse(), lo dejamos cronológico (2019 -> 2026)
  const renderedYears = isMobile ? yearsRange : [...yearsRange].reverse();

  const handleSliderChange = (e) => {
    setYear(parseInt(e.target.value, 10));
  };

  return (
    <div className="timeline-container">
      <div className="timeline-vertical">

        {/* Lista de etiquetas de años */}
        <div className="timeline-ticks-vertical">
          {renderedYears.map((y) => {
            const isActive = y === year;
            const isQuarantineYear = y === 2020 || y === 2021;

            let labelText = y.toString();
            if (y === 2026) labelText = '2026 ✦';
            if (y === 2019) labelText = '🌱 2019';

            return (
              <span
                key={y}
                onClick={() => setYear(y)}
                className={`tick-label-vertical ${isActive ? 'active' : ''}`}
                style={{
                  color: isActive
                    ? 'var(--accent-gold)'
                    : isQuarantineYear
                      ? 'rgba(180, 140, 255, 0.6)'
                      : 'var(--text-muted)',
                }}
              >
                {labelText}
              </span>
            );
          })}
        </div>

        {/* Slider e indicador de progreso */}
        <div className="timeline-slider-wrapper-vertical">
          <div
            className="slider-fill-vertical"
            /* REQUERIMIENTO 3: Usamos 'width' si es mobile o 'height' si es desktop */
            style={isMobile ? { width: `${fillPercent}%` } : { height: `${fillPercent}%` }}
          />
          <input
            type="range"
            min={minYear}
            max={maxYear}
            value={year}
            onChange={handleSliderChange}
            className="timeline-slider-vertical"
            orient={isMobile ? "horizontal" : "vertical"}
            aria-label="Línea de tiempo del crecimiento del árbol"
          />
        </div>
      </div>
    </div>
  );
};

export default Timeline;
