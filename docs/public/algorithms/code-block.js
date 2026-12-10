(() => {
  const timers = new WeakMap()
  document.querySelectorAll('.algorithm-code .code-copy').forEach(button => {
    button.addEventListener('click', async () => {
      const code = button.closest('.algorithm-code')?.querySelector('pre code')
      if (!code) return
      let copied = false
      const value = code.textContent
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(value)
          copied = true
        }
      } catch {}
      if (!copied) {
        const active = document.activeElement
        const field = document.createElement('textarea')
        field.value = value
        field.readOnly = true
        field.style.cssText = 'position:fixed;left:-9999px;top:0'
        document.body.appendChild(field)
        field.select()
        try { copied = document.execCommand('copy') } catch {}
        field.remove()
        if (active instanceof HTMLElement) active.focus({ preventScroll: true })
      }
      const status = button.querySelector('.copy-feedback')
      status.textContent = copied ? '已复制' : '复制失败，请手动选择'
      clearTimeout(timers.get(button))
      timers.set(button, setTimeout(() => { status.textContent = '' }, 1800))
    })
  })
})()
