"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Bed, Plus, Search, Filter, Settings, Eye } from "lucide-react"

export default function RoomsPage() {
  const rooms = [
    { number: "101", type: "Single Bed", floor: 1, facilities: "AC, Shower, TV", status: "Available", rate: "$120" },
    { number: "102", type: "Single Bed", floor: 1, facilities: "AC, Shower, TV", status: "Booked", rate: "$120" },
    { number: "103", type: "Single Bed", floor: 1, facilities: "AC, Shower, TV", status: "Booked", rate: "$120" },
    { number: "201", type: "Double Bed", floor: 2, facilities: "AC, Shower, TV", status: "Available", rate: "$150" },
    { number: "202", type: "Double Bed", floor: 2, facilities: "AC, Shower, TV", status: "Available", rate: "$150" },
    { number: "203", type: "Double Bed", floor: 2, facilities: "AC, Shower, TV", status: "Reserved", rate: "$150" },
    { number: "301", type: "VIP", floor: 3, facilities: "AC, Shower, TV, Minibar", status: "Available", rate: "$200" },
    { number: "302", type: "VIP", floor: 3, facilities: "AC, Shower, TV, Minibar", status: "Reserved", rate: "$200" },
  ]

  const roomStats = {
    total: rooms.length,
    available: rooms.filter((r) => r.status === "Available").length,
    booked: rooms.filter((r) => r.status === "Booked").length,
    reserved: rooms.filter((r) => r.status === "Reserved").length,
  }

  return (
    <DashboardLayout title="Room Management">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <Input placeholder="Search rooms..." className="pl-10 bg-slate-800 border-slate-700 text-white" />
            </div>
            <Button variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600">
            <Plus className="h-4 w-4 mr-2" />
            Add Room
          </Button>
        </div>

        {/* Room Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Rooms</p>
                  <p className="text-3xl font-bold text-white">{roomStats.total}</p>
                </div>
                <Bed className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Available</p>
                  <p className="text-3xl font-bold text-white">{roomStats.available}</p>
                </div>
                <div className="w-8 h-8 bg-green-500/20 rounded flex items-center justify-center">
                  <Bed className="h-5 w-5 text-green-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Booked</p>
                  <p className="text-3xl font-bold text-white">{roomStats.booked}</p>
                </div>
                <div className="w-8 h-8 bg-red-500/20 rounded flex items-center justify-center">
                  <Bed className="h-5 w-5 text-red-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Reserved</p>
                  <p className="text-3xl font-bold text-white">{roomStats.reserved}</p>
                </div>
                <div className="w-8 h-8 bg-yellow-500/20 rounded flex items-center justify-center">
                  <Bed className="h-5 w-5 text-yellow-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Rooms Table */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">All Rooms ({roomStats.total})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="grid grid-cols-7 gap-4 text-slate-400 text-sm font-medium pb-2 border-b border-slate-700">
                <span>Room Number</span>
                <span>Bed Type</span>
                <span>Floor</span>
                <span>Facilities</span>
                <span>Rate</span>
                <span>Status</span>
                <span>Actions</span>
              </div>
              {rooms.map((room, index) => (
                <div key={index} className="grid grid-cols-7 gap-4 py-3 text-sm border-b border-slate-700/50">
                  <span className="text-white font-medium">#{room.number}</span>
                  <span className="text-slate-300">{room.type}</span>
                  <span className="text-slate-300">Floor - {room.floor}</span>
                  <span className="text-slate-300 truncate">{room.facilities}</span>
                  <span className="text-slate-300 font-medium">{room.rate}</span>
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
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                      <Eye className="h-3 w-3 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                      <Settings className="h-3 w-3 mr-1" />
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
