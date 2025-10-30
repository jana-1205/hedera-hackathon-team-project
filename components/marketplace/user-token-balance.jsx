"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Coins, TrendingUp, Gift, Home } from "lucide-react"
import Link from "next/link"

export function UserTokenBalance() {
  const tokenData = {
    available: 2847,
    earned: 5692,
    redeemed: 2845,
    nextReward: 3000,
  }

  const progressToNext = (tokenData.available / tokenData.nextReward) * 100

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Coins className="w-5 h-5 text-primary" />
          Your Tokens
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Available balance + button */}
        <div className="flex flex-col items-center p-6 bg-primary/5 rounded-lg border border-primary/20 relative">
          <div className="flex items-center gap-3">
            <div className="text-4xl font-bold text-primary">
              {tokenData.available.toLocaleString()}
            </div>
            <Link href="/">
              <Button
                size="sm"
                variant="outline"
                className="flex items-center gap-1 bg-white/80 hover:bg-white"
              >
                <Home className="w-4 h-4" />
                Home
              </Button>
            </Link>
          </div>
          <div className="text-muted-foreground mt-2">Available to Spend</div>
        </div>

        {/* Token stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-secondary/30 rounded-lg">
            <div className="text-xl font-bold text-yellow-500">{tokenData.earned.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">Total Earned</div>
          </div>
          <div className="text-center p-3 bg-secondary/30 rounded-lg">
            <div className="text-xl font-bold text-blue-500">{tokenData.redeemed.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">Total Redeemed</div>
          </div>
        </div>

        {/* Progress to next milestone */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Next Milestone</span>
            <span className="text-sm text-muted-foreground">{tokenData.nextReward} tokens</span>
          </div>
          <Progress value={progressToNext} className="h-2" />
          <p className="text-xs text-muted-foreground">
            {tokenData.nextReward - tokenData.available} more tokens to unlock premium rewards
          </p>
        </div>

        {/* Quick actions */}
        <div className="space-y-2">
          <Button className="w-full bg-primary hover:bg-primary/90">
            <Gift className="w-4 h-4 mr-2" />
            Browse Rewards
          </Button>
          <Button variant="outline" className="w-full bg-transparent">
            <TrendingUp className="w-4 h-4 mr-2" />
            Earn More Tokens
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
