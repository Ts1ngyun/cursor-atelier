import { useEffect, useRef, useState } from 'react'
import type { CursorFrame, OutputSize, PreviewSurface } from '../cursor/cursor-types'
import { renderFrameToCanvas } from '../image/render-frame'

type AnimationPreviewProps = {
  frames: CursorFrame[]
  size: OutputSize
  smoothing: boolean
  speed: number
  surface: PreviewSurface
}

export function AnimationPreview({
  frames,
  size,
  smoothing,
  speed,
  surface,
}: AnimationPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [frameState, setFrameState] = useState<{ frames: CursorFrame[]; index: number }>({
    frames,
    index: 0,
  })

  const currentIndex =
    frameState.frames === frames && frames.length > 0 ? frameState.index % frames.length : 0

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || frames.length === 0) return

    const frame = frames[currentIndex]
    renderFrameToCanvas(frame, size, smoothing, canvas)

    if (!isPlaying) return
    const timeoutId = window.setTimeout(() => {
      setFrameState({
        frames,
        index: (currentIndex + 1) % frames.length,
      })
    }, Math.max(16, frame.delayMs / speed))

    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [frames, currentIndex, size, smoothing, speed, isPlaying])

  const previewClass = [
    'animation-preview',
    smoothing ? '' : 'pixelated',
    surface === 'dark' ? 'is-dark-surface' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="animation-preview-shell">
      <div className={previewClass}>
        <canvas ref={canvasRef} width={size} height={size} />
      </div>
      <div className="animation-preview-bar">
        <span className="animation-frame-counter">
          帧 {currentIndex + 1} / {frames.length}
        </span>
        <button
          type="button"
          className="mini-action"
          onClick={() => setIsPlaying((playing) => !playing)}
        >
          {isPlaying ? '暂停' : '播放'}
        </button>
      </div>
    </div>
  )
}
