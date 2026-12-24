import { describe, expect, it } from 'vitest'
import { clampHotspot, pointerToHotspot, scaleHotspot } from './hotspot'

describe('hotspot helpers', () => {
  it('clamps coordinates to cursor bounds', () => {
    expect(clampHotspot({ x: -3, y: 80 }, 32)).toEqual({ x: 0, y: 31 })
  })

  it('maps pointer coordinates from a scaled preview', () => {
    const bounds = { left: 100, top: 50, width: 320, height: 320 }
    expect(pointerToHotspot(260, 210, bounds, 32)).toEqual({ x: 16, y: 16 })
  })

  it('maps the visual bottom-right edge to the last pixel', () => {
    const bounds = { left: 0, top: 0, width: 100, height: 100 }
    expect(pointerToHotspot(100, 100, bounds, 48)).toEqual({ x: 47, y: 47 })
  })

  it('scales hotspots proportionally when output size changes', () => {
    expect(scaleHotspot({ x: 16, y: 16 }, 32, 64)).toEqual({ x: 32, y: 32 })
    expect(scaleHotspot({ x: 24, y: 24 }, 48, 32)).toEqual({ x: 16, y: 16 })
    expect(scaleHotspot({ x: 31, y: 31 }, 32, 64)).toEqual({ x: 62, y: 62 })
    expect(scaleHotspot({ x: 0, y: 0 }, 32, 48)).toEqual({ x: 0, y: 0 })
  })

  it('clamps scaled hotspots within target bounds', () => {
    expect(scaleHotspot({ x: 63, y: 63 }, 64, 32)).toEqual({ x: 31, y: 31 })
  })
})
