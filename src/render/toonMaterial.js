import * as THREE from 'three';
import { PALETTE } from '../constants.js';

let cachedGradientMap = null;
let cachedConcreteTex = null;
let cachedPlywoodTex = null;

// Shared global clock uniform so animated vertex-wave materials tick automatically at 60fps
export const sharedToonTime = { value: 0 };
export function updateToonShaders(elapsed) {
  sharedToonTime.value = elapsed;
}

export function getToonGradientMap() {
  if (cachedGradientMap) return cachedGradientMap;
  const data = new Uint8Array([
    144, 144, 144, 255,
    228, 228, 228, 255,
    255, 255, 255, 255,
  ]);
  const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  cachedGradientMap = tex;
  return tex;
}

// Rich Sunlit Concrete Tiles with Crisp Aggregate Grain, Wheel Skid Arcs & Architectural Joints
export function getConcreteTexture() {
  if (cachedConcreteTex) return cachedConcreteTex;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#fcf6ec';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle tonal stone patches (gentle, painterly, never polka-dotty)
  for (let i = 0; i < 24; i++) {
    const x = (i * 97) % 512;
    const y = (i * 151) % 512;
    const w = 64 + (i % 4) * 32;
    const h = 48 + (i % 3) * 28;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(226, 212, 194, 0.16)' : 'rgba(255, 254, 250, 0.28)';
    ctx.fillRect(x, y, w, h);
  }

  // Subtle curved skateboard wheel skid marks & light street scuffs
  ctx.strokeStyle = 'rgba(116, 102, 142, 0.16)';
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 14; i++) {
    const x = (i * 73 + 20) % 480;
    const y = (i * 119 + 14) % 460;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (i % 2 ? 22 : -22), y + 24, x + (i % 2 ? 42 : -36), y + 54);
    ctx.stroke();
  }

  // Crisp architectural concrete expansion grooves
  ctx.strokeStyle = 'rgba(136, 124, 158, 0.34)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(1.25, 1.25, 509.5, 509.5);
  ctx.beginPath();
  ctx.moveTo(256, 0); ctx.lineTo(256, 512);
  ctx.moveTo(0, 256); ctx.lineTo(512, 256);
  ctx.stroke();

  // Fine stone aggregate micro-speckles (kills Three.js plastic smoothness)
  for (let i = 0; i < 1800; i++) {
    ctx.fillStyle = i % 3 === 0 ? 'rgba(92, 82, 118, 0.07)' : 'rgba(255, 255, 255, 0.22)';
    ctx.fillRect((i * 197) % 512, (i * 313) % 512, 2, 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  cachedConcreteTex = tex;
  return tex;
}

// Detailed Anime Street Facade Texture (Eliminates Plain Untextured Building Walls!)
export function getAnimeFacadeTexture(baseColor = '#fff4e6', trimColor = '#8858ff', windowTint = '#59b5ff') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Base plaster wall with subtle horizontal Japanese tile paneling
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = 'rgba(90, 75, 115, 0.12)';
  ctx.lineWidth = 2;
  for (let y = 0; y < 512; y += 32) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
  }

  // Lower stone/colored wainscoting band
  ctx.fillStyle = trimColor;
  ctx.globalAlpha = 0.16;
  ctx.fillRect(0, 388, 512, 124);
  ctx.globalAlpha = 1.0;
  ctx.fillStyle = '#1a1530';
  ctx.fillRect(0, 384, 512, 6);

  // Two rows of stylized cel-shaded anime glass windows with diagonal sky glare!
  const drawWindow = (x, y, w, h) => {
    // Dark ink outer casing
    ctx.fillStyle = '#1a1530';
    ctx.beginPath(); ctx.roundRect(x - 5, y - 5, w + 10, h + 10, 10); ctx.fill();
    // Sky-lit glass pane
    ctx.fillStyle = windowTint;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 6); ctx.fill();
    // Crisp sunlit diagonal glare stripes
    ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
    ctx.beginPath();
    ctx.moveTo(x + w * 0.12, y); ctx.lineTo(x + w * 0.42, y);
    ctx.lineTo(x + w * 0.12, y + h); ctx.lineTo(x, y + h);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + w * 0.54, y); ctx.lineTo(x + w * 0.66, y);
    ctx.lineTo(x + w * 0.36, y + h); ctx.lineTo(x + w * 0.24, y + h);
    ctx.closePath(); ctx.fill();
    // White inner sash crossbars
    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(x, y + h * 0.56, w, 6);
    ctx.fillRect(x + w * 0.5 - 3, y, 6, h);
    // Warm sunlit window sill underneath
    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(x - 10, y + h + 4, w + 20, 11);
    ctx.strokeStyle = '#1a1530';
    ctx.lineWidth = 4;
    ctx.strokeRect(x - 10, y + h + 4, w + 20, 11);
  };

  for (const wy of [48, 212]) {
    drawWindow(36, wy, 128, 112);
    drawWindow(192, wy, 128, 112);
    drawWindow(348, wy, 128, 112);
  }

  // Cute geometric graphic stripes at ground shopfront level
  ctx.fillStyle = trimColor;
  ctx.fillRect(28, 412, 180, 68);
  ctx.strokeStyle = '#1a1530';
  ctx.lineWidth = 5;
  ctx.strokeRect(28, 412, 180, 68);
  ctx.fillStyle = '#fffdf8';
  ctx.font = '900 26px Inter, sans-serif';
  ctx.fillText('★ SKATE SHOP', 44, 456);

  // Stylized warm wooden door
  ctx.fillStyle = '#e6a86e';
  ctx.fillRect(260, 404, 96, 106);
  ctx.strokeRect(260, 404, 96, 106);
  ctx.fillStyle = '#59b5ff';
  ctx.fillRect(276, 418, 64, 42);
  ctx.strokeRect(276, 418, 64, 42);

  // Neon mini-poster box on right side
  ctx.fillStyle = '#ffdf3b';
  ctx.fillRect(390, 414, 90, 64);
  ctx.strokeRect(390, 414, 90, 64);
  ctx.fillStyle = '#1a1530';
  ctx.font = '900 22px Inter, sans-serif';
  ctx.fillText('OPEN', 406, 454);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Vibrant Pop-Art Diagonal Speed-Stripe & Halftone Ramp Texture
export function getPopRampTexture(bg = '#8858ff', stripe = '#ff5ca8', accent = '#ffdf3b') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = stripe;
  for (let i = -256; i < 512; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0); ctx.lineTo(i + 24, 0);
    ctx.lineTo(i - 104, 256); ctx.lineTo(i - 128, 256);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = accent;
  for (let y = 16; y < 256; y += 32) {
    for (let x = 16; x < 256; x += 32) {
      ctx.beginPath();
      ctx.arc(x + ((y / 32) % 2) * 16, y, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function getPlywoodTexture() {
  if (cachedPlywoodTex) return cachedPlywoodTex;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f8d29c';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 5) {
    ctx.fillStyle = y % 10 === 0 ? 'rgba(196, 128, 66, 0.14)' : 'rgba(255, 245, 224, 0.18)';
    ctx.fillRect(0, y, 256, 2);
  }
  ctx.strokeStyle = 'rgba(130, 80, 44, 0.25)';
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, 252, 252);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedPlywoodTex = tex;
  return tex;
}

/**
 * Anime Cel-Shaded Material with Screen-Space Comic Halftone Shadow Dots & Sunlit Fresnel Rim Glow!
 * Preserves Three.js PCF shadows, maps, colors, emissive, transparency, fog & selective HDR Bloom (<1.08).
 */
export function createToonMaterial(opts = {}) {
  const {
    color = 0xffffff,
    map = null,
    emissive = 0x000000,
    emissiveIntensity = 0,
    side = THREE.FrontSide,
    transparent = false,
    opacity = 1,
    halftone = true,
    rim = true,
    halftoneStrength = 0.25,
    rimStrength = 0.27,
    rimColor = 0xfff5de,
  } = opts;

  const mat = new THREE.MeshToonMaterial({
    color,
    map,
    gradientMap: getToonGradientMap(),
    emissive,
    emissiveIntensity,
    side,
    transparent,
    opacity,
  });

  if (!halftone && !rim) return mat;

  const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
  const uRimCol = new THREE.Color(rimColor);
  const uShadowTint = new THREE.Color(0x5b52b8);

  mat.customProgramCacheKey = () => `anime-toon-h${halftone ? 1 : 0}-r${rim ? 1 : 0}`;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uHalftoneStrength = { value: halftone ? halftoneStrength : 0.0 };
    shader.uniforms.uRimStrength = { value: rim ? rimStrength : 0.0 };
    shader.uniforms.uRimColor = { value: uRimCol };
    shader.uniforms.uHalftoneTint = { value: uShadowTint };
    shader.uniforms.uPixelRatio = { value: dpr };
    mat.userData.shaderUniforms = shader.uniforms;

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <common>',
      `#include <common>
      uniform float uHalftoneStrength;
      uniform float uRimStrength;
      uniform vec3 uRimColor;
      uniform vec3 uHalftoneTint;
      uniform float uPixelRatio;`
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      'vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;',
      `vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
      {
        float maxAlb = max(max(diffuseColor.r, diffuseColor.g), max(diffuseColor.b, 0.04));
        float directPeak = max(reflectedLight.directDiffuse.r, max(reflectedLight.directDiffuse.g, reflectedLight.directDiffuse.b));
        float directRatio = directPeak / maxAlb;

        // 1. Crisp 45-degree screen-space comic Ben-Day halftone dots in shaded & cast-shadow zones
        if (uHalftoneStrength > 0.001) {
          float shadowMask = 1.0 - smoothstep(0.26, 0.46, directRatio);
          if (shadowMask > 0.01) {
            float cellPx = 7.0 * max(uPixelRatio, 1.0);
            vec2 p = gl_FragCoord.xy / cellPx;
            vec2 rotP = vec2(p.x * 0.70710678 - p.y * 0.70710678, p.x * 0.70710678 + p.y * 0.70710678);
            vec2 cellUv = fract(rotP) - 0.5;
            float dist = length(cellUv);
            float radius = mix(0.16, 0.39, shadowMask) * smoothstep(0.0, 0.24, shadowMask);
            float aa = 0.085;
            float dotMask = smoothstep(radius + aa, radius - aa, dist) * shadowMask;
            vec3 inkedShadow = outgoingLight * mix(vec3(0.54), uHalftoneTint * 0.74, 0.65);
            outgoingLight = mix(outgoingLight, inkedShadow, dotMask * clamp(uHalftoneStrength * 2.1, 0.0, 0.72));
          }
        }

        // 2. Crisp sunlit Fresnel anime rim glow on sun-facing silhouettes (grazing flat floors suppressed)
        if (uRimStrength > 0.001) {
          vec3 worldN = normalize(inverseTransformDirection(geometryNormal, viewMatrix));
          float nonFloor = 1.0 - smoothstep(0.76, 0.96, abs(worldN.y));
          float ndv = clamp(dot(geometryNormal, geometryViewDir), 0.0, 1.0);
          float fresnel = smoothstep(0.36, 0.86, 1.0 - ndv);
          float sunGate = smoothstep(0.16, 0.50, directRatio);
          #if ( NUM_DIR_LIGHTS > 0 )
            sunGate *= smoothstep(-0.20, 0.55, dot(geometryNormal, directionalLights[0].direction));
          #endif
          vec3 rimAdd = uRimColor * (fresnel * sunGate * nonFloor * uRimStrength);
          float emissivePeak = max(totalEmissiveRadiance.r, max(totalEmissiveRadiance.g, totalEmissiveRadiance.b));
          if (emissivePeak < 0.02) {
            outgoingLight = min(outgoingLight + rimAdd, vec3(1.04));
          } else {
            outgoingLight += rimAdd;
          }
        }
      }`
    );
  };

  return mat;
}

/**
 * Lightweight Vertex Wind-Wave Cel Banner Material (for vertical nobori flags & festival banners).
 * Driven automatically by sharedToonTime updated each frame in skyOcean.update(dt, elapsed).
 */
export function createAnimatedBannerMaterial(texOrOpts = null, extraOpts = {}) {
  const isTex = texOrOpts && (texOrOpts.isTexture || texOrOpts instanceof THREE.Texture);
  const opts = isTex ? { map: texOrOpts, ...extraOpts } : { ...(texOrOpts || {}), ...extraOpts };
  const {
    amp = 0.16,
    freq = 3.2,
    speed = 4.2,
    pinMode = 'poleLeft', // 'poleLeft' (uv.x=0), 'poleRight' (uv.x=1), 'top' (uv.y=1), 'free'
    side = THREE.DoubleSide,
    ...toonOpts
  } = opts;

  const mat = createToonMaterial({ side, ...toonOpts });
  mat.defines = { ...(mat.defines || {}), USE_UV: '' };

  const prevOnBeforeCompile = mat.onBeforeCompile;
  const baseKey = mat.customProgramCacheKey ? mat.customProgramCacheKey() : 'toon';
  const pinCode = pinMode === 'top' ? 1.0 : pinMode === 'free' ? 2.0 : pinMode === 'poleRight' ? 3.0 : 0.0;

  const uWindAmp = { value: amp };
  const uWindFreq = { value: freq };
  const uWindSpeed = { value: speed };
  const uPinMode = { value: pinCode };

  mat.userData.uTime = sharedToonTime;
  mat.customProgramCacheKey = () => `${baseKey}-wind-banner`;
  mat.onBeforeCompile = (shader, renderer) => {
    if (prevOnBeforeCompile) prevOnBeforeCompile(shader, renderer);
    shader.uniforms.uTime = sharedToonTime;
    shader.uniforms.uWindAmp = uWindAmp;
    shader.uniforms.uWindFreq = uWindFreq;
    shader.uniforms.uWindSpeed = uWindSpeed;
    shader.uniforms.uPinMode = uPinMode;

    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `#include <common>
      uniform float uTime;
      uniform float uWindAmp;
      uniform float uWindFreq;
      uniform float uWindSpeed;
      uniform float uPinMode;`
    );
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      {
        vec4 wpBanner = modelMatrix * vec4(transformed, 1.0);
        float phase = wpBanner.z * 0.36 + wpBanner.x * 0.24;
        float weight = 1.0;
        if (uPinMode < 0.5) {
          weight = smoothstep(0.02, 0.48, vUv.x);
        } else if (uPinMode < 1.5) {
          weight = smoothstep(0.02, 0.48, 1.0 - vUv.y);
        } else if (uPinMode < 2.5) {
          weight = 0.35 + 0.65 * clamp(1.0 - vUv.y, 0.0, 1.0);
        } else {
          weight = smoothstep(0.02, 0.48, 1.0 - vUv.x);
        }
        float wave = sin(uTime * uWindSpeed + (transformed.y * 0.85 + transformed.x) * uWindFreq + phase)
                   + 0.40 * cos(uTime * (uWindSpeed * 1.38) - transformed.y * (uWindFreq * 1.55) + phase);
        transformed.z += wave * uWindAmp * weight;
        transformed.x += wave * uWindAmp * 0.26 * weight;
      }`
    );
  };

  return mat;
}

export const createWindBannerMaterial = createAnimatedBannerMaterial;

export function addInkOutline(mesh, thickness = 0.035, color = PALETTE.inkDark) {
  if (!mesh || !mesh.geometry) return null;
  const outline = new THREE.Mesh(
    mesh.geometry,
    new THREE.MeshBasicMaterial({ color, side: THREE.BackSide })
  );
  outline.scale.setScalar(1 + thickness);
  outline.userData.isOutline = true;
  mesh.add(outline);
  return outline;
}

export function addInkEdges(mesh, thresholdAngle = 24, color = PALETTE.inkDark, opacity = 0.68) {
  const edges = new THREE.EdgesGeometry(mesh.geometry, thresholdAngle);
  const line = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity })
  );
  line.userData.isOutline = true;
  mesh.add(line);
  return line;
}

/**
 * Unify our freshly Voxel-Remeshed & Cycles-Baked 1.9 MB Hakimi GLB into silky anime cel-shading + crisp outer ink contour!
 */
export function applyToonUnifyToGLB(root, { outlineScale = 0.0075, outlineColor = 0x1d1436 } = {}) {
  const meshes = [];
  root.traverse((obj) => {
    if (obj.isMesh && !obj.userData.isOutline) meshes.push(obj);
  });

  for (const m of meshes) {
    const src = m.material;
    const map = src?.map || null;
    if (map) {
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = 8;
    }

    const celMat = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: map },
        uHasMap: { value: map ? 1.0 : 0.0 },
        uColor: { value: map ? new THREE.Color(0xffffff) : (src?.color || new THREE.Color(0xffffff)) },
        uSunDir: { value: new THREE.Vector3(0.58, 0.54, 0.60).normalize() },
        uShadowTint: { value: new THREE.Color(0xb8b8f8) },
        uRimColor: { value: new THREE.Color(0xfff5ff) },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormalW;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vNormalW = normalize(mat3(modelMatrix) * normal);
          vViewDir = normalize(cameraPosition - wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        uniform float uHasMap;
        uniform vec3 uColor;
        uniform vec3 uSunDir;
        uniform vec3 uShadowTint;
        uniform vec3 uRimColor;
        varying vec2 vUv;
        varying vec3 vNormalW;
        varying vec3 vViewDir;

        void main() {
          vec3 albedo = uHasMap > 0.5 ? texture2D(uMap, vUv).rgb : uColor;
          vec3 N = normalize(vNormalW);
          vec3 V = normalize(vViewDir);
          float wrap = dot(N, uSunDir) * 0.5 + 0.5;
          float cel = smoothstep(0.22, 0.58, wrap);
          vec3 lit = mix(albedo * uShadowTint * 0.94, albedo * 1.08, cel);
          float ndv = clamp(dot(N, V), 0.0, 1.0);
          float rim = pow(1.0 - ndv, 2.6) * smoothstep(0.28, 0.85, wrap) * 0.36;
          gl_FragColor = vec4(lit + uRimColor * rim, 1.0);
          #include <colorspace_fragment>
        }
      `,
    });

    m.material = celMat;
    m.castShadow = true;
    m.receiveShadow = false;

    const outlineMat = new THREE.ShaderMaterial({
      uniforms: {
        uThickness: { value: outlineScale },
        uColor: { value: new THREE.Color(outlineColor) },
      },
      vertexShader: `
        uniform float uThickness;
        void main() {
          vec3 pos = position + normalize(normal) * uThickness;
          vec4 clip = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          clip.z += 0.0014 * clip.w;
          gl_Position = clip;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        void main() {
          gl_FragColor = vec4(uColor, 1.0);
        }
      `,
      side: THREE.BackSide,
    });
    const outlineMesh = new THREE.Mesh(m.geometry, outlineMat);
    outlineMesh.userData.isOutline = true;
    m.add(outlineMesh);
  }
}

export function createStencilDecal(drawFn, width = 512, height = 256) {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, width, height);
  drawFn(ctx, width, height);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
}

// Crisp Comic Pop-Art Floating Score Sprite (+300 ★ / GRIND! / MEGA AIR!)
export function createComicPopupTexture(text, bgColor = '#ffdf3b', textColor = '#1a1530') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 160;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 160);

  ctx.save();
  ctx.translate(256, 82);
  ctx.rotate(-0.045);

  // Hard comic ink shadow + vibrant badge pill
  ctx.fillStyle = '#1a1530';
  ctx.beginPath();
  ctx.roundRect(-214, -46, 434, 96, 26);
  ctx.fill();

  ctx.fillStyle = bgColor;
  ctx.strokeStyle = '#1a1530';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.roundRect(-222, -54, 434, 96, 26);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = textColor;
  ctx.font = '900 46px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, -5, -4);
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
