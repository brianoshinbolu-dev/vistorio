"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"
import { FileText, Download, Calendar, TrendingUp, DollarSign, Users } from "lucide-react"

export default function ReportsPage() {
  const revenueData = [
    { month: "Jan", revenue: 45200, occupancy: 78 },
    { month: "Feb", revenue: 54200, occupancy: 82 },
    { month: "Mar", revenue: 48900, occupancy: 75 },
    { month: "Apr", revenue: 52100, occupancy: 80 },
    { month: "May", revenue: 58300, occupancy: 85 },
    { month: "Jun", revenue: 61200, occupancy: 88 },
  ]

  const reports = [
    { name: "Monthly Revenue Report", type: "Financial", date: "2025-01-15", status: "Ready" },
    { name: "Occupancy Analysis", type: "Operations", date: "2025-01-14", status: "Ready" },
    { name: "Guest Satisfaction Survey", type: "Quality", date: "2025-01-13", status: "Processing" },
    { name: "Staff Performance Report", type: "HR", date: "2025-01-12", status: "Ready" },
  ]

  return (
    <DashboardLayout title="Reports & Analytics">
      <div className="space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Revenue</p>
                  <p className="text-3xl font-bold text-white">$319.9K</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Avg Occupancy</p>
                  <p className="text-3xl font-bold text-white">81%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Guests</p>
                  <p className="text-3xl font-bold text-white">1,247</p>
                </div>
                <Users className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Reports Generated</p>
                  <p className="text-3xl font-bold text-white">24</p>
                </div>
                <FileText className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="analytics" className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="analytics" className="data-[state=active]:bg-orange-500">
              Analytics
            </TabsTrigger>
            <TabsTrigger value="reports" className="data-[state=active]:bg-orange-500">
              Generated Reports
            </TabsTrigger>
            <TabsTrigger value="custom" className="data-[state=active]:bg-orange-500">
              Custom Reports
            </TabsTrigger>
          </TabsList>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Revenue Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="month" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1F2937",
                          border: "1px solid #374151",
                          borderRadius: "8px",
                        }}
                      />
                      <Bar dataKey="revenue" fill="#F97316" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Occupancy Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="month" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1F2937",
                          border: "1px solid #374151",
                          borderRadius: "8px",
                        }}
                      />
                      <Line type="monotone" dataKey="occupancy" stroke="#3B82F6" strokeWidth={3} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="reports">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white">Available Reports</CardTitle>
                <Button className="bg-orange-500 hover:bg-orange-600">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate New Report
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-5 gap-4 text-slate-400 text-sm font-medium pb-2 border-b border-slate-700">
                    <span>Report Name</span>
                    <span>Type</span>
                    <span>Date Generated</span>
                    <span>Status</span>
                    <span>Actions</span>
                  </div>
                  {reports.map((report, index) => (
                    <div key={index} className="grid grid-cols-5 gap-4 py-3 text-sm border-b border-slate-700/50">
                      <span className="text-white font-medium">{report.name}</span>
                      <span className="text-slate-300">{report.type}</span>
                      <span className="text-slate-300">{report.date}</span>
                      <Badge
                        variant={report.status === "Ready" ? "default" : "secondary"}
                        className={
                          report.status === "Ready" ? "bg-green-500 hover:bg-green-600" : "bg-yellow-500 text-black"
                        }
                      >
                        {report.status}
                      </Badge>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                          <Download className="h-3 w-3 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="custom">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Create Custom Report</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Button className="h-32 bg-slate-700 hover:bg-slate-600 border-2 border-dashed border-slate-600 flex flex-col items-center justify-center">
                    <Calendar className="h-8 w-8 mb-2 text-slate-400" />
                    <span className="text-slate-300">Daily Report</span>
                  </Button>
                  <Button className="h-32 bg-slate-700 hover:bg-slate-600 border-2 border-dashed border-slate-600 flex flex-col items-center justify-center">
                    <TrendingUp className="h-8 w-8 mb-2 text-slate-400" />
                    <span className="text-slate-300">Weekly Report</span>
                  </Button>
                  <Button className="h-32 bg-slate-700 hover:bg-slate-600 border-2 border-dashed border-slate-600 flex flex-col items-center justify-center">
                    <FileText className="h-8 w-8 mb-2 text-slate-400" />
                    <span className="text-slate-300">Monthly Report</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
