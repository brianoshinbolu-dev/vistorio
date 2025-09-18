"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { useRouter } from "next/navigation"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate authentication
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Store user data in localStorage for demo purposes
    localStorage.setItem("user", JSON.stringify({ email, role }))

    // Redirect based on role to the unified dashboard
    switch (role) {
      case "CEO":
        router.push("/dashboard")
        break
      case "Accountant":
        router.push("/dashboard")
        break
      case "Front Desk":
        router.push("/dashboard")
        break
      case "AI Manager":
        router.push("/ai-pricing")
        break
      default:
        router.push("/dashboard")
    }

    setIsLoading(false)
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardContent className="pt-8 pb-6">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-2">
            <div className="w-8 h-8 bg-orange-500 rounded mr-2 flex items-center justify-center">
              <span className="text-white font-bold text-lg">V</span>
            </div>
            <h1 className="text-3xl font-bold text-white">Vistorio</h1>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <Input
              type="email"
              placeholder="Email / Username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
              required
            />
          </div>

          <div>
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
              required
            />
          </div>

          <div>
            <label className="text-slate-300 text-sm mb-2 block">Role</label>
            <Select value={role} onValueChange={setRole} required>
              <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="CEO" className="text-white hover:bg-slate-600">
                  CEO
                </SelectItem>
                <SelectItem value="Accountant" className="text-white hover:bg-slate-600">
                  Accountant
                </SelectItem>
                <SelectItem value="Front Desk" className="text-white hover:bg-slate-600">
                  Front Desk
                </SelectItem>
                <SelectItem value="AI Manager" className="text-white hover:bg-slate-600">
                  AI Manager
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-3"
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Login"}
          </Button>
        </form>
      </CardContent>

      <CardFooter className="flex flex-col items-center space-y-4 pb-8">
        <button className="text-slate-400 hover:text-white text-sm">Forgot Password?</button>

        <p className="text-slate-500 text-xs text-center">© 2025 Vistorio Software - Ciat Africa Technology</p>
      </CardFooter>
    </Card>
  )
}
