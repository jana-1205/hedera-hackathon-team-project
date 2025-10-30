"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Coins, Gift, ShoppingBag, GraduationCap, Zap } from "lucide-react"
import { useRouter } from "next/navigation"

export function TokenSystem() {
  const router = useRouter()

  const tokenEarning = [
    { action: "Donate Books", tokens: 50, icon: GraduationCap },
    { action: "Volunteer 1 Hour", tokens: 25, icon: Zap },
    { action: "Food Donation", tokens: 75, icon: Gift },
    { action: "Civic Project", tokens: 100, icon: Coins },
  ]

  const redemptions = [
    { item: "Local Business Discounts", cost: 100, category: "Shopping" },
    { item: "Educational Course Access", cost: 200, category: "Learning" },
    { item: "Essential Goods Voucher", cost: 150, category: "Essentials" },
    { item: "Community Event Tickets", cost: 75, category: "Events" },
  ]

  const navigateToMarketplace = () => {
    router.push("/marketplace")
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="text-4xl md:text-5xl font-bold text-balance mb-6">Earn Tokens, Get Rewards</h3>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
            Our Web3-powered token system ensures transparency and rewards your contributions. Every act of kindness is
            tracked on the blockchain and converted into real benefits.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Token Earning */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <Coins className="w-5 h-5 text-primary-foreground" />
                </div>
                Earn Tokens
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {tokenEarning.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <div key={index} className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                          <Icon className="w-4 h-4 text-primary" />
                        </div>
                        <span className="font-medium">{item.action}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-primary">+{item.tokens}</span>
                        <Coins className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Token Redemption */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-accent-foreground" />
                </div>
                Redeem Rewards
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {redemptions.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
                    <div>
                      <div className="font-medium">{item.item}</div>
                      <div className="text-sm text-muted-foreground">{item.category}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-white">{item.cost}</span>
                      <Coins className="w-4 h-4 text-white" />
                    </div>
                  </div>
                ))}
              </div>
              <Button
                className="w-full mt-6 bg-white text-black border border-gray-300 hover:bg-white/90"
                onClick={navigateToMarketplace}
              >
                Browse Marketplace
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
