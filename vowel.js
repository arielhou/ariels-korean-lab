
const teacher = document.querySelector('#teacher')
const demo = new Audio(teacher.dataset.file)
demo.onloadedmetadata = () => {
  teacher.dataset.src = demo.src
  teacher.disabled = false
  teacher.textContent = '▶ Ariel 真人示范'
}
let current
const statusLine = document.querySelector('#status')
const cue = document.querySelector('#cue')
const initial = statusLine.textContent
document.querySelectorAll('button').forEach(button => {
  button.onclick = async () => {
    current?.pause()
    document.querySelector('.playing')?.classList.remove('playing')
    statusLine.textContent = initial
    cue.textContent = ''
    const line = button.id === 'repeat' ? cue : statusLine
    const audio = current = new Audio(button.dataset.src)
    if (button.dataset.src.endsWith('85.wav')) audio.playbackRate = 0.72
    button.classList.add('playing')
    line.textContent = '正在播放…'
    audio.onended = () => {
      if (audio !== current) return
      button.classList.remove('playing')
      line.textContent = line === cue ? '轮到你啦，试着读一声 ' + document.querySelector('h1 span').textContent + '。' : initial
    }
    try { await audio.play() }
    catch {
      if (audio !== current) return
      button.classList.remove('playing')
      line.textContent = '播放失败，请重试。'
    }
  }
})
