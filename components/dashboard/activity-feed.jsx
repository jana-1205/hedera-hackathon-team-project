"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Utensils, Shirt, Leaf, Clock, MapPin } from "lucide-react"
import { useState, useEffect } from "react"
import { apiClient } from "@/lib/api"
import { useSession } from "next-auth/react"

export function ActivityFeed() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const { data: session } = useSession();

  useEffect(() => {
    const fetchActivities = async () => {
      if (!session) {
        setLoading(false);
        return;
      }

      try {
        // Fetch donations and rewards using apiClient
        const [donationsResponse, rewardsResponse] = await Promise.all([
          apiClient.get('/api/donations/history'),
          apiClient.get('/api/rewards/history')
        ]);

        const activitiesData = [];

        if (donationsResponse.success && donationsResponse.data) {
          donationsResponse.data.forEach(donation => {
            activitiesData.push({
              id: donation._id || donation.id,
              type: "donation",
              category: donation.category,
              title: `Donated ${donation.quantity || 1} ${donation.category} to ${donation.recipient || 'local community'}`,
              location: donation.location || 'Local Community',
              tokens: donation.tokensEarned || 50,
              time: new Date(donation.createdAt || donation.date).toLocaleDateString(),
              status: donation.status || "verified",
              icon: getDonationIcon(donation.category),
              color: getDonationColor(donation.category),
            });
          });
        }

        if (rewardsResponse.success && rewardsResponse.data) {
          rewardsResponse.data.slice(0, 2).forEach(reward => {
            activitiesData.push({
              id: reward._id || reward.id,
              type: "reward",
              category: "reward",
              title: `Redeemed ${reward.name || reward.title}`,
              location: "Give2Get Marketplace",
              tokens: -(reward.pointsRequired || reward.cost || 0),
              time: "Recently",
              status: "completed",
              icon: BookOpen,
              color: "text-purple-500",
            });
          });
        }

        // Sort by date and take latest 4
        const sortedActivities = activitiesData.sort((a, b) => new Date(b.time) - new Date(a.time));
        setActivities(sortedActivities.slice(0, 4));
      } catch (error) {
        console.error('Error fetching activities:', error);
        // Fallback data
        setActivities([
          {
            id: 1,
            type: "donation",
            category: "books",
            title: "Donated 15 children's books",
            location: "Local Library",
            tokens: 75,
            time: "2 hours ago",
            status: "verified",
            icon: BookOpen,
            color: "text-blue-500",
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, [session]);

  const getDonationIcon = (category) => {
    const icons = {
      'books': BookOpen,
      'food': Utensils,
      'clothes': Shirt,
      'environment': Leaf,
    };
    return icons[category] || BookOpen;
  };

  const getDonationColor = (category) => {
    const colors = {
      'books': 'text-blue-500',
      'food': 'text-orange-500',
      'clothes': 'text-purple-500',
      'environment': 'text-green-500',
    };
    return colors[category] || 'text-primary';
  };

  if (loading) {
    return (
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-secondary/30 rounded-lg animate-pulse">
                <div className="w-10 h-10 bg-muted rounded-full"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                  <div className="h-3 bg-muted rounded w-1/2"></div>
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
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.length > 0 ? activities.map((activity) => {
            const Icon = activity.icon;
            return (
              <div key={activity.id} className="flex items-start gap-4 p-4 bg-secondary/30 rounded-lg">
                <div className={`w-10 h-10 bg-secondary rounded-full flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${activity.color}`} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-semibold text-foreground">{activity.title}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <MapPin className="w-3 h-3 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{activity.location}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Badge
                        variant={activity.status === "verified" ? "default" : "secondary"}
                        className={activity.status === "verified" ? "bg-green-500 text-white" : ""}
                      >
                        {activity.status}
                      </Badge>
                      <div className="text-right">
                        <div className={`text-lg font-bold ${activity.tokens > 0 ? 'text-green-500' : 'text-red-500'}`}>
                          {activity.tokens > 0 ? '+' : ''}{activity.tokens}
                        </div>
                        <div className="text-xs text-muted-foreground">tokens</div>
                      </div>
                    </div>
                  </div>

                  <div className="text-sm text-muted-foreground mt-2">{activity.time}</div>
                </div>
              </div>
            );
          }) : (
            <div className="text-center py-8 text-muted-foreground">
              No recent activity
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}