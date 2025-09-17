"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { generateDashboardStats, getTouristRiskDistribution } from "@/lib/authority-data"
import { Users, Shield, AlertTriangle, Clock, TrendingUp, Server, UserCheck } from "lucide-react"

export function AuthorityStats() {
  const stats = generateDashboardStats()
  const riskDistribution = getTouristRiskDistribution()
  const totalRisk = Object.values(riskDistribution).reduce((a, b) => a + b, 0)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Total Tourists */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Users className="h-4 w-4 text-primary" />
            Total Tourists
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalTourists}</div>
          <p className="text-xs text-muted-foreground mt-1">
            <span className="text-green-600">{stats.activeTourists}</span> currently active
          </p>
          <Progress value={(stats.activeTourists / stats.totalTourists) * 100} className="mt-2" />
        </CardContent>
      </Card>

      {/* Safety Alerts */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-destructive" />
            Safety Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-destructive">{stats.safetyAlerts}</div>
          <p className="text-xs text-muted-foreground mt-1">Require immediate attention</p>
          <Badge variant="destructive" className="mt-2">
            {stats.safetyAlerts > 0 ? "Action Required" : "All Clear"}
          </Badge>
        </CardContent>
      </Card>

      {/* Open Incidents */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Shield className="h-4 w-4 text-secondary" />
            Open Incidents
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.openIncidents}</div>
          <p className="text-xs text-muted-foreground mt-1">Under investigation</p>
          <div className="flex items-center gap-1 mt-2">
            <Clock className="h-3 w-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Avg response: {stats.avgResponseTime}</span>
          </div>
        </CardContent>
      </Card>

      {/* Online Authorities */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-chart-1" />
            Online Authorities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {stats.onlineAuthorities}
            <span className="text-sm text-muted-foreground">/{stats.totalAuthorities}</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Available for response</p>
          <Progress value={(stats.onlineAuthorities / stats.totalAuthorities) * 100} className="mt-2" />
        </CardContent>
      </Card>

      {/* Risk Distribution */}
      <Card className="md:col-span-2">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-chart-2" />
            Tourist Risk Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Low Risk</span>
              <div className="flex items-center gap-2">
                <Progress value={(riskDistribution.low / totalRisk) * 100} className="w-20" />
                <span className="text-sm font-medium w-8">{riskDistribution.low}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Medium Risk</span>
              <div className="flex items-center gap-2">
                <Progress value={(riskDistribution.medium / totalRisk) * 100} className="w-20" />
                <span className="text-sm font-medium w-8">{riskDistribution.medium}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">High Risk</span>
              <div className="flex items-center gap-2">
                <Progress value={(riskDistribution.high / totalRisk) * 100} className="w-20" />
                <span className="text-sm font-medium w-8">{riskDistribution.high}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Critical Risk</span>
              <div className="flex items-center gap-2">
                <Progress value={(riskDistribution.critical / totalRisk) * 100} className="w-20" />
                <span className="text-sm font-medium w-8">{riskDistribution.critical}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Status */}
      <Card className="md:col-span-2">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Server className="h-4 w-4 text-chart-3" />
            System Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-2xl font-bold text-green-600">{stats.systemUptime}</div>
              <p className="text-xs text-muted-foreground">System Uptime</p>
            </div>
            <div>
              <div className="text-2xl font-bold">{stats.avgResponseTime}</div>
              <p className="text-xs text-muted-foreground">Avg Response Time</p>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>GPS Tracking</span>
              <Badge variant="default">Online</Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Alert System</span>
              <Badge variant="default">Active</Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Emergency Response</span>
              <Badge variant="default">Ready</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
