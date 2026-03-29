import type { Zone } from '../types/Zone'

type ExportedZone = {
  id: string
  polygon: [number, number][]
  label_pos?: [number, number]
  id_pos?: [number, number]
}

type ExportPayload = {
  zones: ExportedZone[]
}

export function exportZonesAsJson(zones: Zone[]) {
  const payload: ExportPayload = {
    zones: zones.map((zone) => ({
      id: zone.name,
      polygon: zone.polygon.map(([x, y]) => [Math.round(x), Math.round(y)]),
      ...(zone.labelPos
        ? {
            label_pos: [Math.round(zone.labelPos[0]), Math.round(zone.labelPos[1])] as [
              number,
              number,
            ],
          }
        : {}),
      ...(zone.idPos
        ? {
            id_pos: [Math.round(zone.idPos[0]), Math.round(zone.idPos[1])] as [number, number],
          }
        : {}),
    })),
  }

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
  const href = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = href
  anchor.download = 'zones.json'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(href)
}
