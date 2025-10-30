"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Heart, Coins, ArrowLeft } from "lucide-react"
import Link from "next/link"

export function MarketplaceHeader() {
  return (
    <div className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col gap-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Token Marketplace</h1>
                <p className="text-muted-foreground">
                  Redeem your tokens for real-world benefits
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Tokens */}
              <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-lg">
                <Coins className="w-5 h-5 text-primary" />
                <span className="font-bold text-primary text-lg">2,847</span>
                <span className="text-sm text-muted-foreground">tokens</span>
              </div>

              {/* Back to Home button - الزر المضاف هنا */}
              <div className="ml-4 flex-shrink-0">
                <Link href="/">
                  <Button
                    size="sm"
                    className="flex items-center gap-2 bg-blue-600 text-white hover:bg-blue-700 min-w-[120px]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Home
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Search and filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search rewards, partners, or categories..."
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="bg-transparent">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>

          {/* Quick stats */}
          <div className="flex flex-wrap gap-4">
            <Badge variant="secondary" className="bg-green-500/10 text-green-700">
              247 Active Rewards
            </Badge>
            <Badge variant="secondary" className="bg-blue-500/10 text-blue-700">
              89 Partner Businesses
            </Badge>
            <Badge variant="secondary" className="bg-purple-500/10 text-purple-700">
              15 New This Week
            </Badge>
          </div>
        </div>
      </div>
    </div>
  )
}