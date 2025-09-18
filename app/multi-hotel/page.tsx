"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Building, MapPin, Users, TrendingUp, Plus } from "lucide-react"

export default function MultiHotelPage() {
  const hotels = [
    {
      id: 1,
      name: "Vistorio Downtown",
      location: "Lagos, Nigeria",
      rooms: 120,
      occupancy: 87,
      revenue: 45200,
      status: "Active",
    },
    {
      id: 2,
      name: "Vistorio Beach Resort",
      location: "Victoria Island, Lagos",
      rooms: 80,
      occupancy: 92,
      revenue: 38900,
      status: "Active",
    },
    {
      id: 3,
      name: "Vistorio Business Center",
      location: "Abuja, Nigeria",
      rooms: 150,
      occupancy: 78,
      revenue: 52100,
      status: "Active",
    },
    {
      id: 4,
      name: "Vistorio Airport",
      location: "Ikeja, Lagos",
      rooms: 60,
      occupancy: 65,
      revenue: 28400,
      status: "Maintenance",
    },
  ]

  const totalStats = {
    totalRooms: hotels.reduce((sum, hotel) => sum + hotel.rooms, 0),
    avgOccupancy: Math.round(hotels.reduce((sum, hotel) => sum + hotel.occupancy, 0) / hotels.length),
    totalRevenue: hotels.reduce((sum, hotel) => sum + hotel.revenue, 0),
    activeHotels: hotels.filter((h) => h.status === "Active").length,
  }

  return (
    <DashboardLayout title="Multi-Hotel Management">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white">Hotel Portfolio Overview</h2>
          <Button className="bg-orange-500 hover:bg-orange-600">
            <Plus className="h-4 w-4 mr-2" />
            Add New Hotel
          </Button>
        </div>

        {/* Portfolio Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Hotels</p>
                  <p className="text-3xl font-bold text-white">{hotels.length}</p>
                </div>
                <Building className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Rooms</p>
                  <p className="text-3xl font-bold text-white">{totalStats.totalRooms}</p>
                </div>
                <Users className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Avg Occupancy</p>
                  <p className="text-3xl font-bold text-white">{totalStats.avgOccupancy}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Revenue</p>
                  <p className="text-3xl font-bold text-white">${totalStats.totalRevenue.toLocaleString()}</p>
                </div>
                <div className="w-8 h-8 bg-purple-500/20 rounded flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-purple-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Hotels Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {hotels.map((hotel) => (
            <Card key={hotel.id} className="bg-slate-800 border-slate-700">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-white">{hotel.name}</CardTitle>
                  <div className="flex items-center text-slate-400 text-sm mt-1">
                    <MapPin className="h-4 w-4 mr-1" />
                    {hotel.location}
                  </div>
                </div>
                <Badge
                  variant={hotel.status === "Active" ? "default" : "secondary"}
                  className={hotel.status === "Active" ? "bg-green-500 hover:bg-green-600" : "bg-yellow-500 text-black"}
                >
                  {hotel.status}
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">{hotel.rooms}</p>
                    <p className="text-slate-400 text-sm">Rooms</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">{hotel.occupancy}%</p>
                    <p className="text-slate-400 text-sm">Occupancy</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">${hotel.revenue.toLocaleString()}</p>
                    <p className="text-slate-400 text-sm">Revenue</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 bg-transparent flex-1">
                    View Details
                  </Button>
                  <Button size="sm" className="bg-orange-500 hover:bg-orange-600 flex-1">
                    Manage
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
