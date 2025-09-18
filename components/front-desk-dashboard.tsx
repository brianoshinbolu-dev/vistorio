"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { GuestManagement } from "@/components/guest-management"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BarChart3, Users, Bed, DollarSign, UserCheck, Plus, Search } from "lucide-react"

export function FrontDeskDashboard() {
  const occupancyData = {
    occupied: 35,
    available: 55,
    outOfService: 10,
  }

  const recentReservations = [
    { guest: "Mike Jallis", room: "301" },
    { guest: "Mrs Davies", room: "112" },
    { guest: "Chief Pius Akinyelure", room: "409" },
    { guest: "Gilbert Chagoury", room: "101" },
    { guest: "Jeffrey Jallis", room: "105" },
  ]

  const rooms = [
    { number: "101", type: "Single Bed", floor: 1, facilities: "AC, Shower, TV", status: "Available" },
    { number: "102", type: "Single Bed", floor: 1, facilities: "AC, Shower, TV", status: "Booked" },
    { number: "103", type: "Single Bed", floor: 1, facilities: "AC, Shower, TV", status: "Booked" },
    { number: "201", type: "Double Bed", floor: 2, facilities: "AC, Shower, TV", status: "Available" },
    { number: "202", type: "Double Bed", floor: 2, facilities: "AC, Shower, TV", status: "Available" },
    { number: "203", type: "Double Bed", floor: 2, facilities: "AC, Shower, TV", status: "Reserved" },
    { number: "301", type: "VIP", floor: 3, facilities: "AC, Shower, TV, Minibar", status: "Available" },
    { number: "302", type: "VIP", floor: 3, facilities: "AC, Shower, TV, Minibar", status: "Reserved" },
  ]

  return (
    <DashboardLayout title="Hotel Management">
      <div className="space-y-6">
        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Occupied</p>
                  <p className="text-3xl font-bold text-white">{occupancyData.occupied}%</p>
                </div>
                <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
                  <Bed className="h-6 w-6 text-red-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Available</p>
                  <p className="text-3xl font-bold text-white">{occupancyData.available}%</p>
                </div>
                <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <UserCheck className="h-6 w-6 text-green-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Out of Service</p>
                  <p className="text-3xl font-bold text-white">{occupancyData.outOfService}%</p>
                </div>
                <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-yellow-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Rate</p>
                  <p className="text-3xl font-bold text-white">$89</p>
                </div>
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-blue-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <GuestManagement />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Reservations */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Recent Reservations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentReservations.map((reservation, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                        <Users className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-white">{reservation.guest}</span>
                    </div>
                    <Badge variant="secondary" className="bg-slate-600 text-white">
                      {reservation.room}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Rooms Management */}
          <Card className="bg-slate-800 border-slate-700 lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-white">Rooms</CardTitle>
              <div className="flex space-x-2">
                <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
                <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Room
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="grid grid-cols-5 gap-4 text-slate-400 text-sm font-medium pb-2 border-b border-slate-700">
                  <span>Room Number</span>
                  <span>Bed Type</span>
                  <span>Floor</span>
                  <span>Facilities</span>
                  <span>Status</span>
                </div>
                {rooms.map((room, index) => (
                  <div key={index} className="grid grid-cols-5 gap-4 py-3 text-sm border-b border-slate-700/50">
                    <span className="text-white font-medium">#{room.number}</span>
                    <span className="text-slate-300">{room.type}</span>
                    <span className="text-slate-300">Floor - {room.floor}</span>
                    <span className="text-slate-300 truncate">{room.facilities}</span>
                    <Badge
                      variant={
                        room.status === "Available" ? "default" : room.status === "Booked" ? "destructive" : "secondary"
                      }
                      className={
                        room.status === "Available"
                          ? "bg-green-500 hover:bg-green-600"
                          : room.status === "Booked"
                            ? "bg-red-500 hover:bg-red-600"
                            : "bg-yellow-500 hover:bg-yellow-600 text-black"
                      }
                    >
                      {room.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
