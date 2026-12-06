import type { MathShape } from '../data/shapesData';

type Vec3 = [number, number, number];

interface Mesh {
  verts: Vec3[];
  faces: number[][];
}

function rotatePoint(p: Vec3, ax: number, ay: number): Vec3 {
  const cosX = Math.cos(ax);
  const sinX = Math.sin(ax);
  const y1 = p[1] * cosX - p[2] * sinX;
  const z1 = p[1] * sinX + p[2] * cosX;

  const cosY = Math.cos(ay);
  const sinY = Math.sin(ay);
  const x2 = p[0] * cosY + z1 * sinY;
  const z2 = -p[0] * sinY + z1 * cosY;
  return [x2, y1, z2];
}

function makeExtrudedPolygon(points2D: [number, number][], depth = 0.22): Mesh {
  const n = points2D.length;
  const verts: Vec3[] = [];
  const faces: number[][] = [];
  const hz = depth / 2;
  for (let i = 0; i < n; i++) verts.push([points2D[i][0], points2D[i][1], hz]);
  for (let i = 0; i < n; i++) verts.push([points2D[i][0], points2D[i][1], -hz]);

  const front: number[] = [];
  const back: number[] = [];
  for (let i = 0; i < n; i++) {
    front.push(i);
    back.push(n + (n - 1 - i));
  }
  faces.push(front, back);

  for (let i = 0; i < n; i++) {
    const next = (i + 1) % n;
    faces.push([i, next, n + next, n + i]);
  }
  return { verts, faces };
}

function regularPoly2D(
  sides: number,
  rx = 1,
  ry = 1,
  offsetAngle = -Math.PI / 2,
): [number, number][] {
  const pts: [number, number][] = [];
  for (let i = 0; i < sides; i++) {
    const a = offsetAngle + (i * 2 * Math.PI) / sides;
    pts.push([Math.cos(a) * rx, Math.sin(a) * ry]);
  }
  return pts;
}

export function buildShapeMesh(id: string): Mesh {
  switch (id) {
    // ----- 2D SHAPES (3D Interactive Extruded Models) -----
    case 'circle':
      return makeExtrudedPolygon(regularPoly2D(32, 1.05, 1.05), 0.22);
    case 'oval':
      return makeExtrudedPolygon(regularPoly2D(32, 1.25, 0.78), 0.22);
    case 'square':
      return makeExtrudedPolygon(
        [
          [-0.9, -0.9],
          [0.9, -0.9],
          [0.9, 0.9],
          [-0.9, 0.9],
        ],
        0.22,
      );
    case 'rectangle':
      return makeExtrudedPolygon(
        [
          [-1.2, -0.72],
          [1.2, -0.72],
          [1.2, 0.72],
          [-1.2, 0.72],
        ],
        0.22,
      );
    case 'triangle':
      return makeExtrudedPolygon(
        [
          [0, -1.05],
          [1.0, 0.85],
          [-1.0, 0.85],
        ],
        0.22,
      );
    case 'pentagon':
      return makeExtrudedPolygon(regularPoly2D(5, 1.02, 1.02), 0.22);
    case 'hexagon':
      return makeExtrudedPolygon(regularPoly2D(6, 1.05, 1.05, 0), 0.22);
    case 'heptagon':
      return makeExtrudedPolygon(regularPoly2D(7, 1.02, 1.02), 0.22);
    case 'octagon':
      return makeExtrudedPolygon(
        regularPoly2D(8, 1.04, 1.04, Math.PI / 8),
        0.22,
      );
    case 'rhombus':
      return makeExtrudedPolygon(
        [
          [0, -1.05],
          [1.1, 0],
          [0, 1.05],
          [-1.1, 0],
        ],
        0.22,
      );
    case 'parallelogram':
      return makeExtrudedPolygon(
        [
          [-0.75, -0.68],
          [1.15, -0.68],
          [0.75, 0.68],
          [-1.15, 0.68],
        ],
        0.22,
      );
    case 'trapezium':
      return makeExtrudedPolygon(
        [
          [-0.65, -0.7],
          [0.65, -0.7],
          [1.15, 0.7],
          [-1.15, 0.7],
        ],
        0.22,
      );
    case 'kite':
      return makeExtrudedPolygon(
        [
          [0, -1.15],
          [0.82, -0.2],
          [0, 1.15],
          [-0.82, -0.2],
        ],
        0.22,
      );
    case 'diamond':
      return makeExtrudedPolygon(
        [
          [0, -1.18],
          [0.85, 0],
          [0, 1.18],
          [-0.85, 0],
        ],
        0.22,
      );
    case 'star': {
      const pts: [number, number][] = [];
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 1.15 : 0.48;
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        pts.push([Math.cos(a) * r, Math.sin(a) * r]);
      }
      return makeExtrudedPolygon(pts, 0.22);
    }

    // ----- 3D SHAPES -----
    case 'cube':
      return makeExtrudedPolygon(
        [
          [-0.82, -0.82],
          [0.82, -0.82],
          [0.82, 0.82],
          [-0.82, 0.82],
        ],
        1.64,
      );
    case 'cuboid':
      return makeExtrudedPolygon(
        [
          [-1.12, -0.68],
          [1.12, -0.68],
          [1.12, 0.68],
          [-1.12, 0.68],
        ],
        1.15,
      );
    case 'triangular-prism':
      return makeExtrudedPolygon(
        [
          [0, -0.9],
          [0.92, 0.72],
          [-0.92, 0.72],
        ],
        1.55,
      );
    case 'hexagonal-prism':
      return makeExtrudedPolygon(regularPoly2D(6, 0.9, 0.9, 0), 1.45);
    case 'cylinder': {
      const seg = 24;
      const verts: Vec3[] = [];
      const faces: number[][] = [];
      const r = 0.82;
      const h = 0.95;
      for (let i = 0; i < seg; i++) {
        const a = (i * 2 * Math.PI) / seg;
        verts.push([Math.cos(a) * r, -h, Math.sin(a) * r]);
      }
      for (let i = 0; i < seg; i++) {
        const a = (i * 2 * Math.PI) / seg;
        verts.push([Math.cos(a) * r, h, Math.sin(a) * r]);
      }
      const top: number[] = [];
      const bot: number[] = [];
      for (let i = 0; i < seg; i++) {
        top.push(seg - 1 - i);
        bot.push(seg + i);
        const next = (i + 1) % seg;
        faces.push([i, next, seg + next, seg + i]);
      }
      faces.push(top, bot);
      return { verts, faces };
    }
    case 'cone': {
      const seg = 24;
      const verts: Vec3[] = [[0, -1.05, 0]];
      const faces: number[][] = [];
      const r = 0.92;
      const y = 0.9;
      for (let i = 0; i < seg; i++) {
        const a = (i * 2 * Math.PI) / seg;
        verts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
      }
      const base: number[] = [];
      for (let i = 0; i < seg; i++) {
        const cur = i + 1;
        const nxt = ((i + 1) % seg) + 1;
        faces.push([0, cur, nxt]);
        base.push(cur);
      }
      faces.push(base);
      return { verts, faces };
    }
    case 'square-pyramid':
      return {
        verts: [
          [0, -1.02, 0],
          [-0.92, 0.82, 0.92],
          [0.92, 0.82, 0.92],
          [0.92, 0.82, -0.92],
          [-0.92, 0.82, -0.92],
        ],
        faces: [
          [0, 1, 2],
          [0, 2, 3],
          [0, 3, 4],
          [0, 4, 1],
          [1, 4, 3, 2],
        ],
      };
    case 'triangular-pyramid':
      return {
        verts: [
          [0, -1.0, 0],
          [0, 0.82, 1.05],
          [0.92, 0.82, -0.58],
          [-0.92, 0.82, -0.58],
        ],
        faces: [
          [0, 1, 2],
          [0, 2, 3],
          [0, 3, 1],
          [1, 3, 2],
        ],
      };
    case 'sphere': {
      const lat = 12;
      const lon = 18;
      const verts: Vec3[] = [];
      const faces: number[][] = [];
      const r = 1.04;
      for (let i = 0; i <= lat; i++) {
        const theta = (i * Math.PI) / lat;
        for (let j = 0; j < lon; j++) {
          const phi = (j * 2 * Math.PI) / lon;
          verts.push([
            r * Math.sin(theta) * Math.cos(phi),
            -r * Math.cos(theta),
            r * Math.sin(theta) * Math.sin(phi),
          ]);
        }
      }
      for (let i = 0; i < lat; i++) {
        for (let j = 0; j < lon; j++) {
          const jNext = (j + 1) % lon;
          faces.push([
            i * lon + j,
            i * lon + jNext,
            (i + 1) * lon + jNext,
            (i + 1) * lon + j,
          ]);
        }
      }
      return { verts, faces };
    }
    case 'hemisphere': {
      const lat = 8;
      const lon = 18;
      const verts: Vec3[] = [];
      const faces: number[][] = [];
      const r = 1.05;
      for (let i = 0; i <= lat; i++) {
        const theta = (i * (Math.PI / 2)) / lat;
        for (let j = 0; j < lon; j++) {
          const phi = (j * 2 * Math.PI) / lon;
          verts.push([
            r * Math.sin(theta) * Math.cos(phi),
            0.38 - r * Math.cos(theta),
            r * Math.sin(theta) * Math.sin(phi),
          ]);
        }
      }
      for (let i = 0; i < lat; i++) {
        for (let j = 0; j < lon; j++) {
          const jNext = (j + 1) % lon;
          faces.push([
            i * lon + j,
            i * lon + jNext,
            (i + 1) * lon + jNext,
            (i + 1) * lon + j,
          ]);
        }
      }
      const rim: number[] = [];
      for (let j = 0; j < lon; j++) rim.push(lat * lon + j);
      faces.push(rim);
      return { verts, faces };
    }
    case 'torus': {
      const maj = 20;
      const min = 12;
      const R = 0.78;
      const r = 0.32;
      const verts: Vec3[] = [];
      const faces: number[][] = [];
      for (let i = 0; i < maj; i++) {
        const u = (i * 2 * Math.PI) / maj;
        for (let j = 0; j < min; j++) {
          const v = (j * 2 * Math.PI) / min;
          verts.push([
            (R + r * Math.cos(v)) * Math.cos(u),
            r * Math.sin(v),
            (R + r * Math.cos(v)) * Math.sin(u),
          ]);
        }
      }
      for (let i = 0; i < maj; i++) {
        const iNext = (i + 1) % maj;
        for (let j = 0; j < min; j++) {
          const jNext = (j + 1) % min;
          faces.push([
            i * min + j,
            iNext * min + j,
            iNext * min + jNext,
            i * min + jNext,
          ]);
        }
      }
      return { verts, faces };
    }
    default:
      return makeExtrudedPolygon(
        [
          [-0.8, -0.8],
          [0.8, -0.8],
          [0.8, 0.8],
          [-0.8, 0.8],
        ],
        1.6,
      );
  }
}

export function attachInteractive3DCanvas(
  canvas: HTMLCanvasElement,
  shape: MathShape,
): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const mesh = buildShapeMesh(shape.id);
  const isSmoothSolid = [
    'sphere',
    'hemisphere',
    'torus',
    'cylinder',
    'cone',
    'circle',
    'oval',
  ].includes(shape.id);

  let angleX = shape.type === '2D' ? 0.35 : 0.45;
  let angleY = -0.5;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let animId = 0;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const onDown = (e: MouseEvent | TouchEvent) => {
    dragging = true;
    const pt = 'touches' in e ? e.touches[0] : e;
    lastX = pt.clientX;
    lastY = pt.clientY;
  };

  const onMove = (e: MouseEvent | TouchEvent) => {
    if (!dragging) return;
    if ('touches' in e) e.preventDefault();
    const pt = 'touches' in e ? e.touches[0] : e;
    const dx = pt.clientX - lastX;
    const dy = pt.clientY - lastY;
    angleY += dx * 0.012;
    angleX += dy * 0.012;
    lastX = pt.clientX;
    lastY = pt.clientY;
  };

  const onUp = () => {
    dragging = false;
  };

  canvas.addEventListener('mousedown', onDown);
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onUp);
  canvas.addEventListener('touchstart', onDown, { passive: true });
  canvas.addEventListener('touchmove', onMove, { passive: false });
  window.addEventListener('touchend', onUp);

  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2;
  const scale = 86;
  const cameraDist = 4.2;

  const renderFrame = () => {
    if (!dragging && !prefersReducedMotion) {
      angleY += 0.014;
    }

    ctx.clearRect(0, 0, w, h);

    const transformed = mesh.verts.map((v) => rotatePoint(v, angleX, angleY));
    const projected = transformed.map(([x, y, z]) => {
      const factor = cameraDist / (cameraDist - z);
      return [cx + x * scale * factor, cy + y * scale * factor, z] as const;
    });

    const facesWithDepth = mesh.faces.map((faceIdx) => {
      let avgZ = 0;
      for (const idx of faceIdx) avgZ += transformed[idx][2];
      avgZ /= faceIdx.length;

      const p0 = transformed[faceIdx[0]];
      const p1 = transformed[faceIdx[1]];
      const p2 = transformed[faceIdx[2]];
      const ux = p1[0] - p0[0];
      const uy = p1[1] - p0[1];
      const uz = p1[2] - p0[2];
      const vx = p2[0] - p0[0];
      const vy = p2[1] - p0[1];
      const vz = p2[2] - p0[2];
      const nx = uy * vz - uz * vy;
      const ny = uz * vx - ux * vz;
      const nz = ux * vy - uy * vx;
      const len = Math.hypot(nx, ny, nz) || 1;
      const light = Math.max(
        0.18,
        Math.min(1, ((-nx * 0.4 - ny * 0.55 + nz * 0.72) / len + 1) * 0.52),
      );

      return { faceIdx, avgZ, light };
    });

    facesWithDepth.sort((a, b) => a.avgZ - b.avgZ);

    for (const item of facesWithDepth) {
      const pts = item.faceIdx.map((idx) => projected[idx]);
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();

      const r = Math.round(70 + item.light * 115);
      const g = Math.round(18 + item.light * 48);
      const b = Math.round(165 + item.light * 90);
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.86)`;
      ctx.fill();

      ctx.strokeStyle = isSmoothSolid
        ? 'rgba(213, 197, 245, 0.35)'
        : 'rgba(255, 217, 92, 0.78)';
      ctx.lineWidth = isSmoothSolid ? 0.9 : 1.7;
      ctx.stroke();
    }

    animId = requestAnimationFrame(renderFrame);
  };

  renderFrame();

  return () => {
    cancelAnimationFrame(animId);
    canvas.removeEventListener('mousedown', onDown);
    window.removeEventListener('mousemove', onMove);
    window.removeEventListener('mouseup', onUp);
    canvas.removeEventListener('touchstart', onDown);
    canvas.removeEventListener('touchmove', onMove);
    window.removeEventListener('touchend', onUp);
  };
}
