import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export default function OrdersPage() {
  const orders = [
    {
      id: 'ORD-001',
      item: 'Organic Mixed Vegetables',
      seller: 'Green Valley Farm',
      date: '2024-02-10',
      amount: '$14.99',
      status: 'Completed',
      co2Saved: '2.5kg',
      quantity: 1,
    },
    {
      id: 'ORD-002',
      item: 'Fresh Sourdough Bread',
      seller: 'Baker\'s Delight',
      date: '2024-02-09',
      amount: '$4.49',
      status: 'Completed',
      co2Saved: '0.8kg',
      quantity: 2,
    },
    {
      id: 'ORD-003',
      item: 'Pasta Salad Mix',
      seller: 'Deli Delights',
      date: '2024-02-08',
      amount: '$7.99',
      status: 'Pending Pickup',
      co2Saved: '1.2kg',
      quantity: 1,
    },
    {
      id: 'ORD-004',
      item: 'Seasonal Fruit Box',
      seller: 'Orchard Fresh',
      date: '2024-02-07',
      amount: '$12.00',
      status: 'Completed',
      co2Saved: '3.1kg',
      quantity: 1,
    },
    {
      id: 'ORD-005',
      item: 'Whole Milk & Cheese Set',
      seller: 'Local Dairy Co',
      date: '2024-02-06',
      amount: '$11.10',
      status: 'Completed',
      co2Saved: '2.0kg',
      quantity: 1,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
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
              <div>
                <h3 className="font-bold text-lg text-foreground">{order.item}</h3>
                <p className="text-sm text-muted-foreground">{order.seller}</p>
                <p className="text-xs text-muted-foreground mt-1">{order.id}</p>
              </div>
              <Badge className={getStatusColor(order.status)}>
                {order.status}
              </Badge>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <p className="text-xs text-muted-foreground">Date</p>
                <p className="font-semibold text-foreground">{order.date}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Amount</p>
                <p className="font-semibold text-foreground">{order.amount}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">CO2 Saved</p>
                <p className="font-semibold text-primary">{order.co2Saved}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Quantity</p>
                <p className="font-semibold text-foreground">{order.quantity}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                View Details
              </Button>
              {order.status === 'Pending Pickup' && (
                <Button size="sm" className="bg-primary text-primary-foreground">
                  Confirm Pickup
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
