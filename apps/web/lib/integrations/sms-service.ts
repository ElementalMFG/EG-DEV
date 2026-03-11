/**
 * SMS Notification Service
 * PHASE7.3: SMS notifications via Twilio
 *
 * Features:
 * - Transactional SMS
 * - Bulk SMS
 * - Template support
 * - Phone validation
 * - Delivery status tracking
 */

import twilio from 'twilio'

// Initialize Twilio client
const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
)

const TWILIO_PHONE_NUMBER = process.env.TWILIO_PHONE_NUMBER || ''

export interface SMSParams {
  to: string
  message: string
  from?: string
  statusCallback?: string
}

/**
 * Send SMS message
 */
export async function sendSMS(params: SMSParams): Promise<{ sid: string; success: boolean }> {
  try {
    const message = await twilioClient.messages.create({
      body: params.message,
      to: formatPhoneNumber(params.to),
      from: params.from || TWILIO_PHONE_NUMBER,
      statusCallback: params.statusCallback,
    })

    console.log(`SMS sent to ${params.to}:`, message.sid)
    return { sid: message.sid, success: true }
  } catch (error) {
    console.error('Failed to send SMS:', error)
    return { sid: '', success: false }
  }
}

/**
 * Predefined SMS templates
 */

export async function sendOrderConfirmationSMS(params: {
  to: string
  customerName: string
  orderId: string
  orderTotal: number
}): Promise<{ sid: string; success: boolean }> {
  const message = `Hi ${params.customerName}! Your order ${params.orderId} for $${params.orderTotal.toFixed(2)} has been confirmed. We'll notify you when it ships. - EG Sound & Lighting`

  return await sendSMS({
    to: params.to,
    message,
  })
}

export async function sendDeliveryNotificationSMS(params: {
  to: string
  customerName: string
  orderId: string
  estimatedArrival: string
  driverName?: string
}): Promise<{ sid: string; success: boolean }> {
  const driverInfo = params.driverName ? ` Driver: ${params.driverName}.` : ''
  const message = `Hi ${params.customerName}! Your order ${params.orderId} is on the way! Estimated arrival: ${params.estimatedArrival}.${driverInfo} Track: ${process.env.NEXT_PUBLIC_APP_URL}/track/${params.orderId}`

  return await sendSMS({
    to: params.to,
    message,
  })
}

export async function sendRentalPickupReminderSMS(params: {
  to: string
  customerName: string
  rentalId: string
  pickupDate: Date
  location: string
}): Promise<{ sid: string; success: boolean }> {
  const pickupTime = params.pickupDate.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  const message = `Reminder: ${params.customerName}, your rental ${params.rentalId} is ready for pickup today at ${pickupTime} from ${params.location}. Bring your ID! - EG Sound & Lighting`

  return await sendSMS({
    to: params.to,
    message,
  })
}

export async function sendRentalReturnReminderSMS(params: {
  to: string
  customerName: string
  rentalId: string
  returnDate: Date
  location: string
}): Promise<{ sid: string; success: boolean }> {
  const returnTime = params.returnDate.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  const message = `Reminder: ${params.customerName}, rental ${params.rentalId} is due back today by ${returnTime} at ${params.location}. Late fees apply after this time. - EG Sound & Lighting`

  return await sendSMS({
    to: params.to,
    message,
  })
}

export async function sendRentalConfirmationSMS(params: {
  to: string
  customerName: string
  rentalNumber: string
  equipmentName: string
  total: number
}): Promise<{ sid: string; success: boolean }> {
  const message = `Hi ${params.customerName}! Your rental ${params.rentalNumber} for ${params.equipmentName} is confirmed ($${params.total.toFixed(2)}). We'll notify you when it's ready for pickup. - EG Sound & Lighting`

  return await sendSMS({
    to: params.to,
    message,
  })
}

export async function sendRentalReadySMS(params: {
  to: string
  customerName: string
  rentalNumber: string
  equipmentName: string
}): Promise<{ sid: string; success: boolean }> {
  const message = `Good news ${params.customerName}! Your rental ${params.rentalNumber} (${params.equipmentName}) is ready for pickup. Bring your ID! - EG Sound & Lighting`

  return await sendSMS({
    to: params.to,
    message,
  })
}

export async function sendRentalReturnInitiatedSMS(params: {
  to: string
  customerName: string
  rentalNumber: string
}): Promise<{ sid: string; success: boolean }> {
  const message = `Hi ${params.customerName}! Return initiated for rental ${params.rentalNumber}. We'll inspect your equipment and send confirmation shortly. - EG Sound & Lighting`

  return await sendSMS({
    to: params.to,
    message,
  })
}

export async function sendQuoteReadySMS(params: {
  to: string
  customerName: string
  quoteId: string
}): Promise<{ sid: string; success: boolean }> {
  const message = `Hi ${params.customerName}! Your equipment quote ${params.quoteId} is ready. View it here: ${process.env.NEXT_PUBLIC_APP_URL}/quotes/${params.quoteId} - EG Sound & Lighting`

  return await sendSMS({
    to: params.to,
    message,
  })
}

export async function sendPaymentReminderSMS(params: {
  to: string
  customerName: string
  invoiceId: string
  amountDue: number
  dueDate: Date
}): Promise<{ sid: string; success: boolean }> {
  const dueDateStr = params.dueDate.toLocaleDateString()
  const message = `Hi ${params.customerName}, reminder: Invoice ${params.invoiceId} for $${params.amountDue.toFixed(2)} is due on ${dueDateStr}. Pay now: ${process.env.NEXT_PUBLIC_APP_URL}/invoices/${params.invoiceId} - EG Sound & Lighting`

  return await sendSMS({
    to: params.to,
    message,
  })
}

export async function sendEventDayReminderSMS(params: {
  to: string
  customerName: string
  eventDate: Date
  equipmentList: string[]
}): Promise<{ sid: string; success: boolean }> {
  const eventDateStr = params.eventDate.toLocaleDateString()
  const equipment = params.equipmentList.slice(0, 2).join(', ')
  const more = params.equipmentList.length > 2 ? ` +${params.equipmentList.length - 2} more` : ''

  const message = `Hi ${params.customerName}! Your event is tomorrow (${eventDateStr}). Equipment ready: ${equipment}${more}. Need help? Call (555) 123-4567. - EG Sound & Lighting`

  return await sendSMS({
    to: params.to,
    message,
  })
}

export async function sendMaintenanceAlertSMS(params: {
  to: string
  equipmentName: string
  issue: string
  urgency: 'critical' | 'high' | 'medium' | 'low'
}): Promise<{ sid: string; success: boolean }> {
  const urgencyText = params.urgency === 'critical' ? 'URGENT: ' : params.urgency === 'high' ? 'Important: ' : ''
  const message = `${urgencyText}Maintenance alert for ${params.equipmentName}: ${params.issue}. Check admin dashboard for details. - EG Sound & Lighting`

  return await sendSMS({
    to: params.to,
    message,
  })
}

/**
 * Batch SMS sending
 */
export async function sendBatchSMS(messages: SMSParams[]): Promise<Array<{ sid: string; success: boolean }>> {
  return await Promise.all(messages.map(msg => sendSMS(msg)))
}

/**
 * Phone number validation and formatting
 */
export function formatPhoneNumber(phone: string): string {
  // Remove all non-numeric characters
  const cleaned = phone.replace(/\D/g, '')

  // Add +1 country code if not present (for US numbers)
  if (cleaned.length === 10) {
    return `+1${cleaned}`
  } else if (cleaned.length === 11 && cleaned.startsWith('1')) {
    return `+${cleaned}`
  }

  return phone
}

export function isValidPhoneNumber(phone: string): boolean {
  // Basic validation for US phone numbers
  const cleaned = phone.replace(/\D/g, '')
  return cleaned.length === 10 || (cleaned.length === 11 && cleaned.startsWith('1'))
}

/**
 * Get delivery status of sent SMS
 */
export async function getSMSStatus(messageSid: string): Promise<{
  status: string
  errorCode?: number
  errorMessage?: string
}> {
  try {
    const message = await twilioClient.messages(messageSid).fetch()

    return {
      status: message.status,
      errorCode: message.errorCode || undefined,
      errorMessage: message.errorMessage || undefined,
    }
  } catch (error) {
    console.error('Failed to fetch SMS status:', error)
    return {
      status: 'unknown',
      errorMessage: 'Failed to fetch status',
    }
  }
}

/**
 * Validate phone number with Twilio Lookup API
 */
export async function validatePhoneNumber(phone: string): Promise<{
  valid: boolean
  formatted?: string
  carrier?: string
}> {
  try {
    const lookup = await twilioClient.lookups.v2
      .phoneNumbers(formatPhoneNumber(phone))
      .fetch()

    return {
      valid: lookup.valid || false,
      formatted: lookup.phoneNumber,
      carrier: lookup.callingCountryCode,
    }
  } catch (error) {
    console.error('Phone validation failed:', error)
    return {
      valid: false,
    }
  }
}
