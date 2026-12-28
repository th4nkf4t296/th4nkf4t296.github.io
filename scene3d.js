// Three.js r160+ Liquid-Prism Centerpiece + Aurora Dome + Selective Bloom
// Pipeline: threejs-postprocessing (EffectComposer/UnrealBloomPass/OutputPass),
//           threejs-materials (custom GLSL Fresnel iridescence),
//           ai-3d-animator (stateless pose(t), eased mood lerp, spring drag inertia).

const MOODS = {
  aurora: {
    bg: 0x050712,
    colA: 0x22d3ee,
    colB: 0x818cf8,
    colC: 0xf472b6,
    coreBase: 0x070d20,
  },
  solaris: {
    bg: 0x0a0608,
    colA: 0xfbbf24,
    colB: 0xfb7185,
    colC: 0xc084fc,
    coreBase: 0x180b10,
  },
  emerald: {
    bg: 0x030c0b,
    colA: 0x34d399,
    colB: 0x22d3ee,
    colC: 0xa7f3d0,
    coreBase: 0x051916,
  },
};

function hexToRgb(hex) {
  return [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255];
}

function rgba(hex, a) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}

// Upgraded multi-stop Aurora 2D fallback (zero blank canvas on headless/no-WebGL)
function startFallback2D(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0, scrollPct = 0;
  let moodKey = MOODS[document.documentElement.dataset.mood] ? document.documentElement.dataset.mood : "aurora";
  const stars = Array.from({ length: 160 }, (_, i) => ({
    x: ((i * 73.17) % 100) / 100,
    y: ((i * 41.93) % 100) / 100,
    r: 0.7 + (i % 4) * 0.48,
    p: i * 1.7,
  }));

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollPct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  }, { passive: true });
  window.addEventListener("portfolio:mood", (e) => {
    if (MOODS[e.detail]) moodKey = e.detail;
    if (reduced) draw(1200);
  });

  const draw = (ms) => {
    const sec = ms * 0.001;
    const m = MOODS[moodKey] || MOODS.aurora;
    ctx.fillStyle = `#${m.bg.toString(16).padStart(6, "0")}`;
    ctx.fillRect(0, 0, w, h);

    // Aurora blobs
    const cx = w * (w >= 900 ? 0.73 : 0.5) + Math.sin(sec * 0.35) * 28;
    const cy = h * 0.48 + Math.cos(sec * 0.28) * 18 - scrollPct * 60;
    const rad = Math.min(w, h) * 0.42;

    const drawBlob = (ox, oy, r, col, alpha) => {
      const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, r);
      g.addColorStop(0, rgba(col, alpha));
      g.addColorStop(0.55, rgba(col, alpha * 0.32));
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(ox, oy, r, 0, Math.PI * 2);
      ctx.fill();
    };

    drawBlob(cx - rad * 0.25, cy - rad * 0.15, rad * 1.1, m.colB, 0.34);
    drawBlob(cx + rad * 0.22, cy + rad * 0.12, rad * 0.95, m.colA, 0.36);
    drawBlob(cx + Math.sin(sec * 0.5) * 40, cy - rad * 0.32, rad * 0.75, m.colC, 0.25);

    // Bokeh stars
    for (const s of stars) {
      const tw = 0.45 + 0.55 * Math.sin(sec * 1.4 + s.p);
      const py = (((s.y * h - scrollPct * 110) % h) + h) % h;
      ctx.fillStyle = rgba(s.p % 3 < 1 ? m.colA : s.p % 3 < 2 ? m.colC : 0xffffff, tw * 0.5);
      ctx.beginPath();
      ctx.arc(s.x * w, py, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Glowing prism rings
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(sec * 0.18 + scrollPct * 1.4);
    ctx.strokeStyle = rgba(m.colA, 0.55);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, rad * 0.58, rad * 0.22, -0.35, 0, Math.PI * 2);
    ctx.stroke();

    ctx.rotate(-sec * 0.32);
    ctx.strokeStyle = rgba(m.colC, 0.42);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(0, 0, rad * 0.7, rad * 0.28, 0.65, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    if (!reduced) requestAnimationFrame(draw);
  };
  draw(0);
}

// --- GLSL Shaders (strict WebGL1/WebGL2 ES 1.00 compatible) ---

const AURORA_VERT = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const AURORA_FRAG = /* glsl */ `
  precision highp float;
  uniform vec3 uBg;
  uniform vec3 uColA;
  uniform vec3 uColB;
  uniform vec3 uColC;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  varying vec3 vWorldDir;

  float wave(vec2 p, float t) {
    return sin(p.x * 1.7 + t * 0.42) * cos(p.y * 1.3 - t * 0.29)
         + 0.5 * sin(p.x * 3.1 - p.y * 2.2 + t * 0.31);
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    vec2 uv = dir.xy * 1.45;
    uv.x += uMouse.x * 0.12 - uScroll * 0.35;
    uv.y += uMouse.y * 0.08 + uScroll * 0.25;

    float w1 = wave(uv, uTime);
    float w2 = wave(uv * 1.35 + vec2(1.8, -1.2), -uTime * 0.85);
    float ribbon = smoothstep(-0.35, 1.15, w1 + 0.55 * w2);

    // Keep left copy zone deeper & velvety, light up centerpiece side
    float stageBias = smoothstep(-0.55, 0.55, dir.x + 0.18 - uScroll * 0.42);
    float bandOffset = (dir.y - 0.04 + sin(dir.x * 2.1 + uTime * 0.25) * 0.14) * 2.1;
    float verticalBand = exp(-(bandOffset * bandOffset));

    vec3 auraMix = mix(uColB, uColA, smoothstep(-0.9, 0.9, w1));
    auraMix = mix(auraMix, uColC, smoothstep(0.15, 1.25, w2) * 0.65);

    vec3 col = uBg;
    col += auraMix * ribbon * verticalBand * mix(0.11, 0.34, stageBias);
    col += uColB * pow(max(0.0001, 1.0 - length(uv - vec2(0.45, 0.15)) * 0.62), 2.4) * 0.20;
    col += uColA * pow(max(0.0001, 1.0 - length(uv - vec2(0.65, -0.22)) * 0.72), 2.6) * 0.18;
    col += uColC * pow(max(0.0001, 1.0 - length(uv - vec2(0.15, 0.45)) * 0.88), 2.8) * 0.12;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const CORE_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uPulse;
  uniform vec2 uMouse;
  varying vec3 vNormalW;
  varying vec3 vWorldPos;
  varying float vDisp;

  float noiseField(vec3 p, float t) {
    float a = sin(p.x * 2.4 + t * 0.95) * cos(p.y * 2.1 - t * 0.72) * sin(p.z * 2.3 + t * 0.64);
    float b = sin(p.x * 4.2 - t * 1.15 + p.z * 2.6) * cos(p.y * 3.8 + t * 0.88) * 0.45;
    float c = cos((p.x + p.y + p.z) * 3.2 - t * 1.45) * 0.22;
    return a + b + c;
  }

  vec3 displacePos(vec3 n, float radius) {
    float t = uTime;
    float ripple = sin(n.y * 8.0 - (1.0 - uPulse) * 14.0) * uPulse * 0.16;
    float d = noiseField(n, t) * (0.145 + uScroll * 0.055 + uPulse * 0.08) + ripple;
    return n * (radius + d);
  }

  void main() {
    vec3 n = normalize(position);
    float baseR = length(position);
    vec3 p = displacePos(n, baseR);

    // Build orthonormal tangent basis for smooth recomputed surface normal
    vec3 helper = abs(n.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 t1 = normalize(cross(helper, n));
    vec3 t2 = normalize(cross(n, t1));
    float eps = 0.035;
    vec3 p1 = displacePos(normalize(n + t1 * eps), baseR);
    vec3 p2 = displacePos(normalize(n + t2 * eps), baseR);
    vec3 recomputedN = normalize(cross(p1 - p, p2 - p));
    if (dot(recomputedN, n) < 0.0) recomputedN = -recomputedN;

    vDisp = noiseField(n, uTime);
    vec4 wp = modelMatrix * vec4(p, 1.0);
    vWorldPos = wp.xyz;
    vNormalW = normalize(mat3(modelMatrix) * recomputedN);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const CORE_FRAG = /* glsl */ `
  precision highp float;
  uniform vec3 uCoreBase;
  uniform vec3 uColA;
  uniform vec3 uColB;
  uniform vec3 uColC;
  uniform float uTime;
  uniform float uPulse;
  varying vec3 vNormalW;
  varying vec3 vWorldPos;
  varying float vDisp;

  vec3 thinFilm(float f) {
    vec3 c = mix(uColB, uColA, smoothstep(0.0, 0.55, f));
    c = mix(c, uColC, smoothstep(0.45, 1.0, f));
    return c;
  }

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(max(0.0001, 1.0 - ndv), 2.35);
    float rimTight = pow(max(0.0001, 1.0 - ndv), 4.4);

    // Three-point studio specular highlights
    vec3 L1 = normalize(vec3(0.62, 0.72, 0.58));
    vec3 L2 = normalize(vec3(-0.78, -0.32, 0.45));
    vec3 L3 = normalize(vec3(-0.22, 0.55, -0.82));
    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);

    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);
    float spec1 = pow(max(0.0001, dot(N, H1)), 72.0);
    float spec2 = pow(max(0.0001, dot(N, H2)), 36.0);
    float backRim = pow(max(0.0001, dot(N, L3)), 2.5);

    // Thin-film iridescence sweep across angle + wave height + time
    float phase = fract((1.0 - ndv) * 1.15 + vDisp * 0.45 + uTime * 0.12);
    float filmT = abs(phase * 2.0 - 1.0);
    vec3 iri = thinFilm(filmT);

    // Sculpted liquid-metal obsidian core + vivid iridescent energy
    vec3 col = uCoreBase * (0.65 + diff1 * 0.85);
    col += mix(uColB, uColA, 0.5 + 0.5 * vDisp) * diff1 * 0.24;
    col += uColC * diff2 * 0.16;
    col += iri * fresnel * (1.28 + uPulse * 0.75);
    col += mix(uColA, uColC, 0.5 + 0.5 * sin(uTime * 0.9)) * rimTight * (1.15 + uPulse * 0.95);
    col += vec3(1.0, 0.98, 1.0) * spec1 * 1.15;
    col += uColA * spec2 * 0.52;
    col += uColB * backRim * 0.45;

    // Subtle energy contour lines along displacement ridges
    float contour = smoothstep(0.42, 0.58, abs(fract(vDisp * 2.6 - uTime * 0.18) - 0.5) * 2.0);
    col += iri * contour * 0.10 * (1.0 - ndv * 0.65);

    gl_FragColor = vec4(col, 1.0);
  }
`;

const RING_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RING_FRAG = /* glsl */ `
  precision highp float;
  uniform vec3 uColA;
  uniform vec3 uColB;
  uniform float uTime;
  uniform float uSpeed;
  uniform float uPhase;
  uniform float uPulse;
  varying vec2 vUv;

  void main() {
    float a = fract(vUv.x - uTime * uSpeed + uPhase);
    float b = fract(vUv.x - uTime * uSpeed + uPhase + 0.5);
    float comet1 = pow(max(0.0001, a), 7.5);
    float comet2 = pow(max(0.0001, b), 9.0) * 0.85;
    float base = 0.14;
    float energy = base + (comet1 + comet2) * (1.35 + uPulse * 0.7);
    vec3 col = mix(uColA, uColB, sin(vUv.x * 6.2831853 + uTime * 0.7) * 0.5 + 0.5);
    float alpha = clamp(0.18 + comet1 * 0.85 + comet2 * 0.65, 0.0, 1.0);
    gl_FragColor = vec4(col * energy, alpha);
  }
`;

const STAR_VERT = /* glsl */ `
  attribute float aScale;
  attribute float aPhase;
  attribute float aMix;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uMouse;
  varying float vMix;
  varying float vAlpha;

  void main() {
    vMix = aMix;
    vec3 p = position;
    p.y += sin(uTime * 0.42 + aPhase) * 0.22;
    p.x += cos(uTime * 0.28 + aPhase * 1.3) * 0.16;

    // Gentle cursor drift repulsion
    vec2 diff = p.xy - uMouse * vec2(4.8, 3.0);
    float dist = length(diff);
    float push = smoothstep(3.2, 0.0, dist) * 0.42;
    if (dist > 0.001) {
      p.xy += normalize(diff) * push;
    }

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float twinkle = 0.5 + 0.5 * sin(uTime * 1.65 + aPhase * 3.1);
    vAlpha = (0.32 + twinkle * 0.68) * smoothstep(22.0, 4.0, -mv.z);
    gl_PointSize = aScale * uPixelRatio * (185.0 / max(-mv.z, 1.0));
    gl_Position = projectionMatrix * mv;
  }
`;

const STAR_FRAG = /* glsl */ `
  precision highp float;
  uniform vec3 uColA;
  uniform vec3 uColB;
  uniform vec3 uColC;
  varying float vMix;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float halo = pow(max(0.0001, 1.0 - d * 2.0), 2.2);
    float hot = max(0.0, 1.0 - d * 4.2);
    hot = hot * hot;
    vec3 col = vMix < 0.42 ? uColA : (vMix < 0.78 ? uColB : uColC);
    col = mix(col, vec3(1.0, 1.0, 1.0), hot * 0.55);
    gl_FragColor = vec4(col * (0.9 + hot * 0.9), halo * vAlpha);
  }
`;

async function init3D() {
  const canvas = document.getElementById("space-canvas");
  if (!canvas) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let THREE, EffectComposer, RenderPass, UnrealBloomPass, OutputPass;
  try {
    THREE = await import("three");
    [
      { EffectComposer },
      { RenderPass },
      { UnrealBloomPass },
      { OutputPass },
    ] = await Promise.all([
      import("three/addons/postprocessing/EffectComposer.js"),
      import("three/addons/postprocessing/RenderPass.js"),
      import("three/addons/postprocessing/UnrealBloomPass.js"),
      import("three/addons/postprocessing/OutputPass.js"),
    ]);
  } catch {
    return startFallback2D(canvas);
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
  } catch {
    return startFallback2D(canvas);
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const initialKey = MOODS[document.documentElement.dataset.mood] ? document.documentElement.dataset.mood : "aurora";
  const m0 = MOODS[initialKey];

  // Live interpolated color state for buttery mood cross-fades
  const live = {
    bg: new THREE.Color(m0.bg),
    colA: new THREE.Color(m0.colA),
    colB: new THREE.Color(m0.colB),
    colC: new THREE.Color(m0.colC),
    coreBase: new THREE.Color(m0.coreBase),
  };
  const target = {
    bg: live.bg.clone(),
    colA: live.colA.clone(),
    colB: live.colB.clone(),
    colC: live.colC.clone(),
    coreBase: live.coreBase.clone(),
  };

  scene.background = live.bg;

  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 80);
  camera.position.set(0, 0.25, 8.9);

  // Layer 1: Animated GLSL Aurora Nebula Dome
  const auroraUniforms = {
    uBg: { value: live.bg },
    uColA: { value: live.colA },
    uColB: { value: live.colB },
    uColC: { value: live.colC },
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uScroll: { value: 0 },
  };
  const auroraMat = new THREE.ShaderMaterial({
    vertexShader: AURORA_VERT,
    fragmentShader: AURORA_FRAG,
    uniforms: auroraUniforms,
    side: THREE.BackSide,
    depthWrite: false,
  });
  const auroraDome = new THREE.Mesh(new THREE.SphereGeometry(28, 32, 24), auroraMat);
  scene.add(auroraDome);

  // Centerpiece Sculpture Group
  const sculpture = new THREE.Group();
  scene.add(sculpture);

  // Layer 2: Displaced Liquid-Prism Fresnel Core
  const coreUniforms = {
    uCoreBase: { value: live.coreBase },
    uColA: { value: live.colA },
    uColB: { value: live.colB },
    uColC: { value: live.colC },
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uPulse: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
  };
  const coreMat = new THREE.ShaderMaterial({
    vertexShader: CORE_VERT,
    fragmentShader: CORE_FRAG,
    uniforms: coreUniforms,
  });
  const coreDetail = window.innerWidth < 640 ? 28 : 48;
  const coreMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.32, coreDetail), coreMat);
  sculpture.add(coreMesh);

  // Layer 3A: Faceted Crystal Wireframe Cage
  const cageGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.9, 1));
  const cageMat = new THREE.LineBasicMaterial({
    color: live.colA,
    transparent: true,
    opacity: 0.34,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const cage = new THREE.LineSegments(cageGeo, cageMat);
  sculpture.add(cage);

  // Layer 3B: Plasma Comet-Arc Orbital Rings
  const ringUniformsA = {
    uColA: { value: live.colA },
    uColB: { value: live.colC },
    uTime: { value: 0 },
    uSpeed: { value: 0.14 },
    uPhase: { value: 0.0 },
    uPulse: { value: 0 },
  };
  const ringUniformsB = {
    uColA: { value: live.colB },
    uColB: { value: live.colA },
    uTime: { value: 0 },
    uSpeed: { value: -0.10 },
    uPhase: { value: 0.37 },
    uPulse: { value: 0 },
  };
  const ringMatA = new THREE.ShaderMaterial({
    vertexShader: RING_VERT,
    fragmentShader: RING_FRAG,
    uniforms: ringUniformsA,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const ringMatB = new THREE.ShaderMaterial({
    vertexShader: RING_VERT,
    fragmentShader: RING_FRAG,
    uniforms: ringUniformsB,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.38, 0.024, 16, 160), ringMatA);
  ringA.rotation.set(Math.PI * 0.42, 0.16, 0);
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.88, 0.016, 14, 160), ringMatB);
  ringB.rotation.set(Math.PI * 0.24, Math.PI * 0.28, 0);
  sculpture.add(ringA, ringB);

  // Layer 3C: HDR Glowing Orbital Beacons
  const beaconGeo = new THREE.OctahedronGeometry(0.082, 0);
  const beaconMatA = new THREE.MeshBasicMaterial({ color: live.colA.clone().multiplyScalar(1.8), toneMapped: false });
  const beaconMatB = new THREE.MeshBasicMaterial({ color: live.colC.clone().multiplyScalar(1.8), toneMapped: false });
  const beaconMatC = new THREE.MeshBasicMaterial({ color: live.colB.clone().multiplyScalar(1.7), toneMapped: false });
  const beacon1 = new THREE.Mesh(beaconGeo, beaconMatA);
  const beacon2 = new THREE.Mesh(beaconGeo, beaconMatB);
  beacon2.scale.setScalar(0.82);
  const beacon3 = new THREE.Mesh(beaconGeo, beaconMatC);
  beacon3.scale.setScalar(0.7);
  ringA.add(beacon1);
  ringB.add(beacon2, beacon3);

  // Layer 4: Deep Bokeh Stardust Field (strictly behind copy: z in [-11.5, -1.6])
  const STAR_COUNT = window.innerWidth < 640 ? 240 : 460;
  const starPositions = new Float32Array(STAR_COUNT * 3);
  const starScales = new Float32Array(STAR_COUNT);
  const starPhases = new Float32Array(STAR_COUNT);
  const starMix = new Float32Array(STAR_COUNT);
  for (let i = 0; i < STAR_COUNT; i++) {
    // Deterministic pseudo-random distribution (clean, reproducible layout)
    const s1 = Math.sin(i * 12.9898) * 43758.5453;
    const s2 = Math.sin(i * 78.233 + 1.7) * 24634.6345;
    const s3 = Math.sin(i * 39.425 + 4.3) * 19531.1234;
    const r1 = s1 - Math.floor(s1);
    const r2 = s2 - Math.floor(s2);
    const r3 = s3 - Math.floor(s3);
    starPositions[i * 3] = (r1 - 0.5) * 22.0;
    starPositions[i * 3 + 1] = (r2 - 0.5) * 14.0;
    starPositions[i * 3 + 2] = -11.5 + r3 * 9.9; // strictly in [-11.5, -1.6]
    starScales[i] = 0.45 + (i % 7) * 0.22;
    starPhases[i] = r1 * Math.PI * 2.0;
    starMix[i] = r2;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
  starGeo.setAttribute("aScale", new THREE.BufferAttribute(starScales, 1));
  starGeo.setAttribute("aPhase", new THREE.BufferAttribute(starPhases, 1));
  starGeo.setAttribute("aMix", new THREE.BufferAttribute(starMix, 1));
  const starUniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: dpr },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uColA: { value: live.colA },
    uColB: { value: live.colB },
    uColC: { value: live.colC },
  };
  const starMat = new THREE.ShaderMaterial({
    vertexShader: STAR_VERT,
    fragmentShader: STAR_FRAG,
    uniforms: starUniforms,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // Selective Bloom Post-Processing Pipeline (safe fallback to direct render)
  let composer = null;
  let bloomPass = null;
  try {
    const isWebGL2 = renderer.capabilities.isWebGL2;
    const rt = new THREE.WebGLRenderTarget(
      Math.max(1, Math.floor(window.innerWidth * dpr)),
      Math.max(1, Math.floor(window.innerHeight * dpr)),
      { type: THREE.HalfFloatType, samples: isWebGL2 ? 4 : 0 }
    );
    composer = new EffectComposer(renderer, rt);
    composer.setPixelRatio(dpr);
    composer.setSize(window.innerWidth, window.innerHeight);
    composer.addPass(new RenderPass(scene, camera));
    const bloomStrength = window.innerWidth < 640 ? 0.42 : 0.6;
    bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      bloomStrength,
      0.58,
      0.68
    );
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());
  } catch {
    composer = null;
    bloomPass = null;
  }

  // Interactive physics state
  let mx = 0, my = 0, tx = 0, ty = 0;
  let scrollPct = 0, smoothScroll = 0;
  let dragYaw = 0, dragPitch = 0, dragVelY = 0, dragVelX = 0;
  let isDragging = false, lastX = 0, lastY = 0;
  let pulse = 0;
  let moodLerping = false;

  const updateBeaconColors = () => {
    beaconMatA.color.copy(live.colA).multiplyScalar(1.8);
    beaconMatB.color.copy(live.colC).multiplyScalar(1.8);
    beaconMatC.color.copy(live.colB).multiplyScalar(1.7);
  };

  window.addEventListener("pointermove", (e) => {
    tx = (e.clientX / window.innerWidth - 0.5) * 2;
    ty = (e.clientY / window.innerHeight - 0.5) * 2;
    if (isDragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      dragVelY = dx * 0.0085;
      dragVelX = dy * 0.0055;
      dragYaw += dragVelY;
      dragPitch = Math.max(-0.7, Math.min(0.7, dragPitch + dragVelX));
      lastX = e.clientX;
      lastY = e.clientY;
    }
  }, { passive: true });

  window.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button, dialog, input, nav, .site-bar")) return;
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    // Radial liquid-prism shockwave + gentle spin impulse
    pulse = 1.0;
    dragVelY += 0.018;
  });
  window.addEventListener("pointerup", () => { isDragging = false; });
  window.addEventListener("pointercancel", () => { isDragging = false; });

  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollPct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  }, { passive: true });

  window.addEventListener("portfolio:mood", (e) => {
    const next = MOODS[e.detail] || MOODS.aurora;
    target.bg.setHex(next.bg);
    target.colA.setHex(next.colA);
    target.colB.setHex(next.colB);
    target.colC.setHex(next.colC);
    target.coreBase.setHex(next.coreBase);
    moodLerping = true;
    pulse = Math.max(pulse, 0.72);
    if (reduced) {
      live.bg.copy(target.bg);
      live.colA.copy(target.colA);
      live.colB.copy(target.colB);
      live.colC.copy(target.colC);
      live.coreBase.copy(target.coreBase);
      updateBeaconColors();
      pose(1.6, 0);
    }
  });

  function onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(nextDpr);
    renderer.setSize(w, h, false);
    starUniforms.uPixelRatio.value = nextDpr;
    if (composer) {
      composer.setPixelRatio(nextDpr);
      composer.setSize(w, h);
    }
    if (bloomPass) {
      bloomPass.resolution.set(w, h);
      bloomPass.strength = w < 640 ? 0.42 : 0.6;
    }
    if (reduced) pose(1.6, 0);
  }
  window.addEventListener("resize", onResize);

  const renderFrame = () => {
    if (composer) composer.render();
    else renderer.render(scene, camera);
  };

  const pose = (sec, dt) => {
    mx += (tx - mx) * 0.055;
    my += (ty - my) * 0.055;
    smoothScroll += (scrollPct - smoothScroll) * 0.07;

    if (!isDragging) {
      dragYaw += dragVelY;
      dragPitch = Math.max(-0.7, Math.min(0.7, dragPitch + dragVelX));
      dragVelY *= 0.94;
      dragVelX *= 0.92;
    }

    if (pulse > 0.001) {
      pulse = Math.max(0, pulse - dt * 1.45);
    }

    if (moodLerping) {
      const k = Math.min(1, dt * 4.5 + 0.04);
      live.bg.lerp(target.bg, k);
      live.colA.lerp(target.colA, k);
      live.colB.lerp(target.colB, k);
      live.colC.lerp(target.colC, k);
      live.coreBase.lerp(target.coreBase, k);
      updateBeaconColors();
      const diff =
        Math.abs(live.colA.r - target.colA.r) +
        Math.abs(live.colA.g - target.colA.g) +
        Math.abs(live.colA.b - target.colA.b);
      if (diff < 0.003) moodLerping = false;
    }

    // Update shader uniforms
    auroraUniforms.uTime.value = sec;
    auroraUniforms.uMouse.value.set(mx, my);
    auroraUniforms.uScroll.value = smoothScroll;

    coreUniforms.uTime.value = sec;
    coreUniforms.uScroll.value = smoothScroll;
    coreUniforms.uPulse.value = pulse;
    coreUniforms.uMouse.value.set(mx, my);

    ringUniformsA.uTime.value = sec;
    ringUniformsA.uPulse.value = pulse;
    ringUniformsB.uTime.value = sec;
    ringUniformsB.uPulse.value = pulse;

    starUniforms.uTime.value = sec;
    starUniforms.uMouse.value.set(mx, my);

    // Section-aware spatial choreography
    const isWide = window.innerWidth >= 900;
    const baseOffsetX = isWide ? 2.4 : 0.0;
    sculpture.position.x =
      baseOffsetX * (1.0 - smoothScroll * 1.42) + Math.sin(smoothScroll * Math.PI * 2.0) * 0.72;
    sculpture.position.y = Math.sin(sec * 0.72) * 0.14 - smoothScroll * 0.35 + (isWide ? 0 : 0.18);
    const scaleBase = isWide ? 1.0 - smoothScroll * 0.18 : 0.7;
    sculpture.scale.setScalar(scaleBase * (1.0 + pulse * 0.065));

    coreMesh.rotation.y = sec * 0.22 + dragYaw + mx * 0.25 + smoothScroll * Math.PI * 1.25;
    coreMesh.rotation.x = sec * 0.14 + dragPitch + my * 0.2 + smoothScroll * Math.PI * 0.55;

    cage.rotation.y = -sec * 0.18 + dragYaw * 0.65;
    cage.rotation.x = sec * 0.11 + dragPitch * 0.5;
    cageMat.opacity = 0.28 + 0.12 * Math.sin(sec * 1.3) + pulse * 0.2;

    ringA.rotation.z = sec * 0.12 + smoothScroll * 1.6;
    ringB.rotation.z = -sec * 0.09 - smoothScroll * 1.2;

    // Orbit beacons directly along their parent ring radius
    const a1 = sec * 0.88;
    beacon1.position.set(Math.cos(a1) * 2.38, Math.sin(a1) * 2.38, 0);
    const a2 = -sec * 0.64 + 1.4;
    beacon2.position.set(Math.cos(a2) * 2.88, Math.sin(a2) * 2.88, 0);
    const a3 = -sec * 0.64 + 4.54;
    beacon3.position.set(Math.cos(a3) * 2.88, Math.sin(a3) * 2.88, 0);

    camera.position.x = mx * 0.38;
    camera.position.y = 0.25 - my * 0.24;
    camera.lookAt(0, 0, 0);

    renderFrame();
  };

  if (reduced) {
    pose(1.6, 0);
    window.addEventListener("scroll", () => pose(1.6, 0), { passive: true });
    return;
  }

  let rafId = 0;
  let running = true;
  const start = performance.now();
  let last = start;

  const tick = (now) => {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) * 0.001);
    last = now;
    pose((now - start) * 0.001, dt);
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      running = false;
      cancelAnimationFrame(rafId);
    } else if (!running) {
      running = true;
      last = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  });
}

init3D();
