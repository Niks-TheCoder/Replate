'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Check, X } from 'lucide-react'

const mockSellers = [
  { id: 1, businessName: 'Fresh Farm Market', city: 'San Francisco', status: 'pending' },
  { id: 2, businessName: 'Urban Garden Cafe', city: 'New York', status: 'pending' },
  { id: 3, businessName: 'Sustainable Eats', city: 'Los Angeles', status: 'pending' },
  { id: 4, businessName: 'Green Kitchen Co.', city: 'Chicago', status: 'pending' },
  { id: 5, businessName: 'Farm to Table Restaurant', city: 'Boston', status: 'pending' },
]

export default function SellerApprovalsPage() {
  const [sellers, setSellers] = useState(mockSellers)

  const handleApprove = (id: number) => {
    setSellers(sellers.filter(s => s.id !== id))
  }

  const handleReject = (id: number) => {
    setSellers(sellers.filter(s => s.id !== id))
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Seller Approvals</h2>
        <p className="text-muted-foreground">Review and approve new seller applications</p>
      </div>

      <Card className="overflow-hidden">
        <Table>
          <TableHeader className="bg-secondary">
            <TableRow>
              <TableHead className="font-semibold text-foreground">Business Name</TableHead>
              <TableHead className="font-semibold text-foreground">City</TableHead>
              <TableHead className="font-semibold text-foreground">Status</TableHead>
              <TableHead className="font-semibold text-foreground">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sellers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                  No pending seller applications
                </TableCell>
              </TableRow>
            ) : (
              sellers.map((seller) => (
                <TableRow key={seller.id} className="hover:bg-secondary/50 transition-colors">
                  <TableCell className="font-medium text-foreground">{seller.businessName}</TableCell>
                  <TableCell className="text-muted-foreground">{seller.city}</TableCell>
                  <TableCell>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800">
                      {seller.status === 'pending' ? 'Pending' : seller.status}
                    </span>
                  </TableCell>
                  <TableCell className="flex gap-2">
                    <Button
                      onClick={() => handleApprove(seller.id)}
                      size="sm"
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      <Check className="w-4 h-4 mr-1" />
                      Approve
                    </Button>
                    <Button
                      onClick={() => handleReject(seller.id)}
                      size="sm"
                      variant="outline"
                      className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                    >
                      <X className="w-4 h-4 mr-1" />
                      Reject
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
