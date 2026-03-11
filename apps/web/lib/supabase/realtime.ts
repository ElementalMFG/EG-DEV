/**
 * Real-time Subscription Helpers
 * Simplified interfaces for Supabase Realtime subscriptions
 */

import { supabase } from './client'
import type { RealtimeChannel, RealtimePostgresChangesPayload } from '@supabase/supabase-js'

// ===========================================================================
// TYPE DEFINITIONS
// ===========================================================================

export type ChangeEvent = 'INSERT' | 'UPDATE' | 'DELETE' | '*'

export interface SubscriptionCallback<T extends { [key: string]: any } = any> {
  (payload: RealtimePostgresChangesPayload<T>): void
}

export interface ChannelManager {
  channel: RealtimeChannel
  unsubscribe: () => Promise<'ok' | 'timed out' | 'error'>
}

// ===========================================================================
// INVENTORY SUBSCRIPTIONS
// ===========================================================================

/**
 * Subscribe to equipment inventory changes
 * Useful for real-time availability updates
 *
 * @example
 * const channel = subscribeToInventory(['eq-123', 'eq-456'], (payload) => {
 *   console.log('Equipment updated:', payload.new)
 *   updateUI(payload.new)
 * })
 *
 * // Cleanup
 * channel.unsubscribe()
 */
export function subscribeToInventory(
  equipmentIds: string[],
  callback: SubscriptionCallback,
  events: ChangeEvent = 'UPDATE'
): ChannelManager {
  const channel = supabase
    .channel(`inventory-${equipmentIds.join('-').slice(0, 50)}`)
    .on(
      'postgres_changes' as any,
      {
        event: events,
        schema: 'public',
        table: 'equipment',
        filter: `id=in.(${equipmentIds.join(',')})`
      },
      callback
    )
    .subscribe()

  return {
    channel,
    unsubscribe: () => channel.unsubscribe()
  }
}

/**
 * Subscribe to all equipment changes in a category
 *
 * @example
 * const channel = subscribeToCategoryInventory('lighting', (payload) => {
 *   refreshCategoryView()
 * })
 */
export function subscribeToCategoryInventory(
  categoryId: string,
  callback: SubscriptionCallback,
  events: ChangeEvent = '*'
): ChannelManager {
  const channel = supabase
    .channel(`category-inventory-${categoryId}`)
    .on(
      'postgres_changes' as any,
      {
        event: events,
        schema: 'public',
        table: 'equipment',
        filter: `category_id=eq.${categoryId}`
      },
      callback
    )
    .subscribe()

  return {
    channel,
    unsubscribe: () => channel.unsubscribe()
  }
}

// ===========================================================================
// ORDER SUBSCRIPTIONS
// ===========================================================================

/**
 * Subscribe to customer's own orders
 * Customer-facing realtime order updates
 *
 * @example
 * const channel = subscribeToCustomerOrders(customerId, (payload) => {
 *   if (payload.eventType === 'UPDATE') {
 *     toast.success(`Order ${payload.new.order_number} updated to ${payload.new.status}`)
 *   }
 * })
 */
export function subscribeToCustomerOrders(
  customerId: string,
  callback: SubscriptionCallback,
  events: ChangeEvent = '*'
): ChannelManager {
  const channel = supabase
    .channel(`customer-orders-${customerId}`)
    .on(
      'postgres_changes' as any,
      {
        event: events,
        schema: 'public',
        table: 'orders',
        filter: `customer_id=eq.${customerId}`
      },
      callback
    )
    .subscribe()

  return {
    channel,
    unsubscribe: () => channel.unsubscribe()
  }
}

/**
 * Subscribe to specific order updates
 * Track single order in real-time
 *
 * @example
 * const channel = subscribeToOrder(orderId, (payload) => {
 *   setOrder(payload.new)
 * })
 */
export function subscribeToOrder(
  orderId: string,
  callback: SubscriptionCallback,
  events: ChangeEvent = 'UPDATE'
): ChannelManager {
  const channel = supabase
    .channel(`order-${orderId}`)
    .on(
      'postgres_changes' as any,
      {
        event: events,
        schema: 'public',
        table: 'orders',
        filter: `id=eq.${orderId}`
      },
      callback
    )
    .subscribe()

  return {
    channel,
    unsubscribe: () => channel.unsubscribe()
  }
}

/**
 * Subscribe to all orders (admin only)
 * Real-time order monitoring dashboard
 *
 * @example
 * const channel = subscribeToAllOrders((payload) => {
 *   if (payload.eventType === 'INSERT') {
 *     playNotificationSound()
 *     showNewOrderBadge()
 *   }
 * })
 */
export function subscribeToAllOrders(
  callback: SubscriptionCallback,
  events: ChangeEvent = '*'
): ChannelManager {
  const channel = supabase
    .channel('all-orders')
    .on(
      'postgres_changes' as any,
      {
        event: events,
        schema: 'public',
        table: 'orders'
      },
      callback
    )
    .subscribe()

  return {
    channel,
    unsubscribe: () => channel.unsubscribe()
  }
}

// ===========================================================================
// RENTAL SUBSCRIPTIONS
// ===========================================================================

/**
 * Subscribe to customer's rentals
 * Real-time rental status updates
 *
 * @example
 * const channel = subscribeToCustomerRentals(customerId, (payload) => {
 *   if (payload.new.status === 'ready_for_pickup') {
 *     showPickupNotification(payload.new)
 *   }
 * })
 */
export function subscribeToCustomerRentals(
  customerId: string,
  callback: SubscriptionCallback,
  events: ChangeEvent = '*'
): ChannelManager {
  const channel = supabase
    .channel(`customer-rentals-${customerId}`)
    .on(
      'postgres_changes' as any,
      {
        event: events,
        schema: 'public',
        table: 'rentals',
        filter: `customer_id=eq.${customerId}`
      },
      callback
    )
    .subscribe()

  return {
    channel,
    unsubscribe: () => channel.unsubscribe()
  }
}

/**
 * Subscribe to rental availability calendar
 * Real-time availability updates for date range
 *
 * @example
 * const channel = subscribeToRentalAvailability((payload) => {
 *   refreshCalendar()
 * })
 */
export function subscribeToRentalAvailability(
  callback: SubscriptionCallback,
  events: ChangeEvent = '*'
): ChannelManager {
  const channel = supabase
    .channel('rental-availability')
    .on(
      'postgres_changes' as any,
      {
        event: events,
        schema: 'public',
        table: 'rental_availability'
      },
      callback
    )
    .subscribe()

  return {
    channel,
    unsubscribe: () => channel.unsubscribe()
  }
}

// ===========================================================================
// NOTIFICATION SUBSCRIPTIONS
// ===========================================================================

/**
 * Subscribe to customer notifications
 * Real-time notification bell updates
 *
 * @example
 * const channel = subscribeToNotifications(customerId, (payload) => {
 *   addNotification(payload.new)
 *   incrementBadgeCount()
 *   showToast(payload.new.title)
 * })
 */
export function subscribeToNotifications(
  customerId: string,
  callback: SubscriptionCallback
): ChannelManager {
  const channel = supabase
    .channel(`customer-notifications-${customerId}`)
    .on(
      'postgres_changes' as any,
      {
        event: 'INSERT',
        schema: 'public',
        table: 'customer_notifications',
        filter: `customer_id=eq.${customerId}`
      },
      callback
    )
    .subscribe()

  return {
    channel,
    unsubscribe: () => channel.unsubscribe()
  }
}

/**
 * Subscribe to notification status changes
 * Track when notifications are read
 *
 * @example
 * const channel = subscribeToNotificationUpdates(customerId, (payload) => {
 *   if (payload.new.status === 'read') {
 *     decrementUnreadCount()
 *   }
 * })
 */
export function subscribeToNotificationUpdates(
  customerId: string,
  callback: SubscriptionCallback
): ChannelManager {
  const channel = supabase
    .channel(`notification-updates-${customerId}`)
    .on(
      'postgres_changes' as any,
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'customer_notifications',
        filter: `customer_id=eq.${customerId}`
      },
      callback
    )
    .subscribe()

  return {
    channel,
    unsubscribe: () => channel.unsubscribe()
  }
}

// ===========================================================================
// CART SUBSCRIPTIONS
// ===========================================================================

/**
 * Subscribe to shopping cart changes
 * Sync cart across multiple tabs/devices
 *
 * @example
 * const channel = subscribeToCart(customerId, (payload) => {
 *   refreshCartItems()
 *   updateCartBadge()
 * })
 */
export function subscribeToCart(
  customerId: string,
  callback: SubscriptionCallback,
  events: ChangeEvent = '*'
): ChannelManager {
  const channel = supabase
    .channel(`cart-${customerId}`)
    .on(
      'postgres_changes' as any,
      {
        event: events,
        schema: 'public',
        table: 'shopping_cart',
        filter: `customer_id=eq.${customerId}`
      },
      callback
    )
    .subscribe()

  return {
    channel,
    unsubscribe: () => channel.unsubscribe()
  }
}

// ===========================================================================
// PAYMENT SUBSCRIPTIONS
// ===========================================================================

/**
 * Subscribe to payment status changes
 * Real-time payment confirmation
 *
 * @example
 * const channel = subscribeToPayments(customerId, (payload) => {
 *   if (payload.new.status === 'succeeded') {
 *     showSuccessModal()
 *     redirectToConfirmation()
 *   }
 * })
 */
export function subscribeToPayments(
  customerId: string,
  callback: SubscriptionCallback,
  events: ChangeEvent = 'UPDATE'
): ChannelManager {
  const channel = supabase
    .channel(`payments-${customerId}`)
    .on(
      'postgres_changes' as any,
      {
        event: events,
        schema: 'public',
        table: 'payments',
        filter: `customer_id=eq.${customerId}`
      },
      callback
    )
    .subscribe()

  return {
    channel,
    unsubscribe: () => channel.unsubscribe()
  }
}

// ===========================================================================
// LEAD SUBSCRIPTIONS (Admin)
// ===========================================================================

/**
 * Subscribe to new leads
 * Admin notification for new lead submissions
 *
 * @example
 * const channel = subscribeToNewLeads((payload) => {
 *   playNotificationSound()
 *   showNewLeadModal(payload.new)
 * })
 */
export function subscribeToNewLeads(
  callback: SubscriptionCallback
): ChannelManager {
  const channel = supabase
    .channel('new-leads')
    .on(
      'postgres_changes' as any,
      {
        event: 'INSERT',
        schema: 'public',
        table: 'leads'
      },
      callback
    )
    .subscribe()

  return {
    channel,
    unsubscribe: () => channel.unsubscribe()
  }
}

// ===========================================================================
// PRESENCE SUBSCRIPTIONS
// ===========================================================================

/**
 * Track user presence (who's online)
 * For admin dashboard or collaborative features
 *
 * @example
 * const channel = trackUserPresence(userId, userMetadata, {
 *   onJoin: (key, user) => addOnlineUser(user),
 *   onLeave: (key) => removeOnlineUser(key)
 * })
 */
export interface PresenceUser {
  user_id: string
  username: string
  role: string
  [key: string]: any
}

export interface PresenceCallbacks {
  onJoin?: (key: string, user: PresenceUser) => void
  onLeave?: (key: string, currentUsers: PresenceUser[]) => void
  onSync?: () => void
}

export function trackUserPresence(
  userId: string,
  userMetadata: PresenceUser,
  callbacks: PresenceCallbacks = {}
): ChannelManager {
  const channel = supabase.channel('online-users', {
    config: {
      presence: {
        key: userId
      }
    }
  })

  // Track presence
  channel
    .on('presence', { event: 'sync' }, () => {
      const state = channel.presenceState()
      callbacks.onSync?.()
    })
    .on('presence', { event: 'join' }, ({ key, newPresences }) => {
      callbacks.onJoin?.(key, newPresences[0] as any as PresenceUser)
    })
    .on('presence', { event: 'leave' }, ({ key, leftPresences }) => {
      const state = channel.presenceState()
      const currentUsers = Object.values(state).flat() as any as PresenceUser[]
      callbacks.onLeave?.(key, currentUsers)
    })
    .subscribe(async (status) => {
      if (status === 'SUBSCRIBED') {
        await channel.track(userMetadata)
      }
    })

  return {
    channel,
    unsubscribe: () => channel.unsubscribe()
  }
}

// ===========================================================================
// BROADCAST SUBSCRIPTIONS
// ===========================================================================

/**
 * Create broadcast channel for real-time messaging
 * For features like live chat, collaborative editing, etc.
 *
 * @example
 * const channel = createBroadcastChannel('order-chat-123', (payload) => {
 *   addMessage(payload)
 * })
 *
 * // Send message
 * channel.channel.send({
 *   type: 'broadcast',
 *   event: 'message',
 *   payload: { text: 'Hello', userId: '123' }
 * })
 */
export function createBroadcastChannel(
  channelName: string,
  callback: (payload: any) => void
): ChannelManager {
  const channel = supabase
    .channel(channelName)
    .on('broadcast', { event: 'message' }, callback)
    .subscribe()

  return {
    channel,
    unsubscribe: () => channel.unsubscribe()
  }
}

// ===========================================================================
// UTILITY FUNCTIONS
// ===========================================================================

/**
 * Unsubscribe from multiple channels at once
 *
 * @example
 * const channels = [
 *   subscribeToOrders(customerId, handleOrders),
 *   subscribeToNotifications(customerId, handleNotifications)
 * ]
 *
 * // Later cleanup
 * unsubscribeAll(channels)
 */
export async function unsubscribeAll(channels: ChannelManager[]): Promise<void> {
  await Promise.all(channels.map(c => c.unsubscribe()))
}

/**
 * Check if channel is subscribed
 */
export function isChannelSubscribed(channel: RealtimeChannel): boolean {
  return channel.state === 'joined'
}

/**
 * Get channel subscription status
 */
export function getChannelStatus(channel: RealtimeChannel): string {
  return channel.state
}

// ===========================================================================
// EXAMPLE USAGE IN COMPONENTS
// ===========================================================================

/**
 * React Hook Example:
 *
 * import { useEffect, useState } from 'react'
 * import { subscribeToCustomerOrders } from '@/lib/supabase/realtime'
 *
 * export function OrdersList({ customerId }: { customerId: string }) {
 *   const [orders, setOrders] = useState([])
 *
 *   useEffect(() => {
 *     const channel = subscribeToCustomerOrders(customerId, (payload) => {
 *       console.log('Order updated:', payload)
 *       // Refresh orders or update specific order in state
 *       setOrders(prev => updateOrder(prev, payload.new))
 *     })
 *
 *     return () => {
 *       channel.unsubscribe()
 *     }
 *   }, [customerId])
 *
 *   return <div>{/* Render orders *\/}</div>
 * }
 *
 *
 * Multiple Subscriptions Example:
 *
 * useEffect(() => {
 *   const channels = [
 *     subscribeToCustomerOrders(customerId, handleOrders),
 *     subscribeToNotifications(customerId, handleNotifications),
 *     subscribeToCustomerRentals(customerId, handleRentals)
 *   ]
 *
 *   return () => {
 *     unsubscribeAll(channels)
 *   }
 * }, [customerId])
 */
