import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Edit2, Trash2 } from 'lucide-react'

export default function ListingsPage() {
  const listings = [
    {
      id: 1,
      food: 'Organic Mixed Vegetables',
      quantity: 5,
      expiry: '2024-02-11',
      discount: '40%',
      status: 'Active',
      originalPrice: 24.99,
      currentPrice: 14.99,
    },
    {
      id: 2,
      food: 'Fresh Sourdough Bread',
      quantity: 12,
      expiry: '2024-02-10',
      discount: '50%',
      status: 'Active',
      originalPrice: 8.99,
      currentPrice: 4.49,
    },
    {
      id: 3,
      food: 'Whole Milk & Cheese',
      quantity: 3,
      expiry: '2024-02-12',
      discount: '35%',
      status: 'Active',
      originalPrice: 18.50,
      currentPrice: 12.00,
    },
    {
      id: 4,
      food: 'Pasta Salad Mix',
      quantity: 0,
      expiry: '2024-02-09',
      discount: '50%',
      status: 'Sold Out',
      originalPrice: 15.99,
      currentPrice: 7.99,
    },
    {
      id: 5,
      food: 'Seasonal Fruit Box',
      quantity: 2,
      expiry: '2024-02-14',
      discount: '40%',
      status: 'Active',
      originalPrice: 20.00,
      currentPrice: 12.00,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800'
      case 'Sold Out':
        return 'bg-red-100 text-red-800'
      case 'Expiring Soon':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-foreground mb-8">Manage Listings</h1>

      <Card className="p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  Food
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  Quantity
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  Expiry
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  Price
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  Discount
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {listings.map((item) => (
                <tr key={item.id} className="border-b border-border hover:bg-secondary transition-colors">
                  <td className="py-3 px-4 text-sm font-medium text-foreground">
                    {item.food}
                  </td>
                  <td className="py-3 px-4 text-sm text-foreground">
                    {item.quantity > 0 ? item.quantity : <span className="text-muted-foreground">Out of stock</span>}
                  </td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">
                    {item.expiry}
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <div className="space-y-1">
                      <p className="line-through text-muted-foreground text-xs">
                        ${item.originalPrice}
                      </p>
                      <p className="font-bold text-primary">
                        ${item.currentPrice}
                      </p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm font-semibold text-accent">
                    {item.discount}
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <Badge className={getStatusColor(item.status)}>
                      {item.status}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-accent rounded-lg transition-colors text-primary">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-red-100 rounded-lg transition-colors text-red-600">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
