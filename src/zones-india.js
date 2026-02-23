// All India Safety Zones Data - Major Cities

export const safeZones = [
  // HYDERABAD
  { name: 'Inorbit Mall, Hyderabad', lat: 17.4357, lng: 78.3915, city: 'Hyderabad', type: 'shopping_mall', risk: 10, features: ['24/7 Security', 'CCTV'], radius: 300 },
  { name: 'Apollo Hospital, Hyderabad', lat: 17.4326, lng: 78.4071, city: 'Hyderabad', type: 'hospital', risk: 8, features: ['24/7 Operations', 'Security'], radius: 400 },
  { name: 'HITEC City', lat: 17.4435, lng: 78.3772, city: 'Hyderabad', type: 'it_park', risk: 15, features: ['24/7 Activity', 'Security'], radius: 500 },
  { name: 'Cyberabad Police Station', lat: 17.4504, lng: 78.3808, city: 'Hyderabad', type: 'police_station', risk: 5, features: ['24/7 Police'], radius: 200 },
  
  // BANGALORE
  { name: 'UB City Mall, Bangalore', lat: 12.9716, lng: 77.5946, city: 'Bangalore', type: 'shopping_mall', risk: 12, features: ['Premium Security', 'CCTV'], radius: 300 },
  { name: 'Manipal Hospital, Bangalore', lat: 12.9698, lng: 77.6489, city: 'Bangalore', type: 'hospital', risk: 8, features: ['24/7 Emergency'], radius: 400 },
  { name: 'Electronic City', lat: 12.8456, lng: 77.6603, city: 'Bangalore', type: 'it_park', risk: 16, features: ['IT Hub', 'Security'], radius: 600 },
  { name: 'Whitefield IT Park', lat: 12.9698, lng: 77.7499, city: 'Bangalore', type: 'it_park', risk: 17, features: ['Corporate Security'], radius: 500 },
  { name: 'Koramangala Police Station', lat: 12.9352, lng: 77.6245, city: 'Bangalore', type: 'police_station', risk: 5, features: ['24/7 Active'], radius: 200 },
  
  // MUMBAI
  { name: 'Phoenix Mall, Mumbai', lat: 19.0896, lng: 72.8656, city: 'Mumbai', type: 'shopping_mall', risk: 14, features: ['High Security', 'CCTV'], radius: 350 },
  { name: 'Lilavati Hospital, Mumbai', lat: 19.0544, lng: 72.8320, city: 'Mumbai', type: 'hospital', risk: 9, features: ['24/7 Services'], radius: 400 },
  { name: 'BKC Business District', lat: 19.0653, lng: 72.8687, city: 'Mumbai', type: 'commercial', risk: 18, features: ['Corporate Area', 'Security'], radius: 500 },
  { name: 'Bandra Police Station', lat: 19.0596, lng: 72.8295, city: 'Mumbai', type: 'police_station', risk: 5, features: ['24/7 Operations'], radius: 200 },
  
  // DELHI
  { name: 'Select Citywalk, Delhi', lat: 28.5244, lng: 77.2066, city: 'Delhi', type: 'shopping_mall', risk: 15, features: ['Premium Security'], radius: 300 },
  { name: 'AIIMS Hospital, Delhi', lat: 28.5672, lng: 77.2100, city: 'Delhi', type: 'hospital', risk: 7, features: ['24/7 Emergency'], radius: 450 },
  { name: 'Connaught Place', lat: 28.6315, lng: 77.2167, city: 'Delhi', type: 'commercial', risk: 20, features: ['Central Area', 'Police Patrol'], radius: 400 },
  { name: 'Cyber City Gurgaon', lat: 28.4950, lng: 77.0826, city: 'Delhi NCR', type: 'it_park', risk: 16, features: ['Corporate Security'], radius: 600 },
  
  // CHENNAI
  { name: 'Express Avenue Mall, Chennai', lat: 13.0569, lng: 80.2602, city: 'Chennai', type: 'shopping_mall', risk: 13, features: ['Security', 'CCTV'], radius: 300 },
  { name: 'Apollo Hospital, Chennai', lat: 13.0358, lng: 80.2208, city: 'Chennai', type: 'hospital', risk: 8, features: ['24/7 Services'], radius: 400 },
  { name: 'Tidel Park', lat: 13.0199, lng: 80.2345, city: 'Chennai', type: 'it_park', risk: 15, features: ['IT Hub', 'Security'], radius: 500 },
  
  // PUNE
  { name: 'Phoenix Market City, Pune', lat: 18.5593, lng: 73.7708, city: 'Pune', type: 'shopping_mall', risk: 12, features: ['Security', 'CCTV'], radius: 300 },
  { name: 'Ruby Hall Clinic, Pune', lat: 18.5204, lng: 73.8567, city: 'Pune', type: 'hospital', risk: 9, features: ['24/7 Emergency'], radius: 350 },
  { name: 'Hinjewadi IT Park', lat: 18.5912, lng: 73.7389, city: 'Pune', type: 'it_park', risk: 16, features: ['IT Hub', 'Security'], radius: 550 },
  
  // KOLKATA
  { name: 'South City Mall, Kolkata', lat: 22.5065, lng: 88.3656, city: 'Kolkata', type: 'shopping_mall', risk: 14, features: ['Security', 'CCTV'], radius: 300 },
  { name: 'AMRI Hospital, Kolkata', lat: 22.5726, lng: 88.3639, city: 'Kolkata', type: 'hospital', risk: 10, features: ['24/7 Services'], radius: 400 },
  { name: 'Salt Lake Sector V', lat: 22.5726, lng: 88.4324, city: 'Kolkata', type: 'it_park', risk: 17, features: ['IT Hub'], radius: 500 }
];

export const cautionZones = [
  // HYDERABAD
  { name: 'Ameerpet, Hyderabad', lat: 17.4374, lng: 78.4482, city: 'Hyderabad', type: 'transit_hub', risk: 45, radius: 400, reasons: ['Crowded', 'Pickpockets'] },
  { name: 'Dilsukhnagar, Hyderabad', lat: 17.3687, lng: 78.5244, city: 'Hyderabad', type: 'commercial', risk: 52, radius: 450, reasons: ['High density', 'Theft reports'] },
  
  // BANGALORE
  { name: 'Majestic Bus Stand, Bangalore', lat: 12.9767, lng: 77.5718, city: 'Bangalore', type: 'transit_hub', risk: 50, radius: 400, reasons: ['Crowded', 'Theft'] },
  { name: 'Shivajinagar, Bangalore', lat: 12.9869, lng: 77.6053, city: 'Bangalore', type: 'commercial', risk: 48, radius: 400, reasons: ['Busy market', 'Pickpockets'] },
  { name: 'KR Market, Bangalore', lat: 12.9591, lng: 77.5737, city: 'Bangalore', type: 'market', risk: 52, radius: 350, reasons: ['Crowded', 'Poor lighting'] },
  
  // MUMBAI
  { name: 'Dadar Station, Mumbai', lat: 19.0176, lng: 72.8432, city: 'Mumbai', type: 'transit_hub', risk: 48, radius: 400, reasons: ['Crowded', 'Theft reports'] },
  { name: 'Kurla, Mumbai', lat: 19.0728, lng: 72.8826, city: 'Mumbai', type: 'commercial', risk: 50, radius: 450, reasons: ['High density', 'Crime reports'] },
  { name: 'Andheri Station, Mumbai', lat: 19.1197, lng: 72.8464, city: 'Mumbai', type: 'transit_hub', risk: 46, radius: 400, reasons: ['Crowded', 'Pickpockets'] },
  
  // DELHI
  { name: 'Chandni Chowk, Delhi', lat: 28.6506, lng: 77.2303, city: 'Delhi', type: 'market', risk: 55, radius: 400, reasons: ['Very crowded', 'Theft'] },
  { name: 'Kashmere Gate, Delhi', lat: 28.6692, lng: 77.2289, city: 'Delhi', type: 'transit_hub', risk: 52, radius: 450, reasons: ['Busy terminal', 'Crime reports'] },
  { name: 'Paharganj, Delhi', lat: 28.6448, lng: 77.2167, city: 'Delhi', type: 'commercial', risk: 54, radius: 400, reasons: ['Tourist area', 'Scams', 'Theft'] },
  
  // CHENNAI
  { name: 'T Nagar, Chennai', lat: 13.0418, lng: 80.2341, city: 'Chennai', type: 'commercial', risk: 46, radius: 400, reasons: ['Crowded shopping', 'Pickpockets'] },
  { name: 'Central Station, Chennai', lat: 13.0827, lng: 80.2707, city: 'Chennai', type: 'transit_hub', risk: 48, radius: 400, reasons: ['Busy station', 'Theft'] },
  
  // PUNE
  { name: 'Pune Station Area', lat: 18.5287, lng: 73.8742, city: 'Pune', type: 'transit_hub', risk: 47, radius: 400, reasons: ['Crowded', 'Pickpockets'] },
  { name: 'Swargate, Pune', lat: 18.5018, lng: 73.8636, city: 'Pune', type: 'commercial', risk: 49, radius: 400, reasons: ['Bus terminal', 'Crowded'] },
  
  // KOLKATA
  { name: 'Howrah Station, Kolkata', lat: 22.5833, lng: 88.3417, city: 'Kolkata', type: 'transit_hub', risk: 50, radius: 450, reasons: ['Very crowded', 'Theft'] },
  { name: 'Sealdah Area, Kolkata', lat: 22.5697, lng: 88.3697, city: 'Kolkata', type: 'transit_hub', risk: 48, radius: 400, reasons: ['Busy station', 'Crime reports'] }
];

export const unsafeZones = [
  // HYDERABAD
  { name: 'Old City Charminar, Hyderabad', lat: 17.3616, lng: 78.4747, city: 'Hyderabad', type: 'high_risk', risk: 75, radius: 600, reasons: ['Narrow streets', 'Poor lighting', 'Crime reports'] },
  { name: 'Balanagar Industrial, Hyderabad', lat: 17.4860, lng: 78.4407, city: 'Hyderabad', type: 'industrial', risk: 70, radius: 500, reasons: ['Isolated at night', 'No CCTV'] },
  
  // BANGALORE
  { name: 'Hennur Road Outskirts, Bangalore', lat: 13.0358, lng: 77.6489, city: 'Bangalore', type: 'secluded', risk: 72, radius: 500, reasons: ['Isolated', 'Poor lighting'] },
  { name: 'Peenya Industrial, Bangalore', lat: 13.0358, lng: 77.5208, city: 'Bangalore', type: 'industrial', risk: 68, radius: 500, reasons: ['Deserted at night'] },
  
  // MUMBAI
  { name: 'Dharavi Area, Mumbai', lat: 19.0433, lng: 72.8540, city: 'Mumbai', type: 'high_risk', risk: 78, radius: 600, reasons: ['Dense slum', 'Crime reports', 'Poor infrastructure'] },
  { name: 'Mankhurd, Mumbai', lat: 19.0433, lng: 72.9321, city: 'Mumbai', type: 'high_risk', risk: 73, radius: 500, reasons: ['High crime', 'Poor lighting'] },
  { name: 'Turbhe MIDC, Mumbai', lat: 19.0708, lng: 73.0169, city: 'Mumbai', type: 'industrial', risk: 70, radius: 550, reasons: ['Industrial area', 'Isolated at night'] },
  
  // DELHI
  { name: 'Sangam Vihar, Delhi', lat: 28.5017, lng: 77.2500, city: 'Delhi', type: 'high_risk', risk: 80, radius: 600, reasons: ['Unauthorized colony', 'High crime', 'Poor lighting'] },
  { name: 'Outer Ring Road Isolated Stretches, Delhi', lat: 28.6692, lng: 77.1025, city: 'Delhi', type: 'secluded', risk: 75, radius: 700, reasons: ['Isolated', 'No lighting', 'Crime reports'] },
  { name: 'Jahangirpuri, Delhi', lat: 28.7333, lng: 77.1667, city: 'Delhi', type: 'high_risk', risk: 76, radius: 550, reasons: ['High crime area', 'Poor infrastructure'] },
  
  // CHENNAI
  { name: 'Royapuram, Chennai', lat: 13.1067, lng: 80.2897, city: 'Chennai', type: 'high_risk', risk: 70, radius: 500, reasons: ['High density', 'Crime reports'] },
  { name: 'Ennore Industrial, Chennai', lat: 13.2167, lng: 80.3167, city: 'Chennai', type: 'industrial', risk: 72, radius: 600, reasons: ['Industrial zone', 'Isolated'] },
  
  // PUNE
  { name: 'Hadapsar Industrial, Pune', lat: 18.5089, lng: 73.9260, city: 'Pune', type: 'industrial', risk: 68, radius: 500, reasons: ['Deserted at night', 'Poor lighting'] },
  
  // KOLKATA
  { name: 'Topsia Area, Kolkata', lat: 22.5431, lng: 88.3831, city: 'Kolkata', type: 'high_risk', risk: 74, radius: 500, reasons: ['High crime', 'Poor infrastructure'] },
  { name: 'Garden Reach, Kolkata', lat: 22.5431, lng: 88.3231, city: 'Kolkata', type: 'high_risk', risk: 72, radius: 550, reasons: ['Industrial area', 'Crime reports'] },
  
  // AHMEDABAD
  { name: 'Danilimda, Ahmedabad', lat: 22.9975, lng: 72.5797, city: 'Ahmedabad', type: 'high_risk', risk: 73, radius: 500, reasons: ['High crime', 'Poor lighting'] },
  
  // JAIPUR
  { name: 'Ramganj Bazaar Night, Jaipur', lat: 26.9124, lng: 75.7873, city: 'Jaipur', type: 'high_risk', risk: 70, radius: 450, reasons: ['Deserted at night', 'Narrow lanes'] }
];

export const getZoneColor = (risk) => {
  if (risk <= 30) return '#00FF00';
  if (risk <= 60) return '#FFFF00';
  return '#FF0000';
};

export const getZoneOpacity = (risk) => {
  if (risk <= 30) return 0.2;
  if (risk <= 60) return 0.35;
  return 0.5;
};
