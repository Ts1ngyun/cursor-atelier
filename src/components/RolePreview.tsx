import { useEffect, useRef } from 'react'
import type { CursorFrame, OutputSize } from '../cursor/cursor-types'
import { renderFrameToCanvas } from '../image/render-frame'

type RolePreviewProps = {
  frame: CursorFrame
  size: OutputSize
  smoothing: boolean
}

export function RolePreview({ frame, size, smoothing }: RolePreviewProps) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (ref.current) {
      renderFrameToCanvas(frame, size, smoothing, ref.current)
    }
  }, [frame, size, smoothing])

  return (
    <span className={smoothing ? 'role-thumb' : 'role-thumb pixelated'} aria-hidden="true">
      <canvas ref={ref} width={size} height={size} />
    </span>
  )
}
