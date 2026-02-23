from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
import json

app = Flask(__name__)
CORS(app)

# Store coordinates by category
location_data = {
    'safe': [],      # Green zones
    'caution': [],   # Yellow zones
    'unsafe': []     # Red zones
}

def classify_location(lat, lng):
    """Classify location based on zones"""
    # Safe zones (green)
    safe_zones = [
        {'lat': 17.4357, 'lng': 78.3915, 'radius': 0.003},  # Inorbit Mall
        {'lat': 17.4435, 'lng': 78.3772, 'radius': 0.005},  # HITEC City
        {'lat': 17.4504, 'lng': 78.3808, 'radius': 0.002},  # Police Station
    ]
    
    # Caution zones (yellow)
    caution_zones = [
        {'lat': 17.4374, 'lng': 78.4482, 'radius': 0.004},  # Ameerpet
        {'lat': 17.4849, 'lng': 78.4138, 'radius': 0.0035}, # Kukatpally
    ]
    
    # Unsafe zones (red)
    unsafe_zones = [
        {'lat': 17.3616, 'lng': 78.4747, 'radius': 0.006},  # Old City
        {'lat': 17.4860, 'lng': 78.4407, 'radius': 0.005},  # Industrial
    ]
    
    # Check each zone type
    for zone in unsafe_zones:
        if abs(lat - zone['lat']) < zone['radius'] and abs(lng - zone['lng']) < zone['radius']:
            return 'unsafe'
    
    for zone in caution_zones:
        if abs(lat - zone['lat']) < zone['radius'] and abs(lng - zone['lng']) < zone['radius']:
            return 'caution'
    
    for zone in safe_zones:
        if abs(lat - zone['lat']) < zone['radius'] and abs(lng - zone['lng']) < zone['radius']:
            return 'safe'
    
    return 'caution'  # Default

@app.route('/api/location', methods=['POST'])
def receive_location():
    data = request.json
    lat = data.get('latitude')
    lng = data.get('longitude')
    
    # Classify the location
    category = classify_location(lat, lng)
    
    # Store with timestamp
    location_entry = {
        'lat': lat,
        'lng': lng,
        'timestamp': datetime.now().isoformat(),
        'accuracy': data.get('accuracy'),
        'speed': data.get('speed')
    }
    
    location_data[category].append(location_entry)
    
    return jsonify({
        'status': 'success',
        'category': category,
        'message': f'Location stored in {category} zone'
    })

@app.route('/api/heatmap', methods=['GET'])
def get_heatmap_data():
    """Return all locations grouped by category"""
    return jsonify(location_data)

@app.route('/api/overlaps', methods=['GET'])
def get_overlaps():
    """Find points where different zones overlap"""
    overlaps = []
    threshold = 0.001  # ~100m
    
    # Check safe vs caution
    for safe in location_data['safe']:
        for caution in location_data['caution']:
            dist = ((safe['lat'] - caution['lat'])**2 + (safe['lng'] - caution['lng'])**2)**0.5
            if dist < threshold:
                overlaps.append({
                    'lat': (safe['lat'] + caution['lat']) / 2,
                    'lng': (safe['lng'] + caution['lng']) / 2,
                    'types': ['safe', 'caution']
                })
    
    # Check caution vs unsafe
    for caution in location_data['caution']:
        for unsafe in location_data['unsafe']:
            dist = ((caution['lat'] - unsafe['lat'])**2 + (caution['lng'] - unsafe['lng'])**2)**0.5
            if dist < threshold:
                overlaps.append({
                    'lat': (caution['lat'] + unsafe['lat']) / 2,
                    'lng': (caution['lng'] + unsafe['lng']) / 2,
                    'types': ['caution', 'unsafe']
                })
    
    return jsonify({'overlaps': overlaps})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
