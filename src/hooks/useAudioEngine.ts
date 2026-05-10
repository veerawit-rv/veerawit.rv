'use client'

import { useRef, useCallback } from 'react'
import type { CountryCode } from '@/lib/constants'

/* Sacred frequency presets — synthesized ambient drones */
const PRESETS: Record<string, { freqs: number[]; detunes: number[]; gains: number[]; name: string }> = {
  IN: {
    freqs:   [65.41, 130.81, 196.00, 261.63],
    detunes: [0, 3, -4, 6],                   // Tanpura microtonality
    gains:   [0.18, 0.12, 0.10, 0.07],
    name: 'Tanpura Drone',
  },
  NP: {
    freqs:   [110, 220, 303.5, 440, 660],
    detunes: [0, 0, 10, 0, 0],                // Singing bowl sharp overtone
    gains:   [0.14, 0.12, 0.08, 0.06, 0.04],
    name: 'Singing Bowls',
  },
  BT: {
    freqs:   [110, 220, 303.5, 440, 660],
    detunes: [0, 0, 10, 0, 0],
    gains:   [0.14, 0.12, 0.08, 0.06, 0.04],
    name: 'Singing Bowls',
  },
  MM: {
    freqs:   [261.63, 329.63, 392.00, 523.25],
    detunes: [0, 5, -3, 4],                   // Bamboo flute warmth
    gains:   [0.10, 0.12, 0.10, 0.06],
    name: 'Bamboo Flute',
  },
  TH: {
    freqs:   [261.63, 329.63, 392.00, 523.25],
    detunes: [0, -4, 5, -2],
    gains:   [0.09, 0.11, 0.10, 0.07],
    name: 'Forest Ambiance',
  },
}

interface AudioNodes { osc: OscillatorNode; gain: GainNode }

export function useAudioEngine() {
  const ctxRef   = useRef<AudioContext | null>(null)
  const masterRef = useRef<GainNode | null>(null)
  const nodesRef = useRef<AudioNodes[]>([])
  const activeCodeRef = useRef<string | null>(null)

  const getCtx = (): AudioContext => {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext()
      const comp = ctxRef.current.createDynamicsCompressor()
      comp.threshold.value = -24
      comp.connect(ctxRef.current.destination)
      masterRef.current = ctxRef.current.createGain()
      masterRef.current.gain.value = 0
      masterRef.current.connect(comp)
    }
    return ctxRef.current
  }

  /** Fade out and stop all current oscillators */
  const fadeOutCurrent = useCallback((ctx: AudioContext, fadeTime = 1.4) => {
    nodesRef.current.forEach(({ osc, gain }) => {
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + fadeTime)
      try { osc.stop(ctx.currentTime + fadeTime + 0.05) } catch {}
    })
    nodesRef.current = []
  }, [])

  /** Start audio for a country, crossfading smoothly */
  const start = useCallback((code: CountryCode) => {
    const ctx = getCtx()
    if (ctx.state === 'suspended') ctx.resume()

    const preset = PRESETS[code] ?? PRESETS['NP']
    const master = masterRef.current!
    const now = ctx.currentTime
    const fadeIn = 1.6

    /* Crossfade out old sounds */
    if (activeCodeRef.current && activeCodeRef.current !== code) {
      fadeOutCurrent(ctx, 1.2)
    }

    activeCodeRef.current = code

    /* Create new oscillator bank */
    const nodes = preset.freqs.map((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      /* Slow LFO for breath/swell */
      const lfo = ctx.createOscillator()
      const lfoGain = ctx.createGain()
      lfo.frequency.value = 0.08 + i * 0.03   // ~12-15s per cycle
      lfoGain.gain.value = preset.gains[i] * 0.2
      lfo.connect(lfoGain)
      lfoGain.connect(gain.gain)
      lfo.start()

      osc.type = 'sine'
      osc.frequency.value = freq
      osc.detune.value = preset.detunes[i]
      gain.gain.setValueAtTime(0, now)
      gain.gain.linearRampToValueAtTime(preset.gains[i], now + fadeIn + i * 0.25)
      osc.connect(gain)
      gain.connect(master)
      osc.start()

      return { osc, gain }
    })

    nodesRef.current = [...nodesRef.current, ...nodes]

    /* Fade in master */
    master.gain.cancelScheduledValues(now)
    master.gain.setValueAtTime(master.gain.value, now)
    master.gain.linearRampToValueAtTime(0.28, now + fadeIn)
  }, [fadeOutCurrent])

  /** Fade everything out */
  const stop = useCallback(() => {
    const ctx = ctxRef.current
    const master = masterRef.current
    if (!ctx || !master) return
    const now = ctx.currentTime
    master.gain.linearRampToValueAtTime(0, now + 1.4)
    fadeOutCurrent(ctx, 1.4)
    activeCodeRef.current = null
  }, [fadeOutCurrent])

  const getPresetName = (code: string) => PRESETS[code]?.name ?? 'Ambient Drone'

  return { start, stop, getPresetName }
}
