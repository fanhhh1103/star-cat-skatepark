import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { PALETTE, TRACK, STAR_COINS } from './constants.js';
import { createSkyAndOcean } from './world/skyOcean.js';
import { createSkatePark } from './world/skatePark.js';
import { createAIGlobe } from './world/aiGlobe.js';
import { HakimiSkater } from './player/skater.js';
import { FunkAudio } from './audio/funkAudio.js';

// =========================================================================
// 1. RENDERER, SCENE, CINEMATIC ANIME BLOOM COMPOSER & SUNLIT LIGHT RIG
// =========================================================================
const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
scene.background = new THREE.Color(PALETTE.skyMid);
scene.fog = new THREE.Fog(PALETTE.skyHorizon, 135, 380);

const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.2, 760);

// 4x MSAA HDR EffectComposer: razor-sharp ink edges + true selective HDR Bloom (>1.08)!
// Normal white billboards, clouds & cream dashboard stay 100% crisp with ZERO milky washout!
const rt = new THREE.WebGLRenderTarget(window.innerWidth, window.innerHeight, {
  type: THREE.HalfFloatType,
  samples: 4,
});
const composer = new EffectComposer(renderer, rt);
composer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
composer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.38, // jewel-like glow on HDR neon rails, golden stars, lanterns & sun halo
  0.48, // crisp anime halo spread
  1.08  // HDR-only threshold: non-emissive whites & cel art NEVER wash out!
);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

// Warm Golden Afternoon Sun + Crisp Cool Sky-Blue/Lavender Shadow Fill (authentic Jet Set Radio cel lighting!)
const hemiLight = new THREE.HemisphereLight(0x8eb8ff, 0x6c72dc, 0.94);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfff4d6, 1.88);
sunLight.position.set(44, 38, 36);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 10;
sunLight.shadow.camera.far = 240;
const sBound = 62;
sunLight.shadow.camera.left = -sBound;
sunLight.shadow.camera.right = sBound;
sunLight.shadow.camera.top = sBound;
sunLight.shadow.camera.bottom = -sBound;
sunLight.shadow.bias = -0.0012;
sunLight.shadow.normalBias = 0.08;
sunLight.shadow.radius = 1.6;
scene.add(sunLight);
scene.add(sunLight.target);

// =========================================================================
// 2. WORLD, STAR PLANET, SKATER & FUNK AUDIO
// =========================================================================
const audio = new FunkAudio();
const skyOcean = createSkyAndOcean(scene);
const park = createSkatePark(scene);
const globe = createAIGlobe(scene);

const skateHud = document.getElementById('skate-hud');
const dashOverlay = document.getElementById('dashboard-overlay');
const trickBanner = document.getElementById('trick-banner');
const trickTitle = document.getElementById('trick-title');
const trickSub = document.getElementById('trick-sub');
const hudScore = document.getElementById('hud-score');
const hudCombo = document.getElementById('hud-combo');
const hudComboCard = document.getElementById('hud-combo-card');
const hudManualTag = document.getElementById('hud-manual-tag');
const comboBarFill = document.getElementById('combo-bar-fill');
const trickFeed = document.getElementById('trick-feed');
const hudSpeed = document.getElementById('hud-speed');
const hudStars = document.getElementById('hud-stars');
const btnDemo = document.getElementById('btn-demo');
const btnCam = document.getElementById('btn-cam');
const btnGlobe = document.getElementById('btn-globe');
const btnAudio = document.getElementById('btn-audio');
const btnHide = document.getElementById('btn-hide');
const btnPlayPark = document.getElementById('btn-play-park');
const btnDashClose = document.getElementById('btn-dash-close');

// Summary Dashboard Metric Refs
const sumScore = document.getElementById('sum-score');
const sumStars = document.getElementById('sum-stars');
const sumCombo = document.getElementById('sum-combo');
const sumSpeed = document.getElementById('sum-speed');
const sumRails = document.getElementById('sum-rails');

let trickHideTimeout = null;
let shakeIntensity = 0;
let hitStopTimer = 0;
let localTrickSeq = 0;
const localRecentTricks = [];
let lastRenderedTrickKey = '';

function renderTrickFeed(items, comboProg) {
  if (!trickFeed) return;
  const list = (items && items.length ? items : localRecentTricks).slice(0, 3);
  trickFeed.classList.toggle('idle', comboProg <= 0.01 || list.length === 0);
  const key = list.map((it) => (typeof it === 'string' ? it : `${it.id ?? ''}:${it.title}:${it.combo ?? ''}`)).join('|');
  if (key === lastRenderedTrickKey) return;
  lastRenderedTrickKey = key;
  trickFeed.innerHTML = '';
  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    const pill = document.createElement('div');
    pill.className = `trick-feed-pill age-${i}`;
    if (typeof item === 'string') {
      pill.textContent = item;
    } else {
      const titleSpan = document.createElement('span');
      titleSpan.textContent = item.title || 'TRICK!';
      const ptsSpan = document.createElement('span');
      ptsSpan.className = 'pill-pts';
      ptsSpan.textContent = item.pts ? `+${Number(item.pts).toLocaleString()}` : (item.sub || '');
      pill.append(titleSpan, ptsSpan);
    }
    trickFeed.appendChild(pill);
  }
}

const skater = new HakimiSkater(
  scene,
  park,
  audio,
  ({ title, sub, score, combo, stars, silentBanner }) => {
    hudScore.textContent = score.toLocaleString();
    hudCombo.textContent = `x${combo}`;
    hudStars.textContent = `${stars}/${STAR_COINS.length}`;
    if (!silentBanner) {
      localRecentTricks.unshift({ id: ++localTrickSeq, title, sub, combo });
      if (localRecentTricks.length > 4) localRecentTricks.length = 4;
      trickTitle.textContent = title;
      trickSub.textContent = sub;
      trickBanner.classList.remove('hidden');
      clearTimeout(trickHideTimeout);
      trickHideTimeout = setTimeout(() => trickBanner.classList.add('hidden'), 1700);
    }
  },
  (amount) => {
    shakeIntensity = Math.min(0.65, shakeIntensity + amount);
  },
  (freezeSec = 0.035) => {
    hitStopTimer = Math.max(hitStopTimer, THREE.MathUtils.clamp(freezeSec, 0.025, 0.045));
  }
);

// =========================================================================
// 3. RADIAL ANIME SPEED LINES OVERLAY
// =========================================================================
const speedCanvas = document.getElementById('speed-lines');
const speedCtx = speedCanvas.getContext('2d');
function resizeSpeedCanvas() {
  speedCanvas.width = window.innerWidth;
  speedCanvas.height = window.innerHeight;
}
resizeSpeedCanvas();

function drawSpeedLines(intensity, elapsed) {
  speedCtx.clearRect(0, 0, speedCanvas.width, speedCanvas.height);
  if (intensity <= 0.04) return;
  const cx = speedCanvas.width / 2;
  const cy = speedCanvas.height / 2;
  const maxR = Math.hypot(cx, cy);
  speedCtx.save();
  speedCtx.strokeStyle = `rgba(255, 255, 255, ${intensity * 0.50})`;
  for (let i = 0; i < 28; i++) {
    const angle = (i / 28) * Math.PI * 2 + Math.sin(elapsed * 14 + i) * 0.06;
    const innerR = maxR * (0.60 + (i % 3) * 0.08);
    speedCtx.lineWidth = 1.5 + (i % 3) * 1.4;
    speedCtx.beginPath();
    speedCtx.moveTo(cx + Math.cos(angle) * innerR, cy + Math.sin(angle) * innerR);
    speedCtx.lineTo(cx + Math.cos(angle) * maxR, cy + Math.sin(angle) * maxR);
    speedCtx.stroke();
  }
  speedCtx.restore();
}

// =========================================================================
// 4. SEAMLESS TRANSITION TO STAR-CAT WORLD RUN SUMMARY + 27s AUTO DEMO
// =========================================================================
let mode = 'skate';
let dashBlend = 0;
let uiHidden = false;
let cinemaActive = false;
let cinemaElapsed = 0;
const cinemaJumpedSet = new Set();

// Camera Modes: 0 = CHASE (追尾), 1 = LOW SKATE (低机位鱼眼 68°), 2 = CINEMA (宽银幕)
let cameraMode = 0;
let cameraSnapFrames = 0;
const CAMERA_LABELS = ['🎥 机位 (C)', '🎥 鱼眼 (C)', '🎥 宽银幕 (C)'];
function setCameraMode(idx) {
  cameraMode = ((Number(idx) % 3) + 3) % 3;
  cameraSnapFrames = 3;
  if (btnCam) {
    btnCam.textContent = CAMERA_LABELS[cameraMode];
    btnCam.classList.toggle('active', cameraMode !== 0);
  }
  return cameraMode;
}

// Smooth 0.85s Opening Crane-In Intro state
let introElapsed = 0;
let introDone = false;

let summaryDisplayedScore = 0;
function syncSummaryCard(animateCount = false) {
  if (!animateCount) {
    summaryDisplayedScore = skater.score;
    sumScore.textContent = skater.score.toLocaleString();
  } else {
    summaryDisplayedScore = 0;
  }
  sumStars.textContent = `${skater.starsCollected} / ${STAR_COINS.length}`;
  sumCombo.textContent = `x${skater.maxCombo}`;
  sumSpeed.textContent = `${skater.topSpeedKmh} KM/H`;
  sumRails.textContent = `${skater.railsGround}`;
}

function enterDashboard() {
  if (mode === 'dashboard') return;
  mode = 'dashboard';
  syncSummaryCard(true);
  audio.ensureStarted();
  audio.playTransitionWhoosh();
  skateHud.classList.add('in-dashboard');
  btnGlobe.classList.add('active');
}

function exitDashboard(resetPos = false) {
  if (mode === 'skate') return;
  mode = 'skate';
  audio.ensureStarted();
  audio.playTransitionWhoosh();
  dashOverlay.classList.remove('visible');
  skateHud.classList.remove('in-dashboard');
  btnGlobe.classList.remove('active');
  if (resetPos) {
    skater.resetToStart();
    localRecentTricks.length = 0;
    lastRenderedTrickKey = '';
    renderTrickFeed([], 0);
    hudScore.textContent = '0';
    hudCombo.textContent = 'x1';
    hudStars.textContent = `0/${STAR_COINS.length}`;
  }
}

function startCinemaDemo() {
  audio.ensureStarted();
  cinemaActive = true;
  cinemaElapsed = 0;
  cinemaJumpedSet.clear();
  introDone = true;
  exitDashboard(false);
  skater.resetToStart();
  localRecentTricks.length = 0;
  lastRenderedTrickKey = '';
  renderTrickFeed([], 0);
  hudScore.textContent = '0';
  hudCombo.textContent = 'x1';
  hudStars.textContent = `0/${STAR_COINS.length}`;
  btnDemo.classList.add('active');
  btnDemo.textContent = '⏹ 停止大片 (P)';
}

function stopCinemaDemo() {
  cinemaActive = false;
  btnDemo.classList.remove('active');
  btnDemo.textContent = '▶ 27s 大片 (P)';
}

function getCinemaInput(t) {
  // Spatial + time-choreographed 27s showcase:
  // Opening crane -> drop-in ollie -> Gate 1 + Nose Manual -> Left Billboard Rail #1 (Stars 4..7) ->
  // Festival Gate + Gate 2 + Funbox Manual (Stars 10..11) -> Neon Bowl Rail #2 (Stars 12..14) ->
  // Gate 3 -> Finale Rail #3 (Star 17) -> Finale 360° Flip (Star 18) -> 1-take Star-Cat Planet transition!
  if (t < 1.15) return { forward: false };

  const z = skater.pos.z;
  if (z <= -164.5 || t >= 20.4) {
    if (mode !== 'dashboard') enterDashboard();
    if (t >= 26.8) stopCinemaDemo();
    return { forward: false };
  }

  let targetX = 0;
  let desiredSpeed = 9.5;
  let steerGain = 0.18;
  let maxYaw = 0.56;
  let boost = false;
  let manual = false;
  let jump = false;

  if (z < 3.1 && z > 1.0 && skater.onGround && !cinemaJumpedSet.has('drop-ollie')) {
    cinemaJumpedSet.add('drop-ollie');
    jump = true;
  }

  if (z > -15.2) {
    // Zone 1: Drop-in ramp centerline (collects Stars 1 & 2)
    targetX = 0;
    desiredSpeed = 9.2;
    steerGain = 0.16;
  } else if (z > -24.2) {
    // Zone 2: Carve through Boost Gate #1 (z = -24) & Star 3 (-3.2, 1.4, -24) with Nose Manual
    targetX = -3.2;
    desiredSpeed = 8.6;
    manual = z < -17.5 && z > -23.5;
    steerGain = 0.22;
  } else if (z > -64.2) {
    // Zone 3: Align to Left Kicker (x = -7.2, z = -31..-42) -> Billboard Rail #1 (z = -42..-64, Stars 4..7)
    targetX = -7.2;
    desiredSpeed = z > -42.5 && !skater.grindingRail ? 13.0 : 8.2;
    steerGain = 0.26;
    maxYaw = 0.65;
  } else if (z > -86.5) {
    // Zone 4: Carve back to center through Festival Gate (z = -68) & Boost Gate #2 (z = -74.5) -> Center Funbox (z = -78..-86, Stars 10..11) + Pop 360° Flip off the Funbox Lip!
    targetX = 0;
    desiredSpeed = 8.4;
    manual = z < -69.5 && z > -83.5;
    steerGain = 0.24;
    maxYaw = 0.64;
    if (z <= -84.0 && z > -86.5 && skater.onGround && !cinemaJumpedSet.has('funbox-flip')) {
      cinemaJumpedSet.add('funbox-flip');
      jump = true;
    }
  } else if (z > -131.8) {
    // Zone 5: Carve right from Funbox onto Bowl Kicker (x = 8.6, z = -93..-102) -> Neon Bowl Rail #2 (z = -102..-132, Stars 12..14)
    const railT = THREE.MathUtils.clamp((-z - 102) / 30, 0, 1);
    targetX = z > -102 ? 8.6 : THREE.MathUtils.lerp(8.6, 6.4, railT);
    desiredSpeed = z > -102.5 && !skater.grindingRail ? 13.0 : 8.2;
    steerGain = 0.28;
    maxYaw = 0.74;
  } else if (z > -156.2) {
    // Zone 6: Exit Bowl Rail at z = -132 -> carve left through Boost Gate #3 (z = -140) -> pop onto Finale Rail #3 (z = -136..-156, Star 17)
    const railT = THREE.MathUtils.clamp((-z - 136) / 20, 0, 1);
    targetX = THREE.MathUtils.lerp(-3.2, -1.4, railT);
    desiredSpeed = 8.6;
    steerGain = 0.30;
    maxYaw = 0.82;
    if (z < -141.5 && z > -149.5 && skater.onGround && !skater.grindingRail && Math.abs(skater.pos.x - targetX) < 1.35 && !cinemaJumpedSet.has('finale-rail-hop')) {
      cinemaJumpedSet.add('finale-rail-hop');
      jump = true;
    }
  } else {
    // Zone 7: Pop 360° Flip off Finale Rail & Nose Manual through Star 18 (0, 1.5, -162) into the Star-Cat Planet!
    if (z > -158.5 && (skater.onGround || skater.grindingRail) && !cinemaJumpedSet.has('finale-flip')) {
      cinemaJumpedSet.add('finale-flip');
      jump = true;
    }
    targetX = 0;
    desiredSpeed = 9.2;
    manual = true;
    steerGain = 0.24;
  }

  const dx = targetX - skater.pos.x;
  const forward = skater.speed < desiredSpeed;
  const back = skater.speed > desiredSpeed + 0.6;

  return {
    forward,
    back,
    boost,
    manual,
    jump,
    steerTargetYaw: THREE.MathUtils.clamp(-dx * steerGain, -maxYaw, maxYaw),
  };
}

// =========================================================================
// 5. CONTROLS
// =========================================================================
const keys = {};
let jumpQueued = false;

window.addEventListener('keydown', (e) => {
  const code = e.code;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) e.preventDefault();
  audio.ensureStarted();
  if (code === 'Space' && !keys[code]) jumpQueued = true;
  keys[code] = true;

  if (code === 'KeyC') {
    setCameraMode(cameraMode + 1);
  } else if (code === 'KeyG') {
    if (mode === 'skate') enterDashboard();
    else exitDashboard(false);
  } else if (code === 'KeyP') {
    if (cinemaActive) stopCinemaDemo();
    else startCinemaDemo();
  } else if (code === 'KeyH') {
    uiHidden = !uiHidden;
    skateHud.classList.toggle('ui-hidden', uiHidden);
  } else if (code === 'KeyM') {
    const m = audio.toggleMute();
    btnAudio.textContent = m ? '🔇' : '🔊';
  } else if (code === 'KeyR') {
    stopCinemaDemo();
    exitDashboard(true);
    skater.resetToStart();
    localRecentTricks.length = 0;
    lastRenderedTrickKey = '';
    renderTrickFeed([], 0);
    hudScore.textContent = '0';
    hudCombo.textContent = 'x1';
    hudStars.textContent = `0/${STAR_COINS.length}`;
  } else if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowLeft', 'ArrowRight'].includes(code)) {
    introDone = true;
    if (cinemaActive) stopCinemaDemo();
  }
});

window.addEventListener('keyup', (e) => { keys[e.code] = false; });

btnDemo.addEventListener('click', () => (cinemaActive ? stopCinemaDemo() : startCinemaDemo()));
if (btnCam) btnCam.addEventListener('click', () => setCameraMode(cameraMode + 1));
btnGlobe.addEventListener('click', () => (mode === 'skate' ? enterDashboard() : exitDashboard(false)));
btnAudio.addEventListener('click', () => {
  audio.ensureStarted();
  btnAudio.textContent = audio.toggleMute() ? '🔇' : '🔊';
});
btnHide.addEventListener('click', () => {
  uiHidden = !uiHidden;
  skateHud.classList.toggle('ui-hidden', uiHidden);
});
btnPlayPark.addEventListener('click', () => { stopCinemaDemo(); exitDashboard(true); });
btnDashClose.addEventListener('click', () => { stopCinemaDemo(); exitDashboard(false); });

// Interactive Mouse Drag-to-Spin on the 3D Star-Cat Planet in Dashboard Mode!
let draggingPlanet = false;
let lastPointerX = 0;
let lastPointerY = 0;
window.addEventListener('pointerdown', (e) => {
  if (mode !== 'dashboard' || e.target.closest('button')) return;
  draggingPlanet = true;
  lastPointerX = e.clientX;
  lastPointerY = e.clientY;
});
window.addEventListener('pointermove', (e) => {
  if (!draggingPlanet || mode !== 'dashboard') return;
  const dx = e.clientX - lastPointerX;
  const dy = e.clientY - lastPointerY;
  lastPointerX = e.clientX;
  lastPointerY = e.clientY;
  globe.addDragSpin(dx, dy);
});
window.addEventListener('pointerup', () => { draggingPlanet = false; });

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
  resizeSpeedCanvas();
});

window.__AI_SKATE__ = {
  setMode: (m, instant = false) => {
    if (m === 'dashboard') {
      enterDashboard();
      if (instant) {
        dashBlend = 1;
        syncSummaryCard();
        dashOverlay.classList.add('visible');
      }
    } else {
      exitDashboard(false);
      if (instant) dashBlend = 0;
    }
  },
  setCameraMode,
  startDemo: startCinemaDemo,
  stopDemo: stopCinemaDemo,
  teleport: (x, y, z, yaw = 0, speed = 16) => {
    skater.pos.set(x, y, z);
    skater.yaw = yaw;
    skater.speed = speed;
    skater.vel.set(0, 0, 0);
    skater.grindingRail = null;
    skater.onGround = true;
    skater.lastCollision = null;
  },
  stepPhysics: (input, frames = 30, dt = 1 / 60) => {
    for (let i = 0; i < frames; i++) skater.update(dt, i * dt, input);
    return {
      pos: skater.pos.toArray(),
      speed: skater.speed,
      onGround: skater.onGround,
      lastCollision: skater.lastCollision,
    };
  },
  getState: () => ({
    mode,
    cameraMode,
    dashBlend,
    colliderCount: park.getColliderCount?.() || 0,
    lastCollision: skater.lastCollision,
    glbLoaded: skater.glbLoaded,
    pos: skater.pos.toArray(),
    speed: skater.speed,
    score: skater.score,
    stars: skater.starsCollected,
    rails: skater.railsGround,
    combo: skater.combo,
    maxCombo: skater.maxCombo,
    isManual: Boolean(skater.isManual),
  }),
};

// =========================================================================
// 6. MAIN 60 FPS LOOP (Bloom + 3 Camera Modes + Hit-Stop + Screen Shake!)
// =========================================================================
const clock = new THREE.Clock();
const camCurrentPos = new THREE.Vector3(-1.1, TRACK.deckHeight + 6.8, TRACK.startZ + 10.6);
const camCurrentLook = new THREE.Vector3(0, TRACK.deckHeight + 2.1, TRACK.startZ - 32);

const skyMidColor = new THREE.Color(PALETTE.skyMid);
const skyHorizonColor = new THREE.Color(PALETTE.skyHorizon);
const dashCreamColor = new THREE.Color(PALETTE.dashboardCream);

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  // Smooth 0.85s Opening Crane-In Intro
  if (!introDone) {
    introElapsed += dt;
    if (introElapsed >= 0.85) introDone = true;
  }
  const introProgress = introDone ? 1 : THREE.MathUtils.clamp(introElapsed / 0.85, 0, 1);
  const introEase = 1 - Math.pow(1 - introProgress, 3);

  const targetBlend = mode === 'dashboard' ? 1 : 0;
  dashBlend = THREE.MathUtils.lerp(dashBlend, targetBlend, Math.min(1, dt * 4.8));
  if (Math.abs(dashBlend - targetBlend) < 0.002) dashBlend = targetBlend;

  if (mode === 'dashboard' && dashBlend > 0.55) {
    dashOverlay.classList.add('visible');
    if (summaryDisplayedScore < skater.score) {
      summaryDisplayedScore = Math.min(skater.score, Math.ceil(THREE.MathUtils.lerp(summaryDisplayedScore, skater.score + 60, Math.min(1, dt * 6.5))));
      sumScore.textContent = summaryDisplayedScore.toLocaleString();
    }
  } else if (mode === 'skate') {
    dashOverlay.classList.remove('visible');
  }

  // Keep selective HDR sparkle tasteful in editorial dashboard
  bloomPass.strength = THREE.MathUtils.lerp(0.38, 0.24, dashBlend);

  // Arcade Hit-Stop Micro-Freeze (30-40ms physics pause on Mega Air / Rail Snap / Boost Gate)
  const isHitStopped = hitStopTimer > 0;
  if (isHitStopped) {
    hitStopTimer = Math.max(0, hitStopTimer - dt);
  }

  if (dashBlend < 0.85) {
    if (!isHitStopped) {
      let input;
      if (cinemaActive) {
        cinemaElapsed += dt;
        input = getCinemaInput(cinemaElapsed);
      } else {
        input = {
          forward: Boolean(keys['KeyW'] || keys['ArrowUp']),
          back: Boolean(keys['KeyS'] || keys['ArrowDown']),
          left: Boolean(keys['KeyA'] || keys['ArrowLeft']),
          right: Boolean(keys['KeyD'] || keys['ArrowRight']),
          jump: jumpQueued,
          boost: Boolean(keys['ShiftLeft'] || keys['ShiftRight']),
          manual: Boolean(keys['KeyE']),
        };
        if (input.forward || input.back || input.left || input.right || input.jump || input.boost || input.manual) {
          introDone = true;
        }
        jumpQueued = false;
      }

      if (mode === 'skate') {
        skater.update(dt, elapsed, input);
        if (!cinemaActive && skater.pos.z < -165 && Math.abs(skater.pos.x) < 12) {
          enterDashboard();
        }
      }
    }
  } else {
    if (cinemaActive) {
      cinemaElapsed += dt;
      globe.addDragSpin(dt * 36, Math.sin(cinemaElapsed * 1.4) * dt * 6);
      if (cinemaElapsed >= 26.8) stopCinemaDemo();
    }
    audio.update(dt, { inDashboard: true });
  }

  // Update HUD Combo Progress Bar, Manual Indicator & Trick Chain Feed
  const comboProg = skater.comboProgress !== undefined
    ? skater.comboProgress
    : (skater.comboTimer > 0 ? Math.min(1, skater.comboTimer / 4.4) : 0);
  if (comboBarFill) {
    comboBarFill.style.width = `${Math.round(THREE.MathUtils.clamp(comboProg, 0, 1) * 100)}%`;
  }
  const manualActive = Boolean(skater.isManual);
  if (hudComboCard) hudComboCard.classList.toggle('is-manual', manualActive);
  if (hudManualTag) hudManualTag.classList.toggle('hidden', !manualActive);
  renderTrickFeed(skater.recentTricks, comboProg);

  sunLight.position.set(skater.pos.x + 44, 38, skater.pos.z + 36);
  sunLight.target.position.set(skater.pos.x, 0, skater.pos.z - 10);

  skyOcean.setDashboardFade(dashBlend);
  skyOcean.update(dt, elapsed);
  park.setDashboardFade(dashBlend);
  park.update(dt, elapsed);
  skater.setVisible(dashBlend < 0.42);
  globe.setDashboardTransition(dashBlend);
  globe.update(dt, elapsed, dashBlend);

  scene.background.copy(skyMidColor).lerp(dashCreamColor, dashBlend);
  scene.fog.color.copy(skyHorizonColor).lerp(dashCreamColor, dashBlend);
  scene.fog.near = THREE.MathUtils.lerp(135, 500, dashBlend);
  scene.fog.far = THREE.MathUtils.lerp(380, 900, dashBlend);

  // 3 Switchable Skate Camera Modes (0: CHASE, 1: LOW SKATE 68° FISHEYE, 2: CINEMA WIDESCREEN)
  const sinY = Math.sin(skater.yaw);
  const cosY = Math.cos(skater.yaw);
  const grindZoom = skater.grindingRail ? -0.9 : 0;
  const skateCamPos = new THREE.Vector3();
  const skateCamLook = new THREE.Vector3();
  let modeBaseFov = 56;

  if (cameraMode === 1) {
    // 1: LOW SKATE — Dramatic 90s street-skate 68° fisheye 3/4 low angle framing Hakimi, metallic trucks & glowing LED deck!
    const lowBack = (skater.pos.z > -4 ? 3.55 : 3.15) + (skater.grindingRail ? -0.35 : 0) + Math.min(0.75, Math.abs(skater.speed) * 0.028);
    const lowSide = 0.96;
    const lowHeight = skater.pos.z > -4 ? 1.25 : 0.96;
    skateCamPos.set(
      skater.pos.x + sinY * lowBack + cosY * lowSide,
      skater.pos.y + lowHeight,
      skater.pos.z + cosY * lowBack - sinY * lowSide
    );
    const camGroundY = park.getGroundInfo(skateCamPos.x, skateCamPos.z).y;
    const midGroundY = park.getGroundInfo((skateCamPos.x + skater.pos.x) * 0.5, (skateCamPos.z + skater.pos.z) * 0.5).y;
    skateCamPos.y = Math.max(skateCamPos.y, camGroundY + 1.18, midGroundY + 1.05);
    skateCamLook.set(
      skater.pos.x - sinY * 11,
      Math.max(skater.pos.y + 0.95, skateCamPos.y - 0.12),
      skater.pos.z - cosY * 13
    );
    modeBaseFov = 68;
  } else if (cameraMode === 2) {
    // 2: CINEMA — Sweeping slightly offset cinematic tracking camera
    const cinBack = (skater.pos.z > -4 ? 8.6 : 7.8) + grindZoom * 0.6 + Math.min(2.2, Math.abs(skater.speed) * 0.07);
    const cinSide = -2.35 + Math.sin(elapsed * 0.48) * 0.65;
    const cinHeight = skater.pos.z > -4 ? 4.45 : 4.15;
    skateCamPos.set(
      skater.pos.x + sinY * cinBack + cosY * cinSide,
      skater.pos.y + cinHeight,
      skater.pos.z + cosY * cinBack - sinY * cinSide
    );
    const camGroundY = park.getGroundInfo(skateCamPos.x, skateCamPos.z).y;
    skateCamPos.y = Math.max(skateCamPos.y, camGroundY + 1.45);
    skateCamLook.set(
      skater.pos.x - sinY * 16,
      skater.pos.y + 1.32,
      skater.pos.z - cosY * 19
    );
    modeBaseFov = 50;
  } else {
    // 0: CHASE — Default dynamic rooftop chase with carve banking
    const backDist = (skater.pos.z > -4 ? 7.6 : 6.8) + grindZoom + Math.min(2.4, Math.abs(skater.speed) * 0.08);
    const camHeight = skater.pos.z > -4 ? 3.85 : 3.55;
    skateCamPos.set(
      skater.pos.x + sinY * backDist,
      skater.pos.y + camHeight,
      skater.pos.z + cosY * backDist
    );
    const camGroundY = park.getGroundInfo(skateCamPos.x, skateCamPos.z).y;
    skateCamPos.y = Math.max(skateCamPos.y, camGroundY + 1.35);
    skateCamLook.set(
      skater.pos.x - sinY * 14,
      skater.pos.y + 1.25,
      skater.pos.z - cosY * 18
    );
    modeBaseFov = 56;
  }

  // Apply 0.85s Opening Crane-In Intro offset (smoothly settles to 0 by 0.85s)
  if (introEase < 0.999) {
    const craneRemain = 1 - introEase;
    skateCamPos.x -= 1.1 * craneRemain;
    skateCamPos.y += 2.95 * craneRemain;
    skateCamPos.z += 2.8 * craneRemain;
    skateCamLook.y += 0.85 * craneRemain;
    skateCamLook.z -= 6.0 * craneRemain;
  }

  // Camera Anti-Clip: keep skate camera out of solid buildings, billboards, gate pillars & walls!
  park.resolveCameraPos?.(skateCamPos, 0.58);

  const dashCamPos = new THREE.Vector3(
    TRACK.globePos.x,
    TRACK.globePos.y - 0.65,
    TRACK.globePos.z + TRACK.globeRadius * 3.82
  );
  const dashCamLook = new THREE.Vector3(
    TRACK.globePos.x,
    TRACK.globePos.y - 0.65,
    TRACK.globePos.z
  );

  const isSnappingCam = cameraSnapFrames > 0;
  if (isSnappingCam) cameraSnapFrames--;
  const smoothFactor = isSnappingCam ? 1.0 : Math.min(1, dt * (dashBlend > 0.01 && dashBlend < 0.99 ? 5.0 : 9.2));
  camCurrentPos.lerp(skateCamPos.clone().lerp(dashCamPos, dashBlend), smoothFactor);
  camCurrentLook.lerp(skateCamLook.clone().lerp(dashCamLook, dashBlend), smoothFactor);

  // Subtle juice screen shake decay
  let sx = 0, sy = 0;
  if (shakeIntensity > 0.005) {
    sx = (Math.random() - 0.5) * shakeIntensity;
    sy = (Math.random() - 0.5) * shakeIntensity;
    shakeIntensity *= Math.pow(0.04, dt);
  } else shakeIntensity = 0;

  camera.position.set(camCurrentPos.x + sx, camCurrentPos.y + sy, camCurrentPos.z);
  camera.lookAt(camCurrentLook);

  // Subtle camera roll banking when carving turns!
  const bankMult = cameraMode === 1 ? 0.05 : 0.035;
  camera.rotation.z += -skater.steerSmoothed * bankMult * (1 - dashBlend);

  const speedRatio = Math.max(0, (Math.abs(skater.speed) - 14) / 16);
  const targetFov = THREE.MathUtils.lerp(modeBaseFov + speedRatio * (cameraMode === 1 ? 11 : 14), 42, dashBlend);
  if (isSnappingCam || Math.abs(camera.fov - targetFov) > 0.05) {
    camera.fov = isSnappingCam ? targetFov : THREE.MathUtils.lerp(camera.fov, targetFov, Math.min(1, dt * 8.5));
    camera.updateProjectionMatrix();
  }

  hudSpeed.textContent = `${Math.round(Math.abs(skater.speed) * 2.4)} KM/H`;
  drawSpeedLines((1 - dashBlend) * (skater.grindingRail ? 0.72 : speedRatio * 0.82), elapsed);

  composer.render();
}

animate();
