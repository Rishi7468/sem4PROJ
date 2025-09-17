"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface SafetyScoreChartProps {
  score: number
  previousScore?: number
  factors: {
    location: number
    timeOfDay: number
    crowdDensity: number
    weatherConditions: number
    localEvents: number
  }
}

export function SafetyScoreChart({ score, previousScore = 0, factors }: SafetyScoreChartProps) {
  const getScoreColor = (score: number) => {
    if (score >= 800) return "text-green-600"
    if (score >= 700) return "text-yellow-600"
    return "text-red-600"
  }

  const getScoreLabel = (score: number) => {
    if (score >= 800) return "Excellent"
    if (score >= 700) return "Good"
    if (score >= 600) return "Caution"
    return "High Risk"
  }

  const scoreDiff = score - previousScore
  const TrendIcon = scoreDiff > 0 ? TrendingUp : scoreDiff < 0 ? TrendingDown : Minus

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Safety Score Analysis</span>
          <Badge variant={score >= 700 ? "default" : "destructive"}>{getScoreLabel(score)}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Main Score Display */}
        <div className="text-center">
          <div className={`text-4xl font-bold ${getScoreColor(score)}`}>
            {score}
            <span className="text-lg text-muted-foreground">/1000</span>
          </div>
          {previousScore > 0 && (
            <div className="flex items-center justify-center gap-1 mt-2">
              <TrendIcon
                className={`h-4 w-4 ${scoreDiff > 0 ? "text-green-600" : scoreDiff < 0 ? "text-red-600" : "text-gray-600"}`}
              />
              <span
                className={`text-sm ${scoreDiff > 0 ? "text-green-600" : scoreDiff < 0 ? "text-red-600" : "text-gray-600"}`}
              >
                {scoreDiff > 0 ? "+" : ""}
                {scoreDiff} from last update
              </span>
            </div>
          )}
        </div>

        {/* Score Breakdown */}
        <div className="space-y-4">
          <h4 className="font-medium text-sm">Contributing Factors</h4>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Location Safety</span>
              <div className="flex items-center gap-2 w-32">
                <Progress value={factors.location / 10} className="flex-1" />
                <span className="text-xs w-8">{factors.location}/10</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm">Time of Day</span>
              <div className="flex items-center gap-2 w-32">
                <Progress value={factors.timeOfDay / 10} className="flex-1" />
                <span className="text-xs w-8">{factors.timeOfDay}/10</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm">Crowd Density</span>
              <div className="flex items-center gap-2 w-32">
                <Progress value={factors.crowdDensity / 10} className="flex-1" />
                <span className="text-xs w-8">{factors.crowdDensity}/10</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm">Weather</span>
              <div className="flex items-center gap-2 w-32">
                <Progress value={factors.weatherConditions / 10} className="flex-1" />
                <span className="text-xs w-8">{factors.weatherConditions}/10</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm">Local Events</span>
              <div className="flex items-center gap-2 w-32">
                <Progress value={factors.localEvents / 10} className="flex-1" />
                <span className="text-xs w-8">{factors.localEvents}/10</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
