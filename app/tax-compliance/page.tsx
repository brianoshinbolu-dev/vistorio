"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, AlertTriangle, CheckCircle } from "lucide-react"

export default function TaxCompliancePage() {
  const taxReports = [
    { name: "VAT Return Q4 2024", dueDate: "2025-01-31", status: "Ready", type: "VAT" },
    { name: "Income Tax 2024", dueDate: "2025-03-31", status: "In Progress", type: "Income Tax" },
    { name: "Payroll Tax January", dueDate: "2025-02-15", status: "Pending", type: "Payroll" },
    { name: "Property Tax 2025", dueDate: "2025-04-30", status: "Not Started", type: "Property" },
  ]

  const complianceItems = [
    { item: "Business Registration", status: "Compliant", expiry: "2025-12-31" },
    { item: "Tax Identification Number", status: "Compliant", expiry: "N/A" },
    { item: "VAT Registration", status: "Compliant", expiry: "2026-06-30" },
    { item: "Fire Safety Certificate", status: "Expiring Soon", expiry: "2025-02-28" },
    { item: "Health Permit", status: "Compliant", expiry: "2025-08-15" },
  ]

  return (
    <DashboardLayout title="Tax & Compliance">
      <div className="space-y-6">
        {/* Compliance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Reports</p>
                  <p className="text-3xl font-bold text-white">{taxReports.length}</p>
                </div>
                <FileText className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Ready to File</p>
                  <p className="text-3xl font-bold text-white">
                    {taxReports.filter((r) => r.status === "Ready").length}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Pending</p>
                  <p className="text-3xl font-bold text-white">
                    {taxReports.filter((r) => r.status === "Pending" || r.status === "In Progress").length}
                  </p>
                </div>
                <AlertTriangle className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Compliance Score</p>
                  <p className="text-3xl font-bold text-white">92%</p>
                </div>
                <div className="w-8 h-8 bg-purple-500/20 rounded flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-purple-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tax Reports */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-white">Tax Reports</CardTitle>
            <Button className="bg-orange-500 hover:bg-orange-600">Generate Report</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-5 gap-4 text-slate-400 text-sm font-medium pb-2 border-b border-slate-700">
                <span>Report Name</span>
                <span>Type</span>
                <span>Due Date</span>
                <span>Status</span>
                <span>Actions</span>
              </div>
              {taxReports.map((report, index) => (
                <div key={index} className="grid grid-cols-5 gap-4 py-3 text-sm border-b border-slate-700/50">
                  <span className="text-white font-medium">{report.name}</span>
                  <span className="text-slate-300">{report.type}</span>
                  <span className="text-slate-300">{report.dueDate}</span>
                  <Badge
                    variant={
                      report.status === "Ready"
                        ? "default"
                        : report.status === "In Progress"
                          ? "secondary"
                          : report.status === "Pending"
                            ? "outline"
                            : "destructive"
                    }
                    className={
                      report.status === "Ready"
                        ? "bg-green-500 hover:bg-green-600"
                        : report.status === "In Progress"
                          ? "bg-blue-500 hover:bg-blue-600"
                          : report.status === "Pending"
                            ? "bg-yellow-500 hover:bg-yellow-600 text-black"
                            : "bg-gray-500 hover:bg-gray-600"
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

        {/* Compliance Status */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Compliance Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-4 gap-4 text-slate-400 text-sm font-medium pb-2 border-b border-slate-700">
                <span>Compliance Item</span>
                <span>Status</span>
                <span>Expiry Date</span>
                <span>Actions</span>
              </div>
              {complianceItems.map((item, index) => (
                <div key={index} className="grid grid-cols-4 gap-4 py-3 text-sm border-b border-slate-700/50">
                  <span className="text-white font-medium">{item.item}</span>
                  <Badge
                    variant={
                      item.status === "Compliant"
                        ? "default"
                        : item.status === "Expiring Soon"
                          ? "destructive"
                          : "secondary"
                    }
                    className={
                      item.status === "Compliant"
                        ? "bg-green-500 hover:bg-green-600"
                        : item.status === "Expiring Soon"
                          ? "bg-red-500 hover:bg-red-600"
                          : "bg-yellow-500 text-black"
                    }
                  >
                    {item.status}
                  </Badge>
                  <span className="text-slate-300">{item.expiry}</span>
                  <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                    View
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
