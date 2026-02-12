'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Filter, Clock } from 'lucide-react'

export default function MarketplacePage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showFilters, setShowFilters] = useState(true)

  const categories = ['All', 'Vegetables', 'Bread', 'Dairy', 'Fruits', 'Prepared']

  const foods = [
    {
      id: 1,
      name: 'Organic Mixed Vegetables',
      seller: 'Green Valley Farm',
      originalPrice: 24.99,
      discountedPrice: 14.99,
      discount: 40,
      expiryHours: 2,
      image: '/food-1.jpg',
      category: 'Vegetables',
    },
    {
      id: 2,
      name: 'Fresh Sourdough Bread',
      seller: 'Baker\'s Delight',
      originalPrice: 8.99,
      discountedPrice: 4.49,
      discount: 50,
      expiryHours: 3,
      image: '/food-2.jpg',
      category: 'Bread',
    },
    {
      id: 3,
      name: 'Whole Milk & Cheese Set',
      seller: 'Local Dairy Co',
      originalPrice: 18.50,
      discountedPrice: 11.10,
      discount: 40,
      expiryHours: 5,
      image: '/food-3.jpg',
      category: 'Dairy',
    },
    {
      id: 4,
      name: 'Seasonal Fruit Box',
      seller: 'Orchard Fresh',
      originalPrice: 20.00,
      discountedPrice: 12.00,
      discount: 40,
      expiryHours: 4,
      image: '/food-4.jpg',
      category: 'Fruits',
    },
    {
      id: 5,
      name: 'Pasta Salad Mix',
      seller: 'Deli Delights',
      originalPrice: 15.99,
      discountedPrice: 7.99,
      discount: 50,
      expiryHours: 2,
      image: '/food-5.jpg',
      category: 'Prepared',
    },
    {
      id: 6,
      name: 'Leafy Greens Bundle',
      seller: 'Green Valley Farm',
      originalPrice: 12.99,
      discountedPrice: 6.50,
      discount: 50,
      expiryHours: 1,
      image: '/food-6.jpg',
      category: 'Vegetables',
    },
  ]

  const filteredFoods = selectedCategory === 'all'
    ? foods
    : foods.filter((food) => food.category === selectedCategory)

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-foreground mb-2">Marketplace</h1>
      <p className="text-muted-foreground mb-8">
        Browse surplus food from local sellers at great discounts
      </p>

      {/* Filter Bar */}
      <div className="mb-8">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-secondary transition-colors text-foreground"
        >
          <Filter className="w-4 h-4" />
          Filters
        </button>

        {showFilters && (
          <div className="mt-4 space-y-4">
            <div>
              <p className="text-sm font-semibold text-foreground mb-3">Category</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() =>
                      setSelectedCategory(category === 'All' ? 'all' : category)
                    }
                    className={`px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
                      (category === 'All' && selectedCategory === 'all') ||
                      (category !== 'All' && selectedCategory === category)
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-secondary-foreground hover:bg-opacity-80'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">
                  Max Price
                </label>
                <Input
                  type="number"
                  placeholder="$50"
                  className="bg-input border-border"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">
                  Location
                </label>
                <Input
                  type="text"
                  placeholder="City or radius"
                  className="bg-input border-border"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">
                  Expiry Time
                </label>
                <select className="w-full px-3 py-2 rounded-lg border border-border bg-input text-foreground">
                  <option>Any time</option>
                  <option>Within 1 hour</option>
                  <option>Within 3 hours</option>
                  <option>Within 6 hours</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Food Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFoods.map((food) => (
          <Card key={food.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            {/* Image Placeholder */}
            <div className="w-full h-48 bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white text-sm">Food Image</span>
            </div>

            <div className="p-4">
              {/* Discount Badge */}
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-foreground flex-1">{food.name}</h3>
                <Badge className="bg-accent text-accent-foreground ml-2">
                  -{food.discount}%
                </Badge>
              </div>

              {/* Seller Info */}
              <p className="text-sm text-muted-foreground mb-3">{food.seller}</p>

              {/* Pricing */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm line-through text-muted-foreground">
                  ${food.originalPrice.toFixed(2)}
                </span>
                <span className="text-xl font-bold text-primary">
                  ${food.discountedPrice.toFixed(2)}
                </span>
              </div>

              {/* Expiry Countdown */}
              <div className="flex items-center gap-2 mb-4 text-sm text-orange-600 font-medium">
                <Clock className="w-4 h-4" />
                Expires in {food.expiryHours}h
              </div>

              {/* Button */}
              <Button className="w-full bg-primary text-primary-foreground hover:bg-opacity-90">
                View Details
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
