let original = document.querySelector('.sounds [data-src]').dataset.src
const statusLine = document.querySelector('#status')
const cue = document.querySelector('#cue')
const record = document.querySelector('#record')
const playback = document.querySelector('#playback')
const players = document.querySelectorAll('.sounds button, #repeat, [data-echo], #playback')
const echoes = [...document.querySelectorAll('[data-echo]')].map(b=>b.dataset.echo)
const repeatButton = document.querySelector('#repeat')
const initial = statusLine.textContent
let syllable = document.querySelector('.sounds [data-word]')?.dataset.word || document.querySelector('h1 span').textContent
let current, clip, recorder, timer
let request = 0

function silence() {
  current?.pause()
  current = null
  document.querySelector('.playing')?.classList.remove('playing')
  statusLine.textContent = initial
  cue.textContent = ''
}

players.forEach(button => {
  button.onclick = async () => {
    silence()
    if (button.dataset.word) {
      original = button.dataset.src
      syllable = button.dataset.word
      document.querySelectorAll('[data-word]').forEach(el => el.setAttribute('aria-pressed', String(el === button)))
      if (repeatButton) repeatButton.textContent = '▶ 再听一次 ' + syllable
      document.querySelector('[data-slow]').textContent = '▶ 慢速听 ' + syllable
    }
    const target = button.dataset.echo || syllable
    const source = button.dataset.echo ? document.querySelector(`.compare [data-word="${target}"]`).dataset.src : original
    const line = button.closest('.sounds') ? statusLine : cue
    const audio = current = new Audio(button === playback ? clip : source)
    if (button.hasAttribute('data-slow')) {
      audio.preservesPitch = true
      audio.playbackRate = 0.75
    }
    button.classList.add('playing')
    line.textContent = button === playback ? '正在回放你的录音…' : '正在播放原音…'
    audio.onended = () => {
      if (audio !== current) return
      silence()
      if (line === cue) cue.textContent = button === playback
        ? '再听一次原音，对比一下吧。'
        : '轮到你啦，试着读一声 ' + target + '。'
    }
    try { await audio.play() }
    catch {
      if (audio !== current) return
      silence()
      line.textContent = '播放失败，请重试。'
      const dictionary = document.querySelector('article .dict')
      if (button !== playback && dictionary && location.pathname.endsWith('/consonants.html')) {
        line.textContent = '原音暂时无法加载。'
        const fallback = dictionary.cloneNode(false)
        fallback.href = "https://krdict.korean.go.kr/kor/dicMarinerSearch/search?mainSearchWord=" + encodeURIComponent(target)
        fallback.textContent = '去词典听 ' + target
        line.append(fallback)
      }
    }
  }
})

function lockPlayers(busy) {
  players.forEach(button => { button.disabled = busy || (button === playback && !clip) })
}

function release(stream) {
  stream?.getTracks().forEach(track => track.stop())
}

function finish(message) {
  clearTimeout(timer)
  release(recorder?.stream)
  recorder = null
  lockPlayers(false)
  record.disabled = false
  record.classList.remove('recording')
  record.textContent = clip ? '● 重新录音' : '● 开始录音'
  cue.textContent = message
}

function stopRecording() {
  if (recorder?.state !== 'recording') return
  record.disabled = true
  recorder.stop()
  release(recorder.stream)
}

record.onclick = async () => {
  if (recorder) return stopRecording()
  silence()
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    cue.textContent = '当前环境不支持录音，请用最新版 Safari 或 Chrome 打开 HTTPS 网页。'
    return
  }
  const id = ++request
  lockPlayers(true)
  record.disabled = true
  cue.textContent = '请允许使用麦克风。'
  let stream
  try {
    stream = await navigator.mediaDevices.getUserMedia({audio:true})
    if (id !== request) return release(stream)
    const session = recorder = new MediaRecorder(stream)
    const chunks = []
    session.ondataavailable = e => { if (e.data.size) chunks.push(e.data) }
    session.onerror = () => {
      if (session === recorder) finish('录音中断，请重试。')
    }
    session.onstop = () => {
      if (session !== recorder) return
      if (!chunks.length) return finish('没有录到声音，请再试一次。')
      const blob = new Blob(chunks, {type: session.mimeType || chunks[0].type})
      if (clip) URL.revokeObjectURL(clip)
      clip = URL.createObjectURL(blob)
      finish('录好了！点「听我的录音」回放。')
    }
    session.start()
    record.disabled = false
    record.classList.add('recording')
    record.textContent = '■ 停止录音'
    cue.textContent = echoes.length > 1 ? '正在录音，请依次读 ' + echoes.join('、') + '。' : '正在录音，请读一声 ' + (echoes[0] || syllable) + '。'
    timer = setTimeout(stopRecording, 15000)
  } catch (error) {
    release(stream)
    if (id === request) finish(error.name === 'NotAllowedError'
      ? '请在浏览器的网站设置中允许麦克风权限，再试一次。'
      : '无法录音，请检查麦克风后重试。')
  }
}

window.addEventListener('pagehide', () => {
  request++
  silence()
  if (clip) URL.revokeObjectURL(clip)
  clip = null
  stopRecording()
  finish('')
})
