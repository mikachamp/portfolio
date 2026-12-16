// Open the <details> that contains the link target, so #hash links and old deep links still land on visible content.
(() => {
  const open = () => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (!id) return
    let el = document.getElementById(id)
    if (!el) return
    const had = el.closest('details:not([open])')
    for (let p = el; p; p = p.parentElement) if (p.tagName === 'DETAILS') p.open = true
    if (had) el.scrollIntoView()
  }
  window.addEventListener('hashchange', open)
  open()
})()
