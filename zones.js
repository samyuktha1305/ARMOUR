// Real Hyderabad location data with safety classifications

export const safeZones = [
  // Shopping Malls & Commercial Areas
  {
    name: 'Inorbit Mall',
    lat: 17.4357,
    lng: 78.3915,
    type: 'shopping_mall',
    risk: 10,
    features: ['24/7 Security', 'CCTV', 'Well-lit', 'Crowded'],
    radius: 300
  },
  {
    name: 'GVK One Mall',
    lat: 17.4311,
    lng: 78.4402,
    type: 'shopping_mall',
    risk: 15,
    features: ['Security Guards', 'CCTV', 'Busy Area'],
    radius: 250
  },
  {
    name: 'Forum Sujana Mall',
    lat: 17.4424,
    lng: 78.3715,
    type: 'shopping_mall',
    risk: 12,
    features: ['24/7 Operations', 'Security', 'Well-lit'],
    radius: 300
  },
  
  // Hospitals
  {
    name: 'Apollo Hospital',
    lat: 17.4326,
    lng: 78.4071,
    type: 'hospital',
    risk: 8,
    features: ['24/7 Operations', 'Security', 'Emergency Services'],
    radius: 400
  },
  {
    name: 'Care Hospitals',
    lat: 17.4369,
    lng: 78.4482,
    type: 'hospital',
    risk: 10,
    features: ['24/7 Emergency', 'Well-lit', 'Security'],
    radius: 350
  },
  {
    name: 'Yashoda Hospital',
    lat: 17.4065,
    lng: 78.5294,
    type: 'hospital',
    risk: 12,
    features: ['24/7 Services', 'CCTV Coverage'],
    radius: 300
  },
  
  // IT Parks (24/7 Operations)
  {
    name: 'HITEC City',
    lat: 17.4435,
    lng: 78.3772,
    type: 'it_park',
    risk: 15,
    features: ['24/7 Activity', 'Private Security', 'CCTV'],
    radius: 500
  },
  {
    name: 'Gachibowli IT Hub',
    lat: 17.4400,
    lng: 78.3489,
    type: 'it_park',
    risk: 18,
    features: ['Active Night Shift', 'Security Patrols'],
    radius: 600
  },
  
  // Safe Residential Areas
  {
    name: 'Jubilee Hills',
    lat: 17.4239,
    lng: 78.4738,
    type: 'residential',
    risk: 20,
    features: ['Gated Communities', 'CCTV', 'Street Lights'],
    radius: 800
  },
  {
    name: 'Banjara Hills',
    lat: 17.4185,
    lng: 78.4466,
    type: 'residential',
    risk: 22,
    features: ['Affluent Area', 'Security', 'Well-maintained'],
    radius: 700
  },
  
  // Police Stations
  {
    name: 'Cyberabad Police Station',
    lat: 17.4504,
    lng: 78.3808,
    type: 'police_station',
    risk: 5,
    features: ['24/7 Police Presence', 'Safe Zone'],
    radius: 200
  },
  {
    name: 'Banjara Hills Police',
    lat: 17.4196,
    lng: 78.4488,
    type: 'police_station',
    risk: 5,
    features: ['24/7 Operations', 'Immediate Response'],
    radius: 200
  }
];

export const cautionZones = [
  // Moderate Risk Areas
  {
    name: 'Ameerpet Metro Area',
    lat: 17.4374,
    lng: 78.4482,
    type: 'transit_hub',
    risk: 45,
    features: ['Crowded but pickpockets', 'Moderate lighting'],
    radius: 400,
    reasons: ['Crowded transit area', 'Late night concerns']
  },
  {
    name: 'Kukatpally Market',
    lat: 17.4849,
    lng: 78.4138,
    type: 'market',
    risk: 50,
    features: ['Busy during day', 'Deserted at night'],
    radius: 350,
    reasons: ['Crowded market', 'Poor night lighting']
  },
  {
    name: 'LB Nagar',
    lat: 17.3525,
    lng: 78.5529,
    type: 'commercial',
    risk: 48,
    features: ['Mixed area', 'Variable safety'],
    radius: 500,
    reasons: ['Moderate crime reports', 'Uneven development']
  }
];

export const unsafeZones = [
  // High Risk Areas - Based on actual safety concerns
  {
    name: 'Old City - Charminar Area',
    lat: 17.3616,
    lng: 78.4747,
    type: 'high_risk',
    risk: 75,
    features: ['Narrow lanes', 'Poor lighting', 'Crowded'],
    radius: 600,
    reasons: [
      'Narrow, poorly lit streets',
      'High population density',
      'Limited CCTV coverage',
      'Historical crime reports'
    ]
  },
  {
    name: 'Industrial Area - Balanagar',
    lat: 17.4860,
    lng: 78.4407,
    type: 'industrial',
    risk: 70,
    features: ['Isolated at night', 'Limited security'],
    radius: 500,
    reasons: [
      'Industrial zone - deserted at night',
      'Poor street lighting',
      'Limited public presence',
      'No CCTV coverage'
    ]
  },
  {
    name: 'Secluded Area - Outer Ring Road',
    lat: 17.3753,
    lng: 78.5000,
    type: 'secluded',
    risk: 80,
    features: ['Very dark', 'No CCTV', 'Isolated'],
    radius: 400,
    reasons: [
      'No street lighting',
      'Zero CCTV coverage',
      'Empty plots nearby',
      'No nearby establishments',
      'Weak mobile signal'
    ]
  },
  {
    name: 'Red Light Area - Tank Bund Side Streets',
    lat: 17.4265,
    lng: 78.4738,
    type: 'red_light',
    risk: 85,
    features: ['Known red light area', 'Avoid after dark'],
    radius: 300,
    reasons: [
      'Known for illegal activities',
      'Poor safety record',
      'Harassment reports',
      'Avoid especially at night'
    ]
  },
  {
    name: 'Dark Zone - Miyapur Outskirts',
    lat: 17.5050,
    lng: 78.3585,
    type: 'dark_zone',
    risk: 78,
    features: ['No street lights', 'Empty area'],
    radius: 450,
    reasons: [
      'Complete darkness after 9 PM',
      'Under-developed area',
      'No CCTV cameras',
      'Isolated location'
    ]
  },
  {
    name: 'Signal-less Zone - Shamshabad Highway',
    lat: 17.2403,
    lng: 78.4294,
    type: 'no_signal',
    risk: 72,
    features: ['No mobile signal', 'Highway stretch'],
    radius: 800,
    reasons: [
      'Poor mobile network',
      'Long isolated stretches',
      'Limited emergency access',
      'Highway accidents common'
    ]
  }
];

// Get zone color based on risk score
export const getZoneColor = (risk) => {
  if (risk <= 30) return '#00FF00'; // Green - Safe
  if (risk <= 60) return '#FFFF00'; // Yellow - Caution
  return '#FF0000'; // Red - Unsafe
};

// Get zone opacity based on risk
export const getZoneOpacity = (risk) => {
  if (risk <= 30) return 0.2;
  if (risk <= 60) return 0.35;
  return 0.5;
};
