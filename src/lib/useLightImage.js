import { useEffect, useState } from 'react'

// Finds images drawn on a light background (charts, plots, diagrams) so they can be shown in dark mode.
// Returns null while the image is being checked, then true or false. Results are cached per image.
const cache = new Map()
const S = 48, EDGE = 3, RING = S * S - (S - 2 * EDGE) ** 2

const analyse = (img) => {
  const c = document.createElement('canvas'); c.width = c.height = S
  const ctx = c.getContext('2d', { willReadFrequently: true }); ctx.drawImage(img, 0, 0, S, S)
  const d = ctx.getImageData(0, 0, S, S).data
  let sum = 0, n = 0
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    if (x >= EDGE && x < S - EDGE && y >= EDGE && y < S - EDGE) continue // only look at the border ring
    const i = (y * S + x) * 4
    if (d[i + 3] < 77) continue // transparent pixels (cutout logos) do not count
    sum += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; n++
  }
  return n > RING * 0.5 && sum / n > 0.82
}

export default function useLightImage(src) {
  const [light, setLight] = useState(() => (!src ? false : cache.has(src) ? cache.get(src) : null))
  useEffect(() => {
    if (!src) { setLight(false); return }
    if (cache.has(src)) { setLight(cache.get(src)); return }
    let live = true
    const img = new Image()
    const done = (v) => { cache.set(src, v); if (live) setLight(v) }
    img.onload = () => { try { done(analyse(img)) } catch { done(false) } }
    img.onerror = () => done(false)
    img.src = src
    return () => { live = false }
  }, [src])
  return light
}