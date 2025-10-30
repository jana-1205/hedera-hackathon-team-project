import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Utensils, Shirt, Leaf, ArrowRight } from "lucide-react"
import Link from "next/link"

export function DonationCategories() {
  const categories = [
    {
      icon: BookOpen,
      title: "Books & Education",
      description: "Donate books, educational materials, and support literacy programs worldwide.",
      impact: "2.3M books donated",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
      href: "/donate/books",
    },
    {
      icon: Utensils,
      title: "Food & Nutrition",
      description: "Help fight hunger by donating food, supporting food banks, and nutrition programs.",
      impact: "15M meals provided",
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
      href: "/donate/food",
    },
    {
      icon: Shirt,
      title: "Clothing & Essentials",
      description: "Donate clothes, shoes, and essential items to those in need.",
      impact: "890K items donated",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
      href: "/donate/clothes",
    },
    {
      icon: Leaf,
      title: "Environment",
      description: "Support environmental projects, tree planting, and sustainability initiatives.",
      impact: "1.2M trees planted",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
      href: "/donate/environment",
    },
  ]

  return (
    <section className="py-20 px-4 bg-secondary/20" data-section="donation-categories">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="text-4xl md:text-5xl font-bold text-balance mb-6">Make Your Impact</h3>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
            Choose how you want to contribute. Every donation, volunteer hour, and civic action earns you tokens while
            creating measurable positive impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border bg-card">
                <CardHeader className="text-center pb-4">
                  <div
                    className={`w-16 h-16 ${category.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}
                  >
                    <Icon className={`w-8 h-8 ${category.color}`} />
                  </div>
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                </CardHeader>
<CardContent className="text-center flex flex-col justify-between h-full">
  <div>
    <p className="text-muted-foreground mb-4 leading-relaxed">{category.description}</p>
  </div>
  <div className="text-sm font-semibold text-primary mb-4">{category.impact}</div>
  <Link href={category.href}>
    <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
      Start Donating
      <ArrowRight className="ml-2 w-4 h-4" />
    </Button>
  </Link>
</CardContent>


              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
