import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Store, Mail, MapPin, Phone } from 'lucide-react'

export default function ProfilePage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-foreground mb-8">Profile</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Business Card */}
        <Card className="p-6 md:col-span-1">
          <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-4xl mb-4">
              <Store className="w-12 h-12" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-1">Green Valley Farm</h2>
            <p className="text-muted-foreground mb-6">Seller since Jan 2024</p>

            <div className="space-y-2 w-full mb-6">
              <div className="bg-secondary p-3 rounded-lg">
                <p className="text-xs text-muted-foreground">Ratings</p>
                <p className="text-xl font-bold text-primary">4.8/5 (42 reviews)</p>
              </div>
              <div className="bg-secondary p-3 rounded-lg">
                <p className="text-xs text-muted-foreground">Items Sold</p>
                <p className="text-xl font-bold text-foreground">84</p>
              </div>
              <div className="bg-secondary p-3 rounded-lg">
                <p className="text-xs text-muted-foreground">Member Since</p>
                <p className="text-xl font-bold text-foreground">Jan 2024</p>
              </div>
            </div>

            <Button className="w-full bg-primary text-primary-foreground">
              Edit Business Photo
            </Button>
          </div>
        </Card>

        {/* Edit Business Profile */}
        <Card className="p-6 md:col-span-2">
          <h3 className="text-xl font-bold text-foreground mb-6">Business Information</h3>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                <Store className="w-4 h-4" />
                Business Name
              </label>
              <Input
                type="text"
                defaultValue="Green Valley Farm"
                className="bg-input border-border"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">
                Business Type
              </label>
              <select className="w-full px-3 py-2 rounded-lg border border-border bg-input text-foreground">
                <option>Farm</option>
                <option>Bakery</option>
                <option>Restaurant</option>
                <option>Grocery Store</option>
                <option>Catering</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </label>
              <Input
                type="email"
                defaultValue="contact@greenvalleyfarm.com"
                className="bg-input border-border"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone Number
              </label>
              <Input
                type="tel"
                defaultValue="+1 (555) 123-4567"
                className="bg-input border-border"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Business Address
              </label>
              <Input
                type="text"
                defaultValue="123 Farm Road, Eco City, EC 12345"
                className="bg-input border-border"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">
                Business Description
              </label>
              <textarea
                defaultValue="We're a sustainable farm producing organic vegetables and produce. We believe in reducing food waste and supporting local communities."
                rows={4}
                className="w-full px-3 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">
                  City
                </label>
                <Input
                  type="text"
                  defaultValue="Eco City"
                  className="bg-input border-border"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">
                  Postal Code
                </label>
                <Input
                  type="text"
                  defaultValue="12345"
                  className="bg-input border-border"
                />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button className="flex-1 bg-primary text-primary-foreground">
                Save Changes
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent">
                Cancel
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Bank Details Section */}
      <Card className="p-6 mt-6">
        <h3 className="text-xl font-bold text-foreground mb-6">Bank Details</h3>

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">
                Account Holder Name
              </label>
              <Input
                type="text"
                defaultValue="Green Valley Farm"
                className="bg-input border-border"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">
                Bank Name
              </label>
              <Input
                type="text"
                defaultValue="Community Bank"
                className="bg-input border-border"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">
                Account Number
              </label>
              <Input
                type="password"
                defaultValue="••••••••••••5678"
                className="bg-input border-border"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">
                Routing Number
              </label>
              <Input
                type="password"
                defaultValue="••••••••••••9012"
                className="bg-input border-border"
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button className="flex-1 bg-primary text-primary-foreground">
              Update Bank Details
            </Button>
            <Button variant="outline" className="flex-1 bg-transparent">
              Cancel
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
