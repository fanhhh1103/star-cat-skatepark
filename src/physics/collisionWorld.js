import * as THREE from 'three';

/**
 * Analytical 3D Solid Volume & Collision Solver for Star-Cat Skatepark
 * - Supports 3D Oriented Bounding Boxes (OBB in XZ + [yMin, yMax]), Vertical Cylinders,
 *   Wedge Ramps (walkable slope top + solid vertical side & back walls), and Concave Quarter-Pipes!
 * - Zero tunneling when combined with substepped cylinder/capsule movement in HakimiSkater.
 * - Provides smooth tangential wall-sliding normals, walkable box-top floor queries, and camera anti-clip!
 */
export class CollisionWorld {
  constructor() {
    this.boxes = [];
    this.cylinders = [];
    this.ramps = [];
    this.quarterPipes = [];
  }

  /**
   * Add a 3D oriented bounding box (centered at x, z; spans yMin..yMax).
   * rotY matches Three.js Mesh.rotation.y (CCW around +Y).
   */
  addBox({
    id = 'box',
    x,
    z,
    yMin = 0,
    yMax = 4,
    w,
    d,
    rotY = 0,
    walkableTop = false,
    tag = 'wall',
    cameraSolid = true,
  }) {
    const cos = Math.cos(rotY);
    const sin = Math.sin(rotY);
    const hw = w * 0.5;
    const hd = d * 0.5;
    const boundR = Math.hypot(hw, hd);
    this.boxes.push({
      id,
      x,
      z,
      yMin,
      yMax,
      hw,
      hd,
      rotY,
      cos,
      sin,
      boundR,
      walkableTop,
      tag,
      cameraSolid,
    });
  }

  /**
   * Add a 3D vertical cylinder collider (tree trunks, streetlamps, cafe tables, flag masts, poles).
   */
  addCylinder({
    id = 'cyl',
    x,
    z,
    yMin = 0,
    yMax = 5,
    radius,
    walkableTop = false,
    tag = 'pillar',
    cameraSolid = false,
  }) {
    this.cylinders.push({
      id,
      x,
      z,
      yMin,
      yMax,
      radius,
      walkableTop,
      tag,
      cameraSolid,
    });
  }

  /**
   * Register a solid wedge ramp from RAMPS so its vertical side walls and tall back wall
   * physically block skaters approaching below (surfY - stepUp) instead of clipping or teleporting!
   */
  addRamp(ramp) {
    const zMin = Math.min(ramp.zStart, ramp.zEnd);
    const zMax = Math.max(ramp.zStart, ramp.zEnd);
    const maxY = Math.max(ramp.yStart, ramp.yEnd);
    this.ramps.push({
      ...ramp,
      zMin,
      zMax,
      maxY,
      cx: (ramp.xMin + ramp.xMax) * 0.5,
      cz: (zMin + zMax) * 0.5,
      hw: (ramp.xMax - ramp.xMin) * 0.5,
      hd: (zMax - zMin) * 0.5,
    });
  }

  /**
   * Register a concave right-side quarter-pipe volume (solid from underneath & back wall).
   */
  addQuarterPipe({ zCenter, xToe, xLip, xBack, height, halfFlatZ, halfTotalZ }) {
    this.quarterPipes.push({
      zCenter,
      xToe,
      xLip,
      xBack,
      height,
      halfFlatZ,
      halfTotalZ,
      cx: (xToe + xBack) * 0.5,
      hw: (xBack - xToe) * 0.5,
    });
  }

  getCount() {
    return this.boxes.length + this.cylinders.length + this.ramps.length + this.quarterPipes.length;
  }

  /**
   * Evaluate walkable top surface of solid OBBs and cylinders at (x, z) when foot height <= yMax + margin
   * and foot height >= yMax - stepUp.
   */
  getWalkableTopHeight(x, z, footY = Infinity, stepUp = 0.72, radius = 0.35) {
    let bestY = -Infinity;
    let bestSurface = null;

    for (let i = 0; i < this.boxes.length; i++) {
      const b = this.boxes[i];
      if (!b.walkableTop) continue;
      if (footY < b.yMax - stepUp) continue;

      const dx = x - b.x;
      const dz = z - b.z;
      const maxReach = b.boundR + radius;
      if (dx * dx + dz * dz > maxReach * maxReach) continue;

      // World -> local (inverse Y rotation by -rotY)
      const lx = dx * b.cos - dz * b.sin;
      const lz = dx * b.sin + dz * b.cos;
      if (Math.abs(lx) <= b.hw + radius * 0.55 && Math.abs(lz) <= b.hd + radius * 0.55) {
        if (b.yMax > bestY) {
          bestY = b.yMax;
          bestSurface = b.tag;
        }
      }
    }

    for (let i = 0; i < this.cylinders.length; i++) {
      const c = this.cylinders[i];
      if (!c.walkableTop) continue;
      if (footY < c.yMax - stepUp) continue;
      const dx = x - c.x;
      const dz = z - c.z;
      const r = c.radius + radius * 0.45;
      if (dx * dx + dz * dz <= r * r && c.yMax > bestY) {
        bestY = c.yMax;
        bestSurface = c.tag;
      }
    }

    return bestY > -Infinity ? { y: bestY, surface: bestSurface } : null;
  }

  _rampSurfaceAt(r, z) {
    const t = THREE.MathUtils.clamp((z - r.zStart) / (r.zEnd - r.zStart), 0, 1);
    return THREE.MathUtils.lerp(r.yStart, r.yEnd, t);
  }

  _qpSurfaceAt(qp, x, z) {
    const dz = Math.abs(z - qp.zCenter);
    if (dz > qp.halfTotalZ) return 0;
    const zFactor = dz <= qp.halfFlatZ
      ? 1.0
      : 1.0 - (dz - qp.halfFlatZ) / (qp.halfTotalZ - qp.halfFlatZ);
    const u = THREE.MathUtils.clamp((x - qp.xToe) / (qp.xLip - qp.xToe), 0, 1);
    const profileY = x >= qp.xLip ? qp.height : qp.height * Math.pow(u, 2.05);
    return profileY * zFactor;
  }

  /**
   * Push an OBB out of circle (pos.x, pos.z, radius). Returns push info or null.
   */
  _pushOutOfBox(pos, radius, b) {
    const dx = pos.x - b.x;
    const dz = pos.z - b.z;
    const maxR = b.boundR + radius;
    if (dx * dx + dz * dz > maxR * maxR) return null;

    // Transform offset into box local space (inverse rotation by -rotY: Three.js Ry(a) maps (x,z)->(x cos+z sin, -x sin+z cos))
    const lx = dx * b.cos - dz * b.sin;
    const lz = dx * b.sin + dz * b.cos;

    const clx = THREE.MathUtils.clamp(lx, -b.hw, b.hw);
    const clz = THREE.MathUtils.clamp(lz, -b.hd, b.hd);
    const ox = lx - clx;
    const oz = lz - clz;
    const distSq = ox * ox + oz * oz;

    if (distSq >= radius * radius) return null;

    let nLocalX = 0;
    let nLocalZ = 0;
    let pen = 0;

    if (distSq > 1e-8) {
      const dist = Math.sqrt(distSq);
      nLocalX = ox / dist;
      nLocalZ = oz / dist;
      pen = radius - dist;
    } else {
      // Center is deep inside the box: push out along nearest face
      const penX = b.hw - Math.abs(lx);
      const penZ = b.hd - Math.abs(lz);
      if (penX < penZ) {
        nLocalX = lx >= 0 ? 1 : -1;
        pen = penX + radius;
      } else {
        nLocalZ = lz >= 0 ? 1 : -1;
        pen = penZ + radius;
      }
    }

    // Rotate local normal back to world space by +rotY
    const nx = nLocalX * b.cos + nLocalZ * b.sin;
    const nz = -nLocalX * b.sin + nLocalZ * b.cos;

    pos.x += nx * pen;
    pos.z += nz * pen;
    return { nx, nz, pen, tag: b.tag, id: b.id };
  }

  /**
   * Resolve horizontal cylinder collisions against all solid boxes, cylinders, ramp vertical walls & quarter-pipes.
   * Runs multiple relaxation iterations so tight corners never snag or clip!
   */
  resolveHorizontal(pos, radius = 0.58, height = 2.25, stepUp = 0.72, iterations = 3) {
    let hit = false;
    let maxPen = 0;
    let bestNx = 0;
    let bestNz = 0;
    let bestTag = '';
    let bestId = '';
    const footY = pos.y;
    const headY = pos.y + height;

    for (let iter = 0; iter < iterations; iter++) {
      let anyMoved = false;

      // 1. Oriented Bounding Boxes (walls, billboards, curbs, pillars, plinths, murals, props)
      for (let i = 0; i < this.boxes.length; i++) {
        const b = this.boxes[i];
        // Vertical overlap check: if standing above top - stepUp, don't collide horizontally!
        if (footY >= b.yMax - stepUp) continue;
        if (headY <= b.yMin + 0.08) continue;

        // Special smooth pass-through for launch deck doorway when riding down drop-ramp
        if (b.id === 'launch-deck-base' && Math.abs(pos.x) <= 5.45 && pos.z < -4.2) {
          const dropT = THREE.MathUtils.clamp((-4.5 - pos.z) / 11.0, 0, 1);
          const dropY = THREE.MathUtils.lerp(4.8, 0, dropT);
          if (footY >= dropY - 0.85) continue;
        }

        const res = this._pushOutOfBox(pos, radius, b);
        if (res) {
          anyMoved = true;
          hit = true;
          if (res.pen > maxPen) {
            maxPen = res.pen;
            bestNx = res.nx;
            bestNz = res.nz;
            bestTag = res.tag;
            bestId = res.id;
          }
        }
      }

      // 2. Vertical Cylinders (tree trunks, streetlamps, cafe tables, flag masts, poles)
      for (let i = 0; i < this.cylinders.length; i++) {
        const c = this.cylinders[i];
        if (footY >= c.yMax - stepUp) continue;
        if (headY <= c.yMin + 0.08) continue;

        const dx = pos.x - c.x;
        const dz = pos.z - c.z;
        const minDist = radius + c.radius;
        const distSq = dx * dx + dz * dz;
        if (distSq < minDist * minDist) {
          let nx = 1;
          let nz = 0;
          let pen = minDist;
          if (distSq > 1e-8) {
            const dist = Math.sqrt(distSq);
            nx = dx / dist;
            nz = dz / dist;
            pen = minDist - dist;
          }
          pos.x += nx * pen;
          pos.z += nz * pen;
          anyMoved = true;
          hit = true;
          if (pen > maxPen) {
            maxPen = pen;
            bestNx = nx;
            bestNz = nz;
            bestTag = c.tag;
            bestId = c.id;
          }
        }
      }

      // 3. Solid Wedge Ramp Vertical Side & Back Walls (prevents side-clipping & back-wall teleporting!)
      for (let i = 0; i < this.ramps.length; i++) {
        const r = this.ramps[i];
        if (footY >= r.maxY - stepUp) continue;
        if (pos.x + radius <= r.xMin || pos.x - radius >= r.xMax) continue;
        if (pos.z + radius <= r.zMin || pos.z - radius >= r.zMax) continue;

        // Evaluate ramp height at the closest point inside the ramp footprint
        const clx = THREE.MathUtils.clamp(pos.x, r.xMin, r.xMax);
        const clz = THREE.MathUtils.clamp(pos.z, r.zMin, r.zMax);
        const surfY = this._rampSurfaceAt(r, clz);

        // If the skater's feet are high enough to ride onto this section of the ramp, allow free entry!
        if (footY >= surfY - stepUp) continue;

        // Otherwise, this vertical side or tall back face of the ramp is SOLID!
        const ox = pos.x - clx;
        const oz = pos.z - clz;
        const distSq = ox * ox + oz * oz;
        if (distSq < radius * radius) {
          let nx = 0;
          let nz = 0;
          let pen = 0;
          if (distSq > 1e-8) {
            const dist = Math.sqrt(distSq);
            nx = ox / dist;
            nz = oz / dist;
            pen = radius - dist;
          } else {
            const penLeft = pos.x - r.xMin;
            const penRight = r.xMax - pos.x;
            const penBack = pos.z - r.zMin;
            const penFront = r.zMax - pos.z;
            const minSide = Math.min(penLeft, penRight, penBack, penFront);
            if (minSide === penLeft) { nx = -1; pen = penLeft + radius; }
            else if (minSide === penRight) { nx = 1; pen = penRight + radius; }
            else if (minSide === penBack) { nz = -1; pen = penBack + radius; }
            else { nz = 1; pen = penFront + radius; }
          }
          pos.x += nx * pen;
          pos.z += nz * pen;
          anyMoved = true;
          hit = true;
          if (pen > maxPen) {
            maxPen = pen;
            bestNx = nx;
            bestNz = nz;
            bestTag = 'ramp-wall';
            bestId = r.id;
          }
        }
      }

      // 4. Quarter-Pipe Back-Wall / Under-Ramp Blocker
      for (let i = 0; i < this.quarterPipes.length; i++) {
        const qp = this.quarterPipes[i];
        if (footY >= qp.height - stepUp) continue;
        const zMin = qp.zCenter - qp.halfTotalZ;
        const zMax = qp.zCenter + qp.halfTotalZ;
        if (pos.x + radius <= qp.xToe || pos.x - radius >= qp.xBack) continue;
        if (pos.z + radius <= zMin || pos.z - radius >= zMax) continue;

        const clx = THREE.MathUtils.clamp(pos.x, qp.xToe, qp.xBack);
        const clz = THREE.MathUtils.clamp(pos.z, zMin, zMax);
        const surfY = this._qpSurfaceAt(qp, clx, clz);
        if (footY >= surfY - stepUp) continue;

        const ox = pos.x - clx;
        const oz = pos.z - clz;
        const distSq = ox * ox + oz * oz;
        if (distSq < radius * radius) {
          let nx = -1;
          let nz = 0;
          let pen = radius;
          if (distSq > 1e-8) {
            const dist = Math.sqrt(distSq);
            nx = ox / dist;
            nz = oz / dist;
            pen = radius - dist;
          } else {
            nx = pos.x < qp.cx ? -1 : 1;
            pen = (nx < 0 ? pos.x - qp.xToe : qp.xBack - pos.x) + radius;
          }
          pos.x += nx * pen;
          pos.z += nz * pen;
          anyMoved = true;
          hit = true;
          if (pen > maxPen) {
            maxPen = pen;
            bestNx = nx;
            bestNz = nz;
            bestTag = 'qp-wall';
            bestId = `qp-${qp.zCenter}`;
          }
        }
      }

      if (!anyMoved) break;
    }

    return hit
      ? {
          hit: true,
          nx: bestNx,
          nz: bestNz,
          penetration: maxPen,
          tag: bestTag,
          id: bestId,
        }
      : { hit: false, nx: 0, nz: 0, penetration: 0, tag: '', id: '' };
  }

  /**
   * Keep the camera from clipping inside solid clubhouses, billboards, gate pillars or walls!
   */
  resolveCameraPosition(camPos, camRadius = 0.55) {
    for (let iter = 0; iter < 2; iter++) {
      for (let i = 0; i < this.boxes.length; i++) {
        const b = this.boxes[i];
        if (!b.cameraSolid) continue;
        if (camPos.y + camRadius <= b.yMin || camPos.y - camRadius >= b.yMax) continue;
        this._pushOutOfBox(camPos, camRadius, b);
      }
    }
    return camPos;
  }
}
