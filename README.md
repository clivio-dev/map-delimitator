# RCT Map Delimitator Web

Web-based image zone editor built with React, TypeScript, Vite, and Konva.

## Features

- Upload a local image and render it on a Konva canvas.
- Create, select, update, and delete polygonal zones.
- Draw polygons by clicking on the image.
- Edit polygons by dragging points with live updates.
- Import zone metadata from CSV.
- Export zones as JSON.
- Preserve polygon coordinates in original image resolution.

## CSV Import Format

Use a CSV with headers:

"barrio_id","numero","color"
"Villa Lugano","24%","#CACCB0"

Imported zones start with an empty polygon and can be drawn in the editor.

## JSON Export Format

The app exports a `zones.json` file with:

{
  "zones": [
    {
      "id": "Villa Lugano",
      "polygon": [
        [237, 1280],
        [274, 1265],
        [324, 1206]
      ]
    }
  ]
}

## Scripts

- `npm run dev` starts the development server.
- `npm run build` runs TypeScript checks and builds for production.
- `npm run preview` previews the production build.

## Project Structure

src/
- components/
  - ImageCanvas.tsx
  - PolygonLayer.tsx
  - ZoneSidebar.tsx
- hooks/
  - useZones.ts
- types/
  - Zone.ts
- utils/
  - csvImport.ts
  - csvExport.ts
  - jsonExport.ts
- styles/
  - app.css
- App.tsx
- main.tsx
