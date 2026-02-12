'use client'

import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Card } from '@/components/ui/card'
import { Leaf, Wind, Trees } from 'lucide-react'

const topSellersData = [
  { name: 'Fresh Farm Market', value: 450 },
  { name: 'Urban Garden Cafe', value: 380 },
  { name: 'Sustainable Eats', value: 320 },
  { name: 'Green Kitchen Co.', value: 280 },
  { name: 'Farm to Table', value: 220 },
]

const cityWasteData = [
  { name: 'San Francisco', value: 560 },
  { name: 'New York', value: 480 },
  { name: 'Los Angeles', value: 420 },
  { name: 'Chicago', value: 340 },
  { name: 'Boston', value: 280 },
]

const COLORS = ['#22c55e', '#84cc16', '#eab308', '#f59e0b', '#f97316']

export default function AnalyticsPage() {
  const totalFoodSaved = 4850
  const totalCO2Reduced = 2420
  const treeEquivalent = Math.round(totalCO2Reduced / 21) // Average tree absorbs 21kg CO2/year

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Sustainability Analytics</h2>
        <p className="text-muted-foreground">Monitor environmental impact across the platform</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-muted-foreground text-sm mb-1">Total Food Saved</p>
              <p className="text-3xl font-bold text-foreground">{totalFoodSaved.toLocaleString()} kg</p>
            </div>
            <Leaf className="w-8 h-8 text-green-600" />
          </div>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-muted-foreground text-sm mb-1">CO2 Reduced</p>
              <p className="text-3xl font-bold text-foreground">{totalCO2Reduced.toLocaleString()} kg</p>
            </div>
            <Wind className="w-8 h-8 text-blue-600" />
          </div>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-muted-foreground text-sm mb-1">Tree Equivalent</p>
              <p className="text-3xl font-bold text-foreground">{treeEquivalent} trees</p>
            </div>
            <Trees className="w-8 h-8 text-green-700" />
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Sellers */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Top Sellers by Food Saved</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topSellersData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#22c55e" name="Food Saved (kg)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* City-wise Waste Reduction */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Waste Reduction by City</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={cityWasteData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}kg`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {cityWasteData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Impact Summary */}
      <Card className="p-6 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
        <h3 className="text-lg font-semibold text-foreground mb-3">Platform Impact Summary</h3>
        <div className="space-y-2 text-muted-foreground">
          <p>By reducing food waste, RePlate has prevented:</p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>
              <strong>{totalFoodSaved.toLocaleString()} kg</strong> of food from going to landfills
            </li>
            <li>
              <strong>{totalCO2Reduced.toLocaleString()} kg</strong> of CO2 emissions equivalent to planting <strong>{treeEquivalent} trees</strong>
            </li>
            <li>
              Saved consumers approximately <strong>$24,250</strong> while supporting sustainable businesses
            </li>
          </ul>
        </div>
      </Card>
    </div>
  )
}
