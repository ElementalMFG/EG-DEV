'use client'

/**
 * Address Management Component
 * PHASE4.5: Manage saved addresses (billing, shipping, etc.)
 */

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { MapPin, Plus, Edit, Trash2, Check } from 'lucide-react'

export interface Address {
  id: string
  type: 'billing' | 'shipping' | 'both'
  isDefault: boolean
  label: string
  street: string
  street2?: string
  city: string
  state: string
  zipCode: string
  country: string
}

interface AddressManagementProps {
  addresses?: Address[]
  onAdd?: (address: Omit<Address, 'id'>) => void
  onEdit?: (address: Address) => void
  onDelete?: (addressId: string) => void
  onSetDefault?: (addressId: string) => void
}

const mockAddresses: Address[] = [
  {
    id: 'addr1',
    type: 'both',
    isDefault: true,
    label: 'Home',
    street: '123 Main Street',
    city: 'Los Angeles',
    state: 'CA',
    zipCode: '90001',
    country: 'USA'
  },
  {
    id: 'addr2',
    type: 'shipping',
    isDefault: false,
    label: 'Warehouse',
    street: '456 Industrial Blvd',
    street2: 'Unit B',
    city: 'Burbank',
    state: 'CA',
    zipCode: '91502',
    country: 'USA'
  }
]

export function AddressManagement({
  addresses = mockAddresses,
  onAdd,
  onEdit,
  onDelete,
  onSetDefault
}: AddressManagementProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingAddress, setEditingAddress] = useState<Address | null>(null)
  const [formData, setFormData] = useState<Omit<Address, 'id'>>({
    type: 'both',
    isDefault: false,
    label: '',
    street: '',
    street2: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'USA'
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingAddress) {
      onEdit?.({ ...editingAddress, ...formData })
    } else {
      onAdd?.(formData)
    }

    // Reset and close
    setFormData({
      type: 'both',
      isDefault: false,
      label: '',
      street: '',
      street2: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'USA'
    })
    setEditingAddress(null)
    setIsDialogOpen(false)
  }

  const handleEdit = (address: Address) => {
    setEditingAddress(address)
    setFormData(address)
    setIsDialogOpen(true)
  }

  const handleDelete = (addressId: string) => {
    if (confirm('Are you sure you want to delete this address?')) {
      onDelete?.(addressId)
    }
  }

  const getTypeLabel = (type: Address['type']) => {
    switch (type) {
      case 'billing':
        return 'Billing'
      case 'shipping':
        return 'Shipping'
      case 'both':
        return 'Billing & Shipping'
    }
  }

  return (
    <Card className="border-neon-cyan/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-neon-cyan" />
              Saved Addresses
            </CardTitle>
            <CardDescription>
              Manage your billing and shipping addresses
            </CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10"
                onClick={() => {
                  setEditingAddress(null)
                  setFormData({
                    type: 'both',
                    isDefault: false,
                    label: '',
                    street: '',
                    street2: '',
                    city: '',
                    state: '',
                    zipCode: '',
                    country: 'USA'
                  })
                }}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Address
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>
                  {editingAddress ? 'Edit Address' : 'Add New Address'}
                </DialogTitle>
                <DialogDescription>
                  Enter the address details below
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="label">Address Label</Label>
                    <Input
                      id="label"
                      placeholder="Home, Office, etc."
                      value={formData.label}
                      onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Address Type</Label>
                    <Select
                      value={formData.type}
                      onValueChange={(value: Address['type']) =>
                        setFormData({ ...formData, type: value })
                      }
                    >
                      <SelectTrigger id="type">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="both">Billing & Shipping</SelectItem>
                        <SelectItem value="billing">Billing Only</SelectItem>
                        <SelectItem value="shipping">Shipping Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="street">Street Address</Label>
                  <Input
                    id="street"
                    placeholder="123 Main Street"
                    value={formData.street}
                    onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="street2">Apt, Suite, etc. (Optional)</Label>
                  <Input
                    id="street2"
                    placeholder="Unit 4B"
                    value={formData.street2 || ''}
                    onChange={(e) => setFormData({ ...formData, street2: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      placeholder="CA"
                      maxLength={2}
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value.toUpperCase() })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="zipCode">ZIP Code</Label>
                    <Input
                      id="zipCode"
                      placeholder="90001"
                      value={formData.zipCode}
                      onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Select
                      value={formData.country}
                      onValueChange={(value) => setFormData({ ...formData, country: value })}
                    >
                      <SelectTrigger id="country">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USA">United States</SelectItem>
                        <SelectItem value="CAN">Canada</SelectItem>
                        <SelectItem value="MEX">Mexico</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-neon-cyan text-black hover:bg-neon-cyan/90">
                    {editingAddress ? 'Update' : 'Add'} Address
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {addresses.map((address) => (
            <div
              key={address.id}
              className={`p-4 border rounded-lg transition-colors ${
                address.isDefault
                  ? 'border-neon-cyan/40 bg-neon-cyan/5'
                  : 'border-gray-800 bg-black/20'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{address.label}</h3>
                  <Badge variant="outline" className="border-neon-cyan/50 text-neon-cyan">
                    {getTypeLabel(address.type)}
                  </Badge>
                  {address.isDefault && (
                    <Badge className="bg-neon-green text-black">
                      <Check className="w-3 h-3 mr-1" />
                      Default
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEdit(address)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(address.id)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="text-sm text-muted-foreground space-y-1">
                <div>{address.street}</div>
                {address.street2 && <div>{address.street2}</div>}
                <div>
                  {address.city}, {address.state} {address.zipCode}
                </div>
                <div>{address.country}</div>
              </div>

              {!address.isDefault && (
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  onClick={() => onSetDefault?.(address.id)}
                >
                  Set as Default
                </Button>
              )}
            </div>
          ))}

          {addresses.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <MapPin className="w-12 h-12 mx-auto mb-3 text-gray-600" />
              <p>No saved addresses yet.</p>
              <p className="text-sm">Click "Add Address" to get started.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
