// motion.mjs — SPECIFICATION §16 (time, sound and video), built on the formation layer.
// The simulation advances on a RECORDED clock: each tick is one formation event (a step or a recorded hold).
// Frames and audio are both projected from that one history afterwards, so they cannot drift apart: a frame and the
// tones heard during it come from the same event. Unit IDs ride through every tick (§16: carry unit IDs across ticks).
//
// MY CLOSEST UNDERSTANDING (labelled; the owner's rule):
//  - one tick = one frame; the frame lasts 1/fps seconds; a unit's tone sounds inside its own frame, units spaced evenly
//    across the frame in their stable order (the formation's sound projection, compressed into the frame's window)
//  - fixed calibration, never framewise normalisation: a cell is either solid (dark) or not, so a static scene cannot
//    flicker (§16 warns framewise intensity normalisation can introduce flicker)
//  - no codec here: export to MP4/WebM is a separate adapter (§16); this layer produces the timeline it would encode
import { step, hold, current, picture, sound } from '../02_formation/formation.mjs'

/** run the formation for a plan of ticks ('step' | 'hold'), recording the clock; returns the timeline */
export function run(f, plan, { fps = 4 } = {}) {
  if (!Number.isFinite(fps) || fps <= 0) throw Error('fps must be positive')
  if (!Array.isArray(plan) || plan.some(p => p !== 'step' && p !== 'hold')) throw Error("plan is a list of 'step' or 'hold'")
  const clock = [current(f).index]
  for (const p of plan) clock.push((p === 'step' ? step(f) : hold(f)).index)
  return timeline(f, clock, fps)
}

/** project a recorded clock (list of event indexes) into frames + audio; pure read of the history */
export function timeline(f, clock, fps) {
  const dt = 1 / fps, frames = [], audio = []
  clock.forEach((index, tick) => {
    const ev = f.events[index], t = +(tick * dt).toFixed(6), pic = picture(ev), tones = sound(ev)
    frames.push(Object.freeze({ tick, t, event: index, kind: ev.kind, units: ev.order, picture: pic }))
    const gap = dt / tones.length
    for (const [k, n] of tones.entries()) audio.push(Object.freeze({ ...n, tick, t: +(t + k * gap).toFixed(6) }))
  })
  const bytes = frames.length ? frames[0].picture.gray.length : 0
  return Object.freeze({ fps, frames: Object.freeze(frames), audio: Object.freeze(audio),
    report: Object.freeze({ fps, frameCount: frames.length, duration: +(frames.length * dt).toFixed(6), frameCells: bytes, toneCount: audio.length }) })
}

/** how many cells differ between two frames (0 = identical) */
export const frameDifference = (a, b) => a.picture.gray.reduce((n, v, i) => n + (v !== b.picture.gray[i] ? 1 : 0), 0)
