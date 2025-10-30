"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Coins, TrendingUp, Gift, Target, ArrowRight, RefreshCw } from "lucide-react"
import { useEffect, useState } from "react"
import { apiClient } from '@/lib/api';
import { useSession } from "next-auth/react"

export function TokenOverview() {
  const [data, setData] = useState({
    totalTokens: 0,
    thisMonth: 0,
    redeemed: 0,
    available: 0
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { data: session } = useSession();

  const fetchTokenData = async () => {
    if (!session) {
      setLoading(false);
      return;
    }

    setRefreshing(true);
    try {
      const response = await apiClient.getTokens()
      
      if (response.success) {
        setData({
          totalTokens: response.data.totalEarned || 0,
          thisMonth: response.data.thisMonth || 0,
          redeemed: response.data.totalRedeemed || 0,
          available: response.data.available || 0
        });
      }
    } catch (error) {
      console.error('Error fetching token data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchTokenData();
  }, [session]);

  const tokenStats = [
    { 
      label: "Total Earned", 
      value: data.totalTokens, 
      icon: Coins, 
      color: "text-primary",
      description: "All tokens earned from donations"
    },
    { 
      label: "This Month", 
      value: data.thisMonth, 
      icon: TrendingUp, 
      color: "text-accent",
      description: "Tokens earned this month" 
    },
    { 
      label: "Redeemed", 
      value: data.redeemed, 
      icon: Gift, 
      color: "text-blue-500",
      description: "Tokens spent on rewards" 
    },
    { 
      label: "Available", 
      value: data.available, 
      icon: Target, 
      color: "text-green-500",
      description: "Tokens ready to use" 
    },
  ];

  const progressPercentage = Math.min((data.thisMonth / 500) * 100, 100);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold">Token Overview</h2>
          <Button variant="outline" className="bg-transparent" disabled>
            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
            Loading...
          </Button>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="border-border bg-card">
              <CardContent className="p-6">
                <div className="animate-pulse">
                  <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                  <div className="h-6 bg-muted rounded w-1/2"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">Token Overview</h2>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            className="bg-transparent"
            onClick={fetchTokenData}
            disabled={refreshing}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </Button>
          <Button variant="outline" className="bg-transparent">
            View History
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Token stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {tokenStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="border-border bg-card hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                    <Icon className={`w-4 h-4 ${stat.color}`} />
                  </div>
                  <span className="text-sm text-muted-foreground">{stat.label}</span>
                </div>
                <div className="text-2xl font-bold mb-1">{stat.value.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">{stat.description}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Monthly progress */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Monthly Goal Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {data.thisMonth} tokens earned this month
              </span>
              <span className="text-primary font-semibold">{Math.round(progressPercentage)}%</span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
            <p className="text-sm text-muted-foreground">
              {500 - data.thisMonth > 0 
                ? `Keep going! ${500 - data.thisMonth} more tokens to reach your monthly goal.`
                : "🎉 Amazing! You've exceeded your monthly goal!"}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}