import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import '../style/FloatingGlassArrow.css';

/**
 * CinematicThreeArrow
 * Photorealistic 3D motion-graphics arrow experience using Three.js WebGL
 * Recolor-coordinated to match the MentorCrew Flywheel unified color system:
 * - Deep navy: #073763
 * - Electric blue: #1479E8
 * - Cyan: #00BFD0
 * - Icy blue: #DCEFF9
 * - White: #FFFFFF
 * - Tagline: Bold Italic Yellow #FFE600
 */
const CinematicThreeArrow = () => {
  const mountRef = useRef(null);
  const [animStage, setAnimStage] = useState(0);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene
    const scene = new THREE.Scene();

    // Procedural Reflection Environment Map matching unified Flywheel palette
    const canvasEnv = document.createElement('canvas');
    canvasEnv.width = 512;
    canvasEnv.height = 256;
    const ctx = canvasEnv.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0, '#FFFFFF');       // White metallic specular
      grad.addColorStop(0.20, '#DCEFF9');    // Icy blue sky highlight
      grad.addColorStop(0.45, '#00BFD0');    // Cyan gleam
      grad.addColorStop(0.70, '#1479E8');    // Electric blue reflection
      grad.addColorStop(1.0, '#073763');     // Deep navy base/ground
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 256);
    }
    const envTexture = new THREE.CanvasTexture(canvasEnv);
    envTexture.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = envTexture;

    // Dimensions
    const width = container.clientWidth || 340;
    const height = width / (1817 / 473);

    // Camera calibrated to 1817x473 space
    const camera = new THREE.PerspectiveCamera(30, 1817 / 473, 10, 3000);
    const targetZ = 905;
    camera.position.set(0, 0, targetZ);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;

    const canvas = renderer.domElement;
    canvas.className = 'cinematic-arrow-canvas';
    container.appendChild(canvas);

    // -------------------------------------------------------------
    // Exact 3D Chevron Geometries matching 1817 x 473 space
    // Origin centered at (908.5, 236.5)
    // -------------------------------------------------------------

    // Arrow 1 Outer Shape
    const s1 = new THREE.Shape();
    s1.moveTo(-902.5, 114.5);
    s1.lineTo(-384.5, 114.5);
    s1.lineTo(-384.5, 230.5);
    s1.lineTo(-259.5, -0.5);
    s1.lineTo(-384.5, -232.5);
    s1.lineTo(-384.5, -115.5);
    s1.lineTo(-902.5, -115.5);
    s1.closePath();

    // Arrow 1 Recessed Inner Face
    const s1Inner = new THREE.Shape();
    s1Inner.moveTo(-882.5, 94.5);
    s1Inner.lineTo(-404.5, 94.5);
    s1Inner.lineTo(-404.5, -95.5);
    s1Inner.lineTo(-882.5, -95.5);
    s1Inner.closePath();

    // Arrow 1 Chevron Tip Inner Inset
    const s1TipInner = new THREE.Shape();
    s1TipInner.moveTo(-368.5, 171.5);
    s1TipInner.lineTo(-283.5, -0.5);
    s1TipInner.lineTo(-368.5, -173.5);
    s1TipInner.closePath();

    // Arrow 2 Outer Shape
    const s2 = new THREE.Shape();
    s2.moveTo(-384.5, 114.5);
    s2.lineTo(149.5, 114.5);
    s2.lineTo(149.5, 230.5);
    s2.lineTo(274.5, -0.5);
    s2.lineTo(149.5, -232.5);
    s2.lineTo(149.5, -115.5);
    s2.lineTo(-384.5, -115.5);
    s2.closePath();

    // Arrow 2 Recessed Inner Face
    const s2Inner = new THREE.Shape();
    s2Inner.moveTo(-364.5, 94.5);
    s2Inner.lineTo(129.5, 94.5);
    s2Inner.lineTo(129.5, -95.5);
    s2Inner.lineTo(-364.5, -95.5);
    s2Inner.closePath();

    // Arrow 2 Chevron Tip Inner Inset
    const s2TipInner = new THREE.Shape();
    s2TipInner.moveTo(165.5, 171.5);
    s2TipInner.lineTo(250.5, -0.5);
    s2TipInner.lineTo(165.5, -173.5);
    s2TipInner.closePath();

    // Arrow 3 Outer Shape
    const s3 = new THREE.Shape();
    s3.moveTo(149.5, 114.5);
    s3.lineTo(274.5, -0.5);
    s3.lineTo(149.5, -115.5);
    s3.lineTo(673.5, -115.5);
    s3.lineTo(673.5, -229.5);
    s3.lineTo(903.5, -0.5);
    s3.lineTo(673.5, 233.5);
    s3.lineTo(673.5, 114.5);
    s3.closePath();

    // Arrow 3 Recessed Inner Face
    const s3Inner = new THREE.Shape();
    s3Inner.moveTo(169.5, 94.5);
    s3Inner.lineTo(653.5, 94.5);
    s3Inner.lineTo(653.5, -95.5);
    s3Inner.lineTo(169.5, -95.5);
    s3Inner.closePath();

    // Extrusion Settings
    const extrudeOuter = {
      depth: 30,
      bevelEnabled: true,
      bevelThickness: 12,
      bevelSize: 8,
      bevelSegments: 4
    };

    const extrudeInner = {
      depth: 16,
      bevelEnabled: true,
      bevelThickness: 3,
      bevelSize: 3,
      bevelSegments: 2
    };

    const geom1Outer = new THREE.ExtrudeGeometry(s1, extrudeOuter);
    const geom1Inner = new THREE.ExtrudeGeometry(s1Inner, extrudeInner);
    const geom1Tip = new THREE.ExtrudeGeometry(s1TipInner, extrudeInner);

    const geom2Outer = new THREE.ExtrudeGeometry(s2, extrudeOuter);
    const geom2Inner = new THREE.ExtrudeGeometry(s2Inner, extrudeInner);
    const geom2Tip = new THREE.ExtrudeGeometry(s2TipInner, extrudeInner);

    const geom3Outer = new THREE.ExtrudeGeometry(s3, extrudeOuter);
    const geom3Inner = new THREE.ExtrudeGeometry(s3Inner, extrudeInner);

    // -------------------------------------------------------------
    // Physical Metallic Materials Coordinated with Unified Palette
    // -------------------------------------------------------------

    // Arrow 1: Icy-Blue Metallic Finish with white highlights, deep-navy bevels, and restrained electric-blue reflection
    const mat1Outer = new THREE.MeshPhysicalMaterial({
      color: 0xdceff9,           // Icy blue #DCEFF9
      metalness: 0.68,
      roughness: 0.16,
      clearcoat: 0.95,
      clearcoatRoughness: 0.06,
      reflectivity: 0.95,
      emissive: 0x1479e8,        // Restrained electric blue edge reflection
      emissiveIntensity: 0.08
    });
    const mat1Inner = new THREE.MeshPhysicalMaterial({
      color: 0xf5fbff,           // Ultra-crisp icy white
      metalness: 0.30,
      roughness: 0.22,
      clearcoat: 0.85
    });

    // Arrow 2: Polished Electric Blue with subtle Cyan reflection
    const mat2Outer = new THREE.MeshPhysicalMaterial({
      color: 0x1479e8,           // Electric blue #1479E8
      metalness: 0.74,
      roughness: 0.18,
      clearcoat: 0.92,
      clearcoatRoughness: 0.08,
      emissive: 0x00bfd0,        // Subtle cyan reflection #00BFD0
      emissiveIntensity: 0.18
    });
    const mat2Inner = new THREE.MeshPhysicalMaterial({
      color: 0x2b8ef5,           // Polished electric blue
      metalness: 0.42,
      roughness: 0.24,
      clearcoat: 0.80,
      emissive: 0x00bfd0,
      emissiveIntensity: 0.12
    });

    // Arrow 3: Deep Navy Metallic Surface with Electric-Blue and Cyan Rim Lighting
    const mat3Outer = new THREE.MeshPhysicalMaterial({
      color: 0x073763,           // Deep navy #073763 (matches flywheel outer track)
      metalness: 0.82,
      roughness: 0.15,
      clearcoat: 0.98,
      clearcoatRoughness: 0.06,
      emissive: 0x1479e8,        // Electric blue rim lighting
      emissiveIntensity: 0.32
    });
    const mat3Inner = new THREE.MeshPhysicalMaterial({
      color: 0x0a4478,           // Polished deep navy inner facet
      metalness: 0.55,
      roughness: 0.22,
      clearcoat: 0.88,
      emissive: 0x00bfd0,        // Cyan rim accent
      emissiveIntensity: 0.22
    });

    // Arrow Mesh Groups (with recessed inner faces)
    const mesh1Inner = new THREE.Mesh(geom1Inner, mat1Inner);
    mesh1Inner.position.z = 8;
    const mesh1Tip = new THREE.Mesh(geom1Tip, mat1Inner);
    mesh1Tip.position.z = 8;

    const group1 = new THREE.Group();
    group1.add(new THREE.Mesh(geom1Outer, mat1Outer));
    group1.add(mesh1Inner);
    group1.add(mesh1Tip);

    const mesh2Inner = new THREE.Mesh(geom2Inner, mat2Inner);
    mesh2Inner.position.z = 8;
    const mesh2Tip = new THREE.Mesh(geom2Tip, mat2Inner);
    mesh2Tip.position.z = 8;

    const group2 = new THREE.Group();
    group2.add(new THREE.Mesh(geom2Outer, mat2Outer));
    group2.add(mesh2Inner);
    group2.add(mesh2Tip);

    const mesh3Inner = new THREE.Mesh(geom3Inner, mat3Inner);
    mesh3Inner.position.z = 8;

    const group3 = new THREE.Group();
    group3.add(new THREE.Mesh(geom3Outer, mat3Outer));
    group3.add(mesh3Inner);

    const arrowsRoot = new THREE.Group();
    arrowsRoot.add(group1);
    arrowsRoot.add(group2);
    arrowsRoot.add(group3);
    scene.add(arrowsRoot);

    // -------------------------------------------------------------
    // Atmospheric Blue & Cyan Light Particles
    // -------------------------------------------------------------
    const particleCount = 120;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 2200;    // X
      particlePositions[i + 1] = (Math.random() - 0.5) * 600; // Y
      particlePositions[i + 2] = (Math.random() - 0.5) * 400; // Z
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0x00bfd0,          // Cyan #00BFD0
      size: 13,
      transparent: true,
      opacity: 0.60,
      blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(particleGeom, particleMat);
    scene.add(particles);

    // -------------------------------------------------------------
    // Cinematic Lighting Setup with Coordinated Tones
    // -------------------------------------------------------------
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.25);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.7);
    keyLight.position.set(-600, 700, 800);
    scene.add(keyLight);

    const specLight = new THREE.DirectionalLight(0xdceff9, 1.7); // Icy blue specular light
    specLight.position.set(0, 800, 600);
    scene.add(specLight);

    const rimLight = new THREE.DirectionalLight(0x1479e8, 1.8);  // Electric blue directional rim light
    rimLight.position.set(800, -500, 400);
    scene.add(rimLight);

    // Traveling Energy Surge PointLight (Cyan #00BFD0) moving Left to Right
    const energyPointLight = new THREE.PointLight(0x00bfd0, 4.8, 1100, 1.2);
    energyPointLight.position.set(-1100, 0, 180);
    scene.add(energyPointLight);

    // Final Arrowhead Climax Accent Light (Electric Blue #1479E8)
    const climaxPointLight = new THREE.PointLight(0x1479e8, 0.6, 900, 1.2);
    climaxPointLight.position.set(780, 0, 160);
    scene.add(climaxPointLight);

    // -------------------------------------------------------------
    // Choreographed Animation Loop (4.5s cycle)
    // -------------------------------------------------------------
    let animationFrameId;
    let startTime = performance.now();

    const animate = (currentTime) => {
      animationFrameId = requestAnimationFrame(animate);

      if (prefersReducedMotion) {
        group1.position.set(0, 0, 0);
        group1.rotation.set(0, 0, 0);
        group2.position.set(0, 0, 0);
        group2.rotation.set(0, 0, 0);
        group3.position.set(0, 0, 0);
        group3.rotation.set(0, 0, 0);
        camera.position.set(0, 0, targetZ);
        energyPointLight.intensity = 0;
        climaxPointLight.intensity = 0.6;
        renderer.render(scene, camera);
        return;
      }

      const elapsed = (currentTime - startTime) / 1000;
      const cycleTime = elapsed % 4.5;

      // Particle Drift
      const posAttr = particleGeom.attributes.position;
      for (let i = 0; i < particleCount; i++) {
        let x = posAttr.getX(i);
        x += 1.2;
        if (x > 1100) x = -1100;
        posAttr.setX(i, x);
      }
      posAttr.needsUpdate = true;

      // -------------------------------------------------------
      // Phase 1: Opening & Arrow 1 3D Reveal (0.0s - 0.8s)
      // -------------------------------------------------------
      if (cycleTime < 0.8) {
        const t = cycleTime / 0.8;
        const ease = 1 - Math.pow(1 - t, 3);

        group1.position.z = (1 - ease) * -420;
        group1.position.x = (1 - ease) * -120;
        group1.rotation.y = (1 - ease) * -0.22;
        group1.rotation.x = (1 - ease) * 0.12;

        group2.position.z = -500;
        group3.position.z = -500;

        energyPointLight.position.x = -1100 + t * 900;
        energyPointLight.intensity = 5.0 * ease;

        climaxPointLight.intensity = 0.2;
        mat3Outer.emissiveIntensity = 0.20;

        setAnimStage(1);
      }
      // -------------------------------------------------------
      // Phase 2: Arrow 2 Connects with Momentum Flow (0.8s - 1.6s)
      // -------------------------------------------------------
      else if (cycleTime < 1.6) {
        const t = (cycleTime - 0.8) / 0.8;
        const ease = 1 - Math.pow(1 - t, 3);

        group1.position.set(0, 0, 0);
        group1.rotation.set(0, 0, 0);

        group2.position.z = (1 - ease) * -380;
        group2.position.x = (1 - ease) * 90;
        group2.rotation.y = (1 - ease) * 0.16;

        group3.position.z = -450;

        energyPointLight.position.x = -200 + t * 500;
        energyPointLight.intensity = 4.8;

        climaxPointLight.intensity = 0.3;
        mat3Outer.emissiveIntensity = 0.25;

        setAnimStage(2);
      }
      // -------------------------------------------------------
      // Phase 3: Arrow 3 Power Assembly (1.6s - 2.5s)
      // -------------------------------------------------------
      else if (cycleTime < 2.5) {
        const t = (cycleTime - 1.6) / 0.9;
        const ease = 1 - Math.pow(1 - t, 3);

        group1.position.set(0, 0, 0);
        group2.position.set(0, 0, 0);
        group2.rotation.set(0, 0, 0);

        group3.position.z = (1 - ease) * -340;
        group3.position.x = (1 - ease) * 110;
        group3.rotation.y = (1 - ease) * 0.18;

        energyPointLight.position.x = 300 + t * 500;
        energyPointLight.intensity = 5.2;

        climaxPointLight.intensity = 0.4 + ease * 0.9;
        mat3Outer.emissiveIntensity = 0.25 + ease * 0.35;

        setAnimStage(3);
      }
      // -------------------------------------------------------
      // Phase 4: High-Speed Energy Wave Surge Left to Right (2.5s - 3.4s)
      // -------------------------------------------------------
      else if (cycleTime < 3.4) {
        const t = (cycleTime - 2.5) / 0.9;
        const surgeX = -900 + t * 1900; // Left to right

        group1.position.set(0, 0, 0);
        group2.position.set(0, 0, 0);
        group3.position.set(0, 0, 0);
        group3.rotation.set(0, 0, 0);

        // Fluid momentum impulse reactions
        if (t < 0.3) {
          group1.position.x = Math.sin(t / 0.3 * Math.PI) * 8;
        } else if (t < 0.6) {
          group2.position.x = Math.sin((t - 0.3) / 0.3 * Math.PI) * 11;
        } else {
          group3.position.x = Math.sin((t - 0.6) / 0.4 * Math.PI) * 15;
        }

        energyPointLight.position.x = surgeX;
        energyPointLight.intensity = 6.0;

        climaxPointLight.intensity = 1.2 + t * 1.6;
        mat3Outer.emissiveIntensity = 0.5 + t * 0.6;

        setAnimStage(4);
      }
      // -------------------------------------------------------
      // Phase 5: Hero Climax & Settle (3.4s - 4.5s)
      // -------------------------------------------------------
      else {
        const t = (cycleTime - 3.4) / 1.1;
        const decay = Math.exp(-t * 3.5);

        group1.position.set(0, 0, 0);
        group2.position.set(0, 0, 0);
        group3.position.set(0, 0, 0);

        climaxPointLight.intensity = 3.2 * decay + 0.3;
        mat3Outer.emissiveIntensity = 1.1 * decay + 0.28;

        energyPointLight.position.x = 1000 + t * 300;
        energyPointLight.intensity = 4.0 * decay;

        setAnimStage(5);
      }

      renderer.render(scene, camera);
    };

    animationFrameId = requestAnimationFrame(animate);

    // Responsive Canvas Resize
    const handleResize = () => {
      const currentWidth = container.clientWidth || 340;
      const currentHeight = currentWidth / (1817 / 473);
      renderer.setSize(currentWidth, currentHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);

      // Clean GPU memory
      geom1Outer.dispose();
      geom1Inner.dispose();
      geom1Tip.dispose();
      geom2Outer.dispose();
      geom2Inner.dispose();
      geom2Tip.dispose();
      geom3Outer.dispose();
      geom3Inner.dispose();
      particleGeom.dispose();

      mat1Outer.dispose();
      mat1Inner.dispose();
      mat2Outer.dispose();
      mat2Inner.dispose();
      mat3Outer.dispose();
      mat3Inner.dispose();
      particleMat.dispose();
      envTexture.dispose();

      renderer.dispose();
      if (canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div className="cinematic-arrow-comp" ref={mountRef} aria-hidden="true">
      {/* Precision Vector Typography Overlay matching 1817x473 coordinate space */}
      <svg
        viewBox="0 0 1817 473"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="cinematic-arrow-overlay"
      >
        <defs>
          <filter id="cinematicTaglineShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="#000000" floodOpacity="0.95" />
          </filter>
          <linearGradient id="taglineGleamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="48%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="52%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <clipPath id="cinematicTaglineClip">
            <text x="870" y="260" textAnchor="middle" className="stage-tagline">
              Each arm feeds the next, compounding growth
            </text>
          </clipPath>
        </defs>

        {/* Stage 1: GOOD / WE — Deep Navy with Icy-Blue Highlight */}
        <g className={`cinematic-text-s1 ${animStage >= 1 ? 'stage-active' : ''}`}>
          <text x="275" y="86" textAnchor="middle" className="stage-label stage-label-s1 stage-label-top">
            GOOD
          </text>
          <text x="275" y="445" textAnchor="middle" className="stage-label stage-label-s1 stage-label-bot">
            WE
          </text>
        </g>

        {/* Stage 2: TO / RISE — Deep Navy with Cyan Edge Glow */}
        <g className={`cinematic-text-s2 ${animStage >= 2 ? 'stage-active' : ''}`}>
          <text x="795" y="86" textAnchor="middle" className="stage-label stage-label-s2 stage-label-top">
            TO
          </text>
          <text x="795" y="445" textAnchor="middle" className="stage-label stage-label-s2 stage-label-bot">
            RISE
          </text>
        </g>

        {/* Stage 3: GREAT / TALENTS — Deep Navy with Electric-Blue Accent Rim Glow */}
        <g className={`cinematic-text-s3 ${animStage >= 3 ? 'stage-active' : ''} ${animStage === 5 ? 'climax-pulse' : ''}`}>
          <text x="1365" y="86" textAnchor="middle" className="stage-label stage-label-s3 stage-label-prominent">
            GREAT
          </text>
          <text x="1365" y="445" textAnchor="middle" className="stage-label stage-label-s3 stage-label-prominent">
            TALENTS
          </text>
        </g>

        {/* Central Signature Tagline: Bold Italic Yellow Centered across Arrow Bodies */}
        <text
          x="870"
          y="260"
          textAnchor="middle"
          className="stage-tagline"
          filter="url(#cinematicTaglineShadow)"
        >
          Each arm feeds the next, compounding growth
        </text>

        {/* Luminous Highlight Sweep across the tagline during climax */}
        <g clipPath="url(#cinematicTaglineClip)" pointerEvents="none">
          <rect x="0" y="180" width="350" height="120" fill="url(#taglineGleamGrad)" className="tagline-climax-gleam" />
        </g>
      </svg>
    </div>
  );
};

export default CinematicThreeArrow;
