"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import {
  TrendingUp,
  Users,
  Star,
  BarChart3,
  FileText,
  Calendar,
  Settings,
  HelpCircle,
  Building,
  UserCog,
  Brain,
} from "lucide-react"

export function CEODashboard() {
  const occupancyTrend = [
    { month: "Jan", rate: 75 },
    { month: "Feb", rate: 82 },
    { month: "Mar", rate: 78 },
    { month: "Apr", rate: 85 },
    { month: "May", rate: 87 },
    { month: "Jun", rate: 89 },
    { month: "Jul", rate: 92 },
    { month: "Aug", rate: 88 },
    { month: "Sep", rate: 85 },
    { month: "Oct", rate: 87 },
  ]

  const satisfactionTrend = [
    { month: "Jan", score: 4.2 },
    { month: "Feb", score: 4.3 },
    { month: "Mar", score: 4.1 },
    { month: "Apr", score: 4.4 },
    { month: "May", score: 4.5 },
    { month: "Jun", score: 4.6 },
    { month: "Jul", score: 4.7 },
    { month: "Aug", score: 4.6 },
    { month: "Sep", score: 4.5 },
    { month: "Oct", score: 4.7 },
  ]

  const notifications = [
    { title: "Guest checked in", type: "success", time: "5 min ago" },
    { title: "New task assigned", type: "info", time: "15 min ago" },
    { title: "Diesel stock low", type: "warning", time: "1h ago" },
    { title: "Restaurant sales report ready", type: "info", time: "2h ago" },
  ]

  const sidebarItems = [
    { icon: BarChart3, label: "Dashboard", active: true },
    { icon: FileText, label: "Notifications" },
    { icon: FileText, label: "Reports" },
    { icon: Brain, label: "AI Forecasting & Pricing" },
    { icon: Settings, label: "Settings" },
    { icon: HelpCircle, label: "Help" },
  ]

  return (
    <div className="min-h-screen bg-slate-900 flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-800 border-r border-slate-700">
        <div className="p-6">
          <div className="flex items-center mb-8">
            <div className="w-8 h-8 bg-orange-500 rounded mr-2 flex items-center justify-center">
              <span className="text-white font-bold text-lg">V</span>
            </div>
            <span className="text-white text-xl font-bold">Vistorio</span>
          </div>

          <nav className="space-y-2">
            {sidebarItems.map((item, index) => (
              <Button
                key={index}
                variant={item.active ? "default" : "ghost"}
                className={`w-full justify-start ${
                  item.active
                    ? "bg-orange-500 hover:bg-orange-600 text-white"
                    : "text-slate-400 hover:text-white hover:bg-slate-700"
                }`}
              >
                <item.icon className="h-4 w-4 mr-3" />
                {item.label}
              </Button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <header className="bg-slate-800 border-b border-slate-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-white text-xl font-semibold">Hotel Performance Overview</h1>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
                <FileText className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
                <Users className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6 space-y-6">
          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Occupancy Rate */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-orange-500" />
                  Occupancy Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-bold text-white">87%</span>
                  <div className="flex items-center text-green-500">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    <span className="text-sm">+5.2%</span>
                  </div>
                </div>
                <div className="h-32">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={occupancyTrend}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                      <YAxis stroke="#9ca3af" fontSize={12} />
                      <Line
                        type="monotone"
                        dataKey="rate"
                        stroke="#f97316"
                        strokeWidth={3}
                        dot={{ fill: "#f97316", strokeWidth: 2, r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Guest Satisfaction */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Star className="h-5 w-5 mr-2 text-orange-500" />
                  Guest Satisfaction
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-bold text-white">4.7</span>
                  <div className="flex items-center text-green-500">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    <span className="text-sm">+0.3</span>
                  </div>
                </div>
                <div className="h-32">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={satisfactionTrend}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                      <YAxis stroke="#9ca3af" fontSize={12} domain={[3.5, 5]} />
                      <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#f97316"
                        strokeWidth={3}
                        dot={{ fill: "#f97316", strokeWidth: 2, r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* AI Forecasting & Pricing */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">AI Forecasting & Pric...</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <div className="w-32 h-32 rounded-full border-8 border-slate-700 relative">
                      <div
                        className="absolute inset-0 rounded-full border-8 border-orange-500"
                        style={{
                          clipPath: "polygon(50% 50%, 50% 0%, 85% 15%, 85% 85%, 15% 85%, 15% 15%)",
                        }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-bold text-white">$89</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-400">Dynamic Pricing</p>
                </div>
              </CardContent>
            </Card>

            {/* Reports */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Daily
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Weekly
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Monthly
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Notifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {notifications.map((notification, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div
                        className={`w-2 h-2 rounded-full mt-2 ${
                          notification.type === "success"
                            ? "bg-green-500"
                            : notification.type === "warning"
                              ? "bg-yellow-500"
                              : "bg-blue-500"
                        }`}
                      />
                      <div className="flex-1">
                        <p className="text-white text-sm">{notification.title}</p>
                        <p className="text-slate-500 text-xs">{notification.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Settings */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button
                  variant="outline"
                  className="h-16 border-slate-600 text-slate-300 hover:bg-slate-700 flex items-center justify-start space-x-3 bg-transparent"
                >
                  <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                    <UserCog className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="font-medium">User Roles & Permissions</p>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="h-16 border-slate-600 text-slate-300 hover:bg-slate-700 flex items-center justify-start space-x-3 bg-transparent"
                >
                  <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                    <Building className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="font-medium">Multi-Hotel Configurations</p>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
