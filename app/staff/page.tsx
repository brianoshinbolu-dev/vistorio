"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Users, Search, Filter, Plus, UserCheck, Clock } from "lucide-react"

export default function StaffPage() {
  const staff = [
    {
      id: 1,
      name: "Maria Santos",
      role: "Housekeeping Manager",
      department: "Housekeeping",
      shift: "Morning",
      status: "Active",
      performance: 95,
    },
    {
      id: 2,
      name: "John Doe",
      role: "Front Desk Agent",
      department: "Front Office",
      shift: "Evening",
      status: "Active",
      performance: 88,
    },
    {
      id: 3,
      name: "Lisa Johnson",
      role: "Housekeeper",
      department: "Housekeeping",
      shift: "Afternoon",
      status: "Break",
      performance: 92,
    },
    {
      id: 4,
      name: "Mike Wilson",
      role: "Maintenance",
      department: "Engineering",
      shift: "Morning",
      status: "Active",
      performance: 87,
    },
    {
      id: 5,
      name: "Sarah Brown",
      role: "Accountant",
      department: "Finance",
      shift: "Day",
      status: "Active",
      performance: 96,
    },
  ]

  const departments = [
    { name: "Front Office", count: 8, active: 7 },
    { name: "Housekeeping", count: 12, active: 10 },
    { name: "Engineering", count: 4, active: 4 },
    { name: "Finance", count: 3, active: 3 },
    { name: "Security", count: 6, active: 5 },
  ]

  return (
    <DashboardLayout title="Staff Management">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <Input placeholder="Search staff..." className="pl-10 bg-slate-800 border-slate-700 text-white" />
            </div>
            <Button variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600">
            <Plus className="h-4 w-4 mr-2" />
            Add Staff Member
          </Button>
        </div>

        {/* Staff Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Staff</p>
                  <p className="text-3xl font-bold text-white">{staff.length}</p>
                </div>
                <Users className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Active Now</p>
                  <p className="text-3xl font-bold text-white">{staff.filter((s) => s.status === "Active").length}</p>
                </div>
                <UserCheck className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">On Break</p>
                  <p className="text-3xl font-bold text-white">{staff.filter((s) => s.status === "Break").length}</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Avg Performance</p>
                  <p className="text-3xl font-bold text-white">
                    {Math.round(staff.reduce((sum, s) => sum + s.performance, 0) / staff.length)}%
                  </p>
                </div>
                <div className="w-8 h-8 bg-purple-500/20 rounded flex items-center justify-center">
                  <Users className="h-5 w-5 text-purple-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Staff List */}
          <Card className="bg-slate-800 border-slate-700 lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-white">Staff Members</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-6 gap-4 text-slate-400 text-sm font-medium pb-2 border-b border-slate-700">
                  <span>Name</span>
                  <span>Role</span>
                  <span>Department</span>
                  <span>Shift</span>
                  <span>Status</span>
                  <span>Performance</span>
                </div>
                {staff.map((member) => (
                  <div key={member.id} className="grid grid-cols-6 gap-4 py-3 text-sm border-b border-slate-700/50">
                    <span className="text-white font-medium">{member.name}</span>
                    <span className="text-slate-300">{member.role}</span>
                    <span className="text-slate-300">{member.department}</span>
                    <span className="text-slate-300">{member.shift}</span>
                    <Badge
                      variant={member.status === "Active" ? "default" : "secondary"}
                      className={
                        member.status === "Active" ? "bg-green-500 hover:bg-green-600" : "bg-yellow-500 text-black"
                      }
                    >
                      {member.status}
                    </Badge>
                    <div className="flex items-center">
                      <div className="w-full bg-slate-700 rounded-full h-2 mr-2">
                        <div
                          className="bg-orange-500 h-2 rounded-full"
                          style={{ width: `${member.performance}%` }}
                        ></div>
                      </div>
                      <span className="text-slate-300 text-xs">{member.performance}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Departments */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Departments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {departments.map((dept, index) => (
                  <div key={index} className="p-4 bg-slate-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-white font-medium">{dept.name}</p>
                      <Badge className="bg-orange-500 hover:bg-orange-600">
                        {dept.active}/{dept.count}
                      </Badge>
                    </div>
                    <div className="w-full bg-slate-600 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${(dept.active / dept.count) * 100}%` }}
                      ></div>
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
