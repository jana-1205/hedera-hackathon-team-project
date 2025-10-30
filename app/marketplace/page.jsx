"use client"
import { MarketplaceHeader } from "@/components/marketplace/marketplace-header"
import { CategoryFilter } from "@/components/marketplace/category-filter"
import { RewardGrid } from "@/components/marketplace/reward-grid"
import { FeaturedDeals } from "@/components/marketplace/featured-deals"
import { UserTokenBalance } from "@/components/marketplace/user-token-balance"
import { useState } from "react"

export default function MarketplacePage() {
  const [filters, setFilters] = useState({
    category: "all",
    priceRange: "",
    partnerType: ""
  })

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
    console.log("Active filters:", newFilters)
    // The filtering will happen in the RewardGrid component
  }

  return (
    <div className="min-h-screen bg-background">
      <MarketplaceHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <UserTokenBalance />
            <CategoryFilter onFilterChange={handleFilterChange} />
          </div>

          {/* Main content */}
          <div className="lg:col-span-3 space-y-8">
            <FeaturedDeals />
            <RewardGrid filters={filters} />
          </div>
        </div>
      </main>
    </div>
  )
}