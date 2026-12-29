function noiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i += 1) {
    data[i] = Math.random() * 2 - 1
  }
  return buffer
}

class GameAudio {
  private ctx: AudioContext | null = null
  private started = false
  private footTimer = 0
  private master: GainNode | null = null

  start(): void {
    if (this.started || typeof window === 'undefined') return
    const Ctx = window.AudioContext
    const ctx = new Ctx()
    this.ctx = ctx
    this.started = true
    void ctx.resume()

    const master = ctx.createGain()
    master.gain.value = 0.9
    master.connect(ctx.destination)
    this.master = master

    const bed = ctx.createGain()
    bed.gain.value = 0.03
    bed.connect(master)

    const low = ctx.createOscillator()
    low.type = 'sine'
    low.frequency.value = 73
    const fifth = ctx.createOscillator()
    fifth.type = 'triangle'
    fifth.frequency.value = 110
    const lowGain = ctx.createGain()
    lowGain.gain.value = 0.22
    const fifthGain = ctx.createGain()
    fifthGain.gain.value = 0.05
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 420
    low.connect(lowGain)
    fifth.connect(fifthGain)
    lowGain.connect(filter)
    fifthGain.connect(filter)
    filter.connect(bed)
    low.start()
    fifth.start()

    const air = ctx.createBufferSource()
    air.buffer = noiseBuffer(ctx, 2)
    air.loop = true
    const airFilter = ctx.createBiquadFilter()
    airFilter.type = 'bandpass'
    airFilter.frequency.value = 680
    airFilter.Q.value = 0.6
    const airGain = ctx.createGain()
    airGain.gain.value = 0.015
    air.connect(airFilter)
    airFilter.connect(airGain)
    airGain.connect(master)
    air.start()
  }

  private tone(frequency: number, duration: number, type: OscillatorType, gainValue: number, slide = 0): void {
    if (!this.ctx || !this.master) return
    const ctx = this.ctx
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(frequency, ctx.currentTime)
    if (slide !== 0) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, frequency + slide), ctx.currentTime + duration)
    }
    gain.gain.setValueAtTime(gainValue, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration)
    osc.connect(gain)
    gain.connect(this.master)
    osc.start()
    osc.stop(ctx.currentTime + duration + 0.02)
  }

  click(): void {
    this.tone(540, 0.07, 'sine', 0.04, -180)
  }

  chime(): void {
    this.tone(523, 0.18, 'sine', 0.05)
    this.tone(784, 0.28, 'triangle', 0.03)
  }

  thud(): void {
    this.tone(90, 0.32, 'sine', 0.08, -40)
  }

  rumble(): void {
    this.tone(58, 1.1, 'sine', 0.1, -20)
    this.tone(116, 0.7, 'triangle', 0.03, -30)
  }

  footstep(dt: number, speed: number, grounded: boolean): void {
    if (!this.ctx || !grounded || speed < 0.45) {
      this.footTimer = 0
      return
    }
    const interval = speed > 5 ? 0.34 : 0.48
    this.footTimer += dt
    if (this.footTimer < interval) return
    this.footTimer = 0
    this.tone(140 + Math.random() * 30, 0.05, 'triangle', 0.025, -60)
  }
}

export const audio = new GameAudio()
