// Simulate map data for SafeYatra
export interface SafetyZone {
  id: string
  name: string
  type: "safe" | "unsafe" | "caution"
  coordinates: [number, number][] // Polygon coordinates [lat, lng]
  center: [number, number] // Center point [lat, lng]
  radius?: number // For circular zones
  riskLevel: number // 1-10 scale
  description: string
  lastUpdated: Date
  incidents: number
  crowdDensity: "low" | "medium" | "high"
  timeRestrictions?: {
    start: string // "22:00"
    end: string // "06:00"
  }
}

export interface TouristMarker {
  id: string
  name: string
  nationality: string
  position: [number, number] // [lat, lng]
  status: "safe" | "warning" | "emergency" | "offline"
  lastSeen: Date
  safetyScore: number
  digitalIdVerified: boolean
  emergencyContact: string
  currentActivity: string
}

export interface GeofenceAlert {
  id: string
  touristId: string
  touristName: string
  alertType: "zone_entry" | "zone_exit" | "boundary_violation" | "curfew_violation"
  zoneName: string
  zoneType: "safe" | "unsafe" | "caution"
  timestamp: Date
  severity: "low" | "medium" | "high"
  message: string
  acknowledged: boolean
  location: [number, number]
}

export interface ScamZone {
  id: string
  name: string
  coordinates: [number, number][] // Polygon coordinates [lat, lng]
  center: [number, number] // Center point [lat, lng]
  riskLevel: number // 1-10 scale
  description: string
  lastUpdated: Date
  reportedScams: number
  commonScams: string[]
  preventionTips: string[]
}

// Sample safety zones for New Delhi
export const safetyZones: SafetyZone[] = [
  {
    id: "zone_001",
    name: "Connaught Place",
    type: "safe",
    coordinates: [
      [28.6315, 77.2167],
      [28.6325, 77.218],
      [28.631, 77.219],
      [28.63, 77.2175],
      [28.6315, 77.2167],
    ],
    center: [28.6315, 77.2175],
    riskLevel: 2,
    description: "Well-patrolled commercial area with high security presence",
    lastUpdated: new Date(),
    incidents: 1,
    crowdDensity: "high",
  },
  {
    id: "zone_002",
    name: "India Gate Area",
    type: "safe",
    coordinates: [
      [28.6129, 77.2295],
      [28.614, 77.231],
      [28.612, 77.232],
      [28.611, 77.2305],
      [28.6129, 77.2295],
    ],
    center: [28.6129, 77.2305],
    riskLevel: 1,
    description: "Tourist-friendly area with regular police patrols",
    lastUpdated: new Date(),
    incidents: 0,
    crowdDensity: "medium",
  },
  {
    id: "zone_003",
    name: "Old Delhi Market",
    type: "caution",
    coordinates: [
      [28.6562, 77.241],
      [28.6575, 77.2425],
      [28.656, 77.244],
      [28.6545, 77.2425],
      [28.6562, 77.241],
    ],
    center: [28.6562, 77.2425],
    riskLevel: 6,
    description: "Crowded market area - exercise caution with belongings",
    lastUpdated: new Date(),
    incidents: 8,
    crowdDensity: "high",
    timeRestrictions: {
      start: "22:00",
      end: "06:00",
    },
  },
  {
    id: "zone_004",
    name: "Outer Ring Road Industrial",
    type: "unsafe",
    coordinates: [
      [28.58, 77.32],
      [28.582, 77.322],
      [28.58, 77.324],
      [28.578, 77.322],
      [28.58, 77.32],
    ],
    center: [28.58, 77.322],
    riskLevel: 9,
    description: "Industrial area with limited security - avoid after dark",
    lastUpdated: new Date(),
    incidents: 15,
    crowdDensity: "low",
    timeRestrictions: {
      start: "20:00",
      end: "07:00",
    },
  },
  {
    id: "zone_005",
    name: "Diplomatic Enclave",
    type: "safe",
    coordinates: [
      [28.595, 77.205],
      [28.597, 77.207],
      [28.595, 77.209],
      [28.593, 77.207],
      [28.595, 77.205],
    ],
    center: [28.595, 77.207],
    riskLevel: 1,
    description: "High-security diplomatic area with excellent safety record",
    lastUpdated: new Date(),
    incidents: 0,
    crowdDensity: "low",
  },
]

export const scamZones: ScamZone[] = [
  {
    id: "scam_001",
    name: "Paharganj Market",
    coordinates: [
      [28.6435, 77.2085],
      [28.6445, 77.2095],
      [28.6435, 77.2105],
      [28.6425, 77.2095],
      [28.6435, 77.2085],
    ],
    center: [28.6435, 77.2095],
    riskLevel: 8,
    description: "Tourist area known for overcharging and fake goods",
    lastUpdated: new Date(),
    reportedScams: 45,
    commonScams: ["Overpriced goods", "Fake gemstones", "Restaurant bill padding"],
    preventionTips: [
      "Always negotiate prices beforehand",
      "Check restaurant menus for prices",
      "Avoid buying expensive items from street vendors",
    ],
  },
  {
    id: "scam_002",
    name: "Karol Bagh Shopping",
    coordinates: [
      [28.6515, 77.1905],
      [28.6525, 77.1915],
      [28.6515, 77.1925],
      [28.6505, 77.1915],
      [28.6515, 77.1905],
    ],
    center: [28.6515, 77.1915],
    riskLevel: 7,
    description: "Shopping district with frequent tourist scams",
    lastUpdated: new Date(),
    reportedScams: 32,
    commonScams: ["Fake branded goods", "Credit card skimming", "Taxi overcharging"],
    preventionTips: ["Use official payment methods", "Verify brand authenticity", "Use prepaid taxi services"],
  },
  {
    id: "scam_003",
    name: "Red Fort Area",
    coordinates: [
      [28.6562, 77.241],
      [28.6572, 77.242],
      [28.6562, 77.243],
      [28.6552, 77.242],
      [28.6562, 77.241],
    ],
    center: [28.6562, 77.242],
    riskLevel: 6,
    description: "Tourist hotspot with guide and souvenir scams",
    lastUpdated: new Date(),
    reportedScams: 28,
    commonScams: ["Fake tour guides", "Overpriced souvenirs", "Photography fees"],
    preventionTips: [
      "Use official tour guides only",
      "Research souvenir prices beforehand",
      "Clarify photography rules",
    ],
  },
]

// Sample tourist markers
export const touristMarkers: TouristMarker[] = [
  {
    id: "tourist_001",
    name: "John Smith",
    nationality: "United States",
    position: [28.6315, 77.2175], // Connaught Place
    status: "safe",
    lastSeen: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    safetyScore: 850,
    digitalIdVerified: true,
    emergencyContact: "+1-555-0123",
    currentActivity: "Shopping",
  },
  {
    id: "tourist_002",
    name: "Emma Johnson",
    nationality: "United Kingdom",
    position: [28.6129, 77.2305], // India Gate
    status: "safe",
    lastSeen: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
    safetyScore: 920,
    digitalIdVerified: true,
    emergencyContact: "+44-20-7946-0958",
    currentActivity: "Sightseeing",
  },
  {
    id: "tourist_003",
    name: "Hans Mueller",
    nationality: "Germany",
    position: [28.6562, 77.2425], // Old Delhi Market
    status: "warning",
    lastSeen: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
    safetyScore: 650,
    digitalIdVerified: true,
    emergencyContact: "+49-30-12345678",
    currentActivity: "Market visit",
  },
  {
    id: "tourist_004",
    name: "Maria Garcia",
    nationality: "Spain",
    position: [28.58, 77.322], // Industrial area
    status: "emergency",
    lastSeen: new Date(Date.now() - 45 * 60 * 1000), // 45 minutes ago
    safetyScore: 300,
    digitalIdVerified: false,
    emergencyContact: "+34-91-123-4567",
    currentActivity: "Unknown",
  },
  {
    id: "tourist_005",
    name: "Yuki Tanaka",
    nationality: "Japan",
    position: [28.595, 77.207], // Diplomatic area
    status: "safe",
    lastSeen: new Date(Date.now() - 1 * 60 * 1000), // 1 minute ago
    safetyScore: 950,
    digitalIdVerified: true,
    emergencyContact: "+81-3-1234-5678",
    currentActivity: "Embassy visit",
  },
]

// Generate geofence alerts
export function generateGeofenceAlerts(): GeofenceAlert[] {
  const alerts: GeofenceAlert[] = [
    {
      id: "alert_001",
      touristId: "tourist_003",
      touristName: "Hans Mueller",
      alertType: "zone_entry",
      zoneName: "Old Delhi Market",
      zoneType: "caution",
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
      severity: "medium",
      message: "Tourist entered caution zone - monitoring increased",
      acknowledged: false,
      location: [28.6562, 77.2425],
    },
    {
      id: "alert_002",
      touristId: "tourist_004",
      touristName: "Maria Garcia",
      alertType: "zone_entry",
      zoneName: "Outer Ring Road Industrial",
      zoneType: "unsafe",
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      severity: "high",
      message: "Tourist entered unsafe zone - immediate attention required",
      acknowledged: false,
      location: [28.58, 77.322],
    },
    {
      id: "alert_003",
      touristId: "tourist_004",
      touristName: "Maria Garcia",
      alertType: "curfew_violation",
      zoneName: "Outer Ring Road Industrial",
      zoneType: "unsafe",
      timestamp: new Date(Date.now() - 20 * 60 * 1000),
      severity: "high",
      message: "Tourist in restricted area during curfew hours",
      acknowledged: false,
      location: [28.58, 77.322],
    },
  ]

  return alerts
}

// Check if a point is inside a polygon (geofencing)
export function isPointInPolygon(point: [number, number], polygon: [number, number][]): boolean {
  const [lat, lng] = point
  let inside = false

  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [lati, lngi] = polygon[i]
    const [latj, lngj] = polygon[j]

    if (lngi > lng !== lngj > lng && lat < ((latj - lati) * (lng - lngi)) / (lngj - lngi) + lati) {
      inside = !inside
    }
  }

  return inside
}

// Calculate distance between two points
export function calculateDistance(point1: [number, number], point2: [number, number]): number {
  const [lat1, lng1] = point1
  const [lat2, lng2] = point2

  const R = 6371 // Earth's radius in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLng = ((lng2 - lng1) * Math.PI) / 180

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) * Math.sin(dLng / 2)

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

// Get zone type for a location
export function getZoneTypeForLocation(location: [number, number]): SafetyZone | null {
  for (const zone of safetyZones) {
    if (isPointInPolygon(location, zone.coordinates)) {
      return zone
    }
  }
  return null
}
