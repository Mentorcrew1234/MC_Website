import React, { useState, useEffect } from 'react';
import '../style/FloatingGlassArrow.css';

/**
 * ThreeArrowProcess
 * Native coded vector recreation of the Good → To → Great / We → Rise → Talents
 * compounding growth process arrows matched to the exact MentorCrew Flywheel palette:
 * - Deep navy: #073763 — primary dark arrow segment and structural outlines
 * - Electric blue: #0878E8 — middle arrow segment and energetic highlights
 * - Teal/cyan: #12B8C4 — final arrow segment and luminous accents
 * - Pale ice blue: #DCEFFA — lightest arrow segment and subtle highlights
 * - White: #F7FCFF — reflective edges and metallic contrast
 * - Tagline: Bold Italic Yellow #FFF000 with deep-navy #073763 shadow
 *
 * Cinematic Animation Sequence:
 * 1. Directional entrance: Segments assemble sequentially from left to right on mount
 * 2. Traveling energy beam: Luminous blue-to-cyan chevron wavefront and body sweep
 * 3. Segment-by-segment activation: Synchronized rim glow and internal brightness
 * 4. Dimensional 3D finish: Layered bevels, inner shadows, reflective edges
 * 5. Continuous premium motion: Smooth 4.0s loop with idle breathing and hover response
 */
const ThreeArrowProcess = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`coded-arrow-comp ${isMounted ? 'is-assembled' : ''}`} aria-hidden="true">
      <svg
        viewBox="0 0 1817 473"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="coded-arrow-svg"
      >
        <defs>
          {/* Dimensional Drop Shadows & 3D Extrusion Filters */}
          <filter id="bevelDropShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="2" dy="5" stdDeviation="5" floodColor="#073763" floodOpacity="0.4" />
          </filter>
          <filter id="chevronDropShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="3" dy="5" stdDeviation="6" floodColor="#073763" floodOpacity="0.5" />
          </filter>
          <filter id="taglineShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="2" dy="3" stdDeviation="3.2" floodColor="#073763" floodOpacity="0.98" />
            <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="#031A30" floodOpacity="0.95" />
          </filter>

          {/* Glowing Energy Beam Blur Filter */}
          <filter id="energyGlowFilter" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* ========================================================
              STAGE 1 GRADIENTS: PALE ICE BLUE (#DCEFFA)
              ======================================================== */}
          <linearGradient id="a1Body" x1="0" y1="122" x2="0" y2="352" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7FCFF" />
            <stop offset="16%" stopColor="#EFF6FC" />
            <stop offset="55%" stopColor="#DCEFFA" />
            <stop offset="85%" stopColor="#C4E4F5" />
            <stop offset="100%" stopColor="#A8D6EF" />
          </linearGradient>

          <linearGradient id="a1BevelTop" x1="0" y1="122" x2="0" y2="142" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7FCFF" />
            <stop offset="45%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#DCEFFA" />
          </linearGradient>

          <linearGradient id="a1BevelBot" x1="0" y1="332" x2="0" y2="352" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#083E6E" />
            <stop offset="100%" stopColor="#073763" />
          </linearGradient>

          <linearGradient id="ch1OuterTop" x1="524" y1="6" x2="649" y2="237" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7FCFF" />
            <stop offset="35%" stopColor="#DCEFFA" />
            <stop offset="100%" stopColor="#0878E8" stopOpacity="0.9" />
          </linearGradient>

          <linearGradient id="ch1OuterBot" x1="524" y1="469" x2="649" y2="237" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#073763" />
            <stop offset="50%" stopColor="#074880" />
            <stop offset="100%" stopColor="#0878E8" />
          </linearGradient>

          <linearGradient id="stage1GlowGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#DCEFFA" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0878E8" stopOpacity="0.4" />
          </linearGradient>

          {/* ========================================================
              STAGE 2 GRADIENTS: ELECTRIC BLUE (#0878E8)
              ======================================================== */}
          <linearGradient id="a2Body" x1="524" y1="122" x2="524" y2="352" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3296F9" />
            <stop offset="18%" stopColor="#0878E8" />
            <stop offset="68%" stopColor="#065DBF" />
            <stop offset="100%" stopColor="#073763" />
          </linearGradient>

          <linearGradient id="a2BevelTop" x1="0" y1="122" x2="0" y2="142" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5EBAFF" />
            <stop offset="55%" stopColor="#12B8C4" />
            <stop offset="100%" stopColor="#0878E8" />
          </linearGradient>

          <linearGradient id="a2BevelBot" x1="0" y1="332" x2="0" y2="352" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#084277" />
            <stop offset="100%" stopColor="#073763" />
          </linearGradient>

          <linearGradient id="ch2OuterTop" x1="1058" y1="6" x2="1183" y2="237" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#12B8C4" />
            <stop offset="42%" stopColor="#0878E8" />
            <stop offset="100%" stopColor="#054E94" />
          </linearGradient>

          <linearGradient id="ch2OuterBot" x1="1058" y1="469" x2="1183" y2="237" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#073763" />
            <stop offset="50%" stopColor="#064E91" />
            <stop offset="100%" stopColor="#0878E8" />
          </linearGradient>

          <linearGradient id="stage2GlowGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0878E8" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#12B8C4" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#5EBAFF" stopOpacity="0.4" />
          </linearGradient>

          {/* ========================================================
              STAGE 3 GRADIENTS: DEEP NAVY (#073763) & TEAL (#12B8C4)
              ======================================================== */}
          <linearGradient id="a3Body" x1="1058" y1="122" x2="1058" y2="352" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0B487F" />
            <stop offset="24%" stopColor="#073763" />
            <stop offset="72%" stopColor="#052A4E" />
            <stop offset="100%" stopColor="#031A33" />
          </linearGradient>

          <linearGradient id="a3BevelTop" x1="0" y1="122" x2="0" y2="142" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0878E8" />
            <stop offset="55%" stopColor="#12B8C4" />
            <stop offset="100%" stopColor="#0878E8" />
          </linearGradient>

          <linearGradient id="a3BevelBot" x1="0" y1="332" x2="0" y2="352" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#041E36" />
            <stop offset="100%" stopColor="#02101C" />
          </linearGradient>

          <linearGradient id="ch3OuterTop" x1="1582" y1="3" x2="1812" y2="237" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#12B8C4" />
            <stop offset="35%" stopColor="#0878E8" />
            <stop offset="85%" stopColor="#073763" />
            <stop offset="100%" stopColor="#052747" />
          </linearGradient>

          <linearGradient id="ch3OuterBot" x1="1582" y1="466" x2="1812" y2="237" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#031628" />
            <stop offset="45%" stopColor="#073763" />
            <stop offset="85%" stopColor="#0878E8" />
            <stop offset="100%" stopColor="#12B8C4" />
          </linearGradient>

          <linearGradient id="stage3GlowGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0878E8" stopOpacity="0.2" />
            <stop offset="60%" stopColor="#12B8C4" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#F7FCFF" stopOpacity="0.5" />
          </linearGradient>

          {/* ========================================================
              LUMINOUS CHEVRON WAVEFRONT ENERGY BEAM (Left to Right)
              Blue-to-Cyan highlight following the chevron arrow geometry
              ======================================================== */}
          <linearGradient id="energyWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0878E8" stopOpacity="0" />
            <stop offset="25%" stopColor="#0878E8" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#F7FCFF" stopOpacity="1" />
            <stop offset="70%" stopColor="#12B8C4" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#12B8C4" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="sweepGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0878E8" stopOpacity="0" />
            <stop offset="25%" stopColor="#0878E8" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#F7FCFF" stopOpacity="0.9" />
            <stop offset="75%" stopColor="#12B8C4" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#12B8C4" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="taglineSweepGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFF000" stopOpacity="0" />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="52%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="100%" stopColor="#FFF000" stopOpacity="0" />
          </linearGradient>

          {/* The continuous, exact 3D arrow outline mask */}
          <clipPath id="arrowsOutlineClip">
            <path d="M 6,122 L 524,122 L 524,6 L 649,237 L 524,469 L 524,352 L 6,352 Z
                     M 524,122 L 1058,122 L 1058,6 L 1183,237 L 1058,469 L 1058,352 L 524,352 Z
                     M 1058,122 L 1582,122 L 1582,3 L 1812,237 L 1582,466 L 1582,352 L 1058,352 Z" />
          </clipPath>

          <clipPath id="taglineClip">
            <text
              x="870"
              y="260"
              textAnchor="middle"
              className="stage-tagline"
            >
              Each arm feeds the next, compounding growth
            </text>
          </clipPath>
        </defs>

        {/* ================= STAGE 1: GOOD / WE (PALE ICE BLUE) ================= */}
        <g className="coded-arrow-stage-1">
          <text x="275" y="86" textAnchor="middle" className="stage-label stage-label-s1 stage-label-top">
            Good
          </text>
          <text x="275" y="445" textAnchor="middle" className="stage-label stage-label-s1 stage-label-bot">
            We
          </text>

          <g filter="url(#bevelDropShadow)">
            <rect x="6" y="122" width="518" height="230" fill="url(#a1Body)" />
            <polygon points="6,122 524,122 504,142 26,142" fill="url(#a1BevelTop)" />
            <polygon points="6,122 26,142 26,332 6,352" fill="#F7FCFF" />
            <polygon points="6,352 524,352 504,332 26,332" fill="url(#a1BevelBot)" />
            <polygon points="524,122 524,352 504,332 504,142" fill="#B2D8EE" />
            <rect x="26" y="142" width="478" height="190" fill="url(#a1Body)" />
            <rect x="26" y="142" width="478" height="190" fill="none" stroke="rgba(247,252,255,0.85)" strokeWidth="1.5" />
            {/* Synchronized Segment 1 Activation Glow */}
            <polygon points="6,122 524,122 649,237 524,469 6,352" fill="url(#stage1GlowGrad)" className="coded-arrow-glow-1" pointerEvents="none" />
          </g>

          {/* Chevron 1 Head with dimensional hollow bevel */}
          <g filter="url(#chevronDropShadow)">
            <polygon points="524,6 649,237 524,237" fill="url(#ch1OuterTop)" />
            <polygon points="524,237 649,237 524,469" fill="url(#ch1OuterBot)" />
            <polygon points="540,65 625,237 540,237" fill="rgba(247, 252, 255, 0.65)" />
            <polygon points="540,237 625,237 540,410" fill="rgba(7, 55, 99, 0.45)" />
            <polyline points="524,6 649,237" stroke="#F7FCFF" strokeWidth="3.5" strokeLinecap="round" className="bevel-stroke-1" />
            <polyline points="524,237 649,237" stroke="rgba(247,252,255,0.6)" strokeWidth="2" />
            <polyline points="524,469 649,237" stroke="#073763" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="524" y1="6" x2="524" y2="469" stroke="#0878E8" strokeWidth="3" />
          </g>
        </g>

        {/* ================= STAGE 2: TO / RISE (ELECTRIC BLUE) ================= */}
        <g className="coded-arrow-stage-2">
          <text x="795" y="86" textAnchor="middle" className="stage-label stage-label-s2 stage-label-top">
            To
          </text>
          <text x="795" y="445" textAnchor="middle" className="stage-label stage-label-s2 stage-label-bot">
            Rise
          </text>

          <g filter="url(#bevelDropShadow)">
            <rect x="524" y="122" width="534" height="230" fill="url(#a2Body)" />
            <polygon points="524,122 1058,122 1038,142 544,142" fill="url(#a2BevelTop)" />
            <polygon points="524,122 544,142 544,332 524,352" fill="#0878E8" />
            <polygon points="524,352 1058,352 1038,332 544,332" fill="url(#a2BevelBot)" />
            <polygon points="1058,122 1058,352 1038,332 1038,142" fill="#094A8A" />
            <rect x="544" y="142" width="494" height="190" fill="url(#a2Body)" />
            <rect x="544" y="142" width="494" height="190" fill="none" stroke="rgba(18,184,196,0.45)" strokeWidth="1.5" />
            {/* Synchronized Segment 2 Activation Glow */}
            <polygon points="524,122 1058,122 1183,237 1058,469 524,352" fill="url(#stage2GlowGrad)" className="coded-arrow-glow-2" pointerEvents="none" />
          </g>

          {/* Chevron 2 Head */}
          <g filter="url(#chevronDropShadow)">
            <polygon points="1058,6 1183,237 1058,237" fill="url(#ch2OuterTop)" />
            <polygon points="1058,237 1183,237 1058,469" fill="url(#ch2OuterBot)" />
            <polygon points="1074,65 1159,237 1074,237" fill="rgba(18, 184, 196, 0.45)" />
            <polygon points="1074,237 1159,237 1074,410" fill="rgba(7, 55, 99, 0.50)" />
            <polyline points="1058,6 1183,237" stroke="#12B8C4" strokeWidth="3.5" strokeLinecap="round" className="bevel-stroke-2" />
            <polyline points="1058,237 1183,237" stroke="rgba(247,252,255,0.45)" strokeWidth="2" />
            <polyline points="1058,469 1183,237" stroke="#073763" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="1058" y1="6" x2="1058" y2="469" stroke="#0654A0" strokeWidth="3" />
          </g>
        </g>

        {/* ================= STAGE 3: GREAT / TALENTS (DEEP NAVY & TEAL) ================= */}
        <g className="coded-arrow-stage-3">
          <text x="1365" y="86" textAnchor="middle" className="stage-label stage-label-s3 stage-label-prominent">
            Great
          </text>
          <text x="1365" y="445" textAnchor="middle" className="stage-label stage-label-s3 stage-label-prominent">
            Talents
          </text>

          <g filter="url(#bevelDropShadow)">
            <rect x="1058" y="122" width="524" height="230" fill="url(#a3Body)" />
            <polygon points="1058,122 1582,122 1562,142 1078,142" fill="url(#a3BevelTop)" />
            <polygon points="1058,122 1078,142 1078,332 1058,352" fill="#0B487F" />
            <polygon points="1058,352 1582,352 1562,332 1078,332" fill="url(#a3BevelBot)" />
            <polygon points="1582,122 1582,352 1562,332 1562,142" fill="#041A30" />
            <rect x="1078" y="142" width="484" height="190" fill="url(#a3Body)" />
            <rect x="1078" y="142" width="484" height="190" fill="none" stroke="rgba(18,184,196,0.5)" strokeWidth="1.5" />
            {/* Synchronized Segment 3 Activation Glow */}
            <polygon points="1058,122 1582,122 1812,237 1582,466 1058,352" fill="url(#stage3GlowGrad)" className="coded-arrow-glow-3" pointerEvents="none" />
          </g>

          {/* Final Prominent Arrowhead 3 with Teal/Cyan and Electric-Blue Rim Lighting */}
          <g filter="url(#chevronDropShadow)">
            <polygon points="1582,3 1812,237 1582,237" fill="url(#ch3OuterTop)" />
            <polygon points="1582,237 1812,237 1582,466" fill="url(#ch3OuterBot)" />
            <polygon points="1598,65 1788,237 1598,237" fill="rgba(18, 184, 196, 0.45)" className="coded-arrow-glow-3" />
            <polygon points="1598,237 1788,237 1598,410" fill="rgba(7, 55, 99, 0.55)" />
            <polyline points="1582,3 1812,237" stroke="#12B8C4" strokeWidth="4.5" strokeLinecap="round" className="bevel-stroke-3" />
            <polyline points="1582,237 1812,237" stroke="rgba(8,120,232,0.6)" strokeWidth="2.5" />
            <polyline points="1582,466 1812,237" stroke="#073763" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="1582" y1="3" x2="1582" y2="466" stroke="#0878E8" strokeWidth="3.5" />
          </g>
        </g>

        {/* ================= TRAVELING ENERGY BEAM WAVEFRONT ================= */}
        <g clipPath="url(#arrowsOutlineClip)" pointerEvents="none">
          {/* Dimensional Chevron Wavefront that follows the exact arrow geometry */}
          <path
            d="M 0,6 L 140,237 L 0,469 L 100,469 L 240,237 L 100,6 Z"
            fill="url(#energyWaveGrad)"
            className="coded-arrow-chevron-wave"
            filter="url(#energyGlowFilter)"
          />
          {/* Directional Specular Light Sweep Beam across arrows (Left to Right) */}
          <rect x="0" y="0" width="550" height="473" fill="url(#sweepGrad)" className="coded-arrow-sweep" />
        </g>

        {/* ================= CENTRAL TAGLINE (BOLD ITALIC YELLOW #FFF000) ================= */}
        <text
          x="870"
          y="260"
          textAnchor="middle"
          className="stage-tagline"
          fill="#FFF000"
          filter="url(#taglineShadow)"
        >
          Each arm feeds the next, compounding growth
        </text>

        {/* Traveling Light Streak over the tagline */}
        <g clipPath="url(#taglineClip)" pointerEvents="none">
          <rect x="0" y="180" width="400" height="120" fill="url(#taglineSweepGrad)" className="coded-arrow-sweep" />
        </g>
      </svg>
    </div>
  );
};

export default ThreeArrowProcess;
