# Armour Heatmap with Separate Colors

## Setup Instructions

### 1. Install Backend Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Start Backend Server
```bash
python server.py
```
Server runs on http://localhost:5000

### 3. Open Frontend
Open `heatmap.html` in your browser

## Features

✅ **Separate Color Heatmaps**
- Green: Safe zones
- Yellow: Caution zones  
- Red: Unsafe zones
- Purple: Overlap points

✅ **Overlap Detection**
- Automatically detects where 2+ colors mix
- Shows purple markers at overlap points
- Breaks colors separately

✅ **Layer Controls**
- Toggle each color layer on/off
- View individual or combined heatmaps

✅ **Real-time Tracking**
- Tracks location from browser
- Sends to backend for classification
- Updates heatmap every 5 seconds

## How It Works

1. **Location Tracking**: Browser sends GPS coordinates to backend
2. **Classification**: Backend classifies each point as safe/caution/unsafe
3. **Heatmap Generation**: Creates separate heatmap for each color
4. **Overlap Detection**: Finds points where different zones intersect
5. **Visualization**: Displays all layers with toggle controls

## API Endpoints

- `POST /api/location` - Send location data
- `GET /api/heatmap` - Get all heatmap data by category
- `GET /api/overlaps` - Get overlap points
