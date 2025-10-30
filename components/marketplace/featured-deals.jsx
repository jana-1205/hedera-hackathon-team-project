"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Clock, Coins, ArrowRight } from "lucide-react"

export function FeaturedDeals() {
  const featuredDeals = [
    {
      id: 1,
      title: "50% Off Local Coffee Shops",
      description: "Valid at 25+ partner cafes in your area",
      originalPrice: 100,
      discountPrice: 50,
      discount: "50% OFF",
      partner: "Local Coffee Alliance",
      rating: 4.8,
      reviews: 234,
      timeLeft: "2 days",
      image: "/coffee-shop-discount.jpg",
      category: "Food & Dining",
      featured: true,
    },
    {
      id: 2,
      title: "Free Programming Course",
      description: "Complete web development bootcamp worth $299",
      originalPrice: 300,
      discountPrice: 150,
      discount: "LIMITED",
      partner: "TechEd Academy",
      rating: 4.9,
      reviews: 567,
      timeLeft: "5 days",
      image: "/programming-course-online.jpg",
      category: "Education",
      featured: true,
    },
    {
      id: 3,
      title: "Essential Goods Voucher",
      description: "Groceries, hygiene products, and household items",
      originalPrice: 200,
      discountPrice: 200,
      discount: "NEW",
      partner: "Community Market",
      rating: 4.7,
      reviews: 123,
      timeLeft: "1 week",
      image: "/grocery-voucher-essentials.jpg",
      category: "Essentials",
      featured: true,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Featured Deals</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredDeals.map((deal) => (
          <Card key={deal.id} className="group hover:shadow-lg transition-all duration-300 border-border bg-card">
            <div className="relative">
              <img
                src={deal.image || "/placeholder.svg"}
                alt={deal.title}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              <Badge
                className={`absolute top-3 left-3 ${
                  deal.discount === "50% OFF"
                    ? "bg-red-500 text-white"
                    : deal.discount === "LIMITED"
                      ? "bg-orange-500 text-white"
                      : "bg-green-500 text-white"
                }`}
              >
                {deal.discount}
              </Badge>
              <div className="absolute top-3 right-3 bg-black/50 text-white px-2 py-1 rounded text-xs">
                <Clock className="w-3 h-3 inline mr-1" />
                {deal.timeLeft}
              </div>
            </div>

            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <Badge variant="secondary" className="mb-2">
                    {deal.category}
                  </Badge>
                  <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{deal.title}</h3>
                  <p className="text-muted-foreground text-sm">{deal.description}</p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{deal.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">({deal.reviews} reviews)</span>
                </div>

                <div className="text-sm text-muted-foreground">
                  Partner: <span className="font-medium">{deal.partner}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {deal.originalPrice !== deal.discountPrice && (
                      <span className="text-muted-foreground line-through flex items-center gap-1">
                        <Coins className="w-3 h-3" />
                        {deal.originalPrice}
                      </span>
                    )}
                    <span className="text-2xl font-bold text-primary flex items-center gap-1">
                      <Coins className="w-5 h-5" />
                      {deal.discountPrice}
                    </span>
                  </div>
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Redeem Now</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
