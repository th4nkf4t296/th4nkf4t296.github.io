// Three.js r160+ studio centerpiece (Obsidian & Frosted Glass Core)
// Follows threejs-skills + ai-3d-animator pipeline: ACESFilmic, RoomEnvironment IBL, InstancedMesh, stateless pose(t)

const MOODS = {
  cyan: {
    bg: 0x06080f,
    fog: 0x06080f,
    key: 0x7dd3fc,
    rim: 0x3b82f6,
    accent: 0x38bdf8,
    fill: 0x94a3b8,
    coreEmissive: 0x082f49,
  },
  dusk: {
    bg: 0x0b0807,
    fog: 0x0b0807,
    key: 0xfbbf24,
    rim: 0xf97316,
    accent: 0xf59e0b,
    fill: 0xd6d3d1,
    coreEmissive: 0x451a03,
  },
};

function startFallback2D(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let w = 0, h = 0, scrollPct = 0;
  let mood = "cyan";
  const pts = Array.from({ length: 120 }, (_, i) => ({
    x: ((i * 73) % 100) / 100,
    y: ((i * 37) % 100) / 100,
    r: 0.8 + (i % 4) * 0.5,
  }));
  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollPct = max > 0 ? window.scrollY / max : 0;
  }, { passive: true });
  window.addEventListener("portfolio:mood", (e) => { mood = e.detail; });

  const draw = (t) => {
    ctx.clearRect(0, 0, w, h);
    const col = mood === "dusk" ? "251,191,36" : "56,189,248";
    pts.forEach((p) => {
      const py = ((p.y * h - scrollPct * 90) % h + h) % h;
      ctx.fillStyle = `rgba(${col},0.45)`;
      ctx.beginPath();
      ctx.arc(p.x * w, py, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    const cx = w * 0.72, cy = h * 0.48, rad = Math.min(w, h) * 0.19;
    const g = ctx.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad * 2.1);
    g.addColorStop(0, `rgba(${col},0.22)`);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, rad * 2.1, 0, Math.PI * 2);
    ctx.fill();
    requestAnimationFrame(draw);
  };
  draw(0);
}

async function init3D() {
  const canvas = document.getElementById("space-canvas");
  if (!canvas) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let THREE, RoomEnvironment;
  try {
    THREE = await import("three");
    ({ RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js"));
  } catch {
    return startFallback2D(canvas);
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return startFallback2D(canvas);
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const initialMood = document.documentElement.dataset.mood === "dusk" ? "dusk" : "cyan";
  const m = MOODS[initialMood];
  scene.fog = new THREE.FogExp2(m.fog, 0.055);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 60);
  camera.position.set(0, 0.4, 8.8);

  // Studio three-point + hemisphere light rig
  const hemi = new THREE.HemisphereLight(m.fill, 0x050810, 0.45);
  const keyLight = new THREE.DirectionalLight(m.key, 2.6);
  keyLight.position.set(5, 6, 5);
  const rimLight = new THREE.PointLight(m.rim, 18, 22, 1.5);
  rimLight.position.set(-5, -2.5, 4);
  const backLight = new THREE.DirectionalLight(m.accent, 1.4);
  backLight.position.set(-3, 4, -6);
  scene.add(hemi, keyLight, rimLight, backLight);

  // One iconic centerpiece: Obsidian & Frosted Glass Kinetic Sculpture
  const sculpture = new THREE.Group();
  scene.add(sculpture);

  // Core sculpted obsidian torus knot
  const coreGeo = new THREE.TorusKnotGeometry(1.18, 0.34, 160, 24, 2, 3);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b1120,
    metalness: 0.9,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    emissive: m.coreEmissive,
    emissiveIntensity: 0.55,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  sculpture.add(coreMesh);

  // Subtle faceted inner crystal core
  const innerGeo = new THREE.OctahedronGeometry(0.76, 0);
  const innerMat = new THREE.MeshStandardMaterial({
    color: m.accent,
    metalness: 0.3,
    roughness: 0.18,
    emissive: m.accent,
    emissiveIntensity: 0.65,
    wireframe: true,
    transparent: true,
    opacity: 0.5,
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  sculpture.add(innerMesh);

  // Frosted refractive outer orbital rings
  const ringMat = new THREE.MeshPhysicalMaterial({
    color: 0xe2e8f0,
    metalness: 0.1,
    roughness: 0.12,
    transmission: 0.72,
    thickness: 0.35,
    ior: 1.45,
    transparent: true,
    opacity: 0.78,
  });
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.032, 16, 120), ringMat);
  ringA.rotation.x = Math.PI * 0.42;
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.58, 0.02, 12, 120), ringMat);
  ringB.rotation.set(Math.PI * 0.25, Math.PI * 0.3, 0);
  sculpture.add(ringA, ringB);

  // Glowing orbiting satellite spheres
  const satMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: m.key,
    emissiveIntensity: 2.2,
    roughness: 0.1,
  });
  const sat1 = new THREE.Mesh(new THREE.SphereGeometry(0.09, 20, 20), satMat);
  const sat2 = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 16), satMat);
  sculpture.add(sat1, sat2);

  // Instanced spatial shards (1 draw call for 140 particles -> locked 60fps)
  const COUNT = 140;
  const shardGeo = new THREE.OctahedronGeometry(0.055, 0);
  const shardMat = new THREE.MeshStandardMaterial({
    color: m.key,
    emissive: m.accent,
    emissiveIntensity: 0.7,
    roughness: 0.25,
    metalness: 0.6,
  });
  const shards = new THREE.InstancedMesh(shardGeo, shardMat, COUNT);
  const dummy = new THREE.Object3D();
  const seeds = Array.from({ length: COUNT }, (_, i) => {
    const a = (i * 2.39996) % (Math.PI * 2);
    const r = 3.2 + ((i * 19) % 100) / 14;
    const y = (((i * 37) % 100) / 100 - 0.5) * 9.5;
    return { a, r, y, s: 0.5 + (i % 5) * 0.25, sp: 0.12 + (i % 7) * 0.03 };
  });
  scene.add(shards);

  // Smooth interactive state
  let mx = 0, my = 0, tx = 0, ty = 0;
  let scrollPct = 0, smoothScroll = 0;
  let dragYaw = 0, isDragging = false, lastX = 0;

  window.addEventListener("pointermove", (e) => {
    tx = (e.clientX / window.innerWidth - 0.5) * 2;
    ty = (e.clientY / window.innerHeight - 0.5) * 2;
    if (isDragging) {
      dragYaw += (e.clientX - lastX) * 0.008;
      lastX = e.clientX;
    }
  }, { passive: true });
  window.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button, dialog, input, nav")) return;
    isDragging = true;
    lastX = e.clientX;
  });
  window.addEventListener("pointerup", () => { isDragging = false; });

  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollPct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  }, { passive: true });

  window.addEventListener("portfolio:mood", (e) => {
    const next = MOODS[e.detail] || MOODS.cyan;
    scene.fog.color.setHex(next.fog);
    keyLight.color.setHex(next.key);
    rimLight.color.setHex(next.rim);
    backLight.color.setHex(next.accent);
    hemi.color.setHex(next.fill);
    coreMat.emissive.setHex(next.coreEmissive);
    innerMat.color.setHex(next.accent);
    innerMat.emissive.setHex(next.accent);
    satMat.emissive.setHex(next.key);
    shardMat.color.setHex(next.key);
    shardMat.emissive.setHex(next.accent);
  });

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight, false);
  }
  window.addEventListener("resize", onResize);

  const pose = (sec) => {
    mx += (tx - mx) * 0.05;
    my += (ty - my) * 0.05;
    smoothScroll += (scrollPct - smoothScroll) * 0.07;

    const isWide = window.innerWidth >= 900;
    const baseOffsetX = isWide ? 2.45 : 0;
    // Camera moves gently through space across scroll without locking scrolling
    sculpture.position.x = baseOffsetX * (1 - smoothScroll * 1.45) + Math.sin(smoothScroll * Math.PI * 2) * 0.65;
    sculpture.position.y = Math.sin(sec * 0.65) * 0.16 - smoothScroll * 0.45;
    const s = isWide ? 1 - smoothScroll * 0.22 : 0.72;
    sculpture.scale.setScalar(s);

    coreMesh.rotation.x = sec * 0.18 + my * 0.28 + smoothScroll * Math.PI * 0.8;
    coreMesh.rotation.y = sec * 0.24 + mx * 0.35 + dragYaw + smoothScroll * Math.PI * 1.4;
    innerMesh.rotation.x = -sec * 0.32;
    innerMesh.rotation.y = -sec * 0.28 + dragYaw;

    ringA.rotation.z = sec * 0.14 + smoothScroll * 1.8;
    ringB.rotation.z = -sec * 0.11 - smoothScroll * 1.2;

    sat1.position.set(Math.cos(sec * 0.65) * 2.15, Math.sin(sec * 0.65) * 0.62, Math.sin(sec * 0.65) * 1.8);
    sat2.position.set(Math.cos(-sec * 0.48 + 2) * 2.58, Math.sin(-sec * 0.48 + 2) * 1.35, Math.sin(-sec * 0.48 + 2) * 1.4);

    for (let i = 0; i < COUNT; i++) {
      const sd = seeds[i];
      const ang = sd.a + sec * sd.sp * 0.25 + smoothScroll * 0.9;
      dummy.position.set(Math.cos(ang) * sd.r, sd.y + Math.sin(sec * 0.5 + i) * 0.2, Math.sin(ang) * sd.r - 1.5);
      dummy.rotation.set(sec * 0.4 + i, sec * 0.3 + i, 0);
      dummy.scale.setScalar(sd.s);
      dummy.updateMatrix();
      shards.setMatrixAt(i, dummy.matrix);
    }
    shards.instanceMatrix.needsUpdate = true;

    camera.position.x = mx * 0.42;
    camera.position.y = 0.35 - my * 0.28;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  };

  if (reduced) {
    pose(1.2);
    window.addEventListener("scroll", () => pose(1.2), { passive: true });
    window.addEventListener("portfolio:mood", () => pose(1.2));
  } else {
    const start = performance.now();
    const tick = (now) => {
      pose((now - start) * 0.001);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}

init3D();
