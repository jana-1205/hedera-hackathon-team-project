"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, Clock, Users, Shield } from "lucide-react"
import { useState, useEffect } from "react"
import { apiClient } from '@/lib/api'

export function VerificationStatus({ donations = [] }) {
  const [verificationData, setVerificationData] = useState({
    pending: [],
    stats: { verified: 0, pending: 0, rejected: 0, averageTime: "24 hours" }
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadVerificationData = async () => {
      try {
        setLoading(true)
        const [pendingRes, statsRes] = await Promise.all([
          apiClient.get('/api/donations/pending'),
          apiClient.get('/api/user/verification-stats')
        ])

        setVerificationData({
          pending: pendingRes.success ? pendingRes.data : [],
          stats: statsRes.success ? statsRes.data : { verified: 0, pending: 0, rejected: 0, averageTime: "24 hours" }
        })
      } catch (error) {
        console.error('Error loading verification data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadVerificationData()
  }, [donations])

  const handleBecomeValidator = async () => {
    try {
      const response = await apiClient.post('/api/community/become-validator')
      if (response.success) {
        alert("You've been registered as a validator! You can now start reviewing donations.")
      } else {
        throw new Error(response.error || 'Failed to register as validator')
      }
    } catch (error) {
      console.error('Error becoming validator:', error)
      alert(`Failed to register as validator: ${error.message}`)
    }
  }

  if (loading) {
    return (
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Verification Status
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-3">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="h-16 bg-muted rounded-lg animate-pulse"></div>
            ))}
          </div>
          <div className="h-12 bg-muted rounded-lg animate-pulse"></div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          Verification Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Verification Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="text-center p-3 bg-green-500/10 rounded-lg">
            <div className="text-2xl font-bold text-green-500">{verificationData.stats.verified}</div>
            <div className="text-xs text-muted-foreground">Verified</div>
          </div>
          <div className="text-center p-3 bg-yellow-500/10 rounded-lg">
            <div className="text-2xl font-bold text-yellow-500">{verificationData.stats.pending}</div>
            <div className="text-xs text-muted-foreground">Pending</div>
          </div>
        </div>

        {/* Average verification time */}
        <div className="p-3 bg-secondary/30 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm">Average Verification Time</span>
            <span className="font-semibold text-primary">{verificationData.stats.averageTime}</span>
          </div>
        </div>

        {/* Pending Verifications */}
        {verificationData.pending.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-semibold flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Pending Verifications
            </h4>
            {verificationData.pending.map((item) => (
              <div key={item.id} className="p-3 bg-secondary/30 rounded-lg">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h5 className="font-medium text-sm">{item.title || `Donation ${item.id}`}</h5>
                    <p className="text-xs text-muted-foreground">ID: {item.id}</p>
                  </div>
                  <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-700">
                    {item.status}
                  </Badge>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    <span>
                      {item.validators || 0}/{item.requiredValidators || 3} validators
                    </span>
                  </div>
                  <span>{item.timeLeft || "2 days"} left</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* How Verification Works */}
        <div className="space-y-3">
          <h4 className="font-semibold">How Verification Works</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
              <span>Community validators review your photos and details</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
              <span>GPS coordinates are verified for authenticity</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
              <span>Verified donations are recorded on blockchain</span>
            </div>
          </div>
        </div>

        <Button variant="outline" className="w-full bg-transparent" onClick={handleBecomeValidator}>
          Become a Validator
        </Button>
      </CardContent>
    </Card>
  )
}