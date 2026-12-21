/**
 * "Follow 100 visitors": a small three.js scene for the Wrena Media homepage.
 *
 * 100 little people walk a winding path through three doorways (product page, cart,
 * checkout) towards a stage (the order). At the stop where they give up, a visitor pauses,
 * looks around, then turns away, slumps and wanders off in hot pink. The ones who order
 * jump for joy, turn green, pick up a shopping bag in each hand and join the crowd on the stage, where
 * they keep bouncing.
 *
 * The visitors are the same people in both runs: each has a fixed patience rank, so
 * "After the fixes" replays the same crowd. The doorways turn yellow, the path opens up,
 * and the crowd on the stage grows. The numbers are an illustration, and the page says so.
 *
 * Motion only runs while the scene is on screen. With reduced motion, a still frame of the
 * finished run is drawn instead.
 */
import {
  Scene, OrthographicCamera, WebGLRenderer, Color, CapsuleGeometry, SphereGeometry, BoxGeometry, TorusGeometry,
  CylinderGeometry, PlaneGeometry, BufferGeometry, BufferAttribute, MeshStandardMaterial, ShadowMaterial,
  LineDashedMaterial, LineBasicMaterial, Line, Mesh, InstancedMesh, Object3D, HemisphereLight, DirectionalLight,
  Vector2, Vector3, PCFSoftShadowMap, DoubleSide,
} from 'three';

const INK = 0x0d1416, YELLOW = 0xf4c851, HOT = 0xe32a58, GREEN = 0x51a763, WHITE = 0xffffff, PATH = 0xeef0f1;

// Visitors who reach each stop, out of 100: product page, cart, checkout, order
export const RUNS = {
  before: { label: 'Before the fixes', reach: [100, 9, 4, 2], pinch: 1.5 },
  after: { label: 'After the fixes', reach: [100, 18, 11, 6], pinch: 0.35 },
};

const STOP_X = [5, 13, 21, 29.8];           // three doorways, then the stage
const END_X = 27.2;                           // where the path ends
const N = 100, SPAWN_EVERY = 0.09, SPEED = 5.2, BASE_W = 3.6, H = 0.14;

// The path: gently winding in depth
const pz = (x) => 1.5 * Math.sin((x / 30) * Math.PI * 1.5 + 0.4);
const pdz = (x) => 1.5 * Math.cos((x / 30) * Math.PI * 1.5 + 0.4) * (Math.PI * 1.5) / 30;
const width = (x, pinch) => BASE_W - pinch * STOP_X.slice(0, 3).reduce((s, sx) => s + Math.exp(-(((x - sx) / 1.3) ** 2)), 0);
const across = (x) => new Vector2(-pdz(x), 1).normalize();

const STAGE = new Vector3(STOP_X[3], 0, 0.4), STAGE_R = 2.1, STAGE_H = 0.45;
// spots on the stage, filled from the middle out
const SPOTS = [[0, 0], [0.8, 0.35], [-0.8, 0.3], [0.15, -0.85], [0.35, 0.95], [-0.55, -0.7], [1.2, -0.45], [-1.2, -0.3], [-0.3, 1.2], [1.05, 0.95]];

function ranks(seed) {
  // a fixed shuffle of patience ranks, so a run plays the same way every time
  const a = [...Array(N).keys()];
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
// fate = index of the stop where a visitor with this rank leaves (0..2), or 3 when they order
const fateOf = (rank, reach) => (rank < reach[3] ? 3 : rank < reach[2] ? 2 : rank < reach[1] ? 1 : 0);
const ease = (k) => k * k * (3 - 2 * k);

export function mount(root, opts = {}) {
  const canvas = root.querySelector('canvas');
  const labels = [...root.querySelectorAll('[data-stop]')];
  const stats = [...root.querySelectorAll('[data-stat]')];
  const buttons = [...root.querySelectorAll('[data-run]')];
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = opts.reducedMotion ?? mq.matches;

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: !!opts.still });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  scene.add(new HemisphereLight(WHITE, 0xd9dee0, 2.1));
  const sun = new DirectionalLight(WHITE, 2.3);
  sun.position.set(8, 22, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 14, bottom: -14, near: 1, far: 60 });
  sun.target.position.set(16, 0, 0);
  scene.add(sun, sun.target);
  const disposables = [];
  const keep = (x) => { disposables.push(x); return x; };

  // Soft shadows land on an invisible floor
  const floor = new Mesh(keep(new PlaneGeometry(80, 40)), keep(new ShadowMaterial({ opacity: 0.13 })));
  floor.rotation.x = -Math.PI / 2; floor.position.set(16, -0.01, 0); floor.receiveShadow = true;
  scene.add(floor);

  // The path: a low walkway whose width follows the pinches, rebuilt while it changes
  const SEG = 120, X0 = -2;
  const ribbonGeo = keep(new BufferGeometry());
  const rPos = new Float32Array((SEG + 1) * 2 * 3);
  const idx = [];
  for (let i = 0; i < SEG; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  ribbonGeo.setIndex(idx);
  ribbonGeo.setAttribute('position', new BufferAttribute(rPos, 3));
  const ribbon = new Mesh(ribbonGeo, keep(new MeshStandardMaterial({ color: PATH, roughness: 0.9, side: DoubleSide })));
  ribbon.receiveShadow = true;
  scene.add(ribbon);
  const edgeGeos = [keep(new BufferGeometry()), keep(new BufferGeometry())];
  const ePos = [new Float32Array((SEG + 1) * 3), new Float32Array((SEG + 1) * 3)];
  const edgeMat = keep(new LineBasicMaterial({ color: INK }));
  edgeGeos.forEach((g, k) => { g.setAttribute('position', new BufferAttribute(ePos[k], 3)); scene.add(new Line(g, edgeMat)); });
  // a dashed centre line that drifts forward, so the walkway itself reads as moving
  const centre = [];
  for (let i = 0; i <= SEG; i++) { const x = X0 + ((END_X - X0) * i) / SEG; centre.push(new Vector3(x, H + 0.01, pz(x))); }
  const dashGeo = keep(new BufferGeometry().setFromPoints(centre));
  const dash = new Line(dashGeo, keep(new LineDashedMaterial({ color: INK, dashSize: 0.35, gapSize: 0.55, transparent: true, opacity: 0.3 })));
  dash.computeLineDistances();
  scene.add(dash);
  const dashDist = dashGeo.getAttribute('lineDistance');
  const dashBase = Float32Array.from(dashDist.array);

  function buildRibbon(pinch) {
    for (let i = 0; i <= SEG; i++) {
      const x = X0 + ((END_X - X0) * i) / SEG, z = pz(x), w = width(x, pinch) / 2, n = across(x);
      const ax = x + n.x * w, az = z + n.y * w, bx = x - n.x * w, bz = z - n.y * w;
      rPos.set([ax, H, az, bx, H, bz], i * 6);
      ePos[0].set([ax, H + 0.005, az], i * 3); ePos[1].set([bx, H + 0.005, bz], i * 3);
    }
    ribbonGeo.attributes.position.needsUpdate = true;
    ribbonGeo.computeVertexNormals();
    ribbonGeo.computeBoundingSphere();
    edgeGeos.forEach((g) => { g.attributes.position.needsUpdate = true; g.computeBoundingSphere(); });
  }

  // Doorways: rounded arches across the path
  const doorMat = keep(new MeshStandardMaterial({ color: INK, roughness: 0.45, metalness: 0.15 }));
  const archGeo = keep(new TorusGeometry(1.9, 0.12, 12, 48, Math.PI));
  const postGeo = keep(new CylinderGeometry(0.12, 0.12, 1.2, 12));
  const doors = STOP_X.slice(0, 3).map((x) => {
    const d = new Object3D();
    const arch = new Mesh(archGeo, doorMat); arch.position.y = 1.2; arch.castShadow = true; d.add(arch);
    [-1.9, 1.9].forEach((px) => { const p = new Mesh(postGeo, doorMat); p.position.set(px, 0.6, 0); p.castShadow = true; d.add(p); });
    d.position.set(x, H, pz(x));
    d.rotation.y = Math.atan2(-pdz(x), 1) + Math.PI / 2;   // stand across the path
    scene.add(d);
    return d;
  });

  // The stage where buyers gather
  const stage = new Mesh(keep(new CylinderGeometry(STAGE_R, STAGE_R + 0.15, STAGE_H, 40)), keep(new MeshStandardMaterial({ color: INK, roughness: 0.5 })));
  stage.position.set(STAGE.x, STAGE_H / 2, STAGE.z); stage.castShadow = true; stage.receiveShadow = true;
  const stageTop = new Mesh(keep(new CylinderGeometry(STAGE_R - 0.12, STAGE_R - 0.12, 0.03, 40)), keep(new MeshStandardMaterial({ color: PATH, roughness: 0.7 })));
  const rim = new Mesh(keep(new TorusGeometry(STAGE_R - 0.06, 0.07, 8, 60)), keep(new MeshStandardMaterial({ color: GREEN, roughness: 0.5 })));
  rim.rotation.x = Math.PI / 2; rim.position.set(STAGE.x, STAGE_H + 0.02, STAGE.z);
  stageTop.position.set(STAGE.x, STAGE_H + 0.015, STAGE.z); stageTop.receiveShadow = true;
  scene.add(stage, stageTop, rim);

  // People: a body and a head each, plus a shopping bag for buyers
  const bodyGeo = keep(new CapsuleGeometry(0.24, 0.5, 4, 10));
  const headGeo = keep(new SphereGeometry(0.23, 14, 10));
  const bagGeo = keep(new BoxGeometry(0.4, 0.44, 0.17));
  const handleGeo = keep(new TorusGeometry(0.11, 0.025, 6, 16, Math.PI));
  const bodies = new InstancedMesh(bodyGeo, keep(new MeshStandardMaterial({ color: WHITE, roughness: 0.55 })), N);
  const heads = new InstancedMesh(headGeo, keep(new MeshStandardMaterial({ color: WHITE, roughness: 0.5 })), N);
  // two shopping bags per buyer, one in each hand, each with a handle
  const bags = new InstancedMesh(bagGeo, keep(new MeshStandardMaterial({ color: YELLOW, roughness: 0.6 })), N * 2);
  const handles = new InstancedMesh(handleGeo, keep(new MeshStandardMaterial({ color: INK, roughness: 0.4 })), N * 2);
  // instances start parked out of sight, so skip the one-time bounds check that would hide them
  [bodies, heads, bags, handles].forEach((m) => { m.castShadow = true; m.frustumCulled = false; scene.add(m); });
  const dummy = new Object3D();
  const cYellow = new Color(YELLOW), cHot = new Color(HOT), cGreen = new Color(GREEN), cInk = new Color(INK);
  const cHeadY = new Color(0xf9dc8d), cHeadH = new Color(0xf07c97), cHeadG = new Color(0x93cc9f), cDoor = new Color();

  const rank = ranks(11);
  let run = 'before', people = [], clock = 0, spawned = 0, done = 0, hold = 0, ordered = 0, t = 0;
  let pinch = RUNS.before.pinch, fix = 0;
  const counts = [0, 0, 0];

  function reset(name) {
    run = name;
    const R = RUNS[run].reach;
    people = rank.map((r, i) => ({
      fate: fateOf(r, R), lane: (((i * 37) % 11) / 10 - 0.5) * 0.8, speed: SPEED * (0.85 + ((i * 53) % 10) / 33),
      x: X0, y: H, z: 0, yaw: 0, tilt: 0, hop: 0, look: 0, state: 'wait', s: X0, age: 0, slot: -1, passed: 0, phase: i * 1.7,
    }));
    clock = 0; spawned = 0; done = 0; hold = 0; ordered = 0;
    counts.fill(0);
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.run === run)));
    writeStats(false);
  }

  function writeStats(final) {
    const r = RUNS[run].reach;
    const vals = final ? [r[1], r[2], r[3]] : counts;
    stats.forEach((el, i) => { el.textContent = String(vals[i]); });
  }

  function place(p, x) {
    const w = Math.max(0.3, width(x, pinch) / 2 - 0.45), n = across(x);
    p.x = x + n.x * p.lane * 2 * w; p.z = pz(x) + n.y * p.lane * 2 * w;
  }

  function step(dt) {
    t += dt; clock += dt;
    const goal = RUNS[run].pinch, gfix = run === 'after' ? 1 : 0;
    if (Math.abs(pinch - goal) > 0.001 || Math.abs(fix - gfix) > 0.001) {
      pinch += (goal - pinch) * Math.min(1, dt * 3); fix += (gfix - fix) * Math.min(1, dt * 3);
      buildRibbon(pinch);
    }
    dashDist.array.forEach((_, i) => { dashDist.array[i] = dashBase[i] - t * 1.2; });
    dashDist.needsUpdate = true;

    while (spawned < N && clock >= spawned * SPAWN_EVERY) { people[spawned].state = 'walk'; spawned++; }
    for (const p of people) {
      p.age += dt;
      if (p.state === 'walk') {
        p.s += p.speed * dt; place(p, p.s); p.y = H;
        p.yaw = Math.atan2(-pdz(p.s), 1); p.hop = Math.abs(Math.sin(p.s * 3.2 + p.phase)) * 0.12; p.tilt = 0.08;
        for (let i = 1; i < 3; i++) if (p.fate >= i && p.s >= STOP_X[i] && p.passed < i) { p.passed = i; counts[i - 1]++; }
        if (p.fate < 3 && p.s >= STOP_X[p.fate] - 0.6) { p.state = 'doubt'; p.age = 0; }
        if (p.fate === 3 && p.s >= END_X) {
          p.state = 'climb'; p.age = 0; p.slot = ordered++; p.from = new Vector3(p.x, p.y, p.z);
          if (p.passed < 3) { p.passed = 3; counts[2]++; }
        }
      } else if (p.state === 'doubt') {
        // stop at the doorway and look around
        p.hop = 0; p.tilt = 0; p.look = Math.sin(p.age * 7) * 0.7;
        if (p.age > 0.75) {
          p.state = 'leave'; p.age = 0; p.look = 0;
          const side = p.lane >= 0 ? 1 : -1, n = across(p.x);
          p.dir = new Vector2(n.x * side * 0.8 - 0.45, n.y * side).normalize();   // turn away, slightly back
          p.yaw0 = p.yaw;
        }
      } else if (p.state === 'leave') {
        // turn, slump, wander off slowly and fade into the distance
        const turn = Math.min(1, p.age / 0.4), target = Math.atan2(-p.dir.y, p.dir.x);
        p.yaw = p.yaw0 + (target - p.yaw0) * ease(turn);
        p.tilt = 0.35 * turn;
        if (p.age > 0.3) { p.x += p.dir.x * 1.6 * dt; p.z += p.dir.y * 1.6 * dt; }
        p.hop = Math.abs(Math.sin(p.age * 5 + p.phase)) * 0.05;
        if (Math.abs(p.z - pz(p.x)) > width(p.x, pinch) / 2) p.y = Math.max(0, p.y - dt * 1.5);
        if (p.age > 3) { p.state = 'gone'; done++; }
      } else if (p.state === 'climb') {
        // a joyful jump up onto the stage, then a spin to face the viewer
        const k = Math.min(1, p.age / 0.8), sp = SPOTS[p.slot % SPOTS.length];
        const to = new Vector3(STAGE.x + sp[0], STAGE_H + 0.02, STAGE.z + sp[1]);
        p.x = p.from.x + (to.x - p.from.x) * ease(k); p.z = p.from.z + (to.z - p.from.z) * ease(k);
        p.y = p.from.y + (to.y - p.from.y) * k; p.hop = Math.sin(k * Math.PI) * 1.4;
        p.yaw = Math.atan2(-pdz(END_X), 1) + k * Math.PI * 2.25; p.tilt = 0;
        if (k >= 1) { p.state = 'cheer'; p.age = 0; done++; }
      } else if (p.state === 'cheer') {
        // keep bouncing on the stage
        p.hop = Math.max(0, Math.sin(t * 6 + p.phase)) * 0.28;
      }
    }
    if (done >= N) { writeStats(true); hold += dt; if (hold > 4.5) reset(run); } else writeStats(false);
  }

  function draw() {
    cDoor.copy(cInk).lerp(cYellow, fix);
    doorMat.color.copy(cDoor);
    people.forEach((p, i) => {
      const hidden = p.state === 'wait' || p.state === 'gone';
      const fade = p.state === 'leave' ? Math.max(0, 1 - Math.max(0, p.age - 1.8) / 1.2) : 1;
      const happy = p.state === 'climb' || p.state === 'cheer';
      const sad = p.state === 'leave';
      // body: leans forward when walking, slumps when leaving
      dummy.position.set(p.x, hidden ? -50 : p.y + p.hop + 0.49 * fade, p.z);
      dummy.rotation.set(0, p.yaw, 0);
      dummy.rotateZ(-p.tilt);
      dummy.scale.setScalar(fade);
      dummy.updateMatrix();
      bodies.setMatrixAt(i, dummy.matrix);
      bodies.setColorAt(i, sad ? cHot : happy ? cGreen : cYellow);
      // head: sits on the body, droops when sad, turns when looking around
      const hx = Math.sin(p.tilt) * 0.74, hy = Math.cos(p.tilt) * 0.74;
      dummy.position.set(p.x + Math.cos(p.yaw) * hx * fade, hidden ? -50 : p.y + p.hop + (0.49 + hy - (sad ? 0.06 : 0)) * fade, p.z - Math.sin(p.yaw) * hx * fade);
      dummy.rotation.set(0, p.yaw + p.look, 0);
      dummy.updateMatrix();
      heads.setMatrixAt(i, dummy.matrix);
      heads.setColorAt(i, sad ? cHeadH : happy ? cHeadG : cHeadY);
      // shopping bags swing from both hands once a buyer has ordered
      const shop = p.state === 'climb' || p.state === 'cheer';
      for (let k = 0; k < 2; k++) {
        const sgn = k ? 1 : -1, sway = Math.sin(t * 6 + p.phase + k) * 0.18;
        const side = new Vector3(Math.sin(p.yaw), 0, Math.cos(p.yaw)).multiplyScalar(0.44 * sgn);
        const by = p.y + p.hop + 0.34;
        dummy.position.set(p.x + side.x, shop ? by : -50, p.z + side.z);
        dummy.rotation.set(sway, p.yaw, 0);
        dummy.scale.setScalar(shop ? 1 : 0.001);
        dummy.updateMatrix();
        bags.setMatrixAt(i * 2 + k, dummy.matrix);
        dummy.position.y = shop ? by + 0.22 : -50;
        dummy.updateMatrix();
        handles.setMatrixAt(i * 2 + k, dummy.matrix);
      }
    });
    [bodies, heads, bags, handles].forEach((m) => { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
    renderer.render(scene, camera);
  }

  function layout() {
    const w = root.clientWidth, h = canvas.clientHeight || 380;
    renderer.setSize(w, h, false);
    // fit the path across the width; phones get a tighter crop
    const halfW = w < 600 ? 16.6 : 18.4, halfH = halfW * (h / w);
    camera.left = -halfW; camera.right = halfW; camera.top = halfH; camera.bottom = -halfH;
    const cx = w < 600 ? 15.3 : 14.6;
    camera.position.set(cx - 6, 16, 30); camera.lookAt(cx, w < 600 ? 2.4 : 1.1, 0);
    camera.updateProjectionMatrix();
    labels.forEach((el, i) => {
      const x = STOP_X[i], v = new Vector3(x, 0, (i === 3 ? STAGE.z : pz(x)) + 2.4).project(camera);
      el.style.left = `${((v.x + 1) / 2) * 100}%`;
    });
  }

  function still() {
    // finished run, frozen: a few people walking away from each doorway, buyers on the stage
    pinch = RUNS[run].pinch; fix = run === 'after' ? 1 : 0; buildRibbon(pinch);
    let k = 0;
    people.forEach((p, i) => {
      if (p.fate < 3) {
        const show = i % 9 === 0 || p.fate > 0;
        const side = p.lane >= 0 ? 1 : -1, n = across(STOP_X[p.fate]), d = 1.2 + ((i * 17) % 10) / 4;
        p.state = show ? 'leave' : 'gone'; p.age = 1;
        p.x = STOP_X[p.fate] - 0.4 - d * 0.4 + n.x * side * d; p.z = pz(STOP_X[p.fate]) + n.y * side * d; p.y = 0;
        p.yaw = Math.atan2(-n.y * side, n.x * side - 0.45); p.tilt = 0.35; p.hop = 0;
      } else {
        const sp = SPOTS[k % SPOTS.length]; p.slot = k++;
        p.state = 'cheer'; p.x = STAGE.x + sp[0]; p.z = STAGE.z + sp[1]; p.y = STAGE_H + 0.02; p.yaw = -0.6 + i; p.hop = 0.1;
      }
    });
    writeStats(true);
    draw();
  }

  buttons.forEach((b) => b.addEventListener('click', () => { reset(b.dataset.run); if (reduced || opts.still) still(); }));

  let raf = 0, last = 0, visible = false;
  const loop = (now) => {
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    step(dt); draw();
    raf = visible ? requestAnimationFrame(loop) : 0;
  };
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf && !reduced && !opts.still) { last = 0; raf = requestAnimationFrame(loop); }
  }, { threshold: 0.15 });

  const ro = new ResizeObserver(() => { layout(); if (reduced || opts.still) draw(); });
  ro.observe(root);
  reset('before');
  buildRibbon(pinch);
  layout();
  if (reduced || opts.still) still(); else io.observe(root);

  const onPref = () => { reduced = mq.matches; if (reduced) { cancelAnimationFrame(raf); raf = 0; reset(run); still(); } else if (visible && !raf) { reset(run); raf = requestAnimationFrame(loop); } };
  mq.addEventListener('change', onPref);
  return () => {
    cancelAnimationFrame(raf); mq.removeEventListener('change', onPref); io.disconnect(); ro.disconnect();
    renderer.dispose(); disposables.forEach((d) => d.dispose()); bodies.dispose(); heads.dispose(); bags.dispose(); handles.dispose();
  };
}
