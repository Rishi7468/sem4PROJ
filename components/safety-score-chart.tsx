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
    if (score >= 800) return "text-[#059669]" // Emerald Green
    if (score >= 700) return "text-[#F97316]" // Vibrant Orange
    return "text-[#DC2626]" // Crimson Red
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
    <Card className="bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-[#1E293B]">
          <span>Safety Score Analysis</span>
          <Badge className={`${score >= 700 ? "bg-[#059669] text-white" : "bg-[#DC2626] text-white"}`}>
            {getScoreLabel(score)}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Main Score Display */}
        <div className="text-center">
          <div className={`text-4xl font-bold ${getScoreColor(score)}`}>
            {score}
            <span className="text-lg text-[#475569]">/1000</span>
          </div>
          {previousScore > 0 && (
            <div className="flex items-center justify-center gap-1 mt-2">
              <TrendIcon
                className={`h-4 w-4 ${
                  scoreDiff > 0 ? "text-[#059669]" : scoreDiff < 0 ? "text-[#DC2626]" : "text-[#475569]"
                }`}
              />
              <span
                className={`text-sm ${
                  scoreDiff > 0 ? "text-[#059669]" : scoreDiff < 0 ? "text-[#DC2626]" : "text-[#475569]"
                }`}
              >
                {scoreDiff > 0 ? "+" : ""}
                {scoreDiff} from last update
              </span>
            </div>
          )}
        </div>

        {/* Score Breakdown */}
        <div className="space-y-4">
          <h4 className="font-medium text-sm text-[#1E293B]">Contributing Factors</h4>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#1E293B]">Location Safety</span>
              <div className="flex items-center gap-2 w-32">
                <Progress value={factors.location * 10} className="flex-1" />
                <span className="text-xs w-8 text-[#475569]">{factors.location}/10</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-[#1E293B]">Time of Day</span>
              <div className="flex items-center gap-2 w-32">
                <Progress value={factors.timeOfDay * 10} className="flex-1" />
                <span className="text-xs w-8 text-[#475569]">{factors.timeOfDay}/10</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-[#1E293B]">Crowd Density</span>
              <div className="flex items-center gap-2 w-32">
                <Progress value={factors.crowdDensity * 10} className="flex-1" />
                <span className="text-xs w-8 text-[#475569]">{factors.crowdDensity}/10</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-[#1E293B]">Weather</span>
              <div className="flex items-center gap-2 w-32">
                <Progress value={factors.weatherConditions * 10} className="flex-1" />
                <span className="text-xs w-8 text-[#475569]">{factors.weatherConditions}/10</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-[#1E293B]">Local Events</span>
              <div className="flex items-center gap-2 w-32">
                <Progress value={factors.localEvents * 10} className="flex-1" />
                <span className="text-xs w-8 text-[#475569]">{factors.localEvents}/10</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
