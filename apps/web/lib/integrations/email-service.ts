/**
 * Email Service Integration
 * PHASE7.2: Multi-provider email service
 *
 * Supported providers:
 * - Resend (default, recommended)
 * - SendGrid
 * - SMTP (fallback)
 *
 * Features:
 * - Transactional emails
 * - Template support
 * - Batch sending
 * - Email validation
 */

import { Resend } from 'resend'

// Initialize email provider based on environment
const EMAIL_PROVIDER = process.env.EMAIL_PROVIDER || 'resend'

// Lazy initialization to avoid build-time errors
let resend: Resend | null = null
function getResendClient() {
  if (!resend && process.env.RESEND_API_KEY) {
    resend = new Resend(process.env.RESEND_API_KEY)
  }
  return resend
}

export interface EmailParams {
  to: string | string[]
  from?: string
  subject: string
  html?: string
  text?: string
  replyTo?: string
  cc?: string | string[]
  bcc?: string | string[]
  attachments?: Array<{
    filename: string
    content: Buffer | string
    contentType?: string
  }>
  tags?: Array<{ name: string; value: string }>
}

export interface EmailTemplate {
  name: string
  subject: string
  dynamicData?: Record<string, any>
}

/**
 * Send email using configured provider
 */
export async function sendEmail(params: EmailParams): Promise<{ id: string; success: boolean }> {
  const from = params.from || process.env.EMAIL_FROM || 'noreply@egsoundlighting.com'

  if (EMAIL_PROVIDER === 'resend') {
    return await sendEmailViaResend({ ...params, from })
  } else if (EMAIL_PROVIDER === 'sendgrid') {
    return await sendEmailViaSendGrid({ ...params, from })
  } else {
    throw new Error(`Unsupported email provider: ${EMAIL_PROVIDER}`)
  }
}

/**
 * Send email via Resend
 */
async function sendEmailViaResend(params: EmailParams & { from: string }): Promise<{ id: string; success: boolean }> {
  try {
    const client = getResendClient()
    if (!client) {
      throw new Error('Resend client not initialized - missing API key')
    }

    const result = await client.emails.send({
      from: params.from,
      to: Array.isArray(params.to) ? params.to : [params.to],
      subject: params.subject,
      html: params.html,
      text: params.text || params.html || '',
      replyTo: params.replyTo,
      cc: params.cc,
      bcc: params.bcc,
      attachments: params.attachments,
      tags: params.tags,
    })

    if (result.error) {
      console.error('Resend email error:', result.error)
      return { id: '', success: false }
    }

    return { id: result.data?.id || '', success: true }
  } catch (error) {
    console.error('Failed to send email via Resend:', error)
    return { id: '', success: false }
  }
}

/**
 * Send email via SendGrid (alternative provider)
 */
async function sendEmailViaSendGrid(params: EmailParams & { from: string }): Promise<{ id: string; success: boolean }> {
  try {
    // Dynamic import to avoid loading if not used
    const sgMail = (await import('@sendgrid/mail')).default
    sgMail.setApiKey(process.env.SENDGRID_API_KEY!)

    const msg: any = {
      to: params.to,
      from: params.from,
      subject: params.subject,
      html: params.html || params.text,
      text: params.text,
      replyTo: params.replyTo,
      cc: params.cc,
      bcc: params.bcc,
      attachments: params.attachments?.map(att => ({
        filename: att.filename,
        content: Buffer.isBuffer(att.content) ? att.content.toString('base64') : att.content,
        type: att.contentType,
      })),
    }

    const [response] = await sgMail.send(msg)
    return { id: response.headers['x-message-id'] || '', success: true }
  } catch (error) {
    console.error('Failed to send email via SendGrid:', error)
    return { id: '', success: false }
  }
}

/**
 * Predefined email templates
 */

export async function sendOrderConfirmationEmail(params: {
  to: string
  customerName: string
  orderId: string
  orderTotal: number
  items: Array<{ name: string; quantity: number; price: number }>
  deliveryDate?: Date
}): Promise<{ id: string; success: boolean }> {
  const itemsList = params.items
    .map(item => `<li>${item.name} x${item.quantity} - $${item.price.toFixed(2)}</li>`)
    .join('')

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #4f46e5;">Order Confirmation</h1>
      <p>Hi ${params.customerName},</p>
      <p>Thank you for your order! We've received your order and are processing it now.</p>

      <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h2 style="margin-top: 0;">Order Details</h2>
        <p><strong>Order ID:</strong> ${params.orderId}</p>
        <p><strong>Total:</strong> $${params.orderTotal.toFixed(2)}</p>
        ${params.deliveryDate ? `<p><strong>Delivery Date:</strong> ${params.deliveryDate.toLocaleDateString()}</p>` : ''}

        <h3>Items:</h3>
        <ul>${itemsList}</ul>
      </div>

      <p>We'll send you another email when your order ships.</p>
      <p>If you have any questions, please contact us at support@egsoundlighting.com</p>

      <p>Best regards,<br>EG Sound and Lighting Team</p>
    </div>
  `

  return await sendEmail({
    to: params.to,
    subject: `Order Confirmation - ${params.orderId}`,
    html,
    tags: [
      { name: 'category', value: 'order_confirmation' },
      { name: 'orderId', value: params.orderId },
    ],
  })
}

export async function sendQuoteEmail(params: {
  to: string
  customerName: string
  quoteId: string
  packages: Array<{
    name: string
    total: number
    description: string
  }>
  validUntil: Date
}): Promise<{ id: string; success: boolean }> {
  const packagesList = params.packages
    .map(pkg => `
      <div style="border: 1px solid #e5e7eb; padding: 15px; margin: 10px 0; border-radius: 6px;">
        <h3 style="margin-top: 0;">${pkg.name}</h3>
        <p>${pkg.description}</p>
        <p style="font-size: 18px; font-weight: bold; color: #4f46e5;">$${pkg.total.toFixed(2)}</p>
      </div>
    `)
    .join('')

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #4f46e5;">Your Equipment Quote</h1>
      <p>Hi ${params.customerName},</p>
      <p>Thank you for your interest in our equipment! Here's your custom quote:</p>

      <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Quote ID:</strong> ${params.quoteId}</p>
        <p><strong>Valid Until:</strong> ${params.validUntil.toLocaleDateString()}</p>

        <h2>Package Options:</h2>
        ${packagesList}
      </div>

      <p>Ready to proceed? Click the button below to accept this quote:</p>
      <a href="${process.env.NEXT_PUBLIC_APP_URL}/quotes/${params.quoteId}"
         style="display: inline-block; background: #4f46e5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0;">
        View & Accept Quote
      </a>

      <p>Have questions? We're here to help! Reply to this email or call us at (555) 123-4567.</p>

      <p>Best regards,<br>EG Sound and Lighting Team</p>
    </div>
  `

  return await sendEmail({
    to: params.to,
    subject: `Equipment Quote ${params.quoteId}`,
    html,
    tags: [
      { name: 'category', value: 'quote' },
      { name: 'quoteId', value: params.quoteId },
    ],
  })
}

export async function sendPaymentFailedEmail(params: {
  to: string
  customerName: string
  orderId: string
  errorMessage?: string
}): Promise<{ id: string; success: boolean }> {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #dc2626;">Payment Failed</h1>
      <p>Hi ${params.customerName},</p>
      <p>We were unable to process your payment for order ${params.orderId}.</p>

      ${params.errorMessage ? `<p style="color: #dc2626;"><strong>Error:</strong> ${params.errorMessage}</p>` : ''}

      <p>Please update your payment information and try again:</p>
      <a href="${process.env.NEXT_PUBLIC_APP_URL}/customer/orders/${params.orderId}/retry-payment"
         style="display: inline-block; background: #4f46e5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0;">
        Retry Payment
      </a>

      <p>If you continue to experience issues, please contact our support team.</p>

      <p>Best regards,<br>EG Sound and Lighting Team</p>
    </div>
  `

  return await sendEmail({
    to: params.to,
    subject: `Payment Failed - Order ${params.orderId}`,
    html,
    tags: [
      { name: 'category', value: 'payment_failed' },
      { name: 'orderId', value: params.orderId },
    ],
  })
}

export async function sendRentalReminderEmail(params: {
  to: string
  customerName: string
  rentalId: string
  equipmentList: string[]
  pickupDate: Date
  returnDate: Date
}): Promise<{ id: string; success: boolean }> {
  const equipmentListHtml = params.equipmentList
    .map(item => `<li>${item}</li>`)
    .join('')

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #4f46e5;">Rental Reminder</h1>
      <p>Hi ${params.customerName},</p>
      <p>This is a friendly reminder about your upcoming equipment rental.</p>

      <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h2 style="margin-top: 0;">Rental Details</h2>
        <p><strong>Rental ID:</strong> ${params.rentalId}</p>
        <p><strong>Pickup Date:</strong> ${params.pickupDate.toLocaleDateString()} at ${params.pickupDate.toLocaleTimeString()}</p>
        <p><strong>Return Date:</strong> ${params.returnDate.toLocaleDateString()} at ${params.returnDate.toLocaleTimeString()}</p>

        <h3>Equipment:</h3>
        <ul>${equipmentListHtml}</ul>
      </div>

      <p>Please ensure you arrive on time for pickup. Don't forget to bring a valid ID!</p>
      <p>Need to make changes? Contact us at support@egsoundlighting.com or (555) 123-4567.</p>

      <p>Best regards,<br>EG Sound and Lighting Team</p>
    </div>
  `

  return await sendEmail({
    to: params.to,
    subject: `Rental Reminder - ${params.rentalId}`,
    html,
    tags: [
      { name: 'category', value: 'rental_reminder' },
      { name: 'rentalId', value: params.rentalId },
    ],
  })
}

export async function sendRentalConfirmationEmail(params: {
  to: string
  customerName: string
  rentalId: string
  rentalNumber: string
  equipmentName: string
  quantity: number
  rentalStartDate: Date
  rentalEndDate: Date
  total: number
  deliveryMethod: string
}): Promise<{ id: string; success: boolean }> {
  const days = Math.ceil((params.rentalEndDate.getTime() - params.rentalStartDate.getTime()) / (1000 * 60 * 60 * 24)) + 1

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #10b981;">Rental Confirmed!</h1>
      <p>Hi ${params.customerName},</p>
      <p>Great news! Your equipment rental has been confirmed.</p>

      <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h2 style="margin-top: 0;">Rental Details</h2>
        <p><strong>Booking Number:</strong> ${params.rentalNumber}</p>
        <p><strong>Equipment:</strong> ${params.equipmentName}</p>
        <p><strong>Quantity:</strong> ${params.quantity}</p>
        <p><strong>Rental Period:</strong> ${params.rentalStartDate.toLocaleDateString()} - ${params.rentalEndDate.toLocaleDateString()} (${days} days)</p>
        <p><strong>Delivery Method:</strong> ${params.deliveryMethod.charAt(0).toUpperCase() + params.deliveryMethod.slice(1)}</p>
        <p style="font-size: 20px; color: #4f46e5;"><strong>Total:</strong> $${params.total.toFixed(2)}</p>
      </div>

      <h3>What's Next?</h3>
      <ul>
        <li>Our team will prepare your equipment</li>
        <li>We'll notify you when it's ready for ${params.deliveryMethod}</li>
        <li>You can track your rental status anytime</li>
      </ul>

      <a href="${process.env.NEXT_PUBLIC_APP_URL}/customer/rentals/${params.rentalId}"
         style="display: inline-block; background: #4f46e5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0;">
        View Rental Details
      </a>

      <p>Questions? Contact us at support@egsoundlighting.com or (555) 123-4567.</p>

      <p>Best regards,<br>EG Sound and Lighting Team</p>
    </div>
  `

  return await sendEmail({
    to: params.to,
    subject: `Rental Confirmed - ${params.rentalNumber}`,
    html,
    tags: [
      { name: 'category', value: 'rental_confirmation' },
      { name: 'rentalId', value: params.rentalId },
    ],
  })
}

export async function sendRentalReadyEmail(params: {
  to: string
  customerName: string
  rentalNumber: string
  equipmentName: string
  pickupAddress?: string
  pickupInstructions?: string
}): Promise<{ id: string; success: boolean }> {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #10b981;">Your Equipment is Ready!</h1>
      <p>Hi ${params.customerName},</p>
      <p>Good news! Your rental equipment has been prepared and is ready for pickup.</p>

      <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h2 style="margin-top: 0;">Pickup Details</h2>
        <p><strong>Booking Number:</strong> ${params.rentalNumber}</p>
        <p><strong>Equipment:</strong> ${params.equipmentName}</p>
        ${params.pickupAddress ? `<p><strong>Pickup Location:</strong> ${params.pickupAddress}</p>` : ''}
        ${params.pickupInstructions ? `<p><strong>Instructions:</strong> ${params.pickupInstructions}</p>` : ''}
      </div>

      <div style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0;">
        <p style="margin: 0;"><strong>Important:</strong> Please bring a valid ID and arrive during our business hours (9 AM - 6 PM).</p>
      </div>

      <p>We look forward to seeing you soon!</p>

      <p>Best regards,<br>EG Sound and Lighting Team</p>
    </div>
  `

  return await sendEmail({
    to: params.to,
    subject: `Equipment Ready for Pickup - ${params.rentalNumber}`,
    html,
    tags: [
      { name: 'category', value: 'rental_ready' },
      { name: 'rentalNumber', value: params.rentalNumber },
    ],
  })
}

export async function sendRentalReturnConfirmationEmail(params: {
  to: string
  customerName: string
  rentalNumber: string
  equipmentName: string
  returnDate: Date
}): Promise<{ id: string; success: boolean }> {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #10b981;">Return Confirmed</h1>
      <p>Hi ${params.customerName},</p>
      <p>Thank you for returning your rental equipment. We've received and inspected it.</p>

      <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h2 style="margin-top: 0;">Return Details</h2>
        <p><strong>Booking Number:</strong> ${params.rentalNumber}</p>
        <p><strong>Equipment:</strong> ${params.equipmentName}</p>
        <p><strong>Return Date:</strong> ${params.returnDate.toLocaleDateString()}</p>
      </div>

      <p>Everything looks great! Your rental is now complete.</p>
      <p>We hope you enjoyed using our equipment and we look forward to serving you again!</p>

      <a href="${process.env.NEXT_PUBLIC_APP_URL}/equipment"
         style="display: inline-block; background: #4f46e5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0;">
        Browse More Equipment
      </a>

      <p>Best regards,<br>EG Sound and Lighting Team</p>
    </div>
  `

  return await sendEmail({
    to: params.to,
    subject: `Return Confirmed - ${params.rentalNumber}`,
    html,
    tags: [
      { name: 'category', value: 'rental_return' },
      { name: 'rentalNumber', value: params.rentalNumber },
    ],
  })
}

export async function sendWelcomeEmail(params: {
  to: string
  customerName: string
  tier: 'basic' | 'pro' | 'premium'
}): Promise<{ id: string; success: boolean }> {
  const tierBenefits = {
    basic: ['Access to our full equipment catalog', 'Online quote requests', '24/7 customer support'],
    pro: ['5% discount on all rentals', 'Priority equipment reservation', 'Dedicated account manager', 'Free delivery on orders over $500'],
    premium: ['10% discount on all rentals', 'VIP priority reservation', 'Personal equipment consultant', 'Free delivery and setup', 'Extended rental periods'],
  }

  const benefits = tierBenefits[params.tier]
    .map(benefit => `<li style="margin: 8px 0;">${benefit}</li>`)
    .join('')

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #4f46e5;">Welcome to EG Sound and Lighting!</h1>
      <p>Hi ${params.customerName},</p>
      <p>Thank you for joining us! We're excited to help you with all your audio/visual equipment needs.</p>

      <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h2 style="margin-top: 0;">Your ${params.tier.charAt(0).toUpperCase() + params.tier.slice(1)} Tier Benefits:</h2>
        <ul style="list-style: none; padding: 0;">${benefits}</ul>
      </div>

      <p>Ready to get started? Browse our equipment catalog or request a quote:</p>
      <a href="${process.env.NEXT_PUBLIC_APP_URL}/equipment"
         style="display: inline-block; background: #4f46e5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0;">
        Browse Equipment
      </a>

      <p>Questions? Our team is here to help! Contact us anytime at support@egsoundlighting.com</p>

      <p>Best regards,<br>EG Sound and Lighting Team</p>
    </div>
  `

  return await sendEmail({
    to: params.to,
    subject: 'Welcome to EG Sound and Lighting!',
    html,
    tags: [
      { name: 'category', value: 'welcome' },
      { name: 'tier', value: params.tier },
    ],
  })
}

/**
 * Batch email sending
 */
export async function sendBatchEmails(emails: EmailParams[]): Promise<Array<{ id: string; success: boolean }>> {
  return await Promise.all(emails.map(email => sendEmail(email)))
}

/**
 * Email validation
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}
