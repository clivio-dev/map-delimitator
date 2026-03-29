import { Circle, Group, Line, Text } from 'react-konva'
import type { Point, Zone } from '../types/Zone'

type PolygonLayerProps = {
  zones: Zone[]
  activeZoneId: string | null
  scale: number
  onPointDrag: (zoneId: string, pointIndex: number, point: Point) => void
}

const getFlatPoints = (polygon: Point[], scale: number): number[] =>
  polygon.flatMap(([x, y]) => [x * scale, y * scale])

export function PolygonLayer({ zones, activeZoneId, scale, onPointDrag }: PolygonLayerProps) {
  return (
    <>
      {zones.map((zone) => {
        const isActive = zone.id === activeZoneId
        const points = getFlatPoints(zone.polygon, scale)

        return (
          <Group key={zone.id}>
            <Line
              points={points}
              closed={zone.polygon.length > 2}
              fill={zone.color}
              opacity={0.35}
              stroke={isActive ? '#141A22' : zone.color}
              strokeWidth={isActive ? 2 : 1}
            />
            {zone.polygon.map(([x, y], index) => (
              <Circle
                key={`${zone.id}_${index}`}
                x={x * scale}
                y={y * scale}
                radius={isActive ? 5 : 3}
                fill={isActive ? '#101720' : zone.color}
                stroke="white"
                strokeWidth={1.5}
                draggable={isActive}
                onDragMove={(event) => {
                  const nextPoint: Point = [event.target.x() / scale, event.target.y() / scale]
                  onPointDrag(zone.id, index, nextPoint)
                }}
              />
            ))}
            {zone.labelPos ? (
              <>
                <Circle
                  x={zone.labelPos[0] * scale}
                  y={zone.labelPos[1] * scale}
                  radius={isActive ? 7 : 5}
                  fill="#ffffff"
                  stroke={isActive ? '#101720' : zone.color}
                  strokeWidth={2}
                />
                <Text
                  x={zone.labelPos[0] * scale + 8}
                  y={zone.labelPos[1] * scale - 8}
                  text="L"
                  fontSize={12}
                  fontStyle="bold"
                  fill={isActive ? '#101720' : zone.color}
                />
              </>
            ) : null}
            {zone.idPos ? (
              <>
                <Circle
                  x={zone.idPos[0] * scale}
                  y={zone.idPos[1] * scale}
                  radius={isActive ? 7 : 5}
                  fill="#ffffff"
                  stroke={isActive ? '#101720' : '#2d6f8e'}
                  strokeWidth={2}
                />
                <Text
                  x={zone.idPos[0] * scale + 8}
                  y={zone.idPos[1] * scale - 8}
                  text="N"
                  fontSize={12}
                  fontStyle="bold"
                  fill={isActive ? '#101720' : '#2d6f8e'}
                />
              </>
            ) : null}
          </Group>
        )
      })}
    </>
  )
}
