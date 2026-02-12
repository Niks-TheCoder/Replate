'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Leaf, Plus, Package, ShoppingCart, User, Menu, X, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import SellerDashboard from '@/components/seller/dashboard'
import AddItemPage from '@/components/seller/add-item'
import ListingsPage from '@/components/seller/listings'
import OrdersPage from '@/components/seller/orders'
import ProfilePage from '@/components/seller/profile'

export default function SellerHome() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: ShoppingCart },
    { id: 'add-item', label: 'Add Item', icon: Plus },
    { id: 'listings', label: 'Listings', icon: Package },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'profile', label: 'Profile', icon: User },
  ]

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <SellerDashboard />
      case 'add-item':
        return <AddItemPage />
      case 'listings':
        return <ListingsPage />
      case 'orders':
        return <OrdersPage />
      case 'profile':
        return <ProfilePage />
      default:
        return <SellerDashboard />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-0'
        } transition-all duration-300 bg-sidebar border-r border-sidebar-border`}
      >
        <div className="p-6 flex items-center gap-2 border-b border-sidebar-border">
          <Leaf className="w-8 h-8 text-primary" />
          <div>
            <span className="text-xl font-bold text-sidebar-foreground block">RePlate</span>
            <span className="text-xs text-sidebar-accent-foreground">Seller</span>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  currentPage === item.id
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground font-semibold'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:bg-opacity-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            )
          })}

          <div className="pt-4 border-t border-sidebar-border mt-4">
            <Link href="/">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sidebar-foreground hover:bg-sidebar-accent hover:bg-opacity-50">
                <Home className="w-5 h-5" />
                <span>Back to Home</span>
              </button>
            </Link>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <div className="bg-white border-b border-border px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-foreground hover:bg-secondary p-2 rounded-lg"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="text-sm text-muted-foreground">Seller Dashboard</div>
          <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
            S
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-auto">
          {renderPage()}
        </div>
      </div>
    </div>
  )
}
