import { DashboardLayout } from "@/components/dashboard-layout"
import { AIPricingDashboard } from "@/components/ai-pricing-dashboard"

export default function AIPricingPage() {
  return (
    <DashboardLayout title="AI Pricing & Forecasting">
      <AIPricingDashboard />
    </DashboardLayout>
  )
}
