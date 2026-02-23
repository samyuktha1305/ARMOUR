// Real Hyderabad location data with safety classifications

export const safeZones = [
  { name: 'Inorbit Mall', lat: 17.4357, lng: 78.3915, type: 'shopping_mall', risk: 10, features: ['24/7 Security', 'CCTV', 'Well-lit', 'Crowded'], radius: 300 },
  { name: 'GVK One Mall', lat: 17.4311, lng: 78.4402, type: 'shopping_mall', risk: 15, features: ['Security Guards', 'CCTV', 'Busy Area'], radius: 250 },
  { name: 'Forum Sujana Mall', lat: 17.4424, lng: 78.3715, type: 'shopping_mall', risk: 12, features: ['24/7 Operations', 'Security', 'Well-lit'], radius: 300 },
  { name: 'Apollo Hospital', lat: 17.4326, lng: 78.4071, type: 'hospital', risk: 8, features: ['24/7 Operations', 'Security', 'Emergency Services'], radius: 400 },
  { name: 'Care Hospitals', lat: 17.4369, lng: 78.4482, type: 'hospital', risk: 10, features: ['24/7 Emergency', 'Well-lit', 'Security'], radius: 350 },
  { name: 'Yashoda Hospital', lat: 17.4065, lng: 78.5294, type: 'hospital', risk: 12, features: ['24/7 Services', 'CCTV Coverage'], radius: 300 },
  { name: 'HITEC City', lat: 17.4435, lng: 78.3772, type: 'it_park', risk: 15, features: ['24/7 Activity', 'Private Security', 'CCTV'], radius: 500 },
  { name: 'Gachibowli IT Hub', lat: 17.4400, lng: 78.3489, type: 'it_park', risk: 18, features: ['Active Night Shift', 'Security Patrols'], radius: 600 },
  { name: 'Jubilee Hills', lat: 17.4239, lng: 78.4738, type: 'residential', risk: 20, features: ['Gated Communities', 'CCTV', 'Street Lights'], radius: 800 },
  { name: 'Banjara Hills', lat: 17.4185, lng: 78.4466, type: 'residential', risk: 22, features: ['Affluent Area', 'Security', 'Well-maintained'], radius: 700 },
  { name: 'Cyberabad Police Station', lat: 17.4504, lng: 78.3808, type: 'police_station', risk: 5, features: ['24/7 Police Presence', 'Safe Zone'], radius: 200 },
  { name: 'Banjara Hills Police', lat: 17.4196, lng: 78.4488, type: 'police_station', risk: 5, features: ['24/7 Operations', 'Immediate Response'], radius: 200 },
  { name: 'Begumpet Police Station', lat: 17.4400, lng: 78.4670, type: 'police_station', risk: 5, features: ['24/7 Active', 'Quick Response'], radius: 200 },
  { name: 'Madhapur Police Station', lat: 17.4485, lng: 78.3908, type: 'police_station', risk: 5, features: ['IT Corridor Security', '24/7'], radius: 200 },
  { name: 'Necklace Road', lat: 17.4239, lng: 78.4738, type: 'public_space', risk: 18, features: ['Well-lit', 'Tourist Area', 'Police Patrol'], radius: 400 },
  { name: 'Hussain Sagar Lake Area', lat: 17.4239, lng: 78.4738, type: 'public_space', risk: 20, features: ['Public Area', 'CCTV', 'Lighting'], radius: 500 },
  { name: 'Mindspace IT Park', lat: 17.4420, lng: 78.3740, type: 'it_park', risk: 16, features: ['Corporate Security', '24/7 Active', 'CCTV'], radius: 450 },
  { name: 'DLF Cyber City', lat: 17.4280, lng: 78.3390, type: 'it_park', risk: 17, features: ['Gated Campus', 'Security', 'Well-lit'], radius: 400 },
  { name: 'Kondapur Metro Station', lat: 17.4620, lng: 78.3650, type: 'transit_hub', risk: 25, features: ['Metro Security', 'CCTV', 'Crowded'], radius: 250 },
  { name: 'Hitech City Metro Station', lat: 17.4490, lng: 78.3810, type: 'transit_hub', risk: 22, features: ['Metro Police', 'CCTV', 'Well-lit'], radius: 250 }
];

export const cautionZones = [
  { name: 'Ameerpet Metro Area', lat: 17.4374, lng: 78.4482, type: 'transit_hub', risk: 45, features: ['Crowded but pickpockets', 'Moderate lighting'], radius: 400, reasons: ['Crowded transit area', 'Late night concerns'] },
  { name: 'Kukatpally Market', lat: 17.4849, lng: 78.4138, type: 'market', risk: 50, features: ['Busy during day', 'Deserted at night'], radius: 350, reasons: ['Crowded market', 'Poor night lighting'] },
  { name: 'LB Nagar', lat: 17.3525, lng: 78.5529, type: 'commercial', risk: 48, features: ['Mixed area', 'Variable safety'], radius: 500, reasons: ['Moderate crime reports', 'Uneven development'] },
  { name: 'Dilsukhnagar', lat: 17.3687, lng: 78.5244, type: 'commercial', risk: 52, features: ['Busy market', 'Crowded streets'], radius: 450, reasons: ['High density', 'Pickpocket reports', 'Traffic congestion'] },
  { name: 'Secunderabad Railway Station', lat: 17.4344, lng: 78.5012, type: 'transit_hub', risk: 50, features: ['Major transit point', 'Crowded'], radius: 400, reasons: ['Large crowds', 'Theft reports', 'Late night risk'] },
  { name: 'Koti Area', lat: 17.3753, lng: 78.4804, type: 'commercial', risk: 48, features: ['Commercial hub', 'Busy streets'], radius: 350, reasons: ['Crowded area', 'Moderate lighting', 'Pickpockets'] },
  { name: 'Mehdipatnam', lat: 17.3930, lng: 78.4380, type: 'commercial', risk: 46, features: ['Bus terminal area', 'Crowded'], radius: 400, reasons: ['Transit hub', 'Crowded', 'Variable lighting'] },
  { name: 'Uppal', lat: 17.4065, lng: 78.5591, type: 'residential', risk: 45, features: ['Developing area', 'Mixed population'], radius: 500, reasons: ['Under development', 'Uneven street lighting'] }
];

export const unsafeZones = [
  { name: 'Old City - Charminar Area', lat: 17.3616, lng: 78.4747, type: 'high_risk', risk: 75, features: ['Narrow lanes', 'Poor lighting', 'Crowded'], radius: 600, reasons: ['Narrow, poorly lit streets', 'High population density', 'Limited CCTV coverage', 'Historical crime reports'] },
  { name: 'Industrial Area - Balanagar', lat: 17.4860, lng: 78.4407, type: 'industrial', risk: 70, features: ['Isolated at night', 'Limited security'], radius: 500, reasons: ['Industrial zone - deserted at night', 'Poor street lighting', 'Limited public presence', 'No CCTV coverage'] },
  { name: 'Secluded Area - Outer Ring Road', lat: 17.3753, lng: 78.5000, type: 'secluded', risk: 80, features: ['Very dark', 'No CCTV', 'Isolated'], radius: 400, reasons: ['No street lighting', 'Zero CCTV coverage', 'Empty plots nearby', 'No nearby establishments', 'Weak mobile signal'] },
  { name: 'Red Light Area - Tank Bund Side Streets', lat: 17.4265, lng: 78.4738, type: 'red_light', risk: 85, features: ['Known red light area', 'Avoid after dark'], radius: 300, reasons: ['Known for illegal activities', 'Poor safety record', 'Harassment reports', 'Avoid especially at night'] },
  { name: 'Dark Zone - Miyapur Outskirts', lat: 17.5050, lng: 78.3585, type: 'dark_zone', risk: 78, features: ['No street lights', 'Empty area'], radius: 450, reasons: ['Complete darkness after 9 PM', 'Under-developed area', 'No CCTV cameras', 'Isolated location'] },
  { name: 'Signal-less Zone - Shamshabad Highway', lat: 17.2403, lng: 78.4294, type: 'no_signal', risk: 72, features: ['No mobile signal', 'Highway stretch'], radius: 800, reasons: ['Poor mobile network', 'Long isolated stretches', 'Limited emergency access', 'Highway accidents common'] },
  { name: 'Falaknuma Area', lat: 17.3200, lng: 78.4600, type: 'high_risk', risk: 73, features: ['Poor infrastructure', 'Limited lighting'], radius: 500, reasons: ['High crime reports', 'Poor street lighting', 'Limited police presence', 'Narrow streets'] },
  { name: 'Chandrayangutta', lat: 17.3400, lng: 78.4900, type: 'high_risk', risk: 70, features: ['Congested area', 'Poor lighting'], radius: 450, reasons: ['Dense population', 'Limited CCTV', 'Poor infrastructure', 'Crime reports'] },
  { name: 'Malakpet Industrial Area', lat: 17.3800, lng: 78.5100, type: 'industrial', risk: 68, features: ['Deserted at night', 'Industrial zone'], radius: 500, reasons: ['No activity after hours', 'Poor lighting', 'Isolated location'] },
  { name: 'Patancheru Industrial Area', lat: 17.5330, lng: 78.2640, type: 'industrial', risk: 75, features: ['Chemical industries', 'Isolated'], radius: 600, reasons: ['Completely deserted at night', 'No street lights', 'Far from city', 'No mobile signal in parts'] },
  { name: 'Rajendranagar Outskirts', lat: 17.3200, lng: 78.4000, type: 'secluded', risk: 72, features: ['Under-developed', 'Isolated'], radius: 550, reasons: ['Poor development', 'No street lighting', 'Isolated plots', 'Limited public transport'] }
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
