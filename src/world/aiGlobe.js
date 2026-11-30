import * as THREE from 'three';
import { TRACK, PALETTE } from '../constants.js';
import { createToonMaterial, addInkOutline } from '../render/toonMaterial.js';

/**
 * Clean, Jewel-Like Cel-Shaded 「STAR-CAT WORLD」 Centerpiece Planet!
 * Zero confusing inside jokes — pure anime skyline aesthetics:
 * - Indigo-violet to rose-gold twilight crystal planet with floating pastel stylized islands & golden star constellations
 * - Crisp glowing Fresnel atmospheric aura shell (inner twilight rim glow + outer soft starlight corona)
 * - 7 sculpted miniature cel-shaded 3D cumulus cloud puffs drifting smoothly in low orbit above the surface!
 * - Dual tilted orbiting holographic Saturn rings with clean universal skatepark typography
 * - Luminous starlight orbital arcs + tiny orbiting golden star satellite!
 */
export function createAIGlobe(scene) {
  const root = new THREE.Group();
  root.position.set(TRACK.globePos.x, TRACK.globePos.y, TRACK.globePos.z);
  scene.add(root);

  const R = TRACK.globeRadius;

  // 1. Clean Cel-Shaded Star-Cat World Planet Texture
  const planetCanvas = document.createElement('canvas');
  planetCanvas.width = 2048;
  planetCanvas.height = 1024;
  const ctx = planetCanvas.getContext('2d');
  const planetTex = new THREE.CanvasTexture(planetCanvas);
  planetTex.colorSpace = THREE.SRGBColorSpace;
  planetTex.wrapS = THREE.RepeatWrapping;
  planetTex.anisotropy = 8;

  function drawPlanetBase() {
    const grad = ctx.createLinearGradient(0, 0, 0, 1024);
    grad.addColorStop(0, '#302585');
    grad.addColorStop(0.48, '#5b48e6');
    grad.addColorStop(0.82, '#a464f5');
    grad.addColorStop(1, '#ff7bc4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 2048, 1024);

    // Subtle crisp celestial coordinate grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 3;
    for (let y = 128; y < 1024; y += 128) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(2048, y); ctx.stroke();
    }
    for (let x = 0; x < 2048; x += 128) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1024); ctx.stroke();
    }

    // Stylized Pastel Anime Sky-Park Continents (clean visual art, zero meme text!)
    const islands = [
      { pts: [[260, 270], [450, 240], [540, 390], [420, 490], [250, 420]], col: '#46e0a0' },
      { pts: [[760, 300], [980, 275], [1060, 440], [920, 565], [750, 490]], col: '#ff8a7a' },
      { pts: [[1240, 250], [1500, 280], [1550, 450], [1360, 530], [1200, 405]], col: '#58c0ff' },
      { pts: [[1660, 470], [1880, 455], [1930, 630], [1760, 690], [1610, 600]], col: '#ffdf3b' },
      { pts: [[550, 620], [740, 585], [810, 725], [640, 770], [510, 700]], col: '#ff7bc4' },
    ];
    for (const isl of islands) {
      ctx.fillStyle = isl.col;
      ctx.beginPath();
      ctx.moveTo(isl.pts[0][0], isl.pts[0][1]);
      for (let i = 1; i < isl.pts.length; i++) ctx.lineTo(isl.pts[i][0], isl.pts[i][1]);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#1a1530';
      ctx.lineWidth = 8;
      ctx.stroke();
    }

    // Radiant 4-Point Star Constellations
    const drawStar = (x, y, s, col) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.28, y - s * 0.28);
      ctx.lineTo(x + s, y); ctx.lineTo(x + s * 0.28, y + s * 0.28);
      ctx.lineTo(x, y + s); ctx.lineTo(x - s * 0.28, y + s * 0.28);
      ctx.lineTo(x - s, y); ctx.lineTo(x - s * 0.28, y - s * 0.28);
      ctx.closePath();
      ctx.fill();
    };
    for (let i = 0; i < 48; i++) {
      const sx = (i * 197 + 80) % 2000;
      const sy = 90 + ((i * 131) % 840);
      drawStar(sx, sy, 10 + (i % 3) * 8, i % 2 === 0 ? '#fff6b3' : '#ffffff');
    }
    planetTex.needsUpdate = true;
  }
  drawPlanetBase();

  const sphereGeo = new THREE.SphereGeometry(R, 48, 36);
  const globeMesh = new THREE.Mesh(
    sphereGeo,
    createToonMaterial({ color: 0xffffff, map: planetTex, emissive: 0x352078, emissiveIntensity: 0.28 })
  );
  root.add(globeMesh);

  // 1B. Crisp Glowing Fresnel Atmospheric Aura Shell (Inner Twilight Rim + Outer Starlight Corona!)
  const atmoUniforms = {
    uTime: { value: 0 },
    uDashBlend: { value: 0 },
  };

  // Inner luminous Fresnel rim shell nestled cleanly inside the 1.028 comic ink contour
  const innerAtmoMat = new THREE.ShaderMaterial({
    uniforms: atmoUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
    toneMapped: false,
    vertexShader: `
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vLocalDir;
      void main() {
        vLocalDir = normalize(position);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uDashBlend;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vLocalDir;
      void main() {
        float ndv = clamp(dot(normalize(vNormalW), normalize(vViewDir)), 0.0, 1.0);
        float rim = pow(1.0 - ndv, 2.75);
        float crispBand = smoothstep(0.55, 0.92, 1.0 - ndv);
        float pulse = 0.92 + 0.08 * sin(uTime * 2.2 + vLocalDir.y * 4.0);
        vec3 cyanTop = vec3(0.32, 0.94, 1.0);
        vec3 sakuraBot = vec3(1.0, 0.48, 0.86);
        vec3 col = mix(sakuraBot, cyanTop, smoothstep(-0.65, 0.65, vLocalDir.y));
        float intensity = (rim * 0.62 + crispBand * 0.34) * pulse * mix(1.18, 0.95, uDashBlend);
        gl_FragColor = vec4(col * intensity, clamp(rim * 0.88, 0.0, 1.0));
      }
    `,
  });
  const innerAtmoShell = new THREE.Mesh(sphereGeo, innerAtmoMat);
  innerAtmoShell.scale.setScalar(1.012);
  innerAtmoShell.renderOrder = 2;
  root.add(innerAtmoShell);

  // Comic ink outer contour
  const rimMesh = new THREE.Mesh(
    sphereGeo,
    new THREE.MeshBasicMaterial({ color: PALETTE.inkDark, side: THREE.BackSide })
  );
  rimMesh.scale.setScalar(1.028);
  root.add(rimMesh);

  // Outer translucent atmospheric aura shell surrounding the planet silhouette (reads crisply on BOTH sky & #fbf8f1 cream!)
  const outerCoronaMat = new THREE.ShaderMaterial({
    uniforms: atmoUniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide,
    toneMapped: false,
    vertexShader: `
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vLocalDir;
      void main() {
        vLocalDir = normalize(position);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        // BackSide normal points outward from sphere center; view vector points toward camera
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uDashBlend;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vLocalDir;
      void main() {
        // On BackSide sphere shell (r = 1.155*R), planet ink limb (1.028*R) sits at cos(theta) = 0.456
        float facing = clamp(dot(-normalize(vNormalW), normalize(vViewDir)), 0.0, 1.0);
        float limbT = clamp(facing / 0.456, 0.0, 1.0);
        float halo = pow(limbT, 1.45) * smoothstep(0.0, 0.18, limbT);
        float crispInnerBand = smoothstep(0.58, 0.96, limbT) * 0.28;
        float breathe = 0.92 + 0.08 * sin(uTime * 1.9 - vLocalDir.x * 3.0);

        vec3 skyAura = mix(vec3(0.62, 0.46, 1.0), vec3(0.28, 0.92, 1.0), smoothstep(-0.55, 0.65, vLocalDir.y));
        // Rich twilight-violet to electric-cyan aura in dashboard so it pops vividly against #fbf8f1 warm cream!
        vec3 dashAura = mix(vec3(0.45, 0.28, 0.96), vec3(0.06, 0.76, 0.95), smoothstep(-0.55, 0.65, vLocalDir.y));
        vec3 col = mix(skyAura, dashAura, uDashBlend);
        float alpha = clamp((halo * mix(0.58, 0.64, uDashBlend) + crispInnerBand) * breathe, 0.0, 0.80);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
  const outerCoronaShell = new THREE.Mesh(sphereGeo, outerCoronaMat);
  outerCoronaShell.scale.setScalar(1.155);
  outerCoronaShell.renderOrder = 3;
  root.add(outerCoronaShell);

  // 1C. 7 Sculpted Sunlit Cel-Shaded 3D Cumulus Cloud Clusters Drifting in Low Orbit!
  const lowOrbitCloudsGroup = new THREE.Group();
  root.add(lowOrbitCloudsGroup);

  const puffGeo = new THREE.SphereGeometry(1.0, 14, 12);
  const shadowDiscGeo = new THREE.CircleGeometry(1.0, 14);
  // Crisp sunlit emissive lift compensates Lambert 1/PI so clouds read snow-white (never gray!) on #fbf8f1 cream
  const puffCreamMat = createToonMaterial({
    color: 0xffffff,
    emissive: 0xfffcf6,
    emissiveIntensity: 0.36,
    halftone: false,
    rim: false,
  });
  const puffSoftMat = createToonMaterial({
    color: 0xeaf2ff,
    emissive: 0xd8e6ff,
    emissiveIntensity: 0.28,
    halftone: false,
    rim: false,
  });
  const puffBellyMat = createToonMaterial({
    color: 0xb0c6ff,
    emissive: 0x6f86e8,
    emissiveIntensity: 0.20,
    halftone: false,
    rim: false,
  });
  const cloudGroundShadowMat = new THREE.MeshBasicMaterial({
    color: 0x181144,
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
  });

  // Mid-high latitude distribution keeps 4-5 fluffy clouds clearly visible above/below the Saturn rings at all times!
  const orbitCloudSpecs = [
    { lat: 0.56, lon: 0.20, alt: 1.155, scale: 1.38, drift: 0.16, bobPhase: 0.0 },
    { lat: -0.48, lon: 1.10, alt: 1.165, scale: 1.28, drift: 0.20, bobPhase: 1.1 },
    { lat: 0.38, lon: 2.00, alt: 1.145, scale: 1.22, drift: 0.14, bobPhase: 2.3 },
    { lat: -0.60, lon: 2.90, alt: 1.175, scale: 1.34, drift: 0.18, bobPhase: 3.4 },
    { lat: 0.64, lon: 3.80, alt: 1.150, scale: 1.44, drift: 0.22, bobPhase: 4.2 },
    { lat: -0.40, lon: 4.70, alt: 1.170, scale: 1.25, drift: 0.15, bobPhase: 5.1 },
    { lat: 0.46, lon: 5.60, alt: 1.160, scale: 1.32, drift: 0.19, bobPhase: 5.9 },
  ];

  const orbitClouds = [];
  for (let i = 0; i < orbitCloudSpecs.length; i++) {
    const sc = orbitCloudSpecs[i];
    const cluster = new THREE.Group();

    // Flat-ish lavender-blue cumulus belly hugging the planetary curvature
    const belly = new THREE.Mesh(puffGeo, puffBellyMat);
    belly.position.set(0, -0.10, 0);
    belly.scale.set(0.98, 0.28, 0.60);
    addInkOutline(belly, 0.068);
    cluster.add(belly);

    // Sculpted billowing sunlit cumulus puffs with crisp ink outlines
    const puffs = [
      [0.0, 0.17, 0.0, 0.56, 0.48, 0.48, puffCreamMat],
      [-0.50, 0.07, 0.05, 0.42, 0.36, 0.38, puffSoftMat],
      [0.52, 0.09, -0.04, 0.40, 0.35, 0.37, puffSoftMat],
      [-0.17, 0.36, -0.03, 0.36, 0.32, 0.34, puffCreamMat],
      [0.23, 0.30, 0.08, 0.32, 0.29, 0.31, puffCreamMat],
    ];
    for (const [px, py, pz, sx, sy, sz, mat] of puffs) {
      const p = new THREE.Mesh(puffGeo, mat);
      p.position.set(px, py, pz);
      p.scale.set(sx, sy, sz);
      addInkOutline(p, 0.075);
      cluster.add(p);
    }
    cluster.scale.setScalar(sc.scale);
    lowOrbitCloudsGroup.add(cluster);

    // Subtle orbital cloud shadow gliding right over the Star-Cat planet's continents!
    const groundShadow = new THREE.Mesh(shadowDiscGeo, cloudGroundShadowMat);
    groundShadow.scale.set(0.88 * sc.scale, 0.52 * sc.scale, 1);
    groundShadow.renderOrder = 1;
    lowOrbitCloudsGroup.add(groundShadow);

    orbitClouds.push({ ...sc, cluster, groundShadow });
  }

  // Helper vectors for zero-GC orbital cloud orientation updates
  const _radial = new THREE.Vector3();
  const _east = new THREE.Vector3();
  const _north = new THREE.Vector3();
  const _basis = new THREE.Matrix4();

  function updateOrbitCloudPose(elapsed) {
    for (const c of orbitClouds) {
      const lon = c.lon + elapsed * c.drift;
      const lat = c.lat + Math.sin(elapsed * 0.9 + c.bobPhase) * 0.035;
      const altR = R * (c.alt + Math.sin(elapsed * 1.4 + c.bobPhase) * 0.010);

      const cosLat = Math.cos(lat);
      _radial.set(cosLat * Math.cos(lon), Math.sin(lat), cosLat * Math.sin(lon)).normalize();
      _east.set(-Math.sin(lon), 0, Math.cos(lon)).normalize();
      _north.crossVectors(_east, _radial).normalize();
      _east.crossVectors(_radial, _north).normalize();

      // Orient cloud so +X = orbital drift forward, +Y = radially outward from planet center, +Z = latitudinal
      _basis.makeBasis(_east, _radial, _north);
      c.cluster.quaternion.setFromRotationMatrix(_basis);
      c.cluster.scale.setScalar(c.scale);
      c.cluster.position.copy(_radial).multiplyScalar(altR);

      // Project matching soft shadow tangent to the planet surface (CircleGeometry +Z = _radial)
      _basis.makeBasis(_east, _north, _radial);
      c.groundShadow.quaternion.setFromRotationMatrix(_basis);
      c.groundShadow.position.copy(_radial).multiplyScalar(R * 1.015);
    }
  }

  // 2. Clean 360° Wrap-Around Holographic Saturn Ticker Rings (Outer FrontSide Text + Clean Non-Mirrored Inner Lining!)
  const makeRingTex = (bg, border, fg, text) => {
    const c = document.createElement('canvas');
    c.width = 4096;
    c.height = 128;
    const rc = c.getContext('2d');
    rc.fillStyle = bg;
    rc.fillRect(0, 0, 4096, 128);
    rc.fillStyle = border;
    rc.fillRect(0, 0, 4096, 11);
    rc.fillRect(0, 117, 4096, 11);
    rc.fillStyle = fg;
    rc.font = '900 46px Inter, sans-serif';
    rc.textAlign = 'center';
    rc.textBaseline = 'middle';
    const rawW = Math.ceil(rc.measureText(text).width) + 56;
    const reps = Math.max(4, Math.floor(4096 / rawW));
    const unitW = 4096 / reps;
    for (let i = 0; i < reps; i++) {
      rc.fillText(text, (i + 0.5) * unitW, 66);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.anisotropy = 8;
    return tex;
  };

  const makeRingInnerLiningTex = (bg, border, dashCol, starCol) => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 128;
    const rc = c.getContext('2d');
    rc.fillStyle = bg;
    rc.fillRect(0, 0, 1024, 128);
    rc.fillStyle = border;
    rc.fillRect(0, 0, 1024, 11);
    rc.fillRect(0, 117, 1024, 11);
    // Clean symmetric graphic dashes & 4-point star emblems (zero backwards text on inner ring wall!)
    rc.fillStyle = dashCol;
    for (let x = 24; x < 1024; x += 128) {
      rc.fillRect(x, 56, 52, 16);
      rc.fillStyle = starCol;
      const sx = x + 90, sy = 64, sr = 18;
      rc.beginPath();
      rc.moveTo(sx, sy - sr); rc.lineTo(sx + sr * 0.3, sy - sr * 0.3);
      rc.lineTo(sx + sr, sy); rc.lineTo(sx + sr * 0.3, sy + sr * 0.3);
      rc.lineTo(sx, sy + sr); rc.lineTo(sx - sr * 0.3, sy + sr * 0.3);
      rc.lineTo(sx - sr, sy); rc.lineTo(sx - sr * 0.3, sy - sr * 0.3);
      rc.closePath();
      rc.fill();
      rc.fillStyle = dashCol;
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    return tex;
  };

  const buildTwoSidedRingBand = (radius, height, outerTex, innerTex, rx, rz) => {
    const g = new THREE.Group();
    const outerMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, height, 64, 1, true),
      new THREE.MeshBasicMaterial({ map: outerTex, side: THREE.FrontSide })
    );
    const innerMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.996, radius * 0.996, height, 64, 1, true),
      new THREE.MeshBasicMaterial({ map: innerTex, side: THREE.BackSide })
    );
    g.add(outerMesh, innerMesh);
    g.rotation.set(rx, 0, rz);
    return g;
  };

  const ringBandA = buildTwoSidedRingBand(
    R * 1.36,
    1.3,
    makeRingTex('#ffdf3b', '#1a1530', '#1a1530', '✦ STAR-CAT SKATEPARK ★ SKYLINE RUN'),
    makeRingInnerLiningTex('#e5c229', '#1a1530', 'rgba(26, 21, 48, 0.42)', '#1a1530'),
    0.28,
    -0.24
  );
  root.add(ringBandA);

  const ringBandB = buildTwoSidedRingBand(
    R * 1.54,
    1.0,
    makeRingTex('#1a1530', '#20e0d0', '#ffffff', '★ RIDE THE STARS ✦ CEL-SHADED PARK'),
    makeRingInnerLiningTex('#241c44', '#20e0d0', 'rgba(32, 224, 208, 0.48)', '#ffdf3b'),
    -0.26,
    0.22
  );
  root.add(ringBandB);

  // 3. Orbiting Luminous Starlight Arcs + Mini Golden Star Moon Satellite!
  const arcsGroup = new THREE.Group();
  root.add(arcsGroup);
  const arcColors = [PALETTE.neonPink, PALETTE.neonCyan, PALETTE.neonYellow, PALETTE.mintGreen, PALETTE.neonOrange];
  const arcPairs = [
    [[0.4, 2.2], [0.6, -1.8]],
    [[0.1, 1.6], [0.5, -1.1]],
    [[0.75, 0.1], [0.35, 2.4]],
    [[-0.5, 2.5], [0.1, 1.7]],
    [[0.55, -1.9], [0.75, 0.1]],
  ];
  const latLon = (lat, lon, radius) => new THREE.Vector3(
    radius * Math.cos(lat) * Math.cos(lon),
    radius * Math.sin(lat),
    radius * Math.cos(lat) * Math.sin(lon)
  );
  const arcMeshes = [];
  for (let i = 0; i < arcPairs.length; i++) {
    const [[la, loa], [lb, lob]] = arcPairs[i];
    const pA = latLon(la, loa, R * 1.01);
    const pB = latLon(lb, lob, R * 1.01);
    const mid = pA.clone().add(pB).multiplyScalar(0.5).normalize().multiplyScalar(R * 1.3);
    const curve = new THREE.QuadraticBezierCurve3(pA, mid, pB);
    const col = arcColors[i % arcColors.length];
    arcsGroup.add(new THREE.Mesh(
      new THREE.TubeGeometry(curve, 32, 0.11, 6, false),
      new THREE.MeshBasicMaterial({ color: col })
    ));

    const pulse = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.45, 0),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(1.45), toneMapped: false })
    );
    addInkOutline(pulse, 0.2, col);
    arcsGroup.add(pulse);
    arcMeshes.push({ curve, pulse, phase: i * 0.22, speed: 0.36 + (i % 3) * 0.1 });
  }

  // Orbiting Cute Sculpted 4-Point Golden Star Satellite (matches the park's golden stars!)
  const miniStar = new THREE.Group();
  const msMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffe966).multiplyScalar(1.4), toneMapped: false });
  const msV = new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), msMat);
  msV.scale.set(0.42, 1.45, 0.42);
  addInkOutline(msV, 0.12);
  const msH = new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), msMat);
  msH.scale.set(1.45, 0.42, 0.42);
  addInkOutline(msH, 0.12);
  const msRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.65, 0.08, 8, 24),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0x52f2ff).multiplyScalar(1.35), toneMapped: false })
  );
  msRing.rotation.x = Math.PI / 2.6;
  miniStar.add(msV, msH, msRing);
  root.add(miniStar);

  // Orbiting Twinkling HDR Stardust Halo Ring (extra showcase magic in Planet Summary view!)
  const dustGroup = new THREE.Group();
  dustGroup.rotation.set(0.32, 0, -0.18);
  const dustGeo = new THREE.OctahedronGeometry(0.18, 0);
  const dustMatA = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffe866).multiplyScalar(1.4), toneMapped: false });
  const dustMatB = new THREE.MeshBasicMaterial({ color: new THREE.Color(0x6cf6ff).multiplyScalar(1.38), toneMapped: false });
  for (let i = 0; i < 44; i++) {
    const ang = (i / 44) * Math.PI * 2;
    const rad = R * (1.58 + (i % 5) * 0.08);
    const d = new THREE.Mesh(dustGeo, i % 2 === 0 ? dustMatA : dustMatB);
    d.position.set(Math.cos(ang) * rad, ((i % 7) - 3) * 0.52, Math.sin(ang) * rad);
    d.scale.setScalar(0.65 + (i % 3) * 0.4);
    dustGroup.add(d);
  }
  root.add(dustGroup);

  updateOrbitCloudPose(0);

  let dragVelY = 0;
  let dragVelX = 0;

  return {
    root,
    globeMesh,
    setLiveMetrics() {},
    addDragSpin(dx, dy) {
      dragVelY += dx * 0.011;
      dragVelX = THREE.MathUtils.clamp(dragVelX + dy * 0.008, -0.45, 0.45);
    },
    setDashboardTransition(t) {
      root.rotation.z = THREE.MathUtils.lerp(0.08, 0.12, t);
      atmoUniforms.uDashBlend.value = t;
    },
    update(dt, elapsed, dashboardBlend = 0) {
      atmoUniforms.uTime.value = elapsed;
      atmoUniforms.uDashBlend.value = dashboardBlend;

      globeMesh.rotation.y += dt * 0.28 + dragVelY;
      globeMesh.rotation.x = THREE.MathUtils.clamp(globeMesh.rotation.x + dragVelX, -0.55, 0.55);
      dragVelY *= Math.pow(0.08, dt);
      dragVelX *= Math.pow(0.08, dt);
      if (dashboardBlend < 0.2) globeMesh.rotation.x = THREE.MathUtils.lerp(globeMesh.rotation.x, 0, Math.min(1, dt * 4));

      arcsGroup.rotation.y = globeMesh.rotation.y;
      arcsGroup.rotation.x = globeMesh.rotation.x;

      // Low-orbit cumulus clouds follow planetary tilt/spin plus gentle atmospheric super-rotation!
      lowOrbitCloudsGroup.rotation.y = globeMesh.rotation.y;
      lowOrbitCloudsGroup.rotation.x = globeMesh.rotation.x;
      updateOrbitCloudPose(elapsed);

      ringBandA.rotation.y -= dt * 0.40 - dragVelY * 0.4;
      ringBandB.rotation.y += dt * 0.32 + dragVelY * 0.3;
      dustGroup.rotation.y += dt * 0.22;

      const bob = Math.sin(elapsed * 1.5) * 0.48 * (1 - dashboardBlend);
      root.position.y = TRACK.globePos.y + bob;

      // Orbit the golden star satellite around the planet
      miniStar.position.set(
        Math.cos(elapsed * 0.85) * (R * 1.72),
        Math.sin(elapsed * 1.2) * 3.8,
        Math.sin(elapsed * 0.85) * (R * 1.72)
      );
      miniStar.rotation.y += dt * 3;
      miniStar.rotation.z += dt * 2;

      for (const a of arcMeshes) {
        const u = (elapsed * a.speed + a.phase) % 1;
        a.pulse.position.copy(a.curve.getPoint(u));
        a.pulse.rotation.y += dt * 5;
      }
    },
  };
}
