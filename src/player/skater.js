import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { PALETTE, TRACK, STAR_COINS } from '../constants.js';
import { createToonMaterial, addInkOutline, applyToonUnifyToGLB, createComicPopupTexture } from '../render/toonMaterial.js';

/**
 * Hakimi (Gemini Star-Cat) 3D Skater Controller — Juiced Arcade Edition!
 * - Spotless 1.9 MB Voxel-Remeshed & Cycles-Baked Tripo H3.5 Hakimi GLB
 * - Dynamic Ground Contact Drop-Shadow Blob tracking ground.y + 0.04 & scaling with air height
 * - Upgraded 3D Skateboard Craft with metallic trucks & HDR under-deck LED accent bar
 * - Nose Manual (KeyE) combo extender + Super-Ollie pop + 3D World-Space Speed Wind-Streaks
 * - Boost Gate surge, Quarter-Pipe Vert Air 360°, Arcade Hit-Stop & tactile landing feedback!
 */
export class HakimiSkater {
  constructor(scene, park, audio, onTrick, onShake, onHitStop = null) {
    this.scene = scene;
    this.park = park;
    this.audio = audio;
    this.onTrick = onTrick;
    this.onShake = onShake;
    this.onHitStop = typeof onHitStop === 'function' ? onHitStop : (onHitStop?.onHitStop || null);

    this.root = new THREE.Group();
    this.root.position.set(0, TRACK.deckHeight, TRACK.startZ);
    scene.add(this.root);

    this.tiltGroup = new THREE.Group();
    this.root.add(this.tiltGroup);

    this.boardGroup = this._buildStarSkateboard();
    this.tiltGroup.add(this.boardGroup);

    this.riderHolder = new THREE.Group();
    this.riderHolder.position.y = 0.24;
    this.tiltGroup.add(this.riderHolder);

    this.fallbackRider = this._buildFallbackHakimi();
    this.riderHolder.add(this.fallbackRider);
    this.glbLoaded = false;

    // Physics & Run Stats
    this.pos = this.root.position;
    this.vel = new THREE.Vector3(0, 0, 0);
    this.yaw = 0;
    this.speed = 0;
    this.onGround = true;
    this.grindingRail = null;
    this.lastGrindRailId = null;
    this.grindCooldown = 0;
    this.qpLaunchCooldown = 0;
    this.wallBumpCooldown = 0;
    this.playerRadius = 0.76;
    this.playerHeight = 2.25;
    this.lastCollision = null;

    this.flipSpin = 0;
    this.flipTimer = 0;
    this.flipKind = 'kickflip'; // 'kickflip' | 'heelflip' | 'shuvit' | 'mega360'
    this.trickCycle = 0;
    this.boostTimer = 0;
    this.steerSmoothed = 0;
    this.squash = new THREE.Vector3(1, 1, 1);
    this.grindStanceBlend = 0;
    this.manualPitchBlend = 0;
    this.isManual = false;
    this.isChargingOllie = false;
    this.manualTickTimer = 0;
    this.manualAwardCooldown = 0;

    this.score = 0;
    this.combo = 1;
    this.maxCombo = 1;
    this.topSpeedKmh = 0;
    this.starsCollected = 0;
    this.railsGround = 0;
    this.comboTimer = 0;
    this.comboProgress = 0;
    this.recentTricks = [];
    this._trickSeq = 0;

    // VFX: Contact Shadow + HDR Spark/Confetti + Dual HDR Neon Ribbon Trails + 3D Wind Streaks + Landing Ring + Comic Popups
    this.fxGroup = new THREE.Group();
    scene.add(this.fxGroup);
    this.particles = [];
    this.popups = [];
    this.windStreaks = [];
    this._initContactShadow();
    this._initParticles();
    this._initNeonTrails();
    this._initWindStreaks();
    this._initLandingRing();
    this._initComicPopups();

    this._loadHakimiGLB();
  }

  _buildStarSkateboard() {
    const g = new THREE.Group();
    const deckCanvas = document.createElement('canvas');
    deckCanvas.width = 256;
    deckCanvas.height = 512;
    const ctx = deckCanvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, '#5a5cff');
    grad.addColorStop(0.5, '#a864ff');
    grad.addColorStop(1, '#ff64b4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 512);
    ctx.fillStyle = '#181a26';
    ctx.fillRect(24, 30, 208, 452);
    ctx.fillStyle = '#ffdf3b';
    ctx.beginPath();
    ctx.moveTo(128, 175); ctx.lineTo(150, 232); ctx.lineTo(208, 256);
    ctx.lineTo(150, 280); ctx.lineTo(128, 338); ctx.lineTo(106, 280);
    ctx.lineTo(48, 256); ctx.lineTo(106, 232); ctx.closePath();
    ctx.fill();
    const deckTex = new THREE.CanvasTexture(deckCanvas);
    deckTex.colorSpace = THREE.SRGBColorSpace;

    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.09, 1.85),
      createToonMaterial({ color: 0xffffff, map: deckTex })
    );
    deck.position.y = 0.19;
    deck.castShadow = true;
    addInkOutline(deck, 0.08);
    g.add(deck);

    // Glowing HDR Under-Deck LED Accent Rails (flares bright HDR cyan/gold on grinds & boosts!)
    this.underDeckLedColorCyan = new THREE.Color(PALETTE.neonCyan).multiplyScalar(1.58);
    this.underDeckLedColorGold = new THREE.Color(PALETTE.neonYellow).multiplyScalar(1.68);
    this.underDeckLedColorIdle = new THREE.Color(PALETTE.neonCyan).multiplyScalar(1.18);
    this.underDeckLedMat = new THREE.MeshBasicMaterial({
      color: this.underDeckLedColorIdle.clone(),
      toneMapped: false,
    });
    for (const lx of [-0.27, 0.27]) {
      const ledBar = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.038, 1.38), this.underDeckLedMat);
      ledBar.position.set(lx, 0.142, 0);
      g.add(ledBar);
    }

    const kickGeo = new THREE.BoxGeometry(0.66, 0.08, 0.34);
    const kickMat = createToonMaterial({ color: PALETTE.neonPink });
    const nose = new THREE.Mesh(kickGeo, kickMat);
    nose.position.set(0, 0.24, -0.98);
    nose.rotation.x = 0.28;
    addInkOutline(nose, 0.09);
    g.add(nose);

    const tail = new THREE.Mesh(kickGeo, kickMat);
    tail.position.set(0, 0.24, 0.98);
    tail.rotation.x = -0.28;
    addInkOutline(tail, 0.09);
    g.add(tail);

    // Sculpted Metallic Skateboard Trucks (Baseplate + Hanger + Axle + Kingpin Cushion)
    const truckBaseMat = createToonMaterial({ color: 0x2a2148 });
    const truckMetalMat = createToonMaterial({ color: PALETTE.truckSilver || 0xdbe2f0 });
    const bushingMat = new THREE.MeshBasicMaterial({ color: PALETTE.neonOrange });
    const axleGeo = new THREE.CylinderGeometry(0.034, 0.034, 0.60, 8);
    axleGeo.rotateZ(Math.PI / 2);
    for (const tz of [-0.56, 0.56]) {
      const basePlate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.032, 0.22), truckBaseMat);
      basePlate.position.set(0, 0.135, tz);
      g.add(basePlate);

      const hanger = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.06, 0.11), truckMetalMat);
      hanger.position.set(0, 0.112, tz);
      addInkOutline(hanger, 0.12);
      g.add(hanger);

      const axle = new THREE.Mesh(axleGeo, truckMetalMat);
      axle.position.set(0, 0.11, tz);
      g.add(axle);

      const bushing = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.05, 8), bushingMat);
      bushing.position.set(0, 0.12, tz * 0.92);
      g.add(bushing);
    }

    this.wheels = [];
    const wheelGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.12, 12);
    wheelGeo.rotateZ(Math.PI / 2);
    const wheelMat = new THREE.MeshBasicMaterial({ color: 0x55fff4 });
    for (const [wx, wz] of [[-0.31, -0.56], [0.31, -0.56], [-0.31, 0.56], [0.31, 0.56]]) {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.position.set(wx, 0.11, wz);
      addInkOutline(w, 0.16);
      g.add(w);
      this.wheels.push(w);
    }

    return g;
  }

  _initContactShadow() {
    // Soft dark-plum contact drop-shadow blob directly on the ground under Hakimi's board!
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);
    ctx.save();
    ctx.translate(128, 128);
    ctx.scale(0.68, 1.0);
    const grad = ctx.createRadialGradient(0, 0, 14, 0, 0, 118);
    grad.addColorStop(0, 'rgba(26, 21, 48, 0.82)');
    grad.addColorStop(0.52, 'rgba(38, 28, 74, 0.52)');
    grad.addColorStop(0.82, 'rgba(56, 42, 108, 0.18)');
    grad.addColorStop(1, 'rgba(26, 21, 48, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, 118, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this.contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.75, 2.65),
      new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -3,
      })
    );
    this.contactShadow.rotation.order = 'YXZ';
    this.contactShadow.rotation.x = -Math.PI / 2;
    this.contactShadow.position.set(0, TRACK.deckHeight + 0.04, TRACK.startZ);
    this.fxGroup.add(this.contactShadow);
  }

  _initWindStreaks() {
    // 18 translucent 3D speed wind-streaks zipping past Hakimi when speed > 20 or boosting!
    this.windGroup = new THREE.Group();
    this.root.add(this.windGroup);
    const geo = new THREE.BoxGeometry(0.026, 0.026, 2.35);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0xffffff).multiplyScalar(1.25),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
    });
    this.windMat = mat;
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(geo, mat);
      const angle = (i / 18) * Math.PI * 2;
      const radius = 1.25 + (i % 3) * 0.58;
      const rx = Math.cos(angle) * radius;
      const ry = 0.45 + Math.abs(Math.sin(angle * 1.5)) * 1.95;
      const rz = -6.0 + (i / 18) * 10.5;
      m.position.set(rx, ry, rz);
      m.scale.z = 0.7 + (i % 4) * 0.25;
      this.windGroup.add(m);
      this.windStreaks.push({
        mesh: m,
        speedMul: 1.05 + (i % 5) * 0.16,
        baseX: rx,
        baseY: ry,
      });
    }
    this.windGroup.visible = false;
  }

  _buildFallbackHakimi() {
    const g = new THREE.Group();
    const hairMat = createToonMaterial({ color: 0x6262e8 });
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.56, 16, 14), hairMat);
    head.position.y = 1.18;
    addInkOutline(head, 0.05);
    g.add(head);
    return g;
  }

  _loadHakimiGLB() {
    const loader = new GLTFLoader();
    loader.load('./assets/hakimi.glb', (gltf) => {
      const model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const targetHeight = 2.05;
      model.scale.setScalar(targetHeight / Math.max(0.001, size.y));

      const scaledBox = new THREE.Box3().setFromObject(model);
      const scaledCenter = scaledBox.getCenter(new THREE.Vector3());
      model.position.x = -scaledCenter.x;
      model.position.z = -scaledCenter.z;
      model.position.y = -scaledBox.min.y;

      const wrapper = new THREE.Group();
      wrapper.add(model);
      wrapper.rotation.y = Math.PI + 0.35;

      applyToonUnifyToGLB(model, { outlineScale: 0.0075, outlineColor: 0x1d1436 });

      this.riderHolder.remove(this.fallbackRider);
      this.riderHolder.add(wrapper);
      this.glbModel = wrapper;
      this.glbLoaded = true;
    });
  }

  _initParticles() {
    const colors = [PALETTE.neonYellow, PALETTE.neonPink, PALETTE.neonCyan, PALETTE.neonOrange, PALETTE.neonPurple, 0xffffff];
    const geo = new THREE.OctahedronGeometry(0.16, 0);
    for (let i = 0; i < 120; i++) {
      const m = new THREE.Mesh(
        geo,
        new THREE.MeshBasicMaterial({ color: new THREE.Color(colors[i % colors.length]).multiplyScalar(1.38), toneMapped: false })
      );
      m.visible = false;
      this.fxGroup.add(m);
      this.particles.push({ mesh: m, vel: new THREE.Vector3(), life: 0, maxLife: 0.6 });
    }
  }

  _initComicPopups() {
    this.popupTextures = {
      star: createComicPopupTexture('★ +300', '#ffdf3b', '#1a1530'),
      grind: createComicPopupTexture('50-50 GRIND!', '#20e0d0', '#1a1530'),
      flip: createComicPopupTexture('360° FLIP!', '#ff5ca8', '#ffffff'),
      mega: createComicPopupTexture('MEGA AIR! ★', '#8858ff', '#ffdf3b'),
      boost: createComicPopupTexture('BOOST GATE! ⚡', '#ffdf3b', '#1a1530'),
      manual: createComicPopupTexture('NOSE MANUAL!', '#46e0a0', '#1a1530'),
      qp: createComicPopupTexture('QUARTER-PIPE AIR!', '#ff7a45', '#ffffff'),
    };
    for (let i = 0; i < 8; i++) {
      const mat = new THREE.SpriteMaterial({ map: this.popupTextures.star, transparent: true, opacity: 0, depthTest: false });
      const sp = new THREE.Sprite(mat);
      sp.visible = false;
      sp.scale.set(1.35, 0.43, 1);
      this.fxGroup.add(sp);
      this.popups.push({ sprite: sp, life: 0, maxLife: 0.60 });
    }
    this._popupSide = 1;
  }

  spawnComicPopup(kind, origin = null) {
    const base = origin || this.pos;
    this._popupSide = (this._popupSide || 1) * -1;
    for (const pop of this.popups) {
      if (pop.life <= 0) {
        pop.sprite.material.map = this.popupTextures[kind] || this.popupTextures.star;
        pop.sprite.material.needsUpdate = true;
        pop.sprite.position.set(
          base.x + this._popupSide * 1.45 + (Math.random() - 0.5) * 0.22,
          base.y + 1.85,
          base.z
        );
        pop.sprite.visible = true;
        pop.sprite.material.opacity = 1;
        pop.life = pop.maxLife;
        break;
      }
    }
  }

  _initNeonTrails() {
    // Dual HDR glowing pastel ribbon trails (cyan left, pink right) behind the rear wheels!
    this.trailCount = 28;
    this.trails = [
      { offset: new THREE.Vector3(-0.34, 0.14, 0.65), color: 0x3bf8ec, pts: [], mesh: null },
      { offset: new THREE.Vector3(0.34, 0.14, 0.65), color: 0xff6fc2, pts: [], mesh: null },
    ];
    for (const tr of this.trails) {
      const geo = new THREE.BufferGeometry();
      const positions = new Float32Array(this.trailCount * 2 * 3);
      const indices = [];
      for (let i = 0; i < this.trailCount - 1; i++) {
        const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setIndex(indices);
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(tr.color).multiplyScalar(1.32),
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
        depthWrite: false,
        toneMapped: false,
      });
      tr.mesh = new THREE.Mesh(geo, mat);
      tr.mesh.frustumCulled = false;
      this.fxGroup.add(tr.mesh);
      for (let i = 0; i < this.trailCount; i++) tr.pts.push(this.pos.clone());
    }
  }

  _initLandingRing() {
    this.ringMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.85, 24),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide })
    );
    this.ringMesh.rotation.x = -Math.PI / 2;
    this.fxGroup.add(this.ringMesh);
    this.ringLife = 0;
  }

  _triggerLandingRing() {
    this.ringLife = 0.36;
    this.ringMesh.position.set(this.pos.x, this.pos.y + 0.08, this.pos.z);
    this.ringMesh.scale.setScalar(0.6);
  }

  spawnSparks(count = 6, spread = 5.5, upward = 5.5, origin = null) {
    const base = origin || this.pos;
    let spawned = 0;
    for (const p of this.particles) {
      if (p.life <= 0) {
        p.life = 0.35 + Math.random() * 0.45;
        p.maxLife = p.life;
        p.mesh.position.set(
          base.x + (Math.random() - 0.5) * 0.6,
          base.y + 0.25,
          base.z + (Math.random() - 0.5) * 0.6
        );
        p.vel.set(
          (Math.random() - 0.5) * spread,
          upward * (0.5 + Math.random() * 0.7),
          (Math.random() - 0.5) * spread + 2.5
        );
        p.mesh.visible = true;
        p.mesh.scale.setScalar(0.9 + Math.random() * 0.9);
        if (++spawned >= count) break;
      }
    }
  }

  triggerOllie(isKickflip = false) {
    if (this.onGround || this.grindingRail) {
      const superPop = isKickflip || this.isManual || this.isChargingOllie;
      this.vel.y = this.grindingRail ? 10.9 : (superPop ? 11.1 : 10.0);
      this.onGround = false;
      this.isManual = false;
      if (this.grindingRail) {
        this.grindingRail = null;
        this.grindCooldown = 0.42;
      }
      this.flipTimer = 0.58;
      this.flipSpin = Math.PI * 2;
      this.squash.set(0.84, 1.24, 0.84); // Pixar-style vertical takeoff stretch!
      const tricks = [
        { kind: 'kickflip', title: '360° STAR KICKFLIP!', sub: 'CLEAN POP · +500 PTS' },
        { kind: 'shuvit', title: '360° STARLIGHT SHUVIT!', sub: 'STYLE SPIN · +600 PTS' },
        { kind: 'heelflip', title: 'SKYLINE HEELFLIP!', sub: 'CRISP CATCH · +550 PTS' },
      ];
      const pick = tricks[this.trickCycle++ % tricks.length];
      this.flipKind = superPop ? pick.kind : 'kickflip';
      this.audio?.playOllie?.();
      this.spawnSparks(superPop ? 18 : 14, 6.2, 5.2);
      this._awardTrick(superPop ? pick.title : 'STARLIGHT OLLIE!', pick.sub, superPop ? 550 : 500);
    }
  }

  _awardTrick(title, sub, pts, silentBanner = false) {
    this.combo = this.comboTimer > 0 ? Math.min(this.combo + 1, 16) : 1;
    this.maxCombo = Math.max(this.maxCombo, this.combo);
    this.comboTimer = 4.4;
    this.comboProgress = 1.0;
    const totalPts = pts * this.combo;
    this.score += totalPts;

    // Push actual tricks & gates into recentTricks feed (skip silent star pickups so feed stays clean!)
    if (!silentBanner) {
      const cleanTitle = title.replace(/\s*\(\d+\/\d+\)/, '');
      const entry = {
        id: ++this._trickSeq,
        title: cleanTitle,
        sub,
        pts: totalPts,
        basePts: pts,
        combo: this.combo,
        time: performance.now(),
        text: `${cleanTitle} +${totalPts.toLocaleString()}`,
        toString() {
          return this.text;
        },
      };
      this.recentTricks.unshift(entry);
      if (this.recentTricks.length > 4) this.recentTricks.length = 4;
    }

    this.audio?.playTrickChime?.(this.combo);
    this.park.setRunStats(this.score, this.starsCollected);
    this.onTrick?.({ title, sub, score: this.score, combo: this.combo, stars: this.starsCollected, silentBanner });
  }

  resetToStart() {
    this.pos.set(0, TRACK.deckHeight, TRACK.startZ);
    this.vel.set(0, 0, 0);
    this.yaw = 0;
    this.speed = 0;
    this.onGround = true;
    this.grindingRail = null;
    this.lastGrindRailId = null;
    this.grindCooldown = 0;
    this.qpLaunchCooldown = 0;
    this.wallBumpCooldown = 0;
    this.playerRadius = 0.76;
    this.playerHeight = 2.25;
    this.lastCollision = null;
    this.isManual = false;
    this.isChargingOllie = false;
    this.manualPitchBlend = 0;
    this.manualAwardCooldown = 0;
    this.boardGroup.position.y = 0;
    this.riderHolder.rotation.x = 0;
    this.score = 0;
    this.combo = 1;
    this.maxCombo = 1;
    this.topSpeedKmh = 0;
    this.starsCollected = 0;
    this.railsGround = 0;
    this.comboTimer = 0;
    this.comboProgress = 0;
    this.recentTricks.length = 0;
    this.park.resetStars?.();
    this.park.resetBoostGates?.();
    this.park.setRunStats(0, 0);
    for (const tr of this.trails) {
      for (let i = 0; i < tr.pts.length; i++) tr.pts[i].copy(this.pos);
    }
  }

  setVisible(v) {
    this.root.visible = v;
    this.fxGroup.visible = v;
  }

  update(dt, elapsed, input) {
    if (this.comboTimer > 0) {
      this.comboTimer = Math.max(0, this.comboTimer - dt);
      if (this.comboTimer <= 0) this.combo = 1;
    }
    if (this.grindCooldown > 0) this.grindCooldown -= dt;
    if (this.qpLaunchCooldown > 0) this.qpLaunchCooldown -= dt;
    if (this.manualAwardCooldown > 0) this.manualAwardCooldown -= dt;
    if (this.wallBumpCooldown > 0) this.wallBumpCooldown -= dt;

    if (input.boost) this.boostTimer = Math.max(this.boostTimer, 0.25);
    else if (this.boostTimer > 0) this.boostTimer = Math.max(0, this.boostTimer - dt);
    const isBoosting = this.boostTimer > 0;
    this.isChargingOllie = Boolean((input.crouch || isBoosting) && this.onGround);

    const maxSpeed = this.boostTimer > 0.35 ? 32.5 : (isBoosting ? 31 : 21.5);
    const accel = isBoosting ? 36 : 20;
    if (input.forward) this.speed = Math.min(maxSpeed, this.speed + accel * dt);
    else if (input.back) this.speed = Math.max(-7, this.speed - 22 * dt);
    else {
      this.speed *= Math.pow(0.58, dt);
      if (Math.abs(this.speed) < 0.05) this.speed = 0;
    }

    const turnRate = this.grindingRail ? 0 : 2.15;
    let steer = 0;
    if (input.left) steer += 1;
    if (input.right) steer -= 1;
    this.yaw += steer * turnRate * dt;
    if (input.steerTargetYaw !== undefined) {
      steer = THREE.MathUtils.clamp((input.steerTargetYaw - this.yaw) * 3, -1, 1);
      this.yaw = THREE.MathUtils.lerp(this.yaw, input.steerTargetYaw, Math.min(1, dt * 6));
    }
    this.steerSmoothed = THREE.MathUtils.lerp(this.steerSmoothed, steer, Math.min(1, dt * 8));

    // Nose Manual Combo Extender (KeyE while rolling on ground)
    const wantManual = Boolean(input.manual && this.onGround && !this.grindingRail && Math.abs(this.speed) > 3.2);
    if (wantManual) {
      if (!this.isManual) {
        this.isManual = true;
        this.manualTickTimer = 0;
        this.audio?.playManualTick?.();
        if (this.manualAwardCooldown <= 0) {
          this.manualAwardCooldown = 1.65;
          this._awardTrick('NOSE MANUAL!', 'BALANCE LINK · +450 PTS', 450);
        }
      }
      // Gently hold & refresh combo timer + preserve rolling momentum across flat ground
      this.comboTimer = Math.max(this.comboTimer, 3.85);
      if (this.speed > 0 && this.speed < 14.0) {
        this.speed = Math.min(14.0, this.speed + 11 * dt);
      }
      this.manualTickTimer += dt;
      if (this.manualTickTimer >= 0.09) {
        this.manualTickTimer = 0;
        this.spawnSparks(2, 2.8, 2.4);
      }
    } else {
      this.isManual = false;
    }

    this.comboProgress = Math.max(0, Math.min(1, this.comboTimer / 4.4));

    if (input.jump) this.triggerOllie(isBoosting || this.isManual || Math.abs(this.speed) > 15);

    // Magnetic Rail Grind!
    if (!this.grindingRail && this.grindCooldown <= 0 && this.speed > 5) {
      const near = this.park.findNearbyRail(this.pos.x, this.pos.y, this.pos.z);
      if (near && this.vel.y <= 9.5) {
        this.grindingRail = near.rail;
        this.isManual = false;
        this.pos.x = near.rx;
        this.pos.y = near.ry;
        this.vel.y = 0;
        this.onGround = false;
        this.speed = Math.max(this.speed, 19.5);
        this.onShake?.(0.28);
        if (this.lastGrindRailId !== near.rail.id) {
          this.lastGrindRailId = near.rail.id;
          this.railsGround++;
          this.squash.set(1.16, 0.84, 1.16);
          this.onHitStop?.(0.035);
          this._awardTrick(near.rail.title, near.rail.subtitle, 1200);
        }
      }
    }

    if (this.grindingRail) {
      const r = this.grindingRail;
      const dir = new THREE.Vector3(r.end.x - r.start.x, r.end.y - r.start.y, r.end.z - r.start.z).normalize();
      this.pos.addScaledVector(dir, this.speed * dt);
      this.yaw = Math.atan2(-dir.x, -dir.z);
      this.spawnSparks(3, 4.5, 4.2);
      const progress = (this.pos.z - r.start.z) / (r.end.z - r.start.z);
      if (progress >= 1.02 || progress < -0.05) {
        this.grindingRail = null;
        this.vel.y = 5.4;
        this.grindCooldown = 0.35;
        this.spawnSparks(16, 7, 6);
      }
    } else {
      // Substepped 3D Cylinder/Capsule Physics Solver (Zero Tunneling + Smooth Wall-Slide + Head-On Bump!)
      const moveDist = Math.abs(this.speed) * dt;
      const substeps = Math.min(4, Math.max(1, Math.ceil(moveDist / 0.36)));
      const subDt = dt / substeps;
      let frameCol = null;

      for (let s = 0; s < substeps; s++) {
        this.vel.x = -Math.sin(this.yaw) * this.speed;
        this.vel.z = -Math.cos(this.yaw) * this.speed;
        this.pos.x += this.vel.x * subDt;
        this.pos.z += this.vel.z * subDt;

        // Park perimeter bounds (left clubhouse wall at -20.6, right safety fence at +20.9, start back at +8.4)
        this.pos.x = THREE.MathUtils.clamp(this.pos.x, -20.6, 20.9);
        this.pos.z = THREE.MathUtils.clamp(this.pos.z, TRACK.endZ, 8.4);

        // Resolve 3D solid horizontal collisions against all ~107 park volumes (walls, curbs, billboards, ramps, pillars, trees, props!)
        const col = this.park.resolveCollisions?.(this.pos, this.playerRadius, this.playerHeight, 0.72);
        if (col && col.hit) {
          frameCol = col;
          const vDotN = this.vel.x * col.nx + this.vel.z * col.nz;
          if (vDotN < 0 && Math.abs(this.speed) > 0.4) {
            const absSpd = Math.abs(this.speed);
            const headOn = Math.min(1, -vDotN / absSpd);
            // Tangential velocity along wall surface for silky Tony-Hawk / Jet-Set-Radio wall-sliding
            const tx = this.vel.x - vDotN * col.nx;
            const tz = this.vel.z - vDotN * col.nz;
            const tLen = Math.hypot(tx, tz);

            if (headOn >= 0.68) {
              // Head-on impact: crisp bounce back, speed dump, squash & tactile thud (never clips or gets stuck!)
              const impactNorm = Math.min(1, absSpd / 20);
              this.pos.x += col.nx * 0.08;
              this.pos.z += col.nz * 0.08;
              this.speed = this.speed >= 0 ? Math.max(0, absSpd * 0.12) : -Math.max(0, absSpd * 0.12);
              this.isManual = false;
              this.squash.set(1.24, 0.80, 1.24);
              if (this.wallBumpCooldown <= 0 && absSpd > 4.5) {
                this.wallBumpCooldown = 0.28;
                this.audio?.playWallBump?.(impactNorm);
                this.onShake?.(Math.min(0.28, impactNorm * 0.24));
                this.spawnSparks(10, 5.2, 4.2, new THREE.Vector3(
                  this.pos.x - col.nx * this.playerRadius,
                  this.pos.y + 0.6,
                  this.pos.z - col.nz * this.playerRadius
                ));
              }
            } else if (tLen > 0.2) {
              // Glancing impact: smooth wall-slide along wall tangent with light scrape sparks!
              const targetYaw = Math.atan2(-tx, -tz);
              const yawDiff = Math.atan2(Math.sin(targetYaw - this.yaw), Math.cos(targetYaw - this.yaw));
              this.yaw += yawDiff * Math.min(1, subDt * 11);
              this.speed *= Math.max(0.84, 1 - headOn * 0.22);
              if (this.wallBumpCooldown <= 0 && absSpd > 6.5) {
                this.wallBumpCooldown = 0.22;
                this.audio?.playWallBump?.(headOn * 0.55);
                this.spawnSparks(4, 3.8, 3.2, new THREE.Vector3(
                  this.pos.x - col.nx * this.playerRadius,
                  this.pos.y + 0.35,
                  this.pos.z - col.nz * this.playerRadius
                ));
              }
            }
          }
        }

        // Height-aware ground & walkable box-top physics!
        const prevY = this.pos.y;
        const ground = this.park.getGroundInfo(this.pos.x, this.pos.z, prevY);
        if (!this.onGround) {
          this.vel.y -= 26.5 * subDt;
          this.pos.y += this.vel.y * subDt;
          const landGround = this.park.getGroundInfo(this.pos.x, this.pos.z, Math.max(prevY, this.pos.y) + 0.22);
          if (this.pos.y <= landGround.y && this.vel.y <= 0.5) {
            const impact = Math.abs(this.vel.y);
            this.pos.y = landGround.y;
            this.vel.y = 0;
            this.onGround = true;
            this._triggerLandingRing();
            this.squash.set(1.22, 0.78, 1.22); // Juicy landing squash impact!
            this.spawnSparks(12, 5.8, 3.6);
            this.audio?.playLand?.(impact);
            if (impact > 7) this.onShake?.(Math.min(0.45, impact * 0.028));
          }
        } else {
          if (ground.y < this.pos.y - 0.55) {
            this.onGround = false;
          } else if (ground.surface === 'quarterpipe' && this.speed > 10.5 && this.qpLaunchCooldown <= 0 && ground.y > 1.15) {
            // Quarter-Pipe Vert Launch with 360° spin!
            this.onGround = false;
            this.isManual = false;
            this.qpLaunchCooldown = 0.9;
            this.pos.y = ground.y;
            this.vel.y = Math.max(12.2, this.speed * 0.50);
            if (this.pos.x > 11.5) this.yaw = Math.max(0.12, this.yaw);
            this.flipTimer = 0.72;
            this.flipKind = 'mega360';
            this.squash.set(0.82, 1.28, 0.82);
            this.audio?.playOllie?.();
            this.onShake?.(0.36);
            this.onHitStop?.(0.035);
            this._awardTrick('QUARTER-PIPE AIR! ★', 'VERT 360° · +1,800 PTS', 1800);
            this.spawnSparks(22, 8.2, 7.2);
          } else if (ground.boost && this.speed > 12 && ground.slopeZ < -0.25) {
            this.pos.y = ground.y;
            this.vel.y = Math.min(8.2, this.speed * 0.38);
            if (ground.surface === 'boost') {
              this.onGround = false;
              this.isManual = false;
              this.vel.y = 12.6;
              this.flipTimer = 0.72;
              this.flipKind = 'mega360';
              this.squash.set(0.82, 1.28, 0.82);
              this.audio?.playOllie?.();
              this.onShake?.(0.38);
              this.onHitStop?.(0.035);
              this._awardTrick('SKYLINE MEGA AIR 360°!', 'BIG JUMP · +2,000 PTS', 2000);
              this.spawnSparks(24, 8.5, 7.5);
            }
          } else {
            this.pos.y = THREE.MathUtils.lerp(this.pos.y, ground.y, Math.min(1, subDt * 22));
          }
        }
      }

      if (frameCol) this.lastCollision = frameCol;
    }

    // Check Speed Boost Gates from @carbon-park!
    const gateHit = this.park.checkBoostGate?.(this.pos);
    if (gateHit) {
      this.speed = Math.max(this.speed + 9, 32);
      this.boostTimer = Math.max(this.boostTimer, 0.9);
      this.squash.set(0.84, 1.22, 0.84);
      this.spawnSparks(22, 8.2, 6.8);
      this.audio?.playBoostGate?.();
      this.onShake?.(0.32);
      this.onHitStop?.(0.032);
      this._awardTrick(gateHit.title || 'BOOST GATE! ⚡', 'TURBO SURGE · +1,200 PTS', 1200);
    }

    // Track peak speed & check Golden Star pickups!
    const kmh = Math.round(Math.abs(this.speed) * 2.4);
    if (kmh > this.topSpeedKmh) this.topSpeedKmh = kmh;

    const pickedPos = this.park.collectNearbyStar(this.pos);
    if (pickedPos) {
      this.starsCollected++;
      this.squash.set(1.12, 0.90, 1.12);
      this.spawnSparks(16, 7.8, 6.4, pickedPos);
      this.spawnComicPopup('star', pickedPos);
      this._awardTrick(`★ STAR COLLECTED (${this.starsCollected}/${STAR_COINS.length})`, '+300 PTS', 300, true);
    }

    // Update Dynamic Ground Contact Drop-Shadow Blob (tracks ground.y + slope pitch & shrinks/fades with air height!)
    if (this.contactShadow) {
      const shadowGround = this.park.getGroundInfo(this.pos.x, this.pos.z, this.pos.y + 0.15);
      const slopeZ = shadowGround.slopeZ || 0;
      const slopeAngle = Math.atan(slopeZ);
      const airHeight = Math.max(0, this.pos.y - shadowGround.y);
      const clearance = 0.045 + Math.abs(slopeZ) * 0.08;
      this.contactShadow.position.set(this.pos.x, shadowGround.y + clearance, this.pos.z);
      this.contactShadow.rotation.y = this.yaw;
      this.contactShadow.rotation.x = -Math.PI / 2 - slopeAngle * Math.cos(this.yaw);
      this.contactShadow.rotation.z = -slopeAngle * Math.sin(this.yaw);
      const shadowScale = THREE.MathUtils.clamp(1.0 - airHeight * 0.095, 0.42, 1.0);
      this.contactShadow.scale.set(shadowScale, shadowScale, 1);
      this.contactShadow.material.opacity = THREE.MathUtils.clamp(0.78 - airHeight * 0.11, 0.16, 0.78);
    }

    // Flare Under-Deck HDR LED Accent Bar during rail grinds, manuals & speed boosts!
    if (this.underDeckLedMat) {
      const targetLed = (this.grindingRail || this.isManual)
        ? this.underDeckLedColorGold
        : (this.boostTimer > 0 ? this.underDeckLedColorCyan : this.underDeckLedColorIdle);
      this.underDeckLedMat.color.lerp(targetLed, Math.min(1, dt * 14));
    }

    // Update 3D World-Space Speed Wind-Streak Lines when speed > 20 or boosting!
    const showWind = Math.abs(this.speed) > 19.5 || this.boostTimer > 0;
    if (this.windGroup) {
      const targetWindOpacity = showWind
        ? THREE.MathUtils.clamp((Math.abs(this.speed) - 18.0) / 11.0 + (this.boostTimer > 0 ? 0.25 : 0), 0.12, 0.58)
        : 0;
      this.windMat.opacity = THREE.MathUtils.lerp(this.windMat.opacity, targetWindOpacity, Math.min(1, dt * 10));
      this.windGroup.visible = this.windMat.opacity > 0.02;
      if (this.windGroup.visible) {
        const streakSpeed = Math.max(24, Math.abs(this.speed) * 1.45);
        for (const ws of this.windStreaks) {
          ws.mesh.position.z += streakSpeed * ws.speedMul * dt;
          if (ws.mesh.position.z > 4.2) {
            ws.mesh.position.z = -6.4 - Math.random() * 2.2;
            ws.mesh.position.x = ws.baseX + (Math.random() - 0.5) * 0.35;
            ws.mesh.position.y = ws.baseY + (Math.random() - 0.5) * 0.35;
          }
        }
      }
    }

    // Visual Orientation, Carve Banking, Squash-and-Stretch, Boardslide Stance & Varied Flips!
    this.root.rotation.y = this.yaw;
    const speedNorm = Math.min(1, Math.abs(this.speed) / 24);
    const targetBank = this.grindingRail
      ? Math.sin(elapsed * 11) * 0.18
      : this.steerSmoothed * 0.27 * Math.min(1, Math.abs(this.speed) / 10);
    this.tiltGroup.rotation.z = THREE.MathUtils.lerp(this.tiltGroup.rotation.z, targetBank, Math.min(1, dt * 12));

    // Athletic forward speed tuck on boost + airborne pitch!
    const speedTuckPitch = this.onGround
      ? (this.isManual ? 0.08 : -speedNorm * (this.boostTimer > 0 ? 0.15 : 0.08))
      : THREE.MathUtils.clamp(this.vel.y * 0.034, -0.34, 0.38);
    this.tiltGroup.rotation.x = THREE.MathUtils.lerp(this.tiltGroup.rotation.x, speedTuckPitch, Math.min(1, dt * 10));

    // Nose Manual pitch lift (+0.26 rad around rear-truck fulcrum so rear wheels stay planted & rider pitches with deck)
    const targetManualPitch = this.isManual ? 0.26 + Math.sin(elapsed * 14) * 0.025 : 0;
    this.manualPitchBlend = THREE.MathUtils.lerp(this.manualPitchBlend, targetManualPitch, Math.min(1, dt * 14));
    this.boardGroup.rotation.x = this.manualPitchBlend;
    this.boardGroup.position.y = this.manualPitchBlend * 0.52;

    // Springy Pixar Squash-and-Stretch recovery (with subtle aero-crouch at boost speed)
    const restY = (this.boostTimer > 0 || this.isChargingOllie) && this.onGround ? 0.93 : 1.0;
    const restXZ = (this.boostTimer > 0 || this.isChargingOllie) && this.onGround ? 1.04 : 1.0;
    this.squash.x = THREE.MathUtils.lerp(this.squash.x, restXZ, Math.min(1, dt * 13));
    this.squash.y = THREE.MathUtils.lerp(this.squash.y, restY, Math.min(1, dt * 13));
    this.squash.z = THREE.MathUtils.lerp(this.squash.z, restXZ, Math.min(1, dt * 13));
    this.riderHolder.scale.copy(this.squash);

    // Real Boardslide / 50-50 Grind Stance twist!
    this.grindStanceBlend = THREE.MathUtils.lerp(this.grindStanceBlend, this.grindingRail ? 1 : 0, Math.min(1, dt * 14));
    if (this.glbModel) {
      let extraSpinY = 0;
      if (this.flipTimer > 0 && this.flipKind === 'mega360') {
        extraSpinY = (1 - this.flipTimer / 0.72) * Math.PI * 2;
      }
      this.glbModel.rotation.y = Math.PI + 0.35 + this.grindStanceBlend * 0.82 + extraSpinY;
    }

    if (this.flipTimer > 0) {
      const dur = this.flipKind === 'mega360' ? 0.72 : 0.58;
      this.flipTimer = Math.max(0, this.flipTimer - dt);
      const frac = 1 - this.flipTimer / dur;
      if (this.flipKind === 'shuvit') {
        this.boardGroup.rotation.y = frac * Math.PI * 2;
        this.boardGroup.rotation.z = Math.sin(frac * Math.PI) * 0.25;
      } else if (this.flipKind === 'heelflip') {
        this.boardGroup.rotation.z = -frac * Math.PI * 2;
        this.boardGroup.rotation.y = 0;
      } else {
        this.boardGroup.rotation.z = frac * Math.PI * 2;
        this.boardGroup.rotation.y = this.flipKind === 'mega360' ? frac * Math.PI * 2 : 0;
      }
      this.riderHolder.position.y = 0.24 + Math.sin(frac * Math.PI) * 0.38;
      this.riderHolder.rotation.x = THREE.MathUtils.lerp(this.riderHolder.rotation.x, 0, Math.min(1, dt * 14));
    } else {
      this.boardGroup.rotation.z = THREE.MathUtils.lerp(this.boardGroup.rotation.z, 0, Math.min(1, dt * 14));
      this.boardGroup.rotation.y = THREE.MathUtils.lerp(this.boardGroup.rotation.y, this.grindStanceBlend * 0.42, Math.min(1, dt * 14));
      const idleBob = Math.sin(elapsed * (this.speed > 2 ? 12 : 3.2)) * (this.speed > 2 ? 0.055 : 0.025);
      this.riderHolder.position.y = 0.24 + idleBob + this.manualPitchBlend * 0.48;
      this.riderHolder.rotation.x = THREE.MathUtils.lerp(this.riderHolder.rotation.x, this.manualPitchBlend * 0.58, Math.min(1, dt * 14));
    }

    for (const w of this.wheels) w.rotation.x -= this.speed * dt * 2.6;

    // Update Dual Glowing Skateboard Ribbon Trails!
    const showTrail = Math.abs(this.speed) > 4;
    const sinY = Math.sin(this.yaw), cosY = Math.cos(this.yaw);
    for (const tr of this.trails) {
      tr.mesh.visible = showTrail;
      // Rotate local wheel offset into world space
      const wx = this.pos.x + tr.offset.x * cosY + tr.offset.z * sinY;
      const wy = this.pos.y + tr.offset.y;
      const wz = this.pos.z - tr.offset.x * sinY + tr.offset.z * cosY;
      tr.pts.pop();
      tr.pts.unshift(new THREE.Vector3(wx, wy, wz));

      if (showTrail) {
        const attr = tr.mesh.geometry.attributes.position;
        for (let i = 0; i < this.trailCount; i++) {
          const p = tr.pts[i];
          const halfW = (1 - i / this.trailCount) * (this.boostTimer > 0 || this.grindingRail ? 0.17 : 0.10);
          attr.setXYZ(i * 2, p.x - cosY * halfW, p.y, p.z + sinY * halfW);
          attr.setXYZ(i * 2 + 1, p.x + cosY * halfW, p.y, p.z - sinY * halfW);
        }
        attr.needsUpdate = true;
      }
    }

    // Update Landing Dust Shockwave Ring
    if (this.ringLife > 0) {
      this.ringLife = Math.max(0, this.ringLife - dt);
      const frac = 1 - this.ringLife / 0.36;
      this.ringMesh.scale.setScalar(0.6 + frac * 3.0);
      this.ringMesh.material.opacity = (1 - frac) * 0.72;
    }

    // Update 3D Floating Comic Popups
    for (const pop of this.popups) {
      if (pop.life > 0) {
        pop.life -= dt;
        const t = 1 - pop.life / pop.maxLife;
        pop.sprite.position.y += dt * (2.2 * (1 - t * 0.6));
        const popScale = t < 0.18 ? 0.6 + (t / 0.18) * 0.55 : 1.15 - (t - 0.18) * 0.25;
        pop.sprite.scale.set(1.35 * popScale, 0.43 * popScale, 1);
        pop.sprite.material.opacity = t > 0.65 ? Math.max(0, (1 - t) / 0.35) : 1;
        if (pop.life <= 0) pop.sprite.visible = false;
      }
    }

    // Update Spark/Confetti Particles
    for (const p of this.particles) {
      if (p.life > 0) {
        p.life -= dt;
        p.vel.y -= 15 * dt;
        p.mesh.position.addScaledVector(p.vel, dt);
        p.mesh.rotation.x += dt * 9;
        p.mesh.rotation.y += dt * 7;
        p.mesh.scale.setScalar(Math.max(0.01, p.life / p.maxLife));
        if (p.life <= 0) p.mesh.visible = false;
      }
    }

    this.audio?.update(dt, {
      speed: Math.abs(this.speed),
      onGround: this.onGround,
      grinding: Boolean(this.grindingRail),
      inDashboard: false,
    });
  }
}
