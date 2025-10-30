"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingBag, GraduationCap, Utensils, Ticket, Heart, Zap } from "lucide-react"
import { useState } from "react"

export function CategoryFilter({ onFilterChange }) {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedPriceRange, setSelectedPriceRange] = useState("")
  const [selectedPartnerType, setSelectedPartnerType] = useState("")

  const categories = [
    { id: "all", name: "All Rewards", count: 247, icon: ShoppingBag },
    { id: "food", name: "Food & Dining",  icon: Utensils },
    { id: "education", name: "Education", icon: GraduationCap },
    { id: "entertainment", name: "Entertainment",  icon: Ticket },
    { id: "essentials", name: "Essentials", icon: Heart },
    { id: "services", name: "Services", icon: Zap },
  ]

  const priceRanges = [
    { id: "under50", label: "Under 50 tokens" },
    { id: "50-100", label: "50-100 tokens" },
    { id: "100-200", label: "100-200 tokens" },
    { id: "over200", label: "200+ tokens" },
  ]

  const partnerTypes = [
    { id: "local", name: "Local Businesses" },
    { id: "online", name: "Online Platforms" },
    { id: "ngo", name: "NGO Partners" },
    { id: "education", name: "Educational Institutions" },
  ]

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId)
    // Notify parent component about filter change
    if (onFilterChange) {
      onFilterChange({
        category: categoryId,
        priceRange: selectedPriceRange,
        partnerType: selectedPartnerType
      })
    }
  }

  const handlePriceRangeClick = (priceRangeId) => {
    setSelectedPriceRange(priceRangeId)
    if (onFilterChange) {
      onFilterChange({
        category: selectedCategory,
        priceRange: priceRangeId,
        partnerType: selectedPartnerType
      })
    }
  }

  const handlePartnerTypeClick = (partnerTypeId) => {
    setSelectedPartnerType(partnerTypeId)
    if (onFilterChange) {
      onFilterChange({
        category: selectedCategory,
        priceRange: selectedPriceRange,
        partnerType: partnerTypeId
      })
    }
  }

  const clearAllFilters = () => {
    setSelectedCategory("all")
    setSelectedPriceRange("")
    setSelectedPartnerType("")
    if (onFilterChange) {
      onFilterChange({
        category: "all",
        priceRange: "",
        partnerType: ""
      })
    }
  }

  // Check if any filters are active (for clear button visibility)
  const hasActiveFilters = selectedCategory !== "all" || selectedPriceRange !== "" || selectedPartnerType !== ""

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle>Filter Rewards</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Categories */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Categories</h4>
          <div className="space-y-2">
            {categories.map((category) => {
              const Icon = category.icon
              const isActive = selectedCategory === category.id
              return (
                <Button
                  key={category.id}
                  variant={isActive ? "default" : "ghost"}
                  className="w-full justify-start h-auto p-3"
                  onClick={() => handleCategoryClick(category.id)}
                >
                  <Icon className="w-4 h-4 mr-3" />
                  <span className="flex-1 text-left">{category.name}</span>
                  <Badge variant={isActive ? "default" : "secondary"} className="ml-2">
                    {category.count}
                  </Badge>
                </Button>
              )
            })}
          </div>
        </div>

        {/* Price ranges */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Token Range</h4>
          <div className="space-y-2">
            {priceRanges.map((range) => {
              const isActive = selectedPriceRange === range.id
              return (
                <Button 
                  key={range.id}
                  variant={isActive ? "default" : "ghost"}
                  className="w-full justify-start h-auto p-3"
                  onClick={() => handlePriceRangeClick(range.id)}
                >
                  <span className="flex-1 text-left text-sm">{range.label}</span>
                  <Badge variant={isActive ? "default" : "secondary"} className="ml-2">
                    {range.count}
                  </Badge>
                </Button>
              )
            })}
          </div>
        </div>

        {/* Partner type */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Partner Type</h4>
          <div className="space-y-2">
            {partnerTypes.map((partner) => {
              const isActive = selectedPartnerType === partner.id
              return (
                <Button 
                  key={partner.id}
                  variant={isActive ? "default" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => handlePartnerTypeClick(partner.id)}
                >
                  {partner.name}
                </Button>
              )
            })}
          </div>
        </div>

        {hasActiveFilters && (
          <Button 
            variant="outline" 
            className="w-full bg-transparent"
            onClick={clearAllFilters}
          >
            Clear All Filters
          </Button>
        )}
      </CardContent>
    </Card>
  )
}