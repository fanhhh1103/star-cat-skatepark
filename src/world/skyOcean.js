import * as THREE from 'three';
import { PALETTE } from '../constants.js';
import { createToonMaterial, addInkOutline, addInkEdges, updateToonShaders } from '../render/toonMaterial.js';

/**
 * Rich, Living Anime Sky-Island World!
 * - Makoto-Shinkai cobalt-to-sakura-peach sky dome with radiant golden sun halo & subtle crepuscular glow
 * - Layered billowing cloud sea with drifting cel cloud-shadow waves & glittering golden sun-path shimmer
 * - Detailed terraced floating sky-islands with cascading sky-waterfalls, mini sakura trees & spinning pastel flower-pinwheel windmills!
 * - 3 graceful translucent sky-wind current ribbons curving lazily between the floating islands
 * - LIVE GLIDING PASTEL SKY-MONORAIL TRAIN cruising along a curved viaduct in the mid-distance!
 * - Flock of soaring cel-shaded white sky-birds + drifting cat-ear hot-air balloons!
 */
export function createSkyAndOcean(scene) {
  const group = new THREE.Group();
  scene.add(group);

  const sunDirVec = new THREE.Vector3(0.45, 0.36, -0.82).normalize();

  // 1. Radiant Anime Sky Dome with Warm Sun Glow Halo
  const skyUniforms = {
    uTopColor: { value: new THREE.Color(PALETTE.skyTop) },
    uMidColor: { value: new THREE.Color(PALETTE.skyMid) },
    uHorizonColor: { value: new THREE.Color(PALETTE.skyHorizon) },
    uDashColor: { value: new THREE.Color(PALETTE.dashboardCream) },
    uSunDir: { value: sunDirVec.clone() },
    uWhiteFade: { value: 0.0 },
  };
  const skyMat = new THREE.ShaderMaterial({
    uniforms: skyUniforms,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uDashColor;
      uniform vec3 uSunDir;
      uniform float uWhiteFade;
      varying vec3 vWorldPos;
      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y, -0.2, 1.0);
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(-0.02, 0.24, h));
        col = mix(col, uTopColor, smoothstep(0.18, 0.78, h));

        // Dreamy anime golden sun disc & soft atmospheric sunbeam halo!
        float sunDot = max(dot(dir, uSunDir), 0.0);
        float sunHalo = pow(sunDot, 14.0) * 0.40;
        float sunCore = smoothstep(0.9965, 0.999, sunDot) * 1.45;
        col += vec3(1.0, 0.94, 0.80) * (sunHalo + sunCore);

        col = mix(col, uDashColor, uWhiteFade);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  group.add(new THREE.Mesh(new THREE.SphereGeometry(540, 32, 20), skyMat));

  // 2. Layered Pastel Cloud Sea Below with Rich Azure Contrast, Cloud-Shadow Waves & Sun-Path Sparkles!
  const cloudSeaUniforms = {
    uTime: { value: 0 },
    uFade: { value: 1.0 },
    uSunDir: { value: sunDirVec.clone() },
    uSeaDeep: { value: new THREE.Color(0x4ea0f2) },
    uSeaMid: { value: new THREE.Color(0x7cc0ff) },
    uSeaCrest: { value: new THREE.Color(0xedf6ff) },
    uSeaShadow: { value: new THREE.Color(0x3a82dc) },
    uSeaHorizon: { value: new THREE.Color(0xffdae8) },
  };
  const cloudSeaMat = new THREE.ShaderMaterial({
    uniforms: cloudSeaUniforms,
    transparent: true,
    vertexShader: `
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uFade;
      uniform vec3 uSunDir;
      uniform vec3 uSeaDeep;
      uniform vec3 uSeaMid;
      uniform vec3 uSeaCrest;
      uniform vec3 uSeaShadow;
      uniform vec3 uSeaHorizon;
      varying vec3 vWorld;
      void main() {
        // Multi-scale billowing cel-stepped cloud sea waves (rich sky-blue troughs + crisp white crests)
        float w1 = sin(vWorld.x * 0.034 + uTime * 0.24) * cos(vWorld.z * 0.028 - uTime * 0.18);
        float w2 = sin((vWorld.x - vWorld.z) * 0.048 - uTime * 0.30);
        float w3 = cos(vWorld.x * 0.082 + vWorld.z * 0.056 + uTime * 0.42);
        float rawWave = w1 * 0.54 + w2 * 0.30 + w3 * 0.16;
        float midBand = smoothstep(-0.18, 0.02, rawWave);
        float crestBand = smoothstep(0.32, 0.46, rawWave);

        // Slow drifting atmospheric cloud-shadow bands sweeping gently across the sea of clouds
        float shadowSweep = sin(vWorld.x * 0.017 - vWorld.z * 0.020 + uTime * 0.15
                              + 0.45 * sin(vWorld.z * 0.028 + uTime * 0.10));
        float deepShadowMask = smoothstep(0.22, 0.58, shadowSweep);

        vec3 col = mix(uSeaDeep, uSeaMid, midBand);
        col = mix(col, uSeaShadow, deepShadowMask * (1.0 - crestBand) * 0.55);
        col = mix(col, uSeaCrest, crestBand * 0.88);

        // Golden sun-path corridor kept strictly < 1.00 linear so cloud sea NEVER washes out white railings!
        vec2 toFragXZ = normalize(vWorld.xz - cameraPosition.xz + vec2(0.0001));
        vec2 sunXZ = normalize(uSunDir.xz);
        float sunPathAlign = max(dot(toFragXZ, sunXZ), 0.0);
        float distFade = smoothstep(30.0, 140.0, length(vWorld.xz - cameraPosition.xz))
                       * (1.0 - smoothstep(330.0, 470.0, length(vWorld.xz)));
        float sunCorridor = pow(sunPathAlign, 11.0) * distFade;
        col = min(col + vec3(0.95, 0.86, 0.62) * (sunCorridor * 0.12), vec3(0.98));

        // Pinpoint wave-crest diamond glints (selective sparkle without broad horizon white-out)
        float rippleA = sin(vWorld.x * 0.29 + vWorld.z * 0.21 + uTime * 1.9);
        float rippleB = cos(vWorld.x * 0.23 - vWorld.z * 0.33 - uTime * 1.5);
        float sparkle = smoothstep(0.91, 0.992, rippleA * rippleB) * pow(sunPathAlign, 5.0) * distFade;
        col += vec3(1.0, 0.96, 0.78) * (sparkle * 0.28);

        float farFade = smoothstep(290.0, 475.0, length(vWorld.xz));
        col = mix(col, uSeaHorizon, farFade * 0.72);
        gl_FragColor = vec4(col, uFade);
      }
    `,
  });
  const cloudSea = new THREE.Mesh(new THREE.PlaneGeometry(940, 940), cloudSeaMat);
  cloudSea.rotation.x = -Math.PI / 2;
  cloudSea.position.set(0, -15, -120);
  group.add(cloudSea);

  // 3. Sculpted Flat-Bottomed Ghibli/Shinkai Cumulus Cloud Towers + High-Altitude Contrails!
  const cloudsGroup = new THREE.Group();
  group.add(cloudsGroup);
  const cloudTopMat = new THREE.MeshBasicMaterial({ color: 0xfffdff });
  const cloudBaseMat = new THREE.MeshBasicMaterial({ color: 0xc2d8ff });
  const cloudMidMat = new THREE.MeshBasicMaterial({ color: 0xe6f0ff });
  const cloudSpecs = [
    { x: -115, y: 54, z: -265, s: 2.1 },
    { x: 16, y: 68, z: -310, s: 2.5 },
    { x: 128, y: 48, z: -245, s: 2.0 },
    { x: 175, y: 32, z: -135, s: 1.65 },
    { x: -165, y: 44, z: -130, s: 1.55 },
    { x: 102, y: 20, z: -62, s: 1.25 },
    { x: -88, y: 24, z: -55, s: 1.2 },
  ];
  const cloudPuffs = [];
  for (const cfg of cloudSpecs) {
    const cg = new THREE.Group();
    const basePuffs = [
      [-10.5, -2.5, -0.8, 6.2], [0, -2.4, -0.8, 8.2], [10.8, -2.5, -0.8, 6.2],
    ];
    for (const [px, py, pz, r] of basePuffs) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), cloudBaseMat);
      m.position.set(px, py, pz);
      m.scale.set(1.45, 0.36, 0.85);
      cg.add(m);
    }
    const midPuffs = [
      [-10.2, -1.2, -0.2, 5.4], [10.4, -1.1, -0.2, 5.4], [0, -0.9, -0.1, 6.8],
    ];
    for (const [px, py, pz, r] of midPuffs) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), cloudMidMat);
      m.position.set(px, py, pz);
      m.scale.set(1.3, 0.62, 0.86);
      cg.add(m);
    }
    const topPuffs = [
      [0, 3.2, 0, 8.6], [-7.4, 1.2, 0.4, 6.2], [7.8, 1.4, -0.4, 6.0],
      [-2.8, 7.6, 0.3, 5.8], [3.6, 6.2, -0.4, 5.0], [14.2, -1.4, 0, 3.8], [-14.0, -1.5, 0, 3.6],
    ];
    for (const [px, py, pz, r] of topPuffs) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 12), cloudTopMat);
      m.position.set(px, py, pz);
      m.scale.set(1.18, 0.92, 0.88);
      cg.add(m);
    }
    cg.position.set(cfg.x, cfg.y, cfg.z);
    cg.scale.setScalar(cfg.s);
    cg.userData = { baseX: cfg.x, speed: 0.45 + Math.random() * 0.45 };
    cloudsGroup.add(cg);
    cloudPuffs.push(cg);
  }

  // Subtle high-altitude anime contrail streaks cutting across the cobalt summer sky!
  const contrailMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.42, side: THREE.DoubleSide });
  for (const [cx, cy, cz, rz, len] of [[-42, 108, -280, -0.34, 140], [52, 92, -260, -0.26, 110]]) {
    const streak = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.65), contrailMat);
    streak.position.set(cx, cy, cz);
    streak.rotation.z = rz;
    cloudsGroup.add(streak);
  }

  // 3B. Distant Atmospheric Anime Metropolis Skyline (Massive Shinkai/JSR Background Depth!)
  const skylineGroup = new THREE.Group();
  cloudsGroup.add(skylineGroup);
  const farTowerMatA = new THREE.MeshBasicMaterial({ color: 0x8cc8ff, transparent: true, opacity: 0.82 });
  const farTowerMatB = new THREE.MeshBasicMaterial({ color: 0xa6d2ff, transparent: true, opacity: 0.75 });
  const farHighlightMat = new THREE.MeshBasicMaterial({ color: 0xdff1ff, transparent: true, opacity: 0.72 });
  const skylineTowers = [
    { x: -112, z: -90, w: 18, h: 68, d: 18, spire: true },
    { x: -94, z: -125, w: 22, h: 86, d: 20, spire: false },
    { x: -126, z: -160, w: 26, h: 102, d: 24, spire: true },
    { x: -88, z: -205, w: 20, h: 74, d: 18, spire: false },
    { x: -135, z: -238, w: 30, h: 94, d: 22, spire: true },
    { x: -58, z: -275, w: 24, h: 64, d: 20, spire: false },
    { x: 132, z: -250, w: 20, h: 52, d: 18, spire: true },
    { x: 158, z: -215, w: 16, h: 42, d: 16, spire: false },
  ];
  for (let i = 0; i < skylineTowers.length; i++) {
    const t = skylineTowers[i];
    const tg = new THREE.Group();
    const b = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.d), i % 2 === 0 ? farTowerMatA : farTowerMatB);
    b.position.y = t.h / 2 - 18;
    tg.add(b);
    const sideLit = new THREE.Mesh(new THREE.BoxGeometry(1.4, t.h - 4, t.d * 0.88), farHighlightMat);
    sideLit.position.set(t.w / 2 + 0.4, t.h / 2 - 18, 0);
    tg.add(sideLit);
    if (t.spire) {
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 2.2, 22, 6), farHighlightMat);
      spire.position.y = t.h - 8;
      tg.add(spire);
    }
    tg.position.set(t.x, 0, t.z);
    skylineGroup.add(tg);
  }
  const farBridgeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-120, 26, -70),
    new THREE.Vector3(-92, 29, -155),
    new THREE.Vector3(-62, 25, -245),
  ]);
  const farBridge = new THREE.Mesh(new THREE.TubeGeometry(farBridgeCurve, 28, 1.4, 6, false), farHighlightMat);
  skylineGroup.add(farBridge);

  // 4. Detailed Floating Sky-Islands + Original Pastel Anime Flower-Pinwheel Windmills!
  const skyProps = new THREE.Group();
  group.add(skyProps);
  const floaters = [];
  const pinwheelRotors = [];
  const wfUniforms = { uTime: { value: 0 } };
  const skyWfMat = new THREE.ShaderMaterial({
    uniforms: wfUniforms,
    transparent: true,
    side: THREE.DoubleSide,
    vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        float streak = step(0.55, fract(vUv.y * 3.5 + uTime * 1.6 + sin(vUv.x * 16.0) * 0.25));
        float alpha = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.85, vUv.y);
        vec3 col = mix(vec3(0.32, 0.88, 0.99), vec3(0.98, 0.99, 1.0), streak * 0.72);
        gl_FragColor = vec4(col, alpha * 0.9);
      }
    `,
  });

  // Helper: 100% Original Pastel Anime 6-Petal Sakura/Daisy Flower-Pinwheel Windmill Cottage
  const towerWallMat = createToonMaterial({ color: 0xfff8ef });
  const hubGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffe66b).multiplyScalar(1.28), toneMapped: false });
  const atticWinMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff0a6).multiplyScalar(1.32), toneMapped: false });
  const petalGeo = new THREE.SphereGeometry(1.0, 12, 10);

  function buildFlowerPinwheelMill(roofHex, petalHexA, petalHexB, yawTowardPark, spinSpeed) {
    const mill = new THREE.Group();

    // Cozy tapered storybook cottage tower
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.55, 5.2, 8), towerWallMat);
    tower.position.y = 2.6;
    addInkOutline(tower, 0.045);
    mill.add(tower);

    // Conical pastel witch/storybook roof cap
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.52, 2.1, 8), createToonMaterial({ color: roofHex }));
    roof.position.y = 6.1;
    addInkOutline(roof, 0.05);
    mill.add(roof);

    // Warm sunlit round attic window
    const atticWin = new THREE.Mesh(new THREE.CircleGeometry(0.42, 12), atticWinMat);
    atticWin.position.set(0, 3.1, 1.32);
    mill.add(atticWin);

    // Axle beam projecting from upper gable
    const axle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 1.15, 8),
      createToonMaterial({ color: PALETTE.woodWarm })
    );
    axle.rotation.x = Math.PI / 2;
    axle.position.set(0, 4.85, 1.35);
    mill.add(axle);

    // Spinning 6-petal rounded flower-pinwheel rotor!
    const rotor = new THREE.Group();
    rotor.position.set(0, 4.85, 1.92);

    const pMatA = createToonMaterial({ color: petalHexA });
    const pMatB = createToonMaterial({ color: petalHexB });
    for (let p = 0; p < 6; p++) {
      const spoke = new THREE.Group();
      spoke.rotation.z = (p / 6) * Math.PI * 2;

      const petal = new THREE.Mesh(petalGeo, p % 2 === 0 ? pMatA : pMatB);
      petal.position.y = 1.62;
      petal.scale.set(0.62, 1.38, 0.16);
      petal.rotation.y = 0.28; // cupped pinwheel pitch
      addInkOutline(petal, 0.06);
      spoke.add(petal);
      rotor.add(spoke);
    }

    const hub = new THREE.Mesh(new THREE.SphereGeometry(0.56, 12, 10), hubGlowMat);
    hub.scale.set(1, 1, 0.55);
    addInkOutline(hub, 0.08);
    rotor.add(hub);

    mill.add(rotor);
    mill.rotation.y = yawTowardPark;
    pinwheelRotors.push({ rotor, spinSpeed });
    return mill;
  }

  const islandSpecs = [
    {
      x: 54, y: 6, z: -60, s: 1.15, grass: PALETTE.mintGreen, waterfall: true,
      pinwheel: { roof: PALETTE.neonPurple, pA: 0xff8ec6, pB: 0xfff3b0, yaw: -0.62, spin: 1.45 },
    },
    {
      x: 68, y: 15, z: -136, s: 1.45, grass: PALETTE.peachCoral, waterfall: true,
      pinwheel: { roof: PALETTE.neonCyan, pA: 0x70f2d6, pB: 0xffb5d8, yaw: -0.48, spin: -1.25 },
    },
    {
      x: 46, y: 9, z: -208, s: 1.25, grass: PALETTE.neonYellow, waterfall: false,
      pinwheel: { roof: PALETTE.neonPink, pA: 0xb794ff, pB: 0x80e5ff, yaw: -0.25, spin: 1.35 },
    },
    {
      x: -66, y: 13, z: -182, s: 1.35, grass: PALETTE.neonCyan, waterfall: true,
      pinwheel: { roof: PALETTE.peachCoral, pA: 0xffe066, pB: 0xff8ec6, yaw: 0.52, spin: 1.30 },
    },
    { x: -58, y: 5, z: -98, s: 1.0, grass: PALETTE.mintGreen, waterfall: false, pinwheel: null },
  ];

  for (let i = 0; i < islandSpecs.length; i++) {
    const is = islandSpecs[i];
    const ig = new THREE.Group();

    const rockMain = new THREE.Mesh(
      new THREE.CylinderGeometry(8.2, 2.2, 10.5, 8),
      createToonMaterial({ color: 0xe6cdb8 })
    );
    rockMain.position.y = -5.2;
    addInkOutline(rockMain, 0.032);
    ig.add(rockMain);

    const rockSub = new THREE.Mesh(
      new THREE.ConeGeometry(4.5, 8.5, 6),
      createToonMaterial({ color: 0xd4b69f })
    );
    rockSub.rotation.x = Math.PI;
    rockSub.position.set(-3.2, -9.2, 2.0);
    addInkOutline(rockSub, 0.04);
    ig.add(rockSub);

    const grass = new THREE.Mesh(
      new THREE.CylinderGeometry(8.8, 8.3, 1.9, 8),
      createToonMaterial({ color: is.grass })
    );
    grass.position.y = 0.7;
    addInkOutline(grass, 0.03);
    ig.add(grass);

    // Cute miniature sakura tree
    const miniTrunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.5, 3.8, 6),
      createToonMaterial({ color: 0x6f4b4a })
    );
    miniTrunk.position.set(2.4, 3.4, -1.4);
    ig.add(miniTrunk);
    const miniCrown = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.7, 1),
      createToonMaterial({ color: 0xffb3da })
    );
    miniCrown.position.set(2.4, 5.8, -1.4);
    addInkOutline(miniCrown, 0.05, 0x703464);
    ig.add(miniCrown);

    // Original Pastel Anime Flower-Pinwheel Windmill atop floating sky-islands!
    if (is.pinwheel) {
      const pw = is.pinwheel;
      const mill = buildFlowerPinwheelMill(pw.roof, pw.pA, pw.pB, pw.yaw, pw.spin);
      mill.position.set(-2.6, 1.55, 2.1);
      ig.add(mill);
    }

    if (is.waterfall) {
      const wf = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 18), skyWfMat);
      wf.position.set(-7.6, -8.5, 2.4);
      wf.rotation.y = -0.65;
      ig.add(wf);
    }

    // Orbiting luminous sky ring
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(4.2, 0.22, 8, 28),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff0a0).multiplyScalar(1.32), toneMapped: false })
    );
    halo.position.y = 11.4;
    halo.rotation.x = 1.15;
    ig.add(halo);

    ig.position.set(is.x, is.y, is.z);
    ig.scale.setScalar(is.s);
    ig.userData = { baseY: is.y, phase: i * 1.4, speed: 0.65 + (i % 3) * 0.18, halo };
    skyProps.add(ig);
    floaters.push(ig);
  }

  // 4B. 3 Graceful Translucent Sky-Wind Current Ribbons Curving Lazily Between the Floating Islands!
  const windRibbonUniforms = { uTime: { value: 0 } };
  const makeWindRibbonMat = (tintHex, speed, phase) => new THREE.ShaderMaterial({
    uniforms: {
      uTime: windRibbonUniforms.uTime,
      uTint: { value: new THREE.Color(tintHex) },
      uSpeed: { value: speed },
      uPhase: { value: phase },
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uTint;
      uniform float uSpeed;
      uniform float uPhase;
      varying vec2 vUv;
      void main() {
        // Tapered ends & crisp cel-styled ribbon cross-section
        float endFade = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
        float crossSin = sin(vUv.y * 3.14159265);
        float crossFade = pow(max(crossSin, 0.0), 0.65);
        float coreSpine = smoothstep(0.68, 0.94, crossSin);

        // Lazy flowing anime breeze gusts gliding smoothly along the curve
        float streamA = smoothstep(0.16, 0.82, 0.5 + 0.5 * sin((vUv.x * 2.1 - uTime * uSpeed + uPhase) * 6.2831853));
        float streamB = smoothstep(0.40, 0.94, 0.5 + 0.5 * cos((vUv.x * 3.4 - uTime * (uSpeed * 1.35) - uPhase) * 6.2831853));
        float alpha = endFade * crossFade * (0.24 + 0.36 * streamA + 0.24 * streamB + 0.16 * coreSpine);
        vec3 col = min(mix(uTint, vec3(0.98, 0.99, 1.0), 0.45 + 0.45 * max(streamB, coreSpine)), vec3(1.01));
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.82));
      }
    `,
  });

  const windRibbonSpecs = [
    {
      pts: [
        new THREE.Vector3(27, 9.5, -18),
        new THREE.Vector3(45, 13.5, -54),
        new THREE.Vector3(59, 20.0, -94),
        new THREE.Vector3(52, 17.5, -136),
      ],
      radius: 0.86,
      tint: 0x7ef2ff,
      speed: 0.24,
      phase: 0.0,
    },
    {
      pts: [
        new THREE.Vector3(55, 22, -118),
        new THREE.Vector3(42, 26, -162),
        new THREE.Vector3(28, 21, -202),
        new THREE.Vector3(4, 24, -234),
      ],
      radius: 0.92,
      tint: 0xffbfe8,
      speed: 0.20,
      phase: 0.37,
    },
    {
      pts: [
        new THREE.Vector3(-34, 13, -54),
        new THREE.Vector3(-52, 18, -94),
        new THREE.Vector3(-45, 23, -136),
        new THREE.Vector3(-57, 20, -176),
      ],
      radius: 0.88,
      tint: 0x8ef6e4,
      speed: 0.22,
      phase: 0.71,
    },
  ];

  for (const wr of windRibbonSpecs) {
    const curve = new THREE.CatmullRomCurve3(wr.pts);
    const tubeGeo = new THREE.TubeGeometry(curve, 56, wr.radius, 8, false);
    const ribbonMesh = new THREE.Mesh(tubeGeo, makeWindRibbonMat(wr.tint, wr.speed, wr.phase));
    ribbonMesh.scale.set(1, 0.28, 1); // crisp graceful flat wind-ribbon silhouette
    skyProps.add(ribbonMesh);
  }

  // 5. LIVE GLIDING PASTEL ANIME SKY-MONORAIL TRAIN ON PROPERLY ALIGNED SKY VIADUCT!
  const monoCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(38, 16, 25),
    new THREE.Vector3(41, 17, -50),
    new THREE.Vector3(46, 18, -125),
    new THREE.Vector3(38, 17, -205),
    new THREE.Vector3(14, 16, -255),
  ]);
  const monoTrack = new THREE.Mesh(
    new THREE.TubeGeometry(monoCurve, 56, 0.72, 6, false),
    createToonMaterial({ color: 0xdfd4ff })
  );
  addInkEdges(monoTrack, 24);
  skyProps.add(monoTrack);

  const pylonMat = createToonMaterial({ color: 0xf4efff });
  for (const frac of [0.14, 0.34, 0.54, 0.74, 0.90]) {
    const pt = monoCurve.getPointAt(frac);
    const pylonH = pt.y + 16;
    const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.75, pylonH, 8), pylonMat);
    pylon.position.set(pt.x, pt.y - pylonH / 2 - 0.5, pt.z);
    addInkOutline(pylon, 0.08);
    skyProps.add(pylon);
    const collar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.65, 2.2), createToonMaterial({ color: PALETTE.neonPurple }));
    collar.position.set(pt.x, pt.y - 0.9, pt.z);
    addInkEdges(collar, 25);
    skyProps.add(collar);
  }

  const trainCars = [];
  const carColors = [PALETTE.neonCyan, 0xfffcf6, PALETTE.neonPink];
  const carWinMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff4a8).multiplyScalar(1.36), toneMapped: false });
  for (let c = 0; c < 3; c++) {
    const car = new THREE.Group();
    const shell = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 2.0, 5.4),
      createToonMaterial({ color: carColors[c] })
    );
    shell.position.y = 1.55;
    addInkOutline(shell, 0.05);
    car.add(shell);
    const win = new THREE.Mesh(
      new THREE.BoxGeometry(2.18, 0.72, 4.4),
      carWinMat
    );
    win.position.y = 1.8;
    car.add(win);
    skyProps.add(car);
    trainCars.push({ group: car, lag: c * 0.028 });
  }

  // 6. Floating Cat-Ear Star Balloons & Soaring White Sky-Birds!
  const balloonColors = [PALETTE.neonPurple, PALETTE.neonPink, PALETTE.neonYellow, PALETTE.neonCyan];
  const balloonCoords = [[42, 29, -40], [56, 36, -110], [38, 28, -172], [-48, 30, -142]];
  for (let i = 0; i < balloonCoords.length; i++) {
    const [bx, by, bz] = balloonCoords[i];
    const bg = new THREE.Group();
    const bMat = createToonMaterial({ color: balloonColors[i % balloonColors.length] });
    const body = new THREE.Mesh(new THREE.SphereGeometry(3.3, 18, 14), bMat);
    addInkOutline(body, 0.045);
    bg.add(body);
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.2, 5), bMat);
      ear.position.set(s * 2.0, 2.9, 0);
      ear.rotation.z = -s * 0.35;
      addInkOutline(ear, 0.06);
      bg.add(ear);
    }
    const basket = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.2, 1.5), createToonMaterial({ color: PALETTE.woodWarm }));
    basket.position.y = -5.0;
    addInkOutline(basket, 0.06);
    bg.add(basket);
    bg.position.set(bx, by, bz);
    bg.userData = { baseY: by, phase: i * 2.1, speed: 0.85 };
    skyProps.add(bg);
    floaters.push(bg);
  }

  // Flock of 10 animated flapping cel-shaded white sky-birds!
  const birds = [];
  const birdMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  for (let i = 0; i < 10; i++) {
    const b = new THREE.Group();
    const wingGeo = new THREE.PlaneGeometry(1.1, 0.42);
    const wingL = new THREE.Mesh(wingGeo, birdMat);
    wingL.position.x = -0.55;
    const wingR = new THREE.Mesh(wingGeo, birdMat);
    wingR.position.x = 0.55;
    b.add(wingL, wingR);
    b.userData = {
      wingL, wingR,
      cx: (i % 2 === 0 ? 18 : -16) + (i - 5) * 4,
      cy: 18 + (i % 4) * 4.5,
      cz: -45 - i * 14,
      r: 14 + (i % 3) * 6,
      speed: 0.35 + (i % 4) * 0.08,
      phase: i * 0.9,
    };
    skyProps.add(b);
    birds.push(b);
  }

  return {
    group,
    setDashboardFade(t) {
      skyUniforms.uWhiteFade.value = THREE.MathUtils.clamp(t * 1.45, 0, 1);
      cloudSeaUniforms.uFade.value = Math.max(0, 1 - t * 2.1);
      const envVis = t < 0.52;
      cloudsGroup.visible = envVis;
      skyProps.visible = envVis;
      cloudSea.visible = t < 0.52;
    },
    update(dt, elapsed) {
      updateToonShaders(elapsed);
      cloudSeaUniforms.uTime.value = elapsed;
      wfUniforms.uTime.value = elapsed;
      windRibbonUniforms.uTime.value = elapsed;

      for (const pw of pinwheelRotors) {
        pw.rotor.rotation.z += dt * pw.spinSpeed;
      }
      for (const c of cloudPuffs) {
        c.position.x = c.userData.baseX + Math.sin(elapsed * 0.05 * c.userData.speed) * 14;
      }
      for (const f of floaters) {
        f.position.y = f.userData.baseY + Math.sin(elapsed * f.userData.speed + f.userData.phase) * 1.3;
        if (f.userData.halo) f.userData.halo.rotation.z += dt * 0.9;
      }
      // Glide the 3-car sky monorail smoothly along its curved sky viaduct!
      const headT = (elapsed * 0.055) % 1;
      for (const car of trainCars) {
        const u = (headT - car.lag + 1) % 1;
        const pos = monoCurve.getPointAt(u);
        const next = monoCurve.getPointAt((u + 0.01) % 1);
        car.group.position.copy(pos);
        car.group.lookAt(next);
      }
      // Soar & flap sky-birds
      for (const b of birds) {
        const d = b.userData;
        const ang = elapsed * d.speed + d.phase;
        b.position.set(d.cx + Math.cos(ang) * d.r, d.cy + Math.sin(ang * 2) * 1.5, d.cz + Math.sin(ang) * d.r);
        b.rotation.y = -ang;
        const flap = Math.sin(elapsed * 9 + d.phase) * 0.55;
        d.wingL.rotation.z = flap;
        d.wingR.rotation.z = -flap;
      }
    },
  };
}
