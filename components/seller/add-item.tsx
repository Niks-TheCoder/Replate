import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Upload } from 'lucide-react'

export default function AddItemPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-foreground mb-2">Add Surplus Food</h1>
      <p className="text-muted-foreground mb-8">
        List your surplus food items and help reduce food waste
      </p>

      <Card className="p-8 max-w-2xl">
        <form className="space-y-6">
          {/* Food Name */}
          <div>
            <label className="text-sm font-semibold text-foreground mb-2 block">
              Food Name *
            </label>
            <Input
              type="text"
              placeholder="e.g., Organic Vegetables, Fresh Bread"
              className="bg-input border-border"
            />
          </div>

          {/* Category */}
          <div>
            <label className="text-sm font-semibold text-foreground mb-2 block">
              Category *
            </label>
            <select className="w-full px-3 py-2 rounded-lg border border-border bg-input text-foreground">
              <option>Select a category</option>
              <option>Vegetables</option>
              <option>Fruits</option>
              <option>Bread & Bakery</option>
              <option>Dairy</option>
              <option>Meat & Fish</option>
              <option>Prepared Foods</option>
              <option>Beverages</option>
              <option>Other</option>
            </select>
          </div>

          {/* Pricing */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">
                Original Price *
              </label>
              <div className="flex items-center">
                <span className="text-muted-foreground mr-2">$</span>
                <Input
                  type="number"
                  placeholder="24.99"
                  step="0.01"
                  className="bg-input border-border"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">
                Your Price *
              </label>
              <div className="flex items-center">
                <span className="text-muted-foreground mr-2">$</span>
                <Input
                  type="number"
                  placeholder="14.99"
                  step="0.01"
                  className="bg-input border-border"
                />
              </div>
            </div>
          </div>

          {/* Quantity and Weight */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">
                Quantity *
              </label>
              <Input
                type="number"
                placeholder="5"
                className="bg-input border-border"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">
                Weight per Unit (kg)
              </label>
              <Input
                type="number"
                placeholder="0.5"
                step="0.1"
                className="bg-input border-border"
              />
            </div>
          </div>

          {/* Expiry Date and Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">
                Expiry Date *
              </label>
              <Input
                type="date"
                className="bg-input border-border"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">
                Expiry Time *
              </label>
              <Input
                type="time"
                className="bg-input border-border"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-semibold text-foreground mb-2 block">
              Description
            </label>
            <textarea
              placeholder="Add any details about the food (freshness, storage instructions, etc.)"
              rows={4}
              className="w-full px-3 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="text-sm font-semibold text-foreground mb-2 block">
              Food Image *
            </label>
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
              <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground mb-2">
                Drag and drop your image here, or click to select
              </p>
              <Input
                type="file"
                accept="image/*"
                className="hidden"
                id="image-upload"
              />
              <label
                htmlFor="image-upload"
                className="text-primary hover:underline cursor-pointer"
              >
                Choose file
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4 pt-6">
            <Button className="flex-1 bg-primary text-primary-foreground">
              Add Item
            </Button>
            <Button variant="outline" className="flex-1 bg-transparent">
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
