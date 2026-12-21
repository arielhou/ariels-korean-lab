(() => {
  const ids = 'a eo o u eu i ya yeo yo yu'.split(' ')
  const key = 'ariel.vowels.v1'
  const local = location.protocol === 'file:'
  const lesson = path => path.match(/vowel-([a-z]+)\.html$/)?.[1]
  const id = lesson(location.pathname)
  const finish = document.querySelector('#finish')
  const meter = document.querySelector('.unit-progress')
  const award = document.querySelector('#award')
  let done = new Set()
  let portable = local

  function read() {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || '[]')
      if (Array.isArray(saved)) done = new Set(ids.filter(x => saved.includes(x)))
    } catch { portable = true }
    if (portable && location.hash.startsWith('#done=')) {
      const list = location.hash.slice(6).split(',')
      done = new Set(ids.filter(x => list.includes(x)))
    }
  }
  function render() {
    const all = done.size === ids.length
    if (meter) {
      meter.querySelector('progress').value = done.size
      meter.querySelector('span').textContent = (all ? '✓ 全部完成' : '已完成') + ' · ' + done.size + ' / 10'
    }
    document.querySelectorAll('.vowel-card').forEach(card => {
      const complete = done.has(lesson(card.pathname))
      card.classList.toggle('learned', complete)
      card.setAttribute('aria-label', card.textContent + (complete ? '，已完成' : '，未完成'))
    })
    if (finish) {
      finish.textContent = done.has(id) ? '✓ 本课已完成' : '完成本课'
      finish.disabled = done.has(id)
    }
    if (award) award.hidden = !all
    if (portable) {
      const hash = '#done=' + [...done].join(',')
      document.querySelectorAll('a[href]').forEach(link => {
        if (link.protocol === location.protocol && link.host === location.host && link.pathname.endsWith('.html')) link.hash = hash
      })
      try { history.replaceState(null, '', hash) } catch {}
    }
  }
  function refresh() { read(); render() }
  finish?.addEventListener('click', () => {
    read()
    if (done.has(id)) return render()
    done.add(id)
    try { localStorage.setItem(key, JSON.stringify([...done])) } catch { portable = true }
    render()
    if (done.size === ids.length) location.assign(award.href)
  })
  window.addEventListener('pageshow', refresh)
  window.addEventListener('storage', refresh)
  refresh()
})()
