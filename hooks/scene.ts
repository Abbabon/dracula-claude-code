import { mix } from './look'
import type { Palette } from './palettes'

const BAT = 'M0 0q7 -11 14 -1q3 -5 6 0q7 -10 14 1q-8 -3 -11 5q-3 -4 -6 0q-3 -8 -17 -5z'

// Fixed positions, so the sky is the same on every redraw: x, y, radius, twinkle seconds.
const STARS = [
  [90, 120, 1.6, 7], [240, 60, 1.1, 9], [410, 190, 1.8, 11], [560, 80, 1.2, 8],
  [720, 150, 1.5, 13], [880, 50, 1.1, 10], [1010, 210, 1.7, 9], [1150, 110, 1.2, 12],
  [1490, 330, 1.4, 8], [1380, 420, 1.1, 11], [160, 330, 1.2, 10], [330, 450, 1.5, 12],
  [640, 380, 1.1, 9], [960, 440, 1.4, 14], [1220, 360, 1.2, 7], [60, 560, 1.1, 13],
  [480, 620, 1.3, 10], [820, 600, 1.1, 12], [1100, 640, 1.5, 9], [1530, 600, 1.2, 11],
] as const

// Resting x, y, scale, then seconds to cross and seconds of delay.
const BATS = [
  [1180, 250, 1.5, 95, 0],
  [1090, 310, 1, 120, -40],
  [1260, 330, 0.8, 140, -85],
] as const

/** A slow night sky in the variant's own colors: a moon, stars and three bats. */
export function makeScene(p: Palette): string {
  const isDark = p.mode === 'dark'
  const low = isDark ? mix(p.background, '#000000', 0.35) : mix(p.background, p.selection, 0.5)
  const moon = isDark ? p.yellow : p.orange
  const stars = STARS.map(
    ([x, y, r, s]) =>
      `<circle class="star" cx="${x}" cy="${y}" r="${r}" style="animation-duration:${s}s"/>`,
  ).join('')
  const bats = BATS.map(
    ([x, y, k, cross, delay]) =>
      `<g transform="translate(${x} ${y}) scale(${k})">` +
      `<g class="fly" style="animation-duration:${cross}s;animation-delay:${delay}s">` +
      `<path class="flap" d="${BAT}"/></g></g>`,
  ).join('')

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.star { fill: ${p.foreground}; opacity: ${isDark ? 0.5 : 0.25}; animation: twinkle ease-in-out infinite alternate; }
.fly { animation: fly linear infinite; }
.flap { fill: ${p.comment}; opacity: 0.55; transform-origin: 17px 0; animation: flap 1.6s ease-in-out infinite alternate; }
.halo { animation: breathe 16s ease-in-out infinite alternate; }
@keyframes twinkle { to { opacity: ${isDark ? 0.15 : 0.08}; } }
@keyframes fly { from { transform: translate(700px, 60px); } to { transform: translate(-1900px, -90px); } }
@keyframes flap { to { transform: scaleY(0.55); } }
@keyframes breathe { to { opacity: 0.6; } }
</style>
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${p.background}"/><stop offset="1" stop-color="${low}"/>
</linearGradient>
<radialGradient id="glow">
<stop offset="0" stop-color="${moon}" stop-opacity="0.35"/><stop offset="1" stop-color="${moon}" stop-opacity="0"/>
</radialGradient>
</defs>
<rect width="1600" height="1000" fill="url(#sky)"/>
${stars}
<svg x="1100" y="0" width="500" height="320" viewBox="0 0 500 320" preserveAspectRatio="xMaxYMin meet">
<circle class="halo" cx="380" cy="120" r="120" fill="url(#glow)"/>
<circle cx="380" cy="120" r="46" fill="${moon}" opacity="${isDark ? 0.55 : 0.4}"/>
<circle cx="398" cy="108" r="40" fill="${p.background}" opacity="0.9"/>
</svg>
${bats}
</svg>`
}
