"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Bed, DollarSign, TrendingUp, Calendar, AlertTriangle, CheckCircle, Clock } from "lucide-react"

interface User {
  email: string
  role: string
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/")
      return
    }
    setUser(JSON.parse(userData))
  }, [router])

  if (!user) {
    return <div>Loading...</div>
  }

  // Role-specific dashboard content
  const getDashboardContent = () => {
    switch (user.role) {
      case "CEO":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Total Revenue</p>
                      <p className="text-3xl font-bold text-white">$319.9K</p>
                      <p className="text-green-500 text-sm">+12% from last month</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Occupancy Rate</p>
                      <p className="text-3xl font-bold text-white">87%</p>
                      <p className="text-green-500 text-sm">+5% from last month</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Total Hotels</p>
                      <p className="text-3xl font-bold text-white">4</p>
                      <p className="text-slate-400 text-sm">Active properties</p>
                    </div>
                    <Bed className="h-8 w-8 text-orange-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Staff Members</p>
                      <p className="text-3xl font-bold text-white">33</p>
                      <p className="text-green-500 text-sm">29 active</p>
                    </div>
                    <Users className="h-8 w-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-slate-700 rounded-lg">
                    <h3 className="text-white font-medium mb-2">View Reports</h3>
                    <p className="text-slate-400 text-sm">Access financial and operational reports</p>
                  </div>
                  <div className="p-4 bg-slate-700 rounded-lg">
                    <h3 className="text-white font-medium mb-2">Manage Hotels</h3>
                    <p className="text-slate-400 text-sm">Oversee all hotel properties</p>
                  </div>
                  <div className="p-4 bg-slate-700 rounded-lg">
                    <h3 className="text-white font-medium mb-2">Staff Overview</h3>
                    <p className="text-slate-400 text-sm">Monitor staff performance</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case "Accountant":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Monthly Revenue</p>
                      <p className="text-3xl font-bold text-white">$58,300</p>
                      <p className="text-green-500 text-sm">+12% from last month</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Pending Invoices</p>
                      <p className="text-3xl font-bold text-white">12</p>
                      <p className="text-yellow-500 text-sm">$8,450 total</p>
                    </div>
                    <AlertTriangle className="h-8 w-8 text-yellow-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Payroll Status</p>
                      <p className="text-3xl font-bold text-white">Ready</p>
                      <p className="text-green-500 text-sm">$15,300 total</p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Tax Reports</p>
                      <p className="text-3xl font-bold text-white">3</p>
                      <p className="text-slate-400 text-sm">Due this month</p>
                    </div>
                    <Calendar className="h-8 w-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Financial Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-slate-700 rounded-lg">
                    <h3 className="text-white font-medium mb-2">Recent Transactions</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300">Room Revenue</span>
                        <span className="text-green-500">+$2,340</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300">Staff Salaries</span>
                        <span className="text-red-500">-$8,500</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300">Utilities</span>
                        <span className="text-red-500">-$450</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-slate-700 rounded-lg">
                    <h3 className="text-white font-medium mb-2">Upcoming Payments</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300">Vendor Payment</span>
                        <span className="text-yellow-500">$2,800</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300">Tax Payment</span>
                        <span className="text-yellow-500">$1,200</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300">Insurance</span>
                        <span className="text-yellow-500">$850</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case "Front Desk":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Occupied Rooms</p>
                      <p className="text-3xl font-bold text-white">42/50</p>
                      <p className="text-green-500 text-sm">84% occupancy</p>
                    </div>
                    <Bed className="h-8 w-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Check-ins Today</p>
                      <p className="text-3xl font-bold text-white">8</p>
                      <p className="text-slate-400 text-sm">3 pending</p>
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
                      <p className="text-slate-400 text-sm">2 pending</p>
                    </div>
                    <Clock className="h-8 w-8 text-orange-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Daily Revenue</p>
                      <p className="text-3xl font-bold text-white">$2,340</p>
                      <p className="text-green-500 text-sm">+8% from yesterday</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Today's Arrivals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-slate-700 rounded">
                      <div>
                        <p className="text-white font-medium">Mike Jallis</p>
                        <p className="text-slate-400 text-sm">Room 301 • 2:00 PM</p>
                      </div>
                      <span className="text-green-500 text-sm">Ready</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-700 rounded">
                      <div>
                        <p className="text-white font-medium">Sarah Johnson</p>
                        <p className="text-slate-400 text-sm">Room 205 • 3:30 PM</p>
                      </div>
                      <span className="text-yellow-500 text-sm">Pending</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-700 rounded">
                      <div>
                        <p className="text-white font-medium">David Wilson</p>
                        <p className="text-slate-400 text-sm">Room 102 • 4:00 PM</p>
                      </div>
                      <span className="text-yellow-500 text-sm">Pending</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Room Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">Clean Rooms</span>
                      <span className="text-green-500 font-medium">35</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">Dirty Rooms</span>
                      <span className="text-red-500 font-medium">8</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">In Progress</span>
                      <span className="text-yellow-500 font-medium">5</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">Maintenance</span>
                      <span className="text-orange-500 font-medium">2</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )

      default:
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-white mb-4">Welcome to Vistorio</h2>
            <p className="text-slate-400">Please select a valid role to access the dashboard.</p>
          </div>
        )
    }
  }

  return <DashboardLayout title={`${user.role} Dashboard`}>{getDashboardContent()}</DashboardLayout>
}
