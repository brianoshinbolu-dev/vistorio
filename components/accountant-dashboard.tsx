"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"
import { Download, TrendingUp, TrendingDown, DollarSign, Receipt, Users, AlertCircle } from "lucide-react"

export function AccountantDashboard() {
  console.log("[v0] AccountantDashboard component rendering")

  const revenueData = [
    { month: "Jan", revenue: 45200, expense: 32000 },
    { month: "Feb", revenue: 54200, expense: 38000 },
    { month: "Mar", revenue: 48000, expense: 35000 },
    { month: "Apr", revenue: 52000, expense: 40000 },
    { month: "May", revenue: 58000, expense: 42000 },
    { month: "Jun", revenue: 62000, expense: 45000 },
    { month: "Jul", revenue: 68000, expense: 48000 },
    { month: "Aug", revenue: 55000, expense: 41000 },
    { month: "Sep", revenue: 59000, expense: 43000 },
    { month: "Oct", revenue: 63000, expense: 46000 },
  ]

  const payrollData = [
    { name: "Salaries", value: 65, color: "#f97316" },
    { name: "Deductions & Bonuses", value: 25, color: "#64748b" },
    { name: "Pending Approvals", value: 10, color: "#ef4444" },
  ]

  const invoiceData = [
    { type: "Completed", amount: 72130, count: 45, color: "text-green-500", icon: TrendingUp },
    { type: "Pending", amount: 3400, count: 8, color: "text-yellow-500", icon: AlertCircle },
    { type: "Overdue", amount: 1560, count: 3, color: "text-red-500", icon: TrendingDown },
  ]

  const notifications = [
    {
      title: "Staff Payroll Processing",
      subtitle: "Monthly payroll ready for approval",
      time: "2h ago",
      type: "info",
    },
    {
      title: "Guest Services Revenue",
      subtitle: "Daily revenue report available",
      time: "2h ago",
      type: "warning",
    },
    {
      title: "Tax Compliance Alert",
      subtitle: "Quarterly filing due soon",
      time: "2h ago",
      type: "error",
    },
  ]

  return (
    <DashboardLayout title="Accountant Dashboard">
      <div className="space-y-6">
        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Revenue</p>
                  <p className="text-white text-2xl font-bold">$547,200</p>
                  <p className="text-green-500 text-sm flex items-center mt-1">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +12.5% from last month
                  </p>
                </div>
                <div className="bg-orange-500 p-3 rounded-lg">
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Expenses</p>
                  <p className="text-white text-2xl font-bold">$389,000</p>
                  <p className="text-red-500 text-sm flex items-center mt-1">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +8.2% from last month
                  </p>
                </div>
                <div className="bg-red-500 p-3 rounded-lg">
                  <Receipt className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Net Profit</p>
                  <p className="text-white text-2xl font-bold">$158,200</p>
                  <p className="text-green-500 text-sm flex items-center mt-1">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +18.7% from last month
                  </p>
                </div>
                <div className="bg-green-500 p-3 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Active Staff</p>
                  <p className="text-white text-2xl font-bold">47</p>
                  <p className="text-blue-500 text-sm flex items-center mt-1">
                    <Users className="h-4 w-4 mr-1" />3 new hires this month
                  </p>
                </div>
                <div className="bg-blue-500 p-3 rounded-lg">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Financial Records */}
          <Card className="bg-slate-800 border-slate-700 lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-white">Financial Records</CardTitle>
              <Tabs defaultValue="revenue" className="w-full">
                <TabsList className="bg-slate-700">
                  <TabsTrigger value="revenue" className="data-[state=active]:bg-orange-500">
                    Revenue
                  </TabsTrigger>
                  <TabsTrigger value="expense" className="data-[state=active]:bg-orange-500">
                    Expense
                  </TabsTrigger>
                  <TabsTrigger value="profit" className="data-[state=active]:bg-orange-500">
                    Profit
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="revenue" className="mt-4">
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="month" stroke="#9ca3af" />
                        <YAxis stroke="#9ca3af" />
                        <Bar dataKey="revenue" fill="#f97316" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </TabsContent>
                <TabsContent value="expense" className="mt-4">
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="month" stroke="#9ca3af" />
                        <YAxis stroke="#9ca3af" />
                        <Bar dataKey="expense" fill="#ef4444" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </TabsContent>
                <TabsContent value="profit" className="mt-4">
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={revenueData.map((item) => ({ ...item, profit: item.revenue - item.expense }))}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="month" stroke="#9ca3af" />
                        <YAxis stroke="#9ca3af" />
                        <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={3} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </TabsContent>
              </Tabs>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">January</span>
                    <span className="text-white">$45,200</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">February</span>
                    <span className="text-white">$54,200</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">March</span>
                    <span className="text-white">$48,000</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-slate-600 text-slate-300 bg-transparent hover:bg-slate-700"
                  >
                    Export Data
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-slate-600 text-slate-300 bg-transparent hover:bg-slate-700"
                  >
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payroll */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Payroll Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="h-32">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={payrollData}
                        cx="50%"
                        cy="50%"
                        innerRadius={30}
                        outerRadius={60}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {payrollData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Salaries</span>
                    <span className="text-white font-medium">65%</span>
                  </div>
                  <Progress value={65} className="h-2" />

                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Deductions & Bonuses</span>
                    <span className="text-white font-medium">25%</span>
                  </div>
                  <Progress value={25} className="h-2" />

                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Pending Approvals</span>
                    <span className="text-white font-medium">10%</span>
                  </div>
                  <Progress value={10} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Invoices & Payments */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Invoices & Payments</CardTitle>
              <Tabs defaultValue="guest" className="w-full">
                <TabsList className="bg-slate-700">
                  <TabsTrigger value="guest" className="data-[state=active]:bg-orange-500">
                    Guest
                  </TabsTrigger>
                  <TabsTrigger value="vendor" className="data-[state=active]:bg-orange-500">
                    Vendor
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {invoiceData.map((item, index) => {
                  const IconComponent = item.icon
                  return (
                    <div
                      key={index}
                      className="flex justify-between items-center p-3 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <IconComponent className={`h-5 w-5 ${item.color}`} />
                        <div>
                          <p className="text-white font-medium">{item.type}</p>
                          <p className="text-slate-400 text-sm">{item.count} invoices</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${item.color}`}>${item.amount.toLocaleString()}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Recent Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {notifications.map((notification, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 p-3 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors cursor-pointer"
                  >
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        notification.type === "info"
                          ? "bg-blue-500"
                          : notification.type === "warning"
                            ? "bg-yellow-500"
                            : "bg-red-500"
                      }`}
                    />
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium">{notification.title}</p>
                      <p className="text-slate-400 text-xs">{notification.subtitle}</p>
                    </div>
                    <span className="text-slate-500 text-xs">{notification.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tax & Compliance */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Tax & Compliance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-slate-700 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-400">Quarterly Tax Report</span>
                    <span className="text-green-500 text-sm">Ready</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-slate-600 text-slate-300 hover:bg-slate-600 bg-transparent"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Report
                  </Button>
                </div>

                <div className="p-4 bg-slate-700 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-400">Annual Filing</span>
                    <span className="text-yellow-500 text-sm">Due in 15 days</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-slate-600 text-slate-300 hover:bg-slate-600 bg-transparent"
                  >
                    Prepare Filing
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
