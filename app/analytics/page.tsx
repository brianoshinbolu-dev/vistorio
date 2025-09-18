"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { TrendingUp, Users, DollarSign, Star } from "lucide-react"

export default function AnalyticsPage() {
  const performanceData = [
    { metric: "Revenue", current: 58300, previous: 52100, change: 12 },
    { metric: "Occupancy", current: 85, previous: 80, change: 6 },
    { metric: "ADR", current: 165, previous: 158, change: 4 },
    { metric: "RevPAR", current: 140, previous: 126, change: 11 },
  ]

  const roomTypeData = [
    { name: "Single", value: 35, color: "#F97316" },
    { name: "Double", value: 45, color: "#3B82F6" },
    { name: "VIP", value: 15, color: "#10B981" },
    { name: "Presidential", value: 5, color: "#8B5CF6" },
  ]

  const guestSatisfactionData = [
    { month: "Jan", score: 4.2 },
    { month: "Feb", score: 4.4 },
    { month: "Mar", score: 4.3 },
    { month: "Apr", score: 4.5 },
    { month: "May", score: 4.7 },
    { month: "Jun", score: 4.6 },
  ]

  return (
    <DashboardLayout title="Advanced Analytics">
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {performanceData.map((kpi, index) => (
            <Card key={index} className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">{kpi.metric}</p>
                    <p className="text-3xl font-bold text-white">
                      {kpi.metric === "Revenue"
                        ? `$${kpi.current.toLocaleString()}`
                        : `${kpi.current}${kpi.metric === "Occupancy" ? "%" : kpi.metric === "ADR" || kpi.metric === "RevPAR" ? "" : ""}`}
                    </p>
                    <p className={`text-sm ${kpi.change > 0 ? "text-green-500" : "text-red-500"}`}>
                      {kpi.change > 0 ? "+" : ""}
                      {kpi.change}% from last month
                    </p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="performance" className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="performance" className="data-[state=active]:bg-orange-500">
              Performance
            </TabsTrigger>
            <TabsTrigger value="guests" className="data-[state=active]:bg-orange-500">
              Guest Analytics
            </TabsTrigger>
            <TabsTrigger value="revenue" className="data-[state=active]:bg-orange-500">
              Revenue Analysis
            </TabsTrigger>
          </TabsList>

          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Room Type Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={roomTypeData}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {roomTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Guest Satisfaction Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={guestSatisfactionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="month" stroke="#9CA3AF" />
                      <YAxis domain={[0, 5]} stroke="#9CA3AF" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1F2937",
                          border: "1px solid #374151",
                          borderRadius: "8px",
                        }}
                      />
                      <Bar dataKey="score" fill="#10B981" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="guests">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Total Guests</p>
                      <p className="text-3xl font-bold text-white">1,247</p>
                      <p className="text-green-500 text-sm">+8% this month</p>
                    </div>
                    <Users className="h-8 w-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Repeat Guests</p>
                      <p className="text-3xl font-bold text-white">342</p>
                      <p className="text-green-500 text-sm">27% of total</p>
                    </div>
                    <Star className="h-8 w-8 text-yellow-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Avg Stay Duration</p>
                      <p className="text-3xl font-bold text-white">2.4</p>
                      <p className="text-slate-400 text-sm">nights</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="revenue">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                      <p className="text-slate-400 text-sm">Revenue Per Room</p>
                      <p className="text-3xl font-bold text-white">$140</p>
                      <p className="text-green-500 text-sm">+11% RevPAR</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
