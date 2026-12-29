// Show the "scroll sideways" hint only while its diagram is wider than its frame (T-0278).
(() => {
  document.querySelectorAll('.dg-hint').forEach((hint) => {
    const box = hint.closest('section').querySelector('.dg, .arch-scroll')
    if (!box) return
    const update = () => {
      hint.hidden = box.scrollWidth <= box.clientWidth + 1
      if (hint.hidden) box.removeAttribute('aria-describedby')
      else box.setAttribute('aria-describedby', hint.id)
    }
    new ResizeObserver(update).observe(box)
    update()
  })
})()
