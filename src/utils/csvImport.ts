import Papa from 'papaparse'
import type { Zone } from '../types/Zone'

type CsvRow = {
  barrio_id?: string
  numero?: string
  color?: string
}

export async function parseZonesFromCsv(file: File): Promise<Zone[]> {
  const text = await file.text()

  const parsed = Papa.parse<CsvRow>(text, {
    header: true,
    skipEmptyLines: true,
  })

  if (parsed.errors.length > 0) {
    throw new Error(parsed.errors[0].message)
  }

  return parsed.data
    .filter((row) => Boolean(row.barrio_id))
    .map((row, index) => ({
      id: (row.barrio_id ?? `zone_${index + 1}`).trim(),
      name: (row.barrio_id ?? `Zone ${index + 1}`).trim(),
      color: (row.color?.trim() || '#758A8C').trim(),
      value: row.numero?.trim() || undefined,
      polygon: [],
    }))
}
