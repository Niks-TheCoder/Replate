'use client'

import Link from 'next/link'
import { Leaf, ShoppingBag, Store, BarChart3 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      {/* Header */}
      <header className="border-b border-border bg-white/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Leaf className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">RePlate</h1>
          </div>
          <p className="text-muted-foreground">Fighting food waste, one plate at a time</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Welcome to RePlate
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
            Join our community of conscious consumers and sustainable businesses. Buy surplus food at great discounts and help reduce food waste while saving money.
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-8 mb-16">
          {/* Consumer Card */}
          <Card className="p-8 hover:shadow-lg transition-all border-2 border-border hover:border-primary">
            <div className="flex items-center justify-center w-16 h-16 rounded-lg bg-primary/10 mb-6 mx-auto">
              <ShoppingBag className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3 text-center">
              Consumer
            </h3>
            <p className="text-muted-foreground text-center mb-4">
              Browse discounted surplus food from local sellers, save money, and help reduce food waste.
            </p>

            <ul className="space-y-2 mb-8 text-sm text-foreground">
              <li className="flex items-center gap-2">
                <span className="text-primary font-bold">✓</span>
                Find fresh food at great discounts
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary font-bold">✓</span>
                Track CO2 saved and money spent
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary font-bold">✓</span>
                Quick pickup from local sellers
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary font-bold">✓</span>
                Support sustainable businesses
              </li>
            </ul>

            <Link href="/consumer" className="block">
              <Button className="w-full bg-primary text-primary-foreground hover:bg-opacity-90">
                Enter Consumer Dashboard
              </Button>
            </Link>
          </Card>

          {/* Seller Card */}
          <Card className="p-8 hover:shadow-lg transition-all border-2 border-border hover:border-accent">
            <div className="flex items-center justify-center w-16 h-16 rounded-lg bg-accent/10 mb-6 mx-auto">
              <Store className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3 text-center">
              Seller
            </h3>
            <p className="text-muted-foreground text-center mb-4">
              List your surplus food items and reach conscious consumers looking for great deals.
            </p>

            <ul className="space-y-2 mb-8 text-sm text-foreground">
              <li className="flex items-center gap-2">
                <span className="text-accent font-bold">✓</span>
                Reduce food waste and increase revenue
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent font-bold">✓</span>
                Easy item management and listing
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent font-bold">✓</span>
                Track sales and sustainability impact
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent font-bold">✓</span>
                Quick customer order management
              </li>
            </ul>

            <Link href="/seller" className="block">
              <Button className="w-full bg-accent text-accent-foreground hover:bg-opacity-90">
                Enter Seller Dashboard
              </Button>
            </Link>
          </Card>

          {/* Admin Card */}
          <Card className="p-8 hover:shadow-lg transition-all border-2 border-border hover:border-blue-500">
            <div className="flex items-center justify-center w-16 h-16 rounded-lg bg-blue-100 mb-6 mx-auto">
              <BarChart3 className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3 text-center">
              Admin
            </h3>
            <p className="text-muted-foreground text-center mb-4">
              Manage platform operations, approve sellers, and track sustainability metrics.
            </p>

            <ul className="space-y-2 mb-8 text-sm text-foreground">
              <li className="flex items-center gap-2">
                <span className="text-blue-600 font-bold">✓</span>
                Approve and manage seller accounts
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-600 font-bold">✓</span>
                Monitor all food listings
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-600 font-bold">✓</span>
                View sustainability analytics
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-600 font-bold">✓</span>
                Track platform metrics and growth
              </li>
            </ul>

            <Link href="/admin" className="block">
              <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                Enter Admin Dashboard
              </Button>
            </Link>
          </Card>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <Card className="p-6">
            <p className="text-4xl font-bold text-primary mb-2">245 kg</p>
            <p className="text-muted-foreground">CO2 Saved Today</p>
          </Card>
          <Card className="p-6">
            <p className="text-4xl font-bold text-accent mb-2">$12,450</p>
            <p className="text-muted-foreground">Saved by Community</p>
          </Card>
          <Card className="p-6">
            <p className="text-4xl font-bold text-green-600 mb-2">1,240+</p>
            <p className="text-muted-foreground">Active Members</p>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-20 bg-white/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-8 text-center text-muted-foreground text-sm">
          <p>RePlate - Making sustainable food choices accessible to everyone</p>
        </div>
      </footer>
    </div>
  )
}
