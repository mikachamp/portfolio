// "How it connects": a light 3D graph of projects, skill areas and learning sources.
// Labels only. Data is the hand-checked data/graph.json (never read from the vault).
// Phones and reduced motion get a simple 2D list instead of WebGL.
const box = document.getElementById('graph');
if (box) init();

async function init() {
  let data;
  try { data = await (await fetch('data/graph.json')).json(); } catch (e) { return; }
  const byId = Object.fromEntries(data.nodes.map(n => [n.id, n]));
  const small = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (small || still || !webgl()) return flat(data, byId);
  try { await three(data, byId); } catch (e) { box.replaceChildren(); flat(data, byId); }
}

function webgl() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
}

// 2D fallback: each skill area and learning source with the projects it links to.
function flat(data, byId, hidden) {
  if (!hidden) { box.classList.add('flat'); box.closest('.gsec')?.classList.add('is-flat'); }
  const hubs = data.nodes.filter(n => n.type !== 'project');
  const ul = document.createElement('ul');
  ul.className = hidden ? 'gflat sr' : 'gflat'; // desktop: the same links as a list for screen readers and keyboards
  for (const h of hubs) {
    const li = document.createElement('li');
    const b = document.createElement('b'); b.className = 't-' + h.type; b.textContent = h.label; li.appendChild(b);
    const wrap = document.createElement('span');
    for (const [a, z] of data.links) {
      const other = a === h.id ? z : z === h.id ? a : null;
      if (!other) continue;
      const n = byId[other];
      const el = document.createElement(n.href ? 'a' : 'span');
      if (n.href) el.href = n.href;
      el.className = 't-' + n.type; el.textContent = n.label; wrap.appendChild(el);
    }
    li.appendChild(wrap); ul.appendChild(li);
  }
  box.appendChild(ul);
}

async function three(data, byId) {
  const THREE = await import('../vendor/three/three.module.min.js');
  const nodes = data.nodes, N = nodes.length;
  const idx = Object.fromEntries(nodes.map((n, i) => [n.id, i]));
  const edges = data.links.map(([a, b]) => [idx[a], idx[b]]);

  // Tiny deterministic force layout, run once.
  const P = nodes.map((n, i) => {
    const r = n.type === 'project' ? 5 : 2, t = i * 2.399, y = 1 - (2 * (i + .5)) / N;
    const s = Math.sqrt(1 - y * y);
    return new THREE.Vector3(Math.cos(t) * s * r, y * r, Math.sin(t) * s * r);
  });
  const d = new THREE.Vector3();
  for (let it = 0; it < 300; it++) {
    const F = P.map(() => new THREE.Vector3());
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      d.subVectors(P[i], P[j]); const l2 = Math.max(d.lengthSq(), .01);
      d.multiplyScalar(6 / l2 / Math.sqrt(l2)); F[i].add(d); F[j].sub(d);
    }
    for (const [a, b] of edges) {
      d.subVectors(P[b], P[a]); const l = d.length(); d.multiplyScalar((l - 3.4) * .06 / Math.max(l, .01));
      F[a].add(d); F[b].sub(d);
    }
    P.forEach((p, i) => { F[i].addScaledVector(p, -.01); p.addScaledVector(F[i], .5); });
  }
  const c = new THREE.Vector3(); P.forEach(p => c.add(p)); c.divideScalar(N); P.forEach(p => p.sub(c));
  // Lay the long axis sideways to fit the wide box, then frame the height.
  const ext = k => Math.max(...P.map(p => Math.abs(p[k])));
  if (ext('y') > ext('x')) P.forEach(p => p.set(p.y, p.x, p.z));
  P.forEach(p => { p.x *= 1.25; });
  const rad = Math.max(ext('y'), ext('x') / 2.6) + 1;

  flat(data, byId, true);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.domElement.setAttribute('aria-hidden', 'true');
  box.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(40, 2, .1, 200);
  cam.position.set(0, 0, rad / Math.tan(Math.PI / 9) * 1.15);
  cam.updateMatrixWorld(); // names are placed before the first frame is drawn
  const group = new THREE.Group(); scene.add(group);

  const col = { skill: 0xff9d42, source: 0x7cc4ff, project: 0xeeece6 };
  const size = { skill: .55, source: .45, project: .3 };
  const geo = new THREE.SphereGeometry(1, 24, 16);
  const meshes = nodes.map((n, i) => {
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col[n.type], transparent: true }));
    m.scale.setScalar(size[n.type]); m.position.copy(P[i]); m.userData.i = i; group.add(m); return m;
  });

  const lpos = new Float32Array(edges.length * 6), lcol = new Float32Array(edges.length * 6);
  edges.forEach(([a, b], k) => { P[a].toArray(lpos, k * 6); P[b].toArray(lpos, k * 6 + 3); });
  const lg = new THREE.BufferGeometry();
  lg.setAttribute('position', new THREE.BufferAttribute(lpos, 3));
  lg.setAttribute('color', new THREE.BufferAttribute(lcol, 3));
  group.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ vertexColors: true })));

  const layer = document.createElement('div'); layer.className = 'glabels'; layer.setAttribute('aria-hidden', 'true'); box.appendChild(layer);
  const labels = nodes.map(n => {
    const el = document.createElement('span'); el.className = 'gl t-' + n.type; el.textContent = n.label;
    layer.appendChild(el); return el;
  });

  let hover = -1;
  const dim = new THREE.Color(0x3a3d44), lit = new THREE.Color(0xff9d42), base = new THREE.Color(0x5b5f68);
  function paint() {
    const on = new Set([hover]);
    edges.forEach(([a, b], k) => {
      const hit = hover >= 0 && (a === hover || b === hover);
      if (hit) { on.add(a); on.add(b); }
      const cc = hover < 0 ? base : hit ? lit : dim;
      cc.toArray(lcol, k * 6); cc.toArray(lcol, k * 6 + 3);
    });
    lg.attributes.color.needsUpdate = true;
    meshes.forEach((m, i) => { const o = hover < 0 || on.has(i); m.material.opacity = o ? 1 : .25; labels[i].classList.toggle('dim', !o); labels[i].classList.toggle('hot', i === hover); });
    box.style.cursor = hover >= 0 && nodes[hover].href ? 'pointer' : 'default';
    need = true; if (typeof loop === 'function' && started) loop();
  }

  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  function pick(e) {
    const r = renderer.domElement.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, cam);
    const h = ray.intersectObjects(meshes)[0];
    return h ? h.object.userData.i : -1;
  }
  renderer.domElement.addEventListener('pointermove', e => { const i = pick(e); if (i !== hover) { hover = i; paint(); } });
  renderer.domElement.addEventListener('pointerleave', () => { hover = -1; paint(); });
  renderer.domElement.addEventListener('click', e => { const i = pick(e); if (i >= 0 && nodes[i].href) location.href = nodes[i].href; });

  function resize() {
    const w = box.clientWidth, h = box.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (started) place(); need = true; if (started) loop();
  }
  new ResizeObserver(resize).observe(box);

  let visible = true, need = true, last = performance.now(), raf = 0, started = false;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) loop(); }).observe(box);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) loop(); });

  const v = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  const TURN = .4; // radians: 5 s of slow turning
  let spots = null, turns = false;

  // Give every name one fixed spot beside its dot (T-0278). A set of spots counts only if no name overlaps
  // another name, a dot or the frame at any of the given angles. Returns null when there is no such set.
  function solve(angles) {
    const w = box.clientWidth, h = box.clientHeight, sizes = labels.map(el => [el.offsetWidth, el.offsetHeight]);
    const at = angles.map(a => P.map((p, i) => {
      v.copy(p).applyAxisAngle(Y, a); const dist = cam.position.z - v.z; v.project(cam);
      return { x: (v.x * .5 + .5) * w, y: (-v.y * .5 + .5) * h, r: size[nodes[i].type] / dist / Math.tan(Math.PI / 9) * h / 2 };
    }));
    const options = sizes.map(([lw, lh], i) => {
      const r = Math.max(...at.map(q => q[i].r)) + 4, list = [];
      for (const far of [0, 14, 28]) {
        const k = r + far, s = k * .7;
        list.push([-lw / 2, k], [-lw / 2, -k - lh], [k, -lh / 2], [-k - lw, -lh / 2], [s, s], [-s - lw, s], [s, -s - lh], [-s - lw, -s - lh]);
      }
      return list;
    });
    const rects = options.map((list, i) => list.map(([x, y]) => at.map(q => {
      const l = q[i].x + x, t = q[i].y + y; return [l, t, l + sizes[i][0], t + sizes[i][1]];
    })));
    // Faults that do not depend on the other names: outside the frame, or on top of a dot.
    const fixed = rects.map(list => list.map(by => {
      let n = 0;
      by.forEach(([l, t, r, b], a) => {
        if (l < 6 || t < 6 || r > w - 6 || b > h - 6) n++;
        for (const q of at[a]) if (l < q.x + q.r + 1 && r > q.x - q.r - 1 && t < q.y + q.r + 1 && b > q.y - q.r - 1) n++;
      });
      return n;
    }));
    const clash = (A, B) => { let n = 0; for (let a = 0; a < A.length; a++) if (A[a][0] < B[a][2] + 6 && A[a][2] > B[a][0] - 6 && A[a][1] < B[a][3] + 1 && A[a][3] > B[a][1] - 1) n++; return n; };
    let seed = 7; const rnd = n => (seed = (seed * 16807) % 2147483647) % n;
    for (let run = 0; run < 24; run++) {
      const pick = options.map(o => run ? rnd(o.length) : 0);
      for (let pass = 0; pass < 14; pass++) {
        let faults = 0, moved = false;
        for (let i = 0; i < N; i++) {
          let best = 0, cost = Infinity, bad = 0;
          for (let o = 0; o < options[i].length; o++) {
            let n = fixed[i][o];
            for (let j = 0; j < N; j++) if (j !== i) n += clash(rects[i][o], rects[j][pick[j]]);
            const c = n * 100 + o; if (c < cost) { cost = c; best = o; bad = n; }
          }
          faults += bad; if (best !== pick[i]) { pick[i] = best; moved = true; }
        }
        if (!moved) { if (!faults) return pick.map((o, i) => options[i][o]); break; }
      }
    }
    return null;
  }
  // Turn only if every name stays clear the whole way round; otherwise hold the map still.
  function place() {
    const step = 12;
    spots = solve(Array.from({ length: step + 1 }, (_, k) => TURN * k / step)); turns = !!spots;
    if (!turns) { group.rotation.y = 0; spots = solve([0]); }
    return !!spots;
  }

  function render() {
    renderer.render(scene, cam);
    const w = box.clientWidth, h = box.clientHeight;
    meshes.forEach((m, i) => {
      m.getWorldPosition(v).project(cam);
      const [x, y] = spots ? spots[i] : [8, -9];
      labels[i].style.transform = `translate(${(v.x * .5 + .5) * w + x}px, ${(-v.y * .5 + .5) * h + y}px)`;
    });
  }
  function loop() {
    if (raf) return;
    raf = requestAnimationFrame(function tick(t) {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min(t - last, 50); last = t;
      // turn slowly for 5 s, then hold still (WCAG 2.2.2: nothing moves on its own for longer)
      if (turns && hover < 0 && group.rotation.y < TURN) group.rotation.y = Math.min(TURN, group.rotation.y + dt * TURN / 5000);
      else if (!need) return; // nothing changed: stop the loop until a hover or resize asks for a frame
      render(); need = false;
      loop();
    });
  }
  await document.fonts.ready; // names are measured, so the real font must be in first
  paint(); resize(); if (!place()) throw new Error('names do not fit'); render(); box.classList.add('ready'); started = true; loop();
}
