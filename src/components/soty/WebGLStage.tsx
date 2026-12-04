import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useScrollDirector } from './ScrollDirector';

export type WebGLStageMode = 'home' | 'subpage';

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uPixelRatio;

  attribute float aScale;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.35 + pos.x * 0.8) * 0.12;
    pos.x += cos(uTime * 0.28 + pos.z * 0.7) * 0.1;
    pos.z += (uScroll - 0.5) * 2.2;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * uPixelRatio * (26.0 / max(1.0, -mvPosition.z));
    vAlpha = smoothstep(14.0, 3.0, -mvPosition.z) * 0.6;
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float soft = smoothstep(0.5, 0.05, dist);
    gl_FragColor = vec4(uColor, soft * vAlpha);
  }
`;

function createHShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.72, -1.0);
  s.lineTo(-0.36, -1.0);
  s.lineTo(-0.36, -0.15);
  s.lineTo(0.36, -0.15);
  s.lineTo(0.36, -1.0);
  s.lineTo(0.72, -1.0);
  s.lineTo(0.72, 1.0);
  s.lineTo(0.36, 1.0);
  s.lineTo(0.36, 0.19);
  s.lineTo(-0.36, 0.19);
  s.lineTo(-0.36, 1.0);
  s.lineTo(-0.72, 1.0);
  s.closePath();
  return s;
}

function createPShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.7, -1.0);
  s.lineTo(-0.34, -1.0);
  s.lineTo(-0.34, -0.18);
  s.lineTo(0.12, -0.18);
  s.absarc(0.12, 0.41, 0.59, -Math.PI / 2, Math.PI / 2, false);
  s.lineTo(-0.7, 1.0);
  s.closePath();

  const hole = new THREE.Path();
  hole.moveTo(-0.34, 0.67);
  hole.lineTo(0.12, 0.67);
  hole.absarc(0.12, 0.41, 0.26, Math.PI / 2, -Math.PI / 2, true);
  hole.lineTo(-0.34, 0.15);
  hole.closePath();
  s.holes.push(hole);

  return s;
}

interface ChapterPose {
  at: number;
  x: number;
  y: number;
  z: number;
  scale: number;
  presence: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  rimA: [number, number, number];
  rimB: [number, number, number];
}

const CHAPTER_POSES: readonly ChapterPose[] = [
  {
    // Act 1: Hero — Right 3/4 centerpiece, 100% pure studio chrome
    at: 0.0,
    x: 1.72,
    y: 0.04,
    z: 0.12,
    scale: 0.92,
    presence: 1.0,
    rotX: 0.08,
    rotY: -0.34,
    rotZ: 0.0,
    rimA: [0.96, 0.97, 1.0],
    rimB: [0.68, 0.71, 0.76],
  },
  {
    // Act 2: Featured Projects — Deep calm obsidian backdrop behind Monolith cards
    at: 0.26,
    x: 0.0,
    y: 0.05,
    z: -3.4,
    scale: 0.72,
    presence: 0.22,
    rotX: 0.12,
    rotY: 1.85,
    rotZ: -0.05,
    rimA: [0.95, 0.96, 0.98],
    rimB: [0.66, 0.68, 0.72],
  },
  {
    // Act 3: Live Side Projects — Recedes left behind Open Hairline Ledger
    at: 0.52,
    x: -2.2,
    y: 0.14,
    z: -3.0,
    scale: 0.68,
    presence: 0.22,
    rotX: -0.06,
    rotY: 0.52,
    rotZ: 0.04,
    rimA: [0.92, 0.93, 0.96],
    rimB: [0.62, 0.65, 0.7],
  },
  {
    // Act 4: Core Tech Stack — Crisp architectural steel angle
    at: 0.78,
    x: 1.55,
    y: 0.08,
    z: -0.45,
    scale: 0.86,
    presence: 0.76,
    rotX: -0.1,
    rotY: -0.46,
    rotZ: 0.05,
    rimA: [0.96, 0.97, 1.0],
    rimB: [0.7, 0.72, 0.76],
  },
  {
    // Act 5: Finale — Calm silver silhouette behind Curtain Reveal CTA
    at: 1.0,
    x: 0.0,
    y: -0.02,
    z: -1.6,
    scale: 0.84,
    presence: 0.36,
    rotX: 0.04,
    rotY: 0.0,
    rotZ: 0.0,
    rimA: [0.96, 0.96, 0.98],
    rimB: [0.72, 0.74, 0.78],
  },
];

const SUBPAGE_POSE: Omit<ChapterPose, 'at'> = {
  x: 0.45,
  y: 0.0,
  z: -3.4,
  scale: 0.72,
  presence: 0.16,
  rotX: 0.06,
  rotY: -0.25,
  rotZ: 0.0,
  rimA: [0.94, 0.95, 0.98],
  rimB: [0.64, 0.67, 0.72],
};

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function samplePose(progress: number) {
  const clamped = Math.max(0, Math.min(1, progress));
  let start = CHAPTER_POSES[0];
  let end = CHAPTER_POSES[CHAPTER_POSES.length - 1];

  for (let i = 0; i < CHAPTER_POSES.length - 1; i++) {
    if (clamped >= CHAPTER_POSES[i].at && clamped <= CHAPTER_POSES[i + 1].at) {
      start = CHAPTER_POSES[i];
      end = CHAPTER_POSES[i + 1];
      break;
    }
  }

  const span = Math.max(0.0001, end.at - start.at);
  const rawT = Math.max(0, Math.min(1, (clamped - start.at) / span));
  const t = rawT * rawT * (3 - 2 * rawT);

  return {
    x: lerp(start.x, end.x, t),
    y: lerp(start.y, end.y, t),
    z: lerp(start.z, end.z, t),
    scale: lerp(start.scale, end.scale, t),
    presence: lerp(start.presence, end.presence, t),
    rotX: lerp(start.rotX, end.rotX, t),
    rotY: lerp(start.rotY, end.rotY, t),
    rotZ: lerp(start.rotZ, end.rotZ, t),
    rimA: [
      lerp(start.rimA[0], end.rimA[0], t),
      lerp(start.rimA[1], end.rimA[1], t),
      lerp(start.rimA[2], end.rimA[2], t),
    ] as [number, number, number],
    rimB: [
      lerp(start.rimB[0], end.rimB[0], t),
      lerp(start.rimB[1], end.rimB[1], t),
      lerp(start.rimB[2], end.rimB[2], t),
    ] as [number, number, number],
  };
}

export function WebGLStage({ mode }: { mode: WebGLStageMode }) {
  const { scrollProgress, scrollVelocity, hoverBoost, isReducedMotion } =
    useScrollDirector();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<WebGLStageMode>(mode);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    if (isReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      const frame = requestAnimationFrame(() => setFallback(true));
      return () => cancelAnimationFrame(frame);
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      50,
    );
    camera.position.set(0, 0, 6.2);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    const isInitialLight = document.documentElement.dataset.theme === 'light';

    const ambientLight = new THREE.AmbientLight(
      0xffffff,
      isInitialLight ? 0.85 : 0.35,
    );
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(
      0xffffff,
      isInitialLight ? 2.4 : 2.1,
    );
    keyLight.position.set(3.6, 4.8, 5.5);
    scene.add(keyLight);

    const rimLightA = new THREE.PointLight(0xf4f6fa, 24, 16, 1.5);
    rimLightA.position.set(-3.4, 2.4, 2.8);
    scene.add(rimLightA);

    const rimLightB = new THREE.PointLight(0xb2b6c2, 20, 16, 1.5);
    rimLightB.position.set(3.8, -2.2, 2.4);
    scene.add(rimLightB);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const monogramGroup = new THREE.Group();
    rootGroup.add(monogramGroup);

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.075,
      bevelSize: 0.055,
      bevelSegments: 8,
      curveSegments: 32,
    };

    const geoH = new THREE.ExtrudeGeometry(createHShape(), extrudeSettings);
    geoH.center();

    const geoP = new THREE.ExtrudeGeometry(createPShape(), extrudeSettings);
    geoP.center();

    const chromeMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(isInitialLight ? 0xe6e7ec : 0xd9dce3),
      metalness: 0.98,
      roughness: 0.12,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
      iridescence: 0.12,
      iridescenceIOR: 1.32,
      iridescenceThicknessRange: [120, 260],
      envMapIntensity: isInitialLight ? 1.5 : 1.32,
    });

    const meshH = new THREE.Mesh(geoH, chromeMaterial);
    meshH.position.set(-0.88, 0, 0.06);
    monogramGroup.add(meshH);

    const meshP = new THREE.Mesh(geoP, chromeMaterial);
    meshP.position.set(0.88, 0, -0.06);
    monogramGroup.add(meshP);

    const ringGeo = new THREE.TorusGeometry(2.38, 0.011, 16, 128);
    const ringMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xd4d6dc),
      metalness: 0.95,
      roughness: 0.2,
      transparent: true,
      opacity: isInitialLight ? 0.34 : 0.42,
      emissive: new THREE.Color(0x8a8d96),
      emissiveIntensity: 0.2,
    });
    const orbitalRing = new THREE.Mesh(ringGeo, ringMat);
    orbitalRing.rotation.x = Math.PI * 0.42;
    orbitalRing.rotation.y = Math.PI * 0.12;
    rootGroup.add(orbitalRing);

    const particleCount = 700;
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      const u = ((i * 0.61803398875) % 1) * 2 - 1;
      const theta = i * 2.39996322973;
      const radius = 3.4 + ((i * 17) % 100) * 0.062;
      const sqrtOneMinusU2 = Math.sqrt(Math.max(0, 1 - u * u));
      positions[i * 3] = radius * sqrtOneMinusU2 * Math.cos(theta) * 1.45;
      positions[i * 3 + 1] = radius * u * 1.15;
      positions[i * 3 + 2] = radius * sqrtOneMinusU2 * Math.sin(theta) - 2.4;
      scales[i] = 0.6 + ((i * 31) % 10) * 0.18;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));

    const particleUniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPixelRatio: { value: dpr },
      uColor: { value: new THREE.Color(isInitialLight ? 0x3a3b40 : 0xc8cad0) },
    };

    const particleMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      uniforms: particleUniforms,
      transparent: true,
      depthWrite: false,
      blending: isInitialLight ? THREE.NormalBlending : THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const targetMouse = { x: 0, y: 0 };
    const smoothMouse = { x: 0, y: 0 };
    let targetLightMode = isInitialLight ? 1 : 0;
    let lightMode = targetLightMode;
    let smoothHover = 0;
    let smoothPresence = modeRef.current === 'home' ? 1 : SUBPAGE_POSE.presence;
    let elapsed = 0;
    let paused = document.hidden;
    let rafId = 0;
    let lastTime = performance.now();

    const darkChromeColor = new THREE.Color(0xd9dce3);
    const lightChromeColor = new THREE.Color(0xe6e7ec);

    const handlePointerMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      targetMouse.y = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    };

    const handleResize = () => {
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(nextDpr);
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
      camera.updateProjectionMatrix();
      particleUniforms.uPixelRatio.value = nextDpr;
    };

    const handleVisibility = () => {
      paused = document.hidden;
      if (!paused) lastTime = performance.now();
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setFallback(true);
    };

    const themeObserver = new MutationObserver(() => {
      targetLightMode =
        document.documentElement.dataset.theme === 'light' ? 1 : 0;
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    canvas.addEventListener('webglcontextlost', handleContextLost);

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (paused) return;

      const dt = Math.min(0.05, (now - lastTime) * 0.001);
      lastTime = now;
      elapsed += dt;

      const isHome = modeRef.current === 'home';
      const progress = scrollProgress.get();
      const velocity = scrollVelocity.get();
      const pose = isHome ? samplePose(progress) : SUBPAGE_POSE;
      const isMobile = window.innerWidth < 768;

      const follow = Math.min(1, dt * 6);
      smoothMouse.x += (targetMouse.x - smoothMouse.x) * follow;
      smoothMouse.y += (targetMouse.y - smoothMouse.y) * follow;
      smoothHover += (hoverBoost.get() - smoothHover) * Math.min(1, dt * 7);

      const mobileScrollFade = Math.min(1, progress / 0.14);
      const effectivePresence = isHome
        ? isMobile
          ? lerp(1.0, Math.min(pose.presence, 0.26), mobileScrollFade)
          : pose.presence
        : SUBPAGE_POSE.presence;

      smoothPresence += (effectivePresence - smoothPresence) * follow;
      lightMode += (targetLightMode - lightMode) * follow;

      const dimFactor = lerp(0.42, 1.0, smoothPresence);
      chromeMaterial.color.copy(darkChromeColor).lerp(lightChromeColor, lightMode);
      chromeMaterial.envMapIntensity = lerp(1.38, 1.65, lightMode) * dimFactor;
      ambientLight.intensity = lerp(0.35, 0.9, lightMode) * dimFactor;
      keyLight.intensity = lerp(2.1, 2.4, lightMode) * dimFactor;

      rimLightA.color.setRGB(pose.rimA[0], pose.rimA[1], pose.rimA[2]);
      rimLightB.color.setRGB(pose.rimB[0], pose.rimB[1], pose.rimB[2]);
      rimLightA.intensity = lerp(28, 16, lightMode) * dimFactor;
      rimLightB.intensity = lerp(24, 14, lightMode) * dimFactor;

      canvas.style.opacity = lerp(0.22, 1.0, smoothPresence).toFixed(3);

      const floatY = Math.sin(elapsed * 1.15) * (isMobile ? 0.045 : 0.08);
      const mobileHeroY = isHome ? lerp(1.42, 0.0, mobileScrollFade) : 0.0;
      const targetX = isMobile
        ? smoothMouse.x * 0.08
        : pose.x + smoothMouse.x * (isHome ? 0.25 : 0.15);
      const targetY = isMobile
        ? mobileHeroY + floatY
        : pose.y + floatY + smoothMouse.y * (isHome ? 0.18 : 0.1);
      const targetZ = isMobile ? pose.z - 2.35 : pose.z;
      const targetScale = isMobile ? pose.scale * 0.5 : pose.scale;

      rootGroup.position.x += (targetX - rootGroup.position.x) * follow;
      rootGroup.position.y += (targetY - rootGroup.position.y) * follow;
      rootGroup.position.z += (targetZ - rootGroup.position.z) * follow;
      const nextScale =
        rootGroup.scale.x + (targetScale - rootGroup.scale.x) * follow;
      rootGroup.scale.setScalar(nextScale);

      const targetRotX =
        pose.rotX - smoothMouse.y * 0.24 + Math.cos(elapsed * 0.85) * 0.035;
      const targetRotY =
        pose.rotY +
        smoothMouse.x * 0.34 +
        Math.sin(elapsed * 0.65) * 0.1 +
        (isHome ? velocity * 0.008 : progress * 0.45);
      const targetRotZ = pose.rotZ - smoothMouse.x * 0.06;

      monogramGroup.rotation.x += (targetRotX - monogramGroup.rotation.x) * follow;
      monogramGroup.rotation.y += (targetRotY - monogramGroup.rotation.y) * follow;
      monogramGroup.rotation.z += (targetRotZ - monogramGroup.rotation.z) * follow;

      const split = smoothHover * 0.18 + Math.min(Math.abs(velocity) * 0.004, 0.12);
      meshH.position.x = -0.88 - split * 0.45;
      meshH.position.z = 0.06 + split;
      meshH.rotation.y = split * 0.28;

      meshP.position.x = 0.88 + split * 0.45;
      meshP.position.z = -0.06 - split;
      meshP.rotation.y = -split * 0.28;

      orbitalRing.rotation.z += dt * (0.2 + Math.abs(velocity) * 0.015);
      orbitalRing.rotation.x = Math.PI * 0.42 + smoothMouse.y * 0.22;
      orbitalRing.rotation.y =
        Math.PI * 0.12 + smoothMouse.x * 0.28 + progress * 1.1;
      ringMat.color.setRGB(pose.rimA[0], pose.rimA[1], pose.rimA[2]);
      ringMat.emissive.setRGB(pose.rimB[0], pose.rimB[1], pose.rimB[2]);
      ringMat.opacity = lerp(0.46, 0.34, lightMode);

      particleUniforms.uTime.value = elapsed;
      particleUniforms.uScroll.value = progress;
      particleUniforms.uColor.value.setRGB(
        lerp(pose.rimA[0], pose.rimA[0] * 0.65, lightMode),
        lerp(pose.rimA[1], pose.rimA[1] * 0.65, lightMode),
        lerp(pose.rimA[2], pose.rimA[2] * 0.65, lightMode),
      );
      particleMat.blending =
        lightMode > 0.5 ? THREE.NormalBlending : THREE.AdditiveBlending;

      particles.rotation.y = smoothMouse.x * 0.1 + progress * 0.4;
      particles.rotation.x = smoothMouse.y * 0.06;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      geoH.dispose();
      geoP.dispose();
      chromeMaterial.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      envRT.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
    };
  }, [hoverBoost, isReducedMotion, scrollProgress, scrollVelocity]);

  if (fallback || isReducedMotion) {
    return (
      <div className="webgl-fallback" aria-hidden="true">
        <div className="fallback-orb fallback-orb-1" />
        <div className="fallback-orb fallback-orb-2" />
      </div>
    );
  }

  return (
    <div className="webgl-stage" aria-hidden="true">
      <canvas ref={canvasRef} className="webgl-canvas" />
    </div>
  );
}
