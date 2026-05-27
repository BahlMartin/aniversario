import React, { useEffect, useRef } from 'react';

const ParticleSystem = ({ year }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    
    // Set particle density based on the year to show increasing magic
    const getParticleCount = (y) => {
      switch (y) {
        case 2019: return 20; // Seed, low particles
        case 2020: return 15; // Quarantine, very low and slow
        case 2021: return 30; // Quarantine transition, a few gold sparkles
        case 2022: return 60; // Dome shatter, beautiful burst
        case 2023: return 80;
        case 2024: return 100;
        case 2025: return 130;
        case 2026: return 160; // Celestial nebula, maximum magic
        default: return 50;
      }
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    // Create a particle
    class Particle {
      constructor() {
        this.reset(true);
      }

      reset(init = false) {
        this.x = Math.random() * canvas.width;
        // If initiating, scatter particles across the screen. Else, start from bottom/tree area
        this.y = init ? Math.random() * canvas.height : canvas.height + 20;
        this.size = Math.random() * 3 + 1; // 1px to 4px
        this.speedY = Math.random() * 0.6 + 0.2;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.hue = Math.random() > 0.15 ? 270 + (Math.random() * 30 - 15) : 45; // 85% violet, 15% gold sparkles
        this.swaySpeed = Math.random() * 0.02 + 0.005;
        this.swayDistance = Math.random() * 1.5 + 0.5;
        this.angle = Math.random() * Math.PI * 2;
        this.pulseSpeed = Math.random() * 0.02 + 0.005;
        this.pulseMax = this.opacity;
      }

      update() {
        // Quarantine restrictions in 2020: slow, localized particles
        if (year === 2020) {
          this.y -= this.speedY * 0.4;
          // Keep closer to center
          const centerX = canvas.width / 2;
          this.x += (centerX - this.x) * 0.005;
        } else {
          this.y -= this.speedY;
        }

        this.angle += this.swaySpeed;
        this.x += Math.sin(this.angle) * this.swayDistance * 0.1 + this.speedX;

        // Pulse opacity
        this.opacity = Math.abs(Math.sin(this.angle * this.pulseSpeed)) * this.pulseMax + 0.1;

        // Reset if it goes off screen
        if (this.y < -10 || this.x < -10 || this.x > canvas.width + 10) {
          this.reset(false);
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        
        // Shiny glow for particles
        ctx.shadowBlur = this.size * 2;
        if (this.hue === 45) {
          ctx.fillStyle = `rgba(255, 215, 0, ${this.opacity * 1.2})`;
          ctx.shadowColor = 'rgba(255, 215, 0, 0.8)';
        } else {
          ctx.fillStyle = `hsla(${this.hue}, 90%, 75%, ${this.opacity})`;
          ctx.shadowColor = `hsla(${this.hue}, 90%, 65%, 0.8)`;
        }
        
        ctx.fill();
        ctx.shadowBlur = 0; // reset shadow for performance
      }
    }

    // Initialize particles
    const targetCount = getParticleCount(year);
    for (let i = 0; i < targetCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Dynamically adjust particle count if year changes
      const currentTarget = getParticleCount(year);
      if (particles.length < currentTarget) {
        particles.push(new Particle());
      } else if (particles.length > currentTarget) {
        particles.pop();
      }

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      // Special shooting stars in 2026 (magical sky)
      if (year === 2026 && Math.random() < 0.003) {
        drawShootingStar();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    // Draw rare background nebulous flares in 2026
    let shootingStarActive = false;
    const drawShootingStar = () => {
      // Logic handled via index.css class trigger, but canvas can draw secondary quick flashes
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [year]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 2,
      }}
    />
  );
};

export default ParticleSystem;
