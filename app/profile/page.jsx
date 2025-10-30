// app/profile/[id]/page.jsx
"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Award,
  Heart,
  BookOpen,
  Utensils,
  Leaf,
  Share2,
  MessageCircle,
  UserPlus,
} from "lucide-react"
import Link from "next/link"

export default function ProfilePage({ params }) {
  // Extract id from params
  const { id } = params;

  const user = {
    id: id,
    name: "Ahmed Mohammed",
    avatar: "https://pereaclinic.com/wp-content/uploads/2019/12/270x270-male-avatar.png",
    location: "Beirut, Lebanon",
    joinDate: "January 2024",
    totalTokens: 2450,
    totalDonations: 89,
    badge: "Champion",
    bio: "Passionate volunteer helping the community, especially in education and environment. I believe that every act of kindness, no matter how small, can make a big difference.",
    followers: 156,
    following: 89,
    isFollowing: false,
  }

  const donations = [
    {
      id: 1,
      type: "books",
      title: "Donated 15 educational books",
      date: "2 days ago",
      tokens: 150,
      verified: true,
      icon: BookOpen,
      color: "text-blue-500",
    },
    {
      id: 2,
      type: "environment",
      title: "Planted 25 trees in city park",
      date: "1 week ago",
      tokens: 250,
      verified: true,
      icon: Leaf,
      color: "text-green-500",
    },
    {
      id: 3,
      type: "food",
      title: "Donated 10 kg of rice",
      date: "2 weeks ago",
      tokens: 100,
      verified: true,
      icon: Utensils,
      color: "text-orange-500",
    },
  ]

  const achievements = [
    { title: "Golden Donor", description: "More than 2000 tokens", icon: "🏆" },
    { title: "Environment Friend", description: "Planted 100+ trees", icon: "🌱" },
    { title: "Education Supporter", description: "Donated 50+ books", icon: "📚" },
    { title: "Community Leader", description: "Inspired 50+ people", icon: "👑" },
  ]

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/dashboard">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to DashBoard
            </Button>
          </Link>
        </div>

        {/* Profile Header */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <Avatar className="w-32 h-32">
                <AvatarImage src={user.avatar || "/placeholder.svg"} />
                <AvatarFallback className="text-2xl">{user.name.charAt(0)}</AvatarFallback>
              </Avatar>

              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
                    <div className="flex items-center justify-center md:justify-start gap-4 text-muted-foreground mb-2">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {user.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Joined {user.joinDate}
                      </div>
                    </div>
                    <Badge className="bg-yellow-500 text-white">{user.badge}</Badge>
                  </div>

                  <div className="flex gap-2 mt-4 md:mt-0">
                    <Button variant="outline" size="sm">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Message
                    </Button>
                    <Button size="sm">
                      <UserPlus className="w-4 h-4 mr-2" />
                      {user.isFollowing ? "Unfollow" : "Follow"}
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <p className="text-muted-foreground mb-4 max-w-2xl">{user.bio}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{user.totalTokens}</div>
                    <div className="text-sm text-muted-foreground">Total Tokens</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{user.totalDonations}</div>
                    <div className="text-sm text-muted-foreground">Donations</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{user.followers}</div>
                    <div className="text-sm text-muted-foreground">Followers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{user.following}</div>
                    <div className="text-sm text-muted-foreground">Following</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Content */}
        <Tabs defaultValue="donations" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="donations">Donations</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="donations" className="space-y-4">
            {donations.map((donation) => {
              const Icon = donation.icon
              return (
                <Card key={donation.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-full bg-secondary flex items-center justify-center`}>
                        <Icon className={`w-6 h-6 ${donation.color}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold">{donation.title}</h3>
                          <div className="flex items-center gap-2">
                            {donation.verified && (
                              <Badge variant="outline" className="text-green-600 border-green-600">
                                Verified
                              </Badge>
                            )}
                            <div className="flex items-center gap-1 text-primary">
                              <Award className="w-4 h-4" />+{donation.tokens}
                            </div>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{donation.date}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </TabsContent>

          <TabsContent value="achievements" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">{achievement.icon}</div>
                      <div>
                        <h3 className="font-semibold">{achievement.title}</h3>
                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Recent Activity</h3>
                  <p className="text-muted-foreground">Recent activities will appear here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}