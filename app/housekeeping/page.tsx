"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Bed, Search, Filter, CheckCircle, Clock, AlertTriangle } from "lucide-react"

export default function HousekeepingPage() {
  const rooms = [
    { number: "101", status: "Clean", priority: "Normal", assignedTo: "Maria Santos", lastCleaned: "2 hours ago" },
    { number: "102", status: "Dirty", priority: "High", assignedTo: "Unassigned", lastCleaned: "4 hours ago" },
    { number: "103", status: "In Progress", priority: "Normal", assignedTo: "John Doe", lastCleaned: "30 min ago" },
    {
      number: "201",
      status: "Maintenance",
      priority: "High",
      assignedTo: "Maintenance Team",
      lastCleaned: "1 day ago",
    },
    { number: "202", status: "Clean", priority: "Normal", assignedTo: "Lisa Johnson", lastCleaned: "1 hour ago" },
    { number: "203", status: "Dirty", priority: "Normal", assignedTo: "Maria Santos", lastCleaned: "3 hours ago" },
  ]

  const staff = [
    { name: "Maria Santos", rooms: 8, status: "Active", shift: "Morning" },
    { name: "John Doe", rooms: 6, status: "Active", shift: "Morning" },
    { name: "Lisa Johnson", rooms: 7, status: "Break", shift: "Afternoon" },
    { name: "Mike Wilson", rooms: 5, status: "Active", shift: "Evening" },
  ]

  return (
    <DashboardLayout title="Housekeeping Management">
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
          <Button className="bg-orange-500 hover:bg-orange-600">Assign Tasks</Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Clean Rooms</p>
                  <p className="text-3xl font-bold text-white">{rooms.filter((r) => r.status === "Clean").length}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Dirty Rooms</p>
                  <p className="text-3xl font-bold text-white">{rooms.filter((r) => r.status === "Dirty").length}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">In Progress</p>
                  <p className="text-3xl font-bold text-white">
                    {rooms.filter((r) => r.status === "In Progress").length}
                  </p>
                </div>
                <Clock className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Active Staff</p>
                  <p className="text-3xl font-bold text-white">{staff.filter((s) => s.status === "Active").length}</p>
                </div>
                <Bed className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Room Status */}
          <Card className="bg-slate-800 border-slate-700 lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-white">Room Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-6 gap-4 text-slate-400 text-sm font-medium pb-2 border-b border-slate-700">
                  <span>Room</span>
                  <span>Status</span>
                  <span>Priority</span>
                  <span>Assigned To</span>
                  <span>Last Cleaned</span>
                  <span>Actions</span>
                </div>
                {rooms.map((room, index) => (
                  <div key={index} className="grid grid-cols-6 gap-4 py-3 text-sm border-b border-slate-700/50">
                    <span className="text-white font-medium">#{room.number}</span>
                    <Badge
                      variant={
                        room.status === "Clean"
                          ? "default"
                          : room.status === "Dirty"
                            ? "destructive"
                            : room.status === "In Progress"
                              ? "secondary"
                              : "outline"
                      }
                      className={
                        room.status === "Clean"
                          ? "bg-green-500 hover:bg-green-600"
                          : room.status === "Dirty"
                            ? "bg-red-500 hover:bg-red-600"
                            : room.status === "In Progress"
                              ? "bg-yellow-500 hover:bg-yellow-600 text-black"
                              : "bg-orange-500 hover:bg-orange-600"
                      }
                    >
                      {room.status}
                    </Badge>
                    <Badge variant={room.priority === "High" ? "destructive" : "outline"}>{room.priority}</Badge>
                    <span className="text-slate-300">{room.assignedTo}</span>
                    <span className="text-slate-300">{room.lastCleaned}</span>
                    <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                      Update
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Staff Status */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Staff Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {staff.map((member, index) => (
                  <div key={index} className="p-4 bg-slate-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-white font-medium">{member.name}</p>
                      <Badge
                        variant={member.status === "Active" ? "default" : "secondary"}
                        className={member.status === "Active" ? "bg-green-500" : "bg-yellow-500 text-black"}
                      >
                        {member.status}
                      </Badge>
                    </div>
                    <p className="text-slate-400 text-sm">
                      Rooms: {member.rooms} • {member.shift} Shift
                    </p>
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
