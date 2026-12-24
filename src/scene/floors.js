import * as THREE from 'three';
import { Builder, seeded } from './builder.js';

const CONCRETE = '#cfcabf';
const CONCRETE_DARK = '#a9a59b';

// Shell of a room: slab, two solid walls, ceiling, front columns.
// Front (+z) and right (+x) stay open so the camera can see in.
function shell(b, { w, d, h, wall, side = wall, floor, roof = true }) {
  b.rbox(w + 0.8, 0.6, d + 0.8, CONCRETE, 0, -0.6, 0, { r: 0.05 });
  b.box(w, 0.04, d, floor, 0, 0, 0);
  b.box(w, h, 0.3, wall, 0, 0, -d / 2 + 0.15);
  b.box(0.3, h, d, side, -w / 2 + 0.15, 0, 0);
  b.box(w - 0.3, 0.18, 0.06, CONCRETE_DARK, 0.15, 0.04, -d / 2 + 0.33);
  if (!roof) return;
  b.rbox(w + 0.8, 0.45, d + 0.8, CONCRETE, 0, h, 0, { r: 0.05 });
  for (const x of [-w / 2 + 0.3, w / 2 - 0.3]) b.rbox(0.5, h, 0.5, CONCRETE, x, 0, d / 2 - 0.3, { r: 0.04 });
  b.rbox(0.5, h, 0.5, CONCRETE, w / 2 - 0.3, 0, -d / 2 + 0.3, { r: 0.04 });
}

function pendant(b, x, y, z, drop, color = '#2b2f33', r = 0.3) {
  b.cyl(0.015, 0.015, drop, '#222', x, y - drop, z, { s: 5 });
  b.cyl(0.07, r, 0.24, color, x, y - drop - 0.2, z, { s: 18 });
  b.sph(r * 0.45, '#ffe2ae', x, y - drop - 0.2, z, { m: 'glow', k: 2.2 });
}

const mover = (group, b, tick) => {
  const g = b.build();
  group.add(g);
  g.userData.tick = tick;
  return g;
};

function walker(group, path, opts, speed = 0.8) {
  const b = new Builder();
  b.person(0, 0, opts);
  const [ax, az, bx, bz] = path;
  const len = Math.hypot(bx - ax, bz - az);
  mover(group, b, (t, g) => {
    // Walk, pause, walk back
    const leg = len / speed;
    const cycle = (leg + 2.5) * 2;
    const u = (t + ax * 3.1 + 40) % cycle;
    const back = u > cycle / 2;
    const v = Math.min((back ? u - cycle / 2 : u) / leg, 1);
    const k = back ? 1 - v : v;
    const moving = v < 1;
    g.position.set(ax + (bx - ax) * k, moving ? Math.abs(Math.sin(t * 7)) * 0.035 : 0, az + (bz - az) * k);
    g.rotation.y = Math.atan2(back ? ax - bx : bx - ax, back ? az - bz : bz - az);
  });
}

/* ---------- Foundry ---------- */
function foundry() {
  const w = 20, d = 11, h = 6;
  const b = new Builder();
  shell(b, { w, d, h, wall: '#9c5440', side: '#874535', floor: '#6f6a64' });

  // Tall industrial windows
  for (const x of [-7, -3.4, 3.6, 7.2]) {
    b.box(2.3, 2.9, 0.1, '#33393d', x, 2.2, -d / 2 + 0.32);
    b.box(2.1, 2.7, 0.1, '#d5e8ef', x, 2.3, -d / 2 + 0.34, { m: 'glow', k: 0.85 });
    for (const dx of [-0.52, 0, 0.52]) b.box(0.07, 2.7, 0.08, '#33393d', x + dx, 2.3, -d / 2 + 0.4);
    for (const dy of [0.9, 1.8]) b.box(2.1, 0.07, 0.08, '#33393d', x, 2.3 + dy, -d / 2 + 0.4);
  }
  // Roof trusses
  for (const x of [-6.4, 0, 6.4]) {
    b.box(0.16, 0.16, d - 0.6, '#39424a', x, h - 0.2, 0);
    b.box(0.12, 0.12, d - 0.6, '#39424a', x, h - 0.9, 0);
    for (let i = 0; i < 8; i++) b.box(0.07, 0.95, 0.07, '#39424a', x, h - 0.98, -4.4 + i * 1.25, { rx: i % 2 ? 0.75 : -0.75 });
  }

  // Induction furnace on its platform
  b.rbox(4.6, 1, 3.6, '#4c5157', -6.6, 0, -3.1, { r: 0.05 });
  for (let i = 0; i < 4; i++) b.box(1, 0.25 * (i + 1), 0.34, '#5d636a', -3.75 + i * -0.01, 0, -1.1 - i * 0.34);
  b.cyl(1.25, 1.35, 1.9, '#39424a', -6.8, 1, -3.1, { m: 'metal', s: 32 });
  b.tor(1.26, 0.1, '#5c6670', -6.8, 1.6, -3.1, { rx: Math.PI / 2, m: 'metal', s: 32 });
  b.tor(1.2, 0.14, '#59626b', -6.8, 2.9, -3.1, { rx: Math.PI / 2, m: 'metal', s: 32 });
  b.cyl(1.08, 1.08, 0.05, '#ffa62e', -6.8, 2.86, -3.1, { m: 'glow', k: 2.6, s: 32 });
  b.cyl(0.5, 1.15, 0.8, '#4b545c', -6.8, 4.3, -3.1, { s: 24 });
  b.cyl(0.5, 0.5, 1, '#4b545c', -6.8, 5.05, -3.1, { s: 20 });
  b.box(0.06, 0.9, 3.4, '#e6b422', -4.36, 1, -3.1);

  // Crane rails
  for (const z of [-1.4, 0.4]) b.box(w - 1.4, 0.24, 0.16, '#e0a526', 0.2, 4.75, z);

  // Moulding line: two rows of flasks on a conveyor
  b.box(9.4, 0.36, 2.5, '#3a4045', 1.2, 0, 0.9);
  for (let i = 0; i < 19; i++) b.cyl(0.09, 0.09, 2.4, '#7c858c', -3.2 + i * 0.49, 0.34, -0.3, { rx: Math.PI / 2, m: 'metal', s: 8 });
  for (let i = 0; i < 5; i++) {
    for (const z of [0.35, 1.5]) {
      const x = -2.6 + i * 1.85;
      b.rbox(1.35, 0.72, 0.9, '#8a6a4c', x, 0.52, z, { r: 0.04 });
      b.box(1.43, 0.1, 0.98, '#565d63', x, 0.84, z, { m: 'metal' });
      b.cyl(0.17, 0.17, 0.05, i < 2 ? '#ffa62e' : i < 4 ? '#e8500f' : '#7a2a12', x, 1.22, z, { m: 'glow', k: i < 2 ? 2.4 : i < 4 ? 1.1 : 0.6 });
    }
  }

  // Finished castings on pallets
  const pallet = (x, z) => {
    for (const dx of [-0.6, 0, 0.6]) b.box(0.14, 0.14, 1.5, '#a07a4e', x + dx, 0, z);
    for (let i = 0; i < 5; i++) b.box(1.6, 0.05, 0.22, '#b88d5b', x, 0.14, z - 0.62 + i * 0.31);
  };
  pallet(8, 3.2); pallet(8, 1.1); pallet(5.7, 3.7);
  for (const [px, pz] of [[7.6, 2.8], [8.4, 2.8], [7.6, 3.6], [8.4, 3.6]]) {
    for (let i = 0; i < 3; i++) {
      b.cyl(0.34, 0.34, 0.13, '#5f676e', px, 0.2 + i * 0.27, pz, { m: 'metal' });
      b.cyl(0.18, 0.18, 0.14, '#767f86', px, 0.33 + i * 0.27, pz, { m: 'metal' });
    }
  }
  for (const [px, pz, py] of [[7.7, 0.8, 0], [8.3, 1.4, 0], [8, 1.1, 0.34]]) b.tor(0.42, 0.16, '#6a7279', px, 0.36 + py, pz, { rx: Math.PI / 2, m: 'metal' });
  for (let i = 0; i < 3; i++) b.cyl(0.2, 0.2, 1.3, '#737c83', 5.25 + i * 0.44, 0.2, 3.05, { rx: 0, m: 'metal', s: 14 });

  // Tool rack, sand heap, extinguisher
  b.add(new THREE.ConeGeometry(1.3, 1.1, 22), '#a5845d', 0.2, 0.55, -4.1);
  b.box(2.6, 2, 0.5, '#46606b', 4.6, 0, -4.8);
  for (let i = 0; i < 3; i++) b.box(2.4, 0.05, 0.56, '#2d3f47', 4.6, 0.5 + i * 0.55, -4.78);
  b.cyl(0.12, 0.12, 0.5, '#c22a1d', 9.2, 0.8, -4.9, { s: 12 });

  // Quality desk: the software
  b.rbox(2.3, 0.09, 0.95, '#d9d2c3', 8, 0.88, -2.6);
  for (const dx of [-1, 1]) b.box(0.09, 0.88, 0.8, '#3c444a', 8 + dx, 0, -2.6);
  b.screen(1.25, 0.78, 7.8, 1.15, -2.7, 0.2);
  b.screen(1.9, 1.15, -0.2, 2.2, -d / 2 + 0.45);
  b.person(8, -3.4, { ry: 0.1, top: '#e2e0d6', hat: '#f2f0e8' });

  b.person(-4.6, 0.8, { ry: 0.9, top: '#4d5a63', hat: '#f0b51f' });
  b.person(3.4, 2.7, { ry: Math.PI, top: '#33566b', hat: '#f0b51f' });
  b.person(-7.9, 1.6, { ry: 0.6, top: '#55483b', hat: '#f0b51f' });
  for (const x of [-3.2, 3.2, 7.6]) pendant(b, x, h, 2.6, 0.7, '#2e4a44', 0.42);
  const group = b.build();

  // Ladle on the crane: travels, tilts, pours
  const crane = new THREE.Group();
  const trolley = new Builder();
  trolley.rbox(1.5, 0.4, 2.3, '#e0a526', 0, 4.95, -0.5);
  trolley.cyl(0.04, 0.04, 1.6, '#333', -0.5, 3.4, -0.1, { s: 6 }).cyl(0.04, 0.04, 1.6, '#333', 0.5, 3.4, -0.1, { s: 6 });
  trolley.box(1.7, 0.14, 0.18, '#59626b', 0, 3.34, -0.1).box(0.1, 1.1, 0.16, '#59626b', -0.8, 2.3, -0.1).box(0.1, 1.1, 0.16, '#59626b', 0.8, 2.3, -0.1);
  crane.add(trolley.build());
  const pot = new Builder();
  pot.cyl(0.72, 0.55, 1.05, '#434b52', 0, -0.62, 0, { m: 'metal', s: 28 });
  pot.tor(0.72, 0.07, '#656f77', 0, 0.43, 0, { rx: Math.PI / 2, m: 'metal', s: 28 });
  pot.cyl(0.64, 0.64, 0.04, '#ffa62e', 0, 0.38, 0, { m: 'glow', k: 2.8, s: 28 });
  pot.box(0.34, 0.1, 0.34, '#434b52', 0, 0.38, 0.74);
  const ladle = pot.build();
  ladle.position.set(0, 2.45, -0.1);
  crane.add(ladle);
  const pour = new Builder();
  pour.cyl(0.055, 0.04, 1, '#ffb040', 0, -1, 0, { m: 'glow', k: 3, s: 8 });
  const stream = pour.build();
  crane.add(stream);
  group.add(crane);

  const N = 70;
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
  const sparks = new THREE.Points(sparkGeo, new THREE.PointsMaterial({ color: new THREE.Color('#ffb347').multiplyScalar(3), size: 0.07, transparent: true }));
  sparks.frustumCulled = false;
  group.add(sparks);
  const rnd = seeded(7);
  const seeds = Array.from({ length: N }, () => [rnd() * 6.28, 0.5 + rnd() * 1.6, 1 + rnd() * 2.2, rnd()]);

  crane.userData.tick = (t) => {
    const cycle = 7;
    const n = Math.floor(t / cycle);
    const u = (t % cycle) / cycle;
    const stops = [-2.6, -0.75];
    const from = stops[(n + 1) % 2], to = stops[n % 2];
    const move = THREE.MathUtils.smoothstep(u, 0, 0.28);
    crane.position.x = from + (to - from) * move;
    const tilt = THREE.MathUtils.smoothstep(u, 0.3, 0.45) * (1 - THREE.MathUtils.smoothstep(u, 0.8, 0.95));
    ladle.rotation.x = tilt * 0.72;
    const flow = THREE.MathUtils.smoothstep(tilt, 0.75, 1);
    stream.visible = sparks.visible = flow > 0.02;
    stream.position.set(0, 2.26, 0.35);
    stream.scale.set(flow, 1.02, flow);
    const pos = sparkGeo.attributes.position;
    seeds.forEach(([a, r, v, o], i) => {
      const l = (t * 1.3 + o) % 1;
      pos.setXYZ(i, crane.position.x + Math.cos(a) * r * l, 1.25 + v * l - 3.4 * l * l, 0.35 + Math.sin(a) * r * l);
    });
    pos.needsUpdate = true;
  };
  walker(group, [2, 4.4, -8, 4.4], { top: '#7a4a35', hat: '#f0b51f' });
  return { group, w, d, h, lamp: [0, 4.2, 1.6], lampColor: '#ffb27a', heat: true };
}

/* ---------- Shop ---------- */
function shop() {
  const w = 14, d = 9, h = 4;
  const b = new Builder();
  const rnd = seeded(42);
  shell(b, { w, d, h, wall: '#2f7d74', side: '#27695f', floor: '#d6c6a4' });
  for (let x = -6; x < 7; x += 1) b.box(0.03, 0.01, d - 0.4, '#bda981', x, 0.04, 0);

  const goods = ['#e2562f', '#f0b93a', '#efe6d2', '#c2352b', '#3c78a8', '#87a83b', '#e88f35', '#7b3f6b', '#f6d987'];
  const pick = () => goods[Math.floor(rnd() * goods.length)];
  // Back wall shelving, packed
  for (const [sx, sw] of [[-3.55, 5.6], [2.6, 5.6]]) {
    b.box(sw, 3.3, 0.06, '#7b5535', sx, 0.1, -4.1);
    for (const dx of [-sw / 2, 0, sw / 2]) b.box(0.08, 3.4, 0.62, '#8f653f', sx + dx, 0, -3.85);
    for (let r = 0; r < 5; r++) {
      const y = 0.16 + r * 0.66;
      b.box(sw, 0.06, 0.62, '#a87849', sx, y, -3.85);
      let x = sx - sw / 2 + 0.14;
      while (x < sx + sw / 2 - 0.3) {
        const kind = pick();
        const bw = 0.15 + rnd() * 0.2;
        const bh = 0.24 + rnd() * 0.24;
        const run = 1 + Math.floor(rnd() * 4);
        for (let i = 0; i < run && x < sx + sw / 2 - 0.26; i++) {
          if (Math.abs(x + bw / 2 - sx) > bw / 2 + 0.05) {
            if (r % 2) b.cyl(bw / 2, bw / 2, bh, kind, x + bw / 2, y + 0.06, -3.75, { s: 10 });
            else b.box(bw * 0.92, bh, 0.34, kind, x + bw / 2, y + 0.06, -3.75);
          }
          x += bw + 0.015;
        }
        x += 0.03;
      }
    }
  }
  // Side wall fridge + shelf
  b.rbox(0.95, 2.7, 1.9, '#e8ebe6', -6.2, 0, -1.9);
  b.box(0.05, 2.3, 1.65, '#c8f0f2', -5.72, 0.25, -1.9, { m: 'glow', k: 0.9 });
  for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) b.cyl(0.08, 0.08, 0.36, pick(), -5.66, 0.32 + r * 0.56, -2.55 + i * 0.22, { s: 8 });

  // Counter with billing point
  b.rbox(5.4, 1.02, 1, '#8f5a32', 1.6, 0, 0.6);
  b.rbox(5.6, 0.09, 1.15, '#e6dcc6', 1.6, 1.02, 0.6);
  for (let i = 0; i < 9; i++) b.box(0.5, 0.75, 0.03, '#a66a3d', -0.75 + i * 0.585, 0.13, 1.11);
  b.screen(1.15, 0.75, 2.3, 1.4, 0.4, 0.42);
  b.cyl(0.05, 0.2, 0.3, '#22262b', 2.3, 1.1, 0.4);
  b.rbox(0.4, 0.26, 0.42, '#30363b', 3.4, 1.11, 0.55).box(0.24, 0.3, 0.02, '#fbfaf5', 3.4, 1.34, 0.6, { rx: -0.25 });
  b.rbox(0.62, 0.16, 0.5, '#c8ced1', 0.5, 1.11, 0.6).cyl(0.3, 0.3, 0.03, '#eef1f1', 0.5, 1.3, 0.6, { m: 'metal' });
  for (let i = 0; i < 4; i++) { b.cyl(0.15, 0.15, 0.36, '#e9e2cf', -0.75 + i * 0.34, 1.11, 0.35).cyl(0.16, 0.16, 0.06, '#c2352b', -0.75 + i * 0.34, 1.47, 0.35); }
  b.person(1.6, -0.6, { ry: 0.05, top: '#e6e0cf', legs: '#6d6455' });

  // Crates of produce and sacks
  const crate = (x, z, color) => {
    b.rbox(1.25, 0.42, 0.9, '#b98752', x, 0.42, z, { rx: 0.22 });
    b.box(1.1, 0.42, 0.7, '#8f653f', x, 0, z);
    for (let i = 0; i < 26; i++) b.sph(0.12, color, x - 0.48 + (i % 7) * 0.16, 0.92 - Math.floor(i / 7) * 0.05 + rnd() * 0.05, z - 0.28 + Math.floor(i / 7) * 0.19, { s: 8 });
  };
  crate(-5.6, 2.9, '#d33d26'); crate(-4.2, 2.9, '#eaa42a'); crate(-2.8, 2.9, '#6c9a35');
  for (const [x, z, c] of [[-5.9, 1.2, '#d6a24a'], [-5, 1.1, '#efe4c4'], [-4.1, 1.2, '#a65a2c']]) {
    b.cyl(0.38, 0.34, 0.62, '#c9b388', x, 0, z).tor(0.37, 0.07, '#d9c59d', x, 0.62, z, { rx: Math.PI / 2 });
    b.sph(0.34, c, x, 0.5, z);
  }
  for (let i = 0; i < 3; i++) b.rbox(1.15, 0.34, 0.72, '#ddd3b8', 5.8, i * 0.33, -2.4, { r: 0.14, ry: i * 0.07 });
  // Hanging packets
  for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) b.box(0.24, 0.26, 0.04, goods[(i * 3 + 1) % 9], 0.2 + i * 0.42, 3.4 - j * 0.29, 2.9);
  b.box(3.6, 0.04, 0.04, '#333', 1.7, 3.72, 2.9);

  b.person(3.3, 2.1, { ry: Math.PI, top: '#c84b5b', legs: '#c84b5b' });
  b.person(4.5, 2.7, { ry: Math.PI + 0.2, top: '#3f6fa1' });
  b.rbox(0.32, 0.42, 0.2, '#e8e0cc', 4.92, 0.42, 2.65);
  for (const x of [-4.4, 4.6]) pendant(b, x, h, 1, 0.5, '#e9e1cf', 0.36);
  const group = b.build();
  const fan = new Builder();
  fan.cyl(0.03, 0.03, 0.5, '#5b4636', 0, 0, 0).cyl(0.2, 0.2, 0.14, '#6b513c', 0, -0.08, 0);
  for (let i = 0; i < 3; i++) { const a = i * 2.094; fan.box(1.25, 0.03, 0.24, '#6b513c', Math.cos(a) * 0.8, -0.02, -Math.sin(a) * 0.8, { ry: a }); }
  mover(group, fan, (t, g) => { g.rotation.y = t * 5; }).position.set(0.4, 3.5, 0.2);
  walker(group, [-3.4, 1.9, -6 + 3.8, -1.6], { top: '#d99a2b', legs: '#5a3d52' }, 0.6);
  return { group, w, d, h, lamp: [0, 3.2, 1.6], lampColor: '#ffe0b0' };
}

/* ---------- Vastu studio ---------- */
function studio() {
  const w = 15, d = 9, h = 4.2;
  const b = new Builder();
  const rnd = seeded(23);
  shell(b, { w, d, h, wall: '#7c2430', side: '#6a1d29', floor: '#b98a58' });
  for (let i = 0; i < 11; i++) b.box(0.03, 0.01, d - 0.4, '#a37746', -6.6 + i * 1.32, 0.04, 0);

  // The sixteen-zone wheel on the wall, coloured by element
  const elements = ['#3f7fae', '#3f7fae', '#4f9a62', '#4f9a62', '#4f9a62', '#d8452c', '#d8452c', '#d8452c', '#e3b23a', '#e3b23a', '#e3b23a', '#c9ccd0', '#c9ccd0', '#c9ccd0', '#c9ccd0', '#3f7fae'];
  const wheel = (cx, cy, cz, r, rx = 0) => {
    elements.forEach((c, i) => {
      const step = Math.PI / 8;
      const start = Math.PI / 2 - step / 2 - i * step;
      b.add(new THREE.RingGeometry(r * 0.42, r * (i % 2 ? 0.9 : 0.97), 6, 1, start - step + 0.025 + step / 2, step - 0.05), c, cx, cy, cz, { rx });
    });
  };
  b.cyl(1.62, 1.62, 0.1, '#f1e4c8', -2.6, 1.95, -4.23, { rx: Math.PI / 2, s: 48 });
  b.tor(1.6, 0.06, '#d8a93e', -2.6, 2, -4.14, { m: 'metal', s: 48 });
  wheel(-2.6, 2, -4.13, 1.5);
  b.tor(0.5, 0.03, '#d8a93e', -2.6, 2, -4.11, { m: 'metal' });

  // Shelves of books and rolled drawings
  for (const sx of [-6, 1.2]) {
    b.box(1.9, 3.1, 0.06, '#5a3521', sx, 0.1, -4.12);
    for (const dx of [-0.95, 0.95]) b.box(0.07, 3.2, 0.5, '#7b4c2e', sx + dx, 0, -3.92);
    for (let r = 0; r < 5; r++) {
      b.box(1.9, 0.06, 0.5, '#8d5a36', sx, 0.14 + r * 0.66, -3.92);
      let x = sx - 0.86;
      while (x < sx + 0.7) {
        const bw = 0.07 + rnd() * 0.08;
        if (r === 3) b.cyl(0.055, 0.055, 0.44, '#f3ead6', x + 0.06, 0.14 + r * 0.66 + 0.02, -3.9, { rx: Math.PI / 2, s: 9 });
        else b.box(bw, 0.34 + rnd() * 0.16, 0.32, ['#c9973f', '#efe3c8', '#2f6d66', '#a8472f', '#38536b'][Math.floor(rnd() * 5)], x + bw / 2, 0.2 + r * 0.66, -3.86);
        x += r === 3 ? 0.14 : bw + 0.012;
      }
    }
  }

  // Central table: an open house model sitting on its compass
  b.rbox(5.6, 0.12, 3.6, '#e9dcc0', 0.2, 0.86, 0.7, { r: 0.05 });
  for (const x of [-2.2, 2.6]) for (const z of [-0.7, 2.1]) b.rbox(0.18, 0.86, 0.18, '#6b4226', x, 0, z);
  const tx = 0.2, tz = 0.7, ty = 0.99;
  b.cyl(1.68, 1.68, 0.02, '#fbf4e2', tx, ty, tz, { s: 48 });
  wheel(tx, ty + 0.03, tz, 1.66, -Math.PI / 2);
  b.tor(1.68, 0.025, '#d8a93e', tx, ty + 0.03, tz, { rx: Math.PI / 2, m: 'metal', s: 48 });
  b.box(2.1, 0.07, 1.6, '#f6eddb', tx, ty + 0.04, tz);
  const rooms = [[-0.7, -0.45, 0.66, 0.62, '#8fb7a0'], [0.02, -0.45, 0.7, 0.62, '#9cc06b'], [0.72, -0.45, 0.62, 0.62, '#d98b5f'], [-0.7, 0.32, 0.66, 0.86, '#d9b77a'], [0.02, 0.32, 0.7, 0.86, '#e6d3a6'], [0.72, 0.32, 0.62, 0.86, '#b7798a']];
  for (const [x, z, rw, rd, c] of rooms) {
    b.box(rw, 0.02, rd, c, tx + x, ty + 0.11, tz + z);
    b.rbox(rw * 0.42, 0.09, rd * 0.34, '#fffaf0', tx + x, ty + 0.12, tz + z - rd * 0.12, { r: 0.02 });
  }
  const wallAt = (x, z, ww, wd) => b.box(ww, 0.34, wd, '#fffaf0', tx + x, ty + 0.1, tz + z);
  wallAt(0, -0.79, 2.1, 0.05); wallAt(-1.04, 0, 0.05, 1.6); wallAt(1.04, 0, 0.05, 1.6); wallAt(-0.6, 0.79, 0.9, 0.05); wallAt(0.7, 0.79, 0.7, 0.05);
  wallAt(-0.35, -0.5, 0.04, 0.56); wallAt(0.39, -0.5, 0.04, 0.56); wallAt(-0.35, 0.45, 0.04, 0.64); wallAt(0.39, 0.45, 0.04, 0.64); wallAt(-0.72, -0.12, 0.6, 0.04); wallAt(0.72, -0.12, 0.6, 0.04);
  b.box(0.75, 0.015, 0.55, '#ffffff', 2.35, 0.98, 1.6, { ry: 0.3 }).cyl(0.05, 0.05, 0.8, '#f3ead6', -2.05, 0.98, 1.9, { rz: Math.PI / 2, s: 10 });

  // Workstations
  const desk = (x, z) => {
    b.rbox(2.2, 0.08, 0.95, '#e9dcc0', x, 0.8, z);
    for (const dx of [-0.98, 0.98]) b.box(0.08, 0.8, 0.8, '#6b4226', x + dx, 0, z);
    b.screen(1.2, 0.76, x, 1.08, z - 0.12, 0.12);
    b.cyl(0.04, 0.17, 0.2, '#22262b', x, 0.88, z - 0.12);
  };
  desk(4, -2.7); desk(6.2, -2.7);
  b.screen(2.6, 1.35, 4.9, 2.2, -d / 2 + 0.45);
  b.person(4, -3.55, { ry: 0, top: '#e8dfca' });
  b.person(-0.6, -1.65, { ry: 0.1, top: '#f1e8d6', legs: '#f1e8d6' });
  b.person(3.75, 1, { ry: -Math.PI / 2, top: '#2f7d74', legs: '#2f7d74' });
  b.person(3.7, 1.95, { ry: -Math.PI / 2 - 0.2, top: '#3f6fa1' });
  b.person(-3.4, 1.2, { ry: Math.PI / 2, top: '#d2622a' });

  // Reading corner
  b.rbox(1.05, 0.42, 2.7, '#c9973f', -6.5, 0.1, 1.6, { r: 0.1 }).rbox(0.26, 0.7, 2.7, '#d8a93e', -6.98, 0.45, 1.6, { r: 0.1 });
  b.plant(-6.5, 3.8, 1.9, '#d8a93e', '#3f7250'); b.plant(6.9, 3.4, 1.7, '#f0e6da', '#3f7250'); b.plant(-4.2, -3.8, 1.5, '#f0e6da', '#4d8058');
  pendant(b, -1.1, h, 0.7, 0.75, '#d8a93e', 0.4); pendant(b, 1.5, h, 0.7, 0.75, '#d8a93e', 0.4); pendant(b, 5.2, h, -1.6, 0.6, '#d8a93e', 0.3);
  const group = b.build();
  const needle = new Builder();
  needle.add(new THREE.ConeGeometry(0.09, 0.4, 4), '#d8452c', 0, 0.2, 0).add(new THREE.ConeGeometry(0.09, 0.4, 4), '#fbf4e2', 0, -0.2, 0, { rx: Math.PI });
  mover(group, needle, (t, g) => { g.rotation.z = Math.sin(t * 1.1) * 0.16 + Math.sin(t * 2.7) * 0.05; }).position.set(-2.6, 2, -4.02);
  walker(group, [-4.6, 3.3, 5.4, 3.4], { top: '#7b3f6b', legs: '#5a3d52' }, 0.7);
  return { group, w, d, h, lamp: [0, 3.4, 1.8], lampColor: '#ffe0b4' };
}

/* ---------- Salon ---------- */
function salon() {
  const w = 15, d = 8.5, h = 3.9;
  const b = new Builder();
  shell(b, { w, d, h, wall: '#d99a94', side: '#c9837e', floor: '#ece4dc' });
  for (let i = 0; i < 15; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) b.box(0.98, 0.012, 0.98, '#5c3b46', -6.95 + i * 0.98, 0.04, -3.6 + j * 0.98);

  const chair = (x, z, ry) => {
    b.cyl(0.42, 0.46, 0.07, '#a9b0b4', x, 0.04, z, { m: 'metal' }).cyl(0.08, 0.08, 0.4, '#a9b0b4', x, 0.1, z, { m: 'metal' });
    b.rbox(0.82, 0.2, 0.78, '#6d2338', x, 0.46, z, { ry, r: 0.08 });
    const s = Math.sin(ry), c = Math.cos(ry);
    b.rbox(0.78, 0.95, 0.18, '#7d2a42', x - s * 0.4, 0.62, z - c * 0.4, { ry, r: 0.08 });
    for (const k of [-0.46, 0.46]) b.rbox(0.1, 0.09, 0.6, '#a9b0b4', x + c * k, 0.86, z - s * k, { ry, m: 'metal', r: 0.03 });
    b.box(0.5, 0.05, 0.3, '#a9b0b4', x + s * 0.72, 0.22, z + c * 0.72, { ry, m: 'metal' });
  };
  const faces = Math.PI;
  for (let i = 0; i < 4; i++) {
    const x = -5.6 + i * 2.35;
    // Arched mirror, bulbs around it
    b.rbox(1.5, 2, 0.08, '#f1e6da', x, 1.15, -4.02, { r: 0.04 });
    b.box(1.26, 1.76, 0.06, '#b9d2d6', x, 1.27, -3.99, { m: 'glow', k: 0.75 });
    for (let k = 0; k < 6; k++) for (const s of [-1, 1]) b.sph(0.055, '#ffe7bf', x + s * 0.69, 1.4 + k * 0.31, -3.95, { m: 'glow', k: 2.4, s: 8 });
    b.rbox(1.7, 0.1, 0.5, '#f7f1e8', x, 0.95, -3.8);
    b.rbox(0.5, 0.5, 0.34, '#efe3d6', x, 0.45, -3.85);
    for (let k = 0; k < 4; k++) b.cyl(0.05, 0.05, 0.2 + (k % 2) * 0.1, ['#e2562f', '#f0b93a', '#2f7d74', '#fff'][k], x - 0.6 + k * 0.13, 1.05, -3.78, { s: 9 });
    chair(x, -2.1, faces);
  }
  b.person(-5.6, -2.05, { ry: faces, sit: true, top: '#f5f1ea', legs: '#f5f1ea' });
  b.person(-0.9, -2.05, { ry: faces, sit: true, top: '#27343f', legs: '#27343f' });
  b.person(-5.5, -1.05, { ry: faces, top: '#2b2b30' });
  b.person(-0.2, -1.2, { ry: faces + 0.35, top: '#2b2b30' });

  // Reception
  b.rbox(2.7, 1.1, 0.85, '#8d3d50', 5.2, 0, 0.1, { r: 0.4 });
  b.rbox(2.9, 0.08, 1, '#f7f1e8', 5.2, 1.1, 0.1, { r: 0.04 });
  b.screen(0.95, 0.62, 5.5, 1.42, 0, 0.35);
  b.cyl(0.04, 0.16, 0.24, '#22262b', 5.5, 1.18, 0);
  b.person(5.1, -0.9, { ry: 0.1, top: '#f0ede6' });
  // The queue display
  b.screen(2.5, 1.35, 5.1, 1.95, -d / 2 + 0.45);

  // Waiting bench
  b.rbox(4.3, 0.42, 0.85, '#bb6a5f', -4.6, 0.12, 2.9, { r: 0.12 });
  b.rbox(4.3, 0.65, 0.24, '#c97a6e', -4.6, 0.5, 3.35, { r: 0.1 });
  b.person(-5.7, 2.75, { ry: faces, sit: true, top: '#4c7c8c' });
  b.person(-4.2, 2.75, { ry: faces, sit: true, top: '#d9a53c', legs: '#443' });
  b.cyl(0.42, 0.42, 0.06, '#f7f1e8', -1.6, 0.5, 2.8).cyl(0.05, 0.05, 0.5, '#a9b0b4', -1.6, 0, 2.8, { m: 'metal' });
  b.plant(-6.7, 1, 2, '#f0e6da', '#3f7250'); b.plant(6.7, 2.9, 1.8, '#f0e6da', '#3f7250'); b.plant(6.8, -3.3, 1.5, '#8d3d50', '#4d8058');
  for (let i = 0; i < 4; i++) pendant(b, -5.6 + i * 2.35, h, -1.6, 0.55, '#e9b64a', 0.24);
  for (const x of [-2, 3.2]) pendant(b, x, h, 2.2, 0.6, '#e9b64a', 0.32);
  const group = b.build();
  const pole = new Builder();
  pole.cyl(0.17, 0.17, 1.3, '#f7f3ec', 0, 0, 0);
  for (let i = 0; i < 2; i++) {
    const pts = [];
    for (let k = 0; k <= 16; k++) { const a = k * 0.55 + i * Math.PI; pts.push([Math.cos(a) * 0.165, k * 0.08, Math.sin(a) * 0.165]); }
    pole.tube(pts, 0.04, i ? '#2d5f96' : '#cf3328', { s: 50 });
  }
  mover(group, pole, (t, g) => { g.rotation.y = -t * 1.6; }).position.set(w / 2 - 0.3, 1.5, d / 2 + 0.2);
  walker(group, [-1, 1.4, 3.6, 1.6], { top: '#7f9a5b', legs: '#374' });
  return { group, w, d, h, lamp: [0, 3.1, 1.4], lampColor: '#ffd9c4' };
}

/* ---------- Wedding hall ---------- */
function hall() {
  const w = 18, d = 10.5, h = 5.8;
  const b = new Builder();
  const rnd = seeded(11);
  shell(b, { w, d, h, wall: '#a3364a', side: '#8d2c40', floor: '#c98a55' });
  // Pleated drapes
  for (let i = 0; i < 44; i++) b.cyl(0.2, 0.22, 4.9, i % 2 ? '#e9b04a' : '#dca03b', -8.6 + i * 0.4, 0.05, -4.85, { s: 8 });
  for (let i = 0; i < 6; i++) {
    const x = -8.5 + i * 2.95;
    b.tube([[x, 5.3, -4.5], [x + 1.45, 4.35, -4.35], [x + 2.9, 5.3, -4.5]], 0.2, '#f4e3c3');
  }
  // Stage and mandap
  b.rbox(8.2, 0.5, 3.6, '#e9dcc4', -2, 0, -2.9, { r: 0.05 });
  b.rbox(5, 0.26, 0.6, '#e9dcc4', -2, 0, -0.8, { r: 0.03 });
  b.box(1.5, 0.03, 6.3, '#b3202e', -2, 0.045, 2.1);
  for (const x of [-4.6, 0.6]) for (const z of [-4.1, -1.7]) {
    b.cyl(0.14, 0.17, 3.3, '#f6ecd8', x, 0.5, z);
    for (let k = 0; k < 16; k++) b.tor(0.19, 0.07, k % 3 ? '#f39a1f' : '#f7c948', x, 0.75 + k * 0.19, z, { rx: Math.PI / 2, s: 12 });
  }
  b.rbox(5.9, 0.3, 3.1, '#f6ecd8', -2, 3.8, -2.9, { r: 0.05 });
  b.add(new THREE.ConeGeometry(2.4, 0.95, 4), '#c2253a', -2, 4.55, -2.9, { ry: Math.PI / 4 });
  for (const z of [-1.4]) for (let i = 0; i < 4; i++) {
    for (let k = 0; k <= 12; k++) {
      const u = k / 12;
      b.sph(0.115, k % 2 ? '#f39a1f' : '#f7c948', -4.6 + (i + u) * 1.3, 3.72 - Math.sin(u * Math.PI) * 0.5, z, { s: 7 });
    }
  }
  for (let i = 0; i < 11; i++) for (let k = 0; k < 5 - (i % 2) * 2; k++) b.sph(0.09, '#f39a1f', -4.5 + i * 0.5, 3.6 - k * 0.17, -4.15, { s: 7 });
  // Couple's sofa and couple
  b.rbox(2.6, 0.5, 0.9, '#c2253a', -2, 0.5, -3.2, { r: 0.12 }).rbox(2.8, 1.15, 0.24, '#d8a93e', -2, 0.8, -3.7, { r: 0.2 });
  b.person(-2.45, -2.95, { y: 0.5, top: '#c4202f', legs: '#c4202f', sit: true, skin: '#a87250' });
  b.person(-1.55, -2.95, { y: 0.5, top: '#f3e6c8', legs: '#f3e6c8', sit: true, hat: '#d8443a' });

  // Guests in rows either side of the aisle
  const clothes = ['#c84b5b', '#2f7d74', '#e6a532', '#3f6fa1', '#7b3f6b', '#e5ddc9', '#d2622a', '#4f7a43'];
  for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) {
    const x = i < 4 ? -6.9 + i * 0.95 : -0.55 + (i - 4) * 0.95;
    const z = 0.95 + r * 1.12;
    b.rbox(0.62, 0.07, 0.6, '#e8c26a', x, 0.44, z, { r: 0.03 }).rbox(0.62, 0.72, 0.07, '#f3ead8', x, 0.48, z + 0.3, { r: 0.03 });
    for (const dx of [-0.26, 0.26]) for (const dz of [-0.24, 0.26]) b.box(0.04, 0.44, 0.04, '#c79a3c', x + dx, 0, z + dz);
    if (rnd() < 0.62) {
      const c = clothes[Math.floor(rnd() * clothes.length)];
      b.person(x, z, { ry: Math.PI, sit: true, top: c, legs: rnd() < 0.5 ? c : '#3a3a40', skin: ['#8d5a3c', '#a87250', '#74452c'][Math.floor(rnd() * 3)] });
    }
  }
  // Flower stands
  for (const [x, z] of [[-3.3, 0.35], [-0.7 - 0.4, 0.35], [4.4, 4.2], [-7.9, 0.4]]) {
    b.cyl(0.09, 0.16, 1.2, '#d8a93e', x, 0, z, { m: 'metal' });
    for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 0.32 * Math.sqrt(i / 22); b.sph(0.11, ['#fff3ea', '#e2607a', '#f39a1f'][i % 3], x + Math.cos(a) * r, 1.32 + (0.32 - r) * 0.8, z + Math.sin(a) * r, { s: 7 }); }
  }
  // Check-in desk
  b.rbox(2, 1.1, 0.8, '#6e2233', 7, 0, 1.6, { r: 0.06 }).rbox(2.15, 0.08, 0.95, '#f0dfba', 7, 1.1, 1.6);
  b.screen(1.15, 0.75, 7, 1.42, 1.55, 0.3);
  b.person(6.9, 0.6, { ry: 0.1, top: '#1f3148' });
  b.person(7.5, 3.1, { ry: Math.PI + 0.2, top: '#2f7d74', legs: '#2f7d74' });
  // Buffet
  b.rbox(4.2, 0.95, 1, '#f3ead8', 6, 0, -3.6, { r: 0.04 });
  for (let i = 0; i < 4; i++) b.cyl(0.38, 0.38, 0.22, '#c9ced1', 4.5 + i, 0.95, -3.6, { m: 'metal' }).sph(0.35, '#dfe3e5', 4.5 + i, 1.17, -3.6, { m: 'metal' });

  const chandelier = (x, z, r) => {
    b.cyl(0.03, 0.03, 0.8, '#b58a33', x, h - 0.8, z, { s: 6 });
    for (const [rr, y] of [[r, h - 1.2], [r * 0.6, h - 0.85]]) {
      b.tor(rr, 0.045, '#e2b44c', x, y, z, { rx: Math.PI / 2, m: 'metal' });
      const n = Math.round(rr * 14);
      for (let i = 0; i < n; i++) { const a = (i / n) * 6.283; b.sph(0.075, '#ffdf9e', x + Math.cos(a) * rr, y + 0.12, z + Math.sin(a) * rr, { m: 'glow', k: 2.6, s: 7 }); b.cyl(0.02, 0.005, 0.26, '#fff1d0', x + Math.cos(a) * rr, y - 0.3, z + Math.sin(a) * rr, { s: 5 }); }
    }
  };
  chandelier(-5.6, 1.8, 1); chandelier(1.6, 1.8, 1); chandelier(6.4, -0.6, 0.8);
  const group = b.build();
  // Falling petals
  const petals = new THREE.InstancedMesh(new THREE.CircleGeometry(0.075, 6), new THREE.MeshStandardMaterial({ color: '#f3a22c', side: THREE.DoubleSide }), 60);
  petals.frustumCulled = false;
  const ps = Array.from({ length: 60 }, () => [-5 + rnd() * 6, rnd(), -2.4 + rnd() * 4.4, rnd() * 6]);
  const o = new THREE.Object3D();
  petals.userData.tick = (t) => {
    ps.forEach(([x, y, z, a], i) => {
      const k = (t * 0.09 + y) % 1;
      o.position.set(x + Math.sin(t + a) * 0.25, 4.8 * (1 - k), z);
      o.rotation.set(t + a, a, t * 0.7);
      o.updateMatrix();
      petals.setMatrixAt(i, o.matrix);
    });
    petals.instanceMatrix.needsUpdate = true;
  };
  group.add(petals);
  walker(group, [5.2, 4.4, 5.2, -1.8], { top: '#e6a532', legs: '#e6a532' });
  return { group, w, d, h, lamp: [0, 4.4, 1.8], lampColor: '#ffd08a' };
}

/* ---------- Rooftop restaurant ---------- */
function restaurant() {
  const w = 16, d = 9.5, h = 3.7;
  const b = new Builder();
  shell(b, { w, d, h: 1.05, wall: '#285244', side: '#285244', floor: '#9a6a45', roof: false });
  for (let i = 0; i < 24; i++) b.box(0.03, 0.01, d - 0.4, '#7d5234', -7.6 + i * 0.66, 0.04, 0);
  b.box(w + 0.1, 0.1, 0.42, CONCRETE, 0, 1.05, -d / 2 + 0.15).box(0.42, 0.1, d + 0.1, CONCRETE, -w / 2 + 0.15, 1.05, 0);

  // Open kitchen under a tiled canopy
  b.box(8.4, 3.3, 0.25, '#2f6653', -2.8, 0, -4.4);
  for (let r = 0; r < 5; r++) for (let i = 0; i < 20; i++) b.box(0.38, 0.2, 0.04, (i + r) % 2 ? '#f1e8d3' : '#e2d4b4', -6.65 + i * 0.405, 1.3 + r * 0.22, -4.25);
  b.rbox(9, 0.24, 3, '#b0492c', -2.8, 3.3, -3.3, { r: 0.05, rx: 0.06 });
  for (const x of [-7, 1.4]) b.cyl(0.08, 0.08, 3.3, '#2b2f33', x, 0, -2, { s: 10 });
  b.rbox(8, 1, 0.8, '#3a4045', -2.8, 0, -3.8).box(8, 0.06, 0.84, '#b8bfc3', -2.8, 1, -3.8, { m: 'metal' });
  b.rbox(8, 1.08, 0.75, '#1f4438', -2.8, 0, -1.9, { r: 0.04 }).rbox(8.2, 0.08, 0.9, '#d8a765', -2.8, 1.08, -1.9);
  for (let i = 0; i < 3; i++) {
    b.cyl(0.32, 0.26, 0.28, '#565e64', -5.8 + i * 1.3, 1.06, -3.8, { m: 'metal' }).cyl(0.28, 0.28, 0.03, ['#c65a1c', '#e2a62e', '#8f2f1c'][i], -5.8 + i * 1.3, 1.31, -3.8);
    b.tor(0.2, 0.025, '#ff8a2a', -5.8 + i * 1.3, 1.07, -3.42, { rx: Math.PI / 2, m: 'glow', k: 1.8, s: 14 });
  }
  b.cyl(0.62, 0.7, 1.1, '#a5532f', 0.4, 1.0, -3.9).cyl(0.4, 0.4, 0.04, '#ff9a35', 0.4, 2.09, -3.9, { m: 'glow', k: 2.2 });
  // Kitchen display: tickets
  b.screen(1.5, 0.82, -5.2, 2.05, -2.05, 0.05);
  b.screen(1.5, 0.82, -3.2, 2.05, -2.05, 0.05);
  for (const x of [-5.2, -3.2]) b.box(0.05, 0.5, 0.05, '#222', x, 2.85, -2.1);
  b.person(-4.8, -2.85, { ry: Math.PI, top: '#f4f1ea', hat: '#ffffff' });
  b.person(-2.2, -2.85, { ry: 0.2, top: '#f4f1ea', hat: '#ffffff' });
  for (let i = 0; i < 4; i++) pendant(b, -6 + i * 2.1, 3.3, -1.9, 0.35, '#d8a765', 0.22);

  const chair = (x, z, ry) => {
    b.rbox(0.5, 0.07, 0.5, '#c78d4e', x, 0.45, z, { ry, r: 0.03 });
    b.rbox(0.5, 0.55, 0.06, '#c78d4e', x - Math.sin(ry) * 0.23, 0.5, z - Math.cos(ry) * 0.23, { ry, r: 0.03 });
    for (const [lx, lz] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) b.box(0.04, 0.45, 0.04, '#5a3c22', x + lx, 0, z + lz);
  };
  const colours = ['#e6a532', '#c84b5b', '#4c7c8c', '#e5ddc9', '#7b3f6b', '#d2622a', '#5a8f6a', '#3f6fa1'];
  let ci = 0;
  for (const [x, z, seats] of [[-5.4, 0.9, 2], [-2, 1.5, 4], [1.6, 1, 3], [5.2, 1.6, 4], [-4.3, 3.6, 3], [0.4, 3.7, 2], [4, -2, 2], [6.6, -1.1, 0]]) {
    b.cyl(0.78, 0.78, 0.06, '#f4ecdc', x, 0.76, z, { s: 28 }).cyl(0.06, 0.06, 0.74, '#2b2f33', x, 0, z, { s: 10 }).cyl(0.34, 0.38, 0.05, '#2b2f33', x, 0.03, z);
    b.cyl(0.07, 0.07, 0.15, '#ffd189', x, 0.82, z, { m: 'glow', k: 2.4, s: 10 });
    for (let i = 0; i < 4; i++) {
      const a = i * (Math.PI / 2) + 0.5;
      const cx = x + Math.sin(a) * 1.12, cz = z + Math.cos(a) * 1.12;
      chair(cx, cz, a + Math.PI);
      if (i < seats) {
        b.person(cx, cz, { ry: a + Math.PI, sit: true, top: colours[ci++ % 8] });
        b.cyl(0.19, 0.14, 0.03, '#ffffff', x + Math.sin(a) * 0.5, 0.82, z + Math.cos(a) * 0.5);
        b.cyl(0.12, 0.12, 0.03, ['#c65a1c', '#6c9a35', '#e2a62e'][ci % 3], x + Math.sin(a) * 0.5, 0.84, z + Math.cos(a) * 0.5);
      }
    }
  }
  // Poles and festoon lights
  const poles = [[-7.5, 4.3], [0, 4.5], [7.5, 4.3], [7.5, -4.2], [2.2, -4.3]];
  poles.forEach(([x, z]) => b.cyl(0.05, 0.06, 4.2, '#2b2f33', x, 0, z, { s: 8 }));
  const strand = (a, c) => {
    const pts = [];
    for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push([a[0] + (c[0] - a[0]) * u, 4.15 - Math.sin(u * Math.PI) * 0.75, a[1] + (c[1] - a[1]) * u]); }
    b.tube(pts, 0.015, '#222');
    pts.slice(1, -1).forEach(([x, y, z]) => b.sph(0.085, '#ffcf7d', x, y - 0.12, z, { m: 'glow', k: 3, s: 8 }));
  };
  strand(poles[0], poles[1]); strand(poles[1], poles[2]); strand(poles[2], poles[3]); strand(poles[1], poles[3]); strand(poles[1], poles[4]); strand(poles[0], poles[4]); strand(poles[2], poles[4]);
  for (const x of [3.4, 4.7, 6, 7.2]) b.plant(x, -4.2, 1.9, '#b0583a', '#477a52');
  for (const z of [-0.2, 1.4, 3]) b.plant(-7.3, z, 1.6, '#b0583a', '#3e6e49');
  // Front rail
  for (let i = 0; i < 17; i++) b.cyl(0.025, 0.025, 0.95, '#2b2f33', -7.8 + i * 0.975, 0, d / 2 - 0.05, { s: 6 });
  b.box(w, 0.06, 0.08, '#2b2f33', 0, 0.95, d / 2 - 0.05);
  const group = b.build();
  walker(group, [-3.6, -0.9, 3.1, 0 - 0.3], { top: '#1b2a26', legs: '#1b1b1e' }, 1.1);
  walker(group, [2.6, 2.6, 2.6, -2.6], { top: '#1b2a26', legs: '#1b1b1e' }, 1);
  return { group, w, d, h, lamp: [0, 3.6, 1], lampColor: '#ffc27a', open: true };
}

/* ---------- Street and city ---------- */
export function street() {
  const b = new Builder();
  const rnd = seeded(99);
  b.rbox(34, 0.35, 24, '#b9b4a8', 0, -0.95, 0, { r: 0.1 });
  b.box(200, 0.05, 9, '#6c6f73', 0, -0.93, 18.5);
  for (let i = 0; i < 30; i++) b.box(2.4, 0.02, 0.2, '#e8e4d8', -72 + i * 5, -0.88, 18.5);
  const tree = (x, z, s) => {
    b.cyl(0.14 * s, 0.22 * s, 2.2 * s, '#6d5138', x, -0.7, z, { s: 8 });
    for (let i = 0; i < 7; i++) { const a = i * 2.4; b.add(new THREE.IcosahedronGeometry((0.8 + (i % 3) * 0.2) * s, 1), i % 2 ? '#5c7d4d' : '#6b8d57', x + Math.cos(a) * 0.75 * s, (2 + (i % 4) * 0.5) * s, z + Math.sin(a) * 0.75 * s); }
  };
  tree(-14, 9, 1.2); tree(-15, 1, 1.5); tree(14.6, -7, 1.6); tree(-13, -9, 1.4); tree(20, 10.5, 1.1); tree(-22, 11, 1.3);
  // Delivery truck at the foundry dock
  const tx = 13.6, tz = 3.4;
  b.rbox(2.3, 2.2, 4.4, '#d8d2c2', tx, 0.1, tz, { r: 0.08 }).rbox(2.2, 1.7, 1.5, '#d2622a', tx, 0.1, tz + 3.1, { r: 0.2 });
  b.box(1.9, 0.7, 0.06, '#2b3a44', tx, 0.95, tz + 3.86);
  for (const x of [-1, 1]) for (const z of [-1.3, 0.2, 3]) b.cyl(0.46, 0.46, 0.34, '#26282b', tx + x, -0.45, tz + z, { rz: Math.PI / 2 });
  // Scooters
  for (const x of [-5, -3.4, 3]) {
    b.rbox(0.36, 0.5, 1.2, ['#c84b5b', '#3f6fa1', '#e6a532'][Math.round(x + 5) % 3], x, -0.2, 9.4, { r: 0.12 });
    for (const z of [-0.6, 0.65]) b.cyl(0.26, 0.26, 0.12, '#26282b', x, -0.42, 9.4 + z, { rz: Math.PI / 2, s: 14 });
    b.box(0.6, 0.05, 0.05, '#333', x, 0.62, 9.95).box(0.07, 0.75, 0.07, '#333', x, 0, 9.95, { rx: -0.2 });
  }
  b.person(-6.6, 9.2, { ry: 0.4, top: '#3f6fa1', y: -0.6 }); b.person(6, 9.8, { ry: -1.2, top: '#e6a532', y: -0.6 });
  // Neighbours: quiet massing, a few lit windows
  for (let i = 0; i < 46; i++) {
    const a = Math.PI * (0.72 + (i / 46) * 1.4);
    const r = 46 + rnd() * 50;
    const x = Math.cos(a) * r, z = Math.sin(a) * r * 0.9 - 4;
    if (z > -16 && Math.abs(x) < 34) continue;
    const bw = 7 + rnd() * 8, bh = 5 + rnd() * 17, bd = 7 + rnd() * 6;
    b.box(bw, bh, bd, ['#b7b1a6', '#c4bcae', '#a8a59d'][i % 3], x, -0.9, z);
    for (let y = 2; y < bh - 2; y += 2.4) for (let k = -bw / 2 + 1.2; k < bw / 2 - 0.8; k += 1.9) {
      const lit = rnd() < 0.3;
      b.box(0.85, 1.1, 0.08, lit ? '#ffca7a' : '#6f767c', x + k, y, z + bd / 2, { m: lit ? 'glow' : 'clay', k: 0.8 });
    }
  }
  return b.build();
}

export function buildFloors() {
  const defs = [foundry, shop, studio, salon, hall, restaurant];
  const offsets = [0, 1.6, -1.4, 0.9, 0.4, -0.6];
  let y = 0;
  return defs.map((make, i) => {
    const floor = make();
    floor.x = offsets[i];
    floor.y = y;
    floor.group.position.set(floor.x, y, 0);
    y += floor.h + 0.45 + 0.6;
    return floor;
  });
}
