"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Trophy,
  Users,
  Heart,
  MessageCircle,
  Share2,
  Search,
  Crown,
  Medal,
  Award,
  TrendingUp,
  Globe,
  MapPin,
  Calendar,
  Plus,
  Filter,
  RefreshCw,
  Eye,
  UserPlus
} from "lucide-react"
import Link from "next/link"
import { apiClient } from '@/lib/api'

export default function CommunityPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("leaderboard")
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  
  // State for real data
  const [topDonors, setTopDonors] = useState([])
  const [recentActivities, setRecentActivities] = useState([])
  const [challenges, setChallenges] = useState([])
  const [groups, setGroups] = useState([])
  const [communityStats, setCommunityStats] = useState(null)

  // Load community data from backend
  useEffect(() => {
    loadCommunityData()
  }, [])

  const loadCommunityData = async () => {
    try {
      setLoading(true)
      
      // Load all community data in parallel
      const [donorsRes, activitiesRes, challengesRes, groupsRes, statsRes] = await Promise.all([
        apiClient.get('/api/community/leaderboard'),
        apiClient.get('/api/community/activities'),
        apiClient.get('/api/community/challenges'),
        apiClient.get('/api/community/groups'),
        apiClient.get('/api/community/stats')
      ])

      if (donorsRes.success) setTopDonors(donorsRes.data || [])
      if (activitiesRes.success) setRecentActivities(activitiesRes.data || [])
      if (challengesRes.success) setChallenges(challengesRes.data || [])
      if (groupsRes.success) setGroups(groupsRes.data || [])
      if (statsRes.success) setCommunityStats(statsRes.data)

    } catch (error) {
      console.error('Error loading community data:', error)
      // Fallback to mock data if API fails
      loadMockData()
    } finally {
      setLoading(false)
    }
  }

  const refreshData = async () => {
    setRefreshing(true)
    await loadCommunityData()
    setRefreshing(false)
  }

  // Mock data fallback
  const loadMockData = () => {
    const mockDonors = [
      {
        id: 1,
        name: "Ahmed Mohammed",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        tokens: 2450,
        donations: 89,
        location: "Beirut, Lebanon",
        badge: "Champion",
        rank: 1,
      },
      {
        id: 2,
        name: "Fatima Ali",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        tokens: 2180,
        donations: 76,
        location: "Damascus, Syria",
        badge: "Hero",
        rank: 2,
      },
      {
        id: 3,
        name: "Mohammed Hassan",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        tokens: 1950,
        donations: 65,
        location: "Amman, Jordan",
        badge: "Leader",
        rank: 3,
      },
    ]

    const mockActivities = [
      {
        id: 1,
        user: "Sarah Ahmed",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        action: "donated 15 educational books",
        time: "2 hours ago",
        tokens: 150,
        likes: 12,
        comments: 3,
        liked: false
      },
      {
        id: 2,
        user: "Ali Mahmoud",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
        action: "participated in planting 50 trees",
        time: "4 hours ago",
        tokens: 250,
        likes: 28,
        comments: 7,
        liked: true
      },
    ]

    const mockChallenges = [
      {
        id: 1,
        title: "Monthly Books Challenge",
        description: "Donate 10 books this month to support education in underprivileged communities",
        progress: 65,
        participants: 234,
        reward: 500,
        endDate: "2025-01-31",
        category: "Education",
        joined: false
      },
    ]

    const mockGroups = [
      {
        id: 1,
        name: "Beirut Donation Group",
        description: "Local group helping those in need in Beirut and surrounding areas",
        members: 156,
        category: "General",
        location: "Beirut, Lebanon",
        active: true,
        joined: false
      },
    ]

    const mockStats = {
      totalDonors: 12450,
      monthlyDonations: 3280,
      totalTokens: 45670,
      topCountries: [
        { country: "Lebanon", donors: 2450, flag: "🇱🇧" },
        { country: "Syria", donors: 1890, flag: "🇸🇾" },
        { country: "Jordan", donors: 1650, flag: "🇯🇴" },
      ]
    }

    setTopDonors(mockDonors)
    setRecentActivities(mockActivities)
    setChallenges(mockChallenges)
    setGroups(mockGroups)
    setCommunityStats(mockStats)
  }

  // Interactive functions
  const handleLikeActivity = async (activityId) => {
    try {
      const response = await apiClient.post(`/api/community/activities/${activityId}/like`)
      if (response.success) {
        // Update local state
        setRecentActivities(prev => 
          prev.map(activity => 
            activity.id === activityId 
              ? { 
                  ...activity, 
                  likes: response.data.likes,
                  liked: response.data.liked 
                }
              : activity
          )
        )
      }
    } catch (error) {
      console.error('Error liking activity:', error)
    }
  }

  const handleJoinChallenge = async (challengeId) => {
    try {
      const response = await apiClient.post(`/api/community/challenges/${challengeId}/join`)
      if (response.success) {
        setChallenges(prev =>
          prev.map(challenge =>
            challenge.id === challengeId
              ? { ...challenge, joined: true, participants: challenge.participants + 1 }
              : challenge
          )
        )
      }
    } catch (error) {
      console.error('Error joining challenge:', error)
    }
  }

  const handleJoinGroup = async (groupId) => {
    try {
      const response = await apiClient.post(`/api/community/groups/${groupId}/join`)
      if (response.success) {
        setGroups(prev =>
          prev.map(group =>
            group.id === groupId
              ? { ...group, joined: true, members: group.members + 1 }
              : group
          )
        )
      }
    } catch (error) {
      console.error('Error joining group:', error)
    }
  }

  // Filter data based on search query
  const filteredDonors = topDonors.filter(donor =>
    donor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    donor.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredActivities = recentActivities.filter(activity =>
    activity.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
    activity.action.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredGroups = groups.filter(group =>
    group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    group.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    group.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredChallenges = challenges.filter(challenge =>
    challenge.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    challenge.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    challenge.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Loading skeleton
  if (loading) {
    return (
      <div className="min-h-screen bg-background py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header Skeleton */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-muted rounded-full animate-pulse"></div>
              <div>
                <div className="h-8 bg-muted rounded animate-pulse w-32 mb-2"></div>
                <div className="h-4 bg-muted rounded animate-pulse w-48"></div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="h-10 bg-muted rounded animate-pulse w-64"></div>
              <div className="h-10 bg-muted rounded animate-pulse w-32"></div>
            </div>
          </div>

          {/* Tabs Skeleton */}
          <div className="h-12 bg-muted rounded animate-pulse mb-6"></div>

          {/* Content Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {[...Array(3)].map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <div className="h-6 bg-muted rounded animate-pulse w-40"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="h-20 bg-muted rounded animate-pulse"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="space-y-4">
              {[...Array(2)].map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <div className="h-6 bg-muted rounded animate-pulse w-32"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="h-24 bg-muted rounded animate-pulse"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Community</h1>
              <p className="text-muted-foreground">Connect with donors around the world</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search donors, activities, groups..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-full sm:w-64"
              />
            </div>

            <div className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={refreshData}
                disabled={refreshing}
                className="flex items-center gap-2"
              >
                <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>

              <Link href="/dashboard">
                <Button variant="outline" className="flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="leaderboard" className="flex items-center gap-2">
              <Trophy className="w-4 h-4" />
              Leaderboard
            </TabsTrigger>
            <TabsTrigger value="activity" className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Activity
            </TabsTrigger>
            <TabsTrigger value="challenges" className="flex items-center gap-2">
              <Award className="w-4 h-4" />
              Challenges
            </TabsTrigger>
            <TabsTrigger value="groups" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Groups
            </TabsTrigger>
          </TabsList>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Top Donors */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-yellow-500" />
                      Top Donors This Month
                    </CardTitle>
                    <Badge variant="outline">{filteredDonors.length} donors</Badge>
                  </CardHeader>
                  <CardContent>
                    {/* Podium for top 3 */}
                    {filteredDonors.length >= 3 && (
                      <div className="flex justify-center items-end gap-4 mb-8">
                        {/* Second Place */}
                        <div className="text-center flex-1">
                          <div className="w-16 h-16 bg-silver rounded-full mb-2 mx-auto flex items-center justify-center">
                            <Medal className="w-8 h-8 text-gray-400" />
                          </div>
                          <Avatar className="w-16 h-16 mx-auto mb-2 border-2 border-silver">
                            <AvatarImage src={filteredDonors[1].avatar} />
                            <AvatarFallback>{filteredDonors[1].name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="text-sm font-semibold">{filteredDonors[1].name}</div>
                          <div className="text-xs text-muted-foreground">{filteredDonors[1].tokens} tokens</div>
                          <Badge variant="outline" className="mt-1">{filteredDonors[1].badge}</Badge>
                        </div>

                        {/* First Place */}
                        <div className="text-center flex-1">
                          <div className="w-20 h-20 bg-gold rounded-full mb-2 mx-auto flex items-center justify-center">
                            <Crown className="w-10 h-10 text-yellow-500" />
                          </div>
                          <Avatar className="w-20 h-20 mx-auto mb-2 border-2 border-gold">
                            <AvatarImage src={filteredDonors[0].avatar} />
                            <AvatarFallback>{filteredDonors[0].name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="text-lg font-bold">{filteredDonors[0].name}</div>
                          <div className="text-sm text-muted-foreground">{filteredDonors[0].tokens} tokens</div>
                          <Badge className="mt-1 bg-yellow-500">{filteredDonors[0].badge}</Badge>
                        </div>

                        {/* Third Place */}
                        <div className="text-center flex-1">
                          <div className="w-16 h-16 bg-bronze rounded-full mb-2 mx-auto flex items-center justify-center">
                            <Award className="w-8 h-8 text-orange-500" />
                          </div>
                          <Avatar className="w-16 h-16 mx-auto mb-2 border-2 border-bronze">
                            <AvatarImage src={filteredDonors[2].avatar} />
                            <AvatarFallback>{filteredDonors[2].name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="text-sm font-semibold">{filteredDonors[2].name}</div>
                          <div className="text-xs text-muted-foreground">{filteredDonors[2].tokens} tokens</div>
                          <Badge variant="outline" className="mt-1">{filteredDonors[2].badge}</Badge>
                        </div>
                      </div>
                    )}

                    {/* Extended Leaderboard */}
                    <div className="space-y-3">
                      {filteredDonors.length === 0 ? (
                        <div className="text-center py-8">
                          <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                          <p className="text-muted-foreground">No donors found matching your search</p>
                        </div>
                      ) : (
                        filteredDonors.map((donor) => (
                          <div key={donor.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                                donor.rank === 1 ? 'bg-yellow-500 text-white' :
                                donor.rank === 2 ? 'bg-gray-400 text-white' :
                                donor.rank === 3 ? 'bg-orange-500 text-white' :
                                'bg-primary text-primary-foreground'
                              }`}>
                                {donor.rank}
                              </div>
                              <Avatar>
                                <AvatarImage src={donor.avatar} />
                                <AvatarFallback>{donor.name.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-semibold">{donor.name}</div>
                                <div className="text-sm text-muted-foreground flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {donor.location}
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-primary">{donor.tokens.toLocaleString()} tokens</div>
                              <div className="text-sm text-muted-foreground">{donor.donations} donations</div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Stats Sidebar */}
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Community Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-blue-500" />
                        <span className="text-sm">Total Donors</span>
                      </div>
                      <span className="font-bold">{communityStats?.totalDonors?.toLocaleString() || '0'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Heart className="w-4 h-4 text-red-500" />
                        <span className="text-sm">Donations This Month</span>
                      </div>
                      <span className="font-bold">{communityStats?.monthlyDonations?.toLocaleString() || '0'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-green-500" />
                        <span className="text-sm">Tokens Earned</span>
                      </div>
                      <span className="font-bold">{communityStats?.totalTokens?.toLocaleString() || '0'}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Top Countries</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {communityStats?.topCountries?.map((country, index) => (
                      <div key={country.country} className="flex items-center justify-between">
                        <span className="text-sm">{country.flag} {country.country}</span>
                        <span className="font-semibold">{country.donors.toLocaleString()}</span>
                      </div>
                    )) || (
                      <div className="text-center text-muted-foreground py-4">
                        No data available
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Activity Feed Tab */}
          <TabsContent value="activity" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Activities</CardTitle>
                <Badge variant="outline">{filteredActivities.length} activities</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredActivities.length === 0 ? (
                  <div className="text-center py-8">
                    <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No activities found matching your search</p>
                  </div>
                ) : (
                  filteredActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-4 p-4 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors">
                      <Avatar>
                        <AvatarImage src={activity.avatar} />
                        <AvatarFallback>{activity.user.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{activity.user}</span>
                          <span className="text-sm text-muted-foreground">{activity.time}</span>
                        </div>
                        <p className="text-sm mb-2">{activity.action}</p>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1 text-sm text-primary">
                            <Award className="w-4 h-4" />+{activity.tokens} tokens
                          </div>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className={`flex items-center gap-1 ${activity.liked ? 'text-red-500' : ''}`}
                            onClick={() => handleLikeActivity(activity.id)}
                          >
                            <Heart className={`w-4 h-4 ${activity.liked ? 'fill-current' : ''}`} />
                            {activity.likes}
                          </Button>
                          <Button variant="ghost" size="sm" className="flex items-center gap-1">
                            <MessageCircle className="w-4 h-4" />
                            {activity.comments}
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Share2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Challenges Tab */}
          <TabsContent value="challenges" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredChallenges.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <Award className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No challenges found</h3>
                  <p className="text-muted-foreground">Try adjusting your search terms</p>
                </div>
              ) : (
                filteredChallenges.map((challenge) => (
                  <Card key={challenge.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span className="text-lg">{challenge.title}</span>
                        <Badge variant="outline">{challenge.reward} tokens</Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Badge variant="secondary">{challenge.category}</Badge>
                      <p className="text-muted-foreground text-sm">{challenge.description}</p>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{challenge.progress}%</span>
                        </div>
                        <Progress value={challenge.progress} className="h-2" />
                      </div>

                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {challenge.participants} participants
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(challenge.endDate).toLocaleDateString()}
                        </div>
                      </div>

                      <Button 
                        className="w-full"
                        onClick={() => handleJoinChallenge(challenge.id)}
                        disabled={challenge.joined}
                      >
                        {challenge.joined ? 'Joined' : 'Join Challenge'}
                      </Button>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          {/* Groups Tab */}
          <TabsContent value="groups" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGroups.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No groups found</h3>
                  <p className="text-muted-foreground">Try adjusting your search terms</p>
                </div>
              ) : (
                filteredGroups.map((group) => (
                  <Card key={group.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">{group.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Badge variant="outline" className="mb-3">{group.category}</Badge>
                      <p className="text-sm text-muted-foreground mb-4">{group.description}</p>
                      <div className="flex items-center justify-between mb-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 text-sm">
                            <Users className="w-4 h-4" />
                            {group.members} members
                          </div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="w-4 h-4" />
                            {group.location}
                          </div>
                        </div>
                        <Badge variant={group.active ? "default" : "secondary"}>
                          {group.active ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                      <Button 
                        className="w-full" 
                        variant={group.joined ? "default" : "outline"}
                        onClick={() => handleJoinGroup(group.id)}
                      >
                        <UserPlus className="w-4 h-4 mr-2" />
                        {group.joined ? 'Joined' : 'Join Group'}
                      </Button>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}