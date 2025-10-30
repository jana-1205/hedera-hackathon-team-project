"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Target, Calendar, Award } from "lucide-react"
import { useState, useEffect } from "react"
import { apiClient } from '@/lib/api'

export function ImpactTracker({ stats = null }) {
  const [impactStats, setImpactStats] = useState(stats)
  const [loading, setLoading] = useState(!stats)

  useEffect(() => {
    const loadStats = async () => {
      if (!stats) {
        try {
          setLoading(true)
          const response = await apiClient.get('/api/user/stats')
          if (response.success) {
            setImpactStats(response.data)
          }
        } catch (error) {
          console.error('Error loading stats:', error)
        } finally {
          setLoading(false)
        }
      }
    }

    loadStats()
  }, [stats])

  const monthlyStats = {
    current: impactStats?.monthlyTokens || 0,
    goal: impactStats?.monthlyGoal || 500,
    percentage: impactStats?.monthlyTokens ? Math.min(100, (impactStats.monthlyTokens / (impactStats.monthlyGoal || 500)) * 100) : 0,
  }

  const impactMetrics = [
    { 
      label: "This Month", 
      value: impactStats?.monthlyTokens || 0, 
      change: "+15%", 
      color: "text-green-500" 
    },
    { 
      label: "This Year", 
      value: impactStats?.yearlyTokens || 0, 
      change: "+42%", 
      color: "text-blue-500" 
    },
    { 
      label: "All Time", 
      value: impactStats?.totalTokens || 0, 
      change: "+128%", 
      color: "text-primary" 
    },
  ]

  if (loading) {
    return (
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Impact Tracker
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <div className="h-4 bg-muted rounded animate-pulse w-3/4"></div>
            <div className="h-3 bg-muted rounded animate-pulse"></div>
            <div className="h-2 bg-muted rounded animate-pulse"></div>
          </div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-12 bg-muted rounded animate-pulse"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Impact Tracker
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Monthly Goal */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Target className="w-4 h-4 text-primary" />
              Monthly Goal
            </span>
            <span className="text-sm font-semibold">
              {monthlyStats.current} / {monthlyStats.goal}
            </span>
          </div>
          <Progress value={monthlyStats.percentage} className="h-3" />
          <p className="text-sm text-muted-foreground">
            {monthlyStats.goal - monthlyStats.current} tokens to reach your goal
          </p>
        </div>

        {/* Impact Metrics */}
        <div className="space-y-4">
          <h4 className="font-semibold flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Token Earnings
          </h4>
          {impactMetrics.map((metric, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
              <span className="text-sm">{metric.label}</span>
              <div className="text-right">
                <div className="font-bold">{metric.value.toLocaleString()}</div>
                <div className={`text-xs ${metric.color}`}>{metric.change}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Badge */}
        {monthlyStats.percentage >= 75 && (
          <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-4 h-4 text-primary" />
              <span className="font-semibold text-primary">Rising Star</span>
            </div>
            <p className="text-sm text-muted-foreground">
              You're in the top 25% of contributors this month! Keep up the amazing work.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}