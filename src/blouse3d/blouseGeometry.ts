import * as THREE from 'three';
import type {
  BackBlouseDesignId,
  BlouseDesignConfig,
  FrontBlouseDesignId,
  SleeveDesign3DId,
} from './types';

// Shared coordinate constants ensuring exact alignment across torso, sleeves, trims & mannequin
const HEM_Y = 0.0;
const SHOULDER_Y = 1.0;
const ARMHOLE_CENTER_Y = 0.725;
const NECK_EDGE_S = 0.50; // |sin(theta)| where neckline ends and shoulder strap begins
const SHOULDER_OUTER_S = 0.89; // |sin(theta)| where shoulder strap meets upper armhole

/**
 * Evaluates a point on the seamless 360-degree anatomical Indian woman's torso.
 * theta = 0 is Front Center (+Z), +pi/2 is Right Side (+X), -pi/2 is Left Side (-X), +/-pi is Back Center (-Z).
 */
function torsoPoint360(
  theta: number,
  y: number,
  foldAmp: number,
  inset = 0
): THREE.Vector3 {
  const hy = THREE.MathUtils.clamp((y - HEM_Y) / (SHOULDER_Y - HEM_Y), 0, 1);

  // Classic fitted Indian saree blouse proportions: snug waist -> curved bust -> tailored shoulder
  const waistRx = 0.395;
  const bustRx = 0.48;
  const shoulderRx = 0.51;
  const rx =
    hy < 0.50
      ? THREE.MathUtils.lerp(waistRx, bustRx, Math.sin((hy / 0.50) * (Math.PI / 2)))
      : THREE.MathUtils.lerp(bustRx, shoulderRx, Math.pow((hy - 0.50) / 0.50, 0.82));

  const baseRz =
    hy < 0.46
      ? THREE.MathUtils.lerp(0.242, 0.285, Math.sin((hy / 0.46) * (Math.PI / 2)))
      : THREE.MathUtils.lerp(0.285, 0.195, Math.pow((hy - 0.46) / 0.54, 1.25));

  const sinT = Math.sin(theta);
  const cosT = Math.cos(theta);

  let x = sinT * Math.max(0.05, rx - inset);
  let z = cosT * Math.max(0.05, baseRz - inset);

  // Smooth natural bust contouring on front (+Z)
  if (cosT > 0) {
    const frontW = Math.pow(cosT, 0.9);
    const bustY = Math.exp(-Math.pow((hy - 0.49) / 0.22, 2));
    const apexL = Math.exp(-Math.pow((sinT + 0.34) / 0.28, 2));
    const apexR = Math.exp(-Math.pow((sinT - 0.34) / 0.28, 2));
    const bustLift = bustY * (apexL + apexR) * 0.132 * frontW;
    const bridge = bustY * Math.exp(-Math.pow(sinT / 0.24, 2)) * 0.036 * frontW;
    z += bustLift + bridge;

    // Gentle collarbone hollow below front neck base
    const hollow = Math.exp(-Math.pow((hy - 0.91) / 0.12, 2)) * cosT;
    z -= hollow * 0.022;
  } else {
    // Graceful upper-back shoulder blade fullness & lower-back lumbar hollow (-Z)
    const backW = Math.pow(-cosT, 0.9);
    const upperBack = Math.exp(-Math.pow((hy - 0.72) / 0.22, 2));
    const bladeL = Math.exp(-Math.pow((sinT + 0.38) / 0.26, 2));
    const bladeR = Math.exp(-Math.pow((sinT - 0.38) / 0.26, 2));
    const spine = Math.exp(-Math.pow(sinT / 0.22, 2)) * Math.sin(hy * Math.PI);
    z -= upperBack * (bladeL + bladeR) * 0.036 * backW;
    z += spine * 0.022 * backW;

    // Inward waist curve at lower back
    const lumbar = Math.exp(-Math.pow((hy - 0.17) / 0.22, 2)) * (-cosT);
    z += lumbar * 0.032;
  }

  // Subtle natural cloth easing ripples (only on outer blouse fabric shell)
  if (inset === 0 && foldAmp > 0) {
    const waistRipple =
      Math.exp(-Math.pow(hy / 0.34, 2)) * Math.sin(theta * 8.0 + hy * 4.5);
    const sideRipple =
      Math.exp(-Math.pow((Math.abs(sinT) - 0.80) / 0.18, 2)) *
      Math.sin(hy * Math.PI * 5.0);
    const rPush = (waistRipple * 0.45 + sideRipple * 0.4) * foldAmp * 0.4;
    x += sinT * rPush;
    z += cosT * rPush;
  }

  // Natural anatomical shoulder drop toward the arm socket (identical front & back so seams match exactly!)
  const shoulderDrop =
    hy > 0.76
      ? Math.pow(Math.abs(sinT), 2.1) * ((hy - 0.76) / 0.24) * 0.056
      : 0;

  // Classic gently dipped Indian blouse waist hem
  const hemDip =
    (1 - hy) * Math.pow(Math.abs(cosT), 1.5) * (cosT >= 0 ? 0.022 : 0.01);

  return new THREE.Vector3(x, y - shoulderDrop - hemDip, z);
}

/**
 * Shared shoulder strap height for both front and back so front & back join identically at top seams.
 */
function shoulderStrapY(absS: number): number {
  const f = THREE.MathUtils.clamp(
    (absS - NECK_EDGE_S) / (SHOULDER_OUTER_S - NECK_EDGE_S),
    0,
    1
  );
  return SHOULDER_Y - f * 0.032;
}

/**
 * Exact front neckline curve for |sin(theta)| in [0, NECK_EDGE_S].
 */
function frontNecklineY(absS: number, design: FrontBlouseDesignId): number {
  const p = THREE.MathUtils.clamp(absS / NECK_EDGE_S, 0, 1);
  switch (design) {
    case 'boat-front': {
      const bw = Math.min(1, absS / 0.64);
      return THREE.MathUtils.lerp(0.86, SHOULDER_Y, Math.pow(bw, 2.35));
    }
    case 'high-neck':
    case 'collar-neck':
      return THREE.MathUtils.lerp(0.955, SHOULDER_Y, Math.pow(p, 1.8));
    case 'sweetheart': {
      const peak = 0.725;
      const dip = 0.615;
      return p < 0.44
        ? THREE.MathUtils.lerp(peak, dip, Math.sin((p / 0.44) * (Math.PI / 2)))
        : THREE.MathUtils.lerp(dip, SHOULDER_Y, Math.pow((p - 0.44) / 0.56, 1.65));
    }
    case 'square-front':
      return p < 0.66
        ? 0.65
        : THREE.MathUtils.lerp(0.65, SHOULDER_Y, Math.pow((p - 0.66) / 0.34, 0.85));
    case 'v-front':
      return THREE.MathUtils.lerp(0.55, SHOULDER_Y, Math.pow(p, 0.96));
    case 'u-front':
      return THREE.MathUtils.lerp(0.59, SHOULDER_Y, Math.pow(p, 2.15));
    case 'princess-cut':
      return THREE.MathUtils.lerp(0.68, SHOULDER_Y, Math.pow(p, 1.9));
    case 'angrakha-front':
      return THREE.MathUtils.lerp(0.58, SHOULDER_Y, Math.pow(p, 1.05));
    case 'round-front':
    default:
      return THREE.MathUtils.lerp(0.71, SHOULDER_Y, Math.pow(p, 1.75));
  }
}

/**
 * Exact back neckline curve for |sin(theta)| in [0, NECK_EDGE_S].
 */
function backNecklineY(absS: number, design: BackBlouseDesignId): number {
  const p = THREE.MathUtils.clamp(absS / NECK_EDGE_S, 0, 1);
  switch (design) {
    case 'deep-u':
      return THREE.MathUtils.lerp(0.29, SHOULDER_Y, Math.pow(p, 2.3));
    case 'v-back':
      return THREE.MathUtils.lerp(0.28, SHOULDER_Y, Math.pow(p, 1.0));
    case 'square-back':
      return p < 0.68
        ? 0.39
        : THREE.MathUtils.lerp(0.39, SHOULDER_Y, Math.pow((p - 0.68) / 0.32, 0.88));
    case 'dori-back':
      return THREE.MathUtils.lerp(0.26, SHOULDER_Y, Math.pow(p, 2.1));
    case 'pot-neck':
      // Iconic matka / pot shape: wide rounded base curving back in at upper shoulders
      return p < 0.72
        ? THREE.MathUtils.lerp(0.33, 0.78, Math.pow(p / 0.72, 1.45))
        : THREE.MathUtils.lerp(0.78, SHOULDER_Y, Math.pow((p - 0.72) / 0.28, 0.82));
    case 'keyhole-back':
    case 'diamond-cutout':
    case 'floral-cutout':
    case 'sheer-embroidered-back':
    case 'button-back':
      // Enclosed high upper back neckline so true geometric cutout holes sit cleanly inside the bodice!
      return THREE.MathUtils.lerp(0.935, SHOULDER_Y, Math.pow(p, 1.8));
    default:
      return THREE.MathUtils.lerp(0.42, SHOULDER_Y, Math.pow(p, 2.0));
  }
}

/**
 * Returns the top boundary y(theta) of the unified 360-degree bodice around the entire torso.
 */
function bodiceTopY(theta: number, config: BlouseDesignConfig): number {
  const sinT = Math.sin(theta);
  const cosT = Math.cos(theta);
  const absS = Math.abs(sinT);

  if (absS <= NECK_EDGE_S) {
    return cosT >= 0
      ? frontNecklineY(absS, config.frontDesign)
      : backNecklineY(absS, config.backDesign);
  }
  if (absS <= SHOULDER_OUTER_S) {
    return shoulderStrapY(absS);
  }
  // Steep sculpted descent along the armhole crest meeting the sleeve socket cleanly
  const af = THREE.MathUtils.clamp((absS - SHOULDER_OUTER_S) / (1 - SHOULDER_OUTER_S), 0, 1);
  return THREE.MathUtils.lerp(SHOULDER_Y - 0.032, ARMHOLE_CENTER_Y - 0.20, Math.pow(af, 1.15));
}

/**
 * Evaluates whether a back-panel point lies inside a TRUE cut-out window hole (discarded triangles).
 */
function isInsideBackCutout(theta: number, y: number, design: BackBlouseDesignId): boolean {
  const cosT = Math.cos(theta);
  if (cosT >= -0.25) return false; // Back side only
  const u = Math.sin(theta); // roughly -0.5..+0.5 across center back

  if (design === 'keyhole-back') {
    // Classic teardrop opening centered below upper collar button
    const cy = 0.62;
    const ny = (y - cy) / 0.23; // -1 bottom .. +1 top point
    if (ny < -1 || ny > 1) return false;
    const widthFactor = 0.145 * Math.sqrt(Math.max(0, 1 - ny * ny)) * (0.72 - 0.36 * ny);
    return Math.abs(u) < widthFactor;
  }

  if (design === 'diamond-cutout') {
    // Crisp modern geometric diamond cut-out window
    const cy = 0.56;
    const dx = Math.abs(u) / 0.26;
    const dy = Math.abs(y - cy) / 0.28;
    return dx + dy < 1.0;
  }

  if (design === 'floral-cutout') {
    // Scalloped 6-lobe lotus floral cut-out window
    const cy = 0.56;
    const vx = u / 0.24;
    const vy = (y - cy) / 0.25;
    const r = Math.hypot(vx, vy);
    const angle = Math.atan2(vy, vx);
    const petalRadius = 0.86 + 0.18 * Math.cos(angle * 6);
    return r < petalRadius;
  }

  if (design === 'sheer-embroidered-back') {
    // Tall graceful arch window filled with translucent embroidered organza panel
    const cy = 0.58;
    const nx = u / 0.34;
    const ny = (y - cy) / 0.30;
    return nx * nx + ny * ny < 1.0 && y > 0.24;
  }

  return false;
}

/**
 * Generates exact 3D perimeter points tracing a back cut-out window so metallic zari piping hugs it.
 */
function getBackCutoutPerimeter(
  design: BackBlouseDesignId,
  foldAmp: number
): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  const segs = 48;

  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    let u = 0;
    let y = 0.56;

    if (design === 'keyhole-back') {
      const ny = Math.cos(a);
      y = 0.62 + ny * 0.23;
      const w = 0.145 * Math.sqrt(Math.max(0, 1 - ny * ny)) * (0.72 - 0.36 * ny);
      u = Math.sign(Math.sin(a)) * w;
    } else if (design === 'diamond-cutout') {
      const c = Math.cos(a);
      const s = Math.sin(a);
      const denom = Math.abs(c) + Math.abs(s);
      u = (s / denom) * 0.26;
      y = 0.56 + (c / denom) * 0.28;
    } else if (design === 'floral-cutout') {
      const petalRadius = 0.86 + 0.18 * Math.cos(a * 6);
      u = Math.cos(a) * petalRadius * 0.24;
      y = 0.56 + Math.sin(a) * petalRadius * 0.25;
    } else if (design === 'sheer-embroidered-back') {
      u = Math.cos(a) * 0.34;
      y = Math.max(0.24, 0.58 + Math.sin(a) * 0.30);
    } else {
      return [];
    }

    const theta = Math.PI - Math.asin(THREE.MathUtils.clamp(u, -0.95, 0.95));
    pts.push(torsoPoint360(theta, y, foldAmp, -0.005));
  }
  return pts;
}

/**
 * Checks whether a torso triangle center falls inside either curved teardrop armhole opening.
 */
function isInsideArmhole(theta: number, y: number): boolean {
  const absS = Math.abs(Math.sin(theta));
  const cosT = Math.cos(theta);
  if (absS < 0.87) return false;
  const dz = cosT / 0.49; // normalized front/back span around shoulder center
  const dy = (y - ARMHOLE_CENTER_Y) / 0.205;
  return dz * dz + dy * dy < 0.92;
}

/**
 * Builds the UNIFIED seamless 360-degree torso bodice shell (zero split side creases,
 * real carved armholes, real cutout holes for keyhole/diamond/floral/sheer backs).
 */
function buildUnifiedBodiceGeometry(
  config: BlouseDesignConfig,
  foldAmp: number,
  inset = 0,
  thetaSegs = 128,
  vSegs = 40
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let it = 0; it <= thetaSegs; it++) {
    const uFrac = it / thetaSegs;
    const theta = uFrac * Math.PI * 2 - Math.PI; // -pi .. +pi
    const topY = bodiceTopY(theta, config);

    for (let iv = 0; iv <= vSegs; iv++) {
      const vFrac = iv / vSegs;
      const y = THREE.MathUtils.lerp(HEM_Y, topY, vFrac);
      const p = torsoPoint360(theta, y, foldAmp, inset);
      positions.push(p.x, p.y, p.z);
      uvs.push(uFrac * 2.0, y / SHOULDER_Y);
    }
  }

  const stride = vSegs + 1;
  for (let it = 0; it < thetaSegs; it++) {
    const thetaMid = ((it + 0.5) / thetaSegs) * Math.PI * 2 - Math.PI;
    const topMid = bodiceTopY(thetaMid, config);

    for (let iv = 0; iv < vSegs; iv++) {
      const vMid = (iv + 0.5) / vSegs;
      const yMid = THREE.MathUtils.lerp(HEM_Y, topMid, vMid);

      // True carved openings: armhole sockets + geometric back cutouts!
      if (isInsideArmhole(thetaMid, yMid)) continue;
      if (isInsideBackCutout(thetaMid, yMid, config.backDesign)) continue;

      const a = it * stride + iv;
      const b = (it + 1) * stride + iv;
      const c = (it + 1) * stride + (iv + 1);
      const d = it * stride + (iv + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  // Stitch vertex normals smoothly across the wrapped -pi / +pi back center seam
  const normAttr = geo.getAttribute('normal') as THREE.BufferAttribute;
  for (let iv = 0; iv <= vSegs; iv++) {
    const i0 = iv;
    const i1 = thetaSegs * stride + iv;
    const nx = normAttr.getX(i0) + normAttr.getX(i1);
    const ny = normAttr.getY(i0) + normAttr.getY(i1);
    const nz = normAttr.getZ(i0) + normAttr.getZ(i1);
    const len = Math.hypot(nx, ny, nz) || 1;
    normAttr.setXYZ(i0, nx / len, ny / len, nz / len);
    normAttr.setXYZ(i1, nx / len, ny / len, nz / len);
  }
  normAttr.needsUpdate = true;

  return geo;
}

/**
 * Builds the contoured left or right SHOULDER CAP bridging front strap smoothly to back strap.
 */
function buildConnectedShoulderCap(
  side: 1 | -1,
  foldAmp: number,
  uSegs = 14,
  vSegs = 12
): { geo: THREE.BufferGeometry; seamPoints: THREE.Vector3[] } {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const seamPoints: THREE.Vector3[] = [];

  for (let iu = 0; iu <= uSegs; iu++) {
    const absS = THREE.MathUtils.lerp(NECK_EDGE_S, SHOULDER_OUTER_S, iu / uSegs);
    const yEdge = shoulderStrapY(absS);
    const thetaF = side * Math.asin(absS);
    const thetaB = side * (Math.PI - Math.asin(absS));
    const pF = torsoPoint360(thetaF, yEdge, foldAmp, 0);
    const pB = torsoPoint360(thetaB, yEdge, foldAmp, 0);

    for (let iv = 0; iv <= vSegs; iv++) {
      const v = iv / vSegs;
      const p = new THREE.Vector3().lerpVectors(pF, pB, v);
      // Graceful natural convex arch over shoulder muscle
      p.y += Math.sin(v * Math.PI) * 0.025;
      positions.push(p.x, p.y, p.z);
      uvs.push(iu / uSegs, v);

      if (iv === Math.floor(vSegs / 2)) {
        seamPoints.push(p.clone().add(new THREE.Vector3(0, 0.004, 0)));
      }
    }
  }

  const stride = vSegs + 1;
  for (let iu = 0; iu < uSegs; iu++) {
    for (let iv = 0; iv < vSegs; iv++) {
      const a = iu * stride + iv;
      const b = (iu + 1) * stride + iv;
      const c = (iu + 1) * stride + (iv + 1);
      const d = iu * stride + (iv + 1);
      if (side > 0) indices.push(a, d, b, b, d, c);
      else indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return { geo, seamPoints };
}

/**
 * Builds an embroidered sheer organza patch nestled cleanly inside the back cutout window.
 */
function buildSheerBackPanel(foldAmp: number): THREE.BufferGeometry {
  const segsU = 22;
  const segsV = 22;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iv = 0; iv <= segsV; iv++) {
    const v = iv / segsV;
    const y = THREE.MathUtils.lerp(0.24, 0.88, v);
    for (let iu = 0; iu <= segsU; iu++) {
      const u = (iu / segsU) * 2 - 1;
      const maxU = 0.35 * Math.sqrt(Math.max(0.01, 1 - Math.pow((y - 0.58) / 0.31, 2)));
      const theta = Math.PI - Math.asin(THREE.MathUtils.clamp(u * maxU, -0.9, 0.9));
      const p = torsoPoint360(theta, y, foldAmp, 0.004);
      positions.push(p.x, p.y, p.z);
      uvs.push(iu / segsU, v);
    }
  }
  const stride = segsU + 1;
  for (let iv = 0; iv < segsV; iv++) {
    for (let iu = 0; iu < segsU; iu++) {
      const a = iv * stride + iu;
      const b = a + 1;
      const c = a + stride + 1;
      const d = a + stride;
      indices.push(a, d, b, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds an authentic layered Angrakha diagonal wrap-over flap crossing the front bodice.
 */
function buildAngrakhaWrapFlap(foldAmp: number): {
  flapGeo: THREE.BufferGeometry;
  edgePts: THREE.Vector3[];
  tieAnchor: THREE.Vector3;
} {
  const segsU = 18;
  const segsV = 24;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const edgePts: THREE.Vector3[] = [];

  for (let iv = 0; iv <= segsV; iv++) {
    const v = iv / segsV; // 0 waist -> 1 shoulder
    const y = THREE.MathUtils.lerp(HEM_Y + 0.01, SHOULDER_Y - 0.04, v);
    // Diagonal wrap edge sweeping from right waist (+0.45) up to left neck edge (-0.42)
    const uRightEdge = THREE.MathUtils.lerp(0.46, -0.38, v);
    const uLeftEdge = -0.58;

    for (let iu = 0; iu <= segsU; iu++) {
      const u = THREE.MathUtils.lerp(uLeftEdge, uRightEdge, iu / segsU);
      const theta = Math.asin(THREE.MathUtils.clamp(u, -0.92, 0.92));
      const p = torsoPoint360(theta, y, foldAmp, -0.016);
      positions.push(p.x, p.y, p.z);
      uvs.push(iu / segsU, v);

      if (iu === segsU) edgePts.push(p.clone());
    }
  }

  const stride = segsU + 1;
  for (let iv = 0; iv < segsV; iv++) {
    for (let iu = 0; iu < segsU; iu++) {
      const a = iv * stride + iu;
      const b = a + 1;
      const c = a + stride + 1;
      const d = a + stride;
      indices.push(a, b, d, b, c, d);
    }
  }

  const flapGeo = new THREE.BufferGeometry();
  flapGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  flapGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  flapGeo.setIndex(indices);
  flapGeo.computeVertexNormals();

  const tieAnchor = torsoPoint360(Math.asin(0.46), HEM_Y + 0.14, 0, -0.022);
  return { flapGeo, edgePts, tieAnchor };
}

/**
 * Builds sculpted anatomical sleeves with rounded deltoid sleeve crowns tucked seamlessly
 * inside each armhole, featuring DISTINCT silhouettes for all 9 requested sleeve designs!
 */
function buildTailoredSleeve(
  side: 1 | -1,
  design: SleeveDesign3DId,
  foldAmp: number
): {
  sleeveGeo: THREE.BufferGeometry;
  cuffRingPoints: THREE.Vector3[];
  cuffBandGeo: THREE.BufferGeometry | null;
  ruffleGeos: THREE.BufferGeometry[];
  armscyePoints: THREE.Vector3[];
} {
  const length =
    design === 'short'
      ? 0.30
      : design === 'puff'
        ? 0.39
        : design === 'ruffle'
          ? 0.36
          : design === 'bell'
            ? 0.62
            : design === 'full' || design === 'bishop'
              ? 0.94
              : 0.54; // elbow, maggam, zari-border

  const lenSegs =
    design === 'puff' || design === 'bishop' || design === 'bell' ? 32 : 24;
  const radSegs = 40;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const cuffRingPoints: THREE.Vector3[] = [];
  const armscyePoints: THREE.Vector3[] = [];

  // Seated squarely inside the torso's sculpted armhole socket
  const origin = new THREE.Vector3(side * 0.435, ARMHOLE_CENTER_Y + 0.04, -0.005);
  const dir = new THREE.Vector3(side * 0.46, -0.885, 0.055).normalize();
  const upRef = new THREE.Vector3(0, 0, 1);
  const tangentU = new THREE.Vector3().crossVectors(dir, upRef).normalize();
  const tangentV = new THREE.Vector3().crossVectors(dir, tangentU).normalize();

  const radiusAt = (s: number, angle: number) => {
    // Rounded sleeve crown tapering smoothly into the upper armhole seam
    const crownTuck = s < 0.14 ? THREE.MathUtils.lerp(0.86, 1.0, s / 0.14) : 1.0;
    let baseR = THREE.MathUtils.lerp(0.20, 0.155, s);

    if (design === 'full') {
      baseR = THREE.MathUtils.lerp(0.20, 0.108, Math.pow(s, 0.85));
    } else if (design === 'puff') {
      const puffBulge = Math.sin(Math.pow(s, 0.78) * Math.PI) * 0.125;
      const pleatGathers = Math.sin(angle * 12) * 0.011 * Math.sin(s * Math.PI);
      baseR = THREE.MathUtils.lerp(0.185, 0.142, s) + puffBulge + pleatGathers;
    } else if (design === 'bishop') {
      // Narrow fitted upper arm blooming dramatically near forearm before snapping into wrist cuff!
      const billow =
        s < 0.84
          ? Math.pow(s / 0.84, 1.35) * 0.115
          : THREE.MathUtils.lerp(0.115, -0.045, Math.pow((s - 0.84) / 0.16, 0.65));
      const drapes = Math.sin(angle * 10) * 0.012 * Math.sin(s * Math.PI);
      baseR = THREE.MathUtils.lerp(0.182, 0.145, s) + billow + drapes;
    } else if (design === 'bell') {
      // Fitted bicep flaring gracefully into dramatic bell mouth at hem
      const flare = s > 0.35 ? Math.pow((s - 0.35) / 0.65, 1.55) * 0.175 : 0;
      const wave = s > 0.45 ? Math.sin(angle * 7) * 0.022 * ((s - 0.45) / 0.55) : 0;
      baseR = THREE.MathUtils.lerp(0.195, 0.16, s) + flare + wave;
    } else if (design === 'ruffle') {
      baseR = THREE.MathUtils.lerp(0.195, 0.165, s);
    } else if (foldAmp > 0) {
      baseR += Math.sin(angle * 6 + s * 5) * foldAmp * 0.32 * s;
    }

    const r = baseR * crownTuck;
    return {
      rx: r * 0.96,
      rz: r * (design === 'bell' || design === 'bishop' ? 1.02 : 1.08),
    };
  };

  for (let il = 0; il <= lenSegs; il++) {
    const s = il / lenSegs;
    for (let ir = 0; ir <= radSegs; ir++) {
      const a = (ir / radSegs) * Math.PI * 2;
      const dist = s * length;
      const center = origin.clone().addScaledVector(dir, dist);

      // Gentle graceful forward elbow bend on long sleeves
      if ((design === 'full' || design === 'bishop') && s > 0.42) {
        center.z += Math.pow((s - 0.42) / 0.58, 1.4) * 0.07;
      }

      const { rx, rz } = radiusAt(s, a);
      const px = center.x + tangentU.x * Math.cos(a) * rx + tangentV.x * Math.sin(a) * rz;
      const py = center.y + tangentU.y * Math.cos(a) * rx + tangentV.y * Math.sin(a) * rz;
      const pz = center.z + tangentU.z * Math.cos(a) * rx + tangentV.z * Math.sin(a) * rz;

      positions.push(px, py, pz);
      uvs.push(ir / radSegs, s);

      if (il === 0 && ir < radSegs) {
        armscyePoints.push(new THREE.Vector3(px, py, pz));
      }
      if (il === lenSegs && ir < radSegs) {
        cuffRingPoints.push(new THREE.Vector3(px, py, pz));
      }
    }
  }

  const stride = radSegs + 1;
  for (let il = 0; il < lenSegs; il++) {
    for (let ir = 0; ir < radSegs; ir++) {
      const a = il * stride + ir;
      const b = (il + 1) * stride + ir;
      const c = (il + 1) * stride + (ir + 1);
      const d = il * stride + (ir + 1);
      indices.push(a, d, b, b, d, c);
    }
  }

  const sleeveGeo = new THREE.BufferGeometry();
  sleeveGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  sleeveGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  sleeveGeo.setIndex(indices);
  sleeveGeo.computeVertexNormals();

  // Solid decorative cuff band hugging sleeve edge (skip on bell & ruffle sleeves)
  let cuffBandGeo: THREE.BufferGeometry | null = null;
  if (design !== 'bell' && design !== 'ruffle') {
    const bandHeight =
      design === 'zari-border'
        ? 0.28
        : design === 'maggam'
          ? 0.22
          : design === 'bishop'
            ? 0.14
            : design === 'puff'
              ? 0.14
              : 0.12;
    const bandStart = Math.max(0.55, 1 - bandHeight);
    const bPos: number[] = [];
    const bUvs: number[] = [];
    const bIdx: number[] = [];
    const bSegs = 6;
    const offset = 0.008;

    for (let il = 0; il <= bSegs; il++) {
      const s = THREE.MathUtils.lerp(bandStart, 1.0, il / bSegs);
      const dist = s * length;
      const center = origin.clone().addScaledVector(dir, dist);
      if ((design === 'full' || design === 'bishop') && s > 0.42) {
        center.z += Math.pow((s - 0.42) / 0.58, 1.4) * 0.07;
      }
      for (let ir = 0; ir <= radSegs; ir++) {
        const a = (ir / radSegs) * Math.PI * 2;
        const { rx, rz } = radiusAt(s, a);
        const px =
          center.x +
          tangentU.x * Math.cos(a) * (rx + offset) +
          tangentV.x * Math.sin(a) * (rz + offset);
        const py =
          center.y +
          tangentU.y * Math.cos(a) * (rx + offset) +
          tangentV.y * Math.sin(a) * (rz + offset);
        const pz =
          center.z +
          tangentU.z * Math.cos(a) * (rx + offset) +
          tangentV.z * Math.sin(a) * (rz + offset);
        bPos.push(px, py, pz);
        bUvs.push(ir / radSegs, il / bSegs);
      }
    }
    for (let il = 0; il < bSegs; il++) {
      for (let ir = 0; ir < radSegs; ir++) {
        const a = il * stride + ir;
        const b = (il + 1) * stride + ir;
        const c = (il + 1) * stride + (ir + 1);
        const d = il * stride + (ir + 1);
        bIdx.push(a, d, b, b, d, c);
      }
    }
    cuffBandGeo = new THREE.BufferGeometry();
    cuffBandGeo.setAttribute('position', new THREE.Float32BufferAttribute(bPos, 3));
    cuffBandGeo.setAttribute('uv', new THREE.Float32BufferAttribute(bUvs, 2));
    cuffBandGeo.setIndex(bIdx);
    cuffBandGeo.computeVertexNormals();
  }

  // Tiered 3D pleated cascading ruffle layers for Ruffle Sleeves
  const ruffleGeos: THREE.BufferGeometry[] = [];
  if (design === 'ruffle') {
    const tiers = [
      { startS: 0.72, drop: 0.14, flare: 0.105, waveAmp: 0.032 },
      { startS: 0.90, drop: 0.16, flare: 0.135, waveAmp: 0.042 },
    ];
    tiers.forEach((tier) => {
      const rPos: number[] = [];
      const rUvs: number[] = [];
      const rIdx: number[] = [];
      const tSegs = 8;
      const centerStart = origin.clone().addScaledVector(dir, tier.startS * length);
      const baseR = radiusAt(tier.startS, 0);

      for (let il = 0; il <= tSegs; il++) {
        const v = il / tSegs;
        const c = centerStart.clone().addScaledVector(dir, v * tier.drop);
        for (let ir = 0; ir <= radSegs; ir++) {
          const a = (ir / radSegs) * Math.PI * 2;
          const wave = Math.sin(a * 9) * tier.waveAmp * v;
          const rx = baseR.rx + v * tier.flare + wave;
          const rz = baseR.rz + v * tier.flare + wave;
          const px = c.x + tangentU.x * Math.cos(a) * rx + tangentV.x * Math.sin(a) * rz;
          const py = c.y + tangentU.y * Math.cos(a) * rx + tangentV.y * Math.sin(a) * rz;
          const pz = c.z + tangentU.z * Math.cos(a) * rx + tangentV.z * Math.sin(a) * rz;
          rPos.push(px, py, pz);
          rUvs.push(ir / radSegs, v);
        }
      }
      for (let il = 0; il < tSegs; il++) {
        for (let ir = 0; ir < radSegs; ir++) {
          const a = il * stride + ir;
          const b = (il + 1) * stride + ir;
          const c = (il + 1) * stride + (ir + 1);
          const d = il * stride + (ir + 1);
          rIdx.push(a, d, b, b, d, c);
        }
      }
      const rGeo = new THREE.BufferGeometry();
      rGeo.setAttribute('position', new THREE.Float32BufferAttribute(rPos, 3));
      rGeo.setAttribute('uv', new THREE.Float32BufferAttribute(rUvs, 2));
      rGeo.setIndex(rIdx);
      rGeo.computeVertexNormals();
      ruffleGeos.push(rGeo);
    });
  }

  return { sleeveGeo, cuffRingPoints, cuffBandGeo, ruffleGeos, armscyePoints };
}

/**
 * Builds an anatomical warm-ivory linen tailor's mannequin form inset cleanly inside the blouse.
 */
export function buildBoutiqueMannequinGroup(floorY: number): THREE.Group {
  const group = new THREE.Group();
  group.name = 'boutique_mannequin';

  const linenMat = new THREE.MeshPhysicalMaterial({
    color: '#EAE0D3',
    roughness: 0.92,
    metalness: 0.0,
    sheen: 0.3,
    sheenRoughness: 0.85,
  });

  const woodMat = new THREE.MeshStandardMaterial({
    color: '#4A2D20',
    roughness: 0.46,
    metalness: 0.06,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: '#C9A258',
    roughness: 0.22,
    metalness: 0.92,
  });

  // Closed inner linen dress-form torso matching exact blouse proportions inset by 0.024
  const dummyGeo = buildClosedLinenFormGeometry();
  const dummyMesh = new THREE.Mesh(dummyGeo, linenMat);
  dummyMesh.castShadow = true;
  dummyMesh.receiveShadow = true;
  group.add(dummyMesh);

  // Linen mannequin neck column
  const neckPts = [
    new THREE.Vector2(0.0, 0.95),
    new THREE.Vector2(0.21, 0.97),
    new THREE.Vector2(0.148, 1.09),
    new THREE.Vector2(0.14, 1.29),
    new THREE.Vector2(0.16, 1.33),
    new THREE.Vector2(0.0, 1.34),
  ];
  const neckMesh = new THREE.Mesh(new THREE.LatheGeometry(neckPts, 40), linenMat);
  neckMesh.castShadow = true;
  neckMesh.receiveShadow = true;
  group.add(neckMesh);

  // Brass neck finial
  const finialPts = [
    new THREE.Vector2(0.0, 1.33),
    new THREE.Vector2(0.125, 1.335),
    new THREE.Vector2(0.115, 1.36),
    new THREE.Vector2(0.06, 1.39),
    new THREE.Vector2(0.078, 1.445),
    new THREE.Vector2(0.048, 1.50),
    new THREE.Vector2(0.022, 1.54),
    new THREE.Vector2(0.0, 1.56),
  ];
  const finialMesh = new THREE.Mesh(new THREE.LatheGeometry(finialPts, 32), brassMat);
  finialMesh.castShadow = true;
  group.add(finialMesh);

  // Lower linen waist/hip stand section beneath blouse hem
  const lowerPts = [
    new THREE.Vector2(0.0, -0.32),
    new THREE.Vector2(0.29, -0.30),
    new THREE.Vector2(0.39, -0.14),
    new THREE.Vector2(0.375, 0.03),
    new THREE.Vector2(0.0, 0.03),
  ];
  const lowerGeo = new THREE.LatheGeometry(lowerPts, 44);
  lowerGeo.scale(1.0, 1.0, 0.63);
  const lowerMesh = new THREE.Mesh(lowerGeo, linenMat);
  lowerMesh.castShadow = true;
  lowerMesh.receiveShadow = true;
  group.add(lowerMesh);

  const waistPlate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.13, 0.055, 28),
    brassMat
  );
  waistPlate.position.y = -0.33;
  group.add(waistPlate);

  // Dark walnut stand pole
  const poleHeight = Math.abs(floorY) - 0.24;
  const poleMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.034, 0.046, poleHeight, 24),
    woodMat
  );
  poleMesh.position.y = -0.35 - poleHeight / 2;
  poleMesh.castShadow = true;
  group.add(poleMesh);

  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.046, 0.012, 12, 24),
    brassMat
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.y = -0.62;
  group.add(collar);

  // Weighted stepped pedestal base flush on showroom floor
  const basePts = [
    new THREE.Vector2(0.0, floorY),
    new THREE.Vector2(0.46, floorY),
    new THREE.Vector2(0.46, floorY + 0.028),
    new THREE.Vector2(0.41, floorY + 0.06),
    new THREE.Vector2(0.26, floorY + 0.09),
    new THREE.Vector2(0.13, floorY + 0.13),
    new THREE.Vector2(0.072, floorY + 0.185),
    new THREE.Vector2(0.0, floorY + 0.195),
  ];
  const baseMesh = new THREE.Mesh(new THREE.LatheGeometry(basePts, 48), woodMat);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  group.add(baseMesh);

  const baseRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.435, 0.009, 10, 48),
    brassMat
  );
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.y = floorY + 0.038;
  group.add(baseRing);

  return group;
}

function buildClosedLinenFormGeometry(): THREE.BufferGeometry {
  const radSegs = 64;
  const hSegs = 28;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let ih = 0; ih <= hSegs; ih++) {
    const v = ih / hSegs;
    const y = THREE.MathUtils.lerp(HEM_Y - 0.02, SHOULDER_Y + 0.01, v);

    for (let ir = 0; ir <= radSegs; ir++) {
      const theta = (ir / radSegs) * Math.PI * 2 - Math.PI;
      const p = torsoPoint360(theta, y, 0, 0.026);
      if (v > 0.9) {
        const taper = (v - 0.9) / 0.1;
        p.x *= THREE.MathUtils.lerp(1, 0.42, taper);
        p.z *= THREE.MathUtils.lerp(1, 0.72, taper);
      }
      positions.push(p.x, p.y, p.z);
      uvs.push(ir / radSegs, v);
    }
  }

  const stride = radSegs + 1;
  for (let ih = 0; ih < hSegs; ih++) {
    for (let ir = 0; ir < radSegs; ir++) {
      const a = ih * stride + ir;
      const b = (ih + 1) * stride + ir;
      const c = (ih + 1) * stride + (ir + 1);
      const d = ih * stride + (ir + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates braided 3D dori tie cord with hanging golden bell latkan tassels.
 */
function buildDoriAndTasselsGroup(
  anchor: THREE.Vector3,
  goldMat: THREE.Material,
  cordMat: THREE.Material,
  spanWidth = 0.21
): THREE.Group {
  const g = new THREE.Group();
  const left = new THREE.Vector3(-spanWidth, anchor.y, anchor.z + 0.028);
  const right = new THREE.Vector3(spanWidth, anchor.y, anchor.z + 0.028);
  const knotPos = new THREE.Vector3(0, anchor.y - 0.04, anchor.z - 0.022);

  g.add(
    new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([left, knotPos, right]),
        24,
        0.008,
        8,
        false
      ),
      cordMat
    )
  );
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.017, 12, 12), goldMat);
  knot.position.copy(knotPos);
  g.add(knot);

  [-1, 1].forEach((dir) => {
    const end = new THREE.Vector3(dir * 0.075, anchor.y - 0.28, anchor.z - 0.048);
    g.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3([
            knotPos,
            new THREE.Vector3(dir * 0.036, anchor.y - 0.13, anchor.z - 0.04),
            end,
          ]),
          18,
          0.006,
          8,
          false
        ),
        cordMat
      )
    );
    const bellPts = [
      new THREE.Vector2(0.0, 0.052),
      new THREE.Vector2(0.012, 0.042),
      new THREE.Vector2(0.035, 0.0),
      new THREE.Vector2(0.036, -0.008),
      new THREE.Vector2(0.01, -0.004),
      new THREE.Vector2(0.0, 0.0),
    ];
    const bell = new THREE.Mesh(new THREE.LatheGeometry(bellPts, 20), goldMat);
    bell.position.copy(end).add(new THREE.Vector3(0, -0.046, 0));
    bell.castShadow = true;
    g.add(bell);

    const drop = new THREE.Mesh(new THREE.SphereGeometry(0.01, 10, 10), goldMat);
    drop.position.copy(end).add(new THREE.Vector3(0, -0.062, 0));
    g.add(drop);
  });

  return g;
}

function buildInstancedBeadLine(
  points: THREE.Vector3[],
  count: number,
  radius: number,
  material: THREE.Material
): THREE.InstancedMesh {
  const geo = new THREE.SphereGeometry(radius, 8, 8);
  const mesh = new THREE.InstancedMesh(geo, material, count);
  const curve = new THREE.CatmullRomCurve3(points);
  const dummy = new THREE.Object3D();

  for (let i = 0; i < count; i++) {
    const p = curve.getPoint(i / Math.max(1, count - 1));
    dummy.position.copy(p);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  mesh.computeBoundingSphere();
  return mesh;
}

/**
 * Assembles the complete, connected, anatomically shaped 3D Indian saree blouse!
 */
export function buildCompleteBlouseGroup(
  config: BlouseDesignConfig,
  fabricMaterial: THREE.MeshPhysicalMaterial,
  liningMaterial: THREE.MeshStandardMaterial,
  trimMaterial: THREE.MeshStandardMaterial,
  borderBandMaterial: THREE.MeshStandardMaterial,
  sheerMaterial: THREE.MeshPhysicalMaterial,
  beadMaterial: THREE.MeshStandardMaterial,
  foldAmp: number,
  isBodyTranslucent: boolean
): THREE.Group {
  const group = new THREE.Group();
  group.name = 'customized_blouse';

  // 1. Unified Seamless 360° Torso Bodice (Front + Back + Sides as ONE continuous garment!)
  const bodiceGeo = buildUnifiedBodiceGeometry(config, foldAmp, 0);
  const bodiceMesh = new THREE.Mesh(bodiceGeo, fabricMaterial);
  bodiceMesh.castShadow = !isBodyTranslucent;
  bodiceMesh.receiveShadow = true;
  group.add(bodiceMesh);

  // Subtle cotton inner lining only for opaque fabrics (lets translucent Organza stay airy!)
  if (!isBodyTranslucent) {
    const liningGeo = buildUnifiedBodiceGeometry(config, foldAmp, 0.008, 64, 20);
    group.add(new THREE.Mesh(liningGeo, liningMaterial));
  }

  // 2. Two Connected Shoulder Caps + Stitched Shoulder Seams
  ([1, -1] as (1 | -1)[]).forEach((side) => {
    const { geo, seamPoints } = buildConnectedShoulderCap(side, foldAmp);
    const cap = new THREE.Mesh(geo, fabricMaterial);
    cap.castShadow = !isBodyTranslucent;
    cap.receiveShadow = true;
    group.add(cap);

    if (seamPoints.length > 2) {
      group.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(seamPoints), 16, 0.0055, 6, false),
          config.border !== 'none' ? trimMaterial : fabricMaterial
        )
      );
    }
  });

  // 3. Stitched Left & Right Side Seams (Waist hem -> Underarm)
  ([-Math.PI / 2, Math.PI / 2] as const).forEach((sideTheta) => {
    const sidePts: THREE.Vector3[] = [];
    for (let i = 0; i <= 14; i++) {
      const y = THREE.MathUtils.lerp(HEM_Y, ARMHOLE_CENTER_Y - 0.19, i / 14);
      sidePts.push(torsoPoint360(sideTheta, y, foldAmp, -0.003));
    }
    group.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sidePts), 16, 0.0055, 6, false),
        config.border !== 'none' ? trimMaterial : fabricMaterial
      )
    );
  });

  // 4. Two Sculpted Sleeves Seated Inside the Carved Armholes + Seam Piping
  const hasVisibleBorder =
    config.border !== 'none' ||
    config.sleeveDesign === 'zari-border' ||
    config.sleeveDesign === 'maggam';

  ([1, -1] as (1 | -1)[]).forEach((side) => {
    const { sleeveGeo, cuffRingPoints, cuffBandGeo, ruffleGeos, armscyePoints } =
      buildTailoredSleeve(side, config.sleeveDesign, foldAmp);

    const sleeveMesh = new THREE.Mesh(sleeveGeo, fabricMaterial);
    sleeveMesh.castShadow = !isBodyTranslucent;
    sleeveMesh.receiveShadow = true;
    group.add(sleeveMesh);

    // Subtle stitched armhole seam joining sleeve crown cleanly to bodice
    if (armscyePoints.length > 4) {
      group.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(
            new THREE.CatmullRomCurve3(armscyePoints, true),
            36,
            0.006,
            6,
            true
          ),
          fabricMaterial
        )
      );
    }

    if (cuffBandGeo && (hasVisibleBorder || config.sleeveDesign === 'puff' || config.sleeveDesign === 'bishop')) {
      const bandMesh = new THREE.Mesh(
        cuffBandGeo,
        hasVisibleBorder ? borderBandMaterial : fabricMaterial
      );
      bandMesh.castShadow = true;
      group.add(bandMesh);
    }

    ruffleGeos.forEach((rGeo) => {
      const rMesh = new THREE.Mesh(rGeo, fabricMaterial);
      rMesh.castShadow = !isBodyTranslucent;
      rMesh.receiveShadow = true;
      group.add(rMesh);
    });

    if (cuffRingPoints.length > 3) {
      const cuffCurve = new THREE.CatmullRomCurve3(cuffRingPoints, true);
      group.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(cuffCurve, 44, 0.0085, 8, true),
          config.border !== 'none' ? trimMaterial : fabricMaterial
        )
      );

      if (config.beads || config.maggamWork || config.sleeveDesign === 'maggam') {
        const closed = [...cuffRingPoints, cuffRingPoints[0]];
        group.add(
          buildInstancedBeadLine(
            closed,
            config.sleeveDesign === 'maggam' ? 40 : 28,
            config.sleeveDesign === 'maggam' ? 0.0125 : 0.0095,
            beadMaterial
          )
        );
      }
    }
  });

  // 5. Front & Back Neckline Piping + Beadwork
  const pipeMat = config.border !== 'none' ? trimMaterial : fabricMaterial;

  const frontNeckPts: THREE.Vector3[] = [];
  const backNeckPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 32; i++) {
    const absS = THREE.MathUtils.lerp(-NECK_EDGE_S, NECK_EDGE_S, i / 32);
    const fy = frontNecklineY(Math.abs(absS), config.frontDesign);
    frontNeckPts.push(torsoPoint360(Math.asin(absS), fy, foldAmp, -0.004));

    const by = backNecklineY(Math.abs(absS), config.backDesign);
    const bTheta = absS >= 0 ? Math.PI - Math.asin(absS) : -Math.PI - Math.asin(absS);
    backNeckPts.push(torsoPoint360(bTheta, by, foldAmp, -0.004));
  }

  group.add(
    new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(frontNeckPts), 48, 0.012, 8, false),
      pipeMat
    )
  );
  if (config.beads || config.maggamWork || config.zariWork) {
    group.add(buildInstancedBeadLine(frontNeckPts, 28, 0.01, beadMaterial));
  }

  group.add(
    new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(backNeckPts), 48, 0.012, 8, false),
      pipeMat
    )
  );
  if (config.beads || config.maggamWork || config.embroidery) {
    group.add(buildInstancedBeadLine(backNeckPts, 30, 0.0105, beadMaterial));
  }

  // 6. Full Waist Hem Finishing Border Band (360° closed ring)
  const hemPts: THREE.Vector3[] = [];
  for (let i = 0; i < 64; i++) {
    const theta = (i / 64) * Math.PI * 2 - Math.PI;
    hemPts.push(torsoPoint360(theta, HEM_Y, foldAmp, -0.004));
  }
  group.add(
    new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(hemPts, true),
        72,
        config.border !== 'none' ? 0.016 : 0.01,
        8,
        true
      ),
      pipeMat
    )
  );

  // 7. Special FRONT Garment Constructions
  if (config.frontDesign === 'princess-cut') {
    [-0.31, 0.31].forEach((u) => {
      const seamPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 16; i++) {
        const t = i / 16;
        const y = THREE.MathUtils.lerp(HEM_Y, SHOULDER_Y * 0.85, t);
        const uCurved = u * THREE.MathUtils.lerp(0.95, 1.48, t);
        seamPts.push(torsoPoint360(Math.asin(THREE.MathUtils.clamp(uCurved, -0.9, 0.9)), y, foldAmp, -0.005));
      }
      group.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(seamPts), 24, 0.006, 6, false),
          trimMaterial
        )
      );
    });
  }

  if (config.frontDesign === 'high-neck') {
    const collarPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 28; i++) {
      const t = i / 28;
      const a = THREE.MathUtils.lerp(-Math.PI * 0.36, Math.PI * 0.36, t);
      collarPts.push(new THREE.Vector3(Math.sin(a) * 0.195, SHOULDER_Y + 0.04, Math.cos(a) * 0.16));
    }
    group.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(collarPts), 32, 0.025, 10, false),
        config.border !== 'none' ? trimMaterial : fabricMaterial
      )
    );
  }

  if (config.frontDesign === 'collar-neck') {
    // Crisp folded Mandarin / shirt collar wrapping cleanly around the neck with subtle front V notch
    const collarBandPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 32; i++) {
      const a = THREE.MathUtils.lerp(-Math.PI * 0.88, Math.PI * 0.88, i / 32);
      collarBandPts.push(
        new THREE.Vector3(Math.sin(a) * 0.192, SHOULDER_Y + 0.022, Math.cos(a) * 0.165)
      );
    }
    group.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(collarBandPts), 36, 0.028, 10, false),
        fabricMaterial
      )
    );
    // Tiny antique brass front buttons down center placket
    for (let i = 0; i < 6; i++) {
      const by = THREE.MathUtils.lerp(HEM_Y + 0.09, 0.86, i / 5);
      const p = torsoPoint360(0, by, foldAmp, -0.008);
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 10), trimMaterial);
      btn.position.copy(p);
      group.add(btn);
    }
  }

  if (config.frontDesign === 'angrakha-front') {
    const { flapGeo, edgePts, tieAnchor } = buildAngrakhaWrapFlap(foldAmp);
    const flapMesh = new THREE.Mesh(flapGeo, fabricMaterial);
    flapMesh.castShadow = !isBodyTranslucent;
    flapMesh.receiveShadow = true;
    group.add(flapMesh);

    group.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edgePts), 32, 0.012, 8, false),
        trimMaterial
      )
    );
    // Side-waist Angrakha tie knot & tiny bell tassel
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 10), trimMaterial);
    knot.position.copy(tieAnchor);
    group.add(knot);

    const dropEnd = tieAnchor.clone().add(new THREE.Vector3(0.06, -0.18, 0.04));
    group.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3([tieAnchor, dropEnd]),
          10,
          0.006,
          6,
          false
        ),
        trimMaterial
      )
    );
    const bell = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.055, 14), trimMaterial);
    bell.position.copy(dropEnd).add(new THREE.Vector3(0, -0.026, 0));
    group.add(bell);
  }

  // 8. Special BACK Cutout Piping Frames, Buttons, Sheer Organza Panel & Dori
  const cutoutPerimeter = getBackCutoutPerimeter(config.backDesign, foldAmp);
  if (cutoutPerimeter.length > 6) {
    const closedLoop = new THREE.CatmullRomCurve3(cutoutPerimeter, true);
    group.add(
      new THREE.Mesh(new THREE.TubeGeometry(closedLoop, 56, 0.013, 8, true), pipeMat)
    );
    if (config.beads || config.maggamWork || config.embroidery || config.backDesign === 'floral-cutout') {
      group.add(
        buildInstancedBeadLine(
          [...cutoutPerimeter, cutoutPerimeter[0]],
          36,
          0.011,
          beadMaterial
        )
      );
    }
  }

  if (config.backDesign === 'keyhole-back') {
    const btnPos = torsoPoint360(Math.PI, 0.89, foldAmp, -0.01);
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 12), trimMaterial);
    btn.position.copy(btnPos);
    group.add(btn);
  }

  if (config.backDesign === 'button-back') {
    for (let i = 0; i < 8; i++) {
      const by = THREE.MathUtils.lerp(HEM_Y + 0.08, 0.88, i / 7);
      const p = torsoPoint360(Math.PI, by, foldAmp, -0.008);
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.016, 12, 12), trimMaterial);
      btn.position.copy(p);
      group.add(btn);
    }
  }

  if (config.backDesign === 'sheer-embroidered-back') {
    const sheerPatch = new THREE.Mesh(buildSheerBackPanel(foldAmp), sheerMaterial);
    group.add(sheerPatch);
  }

  if (config.dori || config.tassels || config.backDesign === 'dori-back') {
    const anchor = torsoPoint360(Math.PI, 0.82, foldAmp, -0.01);
    group.add(
      buildDoriAndTasselsGroup(
        anchor,
        trimMaterial,
        config.border !== 'none' ? trimMaterial : fabricMaterial
      )
    );
  }

  return group;
}
