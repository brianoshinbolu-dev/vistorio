"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar } from "recharts"
import { Brain, TrendingUp, Download, RefreshCw, Zap, Target } from "lucide-react"

export function AIPricingDashboard() {
  const [selectedTimeframe, setSelectedTimeframe] = useState("7d")
  const [isOptimizing, setIsOptimizing] = useState(false)

  const pricingTrends = [
    { date: "Jan 15", suggested: 89, current: 85, occupancy: 75, demand: 68 },
    { date: "Jan 16", suggested: 92, current: 85, occupancy: 78, demand: 72 },
    { date: "Jan 17", suggested: 95, current: 90, occupancy: 82, demand: 78 },
    { date: "Jan 18", suggested: 98, current: 90, occupancy: 85, demand: 82 },
    { date: "Jan 19", suggested: 102, current: 95, occupancy: 88, demand: 85 },
    { date: "Jan 20", suggested: 105, current: 95, occupancy: 90, demand: 88 },
    { date: "Jan 21", suggested: 108, current: 100, occupancy: 92, demand: 90 },
  ]

  const roomTypeOptimization = [
    { type: "Standard", current: 85, suggested: 89, potential: "+4.7%", rooms: 45 },
    { type: "Deluxe", current: 120, suggested: 128, potential: "+6.7%", rooms: 25 },
    { type: "VIP Suite", current: 200, suggested: 215, potential: "+7.5%", rooms: 10 },
    { type: "Executive", current: 150, suggested: 158, potential: "+5.3%", rooms: 20 },
  ]

  const demandFactors = [
    { factor: "Local Events", impact: 85, color: "#f97316" },
    { factor: "Weather", impact: 65, color: "#3b82f6" },
    { factor: "Seasonality", impact: 78, color: "#10b981" },
    { factor: "Competition", impact: 72, color: "#ef4444" },
    { factor: "Historical Data", impact: 90, color: "#8b5cf6" },
  ]

  const revenueProjection = [
    { month: "Current", actual: 125000, projected: 125000 },
    { month: "Next Month", actual: 0, projected: 142000 },
    { month: "Month 2", actual: 0, projected: 158000 },
    { month: "Month 3", actual: 0, projected: 165000 },
    { month: "Month 4", actual: 0, projected: 172000 },
    { month: "Month 5", actual: 0, projected: 168000 },
  ]

  const aiInsights = [
    {
      title: "Peak Demand Detected",
      description: "Weekend rates should increase by 15% based on local event patterns",
      impact: "+$12,500 potential revenue",
      confidence: 92,
      type: "opportunity",
    },
    {
      title: "Competitor Analysis",
      description: "Similar hotels increased rates by 8% - opportunity to follow",
      impact: "+$8,200 potential revenue",
      confidence: 87,
      type: "market",
    },
    {
      title: "Seasonal Adjustment",
      description: "Spring season approaching - gradual rate increase recommended",
      impact: "+$15,300 potential revenue",
      confidence: 94,
      type: "seasonal",
    },
  ]

  const handleOptimizePricing = () => {
    setIsOptimizing(true)
    setTimeout(() => {
      setIsOptimizing(false)
    }, 3000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">AI Pricing & Forecasting</h2>
            <p className="text-slate-400">Intelligent revenue optimization powered by machine learning</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
            <SelectTrigger className="w-32 bg-slate-800 border-slate-700 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-800 border-slate-700">
              <SelectItem value="7d">7 Days</SelectItem>
              <SelectItem value="30d">30 Days</SelectItem>
              <SelectItem value="90d">90 Days</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={handleOptimizePricing} disabled={isOptimizing} className="bg-orange-500 hover:bg-orange-600">
            {isOptimizing ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Optimizing...
              </>
            ) : (
              <>
                <Zap className="h-4 w-4 mr-2" />
                Optimize Pricing
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Current ADR</p>
                <p className="text-3xl font-bold text-white">$89</p>
              </div>
              <div className="text-green-500 flex items-center">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span className="text-sm">+5.2%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">AI Suggested</p>
                <p className="text-3xl font-bold text-orange-500">$108</p>
              </div>
              <div className="text-green-500 flex items-center">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span className="text-sm">+21.3%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Revenue Impact</p>
                <p className="text-3xl font-bold text-green-500">+$36K</p>
              </div>
              <div className="text-green-500 flex items-center">
                <Target className="h-4 w-4 mr-1" />
                <span className="text-sm">Monthly</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Confidence</p>
                <p className="text-3xl font-bold text-blue-500">94%</p>
              </div>
              <div className="text-blue-500 flex items-center">
                <Brain className="h-4 w-4 mr-1" />
                <span className="text-sm">AI Score</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="pricing" className="w-full">
        <TabsList className="bg-slate-800 border-slate-700">
          <TabsTrigger value="pricing" className="data-[state=active]:bg-orange-500">
            Dynamic Pricing
          </TabsTrigger>
          <TabsTrigger value="forecasting" className="data-[state=active]:bg-orange-500">
            Revenue Forecasting
          </TabsTrigger>
          <TabsTrigger value="insights" className="data-[state=active]:bg-orange-500">
            AI Insights
          </TabsTrigger>
          <TabsTrigger value="reports" className="data-[state=active]:bg-orange-500">
            Reports
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pricing" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pricing Trends */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Pricing Optimization Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={pricingTrends}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} />
                      <YAxis stroke="#9ca3af" fontSize={12} />
                      <Line
                        type="monotone"
                        dataKey="current"
                        stroke="#64748b"
                        strokeWidth={2}
                        name="Current Price"
                        strokeDasharray="5 5"
                      />
                      <Line type="monotone" dataKey="suggested" stroke="#f97316" strokeWidth={3} name="AI Suggested" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex items-center justify-center space-x-6 mt-4">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-slate-500 rounded mr-2"></div>
                    <span className="text-slate-400 text-sm">Current Price</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-orange-500 rounded mr-2"></div>
                    <span className="text-slate-400 text-sm">AI Suggested</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Room Type Optimization */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Room Type Optimization</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {roomTypeOptimization.map((room, index) => (
                    <div key={index} className="p-4 bg-slate-700 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white font-medium">{room.type}</span>
                        <Badge className="bg-green-500 hover:bg-green-600">{room.potential}</Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex space-x-4">
                          <span className="text-slate-400">Current: ${room.current}</span>
                          <span className="text-orange-500">Suggested: ${room.suggested}</span>
                        </div>
                        <span className="text-slate-400">{room.rooms} rooms</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Demand Factors */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Demand Factors Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {demandFactors.map((factor, index) => (
                  <div key={index} className="text-center">
                    <div className="relative w-20 h-20 mx-auto mb-2">
                      <div className="w-20 h-20 rounded-full border-4 border-slate-700 relative">
                        <div
                          className="absolute inset-0 rounded-full border-4"
                          style={{
                            borderColor: factor.color,
                            clipPath: `polygon(50% 50%, 50% 0%, ${50 + (factor.impact / 100) * 50}% 0%, ${50 + (factor.impact / 100) * 50}% 100%, 50% 100%)`,
                          }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-sm font-bold text-white">{factor.impact}%</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-slate-400 text-sm">{factor.factor}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="forecasting" className="space-y-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Revenue Projection (6 Months)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueProjection}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                    <YAxis stroke="#9ca3af" fontSize={12} />
                    <Bar dataKey="actual" fill="#64748b" name="Actual" />
                    <Bar dataKey="projected" fill="#f97316" name="AI Projected" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="text-center p-4 bg-slate-700 rounded-lg">
                  <p className="text-2xl font-bold text-green-500">+28%</p>
                  <p className="text-slate-400 text-sm">Projected Growth</p>
                </div>
                <div className="text-center p-4 bg-slate-700 rounded-lg">
                  <p className="text-2xl font-bold text-orange-500">$172K</p>
                  <p className="text-slate-400 text-sm">Peak Month</p>
                </div>
                <div className="text-center p-4 bg-slate-700 rounded-lg">
                  <p className="text-2xl font-bold text-blue-500">$156K</p>
                  <p className="text-slate-400 text-sm">Average Monthly</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {aiInsights.map((insight, index) => (
              <Card key={index} className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            insight.type === "opportunity"
                              ? "bg-green-500"
                              : insight.type === "market"
                                ? "bg-blue-500"
                                : "bg-orange-500"
                          }`}
                        />
                        <h3 className="text-white font-semibold">{insight.title}</h3>
                        <Badge variant="secondary" className="bg-slate-700 text-slate-300">
                          {insight.confidence}% confidence
                        </Badge>
                      </div>
                      <p className="text-slate-400 mb-2">{insight.description}</p>
                      <p className="text-green-500 font-medium">{insight.impact}</p>
                    </div>
                    <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                      Apply
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white text-lg">Pricing Performance Report</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400 text-sm mb-4">
                  Comprehensive analysis of pricing strategies and their impact on revenue
                </p>
                <Button className="w-full bg-orange-500 hover:bg-orange-600">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white text-lg">Demand Forecast Report</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400 text-sm mb-4">
                  AI-powered demand predictions and market analysis for strategic planning
                </p>
                <Button className="w-full bg-orange-500 hover:bg-orange-600">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white text-lg">Competitive Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400 text-sm mb-4">
                  Market positioning and competitor pricing intelligence report
                </p>
                <Button className="w-full bg-orange-500 hover:bg-orange-600">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
