"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Users, DollarSign, Calendar, AlertTriangle } from "lucide-react"

export default function PayrollPage() {
  const payrollData = [
    { name: "Maria Santos", role: "Housekeeping Manager", salary: 3500, bonus: 200, deductions: 150, status: "Paid" },
    { name: "John Doe", role: "Front Desk Agent", salary: 2800, bonus: 150, deductions: 120, status: "Pending" },
    { name: "Lisa Johnson", role: "Housekeeper", salary: 2200, bonus: 100, deductions: 90, status: "Paid" },
    { name: "Mike Wilson", role: "Maintenance", salary: 2600, bonus: 120, deductions: 110, status: "Paid" },
    { name: "Sarah Brown", role: "Accountant", salary: 4200, bonus: 300, deductions: 180, status: "Pending" },
  ]

  const totalSalaries = payrollData.reduce((sum, emp) => sum + emp.salary, 0)
  const totalBonuses = payrollData.reduce((sum, emp) => sum + emp.bonus, 0)
  const totalDeductions = payrollData.reduce((sum, emp) => sum + emp.deductions, 0)
  const netPayroll = totalSalaries + totalBonuses - totalDeductions

  return (
    <DashboardLayout title="Payroll Management">
      <div className="space-y-6">
        {/* Payroll Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Employees</p>
                  <p className="text-3xl font-bold text-white">{payrollData.length}</p>
                </div>
                <Users className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Salaries</p>
                  <p className="text-3xl font-bold text-white">${totalSalaries.toLocaleString()}</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Net Payroll</p>
                  <p className="text-3xl font-bold text-white">${netPayroll.toLocaleString()}</p>
                </div>
                <Calendar className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Pending Approvals</p>
                  <p className="text-3xl font-bold text-white">
                    {payrollData.filter((emp) => emp.status === "Pending").length}
                  </p>
                </div>
                <AlertTriangle className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payroll Overview Card */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-white">Payroll Overview</CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                Export
              </Button>
              <Button className="bg-orange-500 hover:bg-orange-600">Process Payroll</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="p-4 bg-slate-700 rounded-lg">
                <p className="text-slate-400 text-sm">Salaries</p>
                <p className="text-2xl font-bold text-white">${totalSalaries.toLocaleString()}</p>
                <Progress value={75} className="mt-2" />
              </div>
              <div className="p-4 bg-slate-700 rounded-lg">
                <p className="text-slate-400 text-sm">Bonuses</p>
                <p className="text-2xl font-bold text-white">${totalBonuses.toLocaleString()}</p>
                <Progress value={60} className="mt-2" />
              </div>
              <div className="p-4 bg-slate-700 rounded-lg">
                <p className="text-slate-400 text-sm">Deductions</p>
                <p className="text-2xl font-bold text-white">${totalDeductions.toLocaleString()}</p>
                <Progress value={40} className="mt-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Employee Payroll Details */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Employee Payroll Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-7 gap-4 text-slate-400 text-sm font-medium pb-2 border-b border-slate-700">
                <span>Employee</span>
                <span>Role</span>
                <span>Salary</span>
                <span>Bonuses</span>
                <span>Deductions</span>
                <span>Net Pay</span>
                <span>Status</span>
              </div>
              {payrollData.map((employee, index) => {
                const netPay = employee.salary + employee.bonus - employee.deductions
                return (
                  <div key={index} className="grid grid-cols-7 gap-4 py-3 text-sm border-b border-slate-700/50">
                    <span className="text-white font-medium">{employee.name}</span>
                    <span className="text-slate-300">{employee.role}</span>
                    <span className="text-slate-300">${employee.salary.toLocaleString()}</span>
                    <span className="text-green-500">${employee.bonus}</span>
                    <span className="text-red-500">${employee.deductions}</span>
                    <span className="text-white font-medium">${netPay.toLocaleString()}</span>
                    <Badge
                      variant={employee.status === "Paid" ? "default" : "secondary"}
                      className={
                        employee.status === "Paid" ? "bg-green-500 hover:bg-green-600" : "bg-yellow-500 text-black"
                      }
                    >
                      {employee.status}
                    </Badge>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
