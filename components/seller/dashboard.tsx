import { Card } from '@/components/ui/card'
import { Package, TrendingUp, Leaf, DollarSign } from 'lucide-react'

export default function SellerDashboard() {
  const stats = [
    {
      label: 'Active Listings',
      value: '12',
      icon: Package,
      color: 'text-primary',
    },
    {
      label: 'Items Sold',
      value: '84',
      icon: TrendingUp,
      color: 'text-green-600',
    },
    {
      label: 'CO2 Reduced',
      value: '450 kg',
      icon: Leaf,
      color: 'text-primary',
    },
    {
      label: 'Revenue',
      value: '$3,240',
      icon: DollarSign,
      color: 'text-accent',
    },
  ]

  const recentOrders = [
    {
      id: 1,
      item: 'Organic Vegetables',
      customer: 'John Doe',
      date: '2024-02-10',
      quantity: 1,
      status: 'Picked Up',
    },
    {
      id: 2,
      item: 'Fresh Bread',
      customer: 'Jane Smith',
      date: '2024-02-09',
      quantity: 2,
      status: 'Pending Pickup',
    },
    {
      id: 3,
      item: 'Dairy Pack',
      customer: 'Mike Johnson',
      date: '2024-02-08',
      quantity: 1,
      status: 'Picked Up',
    },
  ]

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-foreground mb-8">Seller Dashboard</h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                </div>
                <Icon className={`w-10 h-10 ${stat.color} opacity-80`} />
              </div>
            </Card>
          )
        })}
      </div>

      {/* Recent Orders */}
      <Card className="p-6">
        <h2 className="text-xl font-bold text-foreground mb-4">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  Item
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  Customer
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  Quantity
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  Date
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-border hover:bg-secondary transition-colors">
                  <td className="py-3 px-4 text-sm text-foreground font-medium">{order.item}</td>
                  <td className="py-3 px-4 text-sm text-foreground">{order.customer}</td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">{order.quantity}</td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">{order.date}</td>
                  <td className="py-3 px-4 text-sm">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        order.status === 'Picked Up'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {order.status}
                    </span>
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
