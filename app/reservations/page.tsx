"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Calendar, Plus, Search, Filter, Users, Clock, MapPin } from "lucide-react"

export default function ReservationsPage() {
  const reservations = [
    {
      id: "RES001",
      guest: "Mike Jallis",
      room: "301",
      checkIn: "2025-01-20",
      checkOut: "2025-01-23",
      status: "Confirmed",
      guests: 2,
      rate: "$150/night",
    },
    {
      id: "RES002",
      guest: "Mrs Davies",
      room: "112",
      checkIn: "2025-01-21",
      checkOut: "2025-01-25",
      status: "Pending",
      guests: 1,
      rate: "$120/night",
    },
    {
      id: "RES003",
      guest: "Chief Pius Akinyelure",
      room: "409",
      checkIn: "2025-01-22",
      checkOut: "2025-01-24",
      status: "Confirmed",
      guests: 3,
      rate: "$200/night",
    },
    {
      id: "RES004",
      guest: "Gilbert Chagoury",
      room: "101",
      checkIn: "2025-01-23",
      checkOut: "2025-01-26",
      status: "Check-in",
      guests: 2,
      rate: "$180/night",
    },
  ]

  return (
    <DashboardLayout title="Reservations Management">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <Input placeholder="Search reservations..." className="pl-10 bg-slate-800 border-slate-700 text-white" />
            </div>
            <Button variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600">
            <Plus className="h-4 w-4 mr-2" />
            New Reservation
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Reservations</p>
                  <p className="text-3xl font-bold text-white">24</p>
                </div>
                <Calendar className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Check-ins Today</p>
                  <p className="text-3xl font-bold text-white">8</p>
                </div>
                <Users className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Check-outs Today</p>
                  <p className="text-3xl font-bold text-white">5</p>
                </div>
                <Clock className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Pending</p>
                  <p className="text-3xl font-bold text-white">3</p>
                </div>
                <MapPin className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Reservations Table */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">All Reservations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-7 gap-4 text-slate-400 text-sm font-medium pb-2 border-b border-slate-700">
                <span>Reservation ID</span>
                <span>Guest Name</span>
                <span>Room</span>
                <span>Check-in</span>
                <span>Check-out</span>
                <span>Status</span>
                <span>Actions</span>
              </div>
              {reservations.map((reservation) => (
                <div key={reservation.id} className="grid grid-cols-7 gap-4 py-3 text-sm border-b border-slate-700/50">
                  <span className="text-white font-medium">{reservation.id}</span>
                  <span className="text-slate-300">{reservation.guest}</span>
                  <span className="text-slate-300">#{reservation.room}</span>
                  <span className="text-slate-300">{reservation.checkIn}</span>
                  <span className="text-slate-300">{reservation.checkOut}</span>
                  <Badge
                    variant={
                      reservation.status === "Confirmed"
                        ? "default"
                        : reservation.status === "Pending"
                          ? "secondary"
                          : "destructive"
                    }
                    className={
                      reservation.status === "Confirmed"
                        ? "bg-green-500 hover:bg-green-600"
                        : reservation.status === "Pending"
                          ? "bg-yellow-500 hover:bg-yellow-600 text-black"
                          : "bg-blue-500 hover:bg-blue-600"
                    }
                  >
                    {reservation.status}
                  </Badge>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                      View
                    </Button>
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
