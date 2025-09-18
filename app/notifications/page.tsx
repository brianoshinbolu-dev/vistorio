"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, AlertTriangle, Info, CheckCircle, X } from "lucide-react"

export default function NotificationsPage() {
  const notifications = [
    {
      id: 1,
      type: "alert",
      title: "Room 205 Maintenance Required",
      message: "Air conditioning unit needs immediate attention",
      time: "5 minutes ago",
      read: false,
    },
    {
      id: 2,
      type: "info",
      title: "New Reservation",
      message: "John Smith booked room 301 for tonight",
      time: "15 minutes ago",
      read: false,
    },
    {
      id: 3,
      type: "success",
      title: "Payment Received",
      message: "Payment of $450 received for reservation #RES001",
      time: "1 hour ago",
      read: true,
    },
    {
      id: 4,
      type: "alert",
      title: "Late Check-out",
      message: "Guest in room 112 has exceeded check-out time",
      time: "2 hours ago",
      read: false,
    },
    {
      id: 5,
      type: "info",
      title: "Housekeeping Complete",
      message: "Room 203 has been cleaned and is ready for guests",
      time: "3 hours ago",
      read: true,
    },
  ]

  const getIcon = (type: string) => {
    switch (type) {
      case "alert":
        return <AlertTriangle className="h-5 w-5 text-red-500" />
      case "info":
        return <Info className="h-5 w-5 text-blue-500" />
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      default:
        return <Bell className="h-5 w-5 text-slate-400" />
    }
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <DashboardLayout title="Notifications">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-white">All Notifications</h2>
            <Badge className="bg-orange-500 hover:bg-orange-600">{unreadCount} Unread</Badge>
          </div>
          <Button variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
            Mark All as Read
          </Button>
        </div>

        {/* Notifications List */}
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-0">
            <div className="divide-y divide-slate-700">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-6 hover:bg-slate-700/50 transition-colors ${
                    !notification.read ? "bg-slate-700/20" : ""
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      {getIcon(notification.type)}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-white font-medium">{notification.title}</h3>
                          {!notification.read && <div className="w-2 h-2 bg-orange-500 rounded-full"></div>}
                        </div>
                        <p className="text-slate-300 text-sm mb-2">{notification.message}</p>
                        <p className="text-slate-400 text-xs">{notification.time}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
