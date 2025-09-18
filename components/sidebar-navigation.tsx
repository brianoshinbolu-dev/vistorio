"use client"

import { useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  LayoutDashboard,
  Calendar,
  Bed,
  DollarSign,
  Users,
  Bell,
  FileText,
  BarChart3,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Building,
  CreditCard,
  Receipt,
  Calculator,
  PieChart,
  TrendingUp,
  UserCheck,
  ClipboardList,
  Utensils,
  ShoppingCart,
  Wallet,
} from "lucide-react"

interface SidebarNavigationProps {
  userRole: string
}

export function SidebarNavigation({ userRole }: SidebarNavigationProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  const getMenuItems = () => {
    const baseItems = [
      {
        icon: LayoutDashboard,
        label: "Dashboard",
        path: `/${userRole.toLowerCase().replace(" ", "-")}-dashboard`,
        notifications: 0,
      },
      { icon: Bell, label: "Notifications", path: "/notifications", notifications: 3 },
    ]

    switch (userRole.toLowerCase()) {
      case "front desk":
        return [
          ...baseItems,
          { icon: Calendar, label: "Reservations", path: "/reservations", notifications: 2 },
          { icon: Bed, label: "Rooms", path: "/rooms", notifications: 0 },
          { icon: Users, label: "Guests", path: "/guests", notifications: 0 },
          { icon: DollarSign, label: "Rates", path: "/rates", notifications: 0 },
          { icon: UserCheck, label: "Check In/Out", path: "/checkin", notifications: 1 },
          { icon: ClipboardList, label: "Housekeeping", path: "/housekeeping", notifications: 0 },
          { icon: FileText, label: "Reports", path: "/reports", notifications: 0 },
          { icon: Settings, label: "Settings", path: "/settings", notifications: 0 },
          { icon: HelpCircle, label: "Help", path: "/help", notifications: 0 },
        ]

      case "ceo":
        return [
          ...baseItems,
          { icon: BarChart3, label: "Reports", path: "/reports", notifications: 0 },
          { icon: TrendingUp, label: "AI Forecasting & Pricing", path: "/ai-pricing", notifications: 0 },
          { icon: PieChart, label: "Analytics", path: "/analytics", notifications: 0 },
          { icon: Building, label: "Multi-Hotel", path: "/multi-hotel", notifications: 0 },
          { icon: Users, label: "Staff Management", path: "/staff", notifications: 0 },
          { icon: DollarSign, label: "Financial Overview", path: "/financial", notifications: 0 },
          { icon: Settings, label: "Settings", path: "/settings", notifications: 0 },
          { icon: HelpCircle, label: "Help", path: "/help", notifications: 0 },
        ]

      case "accountant":
        return [
          ...baseItems,
          { icon: FileText, label: "Financial Records", path: "/financial-records", notifications: 0 },
          { icon: Calculator, label: "Payroll", path: "/payroll", notifications: 1 },
          { icon: Receipt, label: "Invoices & Payments", path: "/invoices", notifications: 0 },
          { icon: CreditCard, label: "Tax & Compliance", path: "/tax-compliance", notifications: 0 },
          { icon: Wallet, label: "Expenditures", path: "/expenditures", notifications: 0 },
          { icon: Utensils, label: "Restaurant", path: "/restaurant", notifications: 0 },
          { icon: ShoppingCart, label: "Store", path: "/store", notifications: 0 },
          { icon: Building, label: "Front Desk", path: "/front-desk-view", notifications: 0 },
          { icon: BarChart3, label: "Bar", path: "/bar", notifications: 0 },
          { icon: Settings, label: "Settings", path: "/settings", notifications: 0 },
          { icon: HelpCircle, label: "Help", path: "/help", notifications: 0 },
        ]

      default:
        return baseItems
    }
  }

  const menuItems = getMenuItems()

  const handleNavigation = (path: string) => {
    router.push(path)
  }

  return (
    <div
      className={`bg-slate-800 border-r border-slate-700 transition-all duration-300 ${isCollapsed ? "w-16" : "w-64"} flex flex-col`}
    >
      {/* Logo and Toggle */}
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center">
              <div className="w-8 h-8 bg-orange-500 rounded mr-2 flex items-center justify-center">
                <span className="text-white font-bold text-lg">V</span>
              </div>
              <span className="text-white text-xl font-bold">Vistorio</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-slate-400 hover:text-white"
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* User Role Badge */}
      {!isCollapsed && (
        <div className="p-4 border-b border-slate-700">
          <Badge className="bg-orange-500 hover:bg-orange-600 text-white">{userRole}</Badge>
        </div>
      )}

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item, index) => {
          const isActive = pathname === item.path
          return (
            <Button
              key={index}
              variant={isActive ? "secondary" : "ghost"}
              className={`w-full justify-start text-left ${
                isActive
                  ? "bg-orange-500 hover:bg-orange-600 text-white"
                  : "text-slate-300 hover:text-white hover:bg-slate-700"
              }`}
              onClick={() => handleNavigation(item.path)}
            >
              <item.icon className={`h-4 w-4 ${isCollapsed ? "" : "mr-3"}`} />
              {!isCollapsed && (
                <>
                  <span className="flex-1">{item.label}</span>
                  {item.notifications > 0 && (
                    <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                      {item.notifications}
                    </Badge>
                  )}
                </>
              )}
            </Button>
          )
        })}
      </nav>
    </div>
  )
}
