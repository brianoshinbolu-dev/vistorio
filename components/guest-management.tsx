"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { Search, Plus, Users, CalendarIcon, Phone, Mail, Edit, Trash2, Eye, Filter } from "lucide-react"

export function GuestManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [isAddGuestOpen, setIsAddGuestOpen] = useState(false)
  const [isReservationOpen, setIsReservationOpen] = useState(false)

  const guests = [
    {
      id: 1,
      name: "Mike Jallis",
      email: "mike.jallis@email.com",
      phone: "+1 234 567 8900",
      address: "123 Main St, New York, NY",
      checkIn: "2025-01-15",
      checkOut: "2025-01-18",
      room: "301",
      status: "Checked In",
      totalSpent: 1250,
      visits: 3,
    },
    {
      id: 2,
      name: "Mrs Davies",
      email: "mrs.davies@email.com",
      phone: "+1 234 567 8901",
      address: "456 Oak Ave, Los Angeles, CA",
      checkIn: "2025-01-16",
      checkOut: "2025-01-20",
      room: "112",
      status: "Reserved",
      totalSpent: 890,
      visits: 1,
    },
    {
      id: 3,
      name: "Chief Pius Akinyelure",
      email: "pius.akinyelure@email.com",
      phone: "+1 234 567 8902",
      address: "789 Pine Rd, Chicago, IL",
      checkIn: "2025-01-14",
      checkOut: "2025-01-17",
      room: "409",
      status: "Checked Out",
      totalSpent: 2100,
      visits: 5,
    },
    {
      id: 4,
      name: "Gilbert Chagoury",
      email: "gilbert.chagoury@email.com",
      phone: "+1 234 567 8903",
      address: "321 Elm St, Miami, FL",
      checkIn: "2025-01-17",
      checkOut: "2025-01-21",
      room: "101",
      status: "Reserved",
      totalSpent: 3200,
      visits: 8,
    },
    {
      id: 5,
      name: "Jeffrey Jallis",
      email: "jeffrey.jallis@email.com",
      phone: "+1 234 567 8904",
      address: "654 Maple Dr, Seattle, WA",
      checkIn: "2025-01-18",
      checkOut: "2025-01-22",
      room: "105",
      status: "Pending",
      totalSpent: 750,
      visits: 2,
    },
  ]

  const reservations = [
    {
      id: 1,
      guestName: "Mike Jallis",
      room: "301",
      checkIn: "2025-01-15",
      checkOut: "2025-01-18",
      guests: 2,
      amount: 450,
      status: "Confirmed",
      type: "Standard",
    },
    {
      id: 2,
      guestName: "Mrs Davies",
      room: "112",
      checkIn: "2025-01-16",
      checkOut: "2025-01-20",
      guests: 1,
      amount: 320,
      status: "Pending",
      type: "Deluxe",
    },
    {
      id: 3,
      guestName: "Gilbert Chagoury",
      room: "101",
      checkIn: "2025-01-17",
      checkOut: "2025-01-21",
      guests: 3,
      amount: 800,
      status: "Confirmed",
      type: "VIP Suite",
    },
  ]

  const filteredGuests = guests.filter(
    (guest) =>
      guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guest.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guest.room.includes(searchTerm),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Checked In":
        return "bg-green-500 hover:bg-green-600"
      case "Checked Out":
        return "bg-gray-500 hover:bg-gray-600"
      case "Reserved":
        return "bg-blue-500 hover:bg-blue-600"
      case "Pending":
        return "bg-yellow-500 hover:bg-yellow-600 text-black"
      case "Confirmed":
        return "bg-green-500 hover:bg-green-600"
      default:
        return "bg-gray-500 hover:bg-gray-600"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Guest Management</h2>
        <div className="flex space-x-2">
          <Dialog open={isReservationOpen} onOpenChange={setIsReservationOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-500 hover:bg-blue-600">
                <CalendarIcon className="h-4 w-4 mr-2" />
                New Reservation
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-800 border-slate-700 text-white max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Reservation</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="guest-name">Guest Name</Label>
                  <Input id="guest-name" className="bg-slate-700 border-slate-600" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="room-select">Room</Label>
                  <Select>
                    <SelectTrigger className="bg-slate-700 border-slate-600">
                      <SelectValue placeholder="Select room" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-700 border-slate-600">
                      <SelectItem value="101">Room 101 - VIP</SelectItem>
                      <SelectItem value="201">Room 201 - Deluxe</SelectItem>
                      <SelectItem value="301">Room 301 - Standard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Check-in Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start bg-slate-700 border-slate-600">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-slate-800 border-slate-700">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        initialFocus
                        className="bg-slate-800"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label>Check-out Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start bg-slate-700 border-slate-600">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        Pick a date
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-slate-800 border-slate-700">
                      <Calendar mode="single" initialFocus className="bg-slate-800" />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guests-count">Number of Guests</Label>
                  <Input id="guests-count" type="number" min="1" className="bg-slate-700 border-slate-600" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="amount">Total Amount</Label>
                  <Input id="amount" type="number" placeholder="$0.00" className="bg-slate-700 border-slate-600" />
                </div>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsReservationOpen(false)} className="border-slate-600">
                  Cancel
                </Button>
                <Button className="bg-orange-500 hover:bg-orange-600">Create Reservation</Button>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isAddGuestOpen} onOpenChange={setIsAddGuestOpen}>
            <DialogTrigger asChild>
              <Button className="bg-orange-500 hover:bg-orange-600">
                <Plus className="h-4 w-4 mr-2" />
                Add Guest
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-800 border-slate-700 text-white max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Guest</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" className="bg-slate-700 border-slate-600" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" className="bg-slate-700 border-slate-600" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" className="bg-slate-700 border-slate-600" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="id-number">ID Number</Label>
                  <Input id="id-number" className="bg-slate-700 border-slate-600" />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" className="bg-slate-700 border-slate-600" />
                </div>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsAddGuestOpen(false)} className="border-slate-600">
                  Cancel
                </Button>
                <Button className="bg-orange-500 hover:bg-orange-600">Add Guest</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="guests" className="w-full">
        <TabsList className="bg-slate-800 border-slate-700">
          <TabsTrigger value="guests" className="data-[state=active]:bg-orange-500">
            Guests
          </TabsTrigger>
          <TabsTrigger value="reservations" className="data-[state=active]:bg-orange-500">
            Reservations
          </TabsTrigger>
        </TabsList>

        <TabsContent value="guests" className="space-y-4">
          {/* Search and Filter */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-4">
              <div className="flex items-center space-x-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                  <Input
                    placeholder="Search guests by name, email, or room..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-slate-700 border-slate-600 text-white"
                  />
                </div>
                <Button variant="outline" size="sm" className="border-slate-600 text-slate-300 bg-transparent">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Guests Table */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">All Guests ({filteredGuests.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-8 gap-4 text-slate-400 text-sm font-medium pb-2 border-b border-slate-700">
                  <span>Name</span>
                  <span>Contact</span>
                  <span>Room</span>
                  <span>Check-in</span>
                  <span>Check-out</span>
                  <span>Status</span>
                  <span>Total Spent</span>
                  <span>Actions</span>
                </div>
                {filteredGuests.map((guest) => (
                  <div key={guest.id} className="grid grid-cols-8 gap-4 py-3 border-b border-slate-700/50 items-center">
                    <div>
                      <p className="text-white font-medium">{guest.name}</p>
                      <p className="text-slate-400 text-sm">{guest.visits} visits</p>
                    </div>
                    <div>
                      <div className="flex items-center text-slate-300 text-sm mb-1">
                        <Mail className="h-3 w-3 mr-1" />
                        {guest.email}
                      </div>
                      <div className="flex items-center text-slate-300 text-sm">
                        <Phone className="h-3 w-3 mr-1" />
                        {guest.phone}
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-slate-600 text-white w-fit">
                      {guest.room}
                    </Badge>
                    <span className="text-slate-300 text-sm">{guest.checkIn}</span>
                    <span className="text-slate-300 text-sm">{guest.checkOut}</span>
                    <Badge className={getStatusColor(guest.status)}>{guest.status}</Badge>
                    <span className="text-white font-medium">${guest.totalSpent}</span>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white p-1">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white p-1">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-slate-400 hover:text-red-400 p-1">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reservations" className="space-y-4">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Reservations ({reservations.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-8 gap-4 text-slate-400 text-sm font-medium pb-2 border-b border-slate-700">
                  <span>Guest</span>
                  <span>Room</span>
                  <span>Check-in</span>
                  <span>Check-out</span>
                  <span>Guests</span>
                  <span>Type</span>
                  <span>Amount</span>
                  <span>Status</span>
                </div>
                {reservations.map((reservation) => (
                  <div
                    key={reservation.id}
                    className="grid grid-cols-8 gap-4 py-3 border-b border-slate-700/50 items-center"
                  >
                    <span className="text-white font-medium">{reservation.guestName}</span>
                    <Badge variant="secondary" className="bg-slate-600 text-white w-fit">
                      {reservation.room}
                    </Badge>
                    <span className="text-slate-300 text-sm">{reservation.checkIn}</span>
                    <span className="text-slate-300 text-sm">{reservation.checkOut}</span>
                    <div className="flex items-center text-slate-300">
                      <Users className="h-4 w-4 mr-1" />
                      {reservation.guests}
                    </div>
                    <span className="text-slate-300 text-sm">{reservation.type}</span>
                    <span className="text-white font-medium">${reservation.amount}</span>
                    <Badge className={getStatusColor(reservation.status)}>{reservation.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
