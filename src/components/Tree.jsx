import React from 'react';

const Tree = ({ year }) => {
  // Helpers to manage transitions between stages
  const isYear = (y) => year === y;
  const isAfterOrEqual = (y) => year >= y;

  return (
    <svg
      viewBox="0 0 600 600"
      className="tree-svg"
    >
      <defs>
        {/* Glow Filters */}
        <filter id="violet-glow-filter" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="magenta-glow-filter" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="gold-glow-filter" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Gradients for Leaves */}
        <linearGradient id="leaf-violet-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>

        <linearGradient id="leaf-magenta-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6ee7b7" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>

        <linearGradient id="trunk-grad-violet" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2e104a" />
          <stop offset="50%" stopColor="#4c1d95" />
          <stop offset="100%" stopColor="#1e0b36" />
        </linearGradient>

        <linearGradient id="trunk-grad-magenta" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#052e16" />
          <stop offset="50%" stopColor="#065f46" />
          <stop offset="100%" stopColor="#022c22" />
        </linearGradient>

        {/* Radial Nebulous Backdrop */}
        <radialGradient id="nebula-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(168, 85, 247, 0.2)" />
          <stop offset="50%" stopColor="rgba(236, 72, 153, 0.08)" />
          <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
        </radialGradient>

        {/* Ray of hope gradient */}
        <linearGradient id="gold-ray-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(255, 228, 158, 0.65)" />
          <stop offset="40%" stopColor="rgba(255, 183, 3, 0.2)" />
          <stop offset="100%" stopColor="rgba(255, 183, 3, 0)" />
        </linearGradient>
      </defs>

      {/* ==========================================
          BACKGROUND GLOW / NEBULA EFFECTS (2026)
          ========================================== */}
      <g 
        style={{ 
          opacity: year === 2026 ? 1 : 0, 
          transition: 'opacity 2.5s ease',
          pointerEvents: 'none'
        }}
      >
        <circle cx="300" cy="260" r="280" fill="url(#nebula-glow)" />
        {/* Constellation lines */}
        <path d="M 100 160 L 140 120 L 190 140 M 410 130 L 450 160 L 490 140" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="0.8" fill="none" strokeDasharray="3,3" />
        <circle cx="100" cy="160" r="2" fill="#fff" className="violet-glow" />
        <circle cx="140" cy="120" r="3" fill="#fff" className="magenta-glow" />
        <circle cx="190" cy="140" r="1.5" fill="#fff" />
        <circle cx="410" cy="130" r="2" fill="#fff" className="magenta-glow" />
        <circle cx="450" cy="160" r="2.5" fill="#fff" className="violet-glow" />
        <circle cx="490" cy="140" r="1.5" fill="#fff" />
      </g>

      {/* ==========================================
          STAGE 1: 2019 - SEEDLINGS SIDE-BY-SIDE
          ========================================== */}
      <g 
        style={{
          opacity: isYear(2019) ? 1 : 0,
          transform: isYear(2019) ? 'scale(1)' : 'scale(0.95)',
          transition: 'all 1.5s ease-in-out',
          pointerEvents: isYear(2019) ? 'auto' : 'none'
        }}
      >
        {/* Single central soil */}
        <ellipse cx="300" cy="520" rx="110" ry="12" fill="rgba(10, 2, 22, 0.8)" />
        <path d="M 210 520 Q 300 508 390 520 C 400 522 400 526 390 528 Q 300 538 210 528 C 200 526 200 522 210 520 Z" fill="#1b082e" stroke="rgba(140, 70, 220, 0.25)" strokeWidth="1.2" />
        
        {/* Left Sprout (Violet) */}
        <path d="M 280 520 C 280 495, 276 480, 275 465" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="4.5" strokeLinecap="round" />
        <g transform="translate(-5, -55) scale(0.95)" transformOrigin="280px 520px">
          <path d="M 280 520 C 260 510, 255 495, 263 490 C 271 485, 277 502, 280 520 Z" fill="url(#leaf-violet-grad)" className="violet-glow" />
          <path d="M 280 520 C 300 512, 305 497, 297 492 C 289 487, 283 502, 280 520 Z" fill="url(#leaf-violet-grad)" className="violet-glow" />
        </g>

        {/* Right Sprout (Magenta) */}
        <path d="M 320 520 C 320 495, 324 480, 325 465" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="4.5" strokeLinecap="round" />
        <g transform="translate(5, -55) scale(0.95)" transformOrigin="320px 520px">
          <path d="M 320 520 C 300 512, 295 497, 303 492 C 311 487, 317 502, 320 520 Z" fill="url(#leaf-magenta-grad)" className="magenta-glow" />
          <path d="M 320 520 C 340 510, 345 495, 337 490 C 329 485, 323 502, 320 520 Z" fill="url(#leaf-magenta-grad)" className="magenta-glow" />
        </g>
      </g>

      {/* ==========================================
          STAGE 2: 2020 - SEPARATED IN DOMES
          ========================================== */}
      <g 
        className="sway-violet"
        style={{
          opacity: isYear(2020) ? 1 : 0,
          transform: isYear(2020) ? 'scale(1)' : 'scale(0.95)',
          transition: 'all 1.5s ease-in-out',
          pointerEvents: isYear(2020) ? 'auto' : 'none'
        }}
      >
        {/* Left Soil & Left Sapling (Violet) */}
        <ellipse cx="210" cy="520" rx="75" ry="9" fill="rgba(10, 2, 22, 0.8)" />
        <path d="M 150 520 Q 210 512 270 520 C 276 521 276 524 270 526 Q 210 532 150 526 C 144 524 144 521 150 520 Z" fill="#1b082e" stroke="rgba(140, 70, 220, 0.2)" strokeWidth="1" />
        <path d="M 210 520 Q 206 480 200 450" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 200 450 Q 185 425 170 410" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 200 450 Q 210 425 225 412" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="3" strokeLinecap="round" />
        {/* Leaves A */}
        <path d="M 170 410 C 152 405, 148 392, 156 388 C 164 384, 168 398, 170 410 Z" fill="url(#leaf-violet-grad)" className="violet-glow" />
        <path d="M 225 412 C 243 407, 247 394, 239 390 C 231 386, 227 400, 225 412 Z" fill="url(#leaf-violet-grad)" className="violet-glow" />
        
        {/* Right Soil & Right Sapling (Magenta) */}
        <ellipse cx="390" cy="520" rx="75" ry="9" fill="rgba(10, 2, 22, 0.8)" />
        <path d="M 330 520 Q 390 512 450 520 C 456 521 456 524 450 526 Q 390 532 330 526 C 324 524 324 521 330 520 Z" fill="#1b082e" stroke="rgba(140, 70, 220, 0.2)" strokeWidth="1" />
        <path d="M 390 520 Q 394 480 400 450" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 400 450 Q 385 425 375 412" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="3" strokeLinecap="round" />
        <path d="M 400 450 Q 415 425 430 410" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="3.5" strokeLinecap="round" />
        {/* Leaves B */}
        <path d="M 375 412 C 357 407, 353 394, 361 390 C 369 386, 373 400, 375 412 Z" fill="url(#leaf-magenta-grad)" className="magenta-glow" />
        <path d="M 430 410 C 448 405, 452 392, 444 388 C 436 384, 432 398, 430 410 Z" fill="url(#leaf-magenta-grad)" className="magenta-glow" />
      </g>

      {/* ==========================================
          STAGE 3: 2021 - SEPARATED, DOME CRACKS & LIGHT
          ========================================== */}
      <g 
        className="sway-magenta"
        style={{
          opacity: isYear(2021) ? 1 : 0,
          transform: isYear(2021) ? 'scale(1)' : 'scale(0.95)',
          transition: 'all 1.5s ease-in-out',
          pointerEvents: isYear(2021) ? 'auto' : 'none'
        }}
      >
        {/* Left Sapling (Violet) - Growing slightly larger */}
        <ellipse cx="210" cy="520" rx="75" ry="9" fill="rgba(10, 2, 22, 0.8)" />
        <path d="M 150 520 Q 210 512 270 520 Z" fill="#1b082e" />
        <path d="M 210 520 Q 205 470 198 430" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M 198 430 Q 170 395 155 375" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="4" strokeLinecap="round" />
        <path d="M 198 430 Q 220 395 240 375" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="4" strokeLinecap="round" />
        {/* Sub-branches left */}
        <path d="M 170 395 Q 155 385 145 378" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 220 395 Q 235 385 248 380" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="2.5" strokeLinecap="round" />
        {/* Leaves A */}
        <path d="M 155 375 C 135 370, 130 357, 140 353 C 150 349, 153 363, 155 375 Z" fill="url(#leaf-violet-grad)" className="violet-glow" />
        <path d="M 240 375 C 260 370, 265 357, 255 353 C 245 349, 242 363, 240 375 Z" fill="url(#leaf-violet-grad)" className="violet-glow" />
        <path d="M 145 378 C 130 375, 126 365, 134 361 C 142 357, 144 370, 145 378 Z" fill="url(#leaf-violet-grad)" />
        <path d="M 248 380 C 263 377, 267 367, 259 363 C 251 359, 249 372, 248 380 Z" fill="url(#leaf-violet-grad)" />

        {/* Right Sapling (Magenta) - Growing slightly larger */}
        <ellipse cx="390" cy="520" rx="75" ry="9" fill="rgba(10, 2, 22, 0.8)" />
        <path d="M 330 520 Q 390 512 450 520 Z" fill="#1b082e" />
        <path d="M 390 520 Q 395 470 402 430" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M 402 430 Q 380 395 360 375" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="4" strokeLinecap="round" />
        <path d="M 402 430 Q 430 395 445 375" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="4" strokeLinecap="round" />
        {/* Sub-branches right */}
        <path d="M 380 395 Q 365 385 352 380" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 430 395 Q 445 385 455 378" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="2.5" strokeLinecap="round" />
        {/* Leaves B */}
        <path d="M 360 375 C 340 370, 335 357, 345 353 C 355 349, 358 363, 360 375 Z" fill="url(#leaf-magenta-grad)" className="magenta-glow" />
        <path d="M 445 375 C 465 370, 470 357, 460 353 C 450 349, 447 363, 445 375 Z" fill="url(#leaf-magenta-grad)" className="magenta-glow" />
        <path d="M 352 380 C 337 377, 333 367, 341 363 C 349 359, 351 372, 352 380 Z" fill="url(#leaf-magenta-grad)" />
        <path d="M 455 378 C 440 375, 436 365, 444 361 C 452 357, 454 370, 455 378 Z" fill="url(#leaf-magenta-grad)" />

        {/* Hope Sparkles */}
        <circle cx="150" cy="340" r="3" fill="#ffe49e" className="gold-glow" />
        <circle cx="450" cy="340" r="3" fill="#ffe49e" className="gold-glow" />
        <circle cx="210" cy="400" r="2.5" fill="#ffe49e" className="gold-glow" />
        <circle cx="390" cy="400" r="2.5" fill="#ffe49e" className="gold-glow" />
      </g>

      {/* ==========================================
          THE TWO DUSTY ISOLATION DOMES (2020 & 2021)
          ========================================== */}
      <g
        style={{
          opacity: year === 2020 || year === 2021 ? 1 : 0,
          transition: 'opacity 1.5s ease-in-out',
          pointerEvents: 'none'
        }}
      >
        {/* Left Dome (Violet) */}
        <path
          d="M 100 520 A 110 110 0 0 1 320 520 Z"
          className={`dome-backdrop ${year === 2020 || year === 2021 ? 'dome-left-pulse' : ''}`}
        />
        <path
          d="M 120 520 A 90 90 0 0 1 300 520 
             M 140 520 A 70 70 0 0 1 280 520
             M 160 435 L 210 520
             M 260 435 L 210 520"
          className="dome-grid"
        />

        {/* Right Dome (Magenta) */}
        <path
          d="M 280 520 A 110 110 0 0 1 500 520 Z"
          className={`dome-backdrop ${year === 2020 || year === 2021 ? 'dome-right-pulse' : ''}`}
        />
        <path
          d="M 300 520 A 90 90 0 0 1 480 520 
             M 320 520 A 70 70 0 0 1 460 520
             M 340 435 L 390 520
             M 440 435 L 390 520"
          className="dome-grid"
        />

        {/* 2021: Cracked Domes and Reaching Rays of Light */}
        <g style={{ opacity: year === 2021 ? 1 : 0, transition: 'opacity 1.5s ease' }}>
          {/* Reaching rays meeting in the center */}
          <polygon points="305,445 285,465 300,520" className="left-light-ray" />
          <polygon points="295,445 315,465 300,520" className="right-light-ray" />

          {year === 2021 && (
            <>
              {/* Central major cracks reaching for each other */}
              <path 
                d="M 315 450 L 295 460 L 310 475 L 285 490 L 300 520" 
                className="dome-crack" 
              />
              <path 
                d="M 285 450 L 305 460 L 290 475 L 315 490 L 300 520" 
                className="dome-crack"
              />
              {/* Secondary cracks */}
              <path 
                d="M 140 480 Q 160 485 155 495 L 180 510" 
                className="dome-crack"
                style={{ animationDelay: '0.4s', strokeWidth: 1.2 }}
              />
              <path 
                d="M 460 480 Q 440 485 445 495 L 420 510" 
                className="dome-crack"
                style={{ animationDelay: '0.6s', strokeWidth: 1.2 }}
              />
            </>
          )}
        </g>
      </g>

      {/* ===================================================
          STAGE 4: 2022 - THE REUNION, BENDING & CROSSING
          =================================================== */}
      <g 
        style={{ 
          opacity: isAfterOrEqual(2022) ? 1 : 0, 
          transition: 'opacity 1.8s ease-in-out',
          pointerEvents: isAfterOrEqual(2022) ? 'auto' : 'none'
        }}
      >
        {/* Unified Grand Soil base */}
        <g style={{ opacity: isAfterOrEqual(2022) ? 1 : 0, transition: 'opacity 1.5s' }}>
          <ellipse cx="300" cy="525" rx="160" ry="15" fill="rgba(8, 1, 20, 0.85)" />
          <path d="M 130 525 Q 300 505 470 525 C 485 528 485 533 470 536 Q 300 548 130 536 C 115 533 115 528 130 525 Z" fill="#150524" stroke="rgba(186, 85, 211, 0.25)" strokeWidth="1.5" />
          {/* Bioluminescent Root intertwines */}
          <g style={{ filter: 'url(#violet-glow-filter)', opacity: 0.7 }}>
            <path d="M 210 525 Q 255 533 300 530 Q 345 527 390 525" fill="none" stroke="#be84fc" strokeWidth="2" strokeLinecap="round" />
            <path d="M 300 530 Q 300 540 290 542" fill="none" stroke="#f472b6" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        </g>

        {/* 2022 - Trunks bending to touch and cross at y=360 */}
        <g style={{ opacity: isYear(2022) ? 1 : 0, transition: 'opacity 1.5s' }} className="sway-violet">
          {/* Trunk A (Violet, left base x=210) */}
          <path 
            d="M 210 525 Q 240 435 292 365" 
            fill="none" 
            stroke="url(#trunk-grad-violet)" 
            strokeWidth="11" 
            strokeLinecap="round"
          />
          {/* Trunk B (Magenta, right base x=390) */}
          <path 
            d="M 390 525 Q 360 435 308 365" 
            fill="none" 
            stroke="url(#trunk-grad-magenta)" 
            strokeWidth="11" 
            strokeLinecap="round"
          />
          {/* Growing branches crossing in the center */}
          <path d="M 292 365 Q 315 310 340 270" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="6.5" strokeLinecap="round" />
          <path d="M 308 365 Q 285 310 260 270" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="6.5" strokeLinecap="round" />
          
          {/* Leaves of the first union */}
          <g>
            <path d="M 340 270 Q 360 240 330 230 Z" fill="url(#leaf-violet-grad)" className="violet-glow" />
            <path d="M 260 270 Q 240 240 270 230 Z" fill="url(#leaf-magenta-grad)" className="magenta-glow" />
            <circle cx="300" cy="350" r="4.5" fill="#fff" className="gold-glow" />
          </g>
        </g>
      </g>

      {/* ===================================================
          STAGE 5: 2023 - TWISTING IN A DOUBLE HELIX
          =================================================== */}
      <g
        style={{
          opacity: isYear(2023) ? 1 : 0,
          transition: 'opacity 1.8s ease-in-out',
          pointerEvents: isYear(2023) ? 'auto' : 'none'
        }}
      >
        <g className="sway-magenta">
          {/* Helical intertwined trunks */}
          {/* Violet trunk winding */}
          <path d="M 210 525 Q 240 435 292 365 T 310 290 T 270 220" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="15" strokeLinecap="round" />
          {/* Magenta trunk winding */}
          <path d="M 390 525 Q 360 435 308 365 T 290 290 T 330 220" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="15" strokeLinecap="round" />

          {/* Sub branches expanding outward */}
          <path d="M 270 220 Q 220 180 180 160" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="7" strokeLinecap="round" />
          <path d="M 330 220 Q 380 180 420 160" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="7" strokeLinecap="round" />
          <path d="M 270 220 Q 300 160 300 130" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="6" strokeLinecap="round" />
          <path d="M 330 220 Q 300 160 300 130" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="6" strokeLinecap="round" />

          {/* Mixed Canopy */}
          <g>
            <ellipse cx="180" cy="160" rx="35" ry="20" fill="url(#leaf-violet-grad)" opacity="0.9" className="violet-glow" />
            <ellipse cx="420" cy="160" rx="35" ry="20" fill="url(#leaf-magenta-grad)" opacity="0.9" className="magenta-glow" />
            <ellipse cx="300" cy="120" rx="40" ry="22" fill="url(#leaf-violet-grad)" opacity="0.9" className="violet-glow" />
            
            <circle cx="180" cy="155" r="3.5" fill="#fff" className="violet-glow" />
            <circle cx="420" cy="155" r="3.5" fill="#fff" className="magenta-glow" />
            <circle cx="300" cy="115" r="4" fill="#ffe49e" className="gold-glow" />
          </g>
        </g>
      </g>

      {/* ===================================================
          STAGE 6: 2024 - CROWNING GLORY & HANGING WISTERIAS
          =================================================== */}
      <g
        style={{
          opacity: isYear(2024) ? 1 : 0,
          transition: 'opacity 1.8s ease-in-out',
          pointerEvents: isYear(2024) ? 'auto' : 'none'
        }}
      >
        <g className="sway-violet">
          {/* Main intertwined trunks */}
          <path d="M 210 525 Q 240 435 292 365 T 310 290 T 270 220 T 320 150" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="19" strokeLinecap="round" />
          <path d="M 390 525 Q 360 435 308 365 T 290 290 T 330 220 T 280 150" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="19" strokeLinecap="round" />

          {/* Main Branches */}
          <path d="M 270 220 Q 200 170 140 160" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="9" strokeLinecap="round" />
          <path d="M 320 150 Q 380 120 440 110" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="8" strokeLinecap="round" />
          <path d="M 330 220 Q 400 170 460 160" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="9" strokeLinecap="round" />
          <path d="M 280 150 Q 220 120 160 110" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="8" strokeLinecap="round" />

          {/* Canopy and dripping wisterias */}
          <g>
            {/* Violet Canopy segments */}
            <ellipse cx="140" cy="155" rx="40" ry="24" fill="url(#leaf-violet-grad)" opacity="0.9" className="violet-glow" />
            <ellipse cx="440" cy="110" rx="35" ry="20" fill="url(#leaf-violet-grad)" opacity="0.95" />
            
            {/* Magenta Canopy segments */}
            <ellipse cx="460" cy="155" rx="40" ry="24" fill="url(#leaf-magenta-grad)" opacity="0.9" className="magenta-glow" />
            <ellipse cx="160" cy="110" rx="35" ry="20" fill="url(#leaf-magenta-grad)" opacity="0.95" />

            <circle cx="300" cy="100" r="45" fill="rgba(168, 85, 247, 0.1)" filter="url(#violet-glow-filter)" />

            {/* Dripping wisteria blossoms in both colors (Left, right and center) */}
            <g className="float-element">
              {/* Left Violet wisteria */}
              <path d="M 120 165 C 115 185, 110 205, 115 225" stroke="#bf5eff" strokeWidth="2" fill="none" />
              <circle cx="115" cy="185" r="4" fill="#c084fc" className="violet-glow" />
              <circle cx="111" cy="200" r="3.5" fill="#7c3aed" />
              <circle cx="116" cy="215" r="2.5" fill="#fff" />
              
              {/* Right Magenta wisteria */}
              <path d="M 480 165 C 485 185, 490 205, 485 225" stroke="#ec4899" strokeWidth="2" fill="none" />
              <circle cx="485" cy="185" r="4" fill="#f472b6" className="magenta-glow" />
              <circle cx="489" cy="200" r="3.5" fill="#db2777" />
              <circle cx="484" cy="215" r="2.5" fill="#fff" />

              {/* Center Intertwined wisterias */}
              <path d="M 300 135 C 295 160, 305 185, 300 205" stroke="#ffe49e" strokeWidth="2" fill="none" />
              <circle cx="298" cy="155" r="4" fill="#c084fc" />
              <circle cx="303" cy="175" r="3.5" fill="#f472b6" />
              <circle cx="299" cy="195" r="2.5" fill="#fff" className="gold-glow" />
            </g>
          </g>
        </g>
      </g>

      {/* ===================================================
          STAGE 7: 2025 - ANCESTRAL CROWN & FULL MELDING
          =================================================== */}
      <g
        style={{
          opacity: isYear(2025) ? 1 : 0,
          transition: 'opacity 1.8s ease-in-out',
          pointerEvents: isYear(2025) ? 'auto' : 'none'
        }}
      >
        <g className="sway-magenta">
          {/* Main intertwined trunks */}
          <path d="M 210 525 Q 240 435 292 365 T 310 290 T 270 220 T 320 150" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="23" strokeLinecap="round" />
          <path d="M 390 525 Q 360 435 308 365 T 290 290 T 330 220 T 280 150" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="23" strokeLinecap="round" />

          {/* Intricate branching */}
          <path d="M 270 220 Q 180 160, 110 140" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="11" strokeLinecap="round" />
          <path d="M 330 220 Q 420 160, 490 140" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="11" strokeLinecap="round" />
          <path d="M 320 150 Q 280 90, 240 60" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="9" strokeLinecap="round" />
          <path d="M 280 150 Q 320 90, 360 60" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="9" strokeLinecap="round" />

          {/* Massive mixed canopy in 3D overlays */}
          <g>
            {/* Outer layers of foliage */}
            <circle cx="110" cy="130" r="45" fill="url(#leaf-violet-grad)" opacity="0.85" className="violet-glow" />
            <circle cx="490" cy="130" r="45" fill="url(#leaf-magenta-grad)" opacity="0.85" className="magenta-glow" />
            <circle cx="230" cy="65" r="50" fill="url(#leaf-violet-grad)" opacity="0.9" className="violet-glow" />
            <circle cx="370" cy="65" r="50" fill="url(#leaf-magenta-grad)" opacity="0.9" className="magenta-glow" />
            <circle cx="300" cy="50" r="55" fill="url(#leaf-violet-grad)" opacity="0.85" className="violet-glow" />

            {/* Glowing crystal light flowers */}
            <g className="float-element">
              <circle cx="110" cy="120" r="5" fill="#fff" className="violet-glow" />
              <circle cx="490" cy="120" r="5" fill="#fff" className="magenta-glow" />
              <circle cx="230" cy="55" r="5.5" fill="#fff" className="violet-glow" />
              <circle cx="370" cy="55" r="5.5" fill="#fff" className="magenta-glow" />
              <circle cx="300" cy="40" r="6" fill="#ffe49e" className="gold-glow" />
            </g>
          </g>
        </g>
      </g>

      {/* ===================================================
          STAGE 8: 2026 - CELESTIAL SUPREME HELIX (HEART CROWN)
          =================================================== */}
      <g
        style={{
          opacity: isAfterOrEqual(2026) ? 1 : 0,
          transition: 'opacity 2.2s ease-in-out',
          pointerEvents: isAfterOrEqual(2026) ? 'auto' : 'none'
        }}
      >
        {/* Glow halo behind heart-shaped canopy */}
        <circle cx="300" cy="120" r="160" fill="rgba(186, 85, 211, 0.15)" filter="url(#violet-glow-filter)" pointerEvents="none" />
        <circle cx="300" cy="120" r="120" fill="rgba(236, 72, 153, 0.1)" filter="url(#magenta-glow-filter)" pointerEvents="none" />

        {/* Unified roots growing to bottom edges and glowing */}
        <g style={{ opacity: 0.95, filter: 'url(#violet-glow-filter)' }}>
          <path d="M 210 525 C 160 525, 110 535, 60 540" fill="none" stroke="#be84fc" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M 390 525 C 440 525, 490 535, 540 540" fill="none" stroke="#f472b6" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M 300 528 C 300 545, 310 555, 320 562" fill="none" stroke="#ffe49e" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* Double Helix columns of light (Trunks wrapping and glowing) */}
        <g className="sway-violet">
          {/* Trunks winding in supreme width */}
          <path d="M 210 525 Q 240 435 292 365 T 310 290 T 270 220 T 320 150" fill="none" stroke="url(#trunk-grad-violet)" strokeWidth="26" strokeLinecap="round" className="violet-glow" />
          <path d="M 390 525 Q 360 435 308 365 T 290 290 T 330 220 T 280 150" fill="none" stroke="url(#trunk-grad-magenta)" strokeWidth="26" strokeLinecap="round" className="magenta-glow" />

          {/* Central neon glowing vine wrapped around the helix */}
          <path d="M 210 525 Q 240 435 292 365 T 310 290 T 270 220 T 320 150" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="5,2" opacity="0.6" />
          <path d="M 390 525 Q 360 435 308 365 T 290 290 T 330 220 T 280 150" fill="none" stroke="#ffe49e" strokeWidth="2" strokeDasharray="5,2" opacity="0.6" />

          {/* Majestic HEART-SHAPED unified canopy */}
          <g>
            {/* Base leaf layers */}
            <ellipse cx="200" cy="80" rx="75" ry="50" fill="url(#leaf-violet-grad)" opacity="0.9" className="violet-glow" />
            <ellipse cx="400" cy="80" rx="75" ry="50" fill="url(#leaf-magenta-grad)" opacity="0.9" className="magenta-glow" />
            <circle cx="300" cy="50" r="70" fill="url(#leaf-violet-grad)" opacity="0.85" className="violet-glow" />
            <circle cx="300" cy="110" r="75" fill="url(#leaf-magenta-grad)" opacity="0.95" className="magenta-glow" />
            
            {/* Floating glowing buds */}
            <g className="float-element">
              {/* Star-like bioluminescent cores */}
              <circle cx="160" cy="60" r="6.5" fill="#fff" className="violet-glow" />
              <circle cx="440" cy="60" r="6.5" fill="#fff" className="magenta-glow" />
              <circle cx="300" cy="35" r="7.5" fill="#ffe49e" className="gold-glow" />
              <circle cx="230" cy="100" r="5" fill="#fff" className="violet-glow" />
              <circle cx="370" cy="100" r="5" fill="#fff" className="magenta-glow" />

              {/* Dripping supreme wisterias */}
              <path d="M 150 110 C 145 140, 140 170, 145 195" stroke="#c084fc" strokeWidth="3" fill="none" className="violet-glow" />
              <circle cx="145" cy="150" r="4.5" fill="#fff" />
              <circle cx="141" cy="175" r="3.5" fill="#7c3aed" />

              <path d="M 450 110 C 455 140, 460 170, 455 195" stroke="#f472b6" strokeWidth="3" fill="none" className="magenta-glow" />
              <circle cx="455" cy="150" r="4.5" fill="#fff" />
              <circle cx="459" cy="175" r="3.5" fill="#db2777" />
            </g>
          </g>
        </g>

        {/* Unified dual falling leaves in wind */}
        <g pointerEvents="none">
          <path d="M 230 180 C 220 200 200 240 210 260 Z" className="falling-leaf-violet" />
          <path d="M 370 190 C 380 210 400 250 390 270 Z" className="falling-leaf-magenta" />
          <path d="M 280 200 C 270 230 250 280 265 300 Z" className="falling-leaf-violet" />
          <path d="M 320 200 C 330 230 350 280 335 300 Z" className="falling-leaf-magenta" />
        </g>
      </g>
    </svg>
  );
};

export default Tree;
