import { Card } from '@/components/ui/card'
import { Leaf, DollarSign, ShoppingCart } from 'lucide-react'

export default function DashboardPage() {
  const stats = [
    {
      label: 'Total CO2 Saved',
      value: '245 kg',
      icon: Leaf,
      color: 'text-primary',
    },
    {
      label: 'Total Money Saved',
      value: '$1,240',
      icon: DollarSign,
      color: 'text-accent',
    },
    {
      label: 'Total Orders',
      value: '24',
      icon: ShoppingCart,
      color: 'text-blue-500',
    },
  ]

  const recentOrders = [
    {
      id: 1,
      item: 'Organic Vegetables',
      seller: 'Green Valley Farm',
      date: '2024-02-10',
      amount: '$12.50',
      status: 'Completed',
    },
    {
      id: 2,
      item: 'Fresh Bread',
      seller: 'Baker\'s Delight',
      date: '2024-02-09',
      amount: '$8.99',
      status: 'Completed',
    },
    {
      id: 3,
      item: 'Dairy Pack',
      seller: 'Local Dairy Co',
      date: '2024-02-08',
      amount: '$15.00',
      status: 'Pending Pickup',
    },
  ]

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-foreground mb-8">Dashboard</h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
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

      {/* Recent Orders Table */}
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
                  Seller
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  Date
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  Amount
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-border hover:bg-secondary transition-colors">
                  <td className="py-3 px-4 text-sm text-foreground">{order.item}</td>
                  <td className="py-3 px-4 text-sm text-foreground">{order.seller}</td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">{order.date}</td>
                  <td className="py-3 px-4 text-sm font-semibold text-foreground">{order.amount}</td>
                  <td className="py-3 px-4 text-sm">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        order.status === 'Completed'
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
