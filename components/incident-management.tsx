"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { incidentReports, authorityUsers, type IncidentReport } from "@/lib/authority-data"
import { FileText, Search, Plus, MapPin, Clock, Eye } from "lucide-react"

export function IncidentManagement() {
  const [incidents, setIncidents] = useState<IncidentReport[]>(incidentReports)
  const [selectedIncident, setSelectedIncident] = useState<IncidentReport | null>(null)
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterSeverity, setFilterSeverity] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [showCreateForm, setShowCreateForm] = useState(false)

  const filteredIncidents = incidents.filter((incident) => {
    const matchesSearch =
      incident.touristName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      incident.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || incident.status === filterStatus
    const matchesSeverity = filterSeverity === "all" || incident.severity === filterSeverity

    return matchesSearch && matchesStatus && matchesSeverity
  })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "destructive"
      case "high":
        return "destructive"
      case "medium":
        return "secondary"
      case "low":
        return "outline"
      default:
        return "outline"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "destructive"
      case "investigating":
        return "secondary"
      case "resolved":
        return "default"
      case "closed":
        return "outline"
      default:
        return "outline"
    }
  }

  const updateIncidentStatus = (incidentId: string, newStatus: string) => {
    setIncidents((prev) =>
      prev.map((incident) =>
        incident.id === incidentId ? { ...incident, status: newStatus as any, updatedAt: new Date() } : incident,
      ),
    )
  }

  const assignIncident = (incidentId: string, authorityId: string) => {
    setIncidents((prev) =>
      prev.map((incident) =>
        incident.id === incidentId ? { ...incident, assignedTo: authorityId, updatedAt: new Date() } : incident,
      ),
    )
  }

  return (
    <div className="space-y-6">
      {/* Header and Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Incident Management
            </div>
            <Button onClick={() => setShowCreateForm(true)}>
              <Plus className="h-4 w-4 mr-2" />
              New Incident
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search incidents..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="investigating">Investigating</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterSeverity} onValueChange={setFilterSeverity}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severity</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Incidents List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Incidents ({filteredIncidents.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {filteredIncidents.map((incident) => (
                <div
                  key={incident.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors hover:bg-muted/50 ${
                    selectedIncident?.id === incident.id ? "border-primary bg-primary/5" : ""
                  }`}
                  onClick={() => setSelectedIncident(incident)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Badge variant={getSeverityColor(incident.severity)} className="text-xs">
                        {incident.severity.toUpperCase()}
                      </Badge>
                      <Badge variant={getStatusColor(incident.status)} className="text-xs">
                        {incident.status.toUpperCase()}
                      </Badge>
                    </div>
                    <span className="text-xs text-muted-foreground">{incident.createdAt.toLocaleDateString()}</span>
                  </div>

                  <h4 className="font-medium mb-1">{incident.touristName}</h4>
                  <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{incident.description}</p>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {incident.locationName}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {incident.createdAt.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))}

              {filteredIncidents.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No incidents found matching your criteria.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Incident Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Incident Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedIncident ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{selectedIncident.touristName}</h3>
                  <div className="flex gap-2">
                    <Badge variant={getSeverityColor(selectedIncident.severity)}>{selectedIncident.severity}</Badge>
                    <Badge variant={getStatusColor(selectedIncident.status)}>{selectedIncident.status}</Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Incident Type</p>
                    <p className="font-medium capitalize">{selectedIncident.type}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Tourist ID</p>
                    <p className="font-medium font-mono text-xs">{selectedIncident.touristId}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Location</p>
                    <p className="font-medium">{selectedIncident.locationName}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Reported By</p>
                    <p className="font-medium">{selectedIncident.reportedBy}</p>
                  </div>
                </div>

                <div>
                  <p className="text-muted-foreground text-sm mb-2">Description</p>
                  <p className="text-sm bg-muted/50 p-3 rounded">{selectedIncident.description}</p>
                </div>

                {selectedIncident.resolution && (
                  <div>
                    <p className="text-muted-foreground text-sm mb-2">Resolution</p>
                    <p className="text-sm bg-green-50 p-3 rounded border border-green-200">
                      {selectedIncident.resolution}
                    </p>
                  </div>
                )}

                <div>
                  <p className="text-muted-foreground text-sm mb-2">Evidence</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedIncident.evidence.map((evidence, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {evidence.replace(/_/g, " ")}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t">
                  <Select
                    value={selectedIncident.status}
                    onValueChange={(value) => updateIncidentStatus(selectedIncident.id, value)}
                  >
                    <SelectTrigger className="flex-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="open">Open</SelectItem>
                      <SelectItem value="investigating">Investigating</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select
                    value={selectedIncident.assignedTo || ""}
                    onValueChange={(value) => assignIncident(selectedIncident.id, value)}
                  >
                    <SelectTrigger className="flex-1">
                      <SelectValue placeholder="Assign to..." />
                    </SelectTrigger>
                    <SelectContent>
                      {authorityUsers.map((user) => (
                        <SelectItem key={user.id} value={user.id}>
                          {user.name} ({user.role})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p>Select an incident to view details</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
