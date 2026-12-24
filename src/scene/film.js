import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { neighbourhood } from './neighbourhood.js';
import { buildFloors, street } from './floors.js';

const { clamp, lerp, smoothstep, smootherstep, degToRad } = THREE.MathUtils;

// One entry per chapter: hero, six floors, night.
// Each has an opening and closing camera; the shot drifts between them.
// az/el in degrees, shift = how far the subject sits from screen centre.
const shots = [
  { target: [0, 15.8, 0], from: { az: 33, el: 7, dist: 98, shift: 0.2 }, to: { az: 26, el: 5, dist: 86, shift: 0.2 } },
  { floor: 0, up: 2.7, from: { az: 34, el: 11, dist: 39, shift: 0.21 }, to: { az: 17, el: 8, dist: 32, shift: 0.21 } },
  { floor: 1, up: 1.8, from: { az: 12, el: 11, dist: 30, shift: -0.26 }, to: { az: 30, el: 8, dist: 25.5, shift: -0.26 } },
  { floor: 2, up: 1.8, from: { az: 36, el: 12, dist: 30, shift: 0.21 }, to: { az: 15, el: 8, dist: 24.5, shift: 0.21 } },
  { floor: 3, up: 1.7, from: { az: 14, el: 12, dist: 30, shift: -0.26 }, to: { az: 32, el: 9, dist: 26, shift: -0.26 } },
  { floor: 4, up: 2.7, from: { az: 34, el: 11, dist: 38, shift: 0.21 }, to: { az: 16, el: 9, dist: 31.5, shift: 0.21 } },
  { floor: 5, up: 1.7, from: { az: 12, el: 24, dist: 33, shift: -0.26 }, to: { az: 32, el: 16, dist: 27, shift: -0.26 } },
  { target: [0, 15.5, 0], from: { az: 36, el: 5, dist: 90, shift: 0.2 }, to: { az: 24, el: 8, dist: 106, shift: 0.2 } },
];

// The day. sun: [azimuth, elevation, intensity]
const day = [
  { top: '#7d9dbb', low: '#ffe2c5', sun: '#ffc49a', dir: [62, 13, 2.7], hemi: 0.95, lamp: 1, ground: '#b3aaa6' },
  { top: '#86aecb', low: '#f5d3b4', sun: '#ffb988', dir: [54, 17, 2.8], hemi: 0.8, lamp: 1, ground: '#b9ada3' },
  { top: '#73b4d4', low: '#d7e9ea', sun: '#fff1da', dir: [30, 36, 3.1], hemi: 1.15, lamp: 0.55, ground: '#c4c3ba' },
  { top: '#66aed6', low: '#dcebe9', sun: '#fff6e8', dir: [22, 46, 3.2], hemi: 1.2, lamp: 0.55, ground: '#c8c7bd' },
  { top: '#6aa9d0', low: '#e2ebe4', sun: '#fff5e6', dir: [12, 42, 3.1], hemi: 1.2, lamp: 0.55, ground: '#c9c6ba' },
  { top: '#c98a76', low: '#f8c98c', sun: '#ff9d57', dir: [-22, 17, 2.7], hemi: 0.8, lamp: 1.1, ground: '#c29c80' },
  { top: '#1f2540', low: '#454964', sun: '#8ea6e6', dir: [-30, 40, 0.75], hemi: 0.42, lamp: 1.35, ground: '#55586b' },
  { top: '#171c33', low: '#363b57', sun: '#8ea6e6', dir: [-14, 44, 0.65], hemi: 0.36, lamp: 1.5, ground: '#4c5066' },
].map((k) => ({ ...k, top: new THREE.Color(k.top), low: new THREE.Color(k.low), sun: new THREE.Color(k.sun), ground: new THREE.Color(k.ground) }));

const FOV = 26;

export function createFilm(canvas, { reduced = false, onReady, onSky } = {}) {
  const mobile = window.matchMedia('(max-width: 800px)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.8;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  scene.fog = new THREE.Fog('#fff', 100, 200);
  const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 600);

  // Sky
  const skyUniforms = { top: { value: new THREE.Color() }, low: { value: new THREE.Color() }, stars: { value: 0 } };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(400, 32, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyUniforms,
      vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec3 d; uniform vec3 top; uniform vec3 low; uniform float stars;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        void main(){
          vec3 n = normalize(d);
          vec3 c = mix(low, top, smoothstep(-0.02, 0.34, n.y));
          vec2 uv = vec2(atan(n.x, n.z) * 90., n.y * 90.);
          vec2 cell = floor(uv); float r = h(cell);
          float s = step(.965, r) * smoothstep(.16, .0, length(fract(uv) - .5 - .25 * (vec2(h(cell + 3.), h(cell + 7.)) - .5)));
          gl_FragColor = vec4(c + s * stars * smoothstep(.03, .2, n.y) * h(cell + 1.), 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }),
  );
  scene.add(sky);

  const groundMat = new THREE.MeshStandardMaterial({ roughness: 1 });
  const ground = new THREE.Mesh(new THREE.CircleGeometry(390, 48), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.95;
  ground.receiveShadow = true;
  const city = neighbourhood();
  scene.add(ground, street(), city.group);

  const floors = buildFloors();
  const lamps = floors.map((f) => {
    const lamp = new THREE.PointLight(f.lampColor, 0, 26, 1.6);
    lamp.position.set(...f.lamp);
    f.group.add(lamp);
    scene.add(f.group);
    return lamp;
  });
  const heat = new THREE.PointLight('#ff7a22', 0, 14, 1.7);
  heat.position.set(-6.6, 4.1, -2.4);
  floors[0].group.add(heat);

  const tickers = [];
  floors.forEach((f, i) => f.group.traverse((o) => o.userData.tick && tickers.push([i, o])));

  const hemi = new THREE.HemisphereLight('#fff', '#fff', 1);
  const sun = new THREE.DirectionalLight('#fff', 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048);
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.05;
  sun.shadow.radius = 3;
  scene.add(hemi, sun, sun.target);

  // Desktop gets multisampled bloom; phones render direct
  let composer = null;
  if (!mobile) {
    const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
    composer = new EffectComposer(renderer, target);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(1, 1), 0.2, 0.5, 1.25));
    composer.addPass(new OutputPass());
  }

  let width = 1, height = 1;
  let ratio = Math.min(window.devicePixelRatio, mobile ? 1.75 : 1.5);
  function resize() {
    width = canvas.clientWidth || 1;
    height = canvas.clientHeight || 1;
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    if (composer) { composer.setPixelRatio(ratio); composer.setSize(width, height); }
    camera.aspect = width / height;
    dirty = true;
  }

  const anchor = (shot, out) => {
    if (shot.target) return out.set(...shot.target);
    const f = floors[shot.floor];
    return out.set(f.x, f.y + shot.up, 0);
  };
  const a = new THREE.Vector3(), z = new THREE.Vector3(), look = new THREE.Vector3(), dir = new THREE.Vector3();

  function frameCamera(p, t) {
    const i = Math.min(Math.floor(p), shots.length - 1);
    const local = p - i;
    const shot = shots[i];
    const next = shots[Math.min(i + 1, shots.length - 1)];
    anchor(shot, a);
    let cam;
    if (local <= 0.5 || next === shot) {
      const k = Math.min(local * 2, 1);
      cam = Object.fromEntries(Object.keys(shot.from).map((q) => [q, lerp(shot.from[q], shot.to[q], k)]));
      look.copy(a);
    } else {
      const k = smootherstep(local * 2 - 1, 0, 1);
      anchor(next, z);
      cam = Object.fromEntries(Object.keys(shot.from).map((q) => [q, lerp(shot.to[q], next.from[q], k)]));
      // Pull out while riding up a floor
      if (i > 0 && i < 6) cam.dist += Math.sin(k * Math.PI) * 9;
      look.lerpVectors(a, z, k);
    }
    const portrait = width <= 800 && camera.aspect < 1.2;
    const fit = portrait ? clamp(1.02 / camera.aspect, 1.65, 2) : Math.max(1, 1.6 / camera.aspect);
    const wide = !shot.floor && shot.floor !== 0;
    const dist = cam.dist * (portrait && !wide ? fit * 0.9 : fit);
    const az = degToRad(cam.az + (reduced ? 0 : Math.sin(t * 0.22) * 0.9));
    const el = degToRad(cam.el);
    camera.position.set(look.x + Math.sin(az) * Math.cos(el) * dist, look.y + Math.sin(el) * dist, look.z + Math.cos(az) * Math.cos(el) * dist);
    camera.position.y = Math.max(camera.position.y, 0.6);
    camera.lookAt(look);
    camera.setViewOffset(width, height, portrait ? 0 : -cam.shift * width, portrait ? height * 0.205 : 0, width, height);
    camera.updateProjectionMatrix();
    scene.fog.near = dist + 7;
    scene.fog.far = dist + 99;
    sky.position.copy(camera.position);
  }

  const col = new THREE.Color();
  function light(p, t) {
    const i = Math.min(Math.floor(p), day.length - 1);
    const n = Math.min(i + 1, day.length - 1);
    const k = smoothstep(p - i, 0.35, 1);
    const A = day[i], B = day[n];
    skyUniforms.top.value.lerpColors(A.top, B.top, k);
    skyUniforms.low.value.lerpColors(A.low, B.low, k);
    skyUniforms.stars.value = smoothstep(p, 5.6, 6.2);
    scene.fog.color.copy(skyUniforms.low.value);
    groundMat.color.lerpColors(A.ground, B.ground, k);
    hemi.color.copy(skyUniforms.top.value).lerp(col.set('#ffffff'), 0.5);
    hemi.groundColor.copy(skyUniforms.low.value).multiplyScalar(0.7);
    const h = lerp(A.hemi, B.hemi, k);
    hemi.intensity = h;
    scene.environmentIntensity = h * 0.35;
    sun.color.lerpColors(A.sun, B.sun, k);
    const [az, el, power] = A.dir.map((v, q) => lerp(v, B.dir[q], k));
    sun.intensity = power;
    // Shadow frustum tightens on the floor in frame, opens for the wides
    const near = smoothstep(p, 0.5, 1) * (1 - smoothstep(p, 6.5, 7));
    const reach = lerp(36, 17, near);
    sun.target.position.set(0, lerp(14, look.y, near), 0);
    dir.set(Math.sin(degToRad(az)) * Math.cos(degToRad(el)), Math.sin(degToRad(el)), Math.cos(degToRad(az)) * Math.cos(degToRad(el)));
    sun.position.copy(sun.target.position).addScaledVector(dir, 70);
    Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 10, far: 150 });
    sun.shadow.camera.updateProjectionMatrix();
    const lamp = lerp(A.lamp, B.lamp, k);
    city.windows.color.setScalar(lerp(0.38, 1.15, smoothstep(lamp, 0.55, 1.35)));
    lamps.forEach((l, q) => { l.intensity = 30 * lamp * (floors[q].open ? 1.5 : 1); });
    heat.intensity = 60 + (reduced ? 0 : Math.sin(t * 9) * 5 + Math.sin(t * 23) * 3);
    onSky?.(scene.fog.color, skyUniforms.top.value);
  }

  // Opening: each storey lands on the one below
  const dropStart = 0.25;
  let intro = reduced ? 99 : 0;
  function assemble(dt) {
    if (intro > 5) return 0;
    intro += dt;
    let shake = 0;
    floors.forEach((f, i) => {
      const t = intro - dropStart - i * 0.36;
      const u = clamp(t / 0.62, 0, 1);
      f.group.position.y = f.y + (1 - u * u) * 62;
      f.group.visible = t > 0;
      const after = t - 0.62;
      if (after > 0) shake += Math.exp(-after * 9) * Math.sin(after * 55) * 0.2;
    });
    return shake;
  }

  let goal = 0, now = 0, time = 12, last = 0, raf = 0, active = false, dirty = true, ready = false;
  let slow = 0, counted = 0, stage = 0;

  let frame = 0;
  function draw(dt) {
    // Shadows move slowly enough to refresh every other frame
    if (reduced || intro < 5 || frame++ % 2 === 0) renderer.shadowMap.needsUpdate = true;
    const shake = assemble(dt);
    frameCamera(now, time);
    camera.position.y += shake;
    light(now, time);
    const focus = now - 1;
    for (const [i, o] of tickers) if (now < 1 || now > 6.6 || Math.abs(focus - i) < 1.6) o.userData.tick(time, o);
    if (composer) composer.render(dt); else renderer.render(scene, camera);
    if (!ready) { ready = true; onReady?.(); }
  }

  function loop(ms) {
    if (!active) return;
    raf = requestAnimationFrame(loop);
    const raw = (ms - last) / 1000;
    last = ms;
    const dt = clamp(raw, 0, 0.05);
    if (reduced) {
      const snap = Math.floor(goal + 0.25) + 0.25;
      if (snap !== now || dirty) { now = snap; dirty = false; draw(0); }
      return;
    }
    now += (goal - now) * (1 - Math.exp(-dt * 5.5));
    time += dt;
    draw(dt);
    // After the intro, step quality down in stages if this machine cannot keep up
    if (intro > 5 && stage < 2 && raw < 0.5) {
      counted++;
      if (raw > 0.024) slow++;
      if (counted === 90) {
        if (slow > 40) {
          stage++;
          if (stage === 1) ratio = Math.min(ratio, 1.2);
          else { composer?.dispose(); composer = null; }
          resize();
        } else stage = 2;
        counted = slow = 0;
      }
    }
  }

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  return {
    setProgress(p) { goal = p; },
    setActive(on) {
      if (on === active) return;
      active = on;
      if (on) { last = performance.now(); raf = requestAnimationFrame(loop); } else cancelAnimationFrame(raf);
    },
    dispose() {
      active = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      city.windows.dispose();
      composer?.dispose();
      renderer.dispose();
      // Shared materials are module level; geometry is not
      scene.traverse((o) => o.geometry?.dispose());
    },
  };
}
