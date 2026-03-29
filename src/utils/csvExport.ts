import type { Zone } from '../types/Zone'

export function zonesToCsv(zones: Zone[]): string {
  const header = 'barrio_id,numero,color'
  const rows = zones.map((zone) => {
    const escapedName = `"${zone.name.replaceAll('"', '""')}"`
    const escapedValue = `"${(zone.value ?? '').replaceAll('"', '""')}"`
    const escapedColor = `"${zone.color.replaceAll('"', '""')}"`
    return `${escapedName},${escapedValue},${escapedColor}`
  })

  return [header, ...rows].join('\n')
}
