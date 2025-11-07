// Email service using Resend
// Install: npm install resend

const RESEND_API_KEY = process.env.RESEND_API_KEY
const FROM_EMAIL = process.env.FROM_EMAIL || 'noreply@yourdomain.com'

interface SendEmailParams {
  to: string
  subject: string
  html: string
}

export async function sendEmail({ to, subject, html }: SendEmailParams) {
  if (!RESEND_API_KEY) {
    console.warn('RESEND_API_KEY not configured. Email not sent.')
    return { success: false, error: 'Email service not configured' }
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RESEND_API_KEY}`
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to,
        subject,
        html
      })
    })

    if (!response.ok) {
      const error = await response.json()
      console.error('Failed to send email:', error)
      return { success: false, error: error.message || 'Failed to send email' }
    }

    const data = await response.json()
    return { success: true, data }
  } catch (error: any) {
    console.error('Error sending email:', error)
    return { success: false, error: error.message || 'Internal error' }
  }
}

// Email Templates

export function orderConfirmationEmail(order: any) {
  const itemsHtml = order.items
    .map(
      (item: any) => `
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">
          ${item.product?.name || item.product_name}
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: center;">
          ${item.quantity}
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right;">
          $${item.price.toFixed(2)}
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right;">
          $${(item.price * item.quantity).toFixed(2)}
        </td>
      </tr>
    `
    )
    .join('')

  return {
    subject: `Order Confirmation - ${order.order_number}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Order Confirmation</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background-color: #2563eb; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; margin: 0;">Order Confirmed!</h1>
          </div>

          <div style="background-color: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px;">
            <p style="font-size: 16px;">Hi ${order.customer_name},</p>

            <p>Thank you for your order! We've received your order and will begin processing it right away.</p>

            <div style="background-color: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h2 style="margin-top: 0; color: #2563eb;">Order Details</h2>
              <p><strong>Order Number:</strong> ${order.order_number}</p>
              <p><strong>Order Date:</strong> ${new Date(order.created_at).toLocaleDateString()}</p>
              <p><strong>Status:</strong> ${order.status}</p>
            </div>

            <h3 style="color: #2563eb;">Items Ordered</h3>
            <table style="width: 100%; border-collapse: collapse; background-color: white; border-radius: 8px; overflow: hidden;">
              <thead>
                <tr style="background-color: #f3f4f6;">
                  <th style="padding: 12px; text-align: left; border-bottom: 2px solid #e5e7eb;">Product</th>
                  <th style="padding: 12px; text-align: center; border-bottom: 2px solid #e5e7eb;">Qty</th>
                  <th style="padding: 12px; text-align: right; border-bottom: 2px solid #e5e7eb;">Price</th>
                  <th style="padding: 12px; text-align: right; border-bottom: 2px solid #e5e7eb;">Total</th>
                </tr>
              </thead>
              <tbody>
                ${itemsHtml}
              </tbody>
            </table>

            <div style="background-color: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <table style="width: 100%;">
                <tr>
                  <td style="padding: 8px 0;">Subtotal:</td>
                  <td style="padding: 8px 0; text-align: right;">$${order.subtotal.toFixed(2)}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0;">Shipping:</td>
                  <td style="padding: 8px 0; text-align: right;">$${order.shipping_cost.toFixed(2)}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0;">Tax:</td>
                  <td style="padding: 8px 0; text-align: right;">$${order.tax.toFixed(2)}</td>
                </tr>
                <tr style="font-size: 18px; font-weight: bold; border-top: 2px solid #e5e7eb;">
                  <td style="padding: 12px 0;">Total:</td>
                  <td style="padding: 12px 0; text-align: right; color: #2563eb;">$${order.total_amount.toFixed(2)}</td>
                </tr>
              </table>
            </div>

            <div style="background-color: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #2563eb;">Shipping Address</h3>
              <p style="margin: 0;">
                ${order.shipping_address?.line1}<br>
                ${order.shipping_address?.line2 ? order.shipping_address.line2 + '<br>' : ''}
                ${order.shipping_address?.city}, ${order.shipping_address?.state} ${order.shipping_address?.postal_code}<br>
                ${order.shipping_address?.country}
              </p>
            </div>

            <p>You can track your order status at any time from your account dashboard.</p>

            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.NEXT_PUBLIC_APP_URL}/orders/${order.id}"
                 style="background-color: #2563eb; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold;">
                View Order
              </a>
            </div>

            <p style="color: #6b7280; font-size: 14px; text-align: center; margin-top: 30px;">
              If you have any questions, please contact our support team.
            </p>
          </div>
        </body>
      </html>
    `
  }
}

export function shippingNotificationEmail(order: any) {
  return {
    subject: `Your order has shipped - ${order.order_number}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Order Shipped</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background-color: #7c3aed; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; margin: 0;">Your Order Has Shipped!</h1>
          </div>

          <div style="background-color: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px;">
            <p style="font-size: 16px;">Hi ${order.customer_name},</p>

            <p>Great news! Your order ${order.order_number} has been shipped and is on its way to you.</p>

            ${
              order.tracking_number
                ? `
            <div style="background-color: white; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center;">
              <h3 style="margin-top: 0; color: #7c3aed;">Tracking Number</h3>
              <p style="font-size: 24px; font-weight: bold; color: #7c3aed; margin: 10px 0;">
                ${order.tracking_number}
              </p>
              <p style="color: #6b7280; font-size: 14px;">
                You can use this number to track your shipment
              </p>
            </div>
            `
                : ''
            }

            <div style="background-color: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #7c3aed;">Order Details</h3>
              <p><strong>Order Number:</strong> ${order.order_number}</p>
              <p><strong>Shipped On:</strong> ${new Date(order.shipped_at).toLocaleDateString()}</p>
            </div>

            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.NEXT_PUBLIC_APP_URL}/orders/${order.id}"
                 style="background-color: #7c3aed; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold;">
                Track Order
              </a>
            </div>

            <p style="color: #6b7280; font-size: 14px; text-align: center; margin-top: 30px;">
              Thank you for shopping with us!
            </p>
          </div>
        </body>
      </html>
    `
  }
}

export function welcomeEmail(user: any) {
  return {
    subject: 'Welcome to our store!',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Welcome</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background-color: #2563eb; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; margin: 0;">Welcome!</h1>
          </div>

          <div style="background-color: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px;">
            <p style="font-size: 16px;">Hi ${user.full_name || 'there'},</p>

            <p>Welcome to our store! We're excited to have you as a member of our community.</p>

            <p>Here's what you can do with your account:</p>

            <ul style="background-color: white; padding: 20px 40px; border-radius: 8px; margin: 20px 0;">
              <li style="margin: 10px 0;">Track your orders in real-time</li>
              <li style="margin: 10px 0;">Save items to your wishlist</li>
              <li style="margin: 10px 0;">Get exclusive member discounts</li>
              <li style="margin: 10px 0;">Earn loyalty points on every purchase</li>
            </ul>

            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.NEXT_PUBLIC_APP_URL}"
                 style="background-color: #2563eb; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold;">
                Start Shopping
              </a>
            </div>

            <p style="color: #6b7280; font-size: 14px; text-align: center; margin-top: 30px;">
              If you have any questions, we're here to help!
            </p>
          </div>
        </body>
      </html>
    `
  }
}

export function reviewRequestEmail(order: any, product: any) {
  return {
    subject: `How was your purchase? - ${product.name}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Review Request</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background-color: #059669; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; margin: 0;">How was your purchase?</h1>
          </div>

          <div style="background-color: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px;">
            <p style="font-size: 16px;">Hi ${order.customer_name},</p>

            <p>We hope you're enjoying your recent purchase! We'd love to hear your feedback.</p>

            <div style="background-color: white; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center;">
              ${product.images?.[0] ? `<img src="${product.images[0]}" alt="${product.name}" style="max-width: 200px; border-radius: 8px;">` : ''}
              <h3 style="margin: 15px 0 5px; color: #059669;">${product.name}</h3>
            </div>

            <p style="text-align: center;">Your review helps other shoppers make informed decisions and helps us improve our products.</p>

            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.NEXT_PUBLIC_APP_URL}/products/${product.id}#reviews"
                 style="background-color: #059669; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold;">
                Write a Review
              </a>
            </div>

            <p style="color: #6b7280; font-size: 14px; text-align: center; margin-top: 30px;">
              Thank you for being a valued customer!
            </p>
          </div>
        </body>
      </html>
    `
  }
}
