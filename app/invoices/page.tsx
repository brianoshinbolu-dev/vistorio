"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Receipt, Search, Plus, Download, Eye } from "lucide-react"

export default function InvoicesPage() {
  const guestInvoices = [
    { id: "INV001", guest: "Mike Jallis", room: "301", amount: 450, status: "Paid", date: "2025-01-15" },
    { id: "INV002", guest: "Sarah Johnson", room: "205", amount: 320, status: "Pending", date: "2025-01-14" },
    { id: "INV003", guest: "David Wilson", room: "102", amount: 280, status: "Overdue", date: "2025-01-10" },
  ]

  const vendorPayments = [
    { id: "PAY001", vendor: "Laundry Services Co", amount: 1200, status: "Paid", date: "2025-01-15" },
    { id: "PAY002", vendor: "Food Suppliers Ltd", amount: 2800, status: "Pending", date: "2025-01-14" },
    { id: "PAY003", vendor: "Maintenance Corp", amount: 850, status: "Paid", date: "2025-01-13" },
  ]

  const totalPaid = guestInvoices.filter((inv) => inv.status === "Paid").reduce((sum, inv) => sum + inv.amount, 0)
  const totalPending = guestInvoices.filter((inv) => inv.status === "Pending").reduce((sum, inv) => sum + inv.amount, 0)
  const totalOverdue = guestInvoices.filter((inv) => inv.status === "Overdue").reduce((sum, inv) => sum + inv.amount, 0)

  return (
    <DashboardLayout title="Invoices & Payments">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <Input placeholder="Search invoices..." className="pl-10 bg-slate-800 border-slate-700 text-white" />
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600">
            <Plus className="h-4 w-4 mr-2" />
            Create Invoice
          </Button>
        </div>

        {/* Invoice Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Invoices</p>
                  <p className="text-3xl font-bold text-white">{guestInvoices.length}</p>
                </div>
                <Receipt className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Paid</p>
                  <p className="text-3xl font-bold text-white">${totalPaid.toLocaleString()}</p>
                </div>
                <div className="w-8 h-8 bg-green-500/20 rounded flex items-center justify-center">
                  <Receipt className="h-5 w-5 text-green-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Pending</p>
                  <p className="text-3xl font-bold text-white">${totalPending.toLocaleString()}</p>
                </div>
                <div className="w-8 h-8 bg-yellow-500/20 rounded flex items-center justify-center">
                  <Receipt className="h-5 w-5 text-yellow-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Overdue</p>
                  <p className="text-3xl font-bold text-white">${totalOverdue.toLocaleString()}</p>
                </div>
                <div className="w-8 h-8 bg-red-500/20 rounded flex items-center justify-center">
                  <Receipt className="h-5 w-5 text-red-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="guest" className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="guest" className="data-[state=active]:bg-orange-500">
              Guest Invoices
            </TabsTrigger>
            <TabsTrigger value="vendor" className="data-[state=active]:bg-orange-500">
              Vendor Payments
            </TabsTrigger>
          </TabsList>

          <TabsContent value="guest">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Guest Invoices</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-6 gap-4 text-slate-400 text-sm font-medium pb-2 border-b border-slate-700">
                    <span>Invoice ID</span>
                    <span>Guest</span>
                    <span>Room</span>
                    <span>Amount</span>
                    <span>Status</span>
                    <span>Actions</span>
                  </div>
                  {guestInvoices.map((invoice) => (
                    <div key={invoice.id} className="grid grid-cols-6 gap-4 py-3 text-sm border-b border-slate-700/50">
                      <span className="text-white font-medium">{invoice.id}</span>
                      <span className="text-slate-300">{invoice.guest}</span>
                      <span className="text-slate-300">#{invoice.room}</span>
                      <span className="text-white font-medium">${invoice.amount}</span>
                      <Badge
                        variant={
                          invoice.status === "Paid"
                            ? "default"
                            : invoice.status === "Pending"
                              ? "secondary"
                              : "destructive"
                        }
                        className={
                          invoice.status === "Paid"
                            ? "bg-green-500 hover:bg-green-600"
                            : invoice.status === "Pending"
                              ? "bg-yellow-500 hover:bg-yellow-600 text-black"
                              : "bg-red-500 hover:bg-red-600"
                        }
                      >
                        {invoice.status}
                      </Badge>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                          <Download className="h-3 w-3 mr-1" />
                          PDF
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="vendor">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Vendor Payments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-5 gap-4 text-slate-400 text-sm font-medium pb-2 border-b border-slate-700">
                    <span>Payment ID</span>
                    <span>Vendor</span>
                    <span>Amount</span>
                    <span>Status</span>
                    <span>Actions</span>
                  </div>
                  {vendorPayments.map((payment) => (
                    <div key={payment.id} className="grid grid-cols-5 gap-4 py-3 text-sm border-b border-slate-700/50">
                      <span className="text-white font-medium">{payment.id}</span>
                      <span className="text-slate-300">{payment.vendor}</span>
                      <span className="text-white font-medium">${payment.amount.toLocaleString()}</span>
                      <Badge
                        variant={payment.status === "Paid" ? "default" : "secondary"}
                        className={
                          payment.status === "Paid" ? "bg-green-500 hover:bg-green-600" : "bg-yellow-500 text-black"
                        }
                      >
                        {payment.status}
                      </Badge>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                          <Download className="h-3 w-3 mr-1" />
                          PDF
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
