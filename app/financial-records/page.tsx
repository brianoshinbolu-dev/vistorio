"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { DollarSign, TrendingUp, TrendingDown, FileText } from "lucide-react"

export default function FinancialRecordsPage() {
  const revenueData = [
    { month: "Jan", revenue: 45200, expense: 32100 },
    { month: "Feb", revenue: 54200, expense: 38900 },
    { month: "Mar", revenue: 48900, expense: 35200 },
    { month: "Apr", revenue: 52100, expense: 37800 },
    { month: "May", revenue: 58300, expense: 41200 },
    { month: "Jun", revenue: 61200, expense: 43500 },
  ]

  const transactions = [
    { id: "TXN001", date: "2025-01-15", description: "Room Revenue", amount: 2340, type: "Revenue" },
    { id: "TXN002", date: "2025-01-15", description: "Staff Salaries", amount: -8500, type: "Expense" },
    { id: "TXN003", date: "2025-01-14", description: "Restaurant Revenue", amount: 1250, type: "Revenue" },
    { id: "TXN004", date: "2025-01-14", description: "Utilities", amount: -450, type: "Expense" },
    { id: "TXN005", date: "2025-01-13", description: "Laundry Services", amount: 890, type: "Revenue" },
  ]

  const totalRevenue = revenueData.reduce((sum, item) => sum + item.revenue, 0)
  const totalExpense = revenueData.reduce((sum, item) => sum + item.expense, 0)
  const netProfit = totalRevenue - totalExpense

  return (
    <DashboardLayout title="Financial Records">
      <div className="space-y-6">
        {/* Financial Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Revenue</p>
                  <p className="text-3xl font-bold text-white">${totalRevenue.toLocaleString()}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Expenses</p>
                  <p className="text-3xl font-bold text-white">${totalExpense.toLocaleString()}</p>
                </div>
                <TrendingDown className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Net Profit</p>
                  <p className="text-3xl font-bold text-white">${netProfit.toLocaleString()}</p>
                </div>
                <DollarSign className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Profit Margin</p>
                  <p className="text-3xl font-bold text-white">{Math.round((netProfit / totalRevenue) * 100)}%</p>
                </div>
                <FileText className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="overview" className="data-[state=active]:bg-orange-500">
              Overview
            </TabsTrigger>
            <TabsTrigger value="transactions" className="data-[state=active]:bg-orange-500">
              Transactions
            </TabsTrigger>
            <TabsTrigger value="reports" className="data-[state=active]:bg-orange-500">
              Reports
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Revenue vs Expenses</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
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
                    <Bar dataKey="revenue" fill="#10B981" name="Revenue" />
                    <Bar dataKey="expense" fill="#EF4444" name="Expenses" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white">Recent Transactions</CardTitle>
                <Button className="bg-orange-500 hover:bg-orange-600">Add Transaction</Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-5 gap-4 text-slate-400 text-sm font-medium pb-2 border-b border-slate-700">
                    <span>Transaction ID</span>
                    <span>Date</span>
                    <span>Description</span>
                    <span>Amount</span>
                    <span>Type</span>
                  </div>
                  {transactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="grid grid-cols-5 gap-4 py-3 text-sm border-b border-slate-700/50"
                    >
                      <span className="text-white font-medium">{transaction.id}</span>
                      <span className="text-slate-300">{transaction.date}</span>
                      <span className="text-slate-300">{transaction.description}</span>
                      <span className={`font-medium ${transaction.amount > 0 ? "text-green-500" : "text-red-500"}`}>
                        ${Math.abs(transaction.amount).toLocaleString()}
                      </span>
                      <Badge
                        variant={transaction.type === "Revenue" ? "default" : "destructive"}
                        className={
                          transaction.type === "Revenue"
                            ? "bg-green-500 hover:bg-green-600"
                            : "bg-red-500 hover:bg-red-600"
                        }
                      >
                        {transaction.type}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <Button className="w-full h-32 bg-slate-700 hover:bg-slate-600 border-2 border-dashed border-slate-600 flex flex-col items-center justify-center">
                    <FileText className="h-8 w-8 mb-2 text-slate-400" />
                    <span className="text-slate-300">Monthly P&L</span>
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <Button className="w-full h-32 bg-slate-700 hover:bg-slate-600 border-2 border-dashed border-slate-600 flex flex-col items-center justify-center">
                    <TrendingUp className="h-8 w-8 mb-2 text-slate-400" />
                    <span className="text-slate-300">Cash Flow</span>
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <Button className="w-full h-32 bg-slate-700 hover:bg-slate-600 border-2 border-dashed border-slate-600 flex flex-col items-center justify-center">
                    <DollarSign className="h-8 w-8 mb-2 text-slate-400" />
                    <span className="text-slate-300">Balance Sheet</span>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
