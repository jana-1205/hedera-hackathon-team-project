"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { MapPin } from "lucide-react"

export function ImpactVisualization() {
  const jordanData = [
    { name: "Amman", projects: 5200, people: 845392, position: { top: "50%", left: "50%" } },
    { name: "Irbid", projects: 2100, people: 302847, position: { top: "28%", left: "32.5%" } },
    { name: "Zarqa", projects: 1800, people: 289374, position: { top: "45%", left: "60%" } },
    { name: "Karak", projects: 950, people: 120384, position: { top: "70%", left: "45%" } },
    { name: "Aqaba", projects: 730, people: 93847, position: { top: "78%", left: "22%" } },
    { name: "Madaba", projects: 700, people: 85000, position: { top: "55%", left: "47%" } },
    { name: "Balqa", projects: 950, people: 120000, position: { top: "45%", left: "46%" } },
    { name: "Mafraq", projects: 1200, people: 150000, position: { top: "20%", left: "53%" } },
    { name: "Tafila", projects: 600, people: 70000, position: { top: "50%", left: "32.5%" } },
    { name: "Jerash", projects: 780, people: 88000, position: { top: "32%", left: "45%" } },
  ]

  const usaData = [
    { name: "New York", projects: 6400, people: 1283748, position: { top: "40%", left: "75%" } },
    { name: "Los Angeles", projects: 5200, people: 1093847, position: { top: "55%", left: "25%" } },
    { name: "Chicago", projects: 3800, people: 823947, position: { top: "45%", left: "55%" } },
    { name: "Houston", projects: 2900, people: 593847, position: { top: "60%", left: "50%" } },
    { name: "Miami", projects: 2500, people: 483920, position: { top: "70%", left: "70%" } },
    { name: "Philadelphia", projects: 2200, people: 410000, position: { top: "38%", left: "77%" } },
    { name: "San Antonio", projects: 2000, people: 380000, position: { top: "65%", left: "52%" } },
    { name: "San Diego", projects: 1900, people: 360000, position: { top: "65%", left: "25%" } },
    { name: "Dallas", projects: 2100, people: 400000, position: { top: "60%", left: "50%" } },
    { name: "San Jose", projects: 1800, people: 340000, position: { top: "55%", left: "18%" } },
    { name: "Seattle", projects: 1600, people: 300000, position: { top: "15%", left: "25%" } },
    { name: "Denver", projects: 1500, people: 290000, position: { top: "40%", left: "40%" } },
    { name: "Atlanta", projects: 1700, people: 310000, position: { top: "70%", left: "65%" } },
    { name: "Boston", projects: 1400, people: 270000, position: { top: "22%", left: "78%" } },
    { name: "Phoenix", projects: 1300, people: 250000, position: { top: "60%", left: "35%" } },
  ]

  const getPointColor = (projects) => {
    if (projects > 5000) return "bg-red-500"
    if (projects > 3000) return "bg-orange-500"
    if (projects > 1500) return "bg-yellow-400"
    return "bg-green-500"
  }

  const renderPoints = (data) =>
    data.map((point, index) => (
      <div
        key={index}
        className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
        style={point.position}
      >
        <div className="relative">
          <div className={`w-3 h-3 ${getPointColor(point.projects)} rounded-full animate-pulse flex items-center justify-center`}>
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
          </div>
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div className="bg-black border border-white rounded-lg p-2 text-xs shadow-lg whitespace-nowrap text-center">
              <div className="font-semibold text-white">{point.name}</div>
              <div className="text-white">{point.projects.toLocaleString()} projects</div>
              <div className="text-white">{point.people.toLocaleString()} users</div>
            </div>
          </div>
        </div>
      </div>
    ))

  const totalJordanProjects = jordanData.reduce((acc, d) => acc + d.projects, 0)
  const totalJordanPeople = jordanData.reduce((acc, d) => acc + d.people, 0)
  const totalUSAProjects = usaData.reduce((acc, d) => acc + d.projects, 0)
  const totalUSAPeople = usaData.reduce((acc, d) => acc + d.people, 0)

  return (
    <section className="py-16 px-4 bg-black">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">Global Impact in Real-Time</h3>
        <p className="text-xl text-white max-w-3xl mx-auto">
          Every donation is tracked with GPS coordinates and photos. See exactly where your contributions are making a difference around the world.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Jordan Map */}
        <Card className="relative h-[600px] bg-black overflow-hidden">
          <img
            src="https://cdn.animagic.art/video/thumbnails/f436cd6a-8486-44ba-99a0-ce7f0d1a3a03"
            alt="Jordan Map"
            className="absolute inset-0 w-full h-full object-contain opacity-90"
          />
          {renderPoints(jordanData)}
          {/* Stats */}
          <div className="absolute bottom-4 left-4 bg-black/80 p-3 rounded text-white text-sm">
            <div>Users: {totalJordanPeople.toLocaleString()}</div>
            <div>Projects: {totalJordanProjects.toLocaleString()}</div>
            <div>Locations: {jordanData.length}</div>
          </div>
        </Card>

        {/* USA Map */}
        <Card className="relative h-[600px] bg-black overflow-hidden">
          <img
            src="https://i.pinimg.com/736x/e3/29/54/e3295465f5da97ce5184e3edee4e6376.jpg"
            alt="USA Map"
            className="absolute inset-0 w-full h-full object-contain opacity-90"
          />
          {renderPoints(usaData)}
          {/* Stats */}
          <div className="absolute bottom-4 left-4 bg-black/80 p-3 rounded text-white text-sm">
            <div>Users: {totalUSAPeople.toLocaleString()}</div>
            <div>Projects: {totalUSAProjects.toLocaleString()}</div>
            <div>Locations: {usaData.length}</div>
          </div>
        </Card>
      </div>
    </section>
  )
}