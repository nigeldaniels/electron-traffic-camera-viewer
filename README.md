# 📹 Bay Area Camera Watch

A beautiful Electron desktop app for monitoring 500+ public traffic cameras across California and beyond.

![Screenshot](https://via.placeholder.com/800x500?text=Bay+Area+Camera+Watch)

## Features

- **Live HLS Video Streams** - Real-time traffic camera feeds at highest available quality
- **Interactive Map** - OpenStreetMap with camera markers, click to select
- **20+ Regions** - Oakland, LA, Vegas, Portland, Phoenix, Sacramento & more
- **Camera Types** - Highway, bridge, tunnel, waterfront, wildlife, fire
- **Bandwidth Monitor** - Real-time network usage tracking
- **Dark Theme** - Easy on the eyes for extended monitoring
- **YOLO Detection** - Optional vehicle counting with bounding boxes

## Regions

| California | Other States | Special |
|------------|--------------|---------|
| Oakland (25) | Las Vegas (36) | Snow/Tahoe (29) |
| Los Angeles (43) | Portland (35) | Fire Cameras |
| San Diego (30) | Phoenix (56) | CA Waterways (21) |
| Sacramento (40) | Albuquerque (8) | Bay & Bridges (16) |
| Santa Cruz (27) | | Refinery Corridor (18) |
| Berkeley (9) | | Community (17) |

## Installation

```bash
# Clone the repo
git clone https://github.com/nigeldaniels/electron-traffic-camera-viewer.git
cd electron-traffic-camera-viewer

# Install dependencies
npm install

# Run the app
npm start
```

## Building for Distribution

```bash
# Build macOS app
npm run build
```

The DMG will be created in the `dist/` folder.

## Optional: YOLO Vehicle Detection

```bash
# Install Python dependencies
pip install -r requirements.txt

# The server auto-starts with the app, or run manually:
python yolo_server.py
```

## Data Sources

- **Caltrans** - California DOT (Districts 3, 4, 5, 7, 11)
- **Nevada DOT** - Las Vegas area HLS streams
- **ODOT TripCheck** - Oregon traffic cameras
- **ADOT az511** - Arizona traffic cameras
- **USGS** - California river/waterway webcams
- **Alert California** - Wildfire monitoring cameras

## Tech Stack

- **Electron** - Desktop app framework
- **Leaflet** - Interactive mapping
- **HLS.js** - Video streaming
- **YOLOv8** - Vehicle detection (optional)

## License

MIT

## Author

Built with ❤️ for traffic monitoring enthusiasts
