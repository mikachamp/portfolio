// Buttons that turn and zoom a 3D view, so the camera can be moved without dragging (WCAG 2.5.7).
// getRig() returns { camera, controls } for the view that is on screen now (OrbitControls).
// opts.top: put the buttons in a row at the top right instead of a column at the right middle
// (for pages whose own control panel sits at the right middle). opts.phoneTop: the row's top below 700px wide.
export function orbitButtons (getRig, opts = {}) {
  const bar = document.createElement('div')
  bar.className = 'orbit-btns'
  bar.setAttribute('role', 'group')
  bar.setAttribute('aria-label', 'Move the 3D view')
  Object.assign(bar.style, { position: 'fixed', right: '12px', zIndex: '3', display: 'flex', gap: '6px' })
  if (opts.top) {
    const mq = matchMedia('(max-width: 700px)')
    const place = () => { bar.style.top = mq.matches ? (opts.phoneTop || opts.top) : opts.top }
    bar.style.flexDirection = 'row'; place(); mq.addEventListener('change', place)
  } else Object.assign(bar.style, { bottom: '50%', transform: 'translateY(50%)', flexDirection: 'column' })
  const move = (fn) => {
    const rig = getRig(); if (!rig || !rig.camera || !rig.controls) return
    const { camera, controls } = rig
    controls.dispatchEvent({ type: 'start' }) // pages stop auto-follow and tweens on start, as for a drag
    const off = camera.position.clone().sub(controls.target)
    fn(off, controls, camera)
    camera.position.copy(controls.target).add(off)
    controls.update()
    controls.dispatchEvent({ type: 'end' })
  }
  const add = (label, text, fn) => {
    const b = document.createElement('button')
    b.type = 'button'; b.textContent = text; b.setAttribute('aria-label', label); b.title = label
    Object.assign(b.style, { width: '44px', height: '44px', borderRadius: '12px', border: '1px solid rgba(255,255,255,.25)', background: 'rgba(11,12,14,.82)', color: '#eeece6', font: '600 18px system-ui, sans-serif', cursor: 'pointer' })
    b.addEventListener('click', () => move(fn))
    bar.appendChild(b)
  }
  const turn = (a) => (off, c, cam) => off.applyAxisAngle(cam.up, a)
  const zoom = (k) => (off, c) => {
    const d = Math.min(c.maxDistance ?? Infinity, Math.max(c.minDistance ?? 0, off.length() * k))
    off.setLength(d)
  }
  add('Turn the view left', '\u21BA', turn(-0.35))
  add('Turn the view right', '\u21BB', turn(0.35))
  add('Zoom in', '+', zoom(0.8))
  add('Zoom out', '\u2212', zoom(1.25))
  document.body.appendChild(bar)
  return bar
}
