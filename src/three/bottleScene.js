import * as THREE from 'three';

/**
 * Creates a procedural industrial HYDRAFORM hydration bottle assembly
 * with separate cap, seal, outer shell, cutaway half, diffuser, and fluid column.
 */
function buildBottleAssembly() {
  const root = new THREE.Group();

  // Materials
  const brushedAluminum = new THREE.MeshStandardMaterial({
    color: 0xd9dde3,
    metalness: 0.82,
    roughness: 0.26
  });

  const cutawayShellMat = new THREE.MeshStandardMaterial({
    color: 0xd2d7de,
    metalness: 0.8,
    roughness: 0.28,
    transparent: true,
    opacity: 1
  });

  const matteGraphite = new THREE.MeshStandardMaterial({
    color: 0x20242c,
    metalness: 0.35,
    roughness: 0.62
  });

  const sealBlue = new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    metalness: 0.1,
    roughness: 0.35
  });

  const fluidMat = new THREE.MeshPhysicalMaterial({
    color: 0x60a5fa,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.18,
    metalness: 0.05,
    roughness: 0.12,
    transmission: 0.45,
    transparent: true,
    opacity: 0.86
  });

  const innerWallMat = new THREE.MeshStandardMaterial({
    color: 0x9aa3b2,
    metalness: 0.72,
    roughness: 0.32,
    side: THREE.DoubleSide
  });

  // 1. Base & Back Half Shell (stays anchored)
  const shellGroup = new THREE.Group();
  const backShellGeo = new THREE.CylinderGeometry(0.62, 0.62, 2.55, 48, 1, false, Math.PI * 0.5, Math.PI);
  const backShell = new THREE.Mesh(backShellGeo, brushedAluminum);
  shellGroup.add(backShell);

  // Tapered shoulder (back)
  const shoulderBackGeo = new THREE.CylinderGeometry(0.42, 0.62, 0.38, 48, 1, false, Math.PI * 0.5, Math.PI);
  const shoulderBack = new THREE.Mesh(shoulderBackGeo, brushedAluminum);
  shoulderBack.position.y = 1.465;
  shellGroup.add(shoulderBack);

  // Bottom cap
  const bottomDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.58, 0.16, 48), matteGraphite);
  bottomDisc.position.y = -1.34;
  shellGroup.add(bottomDisc);

  // 2. Front Cutaway Shell (slides open in cutaway mode)
  const cutawayGroup = new THREE.Group();
  const frontShellGeo = new THREE.CylinderGeometry(0.625, 0.625, 2.55, 48, 1, false, -Math.PI * 0.5, Math.PI);
  const frontShell = new THREE.Mesh(frontShellGeo, cutawayShellMat);
  cutawayGroup.add(frontShell);

  const shoulderFrontGeo = new THREE.CylinderGeometry(0.425, 0.625, 0.38, 48, 1, false, -Math.PI * 0.5, Math.PI);
  const shoulderFront = new THREE.Mesh(shoulderFrontGeo, cutawayShellMat);
  shoulderFront.position.y = 1.465;
  cutawayGroup.add(shoulderFront);

  // Tactile grip band on front + back
  const gripBand = new THREE.Mesh(new THREE.CylinderGeometry(0.632, 0.632, 0.52, 48, 1, true), matteGraphite);
  gripBand.position.y = -0.35;
  cutawayGroup.add(gripBand);

  // 3. Inner Vacuum Chamber & Isotonic Fluid Column
  const fluidGroup = new THREE.Group();
  const innerLiner = new THREE.Mesh(new THREE.CylinderGeometry(0.51, 0.51, 2.35, 40, 1, true), innerWallMat);
  fluidGroup.add(innerLiner);

  const fluidCore = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 2.1, 40), fluidMat);
  fluidCore.position.y = -0.08;
  fluidGroup.add(fluidCore);

  // Micro-diffuser helical ring inside upper fluid
  const diffuserGroup = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.028, 16, 40), brushedAluminum);
    ring.rotation.x = Math.PI / 2 + (i - 1) * 0.22;
    ring.position.y = 0.78 + i * 0.14;
    diffuserGroup.add(ring);
  }

  // 4. Silicone Seal Ring
  const sealGroup = new THREE.Group();
  const sealRing = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.036, 16, 48), sealBlue);
  sealRing.rotation.x = Math.PI / 2;
  sealRing.position.y = 1.68;
  sealGroup.add(sealRing);

  // 5. Knurled Cap Assembly
  const capGroup = new THREE.Group();
  const capMain = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.46, 48), matteGraphite);
  capMain.position.y = 1.92;
  capGroup.add(capMain);

  // Subtle knurling ridges around cap
  for (let i = 0; i < 24; i++) {
    const angle = (i / 24) * Math.PI * 2;
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.34, 0.022), matteGraphite);
    ridge.position.set(Math.cos(angle) * 0.44, 1.92, Math.sin(angle) * 0.44);
    ridge.rotation.y = -angle;
    capGroup.add(ridge);
  }

  const spoutCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 0.16, 36), brushedAluminum);
  spoutCollar.position.y = 2.22;
  capGroup.add(spoutCollar);

  root.add(shellGroup, cutawayGroup, fluidGroup, diffuserGroup, sealGroup, capGroup);

  return {
    root,
    parts: {
      shellGroup,
      cutawayGroup,
      cutawayShellMat,
      fluidGroup,
      diffuserGroup,
      sealGroup,
      capGroup
    }
  };
}

/**
 * Mounts an interactive Three.js studio scene onto a canvas element.
 */
export function createBottleScene(canvas, { mode = 'hero', onFallback } = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch {
    onFallback?.();
    return null;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0.45, mode === 'cutaway' ? 7.4 : 6.4);

  // Studio 3-point lighting
  const ambient = new THREE.AmbientLight(0xffffff, 1.15);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(4, 6, 5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x93c5fd, 1.45);
  rimLight.position.set(-5, 3, -4);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0xe2e8f0, 0.9);
  fillLight.position.set(0, -4, 4);
  scene.add(fillLight);

  const assembly = buildBottleAssembly();
  assembly.root.position.y = -0.35;
  scene.add(assembly.root);

  // Soft studio contact shadow disc
  const shadowGeo = new THREE.CircleGeometry(1.1, 48);
  const shadowMat = new THREE.MeshBasicMaterial({
    color: 0x16181d,
    transparent: true,
    opacity: 0.1
  });
  const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = -1.85;
  scene.add(shadowDisc);

  let width = 1;
  let height = 1;
  let scrollProgress = 0;
  let targetProgress = 0;
  let reducedMotion = false;
  let rafId = null;
  let disposed = false;
  const clock = new THREE.Clock();

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    width = rect.width;
    height = rect.height;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();

  function applyCutawayState(p) {
    const { cutawayGroup, cutawayShellMat, capGroup, sealGroup, diffuserGroup, fluidGroup } =
      assembly.parts;

    // 0..0.30: Cap & seal lift
    const capT = THREE.MathUtils.clamp(p / 0.3, 0, 1);
    capGroup.position.y = capT * 0.72;
    capGroup.rotation.y = capT * 0.65;
    sealGroup.position.y = capT * 0.34;

    // 0.25..0.65: Front shell slides out and becomes translucent
    const shellT = THREE.MathUtils.clamp((p - 0.22) / 0.42, 0, 1);
    cutawayGroup.position.x = shellT * 1.35;
    cutawayGroup.position.z = shellT * 0.45;
    cutawayShellMat.opacity = 1 - shellT * 0.68;

    // 0.50..0.90: Diffuser & fluid highlight lift
    const coreT = THREE.MathUtils.clamp((p - 0.48) / 0.42, 0, 1);
    diffuserGroup.position.y = coreT * 0.28;
    fluidGroup.position.x = -coreT * 0.18;

    // Camera & root framing
    assembly.root.rotation.y = -0.35 + p * 0.95;
    assembly.root.rotation.x = 0.08 * Math.sin(p * Math.PI);
  }

  function renderFrame() {
    if (disposed) return;
    const elapsed = clock.getElapsedTime();

    // Smoothly interpolate scroll progress
    const lerpFactor = reducedMotion ? 1 : 0.12;
    scrollProgress += (targetProgress - scrollProgress) * lerpFactor;

    if (mode === 'hero') {
      const idleSpin = reducedMotion ? 0 : elapsed * 0.22;
      const idleFloat = reducedMotion ? 0 : Math.sin(elapsed * 1.4) * 0.04;
      assembly.root.rotation.y = idleSpin + scrollProgress * 1.4;
      assembly.root.rotation.x = scrollProgress * 0.18;
      assembly.root.position.y = -0.35 + idleFloat;
    } else {
      applyCutawayState(scrollProgress);
    }

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(renderFrame);
  }

  rafId = requestAnimationFrame(renderFrame);

  return {
    setProgress(p) {
      targetProgress = THREE.MathUtils.clamp(p, 0, 1);
    },
    setReducedMotion(flag) {
      reducedMotion = Boolean(flag);
    },
    dispose() {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.dispose();
    }
  };
}
