import type { Zone } from '../types/Zone'

type ZoneSettingsPanelProps = {
  zones: Zone[]
  activeZoneId: string | null
  isLabelPlacementMode: boolean
  isIdPlacementMode: boolean
  onDeleteZone: (id: string) => void
  onUpdateZone: (id: string, patch: Partial<Pick<Zone, 'name' | 'color' | 'value'>>) => void
  onRemoveLastPoint: (zoneId: string) => void
  onRemovePoint: (zoneId: string, pointIndex: number) => void
  onClearPolygon: (zoneId: string) => void
  onStartLabelPlacement: (zoneId: string) => void
  onCancelLabelPlacement: () => void
  onClearLabelPos: (zoneId: string) => void
  onStartIdPlacement: (zoneId: string) => void
  onCancelIdPlacement: () => void
  onClearIdPos: (zoneId: string) => void
}

export function ZoneSettingsPanel({
  zones,
  activeZoneId,
  isLabelPlacementMode,
  isIdPlacementMode,
  onDeleteZone,
  onUpdateZone,
  onRemoveLastPoint,
  onRemovePoint,
  onClearPolygon,
  onStartLabelPlacement,
  onCancelLabelPlacement,
  onClearLabelPos,
  onStartIdPlacement,
  onCancelIdPlacement,
  onClearIdPos,
}: ZoneSettingsPanelProps) {
  const activeZone = zones.find((zone) => zone.id === activeZoneId) ?? null

  return (
    <aside className="zone-settings-panel">
      <div className="zone-editor">
        <h3>Configuracion de Zona</h3>
        {activeZone ? (
          <>
            <label>
              Name
              <input
                value={activeZone.name}
                onChange={(event) => onUpdateZone(activeZone.id, { name: event.target.value })}
              />
            </label>
            <label>
              Color
              <input
                type="color"
                value={activeZone.color}
                onChange={(event) => onUpdateZone(activeZone.id, { color: event.target.value })}
              />
            </label>
            <label>
              Value
              <input
                value={activeZone.value ?? ''}
                placeholder="Optional metadata"
                onChange={(event) => onUpdateZone(activeZone.id, { value: event.target.value })}
              />
            </label>
            <div className="label-position-controls">
              <button
                type="button"
                onClick={() =>
                  isLabelPlacementMode
                    ? onCancelLabelPlacement()
                    : onStartLabelPlacement(activeZone.id)
                }
              >
                {isLabelPlacementMode
                  ? 'Cancelar Posicion de Etiqueta'
                  : 'Definir Posicion de Etiqueta'}
              </button>
              <button type="button" onClick={() => onClearLabelPos(activeZone.id)}>
                Limpiar Posicion de Etiqueta
              </button>
            </div>
            <p className="label-pos-value">
              label_pos:{' '}
              {activeZone.labelPos
                ? `[${Math.round(activeZone.labelPos[0])}, ${Math.round(activeZone.labelPos[1])}]`
                : 'sin definir'}
            </p>
            <div className="label-position-controls">
              <button
                type="button"
                onClick={() =>
                  isIdPlacementMode ? onCancelIdPlacement() : onStartIdPlacement(activeZone.id)
                }
              >
                {isIdPlacementMode
                  ? 'Cancelar Posicion Nombre'
                  : 'Definir Posicion Nombre'}
              </button>
              <button type="button" onClick={() => onClearIdPos(activeZone.id)}>
                Limpiar Posicion Nombre
              </button>
            </div>
            <p className="label-pos-value">
              id_pos:{' '}
              {activeZone.idPos
                ? `[${Math.round(activeZone.idPos[0])}, ${Math.round(activeZone.idPos[1])}]`
                : 'sin definir'}
            </p>
            <div className="polygon-point-actions">
              <button type="button" onClick={() => onRemoveLastPoint(activeZone.id)}>
                Deshacer ultimo punto
              </button>
              <button type="button" onClick={() => onClearPolygon(activeZone.id)}>
                Limpiar poligono
              </button>
            </div>
            <div className="point-list">
              <p>Puntos del poligono ({activeZone.polygon.length})</p>
              {activeZone.polygon.length === 0 ? (
                <span className="point-list-empty">No hay puntos cargados.</span>
              ) : (
                activeZone.polygon.map(([x, y], index) => (
                  <div key={`${activeZone.id}_point_${index}`} className="point-row">
                    <span>
                      #{index + 1}: [{Math.round(x)}, {Math.round(y)}]
                    </span>
                    <button type="button" onClick={() => onRemovePoint(activeZone.id, index)}>
                      Quitar
                    </button>
                  </div>
                ))
              )}
            </div>
            <button type="button" className="danger" onClick={() => onDeleteZone(activeZone.id)}>
              Delete Zone
            </button>
          </>
        ) : (
          <p className="zone-empty">Create or select a zone to begin drawing.</p>
        )}
      </div>
    </aside>
  )
}
