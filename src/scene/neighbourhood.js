import * as THREE from 'three';
import { Builder, seeded, materials } from './builder.js';

// Storeys per plot, moving away from the street. Keep the nearest roofs low
// so they sit below the wedding hall and rooftop in the opening shot.
const rows = [
  [4, 6, 4, 5, 3, 5, 4, 3],
  [6, 5, 8, 6, 7, 4, 6, 7],
  [7, 10, 6, 8, 5, 9, 7, 8],
];

export function neighbourhood() {
  const b = new Builder();
  const random = seeded(99);
  // Keep plot sizes and window lights stable as details are added.
  const detail = seeded(137);
  const panel = new THREE.PlaneGeometry().toNonIndexed();
  const storey = 3.05;
  const base = -0.9;

  function apartment(x, z, levels, style, distant) {
    const near = Math.hypot(x, z) < 54;
    const width = 12 + random() * 3;
    const depth = 10 + random() * 3;
    const height = levels * storey;
    const roof = base + height;
    const wall = ['#ded6c6', '#b8b9af', '#cbb4a0'][style];
    const trim = '#eee6d6';
    const stone = ['#947b68', '#707978', '#8d7262'][style];
    b.box(width, height, depth, wall, x, base, z);
    b.box(width + 0.6, 0.28, depth + 0.6, trim, x, roof, z);
    // Stair enclosure and water tank break up the roof line.
    const stairX = x + (style === 1 ? -2 : 2);
    b.box(3.6, 2.25, 3, wall, stairX, roof + 0.28, z - 1);
    b.box(4, 0.18, 3.4, trim, stairX, roof + 2.53, z - 1);
    if (random() < 0.7) {
      b.cyl(0.97, 0.97, 1.8, '#51595a', x - 3, roof + 0.28, z + 2, { s: 10 });
      b.cyl(1, 1, 0.14, '#353f44', x - 3, roof + 2.08, z + 2, { s: 10 });
    }

    if (near) {
      // Terrace access, service pipes and shade over the stair landing.
      const deck = roof + 0.28;
      b.box(1, 1.98, 0.08, '#514e49', stairX, deck, z + 0.52);
      b.box(1.6, 0.11, 0.72, trim, stairX, deck + 2, z + 0.8);
      b.box(0.13, 3.9, 0.13, '#575b60', stairX + 1.25, deck, z - 1);
      for (const dy of [3.1, 3.55]) {
        b.box(1.42, 0.08, 0.08, '#575b60', stairX + 1.25, deck + dy, z - 1);
      }
      if (style === 1) {
        // Open slatted pergola.
        for (const dx of [-2, 2]) for (const dz of [1.3, 3.7]) {
          b.box(0.14, 2.5, 0.14, stone, x + 2 + dx, deck, z + dz);
        }
        for (let i = 0; i < 7; i++) {
          b.box(4.6, 0.16, 0.26, '#896952', x + 2, deck + 2.5, z + 1 + i * 0.5);
        }
      } else {
        // Tilted solar collectors on steel legs.
        for (let i = 0; i < 3; i++) {
          const cx = x + 0.5 + i * 1.55;
          b.box(0.12, 1.32, 0.12, stone, cx, deck, z + 1.8);
          b.box(0.12, 0.74, 0.12, stone, cx, deck, z + 3.4);
          b.box(1.53, 0.1, 2.6, trim, cx, deck + 1, z + 2.6, { rx: 0.35 });
          b.box(1.42, 0.06, 2.48, '#385065', cx, deck + 1.09, z + 2.6, { rx: 0.35 });
        }
      }
    }

    // Local u runs across the facade, v projects out towards the street.
    function facade(side) {
      const span = side ? depth : width;
      const ry = side ? Math.PI / 2 : 0;
      const X = (u, v) => side ? x + width / 2 + v : x + u;
      const Z = (u, v) => side ? z - u : z + depth / 2 + v;
      const block = (u, y, v, w, h, d, color) =>
        b.box(w, h, d, color, X(u, v), y, Z(u, v), { ry });
      // Flat glazing keeps the window count inexpensive on mobile.
      const pane = (u, y, v, w, h, color, lit = false) =>
        b.add(panel.clone().scale(w, h, 1), color, X(u, v), y + h / 2, Z(u, v), { ry, m: lit ? 'glow' : 'clay' });

      const bay = span / 3;
      const balcony = style - 1;
      block(0, roof + 0.28, -0.09, span, 0.58, 0.18, wall);
      if (!distant) block(balcony * bay, base, 0.04, bay, height, 0.12, stone);
      if (near) {
        const edge = span / 2 - 0.24;
        // Frame the balcony stack with full-height concrete fins.
        for (const sign of [-1, 1]) {
          block((balcony + sign * 0.47) * bay, base, 0.6, 0.2, height, 1.25, trim);
        }
        block(balcony * bay, roof, 0.65, bay + 0.3, 0.28, 1.48, trim);
        block(balcony === 1 ? -edge : edge, base, 0.12, 0.12, height, 0.2, '#807b72');
        block(0, base, 0.95, span, 0.16, 2.1, '#bab4a8');
      }
      for (let level = 0; level < levels; level++) {
        const y = base + level * storey;
        if (near && style !== 0 && level > 0) {
          block(0, y, 0.12, span + 0.35, 0.19, 0.44, trim);
        }
        for (let i = -1; i <= 1; i++) {
          const u = i * bay;
          const terrace = !distant && i === balcony && level > 0;
          const sill = y + (terrace ? 0.2 : 0.82);
          const w = bay * (terrace ? 0.82 : 0.62);
          const h = terrace ? 2.35 : 1.64;
          const lit = random() < 0.22;
          const glass = random() < 0.5 ? '#506371' : '#76858b';
          if (near && level === 0 && i === balcony) {
            // Recessed lobby with a portico and a pair of glazed doors.
            pane(u, y + 0.15, 0.16, bay * 0.88, 2.52, '#323e42');
            for (const sign of [-1, 1]) {
              pane(u + sign * 0.52, y + 0.2, 0.2, 0.96, 2.26, '#827d6c');
              block(u + sign * 0.08, y + 1, 0.25, 0.05, 0.52, 0.1, trim);
              block(u + sign * bay * 0.36, y + 0.16, 1.84, 0.18, 2.46, 0.18, stone);
            }
            block(u, y + 2.62, 1.05, bay, 0.22, 2.1, stone);
            continue;
          }
          if (near) pane(u, sill - 0.1, 0.12, w + 0.22, h + 0.2, '#343c40');
          pane(u, sill, 0.14, w, h, lit ? '#ffcf91' : glass, lit);
          if (distant) continue;
          pane(u, sill, 0.18, 0.09, h, '#414c51');
          if (near) {
            // Transom, shaded reveal and individually drawn drapes.
            pane(u, sill + h - 0.38, 0.19, w, 0.07, '#374449');
            pane(u, sill + h - 0.16, 0.16, w, 0.16, '#414b4f');
            if (detail() < 0.68) {
              const curtain = w * (0.1 + detail() * 0.25);
              const fabric = lit ? '#bd9569' : '#aca79b';
              pane(u - (w - curtain) / 2, sill, 0.17, curtain, h - 0.16, fabric);
              pane(u + w * 0.43, sill, 0.17, w * 0.14, h - 0.16, fabric);
            }
          }
          if (terrace) {
            block(u, y, 0.6, bay + 0.2, 0.2, 1.38, trim);
            if (near) {
              // Open metal balustrade, with a darker soffit above each flat.
              block(u, y + 1.21, 1.21, bay, 0.09, 0.09, '#394346');
              block(u, y + 0.32, 1.21, bay, 0.08, 0.09, '#394346');
              for (let j = -5; j <= 5; j++) {
                pane(u + j * bay / 11, y + 0.38, 1.22, 0.06, 0.85, '#434947');
              }
              pane(u, y + 2.56, 0.17, bay * 0.9, 0.48, '#574d44');
              if (detail() < 0.67) {
                const pot = u + (detail() < 0.5 ? -1 : 1) * bay * 0.24;
                block(pot, y + 0.2, 0.85, 1.12, 0.56, 0.52, '#a26949');
                for (let j = -1; j <= 1; j++) {
                  const center = pot + j * 0.33;
                  b.add(new THREE.IcosahedronGeometry(0.32 + detail() * 0.2), j ? '#556d48' : '#79905a',
                    X(center, 0.83), y + 0.94 + detail() * 0.5, Z(center, 0.83));
                }
              } else {
                block(u, y + 2.18, 0.8, bay * 0.92, 0.04, 0.04, stone);
                for (let j = -1; j <= 1; j++) {
                  const length = 0.62 + detail() * 0.48;
                  pane(u + j * 0.82, y + 2.2 - length, 0.81, 0.68, length, ['#a87968', '#e1dac8', '#607a89'][j + 1]);
                }
              }
              continue;
            }
            block(u, y + 0.2, 1.17, bay, 0.65, 0.12, style === 1 ? stone : wall);
            block(u, y + 0.85, 1.17, bay, 0.1, 0.16, '#4b5356');
            if (random() < 0.45) {
              block(u - 0.8, y + 0.85, 0.85, 1.3, 0.42, 0.5, '#657459');
            }
          } else {
            if (near) {
              block(u, sill - 0.12, 0.16, w + 0.28, 0.12, 0.4, trim);
              if (detail() < 0.34) {
                const ac = u + w * 0.24;
                block(ac, y + 0.21, 0.32, 1.04, 0.59, 0.44, '#d6d3c7');
                b.add(new THREE.CircleGeometry(0.22, 10), '#676e70', X(ac, 0.56), y + 0.51, Z(ac, 0.56), { ry });
              }
            }
            block(u, sill + h, 0.2, w + 0.4, 0.14, 0.52, trim);
          }
        }
      }
    }
    facade(false);
    facade(true);
  }

  rows.forEach((row, r) => row.forEach((levels, i) => {
    apartment(-84 + i * 20 + (r % 2) * 8, -38 - r * 23 + random() * 4, levels, (i + r) % 3, r === 2);
  }));
  apartment(-47, -13, 5, 1, false);
  apartment(-69, -10, 7, 0, true);
  apartment(-59, 8, 4, 2, false);

  // Lower residential lane between the tower and the taller blocks.
  apartment(-30, -7, 3, 2, false);
  apartment(-12, -19, 3, 0, false);
  apartment(6, -19, 3, 1, false);
  apartment(26, -19, 4, 2, false);
  b.box(110, 0.05, 5, '#77797b', 0, -0.94, -27);
  for (let i = -3; i <= 3; i++) {
    const x = i * 12;
    b.box(0.13, 4.3, 0.13, '#505859', x, base, -30);
    b.box(0.13, 0.13, 1.3, '#505859', x, base + 4.3, -29.4);
    b.box(0.32, 0.13, 0.72, '#ffe0ac', x, base + 4.19, -28.95, { m: 'glow' });
  }

  panel.dispose();
  const group = b.build();
  const windows = materials.glow.clone();
  for (const mesh of group.children) {
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    if (mesh.material === materials.glow) mesh.material = windows;
  }
  return { group, windows };
}
