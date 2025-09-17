"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AuthorityStats } from "@/components/authority-stats"
import { IncidentManagement } from "@/components/incident-management"
import { TouristMonitoring } from "@/components/tourist-monitoring"
import { useLanguage } from "@/hooks/use-language"
import { getTranslation } from "@/lib/i18n"
import { Shield, BarChart3, Users, FileText, Settings, Bell } from "lucide-react"

type TabType = "overview" | "incidents" | "tourists" | "settings"

export default function AuthoritiesPage() {
  const { language } = useLanguage()
  const [activeTab, setActiveTab] = useState<TabType>("overview")

  const tabs = [
    { id: "overview" as const, label: "Overview", icon: BarChart3 },
    { id: "incidents" as const, label: "Incidents", icon: FileText },
    { id: "tourists" as const, label: "Tourists", icon: Users },
    { id: "settings" as const, label: "Settings", icon: Settings },
  ]

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <Shield className="h-8 w-8 text-primary" />
            {getTranslation(language, "authorities")} Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Comprehensive monitoring and management system for tourist safety operations
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Bell className="h-4 w-4 mr-2" />
            Alerts (3)
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Tab Navigation */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <Button
                  key={tab.id}
                  variant={activeTab === tab.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveTab(tab.id)}
                  className="flex items-center gap-2"
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </Button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <AuthorityStats />

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                  <FileText className="h-6 w-6" />
                  Create Incident Report
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                  <Users className="h-6 w-6" />
                  Monitor Tourists
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                  <Bell className="h-6 w-6" />
                  Send Alert
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "incidents" && <IncidentManagement />}
      {activeTab === "tourists" && <TouristMonitoring />}

      {activeTab === "settings" && (
        <Card>
          <CardHeader>
            <CardTitle>System Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Alert Configuration</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Emergency Response Time (minutes)</span>
                    <input type="number" defaultValue="5" className="w-20 px-2 py-1 border rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Geofence Alert Sensitivity</span>
                    <select className="px-2 py-1 border rounded">
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Auto-assign Incidents</span>
                    <input type="checkbox" defaultChecked />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">System Monitoring</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground">Database Status</p>
                    <p className="font-semibold text-green-600">Online</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground">API Response Time</p>
                    <p className="font-semibold">127ms</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground">Active Connections</p>
                    <p className="font-semibold">89</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground">System Load</p>
                    <p className="font-semibold">23%</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
