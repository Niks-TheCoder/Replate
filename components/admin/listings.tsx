'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Trash2 } from 'lucide-react'

const mockListings = [
  { id: 1, seller: 'Fresh Farm Market', food: 'Organic Vegetables', expiry: '2024-02-15', status: 'active' },
  { id: 2, seller: 'Urban Garden Cafe', food: 'Fresh Bread', expiry: '2024-02-12', status: 'active' },
  { id: 3, seller: 'Sustainable Eats', food: 'Pasta & Sauces', expiry: '2024-02-20', status: 'active' },
  { id: 4, seller: 'Green Kitchen Co.', food: 'Bakery Items', expiry: '2024-02-14', status: 'inactive' },
  { id: 5, seller: 'Farm to Table Restaurant', food: 'Prepared Meals', expiry: '2024-02-13', status: 'active' },
  { id: 6, seller: 'Fresh Farm Market', food: 'Fruits', expiry: '2024-02-11', status: 'active' },
]

export default function AdminListingsPage() {
  const [listings, setListings] = useState(mockListings)

  const handleRemove = (id: number) => {
    setListings(listings.filter(l => l.id !== id))
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Manage Listings</h2>
        <p className="text-muted-foreground">Review and manage all active food listings</p>
      </div>

      <Card className="overflow-hidden">
        <Table>
          <TableHeader className="bg-secondary">
            <TableRow>
              <TableHead className="font-semibold text-foreground">Seller</TableHead>
              <TableHead className="font-semibold text-foreground">Food Item</TableHead>
              <TableHead className="font-semibold text-foreground">Expiry Date</TableHead>
              <TableHead className="font-semibold text-foreground">Status</TableHead>
              <TableHead className="font-semibold text-foreground">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {listings.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                  No listings found
                </TableCell>
              </TableRow>
            ) : (
              listings.map((listing) => (
                <TableRow key={listing.id} className="hover:bg-secondary/50 transition-colors">
                  <TableCell className="font-medium text-foreground">{listing.seller}</TableCell>
                  <TableCell className="text-muted-foreground">{listing.food}</TableCell>
                  <TableCell className="text-muted-foreground">{listing.expiry}</TableCell>
                  <TableCell>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        listing.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {listing.status === 'active' ? 'Active' : 'Inactive'}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Button
                      onClick={() => handleRemove(listing.id)}
                      size="sm"
                      variant="outline"
                      className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Remove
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
