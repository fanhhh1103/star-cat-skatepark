import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { PALETTE, TRACK, RAILS, RAMPS, STAR_COINS } from '../constants.js';
import * as ToonMat from '../render/toonMaterial.js';
import { CollisionWorld } from '../physics/collisionWorld.js';

const {
  createToonMaterial,
  getConcreteTexture,
  getAnimeFacadeTexture,
  getPopRampTexture,
  getPlywoodTexture,
  addInkOutline,
  addInkEdges,
  createStencilDecal,
} = ToonMat;

/**
 * High-Detail Sunlit Anime Sky-Island Skatepark (100% Original Sky-Garden & Arcade Craft!)
 * Visual & Gameplay Highlights:
 * - 3 Glowing HDR Speed Boost Arch Rings (z = -24, -74.5, -140) with Cat-Ear finials, pulsing cyan-gold rings & shockwave pass-through
 * - Lush cel-shaded Sakura & Wisteria hanging vine garlands cascading from clubhouses, launch curbs & Festival Gate
 * - Fluttering vertical street flags (Nobori banners) lining the cloud-sea promenade & quarter-pipes
 * - Cozy pastel cafe terrace parasols & benches + glowing Cat-Ear Rooftop Radio Spire atop Skyline Arcade
 * - 4 Rideable Concave Right-Side Quarter-Pipes with glowing neon coping & smooth hipped aprons
 */
export function createSkatePark(scene) {
  const root = new THREE.Group();
  scene.add(root);
  const colliders = new CollisionWorld();

  const concreteTex = getConcreteTexture();
  concreteTex.repeat.set(20, 56);
  const concreteMat = createToonMaterial({ color: 0xffffff, map: concreteTex });

  const deckTex = getConcreteTexture().clone();
  deckTex.needsUpdate = true;
  deckTex.repeat.set(3, 3);
  const deckMat = createToonMaterial({ color: PALETTE.concreteLight, map: deckTex, side: THREE.DoubleSide });

  const plywoodTex = getPlywoodTexture();
  plywoodTex.repeat.set(0.35, 0.35);
  const plywoodMat = createToonMaterial({ color: 0xffffff, map: plywoodTex, side: THREE.DoubleSide });

  const popVioletTex = getPopRampTexture('#7c5cff', '#ff5ca8', '#ffdf3b');
  popVioletTex.repeat.set(0.22, 0.22);
  const popRampViolet = createToonMaterial({ color: 0xffffff, map: popVioletTex, side: THREE.DoubleSide });

  const popMintTex = getPopRampTexture('#20e0d0', '#4568ff', '#fff6a8');
  popMintTex.repeat.set(0.22, 0.22);
  const popRampMint = createToonMaterial({ color: 0xffffff, map: popMintTex, side: THREE.DoubleSide });

  // Shared Botanical Cel Materials (Mint/Emerald Foliage + Sakura Pink + Wisteria Lavender)
  const leafEmeraldMat = createToonMaterial({ color: 0x35cf92 });
  const leafMintMat = createToonMaterial({ color: 0x6bf0b5 });
  const blossomSakuraMat = createToonMaterial({ color: 0xffa6d6 });
  const blossomPetalLightMat = createToonMaterial({ color: 0xffd8ee });
  const wisteriaVioletMat = createToonMaterial({ color: 0xb580ff });
  const wisteriaLilacMat = createToonMaterial({ color: 0xe3c6ff });
  const vineStemMat = createToonMaterial({ color: 0x2f6b58 });
  const vineOutlineMat = new THREE.MeshBasicMaterial({ color: 0x261a3d, side: THREE.BackSide });
  const baseIcoGeo = new THREE.IcosahedronGeometry(1, 0);

  const swayGarlands = [];

  /**
   * Helper: Builds a lush cel-shaded cascading Sakura & Wisteria vine garland cluster
   * with merged per-material geometries so 28 garlands cost tiny draw calls at locked 60fps!
   */
  function createHangingVineGarland({
    length = 2.6,
    width = 1.6,
    racemeCount = 3,
    isWisteria = true,
    phase = 0,
  } = {}) {
    const g = new THREE.Group();
    g.userData.phase = phase;

    const buckets = new Map();
    const pushGeo = (mat, geo) => {
      if (!buckets.has(mat)) buckets.set(mat, []);
      buckets.get(mat).push(geo.index ? geo.toNonIndexed() : geo);
    };
    const pushPuff = (mat, radius, sx, sy, sz, px, py, pz, outlineThick = 0.065, rz = 0) => {
      const fill = baseIcoGeo.clone();
      fill.scale(radius * sx, radius * sy, radius * sz);
      if (rz !== 0) fill.rotateZ(rz);
      fill.translate(px, py, pz);
      pushGeo(mat, fill);

      const out = baseIcoGeo.clone();
      const oMul = 1 + outlineThick;
      out.scale(radius * sx * oMul, radius * sy * oMul, radius * sz * oMul);
      if (rz !== 0) out.rotateZ(rz);
      out.translate(px, py, pz);
      pushGeo(vineOutlineMat, out);
    };

    // Lush overlapping top leafy valance cushion + tucked blossoms along ledge
    const leafCount = Math.max(5, Math.round(width * 2.9));
    for (let i = 0; i < leafCount; i++) {
      const frac = leafCount === 1 ? 0 : i / (leafCount - 1) - 0.5;
      const lx = frac * width;
      const ly = -Math.cos(frac * Math.PI) * 0.22 - (i % 2) * 0.08;
      const r = 0.40 + (i % 3) * 0.07;
      pushPuff(
        i % 2 === 0 ? leafEmeraldMat : leafMintMat,
        r,
        1.32,
        0.86,
        0.96,
        lx,
        ly,
        (i % 2) * 0.09,
        0.058,
        (i % 2 === 0 ? 1 : -1) * 0.22
      );
      if (i % 2 === 1) {
        const bMat = isWisteria ? wisteriaLilacMat : blossomPetalLightMat;
        pushPuff(bMat, r * 0.62, 1.0, 0.95, 0.92, lx, ly - 0.20, 0.14, 0.06);
      }
    }

    // Continuous overlapping foliage & floral raceme clusters (zero bare rod gaps!)
    const strandTotal = racemeCount + 1;
    for (let r = 0; r < strandTotal; r++) {
      const rFrac = strandTotal === 1 ? 0 : (r / (strandTotal - 1) - 0.5);
      const rx = rFrac * width * 0.84;
      const dropLen = length * (0.68 + ((r * 3 + 1) % 3) * 0.16);

      const stemCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(rx, -0.05, 0.02),
        new THREE.Vector3(rx + (r % 2 === 0 ? 0.16 : -0.16), -dropLen * 0.52, 0.14),
        new THREE.Vector3(rx + (r % 2 === 0 ? 0.05 : -0.05), -dropLen, 0.06)
      );
      pushGeo(vineStemMat, new THREE.TubeGeometry(stemCurve, 6, 0.055, 5, false));

      const clusterSteps = Math.max(7, Math.round(dropLen * 3.4));
      for (let b = 0; b < clusterSteps; b++) {
        const t = (b + 0.35) / clusterSteps;
        const pt = stemCurve.getPoint(Math.min(1, t));
        const sideJitter = ((b + r) % 2 === 0 ? 1 : -1) * 0.085 * (1 - t * 0.45);

        if (t < 0.34) {
          // Dense trailing ivy foliage clusters near the upper cascade
          const leafR = (1.0 - t * 0.35) * 0.36;
          const lMat = (b + r) % 2 === 0 ? leafEmeraldMat : leafMintMat;
          pushPuff(lMat, leafR, 1.26, 0.92, 0.92, pt.x + sideJitter, pt.y, pt.z, 0.06, sideJitter * 2.4);
        }

        // Plump overlapping Wisteria / Sakura blossom clusters cascading to a tapered floral tip
        if (t >= 0.16) {
          const taper = 1.0 - Math.max(0, t - 0.16) * 0.58;
          const radius = taper * 0.38;
          const useWisteria = isWisteria ? (r + b) % 4 !== 0 : (r + b) % 4 === 0;
          const mat = useWisteria
            ? (b % 2 === 0 ? wisteriaVioletMat : wisteriaLilacMat)
            : (b % 2 === 0 ? blossomSakuraMat : blossomPetalLightMat);
          pushPuff(mat, radius, 1.04, 1.36, 1.02, pt.x - sideJitter * 0.65, pt.y, pt.z + 0.03, 0.062);

          // Tucked side leaf sprig for authentic botanical silhouette
          if (b % 3 === 1 && t < 0.72) {
            pushPuff(leafMintMat, radius * 0.74, 1.24, 0.68, 0.84, pt.x + sideJitter * 1.6, pt.y + 0.06, pt.z, 0.058, sideJitter * 3.0);
          }
        }
      }
    }

    for (const [mat, geos] of buckets.entries()) {
      const merged = mergeGeometries(geos, false);
      if (merged) {
        const m = new THREE.Mesh(merged, mat);
        if (mat === vineOutlineMat) m.userData.isOutline = true;
        g.add(m);
      }
    }

    swayGarlands.push(g);
    return g;
  }

  // =========================================================================
  // 1. FLOATING ROOFTOP DECK, LAUNCH PAD & PAINTED FLOOR GRAPHICS
  // =========================================================================
  const plaza = new THREE.Mesh(new THREE.BoxGeometry(44, 4.4, 228), concreteMat);
  plaza.position.set(0, -2.2, -104);
  plaza.receiveShadow = true;
  addInkEdges(plaza, 26, PALETTE.inkDark, 0.55);
  root.add(plaza);

  const underTrim = new THREE.Mesh(
    new THREE.BoxGeometry(45.2, 1.4, 229.2),
    createToonMaterial({ color: PALETTE.neonPurple })
  );
  underTrim.position.set(0, -4.9, -104);
  addInkEdges(underTrim, 26);
  root.add(underTrim);

  // Clean Painted Skate Lane Lines & Glowing Directional Chevron Boost Markers on the Ground
  const laneMat = new THREE.MeshBasicMaterial({ color: PALETTE.neonPurple, transparent: true, opacity: 0.48 });
  for (const lx of [-11.5, 11.5]) {
    const line = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 178), laneMat);
    line.rotation.x = -Math.PI / 2;
    line.position.set(lx, 0.025, -102);
    root.add(line);
  }

  // Painted Glowing Chevron Arrows (>>>) leading into kickers, boost gates & quarter-pipes
  const chevronMat = createStencilDecal((ctx) => {
    ctx.strokeStyle = '#1a1530';
    ctx.fillStyle = '#20e0d0';
    ctx.lineWidth = 10;
    for (let i = 0; i < 3; i++) {
      const y = 32 + i * 74;
      ctx.beginPath();
      ctx.moveTo(90, y + 52); ctx.lineTo(256, y); ctx.lineTo(422, y + 52);
      ctx.lineTo(422, y + 84); ctx.lineTo(256, y + 32); ctx.lineTo(90, y + 84);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }, 512, 256);
  for (const [cx, cz, rotY] of [
    [0, -19.5, 0], [-7.2, -27, 0], [0, -71.5, 0], [8.2, -88, 0],
    [0, -110, 0], [0, -136.5, 0], [11.8, -26, -0.48], [11.8, -66, -0.48],
  ]) {
    const ch = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 4.0), chevronMat);
    ch.rotation.order = 'YXZ';
    ch.rotation.y = rotY;
    ch.rotation.x = -Math.PI / 2;
    ch.position.set(cx, 0.03, cz);
    root.add(ch);
  }

  // Stylish Zone Number Stencils painted on the concrete (01 / 02 / 03)
  const addZoneStencil = (numStr, x, z) => {
    const mat = createStencilDecal((ctx) => {
      ctx.fillStyle = 'rgba(136, 88, 255, 0.28)';
      ctx.font = '900 180px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(numStr, 256, 130);
    }, 512, 256);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 3.6), mat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.025, z);
    root.add(m);
  };
  addZoneStencil('01', 6.2, -19);
  addZoneStencil('02', -7.5, -83);
  addZoneStencil('03', 0, -145);

  // Pastel Anime Rooftop Safety Fence + Bollards along Right Cloud-Sea Edge
  const fencePostMat = createToonMaterial({ color: 0xffffff });
  const fenceBarMat = createToonMaterial({ color: PALETTE.neonPink });
  for (let z = 6; z >= -205; z -= 8) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.2, 8), fencePostMat);
    post.position.set(21.6, 1.1, z);
    addInkOutline(post, 0.15);
    root.add(post);
  }
  const fenceTop = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 214), fenceBarMat);
  fenceTop.position.set(21.6, 2.05, -100);
  root.add(fenceTop);
  const fenceMid = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 214), createToonMaterial({ color: PALETTE.neonCyan }));
  fenceMid.position.set(21.6, 1.15, -100);
  root.add(fenceMid);
  // Solid full-length Right Cloud-Sea Safety Fence collider (prevents ever clipping over the right railing!)
  colliders.addBox({
    id: 'right-fence',
    x: 21.65,
    z: -100,
    yMin: 0,
    yMax: 2.6,
    w: 0.45,
    d: 216,
    tag: 'fence',
    cameraSolid: false,
  });

  // Elevated Rooftop Launch Deck (z = +9..-4.5, y = 4.8)
  const launchDeck = new THREE.Mesh(new THREE.BoxGeometry(13.2, TRACK.deckHeight, 13.5), deckMat);
  launchDeck.position.set(0, TRACK.deckHeight / 2, 2.25);
  launchDeck.castShadow = true;
  launchDeck.receiveShadow = true;
  addInkEdges(launchDeck, 24);
  root.add(launchDeck);
  // Solid Launch Deck base volume (blocks walking under/into the elevated platform while keeping top & drop-ramp walkable!)
  colliders.addBox({
    id: 'launch-deck-base',
    x: 0,
    z: 2.25,
    yMin: 0,
    yMax: TRACK.deckHeight,
    w: 13.2,
    d: 13.5,
    walkableTop: true,
    tag: 'deck',
    cameraSolid: true,
  });

  // Glowing HDR Neon Launch Edge Strip
  const lipTrim = new THREE.Mesh(
    new THREE.BoxGeometry(13.3, 0.34, 0.5),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(PALETTE.neonYellow).multiplyScalar(1.38), toneMapped: false })
  );
  lipTrim.position.set(0, TRACK.deckHeight - 0.04, TRACK.dropOffZ);
  addInkEdges(lipTrim, 25);
  root.add(lipTrim);

  // Bold Street-Art Star-Cat Floor Medallion right at the base of the drop-in ramp
  const medallionMat = createStencilDecal((ctx) => {
    ctx.translate(256, 256);
    ctx.strokeStyle = 'rgba(26, 21, 48, 0.72)';
    ctx.fillStyle = 'rgba(255, 223, 59, 0.34)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(0, 0, 210, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(136, 88, 255, 0.55)';
    ctx.lineWidth = 8;
    ctx.setLineDash([28, 16]);
    ctx.beginPath();
    ctx.arc(0, 0, 178, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = 'rgba(255, 92, 168, 0.42)';
    ctx.beginPath();
    ctx.moveTo(0, -136); ctx.lineTo(36, -36); ctx.lineTo(136, 0); ctx.lineTo(36, 36);
    ctx.lineTo(0, 136); ctx.lineTo(-36, 36); ctx.lineTo(-136, 0); ctx.lineTo(-36, -36);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(26, 21, 48, 0.75)';
    ctx.lineWidth = 7;
    ctx.stroke();

    ctx.fillStyle = 'rgba(26, 21, 48, 0.78)';
    ctx.font = '900 44px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('STAR-CAT', 0, -6);
    ctx.font = '900 26px Inter, sans-serif';
    ctx.fillText('SKYLINE PARK', 0, 34);
  }, 512, 512);
  const medallion = new THREE.Mesh(new THREE.PlaneGeometry(11.5, 11.5), medallionMat);
  medallion.rotation.x = -Math.PI / 2;
  medallion.position.set(0, 0.032, -22.5);
  root.add(medallion);

  // Authentic Hand-Sprayed Street-Graffiti Ground Controls: [WASD] & [SPACE]
  const wasdMat = createStencilDecal((ctx) => {
    const drawSprayKey = (x, y, label, rot) => {
      ctx.save();
      ctx.translate(x + 52, y + 42);
      ctx.rotate(rot);
      const g = ctx.createRadialGradient(0, 0, 26, 0, 0, 74);
      g.addColorStop(0, 'rgba(26, 21, 48, 0.34)');
      g.addColorStop(1, 'rgba(26, 21, 48, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(-74, -64, 148, 128);

      ctx.fillStyle = '#fff9eb';
      ctx.strokeStyle = '#1a1530';
      ctx.lineWidth = 9;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.roundRect(-50, -38, 100, 76, 12);
      ctx.fill();
      ctx.stroke();

      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(-55, -42, 108, 82, 14);
      ctx.stroke();

      ctx.fillStyle = '#1a1530';
      for (let s = 0; s < 14; s++) {
        const a = s * 1.9, rad = 46 + (s % 4) * 7;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * rad, Math.sin(a) * rad * 0.76, 2 + (s % 3), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#1a1530';
      ctx.font = '900 44px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, 0, 2);
      ctx.restore();
    };
    drawSprayKey(196, 24, 'W', -0.05);
    drawSprayKey(76, 126, 'A', 0.04);
    drawSprayKey(196, 128, 'S', -0.02);
    drawSprayKey(316, 124, 'D', 0.06);
  }, 512, 256);
  const wasdDecal = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.9), wasdMat);
  wasdDecal.rotation.x = -Math.PI / 2;
  wasdDecal.position.set(-3.4, TRACK.deckHeight + 0.032, 0.35);
  root.add(wasdDecal);

  const spaceMat = createStencilDecal((ctx) => {
    ctx.save();
    ctx.translate(256, 118);
    ctx.rotate(0.025);
    const g = ctx.createRadialGradient(0, 0, 60, 0, 0, 235);
    g.addColorStop(0, 'rgba(26, 21, 48, 0.32)');
    g.addColorStop(1, 'rgba(26, 21, 48, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(-240, -90, 480, 180);

    ctx.strokeStyle = '#1a1530';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-210, 46); ctx.lineTo(-140, 68);
    ctx.moveTo(155, 48); ctx.lineTo(222, 74);
    ctx.stroke();

    ctx.fillStyle = '#fff9eb';
    ctx.lineWidth = 10;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.roundRect(-208, -46, 416, 92, 14);
    ctx.fill();
    ctx.stroke();

    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(-216, -52, 430, 102, 16);
    ctx.stroke();

    ctx.fillStyle = '#1a1530';
    for (let s = 0; s < 24; s++) {
      const px = -225 + (s * 43) % 450;
      const py = (s % 2 === 0 ? -58 : 54) + (s % 5) * 3;
      ctx.beginPath();
      ctx.arc(px, py, 2 + (s % 3), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#1a1530';
    ctx.font = '900 56px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SPACE', 0, 2);

    ctx.font = '900 22px Inter, sans-serif';
    ctx.fillStyle = '#6838f5';
    ctx.fillText('OLLIE & 360° FLIP ✦', 0, 76);
    ctx.restore();
  }, 512, 256);
  const spaceDecal = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.9), spaceMat);
  spaceDecal.rotation.x = -Math.PI / 2;
  spaceDecal.position.set(3.4, TRACK.deckHeight + 0.032, 0.45);
  root.add(spaceDecal);

  // Stylized Launch Deck Side Curbs + Exterior Sky-Garden Flower Garlands
  const curbMat = createToonMaterial({ color: 0xfff8ef });
  const curbCapMat = createToonMaterial({ color: PALETTE.neonPurple });
  for (const sx of [-6.35, 6.35]) {
    const curb = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.72, 13.4), curbMat);
    curb.position.set(sx, TRACK.deckHeight + 0.36, 2.25);
    curb.castShadow = true;
    curb.receiveShadow = true;
    addInkEdges(curb, 25);
    root.add(curb);
    const capBar = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.16, 13.5), curbCapMat);
    capBar.position.set(sx, TRACK.deckHeight + 0.74, 2.25);
    addInkEdges(capBar, 25);
    root.add(capBar);
    // Solid Launch Deck Side Curbs (bump/slide cleanly on deck, or Ollie cleanly over them!)
    colliders.addBox({
      id: sx < 0 ? 'launch-curb-left' : 'launch-curb-right',
      x: sx,
      z: 2.25,
      yMin: TRACK.deckHeight,
      yMax: TRACK.deckHeight + 0.84,
      w: 0.78,
      d: 13.5,
      walkableTop: true,
      tag: 'curb',
      cameraSolid: false,
    });

    // Exterior launch deck hanging sky-garden swags (never intrudes on skating pad)
    for (const gz of [4.2, -1.6]) {
      const swag = createHangingVineGarland({
        length: 2.2,
        width: 2.4,
        racemeCount: 3,
        isWisteria: gz > 0,
        phase: sx + gz,
      });
      swag.position.set(sx + Math.sign(sx) * 0.46, TRACK.deckHeight + 0.45, gz);
      swag.rotation.y = sx < 0 ? -Math.PI / 2 : Math.PI / 2;
      root.add(swag);
    }
  }

  // =========================================================================
  // 2. ANIME STREET CLUBHOUSES + HANGING VINE GARLANDS + CAFE TERRACES + CAT-EAR SPIRE
  // =========================================================================
  const leftTown = new THREE.Group();
  root.add(leftTown);

  const awningCanvas = document.createElement('canvas');
  awningCanvas.width = 256;
  awningCanvas.height = 128;
  const actxA = awningCanvas.getContext('2d');
  for (let x = 0; x < 256; x += 32) {
    actxA.fillStyle = (x / 32) % 2 === 0 ? '#ff6fa8' : '#fffdf7';
    actxA.fillRect(x, 0, 32, 128);
  }
  const awningTex = new THREE.CanvasTexture(awningCanvas);
  awningTex.wrapS = THREE.RepeatWrapping;
  awningTex.repeat.set(3, 1);
  awningTex.colorSpace = THREE.SRGBColorSpace;
  const awningMat = createToonMaterial({ color: 0xffffff, map: awningTex });

  const houseSpecs = [
    { x: -27.5, z: -12, w: 12.5, h: 12.0, d: 24, wall: '#fff4e6', trim: '#8858ff', win: '#5bb8ff', roof: PALETTE.neonPurple, sign: '✦ STAR-CAT SKATE' },
    { x: -30.0, z: -46, w: 14.0, h: 16.5, d: 28, wall: '#f3edff', trim: '#ff5ca8', win: '#66d4ff', roof: PALETTE.neonPink, sign: '★ SKYLINE ARCADE', tallest: true },
    { x: -27.5, z: -88, w: 12.5, h: 11.5, d: 26, wall: '#e8fcf5', trim: '#20e0d0', win: '#5ba8ff', roof: PALETTE.neonCyan, sign: '✦ ROOFTOP CAFE' },
    { x: -30.0, z: -132, w: 14.0, h: 15.0, d: 28, wall: '#fff1f7', trim: '#ff7a45', win: '#72b8ff', roof: PALETTE.neonYellow, sign: '★ STAR STUDIO 04' },
  ];

  let spireStarCore = null;
  let spireBeaconOrb = null;
  const spireSignalRings = [];

  for (let hIdx = 0; hIdx < houseSpecs.length; hIdx++) {
    const hs = houseSpecs[hIdx];
    const hg = new THREE.Group();
    const facTex = getAnimeFacadeTexture(hs.wall, hs.trim, hs.win);
    facTex.repeat.set(2, Math.max(1, Math.round(hs.h / 11)));
    const facMat = createToonMaterial({ color: 0xffffff, map: facTex });
    const plainSideMat = createToonMaterial({ color: hs.wall });

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(hs.w, hs.h, hs.d),
      [facMat, plainSideMat, plainSideMat, plainSideMat, facMat, facMat]
    );
    body.position.set(hs.x, hs.h / 2 - 0.5, hs.z);
    body.castShadow = true;
    body.receiveShadow = true;
    addInkEdges(body, 25, PALETTE.inkDark, 0.65);
    hg.add(body);
    // Solid Anime Clubhouse Building volume (blocks both skater and camera!)
    colliders.addBox({
      id: `clubhouse-${hIdx}`,
      x: hs.x,
      z: hs.z,
      yMin: 0,
      yMax: hs.h + 0.8,
      w: hs.w,
      d: hs.d,
      tag: 'building',
      cameraSolid: true,
    });

    const cap = new THREE.Mesh(
      new THREE.BoxGeometry(hs.w + 1.0, 1.2, hs.d + 1.0),
      createToonMaterial({ color: hs.roof })
    );
    cap.position.set(hs.x, hs.h + 0.05, hs.z);
    addInkEdges(cap, 25);
    hg.add(cap);

    const ac = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.8, 2.8), createToonMaterial({ color: 0xe6e1ed }));
    ac.position.set(hs.x + 2.2, hs.h + 1.5, hs.z + 5.5);
    addInkEdges(ac, 25);
    hg.add(ac);

    // Open sleek anime balcony with slim handrail & stanchion posts
    const balcLen = hs.d * 0.56;
    const balcY = hs.h * 0.58;
    const balcFrontX = hs.x + hs.w / 2 + 1.58;
    const balc = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.32, balcLen), createToonMaterial({ color: 0xfffdf8 }));
    balc.position.set(hs.x + hs.w / 2 + 0.8, balcY, hs.z);
    addInkEdges(balc, 25);
    hg.add(balc);
    const railMatB = createToonMaterial({ color: 0x2a2148 });
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, balcLen), railMatB);
    topBar.position.set(balcFrontX, balcY + 1.05, hs.z);
    hg.add(topBar);
    const midBar = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, balcLen), createToonMaterial({ color: hs.roof }));
    midBar.position.set(balcFrontX, balcY + 0.56, hs.z);
    hg.add(midBar);
    const postCount = Math.max(4, Math.round(balcLen / 2.6));
    for (let p = 0; p <= postCount; p++) {
      const pz = hs.z - balcLen / 2 + (p / postCount) * balcLen;
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.02, 0.11), railMatB);
      post.position.set(balcFrontX, balcY + 0.54, pz);
      hg.add(post);
    }

    // Draping Cel-Shaded Sakura & Wisteria Garlands cascading from Balcony & Roof Eaves!
    for (const frac of [-0.33, 0, 0.33]) {
      const balcVine = createHangingVineGarland({
        length: 2.35,
        width: 2.9,
        racemeCount: 3,
        isWisteria: (hIdx + Math.round((frac + 1) * 3)) % 2 === 0,
        phase: hIdx * 1.4 + frac * 3.1,
      });
      balcVine.position.set(balcFrontX + 0.12, balcY + 0.88, hs.z + frac * balcLen * 0.82);
      balcVine.rotation.y = Math.PI / 2;
      hg.add(balcVine);
    }

    for (const rFrac of [-0.36, 0.36]) {
      const roofVine = createHangingVineGarland({
        length: 2.8,
        width: 3.2,
        racemeCount: 3,
        isWisteria: rFrac < 0,
        phase: hIdx * 2.1 + rFrac * 2.5,
      });
      roofVine.position.set(hs.x + hs.w / 2 + 0.62, hs.h - 0.35, hs.z + rFrac * hs.d * 0.72);
      roofVine.rotation.y = Math.PI / 2;
      hg.add(roofVine);
    }

    // Candy-striped arcade awning facing the skate track
    const awn = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.42, hs.d * 0.72), awningMat);
    awn.position.set(hs.x + hs.w / 2 + 1.5, 4.6, hs.z);
    awn.rotation.z = -0.24;
    addInkEdges(awn, 25);
    hg.add(awn);

    // Glowing Neon Rooftop Signboard
    const sCan = document.createElement('canvas');
    sCan.width = 512;
    sCan.height = 128;
    const sc = sCan.getContext('2d');
    sc.fillStyle = '#1a1530';
    sc.fillRect(0, 0, 512, 128);
    sc.strokeStyle = '#ffdf3b';
    sc.lineWidth = 10;
    sc.strokeRect(8, 8, 496, 112);
    sc.fillStyle = '#ffffff';
    sc.font = '900 40px Inter, sans-serif';
    sc.textAlign = 'center';
    sc.textBaseline = 'middle';
    sc.fillText(hs.sign, 256, 66);
    const sTex = new THREE.CanvasTexture(sCan);
    sTex.colorSpace = THREE.SRGBColorSpace;
    const signBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 2.2, 9.6),
      [
        new THREE.MeshBasicMaterial({ map: sTex }),
        createToonMaterial({ color: 0x1a1530 }),
        createToonMaterial({ color: 0x1a1530 }),
        createToonMaterial({ color: 0x1a1530 }),
        createToonMaterial({ color: 0x1a1530 }),
        createToonMaterial({ color: 0x1a1530 }),
      ]
    );
    signBox.position.set(hs.x + hs.w / 2 + 0.2, hs.h + 1.85, hs.z);
    addInkEdges(signBox, 25);
    hg.add(signBox);

    // Stylized Glowing Cat-Ear Rooftop Radio Spire atop the Tallest Building (SKYLINE ARCADE)!
    if (hs.tallest) {
      const spire = new THREE.Group();
      spire.position.set(hs.x + 1.2, hs.h + 0.65, hs.z - 2.0);

      const basePod = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.85, 1.8, 8), createToonMaterial({ color: 0x2a2148 }));
      basePod.position.y = 0.9;
      addInkEdges(basePod, 24);
      spire.add(basePod);

      const mastLower = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.58, 6.2, 8), createToonMaterial({ color: 0xfff8f2 }));
      mastLower.position.y = 4.8;
      addInkOutline(mastLower, 0.08);
      spire.add(mastLower);

      const mastMid = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.32, 5.2, 8), createToonMaterial({ color: PALETTE.neonPink }));
      mastMid.position.y = 10.4;
      addInkOutline(mastMid, 0.09);
      spire.add(mastMid);

      const mastTip = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.18, 3.4, 8), createToonMaterial({ color: 0xfff8f2 }));
      mastTip.position.y = 14.5;
      addInkOutline(mastTip, 0.12);
      spire.add(mastTip);

      // Dipole antenna cross-arms + glowing cyan insulator tips
      const dipoleCyanMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0x42f8ee).multiplyScalar(1.46),
        toneMapped: false,
      });
      for (const [armY, armSpan] of [[6.2, 4.2], [11.2, 3.0]]) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, armSpan), createToonMaterial({ color: 0x2a2148 }));
        bar.position.y = armY;
        spire.add(bar);
        for (const s of [-1, 1]) {
          const tip = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), dipoleCyanMat);
          tip.position.set(0, armY, s * (armSpan * 0.5));
          addInkOutline(tip, 0.14);
          spire.add(tip);
        }
      }

      // Signature Cat-Ear Orbital Broadcast Dish facing the Skatepark
      const dishGroup = new THREE.Group();
      dishGroup.position.set(0.55, 8.6, 0);
      dishGroup.rotation.y = Math.PI / 2;

      const dishHalo = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.14, 8, 28), dipoleCyanMat);
      addInkOutline(dishHalo, 0.12);
      dishGroup.add(dishHalo);

      for (const s of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.35, 4), createToonMaterial({ color: PALETTE.neonPurple }));
        ear.position.set(s * 1.25, 1.55, 0);
        ear.rotation.y = Math.PI / 4;
        ear.rotation.z = -s * 0.34;
        addInkOutline(ear, 0.08);
        dishGroup.add(ear);

        const earIn = new THREE.Mesh(
          new THREE.ConeGeometry(0.38, 0.82, 4),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff73be).multiplyScalar(1.42), toneMapped: false })
        );
        earIn.position.set(s * 1.22, 1.48, 0.18);
        earIn.rotation.y = Math.PI / 4;
        earIn.rotation.z = -s * 0.34;
        dishGroup.add(earIn);
      }

      const starMatSpire = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0xffe85c).multiplyScalar(1.48),
        toneMapped: false,
      });
      spireStarCore = new THREE.Group();
      const sv = new THREE.Mesh(new THREE.OctahedronGeometry(0.85, 0), starMatSpire);
      sv.scale.set(0.42, 1.45, 0.42);
      const sh = new THREE.Mesh(new THREE.OctahedronGeometry(0.85, 0), starMatSpire);
      sh.scale.set(1.45, 0.42, 0.42);
      spireStarCore.add(sv, sh);
      dishGroup.add(spireStarCore);
      spire.add(dishGroup);

      // Apex Pulsing HDR Sky-Beacon Orb + Signal Rings
      spireBeaconOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.56, 12, 10),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff6ac2).multiplyScalar(1.55), toneMapped: false })
      );
      spireBeaconOrb.position.y = 16.4;
      addInkOutline(spireBeaconOrb, 0.12);
      spire.add(spireBeaconOrb);

      for (let r = 0; r < 2; r++) {
        const sigRing = new THREE.Mesh(
          new THREE.RingGeometry(0.75, 0.95, 24),
          new THREE.MeshBasicMaterial({
            color: new THREE.Color(0x52f8ff).multiplyScalar(1.42),
            transparent: true,
            opacity: 0.6,
            side: THREE.DoubleSide,
            depthWrite: false,
            toneMapped: false,
          })
        );
        sigRing.rotation.x = -Math.PI / 2;
        sigRing.position.y = 16.4;
        sigRing.userData.phase = r * 0.5;
        spire.add(sigRing);
        spireSignalRings.push(sigRing);
      }

      hg.add(spire);
    }

    leftTown.add(hg);
  }

  // Detailed Street Props: Pastel Soda Vending Machines + Potted Flower Planters
  const vmColors = [PALETTE.neonCyan, PALETTE.neonPink, PALETTE.neonYellow, PALETTE.neonPurple];
  for (let i = 0; i < 4; i++) {
    const z = -18 - i * 38;
    const vm = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(1.7, 3.2, 2.2), createToonMaterial({ color: vmColors[i] }));
    box.position.y = 1.6;
    box.castShadow = true;
    addInkEdges(box, 25);
    vm.add(box);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.7), new THREE.MeshBasicMaterial({ color: 0xfff8e7 }));
    screen.rotation.y = Math.PI / 2;
    screen.position.set(0.88, 2.0, 0);
    vm.add(screen);
    vm.position.set(-19.8, 0, z);
    leftTown.add(vm);
    colliders.addBox({
      id: `vending-${i}`,
      x: -19.8,
      z,
      yMin: 0,
      yMax: 3.2,
      w: 1.75,
      d: 2.25,
      walkableTop: true,
      tag: 'prop',
      cameraSolid: true,
    });

    const planter = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.9, 2.4), createToonMaterial({ color: PALETTE.woodWarm }));
    planter.position.set(-19.5, 0.45, z - 3.6);
    addInkEdges(planter, 25);
    leftTown.add(planter);
    colliders.addBox({
      id: `planter-${i}`,
      x: -19.5,
      z: z - 3.6,
      yMin: 0,
      yMax: 1.55,
      w: 1.85,
      d: 2.45,
      walkableTop: true,
      tag: 'prop',
      cameraSolid: false,
    });
    const bush = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05, 1), createToonMaterial({ color: PALETTE.mintGreen }));
    bush.position.set(-19.5, 1.25, z - 3.6);
    bush.scale.set(1.0, 0.65, 1.35);
    addInkOutline(bush, 0.05);
    leftTown.add(bush);
  }

  // Cozy Rooftop Pastel Cafe Terrace Parasols, Bistro Tables & Park Benches along Left Sidewalk!
  function buildParasolMaterial(stripeHex) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 === 0 ? stripeHex : '#fffcf5';
      ctx.fillRect(i * 32, 0, 32, 128);
    }
    ctx.fillStyle = '#1a1530';
    ctx.fillRect(0, 118, 256, 10);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return createToonMaterial({ color: 0xffffff, map: tex, side: THREE.DoubleSide });
  }

  const parasolMats = [
    buildParasolMaterial('#ff70b5'),
    buildParasolMaterial('#2be2d0'),
    buildParasolMaterial('#9a6eff'),
  ];
  const cafeWoodMat = createToonMaterial({ color: 0xe3a46b });
  const cafeCreamMat = createToonMaterial({ color: 0xfffaf0 });
  const cafeDarkMat = createToonMaterial({ color: 0x2c234b });

  const terraceZList = [-8.5, -12.8, -48.5, -77.5, -82.5, -108.5, -114.0];
  for (let i = 0; i < terraceZList.length; i++) {
    const tz = terraceZList[i];
    const tg = new THREE.Group();
    tg.position.set(-18.35, 0, tz);

    // Bistro round table + pole + striped octagonal parasol canopy
    const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.12, 12), cafeCreamMat);
    tableTop.position.y = 0.92;
    tableTop.castShadow = true;
    addInkOutline(tableTop, 0.07);
    tg.add(tableTop);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.25, 8), cafeDarkMat);
    pole.position.y = 1.62;
    tg.add(pole);

    const canopy = new THREE.Mesh(new THREE.ConeGeometry(2.05, 0.92, 8), parasolMats[i % parasolMats.length]);
    canopy.position.y = 3.22;
    canopy.rotation.y = i * 0.4;
    canopy.castShadow = true;
    addInkOutline(canopy, 0.045);
    tg.add(canopy);

    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), createToonMaterial({ color: PALETTE.neonYellow }));
    finial.position.y = 3.74;
    addInkOutline(finial, 0.14);
    tg.add(finial);

    // Cute cel-shaded berry parfait / teacup on table
    const cup = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.11, 0.24, 8),
      createToonMaterial({ color: i % 2 === 0 ? PALETTE.neonPink : PALETTE.neonCyan })
    );
    cup.position.set(0.28, 1.1, -0.18);
    addInkOutline(cup, 0.12);
    tg.add(cup);

    // Cozy warm-wood sidewalk bench facing the skate track
    const bench = new THREE.Group();
    bench.position.set(-0.95, 0, 1.55);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.12, 1.85), cafeWoodMat);
    seat.position.y = 0.52;
    seat.castShadow = true;
    addInkEdges(seat, 24);
    bench.add(seat);
    const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.52, 1.85), cafeWoodMat);
    backrest.position.set(-0.26, 0.86, 0);
    backrest.rotation.z = 0.14;
    addInkEdges(backrest, 24);
    bench.add(backrest);
    for (const lz of [-0.72, 0.72]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.5, 0.12), cafeDarkMat);
      leg.position.set(0, 0.25, lz);
      bench.add(leg);
    }
    tg.add(bench);

    leftTown.add(tg);
    // Solid Bistro Table + Parasol Pole + Park Bench colliders
    colliders.addCylinder({
      id: `cafe-table-${i}`,
      x: -18.35,
      z: tz,
      yMin: 0,
      yMax: 1.0,
      radius: 0.98,
      walkableTop: true,
      tag: 'prop',
    });
    colliders.addCylinder({
      id: `cafe-pole-${i}`,
      x: -18.35,
      z: tz,
      yMin: 1.0,
      yMax: 3.3,
      radius: 0.16,
      tag: 'pillar',
    });
    colliders.addBox({
      id: `cafe-bench-${i}`,
      x: -19.3,
      z: tz + 1.55,
      yMin: 0,
      yMax: 0.96,
      w: 0.72,
      d: 1.9,
      walkableTop: true,
      tag: 'prop',
      cameraSolid: false,
    });
  }

  // Stylized Glowing Retro Anime Streetlamps lining BOTH sides of the skyline promenade
  const lampGlobeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff2a6).multiplyScalar(1.42), toneMapped: false });
  const lampPoleMat = createToonMaterial({ color: 0x2c244b });
  for (let z = -16; z >= -168; z -= 26) {
    for (const side of [-1, 1]) {
      const lg = new THREE.Group();
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 6.2, 8), lampPoleMat);
      pole.position.y = 3.1;
      lg.add(pole);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 0.14), lampPoleMat);
      arm.position.set(-side * 0.65, 6.1, 0);
      lg.add(arm);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), lampGlobeMat);
      bulb.position.set(-side * 1.25, 5.75, 0);
      addInkOutline(bulb, 0.12);
      lg.add(bulb);
      lg.position.set(side * 18.8, 0, z);
      root.add(lg);
      colliders.addCylinder({
        id: `lamp-${side}-${z}`,
        x: side * 18.8,
        z,
        yMin: 0,
        yMax: 6.2,
        radius: 0.22,
        tag: 'pillar',
      });
    }
  }

  // =========================================================================
  // 2B. FLUTTERING VERTICAL STREET FLAGS (NOBORI BANNERS) ALONG PROMENADE & QUARTER-PIPES
  // =========================================================================
  const noboriBanners = [];
  const fallbackBannerUniforms = [];

  function buildNoboriTexture(bgTop, bgBot, accentHex, labelTop, labelBot) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 640;
    const ctx = c.getContext('2d');

    ctx.fillStyle = bgTop;
    ctx.fillRect(0, 0, 256, 640);

    // Bold diagonal pop-art block
    ctx.fillStyle = bgBot;
    ctx.beginPath();
    ctx.moveTo(0, 290); ctx.lineTo(256, 210);
    ctx.lineTo(256, 640); ctx.lineTo(0, 640);
    ctx.closePath();
    ctx.fill();

    // Crisp comic border + pole sleeve loops
    ctx.strokeStyle = '#1a1530';
    ctx.lineWidth = 12;
    ctx.strokeRect(10, 10, 236, 620);

    // Stylized 4-point Star emblem at top
    ctx.fillStyle = accentHex;
    ctx.strokeStyle = '#1a1530';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(128, 52); ctx.lineTo(148, 102); ctx.lineTo(198, 122); ctx.lineTo(148, 142);
    ctx.lineTo(128, 192); ctx.lineTo(108, 142); ctx.lineTo(58, 122); ctx.lineTo(108, 102);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Crisp vertical geometric lettering
    ctx.fillStyle = '#1a1530';
    ctx.font = '900 44px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(labelTop, 128, 268);

    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(28, 306, 200, 12);

    ctx.fillStyle = '#fffdf8';
    ctx.strokeStyle = '#1a1530';
    ctx.lineWidth = 8;
    ctx.font = '900 52px Inter, sans-serif';
    const chars = labelBot.split('');
    for (let i = 0; i < chars.length; i++) {
      const cy = 374 + i * 54;
      ctx.strokeText(chars[i], 128, cy);
      ctx.fillText(chars[i], 128, cy);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  function makeNoboriMaterial(tex, pinMode = 'poleLeft') {
    if (typeof ToonMat.createAnimatedBannerMaterial === 'function') {
      return ToonMat.createAnimatedBannerMaterial(tex, { side: THREE.DoubleSide, pinMode });
    }
    const mat = createToonMaterial({ color: 0xffffff, map: tex, side: THREE.DoubleSide });
    const uTime = { value: 0 };
    fallbackBannerUniforms.push(uTime);
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uBannerTime = uTime;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uBannerTime;')
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          float pin = ${pinMode === 'poleRight' ? 'clamp(1.0 - uv.x, 0.0, 1.0)' : 'clamp(uv.x, 0.0, 1.0)'};
          transformed.z += sin(uBannerTime * 4.6 + position.y * 2.2 + uv.x * 3.5) * 0.22 * pin;`
        );
    };
    return mat;
  }

  const noboriTexList = [
    buildNoboriTexture('#2be8d8', '#4f6bff', '#ffdf3b', 'SKYLINE', 'SKATE'),
    buildNoboriTexture('#ff6bb5', '#8858ff', '#fff6a8', 'STARCAT', 'TURBO'),
    buildNoboriTexture('#ffe24a', '#ff7a45', '#ffffff', 'ARCADE', 'PARK✦'),
  ];
  const noboriMatsLeft = noboriTexList.map((tex) => makeNoboriMaterial(tex, 'poleLeft'));
  const noboriMatsRight = noboriTexList.map((tex) => makeNoboriMaterial(tex, 'poleRight'));

  const bannerFlagLeftGeo = new THREE.PlaneGeometry(1.26, 3.45, 7, 12);
  bannerFlagLeftGeo.translate(0.65, -1.72, 0); // Left promenade: mast on left (uv.x = 0), arm extends +X into park

  const bannerFlagRightGeo = new THREE.PlaneGeometry(1.26, 3.45, 7, 12);
  bannerFlagRightGeo.translate(-0.65, -1.72, 0); // Right promenade: mast on right (uv.x = 1), arm extends -X into park so +Z front face is 100% unmirrored & sunlit!

  const noboriPlacements = [
    // Right cloud-sea promenade & quarter-pipe flanks (front face +Z angled toward approaching camera & sunlit!)
    [21.05, -6, -0.35], [21.05, -18, -0.35], [21.05, -33.5, -0.35],
    [21.05, -47, -0.35], [21.05, -58.5, -0.35], [21.05, -73.5, -0.35],
    [21.05, -90, -0.35], [21.05, -102.5, -0.35], [21.05, -122.5, -0.35],
    [21.05, -138, -0.35], [21.05, -148.5, -0.35], [21.05, -163.5, -0.35],
    // Left promenade accent flags
    [-19.1, -5.5, 0.35], [-19.1, -35, 0.35], [-19.1, -66, 0.35], [-19.1, -124, 0.35],
  ];

  const bannerPoleMat = createToonMaterial({ color: 0x261d42 });
  const bannerGoldTipMat = createToonMaterial({ color: PALETTE.neonYellow });
  for (let i = 0; i < noboriPlacements.length; i++) {
    const [bx, bz, baseRotY] = noboriPlacements[i];
    const isRightSide = bx > 0;
    const armSign = isRightSide ? -1 : 1;
    const ng = new THREE.Group();
    ng.position.set(bx, 0, bz);
    ng.rotation.y = baseRotY;

    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 5.15, 6), bannerPoleMat);
    mast.position.y = 2.57;
    ng.add(mast);

    const topArm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.34, 6), bannerPoleMat);
    topArm.rotation.z = Math.PI / 2;
    topArm.position.set(armSign * 0.65, 5.1, 0);
    ng.add(topArm);

    const finialOrb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), bannerGoldTipMat);
    finialOrb.position.set(0, 5.22, 0);
    addInkOutline(finialOrb, 0.15);
    ng.add(finialOrb);

    const clothPivot = new THREE.Group();
    clothPivot.position.set(0, 5.08, 0);
    const cloth = new THREE.Mesh(
      isRightSide ? bannerFlagRightGeo : bannerFlagLeftGeo,
      (isRightSide ? noboriMatsRight : noboriMatsLeft)[i % noboriTexList.length]
    );
    cloth.castShadow = true;
    clothPivot.add(cloth);
    ng.add(clothPivot);

    root.add(ng);
    noboriBanners.push({ pivot: clothPivot, phase: i * 0.85 });
    colliders.addCylinder({
      id: `nobori-${i}`,
      x: bx,
      z: bz,
      yMin: 0,
      yMax: 5.15,
      radius: 0.16,
      tag: 'pillar',
    });
  }

  // =========================================================================
  // 3. SOLID EXTRUDED POP-ART RAMPS & RIDEABLE CONCAVE RIGHT-SIDE QUARTER-PIPES
  // =========================================================================
  function buildSolidWedgeMesh(ramp, mat) {
    const lenZ = Math.abs(ramp.zEnd - ramp.zStart);
    const widthX = ramp.xMax - ramp.xMin;
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(lenZ, 0);
    shape.lineTo(lenZ, Math.max(0.06, ramp.yEnd));
    shape.lineTo(0, Math.max(0.06, ramp.yStart));
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, { depth: widthX, bevelEnabled: false });
    geo.rotateY(Math.PI / 2);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(ramp.xMin, 0, ramp.zStart);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    addInkEdges(mesh, 22);
    return mesh;
  }

  for (const r of RAMPS) {
    let mat = plywoodMat;
    if (r.id === 'drop-ramp') mat = deckMat;
    else if (r.kind === 'boost') mat = popRampMint;
    else if (r.id.includes('left') || r.id.includes('bowl')) mat = popRampViolet;
    root.add(buildSolidWedgeMesh(r, mat));
    colliders.addRamp(r);
  }

  // Rideable Right-Side Quarter-Pipe Metrics (shared 1:1 between 3D mesh & getGroundInfo!)
  const QP_X_TOE = 13.8;
  const QP_X_LIP = 17.2;
  const QP_X_BACK = 18.6;
  const QP_HEIGHT = 3.2;
  const QP_HALF_FLAT_Z = 5.0;
  const QP_HALF_TOTAL_Z = 6.2;
  const qpZ = [-26, -66, -110, -156];

  function buildRideableQuarterPipe(zCenter, mat, copingColor) {
    const group = new THREE.Group();
    const spanX = QP_X_LIP - QP_X_TOE;
    const totalX = QP_X_BACK - QP_X_TOE;
    const flatLenZ = QP_HALF_FLAT_Z * 2;
    const hipLenZ = QP_HALF_TOTAL_Z - QP_HALF_FLAT_Z;

    // True concave transition facing -X (toward the skatepark boulevard!)
    const s = new THREE.Shape();
    s.moveTo(0, 0.02);
    s.lineTo(totalX, 0.02);
    s.lineTo(totalX, QP_HEIGHT);
    s.lineTo(spanX, QP_HEIGHT);
    const steps = 14;
    for (let i = 1; i <= steps; i++) {
      const u = 1 - i / steps;
      const sx = u * spanX;
      const sy = Math.max(0.02, QP_HEIGHT * Math.pow(u, 2.05));
      s.lineTo(sx, sy);
    }
    s.closePath();

    const bodyGeo = new THREE.ExtrudeGeometry(s, { depth: flatLenZ, bevelEnabled: false });
    const bodyMesh = new THREE.Mesh(bodyGeo, mat);
    bodyMesh.position.set(QP_X_TOE, 0, zCenter - QP_HALF_FLAT_Z);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    addInkEdges(bodyMesh, 24);
    group.add(bodyMesh);

    // Smooth angled Z-hip bank wedges at both ends so longitudinal approach never snags!
    for (const endSign of [-1, 1]) {
      const zInner = zCenter + endSign * QP_HALF_FLAT_Z;
      const zOuter = zCenter + endSign * QP_HALF_TOTAL_Z;
      const hipGeo = new THREE.BufferGeometry();
      const posArr = [];
      const uvs = [];
      for (let i = 0; i < steps; i++) {
        const u0 = i / steps;
        const u1 = (i + 1) / steps;
        const x0 = QP_X_TOE + u0 * spanX;
        const x1 = QP_X_TOE + u1 * spanX;
        const y0 = QP_HEIGHT * Math.pow(u0, 2.05);
        const y1 = QP_HEIGHT * Math.pow(u1, 2.05);
        if (endSign > 0) {
          posArr.push(x0, y0, zInner, x1, y1, zInner, x1, 0.02, zOuter);
          posArr.push(x0, y0, zInner, x1, 0.02, zOuter, x0, 0.02, zOuter);
        } else {
          posArr.push(x1, y1, zInner, x0, y0, zInner, x1, 0.02, zOuter);
          posArr.push(x0, y0, zInner, x0, 0.02, zOuter, x1, 0.02, zOuter);
        }
        uvs.push(u0, 0, u1, 0, u1, 1, u0, 0, u1, 1, u0, 1);
      }
      // Deck end-cap slope
      if (endSign > 0) {
        posArr.push(QP_X_LIP, QP_HEIGHT, zInner, QP_X_BACK, QP_HEIGHT, zInner, QP_X_BACK, 0.02, zOuter);
        posArr.push(QP_X_LIP, QP_HEIGHT, zInner, QP_X_BACK, 0.02, zOuter, QP_X_LIP, 0.02, zOuter);
      } else {
        posArr.push(QP_X_BACK, QP_HEIGHT, zInner, QP_X_LIP, QP_HEIGHT, zInner, QP_X_BACK, 0.02, zOuter);
        posArr.push(QP_X_LIP, QP_HEIGHT, zInner, QP_X_LIP, 0.02, zOuter, QP_X_BACK, 0.02, zOuter);
      }
      uvs.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1);

      hipGeo.setAttribute('position', new THREE.Float32BufferAttribute(posArr, 3));
      hipGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      hipGeo.computeVertexNormals();
      const hipMesh = new THREE.Mesh(hipGeo, plywoodMat);
      hipMesh.receiveShadow = true;
      addInkEdges(hipMesh, 22);
      group.add(hipMesh);
    }

    // Glowing HDR Neon Coping Pipe along the Quarter-Pipe Lip!
    const copingMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(copingColor).multiplyScalar(1.42),
      toneMapped: false,
    });
    const coping = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, flatLenZ + hipLenZ * 0.4, 10), copingMat);
    coping.rotation.x = Math.PI / 2;
    coping.position.set(QP_X_LIP, QP_HEIGHT + 0.04, zCenter);
    addInkOutline(coping, 0.18);
    group.add(coping);

    return group;
  }

  for (let i = 0; i < qpZ.length; i++) {
    root.add(
      buildRideableQuarterPipe(
        qpZ[i],
        i % 2 === 0 ? popRampViolet : popRampMint,
        i % 2 === 0 ? 0x3bf8ec : 0xff6ac2
      )
    );
    colliders.addQuarterPipe({
      zCenter: qpZ[i],
      xToe: QP_X_TOE,
      xLip: QP_X_LIP,
      xBack: QP_X_BACK,
      height: QP_HEIGHT,
      halfFlatZ: QP_HALF_FLAT_Z,
      halfTotalZ: QP_HALF_TOTAL_Z,
    });
  }

  // =========================================================================
  // 3B. 3 GLOWING HDR SPEED BOOST ARCH RINGS ALONG THE SKYLINE TRACK
  // =========================================================================
  const boostGateSpecs = [
    { id: 'gate-01', x: 0, z: -24.0, halfSpan: 5.6, title: 'STAR-CAT BOOST GATE! ⚡' },
    { id: 'gate-02', x: 0, z: -74.5, halfSpan: 5.8, title: 'SKYLINE TURBO GATE! ⚡' },
    { id: 'gate-03', x: 0, z: -140.0, halfSpan: 5.8, title: 'HYPER STAR GATE! ⚡' },
  ];

  const boostGates = [];
  const archShellMat = createToonMaterial({ color: 0xfff8f4 });
  const archPlinthMat = createToonMaterial({ color: 0x281e46 });
  const archEarOuterMat = createToonMaterial({ color: PALETTE.neonPurple });
  const hdrCyanMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0x38f8ec).multiplyScalar(1.48),
    toneMapped: false,
  });
  const hdrGoldMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0xffe659).multiplyScalar(1.45),
    toneMapped: false,
  });
  const hdrPinkMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0xff6ac2).multiplyScalar(1.44),
    toneMapped: false,
  });

  const gateFloorStripMat = createStencilDecal((ctx) => {
    ctx.fillStyle = 'rgba(32, 224, 208, 0.36)';
    ctx.fillRect(16, 36, 480, 184);
    ctx.strokeStyle = '#1a1530';
    ctx.lineWidth = 8;
    ctx.strokeRect(16, 36, 480, 184);
    ctx.fillStyle = '#ffdf3b';
    for (let x = 44; x < 468; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 196); ctx.lineTo(x + 22, 60); ctx.lineTo(x + 44, 196);
      ctx.closePath();
      ctx.fill();
    }
  }, 512, 256);

  for (let i = 0; i < boostGateSpecs.length; i++) {
    const spec = boostGateSpecs[i];
    const gg = new THREE.Group();
    gg.position.set(spec.x, 0, spec.z);

    const R = spec.halfSpan;
    const archBaseY = 0.92;

    // Twin stepped plinth bases
    for (const side of [-1, 1]) {
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.05, 1.45), archPlinthMat);
      plinth.position.set(side * R, 0.525, 0);
      plinth.castShadow = true;
      addInkEdges(plinth, 24);
      gg.add(plinth);

      const collar = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.24, 1.6), createToonMaterial({ color: PALETTE.neonPink }));
      collar.position.set(side * R, 1.06, 0);
      addInkEdges(collar, 24);
      gg.add(collar);
      // Solid Boost Gate Plinth collider (keeps center arch pass-through 100% open!)
      colliders.addBox({
        id: `${spec.id}-plinth-${side < 0 ? 'l' : 'r'}`,
        x: spec.x + side * R,
        z: spec.z,
        yMin: 0,
        yMax: 1.35,
        w: 1.38,
        d: 1.58,
        walkableTop: true,
        tag: 'plinth',
        cameraSolid: false,
      });
    }

    // Outer cel-shaded arch frame
    const outerArch = new THREE.Mesh(new THREE.TorusGeometry(R, 0.27, 10, 34, Math.PI), archShellMat);
    outerArch.position.y = archBaseY;
    outerArch.castShadow = true;
    addInkOutline(outerArch, 0.085);
    gg.add(outerArch);

    // Concentric Pulsing Cyan-Gold HDR Inner Energy Rings!
    const innerCyanRing = new THREE.Mesh(new THREE.TorusGeometry(R - 0.36, 0.12, 8, 36, Math.PI), hdrCyanMat);
    innerCyanRing.position.set(0, archBaseY, 0.04);
    gg.add(innerCyanRing);

    const innerGoldRing = new THREE.Mesh(new THREE.TorusGeometry(R - 0.66, 0.075, 6, 32, Math.PI), hdrGoldMat);
    innerGoldRing.position.set(0, archBaseY, -0.04);
    gg.add(innerGoldRing);

    // Translucent shimmering rim veil (keeps center 100% clear for sightlines!)
    const veilMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0x42f8ee).multiplyScalar(1.2),
      transparent: true,
      opacity: 0.20,
      side: THREE.DoubleSide,
      depthWrite: false,
      toneMapped: false,
    });
    const veil = new THREE.Mesh(new THREE.RingGeometry(R - 0.96, R - 0.36, 32, 1, 0, Math.PI), veilMat);
    veil.position.y = archBaseY;
    gg.add(veil);

    // Sculpted Cat-Ear Finials perched on the Arch Shoulders!
    for (const side of [-1, 1]) {
      const ang = Math.PI * 0.5 + side * -0.56;
      const ex = Math.cos(ang) * (R + 0.32);
      const ey = archBaseY + Math.sin(ang) * (R + 0.32);

      const earOut = new THREE.Mesh(new THREE.ConeGeometry(0.76, 1.52, 4), archEarOuterMat);
      earOut.position.set(ex, ey + 0.36, 0);
      earOut.rotation.y = Math.PI / 4;
      earOut.rotation.z = -side * 0.48;
      addInkOutline(earOut, 0.07);
      gg.add(earOut);

      const earIn = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.92, 4), hdrPinkMat);
      earIn.position.set(ex * 0.98, ey + 0.30, 0.22);
      earIn.rotation.y = Math.PI / 4;
      earIn.rotation.z = -side * 0.48;
      gg.add(earIn);
    }

    // Sequential-Pulsing Side Speed Chevrons flanking the arch pillars
    const chevrons = [];
    for (let cIdx = 0; cIdx < 2; cIdx++) {
      for (const side of [-1, 1]) {
        const cy = 2.15 + cIdx * 1.45;
        const cx = side * (R - 0.55 - cIdx * 0.22);
        const cMat = new THREE.MeshBasicMaterial({
          color: new THREE.Color(cIdx === 0 ? 0x38f8ec : 0xffe659).multiplyScalar(1.46),
          toneMapped: false,
        });
        const wing = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 0), cMat);
        wing.scale.set(0.55, 1.35, 0.32);
        wing.rotation.z = side * 0.42;
        wing.position.set(cx, cy, 0.26);
        addInkOutline(wing, 0.14);
        gg.add(wing);
        chevrons.push({ mesh: wing, baseScaleY: 1.35, phase: cIdx * 0.9 + i });
      }
    }

    // Spinning 4-Point HDR Crown Star at Arch Apex
    const crownStar = new THREE.Group();
    crownStar.position.set(0, archBaseY + R + 0.68, 0.18);
    const csV = new THREE.Mesh(new THREE.OctahedronGeometry(0.88, 0), hdrGoldMat);
    csV.scale.set(0.42, 1.45, 0.38);
    addInkOutline(csV, 0.11);
    const csH = new THREE.Mesh(new THREE.OctahedronGeometry(0.88, 0), hdrGoldMat);
    csH.scale.set(1.45, 0.42, 0.38);
    addInkOutline(csH, 0.11);
    crownStar.add(csV, csH);
    gg.add(crownStar);

    // Painted Concrete Threshold Boost Strip
    const floorStrip = new THREE.Mesh(new THREE.PlaneGeometry(R * 1.88, 1.45), gateFloorStripMat);
    floorStrip.rotation.x = -Math.PI / 2;
    floorStrip.position.set(0, 0.036, 0);
    gg.add(floorStrip);

    // Pass-Through Shockwave Pulse Ring (hidden at rest, bursts outward when Hakimi flies through!)
    const pulseMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0x64fff4).multiplyScalar(1.65),
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
      toneMapped: false,
    });
    const pulseRing = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.75, 28), pulseMat);
    pulseRing.position.set(0, 2.75, 0);
    pulseRing.visible = false;
    gg.add(pulseRing);

    root.add(gg);
    boostGates.push({
      ...spec,
      group: gg,
      innerCyanRing,
      innerGoldRing,
      veilMat,
      crownStar,
      chevrons,
      pulseRing,
      pulseMat,
      cooldown: 0,
      pulseTimer: 0,
    });
  }

  // =========================================================================
  // 4. LUMINOUS NEON RAILS + CLEAN STREET-ART SCOREBOARD BILLBOARDS
  // =========================================================================
  for (const r of RAILS) {
    const p1 = new THREE.Vector3(r.start.x, r.start.y, r.start.z);
    const p2 = new THREE.Vector3(r.end.x, r.end.y, r.end.z);
    const len = p1.distanceTo(p2);
    const mid = p1.clone().add(p2).multiplyScalar(0.5);
    const railMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(r.color).multiplyScalar(1.36), toneMapped: false });
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, len, 10), railMat);
    bar.position.copy(mid);
    bar.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p2.clone().sub(p1).normalize());
    bar.castShadow = true;
    addInkOutline(bar, 0.18);
    root.add(bar);

    for (const frac of [0.1, 0.5, 0.9]) {
      const sp = p1.clone().lerp(p2, frac);
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.12, sp.y, 8),
        createToonMaterial({ color: 0x261d42 })
      );
      leg.position.set(sp.x, sp.y / 2, sp.z);
      root.add(leg);
    }
  }

  // Clean Universal Skatepark Scoreboard & Speed Display
  const bbCanvas = document.createElement('canvas');
  bbCanvas.width = 1024;
  bbCanvas.height = 512;
  const bbCtx = bbCanvas.getContext('2d');
  const bbTex = new THREE.CanvasTexture(bbCanvas);
  bbTex.colorSpace = THREE.SRGBColorSpace;
  bbTex.anisotropy = 8;

  let liveScore = 0;
  let liveStars = 0;
  let lastBillboardScore = -1;
  let lastBillboardStars = -1;
  function drawParkBillboard() {
    if (liveScore === lastBillboardScore && liveStars === lastBillboardStars) return;
    lastBillboardScore = liveScore;
    lastBillboardStars = liveStars;
    bbCtx.fillStyle = '#1a1530';
    bbCtx.fillRect(0, 0, 1024, 512);
    bbCtx.fillStyle = '#fff9ee';
    bbCtx.fillRect(22, 22, 980, 468);

    bbCtx.fillStyle = '#ffdf3b';
    bbCtx.fillRect(22, 22, 980, 96);
    bbCtx.fillStyle = '#1a1530';
    bbCtx.fillRect(22, 114, 980, 8);

    bbCtx.fillStyle = 'rgba(255, 92, 168, 0.30)';
    for (let y = 144; y < 440; y += 26) {
      for (let x = 760; x < 980; x += 26) {
        bbCtx.beginPath();
        bbCtx.arc(x, y, 5, 0, Math.PI * 2);
        bbCtx.fill();
      }
    }

    bbCtx.fillStyle = '#ff5ca8';
    bbCtx.beginPath();
    bbCtx.roundRect(50, 45, 168, 48, 24);
    bbCtx.fill();
    bbCtx.fillStyle = '#ffffff';
    bbCtx.font = '900 24px Inter, sans-serif';
    bbCtx.fillText('✦ LIVE RUN', 72, 77);

    bbCtx.fillStyle = '#1a1530';
    bbCtx.font = '900 34px Inter, sans-serif';
    bbCtx.fillText('STAR-CAT SKYLINE SKATEPARK', 240, 81);

    const heroText = liveScore > 0 ? `${liveScore.toLocaleString()} PTS` : 'DROP IN ✦';
    bbCtx.font = '900 124px Inter, sans-serif';
    bbCtx.fillStyle = '#1a1530';
    bbCtx.fillText(heroText, 58, 280);
    bbCtx.fillStyle = '#5e32f0';
    bbCtx.fillText(heroText, 52, 274);

    bbCtx.fillStyle = '#1a1530';
    bbCtx.font = '900 34px Inter, sans-serif';
    bbCtx.fillText('GRIND THE TOP RAIL  ·  COLLECT GOLDEN STARS', 54, 355);

    bbCtx.fillStyle = '#20e0d0';
    bbCtx.fillRect(52, 396, 430, 58);
    bbCtx.strokeStyle = '#1a1530';
    bbCtx.lineWidth = 5;
    bbCtx.strokeRect(52, 396, 430, 58);
    bbCtx.fillStyle = '#1a1530';
    bbCtx.font = '900 28px Inter, sans-serif';
    bbCtx.fillText(`★ STARS: ${liveStars} / ${STAR_COINS.length}`, 82, 434);

    bbCtx.fillStyle = '#8858ff';
    bbCtx.fillRect(506, 396, 466, 58);
    bbCtx.strokeRect(506, 396, 466, 58);
    bbCtx.fillStyle = '#ffffff';
    bbCtx.fillText('✦ PRESS [P] FOR 27s CINEMA', 540, 434);

    bbTex.needsUpdate = true;
  }
  drawParkBillboard();

  const bbBox1 = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 4.0, 21.6),
    [
      new THREE.MeshBasicMaterial({ map: bbTex }),
      new THREE.MeshBasicMaterial({ map: bbTex }),
      createToonMaterial({ color: 0x261d42 }),
      createToonMaterial({ color: 0x261d42 }),
      createToonMaterial({ color: PALETTE.neonPurple }),
      createToonMaterial({ color: PALETTE.neonPurple }),
    ]
  );
  bbBox1.position.set(-7.2, 2.0, -53);
  bbBox1.castShadow = true;
  addInkEdges(bbBox1, 25);
  root.add(bbBox1);
  // Solid Billboard #1 volume (walkable/grindable top at y=4.0, solid wall from ground up!)
  colliders.addBox({
    id: 'billboard-main',
    x: -7.2,
    z: -53,
    yMin: 0,
    yMax: 4.0,
    w: 1.45,
    d: 21.6,
    walkableTop: true,
    tag: 'billboard',
    cameraSolid: true,
  });

  const bbFrame0 = new THREE.Mesh(
    new THREE.BoxGeometry(10.8, 4.5, 0.8),
    [
      createToonMaterial({ color: PALETTE.neonPurple }),
      createToonMaterial({ color: PALETTE.neonPurple }),
      createToonMaterial({ color: 0x1a1530 }),
      createToonMaterial({ color: 0x1a1530 }),
      new THREE.MeshBasicMaterial({ map: bbTex }),
      new THREE.MeshBasicMaterial({ map: bbTex }),
    ]
  );
  bbFrame0.position.set(-11.8, 5.4, -15.8);
  bbFrame0.rotation.y = 0.52;
  bbFrame0.castShadow = true;
  addInkEdges(bbFrame0, 25);
  root.add(bbFrame0);
  // Twin steel support columns grounding the opening DROP IN billboard + solid OBB collider!
  const bbLegMat = createToonMaterial({ color: 0x261d42 });
  for (const offset of [-3.8, 3.8]) {
    const legX = -11.8 + Math.cos(0.52) * offset;
    const legZ = -15.8 - Math.sin(0.52) * offset;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.30, 3.4, 8), bbLegMat);
    leg.position.set(legX, 1.7, legZ);
    leg.castShadow = true;
    addInkOutline(leg, 0.1);
    root.add(leg);
    colliders.addCylinder({
      id: `bb0-leg-${offset < 0 ? 'l' : 'r'}`,
      x: legX,
      z: legZ,
      yMin: 0,
      yMax: 3.4,
      radius: 0.34,
      tag: 'pillar',
    });
  }
  colliders.addBox({
    id: 'billboard-dropin',
    x: -11.8,
    z: -15.8,
    yMin: 3.1,
    yMax: 7.7,
    w: 10.8,
    d: 0.9,
    rotY: 0.52,
    tag: 'billboard',
    cameraSolid: true,
  });

  // Clean Glowing Neon Bowl Ticker Wall (Right side, z = -102..-132)
  const ledCanvas = document.createElement('canvas');
  ledCanvas.width = 1024;
  ledCanvas.height = 256;
  const ledCtx = ledCanvas.getContext('2d');
  const ledTex = new THREE.CanvasTexture(ledCanvas);
  ledTex.colorSpace = THREE.SRGBColorSpace;
  ledTex.wrapS = THREE.RepeatWrapping;

  function drawLedWall(elapsed) {
    ledCtx.fillStyle = '#1a1530';
    ledCtx.fillRect(0, 0, 1024, 256);
    ledCtx.fillStyle = '#ff5ca8';
    ledCtx.fillRect(0, 0, 1024, 18);
    ledCtx.fillStyle = '#ffdf3b';
    ledCtx.fillRect(0, 238, 1024, 18);

    const msg = '✦  STAR-CAT SKATEPARK   ★   NEON SKYLINE BOWL   ✦   GRIND THE LIP!   ';
    ledCtx.font = '900 68px Inter, sans-serif';
    const w = Math.max(1024, ledCtx.measureText(msg).width);
    const scroll = ((elapsed * 145) % w);
    ledCtx.fillStyle = '#ffffff';
    ledCtx.fillText(msg, -scroll, 152);
    ledCtx.fillText(msg, w - scroll, 152);
    ledTex.needsUpdate = true;
  }
  drawLedWall(0);

  const ledWall = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 3.3, 30),
    [
      createToonMaterial({ color: 0x1a1530 }),
      new THREE.MeshBasicMaterial({ map: ledTex }),
      createToonMaterial({ color: PALETTE.neonPink }),
      createToonMaterial({ color: 0x1a1530 }),
      createToonMaterial({ color: 0x1a1530 }),
      createToonMaterial({ color: 0x1a1530 }),
    ]
  );
  ledWall.position.set(8.8, 1.65, -117);
  ledWall.rotation.y = 0.07;
  ledWall.castShadow = true;
  addInkEdges(ledWall, 25);
  root.add(ledWall);
  // Solid Rotated Neon Bowl LED Wall collider (walkable/grindable top at y=3.3, solid wall below!)
  colliders.addBox({
    id: 'led-bowl-wall',
    x: 8.8,
    z: -117,
    yMin: 0,
    yMax: 3.3,
    w: 1.45,
    d: 30.0,
    rotY: 0.07,
    walkableTop: true,
    tag: 'billboard',
    cameraSolid: true,
  });

  // =========================================================================
  // 5. SCULPTED MULTI-TIER STAR-CAT FESTIVAL GATE + LANTERNS + WISTERIA GARLANDS!
  // =========================================================================
  const gateGroup = new THREE.Group();
  gateGroup.position.set(0, 0, -68);
  root.add(gateGroup);

  const pillarMat = createToonMaterial({ color: 0xfff8f0 });
  const accentPurple = createToonMaterial({ color: PALETTE.neonPurple });
  const accentPink = createToonMaterial({ color: PALETTE.neonPink });
  const neonStripMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0x52f2ff).multiplyScalar(1.45), toneMapped: false });
  const accentGold = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffe966).multiplyScalar(1.42), toneMapped: false });

  for (const side of [-1, 1]) {
    const base = new THREE.Mesh(new THREE.BoxGeometry(5.4, 1.8, 5.4), createToonMaterial({ color: 0x2d2450 }));
    base.position.set(side * 14.2, 0.9, 0);
    addInkEdges(base, 25);
    gateGroup.add(base);

    const col = new THREE.Mesh(new THREE.BoxGeometry(4.0, 13.0, 4.0), pillarMat);
    col.position.set(side * 14.2, 7.3, 0);
    col.castShadow = true;
    addInkEdges(col, 25);
    gateGroup.add(col);
    // Solid Festival Gate stone plinth + tower column colliders!
    colliders.addBox({
      id: `fest-plinth-${side < 0 ? 'l' : 'r'}`,
      x: side * 14.2,
      z: -68,
      yMin: 0,
      yMax: 1.85,
      w: 5.4,
      d: 5.4,
      walkableTop: true,
      tag: 'pillar',
      cameraSolid: true,
    });
    colliders.addBox({
      id: `fest-col-${side < 0 ? 'l' : 'r'}`,
      x: side * 14.2,
      z: -68,
      yMin: 1.8,
      yMax: 14.8,
      w: 4.1,
      d: 4.1,
      tag: 'pillar',
      cameraSolid: true,
    });

    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.45, 9.8, 0.2), neonStripMat);
    strip.position.set(side * 14.2, 7.2, 2.04);
    gateGroup.add(strip);

    const ring = new THREE.Mesh(new THREE.BoxGeometry(4.7, 1.4, 4.7), side < 0 ? accentPurple : accentPink);
    ring.position.set(side * 14.2, 11.0, 0);
    addInkEdges(ring, 25);
    gateGroup.add(ring);

    // Cascading Wisteria & Sakura garlands wrapping the Festival Gate Pillars!
    const pillarGarland = createHangingVineGarland({
      length: 3.3,
      width: 3.1,
      racemeCount: 4,
      isWisteria: true,
      phase: side * 1.2,
    });
    pillarGarland.position.set(side * 14.2, 10.65, 2.38);
    gateGroup.add(pillarGarland);

    const earOuter = new THREE.Mesh(new THREE.ConeGeometry(2.7, 5.4, 4), accentPurple);
    earOuter.position.set(side * 14.2, 16.4, 0);
    earOuter.rotation.y = Math.PI / 4;
    earOuter.rotation.z = -side * 0.16;
    addInkOutline(earOuter, 0.05);
    gateGroup.add(earOuter);

    const earInner = new THREE.Mesh(new THREE.ConeGeometry(1.5, 3.2, 4), accentPink);
    earInner.position.set(side * 14.0, 15.9, 1.2);
    earInner.rotation.y = Math.PI / 4;
    earInner.rotation.z = -side * 0.16;
    gateGroup.add(earInner);
  }

  const topBeam = new THREE.Mesh(new THREE.BoxGeometry(33.5, 2.0, 2.8), accentPurple);
  topBeam.position.set(0, 13.8, 0);
  topBeam.castShadow = true;
  addInkEdges(topBeam, 25);
  gateGroup.add(topBeam);

  const subBeam = new THREE.Mesh(new THREE.BoxGeometry(28.5, 0.85, 1.8), accentPink);
  subBeam.position.set(0, 11.4, 0);
  addInkEdges(subBeam, 25);
  gateGroup.add(subBeam);

  // Scalloped Wisteria & Sakura floral curtains flanking the Festival Gate Crossbeam!
  for (const gx of [-9.4, 9.4]) {
    const beamGarland = createHangingVineGarland({
      length: 2.35,
      width: 4.4,
      racemeCount: 4,
      isWisteria: gx < 0,
      phase: gx * 0.4,
    });
    beamGarland.position.set(gx, 11.15, 1.05);
    gateGroup.add(beamGarland);
  }

  // Swaying Warm Glowing Paper Lanterns hanging along the Gate Beam
  const lanterns = [];
  const lanternMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffc966).multiplyScalar(1.38), toneMapped: false });
  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue;
    const pivot = new THREE.Group();
    pivot.position.set(i * 3.6, 11.0, 0.6);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.2, 4), createToonMaterial({ color: PALETTE.inkDark }));
    cord.position.y = -0.6;
    pivot.add(cord);
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.68, 12, 10), lanternMat);
    body.scale.set(0.85, 1.25, 0.85);
    body.position.y = -1.7;
    addInkOutline(body, 0.12);
    pivot.add(body);
    pivot.userData.phase = i * 0.7;
    gateGroup.add(pivot);
    lanterns.push(pivot);
  }

  // Giant Spinning Luminous 4-Point Star Core floating in the Gate Center
  const gateStar = new THREE.Group();
  gateStar.position.set(0, 13.8, 2.0);
  const starV = new THREE.Mesh(new THREE.OctahedronGeometry(2.4, 0), accentGold);
  starV.scale.set(0.42, 1.5, 0.35);
  addInkOutline(starV, 0.09);
  const starH = new THREE.Mesh(new THREE.OctahedronGeometry(2.4, 0), accentGold);
  starH.scale.set(1.5, 0.42, 0.35);
  addInkOutline(starH, 0.09);
  gateStar.add(starV, starH);
  gateGroup.add(gateStar);

  // =========================================================================
  // 6. CLEAN STREET-ART CHARACTER MURALS (Pure Stylish Art, Zero Confusing Memes!)
  // =========================================================================
  const posterSpecs = [
    { file: './assets/posters/claude.jpg', title: 'CLAUDE', tag: 'STAR CREW · 01', color: '#ff7a45', x: -16.6, z: -29, rotY: 0.42 },
    { file: './assets/posters/deepseek.jpg', title: 'DEEPSEEK', tag: 'STAR CREW · 02', color: '#4568ff', x: -16.6, z: -88, rotY: 0.34 },
    { file: './assets/posters/chatgpt.jpg', title: 'CHATGPT', tag: 'STAR CREW · 03', color: '#8858ff', x: 16.2, z: -54.5, rotY: -0.45 },
    { file: './assets/posters/grok.jpg', title: 'GROK', tag: 'STAR CREW · 04', color: '#ff5ca8', x: -16.5, z: -130, rotY: 0.38 },
    { file: './assets/posters/gemini.jpg', title: 'GEMINI', tag: 'STAR CREW · 05', color: '#ffdf3b', x: 16.2, z: -145.5, rotY: -0.46 },
  ];

  for (const ps of posterSpecs) {
    const frameGroup = new THREE.Group();
    const board = new THREE.Mesh(new THREE.BoxGeometry(5.6, 7.2, 0.45), createToonMaterial({ color: 0x1a1530 }));
    board.position.y = 4.2;
    board.castShadow = true;
    addInkEdges(board, 25);
    frameGroup.add(board);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 2.4, 8), createToonMaterial({ color: 0x3b3060 }));
    pole.position.y = 1.0;
    frameGroup.add(pole);

    const artCanvas = document.createElement('canvas');
    artCanvas.width = 512;
    artCanvas.height = 660;
    const actx = artCanvas.getContext('2d');
    const artTex = new THREE.CanvasTexture(artCanvas);
    artTex.colorSpace = THREE.SRGBColorSpace;

    const paintPoster = (img) => {
      actx.fillStyle = ps.color;
      actx.fillRect(0, 0, 512, 660);
      actx.fillStyle = '#ffffff';
      actx.fillRect(18, 18, 476, 520);
      if (img) {
        const aspect = img.width / img.height;
        const dw = 460, dh = 500;
        let sw = img.width, sh = img.height, sx = 0, sy = 0;
        if (aspect > dw / dh) { sw = img.height * (dw / dh); sx = (img.width - sw) / 2; }
        else { sh = img.width / (dw / dh); sy = (img.height - sh) / 3; }
        actx.drawImage(img, sx, sy, sw, sh, 26, 28, dw, dh);
      }
      actx.fillStyle = '#1a1530';
      actx.fillRect(18, 544, 476, 98);
      actx.fillStyle = '#ffffff';
      actx.font = '900 40px Inter, sans-serif';
      actx.fillText(ps.title, 34, 592);
      actx.fillStyle = ps.color === '#ffdf3b' ? '#ffdf3b' : '#9be8ff';
      actx.font = '800 22px Inter, sans-serif';
      actx.fillText(`✦ ${ps.tag}`, 34, 626);
      artTex.needsUpdate = true;
    };
    paintPoster(null);
    const imgObj = new Image();
    imgObj.crossOrigin = 'anonymous';
    imgObj.onload = () => paintPoster(imgObj);
    imgObj.src = ps.file;

    const artPlane = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 6.7), new THREE.MeshBasicMaterial({ map: artTex }));
    artPlane.position.set(0, 4.2, 0.25);
    frameGroup.add(artPlane);

    frameGroup.position.set(ps.x, 0, ps.z);
    frameGroup.rotation.y = ps.rotY;
    root.add(frameGroup);
    // Solid Rotated Street-Art Poster Mural OBB + Base Pole collider!
    colliders.addCylinder({
      id: `poster-pole-${ps.title}`,
      x: ps.x,
      z: ps.z,
      yMin: 0,
      yMax: 1.4,
      radius: 0.34,
      tag: 'pillar',
    });
    colliders.addBox({
      id: `poster-board-${ps.title}`,
      x: ps.x,
      z: ps.z,
      yMin: 0.6,
      yMax: 7.8,
      w: 5.65,
      d: 0.55,
      rotY: ps.rotY,
      tag: 'poster',
      cameraSolid: true,
    });
  }

  // =========================================================================
  // 7. 18 COLLECTIBLE SPINNING GOLDEN 3D STARS ALONG THE SKATE LINES!
  // =========================================================================
  const starCoins = [];
  const starCoinMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffe85c).multiplyScalar(1.42), toneMapped: false });
  const starHaloMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffdf3b).multiplyScalar(1.2), transparent: true, opacity: 0.42, side: THREE.DoubleSide, toneMapped: false });
  for (let i = 0; i < STAR_COINS.length; i++) {
    const [sx, sy, sz] = STAR_COINS[i];
    const sg = new THREE.Group();
    const s1 = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 0), starCoinMat);
    s1.scale.set(0.45, 1.3, 0.45);
    addInkOutline(s1, 0.14);
    const s2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 0), starCoinMat);
    s2.scale.set(1.3, 0.45, 0.45);
    addInkOutline(s2, 0.14);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.02, 16), starHaloMat);
    sg.add(s1, s2, ring);
    sg.position.set(sx, sy, sz);
    root.add(sg);
    starCoins.push({ mesh: sg, baseY: sy, pos: new THREE.Vector3(sx, sy, sz), collected: false, phase: i * 0.55 });
  }

  // =========================================================================
  // 8. CEL-SHADED SAKURA TREES, DRIFTING PETALS & GOLDEN SUN-MOTES!
  // =========================================================================
  const sakuras = [];
  const sakuraTrunkMat = createToonMaterial({ color: 0x6f4b4a });
  const sakuraPinkA = createToonMaterial({ color: 0xffa8d5 });
  const sakuraPinkB = createToonMaterial({ color: 0xffd2ea });
  const sakuraCoords = [
    [14.2, -14], [15.5, -38], [-18.8, -41.5], [15.2, -77.5], [-17.2, -104],
    [16.0, -124], [-16.6, -148], [15.6, -166.5], [-12.5, -172], [12.5, -176],
  ];
  for (let i = 0; i < sakuraCoords.length; i++) {
    const [tx, tz] = sakuraCoords[i];
    const tg = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.58, 5.2, 7), sakuraTrunkMat);
    trunk.position.y = 2.6;
    trunk.castShadow = true;
    addInkOutline(trunk, 0.06);
    tg.add(trunk);

    const canopy = new THREE.Group();
    canopy.position.y = 5.6;
    const blobs = [
      [0, 0.6, 0, 2.6], [-1.9, -0.1, 0.6, 1.9], [1.9, 0.0, -0.5, 2.0],
      [0.4, 1.9, 0.4, 1.8], [-0.9, 1.4, -1.1, 1.7],
    ];
    for (let b = 0; b < blobs.length; b++) {
      const [bx, by, bz, r] = blobs[b];
      const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), b % 2 === 0 ? sakuraPinkA : sakuraPinkB);
      puff.position.set(bx, by, bz);
      puff.castShadow = true;
      addInkOutline(puff, 0.045, 0x703464);
      canopy.add(puff);
    }
    tg.add(canopy);
    tg.position.set(tx, 0, tz);
    tg.rotation.y = i * 1.2;
    root.add(tg);
    sakuras.push(canopy);
    // Solid Sakura Tree Trunk cylinder collider!
    colliders.addCylinder({
      id: `sakura-${i}`,
      x: tx,
      z: tz,
      yMin: 0,
      yMax: 5.2,
      radius: 0.62,
      tag: 'tree',
    });
  }

  // Drifting Sakura Petals + Floating Golden Sunlight Dust Motes
  const petalGeo = new THREE.PlaneGeometry(0.32, 0.2);
  const petalMat = new THREE.MeshBasicMaterial({ color: 0xffb3da, side: THREE.DoubleSide });
  const moteMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff08a).multiplyScalar(1.4), toneMapped: false });
  const petals = [];
  for (let i = 0; i < 80; i++) {
    const isMote = i % 3 === 0;
    const p = new THREE.Mesh(isMote ? new THREE.OctahedronGeometry(0.14, 0) : petalGeo, isMote ? moteMat : petalMat);
    p.position.set((Math.random() - 0.5) * 36, 1.2 + Math.random() * 14, -Math.random() * 185);
    p.userData = { speed: isMote ? -0.45 : (1.1 + Math.random() * 1.4), phase: Math.random() * Math.PI * 2, isMote };
    root.add(p);
    petals.push(p);
  }

  // Festive Pastel Bunting Lines
  const flagColors = [PALETTE.neonPink, PALETTE.neonYellow, PALETTE.neonCyan, PALETTE.neonPurple, PALETTE.mintGreen];
  for (const fz of [-20, -48, -94, -135, -162]) {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-16, 10.6, fz),
      new THREE.Vector3(0, 8.4, fz - 1.5),
      new THREE.Vector3(16, 10.6, fz)
    );
    root.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.05, 5, false), createToonMaterial({ color: PALETTE.inkDark })));
    for (let k = 1; k < 12; k++) {
      const pt = curve.getPoint(k / 12);
      const tri = new THREE.Mesh(
        new THREE.ConeGeometry(0.45, 0.95, 3),
        createToonMaterial({ color: flagColors[k % flagColors.length] })
      );
      tri.position.set(pt.x, pt.y - 0.48, pt.z);
      tri.rotation.x = Math.PI;
      root.add(tri);
    }
  }

  // Star Plaza Seal Ring
  const starPlazaRing = new THREE.Mesh(
    new THREE.RingGeometry(10.0, 13.8, 40),
    new THREE.MeshBasicMaterial({ color: PALETTE.neonPurple, side: THREE.DoubleSide })
  );
  starPlazaRing.rotation.x = -Math.PI / 2;
  starPlazaRing.position.set(0, 0.04, TRACK.globePos.z);
  root.add(starPlazaRing);

  // =========================================================================
  // 9. COLLISION, QUARTER-PIPES, STAR PICKUP & BOOST GATE QUERIES
  // =========================================================================
  const MAX_STEP_UP = 0.72;

  function getGroundInfo(x, z, footY = Infinity) {
    let best = { y: TRACK.plazaY, slopeZ: 0, surface: 'plaza', boost: false };

    // Elevated Rooftop Launch Deck (only supports feet above deck - MAX_STEP_UP!)
    if (z >= TRACK.dropOffZ && z <= 9.2 && Math.abs(x) <= 6.6 && footY >= TRACK.deckHeight - MAX_STEP_UP) {
      best = { y: TRACK.deckHeight, slopeZ: 0, surface: 'deck', boost: false };
    }

    // Rideable Right-Side Concave Quarter-Pipes (smooth transition + hipped Z aprons, height-checked!)
    if (x >= QP_X_TOE && x <= QP_X_BACK + 0.3) {
      for (let i = 0; i < qpZ.length; i++) {
        const dz = Math.abs(z - qpZ[i]);
        if (dz <= QP_HALF_TOTAL_Z) {
          const zFactor = dz <= QP_HALF_FLAT_Z
            ? 1.0
            : 1.0 - (dz - QP_HALF_FLAT_Z) / (QP_HALF_TOTAL_Z - QP_HALF_FLAT_Z);
          const u = THREE.MathUtils.clamp((x - QP_X_TOE) / (QP_X_LIP - QP_X_TOE), 0, 1);
          const profileY = x >= QP_X_LIP ? QP_HEIGHT : QP_HEIGHT * Math.pow(u, 2.05);
          const y = profileY * zFactor;
          if (footY >= y - MAX_STEP_UP && y >= best.y) {
            const atLip = y > 1.15 && zFactor > 0.65;
            best = {
              y,
              slopeZ: atLip ? -0.58 : -0.18 * u,
              surface: atLip ? 'quarterpipe' : 'slope',
              boost: atLip,
            };
          }
        }
      }
    }

    // Analytical Ramps & Kickers (only support feet above ramp surface - MAX_STEP_UP; side/back walls block horizontally!)
    for (const r of RAMPS) {
      const zMin = Math.min(r.zStart, r.zEnd);
      const zMax = Math.max(r.zStart, r.zEnd);
      if (x >= r.xMin && x <= r.xMax && z >= zMin && z <= zMax) {
        const t = (z - r.zStart) / (r.zEnd - r.zStart);
        const y = THREE.MathUtils.lerp(r.yStart, r.yEnd, THREE.MathUtils.clamp(t, 0, 1));
        if (footY >= y - MAX_STEP_UP && y >= best.y) {
          const slopeZ = (r.yEnd - r.yStart) / (r.zEnd - r.zStart);
          best = { y, slopeZ, surface: r.kind, boost: r.kind === 'boost' || r.kind === 'kicker' };
        }
      }
    }

    // Walkable Solid Box / Prop Tops (billboard tops, LED wall top, launch curbs, vending machines, cafe tables, gate plinths!)
    const topHit = colliders.getWalkableTopHeight(x, z, footY, MAX_STEP_UP, 0.35);
    if (topHit && topHit.y > best.y) {
      best = { y: topHit.y, slopeZ: 0, surface: topHit.surface || 'box-top', boost: false };
    }

    return best;
  }

  function resolveCollisions(pos, radius = 0.58, height = 2.25, stepUp = MAX_STEP_UP) {
    return colliders.resolveHorizontal(pos, radius, height, stepUp, 3);
  }

  function resolveCameraPos(camPos, camRadius = 0.55) {
    return colliders.resolveCameraPosition(camPos, camRadius);
  }

  function findNearbyRail(x, y, z) {
    for (const r of RAILS) {
      const zMin = Math.min(r.start.z, r.end.z);
      const zMax = Math.max(r.start.z, r.end.z);
      if (z >= zMin - 0.8 && z <= zMax + 0.8) {
        const t = THREE.MathUtils.clamp((z - r.start.z) / (r.end.z - r.start.z), 0, 1);
        const rx = THREE.MathUtils.lerp(r.start.x, r.end.x, t);
        const ry = THREE.MathUtils.lerp(r.start.y, r.end.y, t);
        if (Math.abs(x - rx) < 1.55 && y - ry >= -0.85 && y - ry <= 1.45) {
          return { rail: r, rx, ry, t };
        }
      }
    }
    return null;
  }

  function checkBoostGate(playerPos) {
    if (!playerPos) return null;
    for (const g of boostGates) {
      if (
        g.cooldown <= 0 &&
        Math.abs(playerPos.x - g.x) <= g.halfSpan &&
        Math.abs(playerPos.z - g.z) <= 2.2 &&
        playerPos.y >= -0.5 &&
        playerPos.y <= 7.2
      ) {
        g.cooldown = 3.0;
        g.pulseTimer = 0.65;
        g.pulseRing.visible = true;
        g.pulseRing.scale.setScalar(0.5);
        g.pulseMat.opacity = 0.95;
        return {
          id: g.id,
          pos: new THREE.Vector3(g.x, 2.2, g.z),
          title: g.title,
        };
      }
    }
    return null;
  }

  function resetBoostGates() {
    for (const g of boostGates) {
      g.cooldown = 0;
      g.pulseTimer = 0;
      g.pulseRing.visible = false;
      g.pulseMat.opacity = 0;
    }
  }

  function collectNearbyStar(playerPos) {
    for (const s of starCoins) {
      if (!s.collected && playerPos.distanceTo(s.mesh.position) < 2.35) {
        s.collected = true;
        s.mesh.visible = false;
        return s.mesh.position.clone();
      }
    }
    return null;
  }

  function resetStars() {
    for (const s of starCoins) {
      s.collected = false;
      s.mesh.visible = true;
    }
    resetBoostGates();
  }

  let lastCanvasTick = -1;

  return {
    root,
    getGroundInfo,
    resolveCollisions,
    resolveCameraPos,
    getColliderCount: () => colliders.getCount(),
    findNearbyRail,
    collectNearbyStar,
    resetStars,
    checkBoostGate,
    resetBoostGates,
    setRunStats(score, stars) {
      liveScore = score;
      liveStars = stars;
    },
    setDashboardFade(t) { root.visible = t < 0.52; },
    update(dt, elapsed) {
      gateStar.rotation.z = elapsed * 1.15;
      if (spireStarCore) spireStarCore.rotation.z = -elapsed * 1.5;
      if (spireBeaconOrb) {
        const pulse = 1 + Math.sin(elapsed * 5.2) * 0.14;
        spireBeaconOrb.scale.setScalar(pulse);
      }
      for (const sr of spireSignalRings) {
        const f = (elapsed * 0.65 + sr.userData.phase) % 1;
        sr.scale.setScalar(0.8 + f * 4.4);
        sr.material.opacity = (1 - f) * 0.58;
      }

      // Boost Gate HDR inner ring breathe, chevron wave & pass-through shockwave!
      for (let i = 0; i < boostGates.length; i++) {
        const g = boostGates[i];
        if (g.cooldown > 0) g.cooldown = Math.max(0, g.cooldown - dt);
        g.crownStar.rotation.z = elapsed * 1.8 + i;
        const breathe = 1 + Math.sin(elapsed * 4.8 + i * 1.3) * 0.022;
        g.innerCyanRing.scale.set(breathe, breathe, 1);
        g.innerGoldRing.scale.set(2 - breathe, 2 - breathe, 1);
        g.veilMat.opacity = 0.16 + Math.sin(elapsed * 3.8 + i) * 0.06;

        for (const ch of g.chevrons) {
          const wave = 1 + Math.max(0, Math.sin(elapsed * 6.5 - ch.phase)) * 0.28;
          ch.mesh.scale.y = ch.baseScaleY * wave;
        }

        if (g.pulseTimer > 0) {
          g.pulseTimer = Math.max(0, g.pulseTimer - dt);
          const frac = 1 - g.pulseTimer / 0.65;
          g.pulseRing.scale.setScalar(0.55 + frac * 3.9);
          g.pulseMat.opacity = (1 - frac) * 0.92;
          const pop = 1 + Math.sin(frac * Math.PI) * 0.065;
          g.group.scale.set(pop, pop, 1);
          if (g.pulseTimer <= 0) {
            g.pulseRing.visible = false;
            g.group.scale.set(1, 1, 1);
          }
        }
      }

      // Gentle breeze sway on hanging Sakura & Wisteria garlands
      for (const vg of swayGarlands) {
        vg.rotation.z = Math.sin(elapsed * 1.7 + vg.userData.phase) * 0.045;
      }

      // Fluttering Nobori street flags
      for (const u of fallbackBannerUniforms) u.value = elapsed;
      for (const nb of noboriBanners) {
        nb.pivot.rotation.y = Math.sin(elapsed * 3.1 + nb.phase) * 0.14;
      }

      for (const l of lanterns) {
        l.rotation.z = Math.sin(elapsed * 2.1 + l.userData.phase) * 0.12;
      }
      for (let i = 0; i < sakuras.length; i++) {
        sakuras[i].rotation.z = Math.sin(elapsed * 1.3 + i) * 0.04;
      }
      for (const s of starCoins) {
        if (!s.collected) {
          s.mesh.rotation.y = elapsed * 2.6 + s.phase;
          s.mesh.position.y = s.baseY + Math.sin(elapsed * 3.0 + s.phase) * 0.28;
        }
      }
      for (const p of petals) {
        p.position.y -= dt * p.userData.speed;
        p.position.x += Math.sin(elapsed * 1.6 + p.userData.phase) * dt * (p.userData.isMote ? 0.5 : 1.4);
        p.rotation.x += dt * 2.2;
        p.rotation.y += dt * 1.7;
        if (p.position.y < 0.2) p.position.y = 14 + Math.random() * 4;
        if (p.position.y > 16) p.position.y = 1.2;
      }
      if (elapsed - lastCanvasTick > 0.16) {
        lastCanvasTick = elapsed;
        drawParkBillboard();
        drawLedWall(elapsed);
      }
    },
  };
}
