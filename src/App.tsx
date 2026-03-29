import { useState } from 'react'
import { ImageCanvas } from './components/ImageCanvas'
import { ZoneSidebar } from './components/ZoneSidebar'
import { ZoneSettingsPanel } from './components/ZoneSettingsPanel'
import { useZones } from './hooks/useZones'
import { exportZonesAsJson } from './utils/jsonExport'
import { exportMapWithWhiteZones } from './utils/mapExport'
import './styles/app.css'

type PlacementMode = 'label' | 'id'

export default function App() {
  const {
    zones,
    activeZoneId,
    createZone,
    deleteZone,
    setActiveZoneId,
    addPointToActiveZone,
    updatePointInZone,
    removeLastPointInZone,
    removePointInZone,
    clearPolygonInZone,
    updateZoneMeta,
    setLabelPosInZone,
    clearLabelPosInZone,
    setIdPosInZone,
    clearIdPosInZone,
  } = useZones()

  const [imageSrc, setImageSrc] = useState<string | null>(null)
  const [placementTarget, setPlacementTarget] = useState<{
    zoneId: string
    mode: PlacementMode
  } | null>(null)
  const [status, setStatus] = useState('Upload an image and pick a zone to start drawing.')

  const handleImageUpload = (file: File) => {
    const objectUrl = URL.createObjectURL(file)
    setImageSrc((previous) => {
      if (previous) {
        URL.revokeObjectURL(previous)
      }
      return objectUrl
    })
    setStatus(`Loaded image: ${file.name}`)
  }

  return (
    <div className="app-shell">
      <ZoneSidebar
        zones={zones}
        activeZoneId={activeZoneId}
        onSelectZone={setActiveZoneId}
        onAddZone={() => {
          createZone()
          setStatus('New zone created. Select the canvas to add points.')
        }}
        onExportJson={() => {
          exportZonesAsJson(zones)
          setStatus('Exported zones as JSON.')
        }}
        onExportMap={async () => {
          if (!imageSrc) {
            setStatus('Load an image before exporting the map.')
            return
          }

          try {
            await exportMapWithWhiteZones(imageSrc, zones)
            setStatus('Map exported as PNG with white-filled zones.')
          } catch {
            setStatus('Could not export map. Please try again.')
          }
        }}
      />

      <main className="editor-main">
        <header className="toolbar">
          <label className="image-upload">
            Cargar imagen
            <input
              type="file"
              accept="image/*"
              onChange={(event) => {
                const file = event.target.files?.[0]
                if (!file) {
                  return
                }

                handleImageUpload(file)
                event.target.value = ''
              }}
            />
          </label>
          <p className="status">{status}</p>
        </header>

        <ImageCanvas
          imageSrc={imageSrc}
          zones={zones}
          activeZoneId={activeZoneId}
          isPlacementMode={Boolean(placementTarget)}
          onAddPoint={(point) => {
            if (!activeZoneId) {
              setStatus('Select a zone before placing points.')
              return
            }

            addPointToActiveZone(point)
            setStatus('Point added.')
          }}
          onSetPlacementPoint={(point) => {
            if (!placementTarget) {
              return
            }

            if (placementTarget.mode === 'label') {
              setLabelPosInZone(placementTarget.zoneId, point)
              setStatus(
                `Label position saved for ${placementTarget.zoneId}: (${point[0]}, ${point[1]}).`,
              )
            } else {
              setIdPosInZone(placementTarget.zoneId, point)
              setStatus(
                `Name position saved for ${placementTarget.zoneId}: (${point[0]}, ${point[1]}).`,
              )
            }

            setPlacementTarget(null)
          }}
          onMovePoint={(zoneId, pointIndex, point) => {
            updatePointInZone(zoneId, pointIndex, point)
            setStatus(`Moved point ${pointIndex + 1} in ${zoneId}.`)
          }}
        />
      </main>

      <ZoneSettingsPanel
        zones={zones}
        activeZoneId={activeZoneId}
        onDeleteZone={(id) => {
          deleteZone(id)
          if (placementTarget?.zoneId === id) {
            setPlacementTarget(null)
          }
          setStatus('Zone deleted.')
        }}
        onUpdateZone={updateZoneMeta}
        onRemoveLastPoint={(zoneId) => {
          removeLastPointInZone(zoneId)
          setStatus(`Removed last point from ${zoneId}.`)
        }}
        onRemovePoint={(zoneId, pointIndex) => {
          removePointInZone(zoneId, pointIndex)
          setStatus(`Removed point ${pointIndex + 1} from ${zoneId}.`)
        }}
        onClearPolygon={(zoneId) => {
          clearPolygonInZone(zoneId)
          setStatus(`Cleared all polygon points from ${zoneId}.`)
        }}
        isLabelPlacementMode={placementTarget?.mode === 'label'}
        isIdPlacementMode={placementTarget?.mode === 'id'}
        onStartLabelPlacement={(zoneId) => {
          setPlacementTarget({ zoneId, mode: 'label' })
          setStatus('Click on the image to set label_pos for the active zone.')
        }}
        onCancelLabelPlacement={() => {
          setPlacementTarget(null)
          setStatus('Label placement canceled.')
        }}
        onClearLabelPos={(zoneId) => {
          clearLabelPosInZone(zoneId)
          if (placementTarget?.zoneId === zoneId && placementTarget.mode === 'label') {
            setPlacementTarget(null)
          }
          setStatus(`Removed label_pos from ${zoneId}.`)
        }}
        onStartIdPlacement={(zoneId) => {
          setPlacementTarget({ zoneId, mode: 'id' })
          setStatus('Click on the image to set id_pos for the active zone.')
        }}
        onCancelIdPlacement={() => {
          setPlacementTarget(null)
          setStatus('Name placement canceled.')
        }}
        onClearIdPos={(zoneId) => {
          clearIdPosInZone(zoneId)
          if (placementTarget?.zoneId === zoneId && placementTarget.mode === 'id') {
            setPlacementTarget(null)
          }
          setStatus(`Removed id_pos from ${zoneId}.`)
        }}
      />
    </div>
  )
}
