// Synthesize a short, soft pebble plop without downloading an audio file.
export function playLakeSound(): void {
  const AudioContextClass = window.AudioContext
  if (!AudioContextClass) return

  const context = new AudioContextClass()
  const now = context.currentTime
  const master = context.createGain()
  master.gain.setValueAtTime(0.2, now)
  master.connect(context.destination)

  // A filtered noise splash adds a tiny watery texture behind the low plop.
  const length = Math.floor(context.sampleRate * 0.16)
  const buffer = context.createBuffer(1, length, context.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / length)
  const noise = context.createBufferSource()
  noise.buffer = buffer
  const filter = context.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(1500, now)
  const splash = context.createGain()
  splash.gain.setValueAtTime(0.0001, now)
  splash.gain.exponentialRampToValueAtTime(0.3, now + 0.008)
  splash.gain.exponentialRampToValueAtTime(0.0001, now + 0.16)
  noise.connect(filter).connect(splash).connect(master)
  noise.start(now)
  noise.stop(now + 0.17)

  // A descending sine gives the splash its rounded stone-in-water character.
  const tone = context.createOscillator()
  const toneGain = context.createGain()
  tone.type = 'sine'
  tone.frequency.setValueAtTime(460, now)
  tone.frequency.exponentialRampToValueAtTime(155, now + 0.22)
  toneGain.gain.setValueAtTime(0.0001, now)
  toneGain.gain.exponentialRampToValueAtTime(0.7, now + 0.012)
  toneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26)
  tone.connect(toneGain).connect(master)
  tone.start(now)
  tone.stop(now + 0.28)
  tone.onended = () => { void context.close() }
}
