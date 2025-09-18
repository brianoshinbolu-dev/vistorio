"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { LogIn, LogOut, Search, Clock, Users } from "lucide-react"

export default function CheckInOutPage() {
  const pendingCheckIns = [
    { id: "CI001", guest: "Mike Jallis", room: "301", time: "14:00", status: "Pending" },
    { id: "CI002", guest: "Sarah Johnson", room: "205", time: "15:30", status: "Ready" },
    { id: "CI003", guest: "David Wilson", room: "102", time: "16:00", status: "Pending" },
  ]

  const pendingCheckOuts = [
    { id: "CO001", guest: "Mrs Davies", room: "112", time: "11:00", status: "Ready" },
    { id: "CO002", guest: "John Smith", room: "304", time: "12:00", status: "Cleaning" },
  ]

  return (
    <DashboardLayout title="Check In / Check Out">
      <div className="space-y-6">
        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button className="bg-green-500 hover:bg-green-600">
            <LogIn className="h-4 w-4 mr-2" />
            Quick Check In
          </Button>
          <Button className="bg-blue-500 hover:bg-blue-600">
            <LogOut className="h-4 w-4 mr-2" />
            Quick Check Out
          </Button>
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <Input placeholder="Search guest or room..." className="pl-10 bg-slate-800 border-slate-700 text-white" />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Pending Check-ins</p>
                  <p className="text-3xl font-bold text-white">{pendingCheckIns.length}</p>
                </div>
                <LogIn className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Pending Check-outs</p>
                  <p className="text-3xl font-bold text-white">{pendingCheckOuts.length}</p>
                </div>
                <LogOut className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">In-House Guests</p>
                  <p className="text-3xl font-bold text-white">42</p>
                </div>
                <Users className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Late Check-outs</p>
                  <p className="text-3xl font-bold text-white">2</p>
                </div>
                <Clock className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pending Check-ins */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <LogIn className="h-5 w-5 mr-2 text-green-500" />
                Pending Check-ins
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingCheckIns.map((checkin) => (
                  <div key={checkin.id} className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                    <div>
                      <p className="text-white font-medium">{checkin.guest}</p>
                      <p className="text-slate-400 text-sm">
                        Room {checkin.room} • {checkin.time}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={checkin.status === "Ready" ? "default" : "secondary"}
                        className={checkin.status === "Ready" ? "bg-green-500" : "bg-yellow-500 text-black"}
                      >
                        {checkin.status}
                      </Badge>
                      <Button size="sm" className="bg-green-500 hover:bg-green-600">
                        Check In
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Pending Check-outs */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <LogOut className="h-5 w-5 mr-2 text-blue-500" />
                Pending Check-outs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingCheckOuts.map((checkout) => (
                  <div key={checkout.id} className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                    <div>
                      <p className="text-white font-medium">{checkout.guest}</p>
                      <p className="text-slate-400 text-sm">
                        Room {checkout.room} • {checkout.time}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={checkout.status === "Ready" ? "default" : "secondary"}
                        className={checkout.status === "Ready" ? "bg-blue-500" : "bg-orange-500"}
                      >
                        {checkout.status}
                      </Badge>
                      <Button size="sm" className="bg-blue-500 hover:bg-blue-600">
                        Check Out
                      </Button>
                    </div>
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
