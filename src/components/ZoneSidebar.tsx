import type { Zone } from '../types/Zone'

type ZoneSidebarProps = {
  zones: Zone[]
  activeZoneId: string | null
  onSelectZone: (id: string) => void
  onAddZone: () => void
  onExportJson: () => void
  onExportMap: () => void
}

export function ZoneSidebar({
  zones,
  activeZoneId,
  onSelectZone,
  onAddZone,
  onExportJson,
  onExportMap,
}: ZoneSidebarProps) {
  return (
    <aside className="zone-sidebar">
      <div className="sidebar-header">
        <h2>Zones</h2>
        <button type="button" onClick={onAddZone}>
          Agregar Zona
        </button>
      </div>

      <div className="sidebar-actions">
        <button type="button" className="export-btn" onClick={onExportMap}>
          Exportar Mapa
        </button>
        <button type="button" className="export-btn" onClick={onExportJson}>
          Exportar JSON
        </button>
      </div>

      <div className="zone-list">
        {zones.map((zone) => (
          <button
            key={zone.id}
            className={zone.id === activeZoneId ? 'zone-item active' : 'zone-item'}
            type="button"
            onClick={() => onSelectZone(zone.id)}
          >
            <span className="zone-color" style={{ backgroundColor: zone.color }} />
            <span className="zone-name">{zone.name}</span>
            <span className="zone-meta">{zone.value ?? '-'}</span>
          </button>
        ))}
      </div>

    </aside>
  )
}
