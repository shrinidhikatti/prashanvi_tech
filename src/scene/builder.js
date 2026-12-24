import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Three shared materials. Colour lives on the vertices, so a whole room
// collapses into at most three draw calls.
export const materials = {
  clay: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 }),
  metal: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.65 }),
  glow: new THREE.MeshBasicMaterial({ vertexColors: true }),
};

const matrix = new THREE.Matrix4();
const quat = new THREE.Quaternion();
const euler = new THREE.Euler();
const one = new THREE.Vector3(1, 1, 1);

export class Builder {
  parts = { clay: [], metal: [], glow: [] };

  add(geometry, color, x, y, z, { rx = 0, ry = 0, rz = 0, m = 'clay', k = 1 } = {}) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    g.deleteAttribute('uv');
    g.applyMatrix4(matrix.compose(new THREE.Vector3(x, y, z), quat.setFromEuler(euler.set(rx, ry, rz)), one));
    const c = new THREE.Color(color).multiplyScalar(k);
    const n = g.attributes.position.count;
    const colors = new Float32Array(n * 3);
    for (let i = 0; i < n * 3; i += 3) { colors[i] = c.r; colors[i + 1] = c.g; colors[i + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.parts[m].push(g);
    return this;
  }

  // y is always the underside, so things sit on floors without arithmetic
  box(w, h, d, color, x, y, z, o) {
    return this.add(new THREE.BoxGeometry(w, h, d), color, x, y + h / 2, z, o);
  }
  rbox(w, h, d, color, x, y, z, o = {}) {
    const r = Math.min(o.r ?? 0.06, w / 2.01, h / 2.01, d / 2.01);
    return this.add(new RoundedBoxGeometry(w, h, d, 2, r), color, x, y + h / 2, z, o);
  }
  cyl(rt, rb, h, color, x, y, z, o = {}) {
    return this.add(new THREE.CylinderGeometry(rt, rb, h, o.s ?? 20), color, x, y + h / 2, z, o);
  }
  sph(r, color, x, y, z, o = {}) {
    return this.add(new THREE.SphereGeometry(r, o.s ?? 12, o.s ?? 10), color, x, y, z, o);
  }
  tor(r, t, color, x, y, z, o = {}) {
    return this.add(new THREE.TorusGeometry(r, t, 8, o.s ?? 24, o.arc ?? Math.PI * 2), color, x, y, z, o);
  }
  // A cable, garland or pipe through points
  tube(points, r, color, o = {}) {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    return this.add(new THREE.TubeGeometry(curve, o.s ?? 20, r, 6), color, 0, 0, 0, o);
  }
  // Every screen that runs our software is the same orange
  screen(w, h, x, y, z, ry = 0) {
    this.rbox(w + 0.1, h + 0.1, 0.07, '#22262b', x, y - 0.05, z, { ry, r: 0.03 });
    const fx = Math.sin(ry) * 0.045;
    const fz = Math.cos(ry) * 0.045;
    this.box(w, h, 0.02, '#ff5722', x + fx, y, z + fz, { ry, m: 'glow', k: 1.2 });
    for (let i = 0; i < 3; i++) {
      const lw = w * [0.62, 0.42, 0.54][i];
      const off = -w * 0.4 + lw / 2;
      this.box(lw, h * 0.09, 0.01, '#fff0e6', x + fx * 1.4 + Math.cos(ry) * off, y + h * (0.68 - i * 0.22), z + fz * 1.4 - Math.sin(ry) * off, { ry, m: 'glow', k: 1.15 });
    }
    return this;
  }
  person(x, z, { ry = 0, top = '#40626b', legs = '#2f3640', skin = '#8d5a3c', y = 0, sit = false, hair = '#1d1715', hat } = {}) {
    const s = Math.sin(ry);
    const c = Math.cos(ry);
    const at = (lx, lz) => [x + c * lx + s * lz, z - s * lx + c * lz];
    const hip = sit ? 0.5 : 0.82;
    for (const side of [-0.1, 0.1]) {
      if (sit) {
        const [tx, tz] = at(side, 0.2);
        this.box(0.16, 0.16, 0.5, legs, tx, y + 0.44, tz, { ry });
        const [kx, kz] = at(side, 0.42);
        this.box(0.14, 0.48, 0.14, legs, kx, y, kz, { ry });
      } else {
        const [lx, lz] = at(side, 0);
        this.cyl(0.095, 0.075, 0.84, legs, lx, y, lz, { s: 8 });
      }
      const [ax, az] = at(side * 2.55, 0.03);
      this.cyl(0.06, 0.05, 0.56, top, ax, y + hip + 0.04, az, { s: 8 });
      this.sph(0.06, skin, ax, y + hip + 0.02, az, { s: 7 });
    }
    this.cyl(0.21, 0.17, 0.6, top, x, y + hip, z, { s: 12 });
    this.sph(0.2, top, x, y + hip + 0.58, z, { s: 10 });
    this.sph(0.145, skin, x, y + hip + 0.88, z);
    const [hx, hz] = at(0, -0.03);
    this.sph(0.152, hat ?? hair, hx, y + hip + 0.93, hz);
    return this;
  }
  plant(x, z, h = 1.2, pot = '#b0583a', leaf = '#4d7a4a', y = 0) {
    this.cyl(0.24, 0.17, 0.42, pot, x, y, z, { s: 14 });
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4;
      const r = 0.1 + (i % 3) * 0.09;
      this.add(new THREE.ConeGeometry(0.11, h * (0.5 + (i % 4) * 0.13), 5), leaf, x + Math.cos(a) * r, y + 0.4 + h * 0.3, z + Math.sin(a) * r, { rx: Math.sin(a) * 0.4, rz: -Math.cos(a) * 0.4 });
    }
    return this;
  }

  build() {
    const group = new THREE.Group();
    for (const [name, list] of Object.entries(this.parts)) {
      if (!list.length) continue;
      const mesh = new THREE.Mesh(mergeGeometries(list), materials[name]);
      list.forEach((g) => g.dispose());
      mesh.castShadow = name !== 'glow';
      mesh.receiveShadow = name !== 'glow';
      group.add(mesh);
    }
    this.parts = { clay: [], metal: [], glow: [] };
    return group;
  }
}

export function seeded(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}
