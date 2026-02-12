'use client'

import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Card } from '@/components/ui/card'
import { Users, Store, Leaf, Wind } from 'lucide-react'

const mockChartData = [
  { month: 'Jan', foodSaved: 240, co2: 120 },
  { month: 'Feb', foodSaved: 380, co2: 220 },
  { month: 'Mar', foodSaved: 520, co2: 290 },
  { month: 'Apr', foodSaved: 780, co2: 390 },
  { month: 'May', foodSaved: 890, co2: 490 },
  { month: 'Jun', foodSaved: 1200, co2: 650 },
]

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Users', value: '2,480', icon: Users, color: 'text-primary' },
    { label: 'Total Sellers', value: '185', icon: Store, color: 'text-accent' },
    { label: 'Total Food Saved', value: '4,850 kg', icon: Leaf, color: 'text-green-600' },
    { label: 'CO2 Reduced', value: '2,420 kg', icon: Wind, color: 'text-blue-600' },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="p-6 hover:shadow-lg transition-all">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </Card>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Food Saved Over Time */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Food Saved Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="foodSaved" stroke="#22c55e" name="Food Saved (kg)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* CO2 Reduction Trend */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">CO2 Reduction Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="co2" fill="#3b82f6" name="CO2 Reduced (kg)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  )
}
