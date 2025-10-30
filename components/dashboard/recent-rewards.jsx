"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Gift, GraduationCap, Ticket, ArrowRight, Coins, Store } from "lucide-react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { apiClient } from "@/lib/api"
import { useSession } from "next-auth/react"

export function RecentRewards() {
  const [rewards, setRewards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [redeeming, setRedeeming] = useState(null);
  const router = useRouter();
  const { data: session } = useSession();

  useEffect(() => {
    const fetchRewards = async () => {
      if (!session) {
        setLoading(false);
        return;
      }

      try {
        const response = await apiClient.get('/api/rewards?limit=3');
        if (response.success) {
          // Show first 3 available rewards
          setRewards(response.data.rewards?.slice(0, 3) || []);
        }
      } catch (error) {
        console.error('Error fetching rewards:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRewards();
  }, [session]);

  const handleRedeem = async (rewardId, rewardName, cost) => {
    if (!session) {
      alert("Please log in to redeem rewards");
      return;
    }

    setRedeeming(rewardId);
    try {
      const response = await apiClient.post('/api/rewards/redeem', {
        rewardId: rewardId,
        rewardCost: cost
      });

      if (response.success) {
        alert(`🎉 Success! You redeemed ${rewardName}!\nRedemption Code: ${response.data.redemptionCode}`);
        // Remove redeemed reward from list
        setRewards(prev => prev.filter(reward => reward.id !== rewardId));
      } else {
        alert(response.message || 'Failed to redeem reward');
      }
    } catch (error) {
      console.error('Redemption error:', error);
      alert('Failed to redeem reward. Please try again.');
    } finally {
      setRedeeming(null);
    }
  };

  const getRewardIcon = (category) => {
    const icons = {
      'voucher': Gift,
      'education': GraduationCap,
      'experience': Ticket,
      'product': Store,
      'food': Store,
      'services': Store,
    };
    return icons[category] || Gift;
  };

  if (loading) {
    return (
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Gift className="w-5 h-5 text-primary" />
              Available Rewards
            </span>
            <Button variant="ghost" size="sm" disabled>
              View All
              <ArrowRight className="ml-1 w-3 h-3" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-3 bg-secondary/30 rounded-lg animate-pulse">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-muted rounded-full"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                    <div className="h-6 bg-muted rounded w-20"></div>
                  </div>
                </div>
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
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Gift className="w-5 h-5 text-primary" />
            Available Rewards
          </span>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => router.push('/marketplace')}
          >
            View All
            <ArrowRight className="ml-1 w-3 h-3" />
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {rewards.length > 0 ? rewards.map((reward) => {
            const Icon = getRewardIcon(reward.category);
            return (
              <div key={reward.id} className="p-3 bg-secondary/30 rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-semibold text-sm">{reward.title || reward.name}</h4>
                        <p className="text-xs text-muted-foreground">{reward.description}</p>
                        <Badge variant="secondary" className="mt-1 text-xs">
                          {reward.category}
                        </Badge>
                      </div>

                      <div className="text-right flex-shrink-0">
                        <div className="flex items-center gap-1">
                          <Coins className="w-3 h-3 text-primary" />
                          <div className="text-sm font-bold text-primary">{reward.cost || reward.pointsRequired}</div>
                        </div>
                        <div className="text-xs text-muted-foreground">tokens</div>
                      </div>
                    </div>

                    <Button
                      size="sm"
                      className="w-full mt-3"
                      disabled={redeeming === reward.id || !reward.isAvailable}
                      variant={reward.isAvailable ? "default" : "secondary"}
                      onClick={() => handleRedeem(reward.id, reward.title || reward.name, reward.cost || reward.pointsRequired)}
                    >
                      {redeeming === reward.id ? (
                        <>
                          <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-1"></div>
                          Redeeming...
                        </>
                      ) : reward.isAvailable ? (
                        "Redeem"
                      ) : (
                        "Not Available"
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            );
          }) : (
            <div className="text-center py-8 text-muted-foreground">
              <Gift className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No rewards available</p>
              <Button 
                variant="outline" 
                size="sm" 
                className="mt-2"
                onClick={() => router.push('/marketplace')}
              >
                Browse Marketplace
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}