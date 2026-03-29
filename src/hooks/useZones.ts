import { useMemo, useState } from 'react'
import type { Point, Zone, ZoneInput } from '../types/Zone'

type UseZonesResult = {
  zones: Zone[]
  activeZoneId: string | null
  activeZone: Zone | null
  setActiveZoneId: (id: string | null) => void
  createZone: (seed?: Partial<ZoneInput>) => void
  deleteZone: (id: string) => void
  replaceZones: (nextZones: Zone[]) => void
  updateZoneMeta: (id: string, patch: Partial<Pick<Zone, 'name' | 'color' | 'value'>>) => void
  addPointToActiveZone: (point: Point) => void
  updatePointInZone: (zoneId: string, pointIndex: number, point: Point) => void
  removeLastPointInZone: (zoneId: string) => void
  removePointInZone: (zoneId: string, pointIndex: number) => void
  clearPolygonInZone: (zoneId: string) => void
  setLabelPosInZone: (zoneId: string, point: Point) => void
  clearLabelPosInZone: (zoneId: string) => void
  setIdPosInZone: (zoneId: string, point: Point) => void
  clearIdPosInZone: (zoneId: string) => void
}

const DEFAULT_COLORS = ['#2E4A62', '#CC5F5A', '#E3A93D', '#679468', '#B9744C', '#7A6BB8']

const getNextZoneName = (zones: Zone[]) => `Zone ${zones.length + 1}`

export function useZones(): UseZonesResult {
  const [zones, setZones] = useState<Zone[]>([])
  const [activeZoneId, setActiveZoneId] = useState<string | null>(null)

  const activeZone = useMemo(
    () => zones.find((zone) => zone.id === activeZoneId) ?? null,
    [zones, activeZoneId],
  )

  const createZone = (seed?: Partial<ZoneInput>) => {
    const baseIndex = zones.length
    const fallbackName = getNextZoneName(zones)
    const desiredId = seed?.id ?? fallbackName
    const nextId = zones.some((item) => item.id === desiredId)
      ? `${desiredId}_${baseIndex + 1}`
      : desiredId

    const zone: Zone = {
      id: nextId,
      name: seed?.name ?? fallbackName,
      color: seed?.color ?? DEFAULT_COLORS[baseIndex % DEFAULT_COLORS.length],
      value: seed?.value,
      polygon: seed?.polygon ?? [],
      labelPos: seed?.labelPos,
      idPos: seed?.idPos,
    }

    setZones((previous) => [...previous, zone])
    setActiveZoneId(nextId)
  }

  const deleteZone = (id: string) => {
    const remaining = zones.filter((zone) => zone.id !== id)
    setZones(remaining)
    setActiveZoneId((current) => {
      if (current !== id) {
        return current
      }

      return remaining[0]?.id ?? null
    })
  }

  const replaceZones = (nextZones: Zone[]) => {
    setZones(nextZones)
    setActiveZoneId(nextZones[0]?.id ?? null)
  }

  const updateZoneMeta = (
    id: string,
    patch: Partial<Pick<Zone, 'name' | 'color' | 'value'>>,
  ) => {
    setZones((previous) =>
      previous.map((zone) => {
        if (zone.id !== id) {
          return zone
        }

        return { ...zone, ...patch }
      }),
    )
  }

  const addPointToActiveZone = (point: Point) => {
    if (!activeZoneId) {
      return
    }

    setZones((previous) =>
      previous.map((zone) =>
        zone.id === activeZoneId ? { ...zone, polygon: [...zone.polygon, point] } : zone,
      ),
    )
  }

  const updatePointInZone = (zoneId: string, pointIndex: number, point: Point) => {
    setZones((previous) =>
      previous.map((zone) => {
        if (zone.id !== zoneId) {
          return zone
        }

        const polygon = zone.polygon.map((item, index) => (index === pointIndex ? point : item))
        return { ...zone, polygon }
      }),
    )
  }

  const removeLastPointInZone = (zoneId: string) => {
    setZones((previous) =>
      previous.map((zone) => {
        if (zone.id !== zoneId || zone.polygon.length === 0) {
          return zone
        }

        return { ...zone, polygon: zone.polygon.slice(0, -1) }
      }),
    )
  }

  const removePointInZone = (zoneId: string, pointIndex: number) => {
    setZones((previous) =>
      previous.map((zone) => {
        if (zone.id !== zoneId) {
          return zone
        }

        return {
          ...zone,
          polygon: zone.polygon.filter((_, index) => index !== pointIndex),
        }
      }),
    )
  }

  const clearPolygonInZone = (zoneId: string) => {
    setZones((previous) =>
      previous.map((zone) => (zone.id === zoneId ? { ...zone, polygon: [] } : zone)),
    )
  }

  const setLabelPosInZone = (zoneId: string, point: Point) => {
    setZones((previous) =>
      previous.map((zone) => (zone.id === zoneId ? { ...zone, labelPos: point } : zone)),
    )
  }

  const clearLabelPosInZone = (zoneId: string) => {
    setZones((previous) =>
      previous.map((zone) => {
        if (zone.id !== zoneId) {
          return zone
        }

        const { labelPos: _labelPos, ...rest } = zone
        return rest
      }),
    )
  }

  const setIdPosInZone = (zoneId: string, point: Point) => {
    setZones((previous) =>
      previous.map((zone) => (zone.id === zoneId ? { ...zone, idPos: point } : zone)),
    )
  }

  const clearIdPosInZone = (zoneId: string) => {
    setZones((previous) =>
      previous.map((zone) => {
        if (zone.id !== zoneId) {
          return zone
        }

        const { idPos: _idPos, ...rest } = zone
        return rest
      }),
    )
  }

  return {
    zones,
    activeZoneId,
    activeZone,
    setActiveZoneId,
    createZone,
    deleteZone,
    replaceZones,
    updateZoneMeta,
    addPointToActiveZone,
    updatePointInZone,
    removeLastPointInZone,
    removePointInZone,
    clearPolygonInZone,
    setLabelPosInZone,
    clearLabelPosInZone,
    setIdPosInZone,
    clearIdPosInZone,
  }
}
