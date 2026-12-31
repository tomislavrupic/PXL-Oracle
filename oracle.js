const play = document.querySelector('#play')
const panel = document.querySelector('#panel')
const video = document.querySelector('#preview')
const statusText = document.querySelector('#status')
const face = document.querySelector('#face')

function update(label, description, active) {
  play.querySelector('span').textContent = label
  panel.setAttribute('aria-label', label + ' — eight-second silent interface preview')
  statusText.textContent = description
  play.classList.toggle('playing', active)
  play.querySelector('path').setAttribute('d', active ? 'M3 1H7V15H3ZM10 1H14V15H10Z' : 'M3 1 15 8 3 15Z')
}

function toggle(event) {
  if (!video.canPlayType('video/mp4') || video.error) return
  event.preventDefault()
  if (!video.paused) { video.pause(); return }
  if (video.ended) video.currentTime = 0
  video.play().catch(error => {
    if (error.name !== 'AbortError') location.href = video.src
  })
}
for (const trigger of [panel,play]) trigger.addEventListener('click',toggle)
video.addEventListener('playing', () => {
  panel.classList.add('running')
  update('Pause preview','Showing the last four seconds of analysis and the first four seconds of mastering.',true)
})
video.addEventListener('pause', () => {
  if (!video.ended) update('Resume preview','Preview paused.',false)
})
video.addEventListener('ended', () => {
  face.src = 'assets/Mastered.png'
  face.alt = 'PXL Oracle with the amber ring full and the master locked'
  face.decode().then(() => { if (video.ended) panel.classList.remove('running') }).catch(() => {})
  update('Replay preview','Preview complete. The master is locked.',false)
})
video.addEventListener('error', () => {
  panel.classList.remove('running')
  update('Open video','Open the silent capture in a separate player.',false)
})

const wave = document.querySelector('#wave')
for (let i=0; i<60; i++) {
  const x = i*4+2
  const peak = 2 + Math.pow(Math.sin(i*.18),2)*18 + Math.sin(i*1.35)**2*7
  const bar = document.createElementNS('http://www.w3.org/2000/svg','path')
  bar.setAttribute('d', 'M'+x+' '+(30-peak)+'v'+(peak*2))
  wave.append(bar)
}
