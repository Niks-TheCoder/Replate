import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, Clock } from 'lucide-react'

export default function OrdersPage() {
  const orders = [
    {
      id: 'ORD-101',
      food: 'Organic Mixed Vegetables',
      customer: 'John Doe',
      quantity: 1,
      date: '2024-02-10',
      status: 'Pending Pickup',
      amount: '$14.99',
      pickupTime: '2:00 PM - 3:00 PM',
    },
    {
      id: 'ORD-102',
      food: 'Fresh Sourdough Bread',
      customer: 'Jane Smith',
      quantity: 2,
      date: '2024-02-09',
      status: 'Picked Up',
      amount: '$8.98',
      pickupTime: '4:00 PM - 5:00 PM',
    },
    {
      id: 'ORD-103',
      food: 'Dairy Pack',
      customer: 'Mike Johnson',
      quantity: 1,
      date: '2024-02-08',
      status: 'Picked Up',
      amount: '$12.00',
      pickupTime: '6:00 PM - 7:00 PM',
    },
    {
      id: 'ORD-104',
      food: 'Pasta Salad Mix',
      customer: 'Sarah Wilson',
      quantity: 1,
      date: '2024-02-07',
      status: 'Picked Up',
      amount: '$7.99',
      pickupTime: '3:00 PM - 4:00 PM',
    },
    {
      id: 'ORD-105',
      food: 'Seasonal Fruit Box',
      customer: 'Tom Brown',
      quantity: 1,
      date: '2024-02-06',
      status: 'Picked Up',
      amount: '$12.00',
      pickupTime: '5:00 PM - 6:00 PM',
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Picked Up':
        return 'bg-green-100 text-green-800'
      case 'Pending Pickup':
        return 'bg-yellow-100 text-yellow-800'
      case 'Cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-foreground mb-8">Orders</h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <Card key={order.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="font-bold text-lg text-foreground">{order.food}</h3>
                <p className="text-sm text-muted-foreground">{order.customer}</p>
                <p className="text-xs text-muted-foreground mt-1">{order.id}</p>
              </div>
              <Badge className={getStatusColor(order.status)}>
                {order.status}
              </Badge>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4 py-4 border-t border-b border-border">
              <div>
                <p className="text-xs text-muted-foreground">Quantity</p>
                <p className="font-semibold text-foreground">{order.quantity}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Amount</p>
                <p className="font-semibold text-foreground">{order.amount}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Order Date</p>
                <p className="font-semibold text-foreground">{order.date}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Pickup Window</p>
                <p className="font-semibold text-foreground text-sm">{order.pickupTime}</p>
              </div>
            </div>

            <div className="flex gap-2">
              {order.status === 'Pending Pickup' && (
                <Button className="bg-primary text-primary-foreground flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Mark Picked Up
                </Button>
              )}
              {order.status === 'Picked Up' && (
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">Completed</span>
                </div>
              )}
              <Button variant="outline">
                View Details
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
