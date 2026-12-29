let context: AudioContext | null = null
let ambient: { stop: () => void } | null = null
let volume = 0.7
let footTimer = 0

function ctx() {
  if (!context) context = new AudioContext()
  return context
}

function gain(value: number) {
  const node = ctx().createGain()
  node.gain.value = value * volume
  node.connect(ctx().destination)
  return node
}

function tone(frequency: number, duration: number, type: OscillatorType, level: number) {
  if (!context || volume <= 0) return
  const osc = ctx().createOscillator()
  const amp = gain(level)
  osc.type = type
  osc.frequency.value = frequency
  osc.connect(amp)
  osc.start()
  amp.gain.exponentialRampToValueAtTime(0.0001, ctx().currentTime + duration)
  osc.stop(ctx().currentTime + duration)
}

export function setAudioVolume(next: number) {
  volume = Math.min(1, Math.max(0, next))
}

export async function startAudio() {
  const audio = ctx()
  if (audio.state === 'suspended') await audio.resume()
  if (ambient) return
  const buffer = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.18
  const source = audio.createBufferSource()
  const filter = audio.createBiquadFilter()
  const amp = gain(0.12)
  source.buffer = buffer
  source.loop = true
  filter.type = 'lowpass'
  filter.frequency.value = 420
  source.connect(filter)
  filter.connect(amp)
  source.start()
  const drone = audio.createOscillator()
  const droneAmp = gain(0.03)
  drone.type = 'sine'
  drone.frequency.value = 72
  drone.connect(droneAmp)
  drone.start()
  ambient = {
    stop: () => {
      source.stop()
      drone.stop()
    },
  }
}

export function stopAudio() {
  ambient?.stop()
  ambient = null
}

export function playFootstep(speed: number, dt: number) {
  if (speed < 0.4) {
    footTimer = 0
    return
  }
  footTimer += dt
  const interval = speed > 6 ? 0.28 : 0.42
  if (footTimer < interval) return
  footTimer = 0
  tone(90 + Math.random() * 30, 0.08, 'triangle', 0.08)
}

export function playDoor(kind: 'open' | 'close' | 'locked') {
  if (kind === 'locked') {
    tone(140, 0.12, 'square', 0.05)
    return
  }
  tone(kind === 'open' ? 180 : 150, 0.16, 'sawtooth', 0.04)
  tone(kind === 'open' ? 320 : 240, 0.1, 'triangle', 0.03)
}
