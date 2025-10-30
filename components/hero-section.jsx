import { Button } from "@/components/ui/button"
import { ArrowRight, Globe, Heart, Users } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
      {/* Background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Logo + Auth Buttons Sticky */}
        <div className="sticky top-0 bg-background z-20 flex items-center justify-between gap-3 py-4 mb-8 max-w-3xl mx-auto shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <Heart className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">Give2Get</h1>
          </div>
          <div className="flex gap-4">
            <Link href="/login">
              <Button variant="outline" className="px-4 py-2 text-sm md:text-base">
                Log In
              </Button>
            </Link>
            <Link href="/register">
              <Button className="px-4 py-2 text-sm md:text-base bg-primary text-primary-foreground hover:bg-primary/90">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>

        {/* Main headline */}
        <h2 className="text-5xl md:text-7xl font-bold text-balance mb-6 leading-tight">
          Know that your donation is making <span className="text-primary">a difference</span>
        </h2>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-muted-foreground text-balance mb-12 max-w-4xl mx-auto leading-relaxed">
          Give2Get uses Web3 transparency to track every donation, volunteer hour, and civic action. Earn tokens for
          your impact and redeem them for real-world benefits while building stronger communities.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Link href="/register">
            <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground">
              Start Making Impact
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 border-border hover:bg-secondary bg-transparent"
            >
              Explore the Platform
            </Button>
          </Link>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-2">
              <Globe className="w-8 h-8 text-primary" />
            </div>
            <div className="text-3xl font-bold text-primary">50+</div>
            <div className="text-muted-foreground">Countries</div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-2">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <div className="text-3xl font-bold text-primary">100K+</div>
            <div className="text-muted-foreground">Active Donors</div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-2">
              <Heart className="w-8 h-8 text-primary" />
            </div>
            <div className="text-3xl font-bold text-primary">1M+</div>
            <div className="text-muted-foreground">Lives Impacted</div>
          </div>
        </div>
      </div>
    </section>
  )
}
