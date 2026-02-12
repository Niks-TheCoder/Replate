import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { User, Mail, MapPin, Phone } from 'lucide-react'

export default function ProfilePage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-foreground mb-8">Profile</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="p-6 md:col-span-1">
          <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-4xl font-bold mb-4">
              JD
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-1">John Doe</h2>
            <p className="text-muted-foreground mb-6">Member since Feb 2024</p>

            <div className="space-y-2 w-full mb-6">
              <div className="bg-secondary p-3 rounded-lg">
                <p className="text-xs text-muted-foreground">Total CO2 Saved</p>
                <p className="text-xl font-bold text-primary">245 kg</p>
              </div>
              <div className="bg-secondary p-3 rounded-lg">
                <p className="text-xs text-muted-foreground">Total Saved</p>
                <p className="text-xl font-bold text-accent">$1,240</p>
              </div>
              <div className="bg-secondary p-3 rounded-lg">
                <p className="text-xs text-muted-foreground">Orders</p>
                <p className="text-xl font-bold text-foreground">24</p>
              </div>
            </div>

            <Button className="w-full bg-primary text-primary-foreground">
              Edit Profile Photo
            </Button>
          </div>
        </Card>

        {/* Edit Profile Form */}
        <Card className="p-6 md:col-span-2">
          <h3 className="text-xl font-bold text-foreground mb-6">Personal Information</h3>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">
                  First Name
                </label>
                <Input
                  type="text"
                  defaultValue="John"
                  className="bg-input border-border"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">
                  Last Name
                </label>
                <Input
                  type="text"
                  defaultValue="Doe"
                  className="bg-input border-border"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </label>
              <Input
                type="email"
                defaultValue="john@example.com"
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
                Address
              </label>
              <Input
                type="text"
                defaultValue="123 Green St, Eco City, EC 12345"
                className="bg-input border-border"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

      {/* Preferences Section */}
      <Card className="p-6 mt-6">
        <h3 className="text-xl font-bold text-foreground mb-6">Preferences</h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-foreground">Email Notifications</p>
              <p className="text-sm text-muted-foreground">
                Receive updates about new listings
              </p>
            </div>
            <input
              type="checkbox"
              defaultChecked
              className="w-5 h-5 rounded border-border"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-foreground">Push Notifications</p>
              <p className="text-sm text-muted-foreground">
                Get alerts for expiring items
              </p>
            </div>
            <input
              type="checkbox"
              defaultChecked
              className="w-5 h-5 rounded border-border"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-foreground">Marketing</p>
              <p className="text-sm text-muted-foreground">
                Receive promotional offers
              </p>
            </div>
            <input
              type="checkbox"
              className="w-5 h-5 rounded border-border"
            />
          </div>
        </div>
      </Card>
    </div>
  )
}
