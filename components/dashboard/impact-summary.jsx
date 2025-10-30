"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Heart, Users, Globe, Award } from "lucide-react"
import { useState, useEffect } from "react"
import { apiClient } from "@/lib/api"
import { useSession } from "next-auth/react"

export function ImpactSummary() {
  const [impactData, setImpactData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { data: session } = useSession();

  useEffect(() => {
    const fetchImpactData = async () => {
      if (!session) {
        setLoading(false);
        return;
      }

      try {
        const [profileResponse, donationsResponse] = await Promise.all([
          apiClient.get('/api/user/profile'),
          apiClient.get('/api/donations/history')
        ]);

        let totalDonations = 0;
        let impactStats = { books: 0, food: 0, clothes: 0, environment: 0 };

        if (donationsResponse.success && donationsResponse.data) {
          totalDonations = donationsResponse.data.length;
          
          // Calculate impact by category
          donationsResponse.data.forEach(donation => {
            if (donation.category && donation.quantity) {
              impactStats[donation.category] = (impactStats[donation.category] || 0) + parseInt(donation.quantity);
            }
          });
        }

        // Calculate impact metrics based on real data
        const livesImpacted = Math.min(totalDonations * 3, 500);
        const communityConnections = Math.min(totalDonations * 2, 100);
        const globalReach = Math.min(totalDonations, 20);
        const achievementLevel = Math.min(Math.floor(totalDonations / 5) + 1, 10);

        setImpactData({
          livesImpacted,
          communityConnections, 
          globalReach,
          achievementLevel,
          totalDonations,
          impactStats
        });

      } catch (error) {
        console.error('Error fetching impact data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchImpactData();
  }, [session]);

  const impactMetrics = impactData ? [
    {
      label: "Lives Impacted",
      value: impactData.livesImpacted,
      total: 500,
      icon: Heart,
      color: "text-red-500",
      bgColor: "bg-red-500/10",
    },
    {
      label: "Community Connections",
      value: impactData.communityConnections,
      total: 100,
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      label: "Global Reach",
      value: impactData.globalReach,
      total: 20,
      icon: Globe,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      label: "Achievement Level",
      value: impactData.achievementLevel,
      total: 10,
      icon: Award,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
  ] : [];

  if (loading) {
    return (
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            Your Impact Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-muted rounded-full animate-pulse"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-muted rounded w-24 animate-pulse"></div>
                    <div className="h-3 bg-muted rounded w-16 animate-pulse"></div>
                  </div>
                </div>
                <Progress value={0} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-primary" />
          Your Impact Summary
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {impactMetrics.map((metric, index) => {
            const Icon = metric.icon
            const percentage = metric.total > 0 ? (metric.value / metric.total) * 100 : 0

            return (
              <div key={index} className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${metric.bgColor} rounded-full flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${metric.color}`} />
                  </div>
                  <div>
                    <div className="font-semibold">{metric.label}</div>
                    <div className="text-sm text-muted-foreground">
                      {metric.value} / {metric.total}
                    </div>
                  </div>
                </div>
                <Progress value={percentage} className="h-2" />
              </div>
            )
          })}
        </div>

        <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
          <div className="flex items-center gap-2 mb-2">
            <Award className="w-4 h-4 text-primary" />
            <span className="font-semibold text-primary">
              {impactData?.totalDonations >= 20 ? "Community Hero" : 
               impactData?.totalDonations >= 10 ? "Active Contributor" : "Getting Started"}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            {impactData?.totalDonations >= 20 
              ? "You're making a significant impact! Your dedication is inspiring others in the community."
              : impactData?.totalDonations >= 10
              ? "Great progress! Keep contributing to reach Community Hero status."
              : "Welcome! Start making donations to build your impact."}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}