/**
 * Customer Profile Page
 * PHASE4.5: Complete account management with profile, addresses, tier, and stats
 */

'use client'

import { useState, useEffect } from 'react'
import { ProfileForm } from '@/components/customer/profile-form'
import { AddressManagement, type Address } from '@/components/customer/address-management'
import { CustomerTierDisplay } from '@/components/customer/customer-tier-display'
import { AccountStatistics } from '@/components/customer/account-statistics'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { User, MapPin, Award, BarChart3, Settings } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { AccountSettings } from '@/components/customer/account-settings'

export default function ProfilePage() {
  const [addresses, setAddresses] = useState<Address[]>([])
  const [loading, setLoading] = useState(true)
  const [customerId, setCustomerId] = useState<string | null>(null)
  const { toast } = useToast()

  // Fetch customer ID and addresses on mount
  useEffect(() => {
    fetchCustomerAndAddresses()
  }, [])

  const fetchCustomerAndAddresses = async () => {
    try {
      // TODO: Get actual customer ID from auth session
      // For now, using mock customer ID
      const mockCustomerId = 'customer-1'
      setCustomerId(mockCustomerId)

      // Fetch addresses
      const response = await fetch(`/api/customers/${mockCustomerId}/addresses`)
      if (!response.ok) throw new Error('Failed to fetch addresses')

      const data = await response.json()
      setAddresses(data.addresses || [])
    } catch (error) {
      console.error('Error fetching data:', error)
      toast({
        title: 'Error',
        description: 'Failed to load addresses',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleProfileSave = async (data: any) => {
    console.log('Saving profile:', data)
    // TODO: Implement API call to save profile
  }

  const handleAddAddress = async (address: Omit<Address, 'id'>) => {
    if (!customerId) return

    try {
      const response = await fetch(`/api/customers/${customerId}/addresses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(address),
      })

      if (!response.ok) throw new Error('Failed to add address')

      const data = await response.json()
      setAddresses([...addresses, data.address])

      toast({
        title: 'Success',
        description: 'Address added successfully',
      })
    } catch (error) {
      console.error('Error adding address:', error)
      toast({
        title: 'Error',
        description: 'Failed to add address',
        variant: 'destructive',
      })
    }
  }

  const handleEditAddress = async (address: Address) => {
    if (!customerId) return

    try {
      const response = await fetch(`/api/customers/${customerId}/addresses/${address.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(address),
      })

      if (!response.ok) throw new Error('Failed to update address')

      const data = await response.json()
      setAddresses(addresses.map(a => a.id === address.id ? data.address : a))

      toast({
        title: 'Success',
        description: 'Address updated successfully',
      })
    } catch (error) {
      console.error('Error updating address:', error)
      toast({
        title: 'Error',
        description: 'Failed to update address',
        variant: 'destructive',
      })
    }
  }

  const handleDeleteAddress = async (addressId: string) => {
    if (!customerId) return

    try {
      const response = await fetch(`/api/customers/${customerId}/addresses/${addressId}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to delete address')
      }

      setAddresses(addresses.filter(a => a.id !== addressId))

      toast({
        title: 'Success',
        description: 'Address deleted successfully',
      })
    } catch (error: any) {
      console.error('Error deleting address:', error)
      toast({
        title: 'Error',
        description: error.message || 'Failed to delete address',
        variant: 'destructive',
      })
    }
  }

  const handleSetDefaultAddress = async (addressId: string) => {
    if (!customerId) return

    try {
      const response = await fetch(`/api/customers/${customerId}/addresses/${addressId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isDefault: true }),
      })

      if (!response.ok) throw new Error('Failed to set default address')

      setAddresses(addresses.map(a => ({
        ...a,
        isDefault: a.id === addressId
      })))

      toast({
        title: 'Success',
        description: 'Default address updated',
      })
    } catch (error) {
      console.error('Error setting default address:', error)
      toast({
        title: 'Error',
        description: 'Failed to set default address',
        variant: 'destructive',
      })
    }
  }

  return (
    <div className="min-h-screen bg-mesh-dark">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent mb-2">
          My Profile
        </h1>
        <p className="text-muted-foreground">
          Manage your account information, addresses, and view your membership status
        </p>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="bg-gray-900/50 border border-gray-800">
          <TabsTrigger
            value="profile"
            className="data-[state=active]:bg-neon-green/20 data-[state=active]:text-neon-green"
          >
            <User className="w-4 h-4 mr-2" />
            Profile Info
          </TabsTrigger>
          <TabsTrigger
            value="addresses"
            className="data-[state=active]:bg-neon-cyan/20 data-[state=active]:text-neon-cyan"
          >
            <MapPin className="w-4 h-4 mr-2" />
            Addresses
          </TabsTrigger>
          <TabsTrigger
            value="tier"
            className="data-[state=active]:bg-neon-purple/20 data-[state=active]:text-neon-purple"
          >
            <Award className="w-4 h-4 mr-2" />
            Membership
          </TabsTrigger>
          <TabsTrigger
            value="stats"
            className="data-[state=active]:bg-neon-orange/20 data-[state=active]:text-neon-orange"
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            Statistics
          </TabsTrigger>
          <TabsTrigger
            value="settings"
            className="data-[state=active]:bg-neon-purple/20 data-[state=active]:text-neon-purple"
          >
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <div className="max-w-3xl">
            <ProfileForm onSave={handleProfileSave} />
          </div>
        </TabsContent>

        {/* Addresses Tab */}
        <TabsContent value="addresses" className="space-y-6">
          <div className="max-w-4xl">
            <AddressManagement
              addresses={addresses}
              onAdd={handleAddAddress}
              onEdit={handleEditAddress}
              onDelete={handleDeleteAddress}
              onSetDefault={handleSetDefaultAddress}
            />
          </div>
        </TabsContent>

        {/* Membership Tier Tab */}
        <TabsContent value="tier" className="space-y-6">
          <div className="max-w-3xl">
            <CustomerTierDisplay />
          </div>
        </TabsContent>

        {/* Statistics Tab */}
        <TabsContent value="stats" className="space-y-6">
          <AccountStatistics />
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          <div className="max-w-4xl">
            <AccountSettings />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
