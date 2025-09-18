"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { DollarSign, Plus, Search, Filter, TrendingUp, Calendar } from "lucide-react"

export default function RatesPage() {
  const rates = [
    { id: 1, roomType: "Single Bed", baseRate: 120, weekendRate: 150, peakRate: 180, status: "Active" },
    { id: 2, roomType: "Double Bed", baseRate: 150, weekendRate: 180, peakRate: 220, status: "Active" },
    { id: 3, roomType: "VIP Suite", baseRate: 200, weekendRate: 250, peakRate: 300, status: "Active" },
    { id: 4, roomType: "Presidential Suite", baseRate: 350, weekendRate: 400, peakRate: 500, status: "Inactive" },
  ]

  const seasonalRates = [
    { season: "Peak Season", multiplier: "1.5x", period: "Dec 15 - Jan 15", status: "Active" },
    { season: "High Season", multiplier: "1.2x", period: "Jun 1 - Aug 31", status: "Active" },
    { season: "Low Season", multiplier: "0.8x", period: "Feb 1 - May 31", status: "Active" },
  ]

  return (
    <DashboardLayout title="Rate Management">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <Input placeholder="Search rates..." className="pl-10 bg-slate-800 border-slate-700 text-white" />
            </div>
            <Button variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600">
            <Plus className="h-4 w-4 mr-2" />
            Add Rate
          </Button>
        </div>

        {/* Rate Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Average Rate</p>
                  <p className="text-3xl font-bold text-white">$165</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Revenue Today</p>
                  <p className="text-3xl font-bold text-white">$2,340</p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Active Rates</p>
                  <p className="text-3xl font-bold text-white">{rates.filter((r) => r.status === "Active").length}</p>
                </div>
                <Calendar className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Occupancy Rate</p>
                  <p className="text-3xl font-bold text-white">87%</p>
                </div>
                <div className="w-8 h-8 bg-purple-500/20 rounded flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-purple-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Room Rates Table */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Room Rates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-6 gap-4 text-slate-400 text-sm font-medium pb-2 border-b border-slate-700">
                <span>Room Type</span>
                <span>Base Rate</span>
                <span>Weekend Rate</span>
                <span>Peak Rate</span>
                <span>Status</span>
                <span>Actions</span>
              </div>
              {rates.map((rate) => (
                <div key={rate.id} className="grid grid-cols-6 gap-4 py-3 text-sm border-b border-slate-700/50">
                  <span className="text-white font-medium">{rate.roomType}</span>
                  <span className="text-slate-300">${rate.baseRate}</span>
                  <span className="text-slate-300">${rate.weekendRate}</span>
                  <span className="text-slate-300">${rate.peakRate}</span>
                  <Badge
                    variant={rate.status === "Active" ? "default" : "secondary"}
                    className={
                      rate.status === "Active" ? "bg-green-500 hover:bg-green-600" : "bg-gray-500 hover:bg-gray-600"
                    }
                  >
                    {rate.status}
                  </Badge>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                      Edit
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Seasonal Rates */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Seasonal Rates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-5 gap-4 text-slate-400 text-sm font-medium pb-2 border-b border-slate-700">
                <span>Season</span>
                <span>Multiplier</span>
                <span>Period</span>
                <span>Status</span>
                <span>Actions</span>
              </div>
              {seasonalRates.map((season, index) => (
                <div key={index} className="grid grid-cols-5 gap-4 py-3 text-sm border-b border-slate-700/50">
                  <span className="text-white font-medium">{season.season}</span>
                  <span className="text-slate-300">{season.multiplier}</span>
                  <span className="text-slate-300">{season.period}</span>
                  <Badge className="bg-green-500 hover:bg-green-600">{season.status}</Badge>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                      Edit
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
