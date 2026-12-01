// Bright comedy look — punchy colors, flat lighting, exaggerated proportions.
import { makeKit } from '../lib/kit3d.js'
const P = { sky: '#87ceeb', ground: '#90ee90', main: '#ff6b6b', accent: '#ffd93d', skin: '#ffdbac', dark: '#2d3436', light: '#ffffff', extra: '#6c5ce7' }
export default { kind: '3d', palette: P, kit: (THREE) => makeKit(THREE, P, { flat: true, detail: 1, roughness: 0.3 }) }