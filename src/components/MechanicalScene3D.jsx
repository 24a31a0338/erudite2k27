import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Generates a procedural brushed-steel texture on an offscreen canvas
 * so metallic surfaces exhibit realistic micro-machined grain without external assets.
 */
function createBrushedMetalTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 1) {
    const shade = 110 + Math.floor(Math.random() * 36);
    ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade + 4})`;
    ctx.fillRect(0, y, size, 1);
  }

  for (let i = 0; i < 420; i += 1) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const w = 18 + Math.random() * 72;
    const alpha = 0.05 + Math.random() * 0.1;
    ctx.fillStyle = Math.random() > 0.5
      ? `rgba(255,255,255,${alpha})`
      : `rgba(15,20,30,${alpha})`;
    ctx.fillRect(x, y, w, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  return texture;
}

/**
 * Builds an industrial studio environment map using PMREMGenerator so
 * metallic gears and rings reflect crisp light strips without external HDRI downloads.
 */
function createStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x070a0f);

  const panelGeo = new THREE.PlaneGeometry(10, 4);
  const coolLightMat = new THREE.MeshBasicMaterial({ color: 0xdbeafe, side: THREE.DoubleSide });
  const cyanStripMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide });
  const steelWarmMat = new THREE.MeshBasicMaterial({ color: 0x64748b, side: THREE.DoubleSide });

  const topPanel = new THREE.Mesh(panelGeo, coolLightMat);
  topPanel.position.set(0, 8, 2);
  topPanel.rotation.x = Math.PI / 2.4;
  envScene.add(topPanel);

  const cyanPanel = new THREE.Mesh(new THREE.PlaneGeometry(12, 1.8), cyanStripMat);
  cyanPanel.position.set(9, 2, -2);
  cyanPanel.rotation.y = -Math.PI / 2.2;
  envScene.add(cyanPanel);

  const leftPanel = new THREE.Mesh(panelGeo, steelWarmMat);
  leftPanel.position.set(-9, -1, 3);
  leftPanel.rotation.y = Math.PI / 2.4;
  envScene.add(leftPanel);

  const envRT = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  panelGeo.dispose();
  coolLightMat.dispose();
  cyanStripMat.dispose();
  steelWarmMat.dispose();

  return envRT;
}

/**
 * Creates a procedural mechanical gear mesh with involute-inspired trapezoidal teeth,
 * inner bore hole, optional spoked cutouts, and hub bolt ring.
 */
function createGearMesh({
  teeth = 16,
  outerRadius = 2.0,
  toothDepth = 0.28,
  thickness = 0.36,
  boreRadius = 0.48,
  hasSpokes = true,
  material,
  accentMaterial,
  boltMaterial,
}) {
  const group = new THREE.Group();
  const rootRadius = outerRadius - toothDepth;
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i += 1) {
    const a0 = i * step;
    const a1 = a0 + step * 0.18;
    const a2 = a0 + step * 0.32;
    const a3 = a0 + step * 0.62;
    const a4 = a0 + step * 0.76;

    const p0x = Math.cos(a0) * rootRadius;
    const p0y = Math.sin(a0) * rootRadius;
    if (i === 0) {
      shape.moveTo(p0x, p0y);
    } else {
      shape.lineTo(p0x, p0y);
    }

    shape.lineTo(Math.cos(a1) * rootRadius, Math.sin(a1) * rootRadius);
    shape.lineTo(Math.cos(a2) * outerRadius, Math.sin(a2) * outerRadius);
    shape.lineTo(Math.cos(a3) * outerRadius, Math.sin(a3) * outerRadius);
    shape.lineTo(Math.cos(a4) * rootRadius, Math.sin(a4) * rootRadius);
  }
  shape.closePath();

  // Central shaft bore
  const bore = new THREE.Path();
  bore.absarc(0, 0, boreRadius, 0, Math.PI * 2, true);
  shape.holes.push(bore);

  // Weight-relief cutouts for larger gears
  if (hasSpokes && rootRadius > 1.25) {
    const cutoutCount = teeth >= 20 ? 6 : 5;
    const innerCutR = boreRadius + 0.28;
    const outerCutR = rootRadius - 0.32;
    if (outerCutR - innerCutR > 0.22) {
      const arcSpan = ((Math.PI * 2) / cutoutCount) * 0.56;
      for (let s = 0; s < cutoutCount; s += 1) {
        const startA = (s * Math.PI * 2) / cutoutCount;
        const endA = startA + arcSpan;
        const hole = new THREE.Path();
        hole.absarc(0, 0, outerCutR, startA, endA, false);
        hole.absarc(0, 0, innerCutR, endA, startA, true);
        hole.closePath();
        shape.holes.push(hole);
      }
    }
  }

  const gearGeo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.035,
    bevelSegments: 2,
    curveSegments: 24,
  });
  gearGeo.center();

  const gearBody = new THREE.Mesh(gearGeo, material);
  group.add(gearBody);

  // Precision hub collar
  const collarGeo = new THREE.TorusGeometry(boreRadius + 0.14, 0.055, 12, 32);
  const collar = new THREE.Mesh(collarGeo, accentMaterial);
  collar.position.z = thickness * 0.52;
  group.add(collar);

  // Radial hex bolts on gear hub
  const boltCount = 6;
  const boltGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.09, 6);
  boltGeo.rotateX(Math.PI / 2);
  const boltRingR = boreRadius + 0.16;
  for (let b = 0; b < boltCount; b += 1) {
    const angle = (b * Math.PI * 2) / boltCount;
    const bolt = new THREE.Mesh(boltGeo, boltMaterial);
    bolt.position.set(
      Math.cos(angle) * boltRingR,
      Math.sin(angle) * boltRingR,
      thickness * 0.54
    );
    group.add(bolt);
  }

  return group;
}

/**
 * Creates a precision machined ring with cyan calibration notches.
 */
function createTechRing({ radius = 2.6, tube = 0.07, ringMat, glowMat }) {
  const group = new THREE.Group();
  const mainGeo = new THREE.TorusGeometry(radius, tube, 14, 72);
  group.add(new THREE.Mesh(mainGeo, ringMat));

  const innerGeo = new THREE.TorusGeometry(radius - 0.16, tube * 0.35, 10, 64);
  group.add(new THREE.Mesh(innerGeo, glowMat));

  const tickGeo = new THREE.BoxGeometry(0.04, 0.16, 0.06);
  const tickCount = 12;
  for (let i = 0; i < tickCount; i += 1) {
    const a = (i * Math.PI * 2) / tickCount;
    const tick = new THREE.Mesh(tickGeo, i % 3 === 0 ? glowMat : ringMat);
    tick.position.set(Math.cos(a) * (radius + 0.12), Math.sin(a) * (radius + 0.12), 0);
    tick.rotation.z = a + Math.PI / 2;
    group.add(tick);
  }

  return group;
}

/**
 * Creates a beveled gunmetal structural plate with corner hex fasteners.
 */
function createMachinedPlate({ width = 3.2, height = 1.6, plateMat, boltMat }) {
  const group = new THREE.Group();
  const hw = width / 2;
  const hh = height / 2;
  const chamfer = 0.22;

  const shape = new THREE.Shape();
  shape.moveTo(-hw + chamfer, -hh);
  shape.lineTo(hw - chamfer, -hh);
  shape.lineTo(hw, -hh + chamfer);
  shape.lineTo(hw, hh - chamfer);
  shape.lineTo(hw - chamfer, hh);
  shape.lineTo(-hw + chamfer, hh);
  shape.lineTo(-hw, hh - chamfer);
  shape.lineTo(-hw, -hh + chamfer);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  geo.center();
  group.add(new THREE.Mesh(geo, plateMat));

  const boltGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.2, 6);
  boltGeo.rotateX(Math.PI / 2);
  const offsets = [
    [-hw + 0.24, -hh + 0.24],
    [hw - 0.24, -hh + 0.24],
    [hw - 0.24, hh - 0.24],
    [-hw + 0.24, hh - 0.24],
  ];
  offsets.forEach(([bx, by]) => {
    const bolt = new THREE.Mesh(boltGeo, boltMat);
    bolt.position.set(bx, by, 0.05);
    group.add(bolt);
  });

  return group;
}

function CssMechanicalFallback({ reducedMotion }) {
  return (
    <div
      className={`mechanical-fallback ${reducedMotion ? 'is-reduced' : ''}`}
      aria-hidden="true"
    >
      <div className="fallback-grid" />
      <svg className="fallback-gear fallback-gear-1" viewBox="0 0 100 100">
        <path
          d="M50 8l5 8 9-2 2 9 9 3-2 9 6 7-6 7 2 9-9 3-2 9-9-2-5 8-5-8-9 2-2-9-9-3 2-9-6-7 6-7-2-9 9-3 2-9 9 2z"
          fill="none"
          stroke="rgba(148,163,184,0.22)"
          strokeWidth="2.5"
        />
        <circle cx="50" cy="50" r="18" fill="none" stroke="rgba(56,189,248,0.22)" strokeWidth="2" />
      </svg>
      <svg className="fallback-gear fallback-gear-2" viewBox="0 0 100 100">
        <path
          d="M50 12l4 7 8-1 1 8 8 3-2 8 5 6-5 6 2 8-8 3-1 8-8-1-4 7-4-7-8 1-1-8-8-3 2-8-5-6 5-6-2-8 8-3 1-8 8 1z"
          fill="none"
          stroke="rgba(148,163,184,0.18)"
          strokeWidth="2.5"
        />
        <circle cx="50" cy="50" r="14" fill="none" stroke="rgba(148,163,184,0.2)" strokeWidth="2" />
      </svg>
    </div>
  );
}

export default function MechanicalScene3D() {
  const mountRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPref = () => setReducedMotion(motionQuery.matches);
    updateMotionPref();

    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    let scene;
    let camera;
    let envRT;
    let brushedTex;
    let animationFrameId = 0;
    let isDisposed = false;

    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') ||
        testCanvas.getContext('webgl') ||
        testCanvas.getContext('experimental-webgl');

      if (!gl) {
        setWebglFailed(true);
        return undefined;
      }

      const isMobile = window.innerWidth < 768;

      scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x090c12, 0.032);

      camera = new THREE.PerspectiveCamera(
        44,
        window.innerWidth / window.innerHeight,
        0.1,
        60
      );
      camera.position.set(0, 0, 12.5);

      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;

      container.appendChild(renderer.domElement);

      envRT = createStudioEnvironment(renderer);
      scene.environment = envRT.texture;

      brushedTex = createBrushedMetalTexture();

      // Materials: dark gunmetal, brushed steel, chrome, restrained cyan rim
      const gunmetalMat = new THREE.MeshStandardMaterial({
        color: 0x1e2633,
        metalness: 0.88,
        roughness: 0.36,
        bumpMap: brushedTex,
        bumpScale: 0.015,
        envMapIntensity: 1.1,
      });

      const brushedSteelMat = new THREE.MeshStandardMaterial({
        color: 0x64748b,
        metalness: 0.92,
        roughness: 0.28,
        bumpMap: brushedTex,
        bumpScale: 0.018,
        envMapIntensity: 1.25,
      });

      const chromeMat = new THREE.MeshStandardMaterial({
        color: 0xcbd5e1,
        metalness: 0.96,
        roughness: 0.16,
        envMapIntensity: 1.35,
      });

      const cyanAccentMat = new THREE.MeshStandardMaterial({
        color: 0x0ea5e9,
        emissive: 0x0284c7,
        emissiveIntensity: 0.55,
        metalness: 0.5,
        roughness: 0.25,
      });

      // Lighting
      const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.55);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xe2e8f0, 2.45);
      keyLight.position.set(6, 9, 10);
      scene.add(keyLight);

      const cyanRimLight = new THREE.PointLight(0x38bdf8, 11.0, 30, 1.35);
      cyanRimLight.position.set(7.5, -2.5, 4.5);
      scene.add(cyanRimLight);

      const steelFillLight = new THREE.PointLight(0x60a5fa, 5.8, 28, 1.45);
      steelFillLight.position.set(-8, 4.5, 3);
      scene.add(steelFillLight);

      // Assembly group pushed back and framed toward edges so center poster stays clean
      const worldGroup = new THREE.Group();
      scene.add(worldGroup);

      const animatedGears = [];

      const gearSpecs = isMobile
        ? [
            { x: -4.1, y: 3.1, z: -5.5, teeth: 20, r: 2.35, speed: 0.09, mat: gunmetalMat, tiltX: 0.18, tiltY: 0.25 },
            { x: 4.2, y: -2.4, z: -6.2, teeth: 16, r: 1.9, speed: -0.12, mat: brushedSteelMat, tiltX: -0.15, tiltY: -0.22 },
            { x: 3.4, y: 3.8, z: -8.5, teeth: 12, r: 1.3, speed: 0.16, mat: gunmetalMat, tiltX: 0.1, tiltY: -0.18 },
          ]
        : [
            // Left cluster (intermeshed drive + idler)
            { x: -6.8, y: 2.5, z: -4.8, teeth: 24, r: 2.85, speed: 0.08, mat: gunmetalMat, tiltX: 0.12, tiltY: 0.28 },
            { x: -4.2, y: -0.35, z: -5.2, teeth: 14, r: 1.68, speed: -0.137, mat: brushedSteelMat, tiltX: 0.12, tiltY: 0.28 },
            { x: -7.5, y: -3.6, z: -7.6, teeth: 18, r: 2.1, speed: 0.1, mat: gunmetalMat, tiltX: -0.14, tiltY: 0.2 },
            // Right cluster
            { x: 6.7, y: -1.6, z: -4.6, teeth: 22, r: 2.65, speed: -0.085, mat: gunmetalMat, tiltX: -0.12, tiltY: -0.26 },
            { x: 4.5, y: 1.25, z: -5.1, teeth: 12, r: 1.45, speed: 0.155, mat: brushedSteelMat, tiltX: -0.12, tiltY: -0.26 },
            { x: 7.4, y: 3.8, z: -8.4, teeth: 16, r: 1.95, speed: -0.11, mat: gunmetalMat, tiltX: 0.15, tiltY: -0.2 },
            // Deep background anchor gear
            { x: 0.6, y: -4.8, z: -10.5, teeth: 28, r: 3.2, speed: 0.055, mat: gunmetalMat, tiltX: 0.22, tiltY: 0.06 },
          ];

      gearSpecs.forEach((spec) => {
        const gear = createGearMesh({
          teeth: spec.teeth,
          outerRadius: spec.r,
          toothDepth: spec.r * 0.14,
          thickness: 0.34,
          boreRadius: spec.r * 0.22,
          hasSpokes: spec.r >= 1.6,
          material: spec.mat,
          accentMaterial: chromeMat,
          boltMaterial: chromeMat,
        });
        gear.position.set(spec.x, spec.y, spec.z);
        gear.rotation.set(spec.tiltX, spec.tiltY, Math.random() * Math.PI);
        worldGroup.add(gear);
        animatedGears.push({ mesh: gear, speed: spec.speed, baseZ: gear.rotation.z });
      });

      // Technical bearing rings
      const rings = [];
      const ringSpecs = isMobile
        ? [
            { x: -3.4, y: -3.2, z: -7.8, radius: 2.1, speed: -0.05, tiltX: 0.35, tiltY: 0.25 },
            { x: 3.6, y: 1.4, z: -9.2, radius: 2.5, speed: 0.04, tiltX: -0.28, tiltY: -0.3 },
          ]
        : [
            { x: -5.6, y: 1.4, z: -6.8, radius: 3.25, speed: -0.045, tiltX: 0.26, tiltY: 0.32 },
            { x: 5.8, y: -0.6, z: -7.2, radius: 3.1, speed: 0.05, tiltX: -0.22, tiltY: -0.32 },
            { x: 0, y: 4.3, z: -11.5, radius: 3.8, speed: 0.03, tiltX: 0.45, tiltY: 0.08 },
          ];

      ringSpecs.forEach((spec) => {
        const ring = createTechRing({
          radius: spec.radius,
          tube: 0.06,
          ringMat: brushedSteelMat,
          glowMat: cyanAccentMat,
        });
        ring.position.set(spec.x, spec.y, spec.z);
        ring.rotation.set(spec.tiltX, spec.tiltY, 0);
        worldGroup.add(ring);
        rings.push({ mesh: ring, speed: spec.speed });
      });

      // Structural machined plates (desktop only for clean mobile performance)
      const plates = [];
      if (!isMobile) {
        const plateSpecs = [
          { x: -8.2, y: -1.8, z: -9.5, w: 3.6, h: 1.8, rx: 0.14, ry: 0.38, rz: -0.18 },
          { x: 8.1, y: 2.1, z: -9.8, w: 3.4, h: 1.7, rx: -0.12, ry: -0.36, rz: 0.16 },
        ];
        plateSpecs.forEach((spec) => {
          const plate = createMachinedPlate({
            width: spec.w,
            height: spec.h,
            plateMat: gunmetalMat,
            boltMat: chromeMat,
          });
          plate.position.set(spec.x, spec.y, spec.z);
          plate.rotation.set(spec.rx, spec.ry, spec.rz);
          worldGroup.add(plate);
          plates.push({ mesh: plate, baseY: spec.y });
        });
      }

      // Pointer & scroll state for restrained parallax
      const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
      let scrollNorm = 0;

      const handlePointerMove = (e) => {
        if (motionQuery.matches || isMobile) return;
        pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
        pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      };

      const handleScroll = () => {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        scrollNorm = window.scrollY / maxScroll;
      };

      const handleResize = () => {
        if (!renderer || !camera) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      const handleContextLost = (e) => {
        e.preventDefault();
        setWebglFailed(true);
      };

      renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('scroll', handleScroll, { passive: true });
      window.addEventListener('resize', handleResize, { passive: true });

      const clock = new THREE.Clock();

      const renderOnce = () => {
        if (!renderer || !scene || !camera || isDisposed) return;
        renderer.render(scene, camera);
      };

      const animate = () => {
        if (isDisposed) return;

        const reduced = motionQuery.matches;
        const delta = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.elapsedTime;

        if (!reduced) {
          animatedGears.forEach((item) => {
            item.mesh.rotation.z += item.speed * delta;
          });
          rings.forEach((item) => {
            item.mesh.rotation.z += item.speed * delta;
          });
          plates.forEach((item, idx) => {
            item.mesh.position.y =
              item.baseY + Math.sin(elapsed * 0.45 + idx * 1.7) * 0.14;
          });

          // Smooth restrained parallax
          pointer.currentX += (pointer.targetX - pointer.currentX) * 0.04;
          pointer.currentY += (pointer.targetY - pointer.currentY) * 0.04;

          camera.position.x = pointer.currentX * 0.45;
          camera.position.y = -pointer.currentY * 0.32 - scrollNorm * 0.9;
          camera.lookAt(0, -scrollNorm * 0.55, -5);
        } else {
          camera.position.set(0, 0, 12.5);
          camera.lookAt(0, 0, -5);
        }

        renderOnce();

        if (!reduced) {
          animationFrameId = window.requestAnimationFrame(animate);
        }
      };

      const onMotionChange = () => {
        updateMotionPref();
        window.cancelAnimationFrame(animationFrameId);
        if (motionQuery.matches) {
          camera.position.set(0, 0, 12.5);
          camera.lookAt(0, 0, -5);
          renderOnce();
        } else {
          clock.getDelta();
          animationFrameId = window.requestAnimationFrame(animate);
        }
      };

      motionQuery.addEventListener('change', onMotionChange);

      // Initial render (static if reduced motion, animated otherwise)
      if (motionQuery.matches) {
        renderOnce();
      } else {
        animationFrameId = window.requestAnimationFrame(animate);
      }

      return () => {
        isDisposed = true;
        window.cancelAnimationFrame(animationFrameId);
        motionQuery.removeEventListener('change', onMotionChange);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleResize);
        if (renderer?.domElement) {
          renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
        scene.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) {
              obj.material.forEach((m) => m.dispose());
            } else {
              obj.material.dispose();
            }
          }
        });
        brushedTex?.dispose();
        envRT?.dispose();
        renderer?.dispose();
      };
    } catch {
      setWebglFailed(true);
      return undefined;
    }
  }, []);

  if (webglFailed) {
    return <CssMechanicalFallback reducedMotion={reducedMotion} />;
  }

  return (
    <div
      ref={mountRef}
      className="mechanical-canvas-layer"
      aria-hidden="true"
    />
  );
}
