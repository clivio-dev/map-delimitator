import { useEffect, useMemo, useRef, useState } from 'react'
import { Image as KonvaImage, Layer, Stage } from 'react-konva'
import { PolygonLayer } from './PolygonLayer'
import type { Point, Zone } from '../types/Zone'

type ImageSize = {
  width: number
  height: number
}

type ImageCanvasProps = {
  imageSrc: string | null
  zones: Zone[]
  activeZoneId: string | null
  isPlacementMode: boolean
  onAddPoint: (point: Point) => void
  onSetPlacementPoint: (point: Point) => void
  onMovePoint: (zoneId: string, pointIndex: number, point: Point) => void
}

function useLoadedImage(imageSrc: string | null) {
  const [imageElement, setImageElement] = useState<HTMLImageElement | null>(null)
  const [naturalSize, setNaturalSize] = useState<ImageSize | null>(null)

  useEffect(() => {
    if (!imageSrc) {
      setImageElement(null)
      setNaturalSize(null)
      return
    }

    const nextImage = new window.Image()
    nextImage.onload = () => {
      setImageElement(nextImage)
      setNaturalSize({ width: nextImage.naturalWidth, height: nextImage.naturalHeight })
    }

    nextImage.src = imageSrc

    return () => {
      setImageElement(null)
      setNaturalSize(null)
    }
  }, [imageSrc])

  return { imageElement, naturalSize }
}

export function ImageCanvas({
  imageSrc,
  zones,
  activeZoneId,
  isPlacementMode,
  onAddPoint,
  onSetPlacementPoint,
  onMovePoint,
}: ImageCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const [containerWidth, setContainerWidth] = useState(800)
  const { imageElement, naturalSize } = useLoadedImage(imageSrc)

  useEffect(() => {
    const element = wrapperRef.current
    if (!element) {
      return
    }

    const observer = new ResizeObserver(() => {
      setContainerWidth(element.clientWidth)
    })

    setContainerWidth(element.clientWidth)
    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [])

  const stageMetrics = useMemo(() => {
    if (!naturalSize) {
      return { width: containerWidth, height: 420, scale: 1 }
    }

    const scale = Math.min(containerWidth / naturalSize.width, 1)
    return {
      width: Math.round(naturalSize.width * scale),
      height: Math.round(naturalSize.height * scale),
      scale,
    }
  }, [containerWidth, naturalSize])

  const hasImage = Boolean(imageElement && naturalSize)

  return (
    <div className="canvas-wrapper" ref={wrapperRef}>
      {hasImage ? (
        <Stage
          width={stageMetrics.width}
          height={stageMetrics.height}
          className="editor-stage"
          onMouseDown={(event) => {
            const stage = event.target.getStage()
            const pointer = stage?.getPointerPosition()
            if (!pointer) {
              return
            }

            const point: Point = [
              Math.round(pointer.x / stageMetrics.scale),
              Math.round(pointer.y / stageMetrics.scale),
            ]

            if (isPlacementMode) {
              onSetPlacementPoint(point)
              return
            }

            onAddPoint(point)
          }}
        >
          <Layer>
            <KonvaImage image={imageElement!} width={stageMetrics.width} height={stageMetrics.height} />
            <PolygonLayer
              zones={zones}
              activeZoneId={activeZoneId}
              scale={stageMetrics.scale}
              onPointDrag={onMovePoint}
            />
          </Layer>
        </Stage>
      ) : (
        <div className="canvas-empty-state">
          <h3>Upload an image to start</h3>
          <p>The editor preserves polygon coordinates in the source image resolution.</p>
        </div>
      )}
    </div>
  )
}
