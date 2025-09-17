// Authority dashboard data and functions
export interface AuthorityUser {
  id: string
  name: string
  role: "admin" | "operator" | "supervisor" | "emergency_responder"
  department: string
  location: string
  status: "online" | "offline" | "busy"
  lastActive: Date
  permissions: string[]
}

export interface IncidentReport {
  id: string
  touristId: string
  touristName: string
  type: "theft" | "medical" | "harassment" | "lost" | "accident" | "other"
  severity: "low" | "medium" | "high" | "critical"
  status: "open" | "investigating" | "resolved" | "closed"
  location: [number, number]
  locationName: string
  description: string
  reportedBy: string
  assignedTo?: string
  createdAt: Date
  updatedAt: Date
  resolution?: string
  evidence: string[]
}

export interface SystemAlert {
  id: string
  type: "system" | "security" | "maintenance" | "emergency"
  priority: "low" | "medium" | "high" | "critical"
  title: string
  message: string
  source: string
  timestamp: Date
  acknowledged: boolean
  acknowledgedBy?: string
  resolvedAt?: Date
}

export interface TouristActivity {
  id: string
  touristId: string
  touristName: string
  activity: string
  location: [number, number]
  locationName: string
  timestamp: Date
  riskLevel: number
  notes?: string
}

// Sample authority users
export const authorityUsers: AuthorityUser[] = [
  {
    id: "auth_001",
    name: "Inspector Raj Kumar",
    role: "supervisor",
    department: "Tourist Police",
    location: "Connaught Place Station",
    status: "online",
    lastActive: new Date(),
    permissions: ["view_tourists", "manage_alerts", "create_reports", "assign_cases"],
  },
  {
    id: "auth_002",
    name: "Officer Sarah Chen",
    role: "operator",
    department: "Emergency Response",
    location: "Central Command",
    status: "online",
    lastActive: new Date(Date.now() - 5 * 60 * 1000),
    permissions: ["view_tourists", "manage_alerts", "emergency_response"],
  },
  {
    id: "auth_003",
    name: "Admin Priya Sharma",
    role: "admin",
    department: "System Administration",
    location: "Headquarters",
    status: "online",
    lastActive: new Date(Date.now() - 2 * 60 * 1000),
    permissions: ["full_access", "system_config", "user_management", "reports"],
  },
  {
    id: "auth_004",
    name: "Dr. Michael Johnson",
    role: "emergency_responder",
    department: "Medical Emergency",
    location: "Mobile Unit 1",
    status: "busy",
    lastActive: new Date(Date.now() - 15 * 60 * 1000),
    permissions: ["emergency_response", "medical_access", "view_tourists"],
  },
]

// Sample incident reports
export const incidentReports: IncidentReport[] = [
  {
    id: "inc_001",
    touristId: "tourist_004",
    touristName: "Maria Garcia",
    type: "lost",
    severity: "high",
    status: "investigating",
    location: [28.58, 77.322],
    locationName: "Outer Ring Road Industrial",
    description: "Tourist reported missing for over 45 minutes in unsafe zone. Last known location in industrial area.",
    reportedBy: "Automated System",
    assignedTo: "auth_002",
    createdAt: new Date(Date.now() - 45 * 60 * 1000),
    updatedAt: new Date(Date.now() - 10 * 60 * 1000),
    evidence: ["gps_tracking", "zone_alert", "emergency_contact_notified"],
  },
  {
    id: "inc_002",
    touristId: "tourist_003",
    touristName: "Hans Mueller",
    type: "theft",
    severity: "medium",
    status: "open",
    location: [28.6562, 77.2425],
    locationName: "Old Delhi Market",
    description: "Tourist reported wallet theft in crowded market area. Suspect description provided.",
    reportedBy: "Tourist Self-Report",
    assignedTo: "auth_001",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    evidence: ["witness_statement", "cctv_request", "police_report"],
  },
  {
    id: "inc_003",
    touristId: "tourist_001",
    touristName: "John Smith",
    type: "medical",
    severity: "low",
    status: "resolved",
    location: [28.6315, 77.2175],
    locationName: "Connaught Place",
    description: "Tourist requested medical assistance for minor injury. First aid provided on site.",
    reportedBy: "Tourist Self-Report",
    assignedTo: "auth_004",
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    resolution: "First aid provided. Tourist advised to visit hospital if symptoms persist.",
    evidence: ["medical_report", "first_aid_log"],
  },
]

// Sample system alerts
export const systemAlerts: SystemAlert[] = [
  {
    id: "alert_sys_001",
    type: "emergency",
    priority: "critical",
    title: "Tourist in Unsafe Zone",
    message: "Maria Garcia has been in unsafe industrial zone for over 30 minutes without response",
    source: "Geofencing System",
    timestamp: new Date(Date.now() - 20 * 60 * 1000),
    acknowledged: false,
  },
  {
    id: "alert_sys_002",
    type: "security",
    priority: "high",
    title: "Multiple Zone Violations",
    message: "3 tourists have entered caution zones within the last hour",
    source: "Zone Monitoring",
    timestamp: new Date(Date.now() - 35 * 60 * 1000),
    acknowledged: true,
    acknowledgedBy: "auth_001",
  },
  {
    id: "alert_sys_003",
    type: "system",
    priority: "medium",
    title: "GPS Signal Weak",
    message: "GPS tracking quality degraded for 2 tourists in Old Delhi area",
    source: "Tracking System",
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
    acknowledged: true,
    acknowledgedBy: "auth_003",
  },
]

// Sample tourist activities
export const touristActivities: TouristActivity[] = [
  {
    id: "act_001",
    touristId: "tourist_001",
    touristName: "John Smith",
    activity: "Entered safe zone",
    location: [28.6315, 77.2175],
    locationName: "Connaught Place",
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    riskLevel: 1,
  },
  {
    id: "act_002",
    touristId: "tourist_003",
    touristName: "Hans Mueller",
    activity: "Reported incident",
    location: [28.6562, 77.2425],
    locationName: "Old Delhi Market",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    riskLevel: 6,
    notes: "Theft reported - wallet stolen",
  },
  {
    id: "act_003",
    touristId: "tourist_004",
    touristName: "Maria Garcia",
    activity: "Lost contact",
    location: [28.58, 77.322],
    locationName: "Industrial Area",
    timestamp: new Date(Date.now() - 45 * 60 * 1000),
    riskLevel: 9,
    notes: "No response for 45+ minutes",
  },
]

// Utility functions
export function getIncidentsByStatus(status: string) {
  return incidentReports.filter((incident) => incident.status === status)
}

export function getAlertsByPriority(priority: string) {
  return systemAlerts.filter((alert) => alert.priority === priority && !alert.acknowledged)
}

export function getOnlineAuthorities() {
  return authorityUsers.filter((user) => user.status === "online")
}

export function getTouristRiskDistribution() {
  const riskLevels = { low: 0, medium: 0, high: 0, critical: 0 }

  touristActivities.forEach((activity) => {
    if (activity.riskLevel <= 3) riskLevels.low++
    else if (activity.riskLevel <= 6) riskLevels.medium++
    else if (activity.riskLevel <= 8) riskLevels.high++
    else riskLevels.critical++
  })

  return riskLevels
}

export function generateDashboardStats() {
  return {
    totalTourists: 127,
    activeTourists: 89,
    safetyAlerts: systemAlerts.filter((a) => !a.acknowledged).length,
    openIncidents: incidentReports.filter((i) => i.status === "open" || i.status === "investigating").length,
    onlineAuthorities: getOnlineAuthorities().length,
    totalAuthorities: authorityUsers.length,
    avgResponseTime: "4.2 min",
    systemUptime: "99.8%",
  }
}
