"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { GuestManagement } from "@/components/guest-management"

export default function GuestsPage() {
  return (
    <DashboardLayout title="Guest Management">
      <GuestManagement />
    </DashboardLayout>
  )
}
