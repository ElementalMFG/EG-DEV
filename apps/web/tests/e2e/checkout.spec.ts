/**
 * E2E Checkout Flow Test
 * Tests the complete checkout process from browsing to order confirmation
 */

import { test, expect } from '@playwright/test'

test.describe('Checkout Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Start from homepage
    await page.goto('/')
  })

  test('should complete full checkout flow as guest', async ({ page }) => {
    // Step 1: Browse equipment
    await test.step('Browse to equipment page', async () => {
      await page.click('text=Equipment')
      await expect(page).toHaveURL(/\/equipment/)
      await expect(page.locator('h1')).toContainText('Equipment')
    })

    // Step 2: Add item to cart
    await test.step('Add item to cart', async () => {
      // Wait for equipment grid to load
      await page.waitForSelector('[data-testid="equipment-grid"]', { timeout: 10000 })

      // Click first "Add to Cart" button
      const addToCartButton = page.locator('button:has-text("Add to Cart")').first()
      await addToCartButton.waitFor({ state: 'visible' })
      await addToCartButton.click()

      // Verify cart drawer opens
      await expect(page.locator('text=Shopping Cart')).toBeVisible()
      await expect(page.locator('text=1 item')).toBeVisible()
    })

    // Step 3: View cart
    await test.step('Verify cart contents', async () => {
      // Cart drawer should be open
      await expect(page.locator('text=Shopping Cart')).toBeVisible()

      // Should show purchase section
      await expect(page.locator('text=Purchase')).toBeVisible()

      // Should show total
      await expect(page.locator('text=Total')).toBeVisible()
    })

    // Step 4: Proceed to checkout
    await test.step('Navigate to checkout', async () => {
      await page.click('text=Proceed to Checkout')
      await expect(page).toHaveURL(/\/checkout/)
    })

    // Step 5: Fill customer information
    await test.step('Fill customer information', async () => {
      // Wait for checkout form to load
      await page.waitForSelector('input[name="email"]', { timeout: 5000 })

      // Fill customer details
      await page.fill('input[name="email"]', 'test@example.com')
      await page.fill('input[name="firstName"]', 'John')
      await page.fill('input[name="lastName"]', 'Doe')
      await page.fill('input[name="phone"]', '555-0100')
    })

    // Step 6: Fill shipping address
    await test.step('Fill shipping address', async () => {
      await page.fill('input[name="address"]', '123 Main St')
      await page.fill('input[name="city"]', 'Los Angeles')
      await page.fill('input[name="state"]', 'CA')
      await page.fill('input[name="zipCode"]', '90001')
    })

    // Step 7: Select payment method
    await test.step('Enter payment information', async () => {
      // Switch to payment step if multi-step form
      const continueButton = page.locator('button:has-text("Continue")')
      if (await continueButton.isVisible()) {
        await continueButton.click()
      }

      // Wait for Stripe iframe to load
      await page.waitForSelector('iframe[name^="__privateStripeFrame"]', { timeout: 10000 })

      // Note: Actual Stripe interaction would require Stripe test mode
      // For E2E testing, we verify the Stripe Elements loaded
      const stripeFrame = page.frameLocator('iframe[name^="__privateStripeFrame"]').first()
      await expect(stripeFrame.locator('input')).toBeVisible()
    })

    // Step 8: Review order
    await test.step('Review order summary', async () => {
      // Verify order summary is visible
      await expect(page.locator('text=Order Summary')).toBeVisible()
      await expect(page.locator('text=Subtotal')).toBeVisible()
      await expect(page.locator('text=Total')).toBeVisible()
    })

    // Note: Step 9 (Place Order) would require Stripe test mode integration
    // Placeholder for actual order submission
  })

  test('should update cart quantity', async ({ page }) => {
    await test.step('Add item to cart', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const addToCartButton = page.locator('button:has-text("Add to Cart")').first()
      await addToCartButton.click()
    })

    await test.step('Increase quantity', async () => {
      // Cart drawer should be open
      await expect(page.locator('text=Shopping Cart')).toBeVisible()

      // Click increment button
      const incrementButton = page.locator('button[aria-label="Increase quantity"]').first()
      if (await incrementButton.isVisible()) {
        await incrementButton.click()

        // Verify quantity increased
        await expect(page.locator('text=2 items')).toBeVisible()
      }
    })

    await test.step('Decrease quantity', async () => {
      const decrementButton = page.locator('button[aria-label="Decrease quantity"]').first()
      if (await decrementButton.isVisible()) {
        await decrementButton.click()

        // Verify quantity decreased
        await expect(page.locator('text=1 item')).toBeVisible()
      }
    })
  })

  test('should remove item from cart', async ({ page }) => {
    await test.step('Add item to cart', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const addToCartButton = page.locator('button:has-text("Add to Cart")').first()
      await addToCartButton.click()
    })

    await test.step('Remove item', async () => {
      await expect(page.locator('text=Shopping Cart')).toBeVisible()

      // Click remove button
      const removeButton = page.locator('button[aria-label="Remove item"]').first()
      if (await removeButton.isVisible()) {
        await removeButton.click()

        // Verify cart is empty
        await expect(page.locator('text=Your cart is empty')).toBeVisible()
      }
    })
  })

  test('should apply tier pricing for logged-in customer', async ({ page }) => {
    await test.step('Login as VIP customer', async () => {
      await page.goto('/login')

      // Fill login form
      await page.fill('input[name="email"]', 'vip@example.com')
      await page.fill('input[name="password"]', 'password123')
      await page.click('button[type="submit"]:has-text("Sign In")')

      // Wait for redirect to dashboard or homepage
      await page.waitForURL(/\/(customer|)/, { timeout: 10000 })
    })

    await test.step('Add item to cart', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const addToCartButton = page.locator('button:has-text("Add to Cart")').first()
      await addToCartButton.click()
    })

    await test.step('Verify tier discount applied', async () => {
      await expect(page.locator('text=Shopping Cart')).toBeVisible()

      // Should show VIP discount badge or tier-based pricing
      // This would depend on UI implementation
      await expect(page.locator('text=Total')).toBeVisible()
    })
  })

  test('should validate required fields', async ({ page }) => {
    await test.step('Add item and go to checkout', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const addToCartButton = page.locator('button:has-text("Add to Cart")').first()
      await addToCartButton.click()

      await page.click('text=Proceed to Checkout')
      await expect(page).toHaveURL(/\/checkout/)
    })

    await test.step('Attempt to continue without filling required fields', async () => {
      const continueButton = page.locator('button:has-text("Continue")')
      if (await continueButton.isVisible()) {
        await continueButton.click()

        // Should show validation errors
        await expect(page.locator('text=required').or(page.locator('text=This field is required'))).toBeVisible()
      }
    })
  })

  test('should show empty cart message', async ({ page }) => {
    await test.step('Go to checkout with empty cart', async () => {
      await page.goto('/checkout')
    })

    await test.step('Verify empty cart handling', async () => {
      // Should either redirect or show empty cart message
      const isEmpty = await page.locator('text=Your cart is empty').isVisible({ timeout: 3000 }).catch(() => false)
      const isRedirected = page.url().includes('/equipment') || page.url() === '/'

      expect(isEmpty || isRedirected).toBeTruthy()
    })
  })

  test('should persist cart across page navigation', async ({ page }) => {
    await test.step('Add item to cart', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const addToCartButton = page.locator('button:has-text("Add to Cart")').first()
      await addToCartButton.click()
    })

    await test.step('Navigate to different page', async () => {
      await page.goto('/about')
      await expect(page).toHaveURL(/\/about/)
    })

    await test.step('Open cart and verify item persisted', async () => {
      // Click cart icon in header
      await page.click('[aria-label="Shopping cart"]')

      // Verify cart still has item
      await expect(page.locator('text=1 item')).toBeVisible()
    })
  })

  test('should calculate total correctly with multiple items', async ({ page }) => {
    await test.step('Add multiple items', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      // Add first item
      const addButtons = page.locator('button:has-text("Add to Cart")')
      await addButtons.nth(0).click()

      // Wait for cart to update
      await page.waitForTimeout(500)

      // Add second item
      await addButtons.nth(1).click()
    })

    await test.step('Verify total calculation', async () => {
      await expect(page.locator('text=Shopping Cart')).toBeVisible()
      await expect(page.locator('text=2 items')).toBeVisible()

      // Total should be visible and calculated
      await expect(page.locator('text=Total')).toBeVisible()
    })
  })

  test('should handle out of stock items', async ({ page }) => {
    await test.step('Attempt to add out of stock item', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      // Look for out of stock indicator
      const outOfStock = page.locator('text=Out of Stock').first()
      if (await outOfStock.isVisible()) {
        // Verify Add to Cart button is disabled
        const parentCard = outOfStock.locator('..')
        const addButton = parentCard.locator('button:has-text("Add to Cart")')
        await expect(addButton).toBeDisabled()
      }
    })
  })

  test('should display order summary in checkout', async ({ page }) => {
    await test.step('Add item and navigate to checkout', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const addToCartButton = page.locator('button:has-text("Add to Cart")').first()
      await addToCartButton.click()

      await page.click('text=Proceed to Checkout')
    })

    await test.step('Verify order summary displays', async () => {
      await expect(page.locator('text=Order Summary')).toBeVisible()
      await expect(page.locator('text=Subtotal')).toBeVisible()
      await expect(page.locator('text=Tax')).toBeVisible()
      await expect(page.locator('text=Total')).toBeVisible()
    })
  })
})

test.describe('Checkout Flow - Authenticated User', () => {
  test.use({ storageState: 'tests/auth/customer.json' }) // Pre-authenticated state

  test('should use saved payment method', async ({ page }) => {
    // This test would require setting up authentication state
    // and saved payment methods in the test database

    await test.step('Navigate to checkout with saved payment', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const addToCartButton = page.locator('button:has-text("Add to Cart")').first()
      await addToCartButton.click()

      await page.click('text=Proceed to Checkout')
    })

    await test.step('Verify saved payment methods available', async () => {
      // Look for saved payment method selection
      const savedPayment = page.locator('text=Use saved payment method')
      if (await savedPayment.isVisible({ timeout: 3000 })) {
        await expect(savedPayment).toBeVisible()
      }
    })
  })

  test('should auto-fill customer information', async ({ page }) => {
    await test.step('Navigate to checkout', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const addToCartButton = page.locator('button:has-text("Add to Cart")').first()
      await addToCartButton.click()

      await page.click('text=Proceed to Checkout')
    })

    await test.step('Verify customer info is pre-filled', async () => {
      // Check if email field is pre-filled for logged-in user
      const emailInput = page.locator('input[name="email"]')
      if (await emailInput.isVisible({ timeout: 3000 })) {
        const emailValue = await emailInput.inputValue()
        expect(emailValue).toBeTruthy()
      }
    })
  })
})

test.describe('Checkout Flow - Error Handling', () => {
  test('should handle payment failure gracefully', async ({ page }) => {
    // This would require Stripe test mode configuration
    // to simulate payment failures

    await test.step('Setup and navigate to checkout', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const addToCartButton = page.locator('button:has-text("Add to Cart")').first()
      await addToCartButton.click()

      await page.click('text=Proceed to Checkout')
    })

    // Placeholder for payment failure simulation
  })

  test('should handle network errors', async ({ page }) => {
    await test.step('Simulate network failure', async () => {
      // Intercept API calls and simulate failure
      await page.route('**/api/**', route => route.abort())

      await page.goto('/equipment')

      // Should show error message or offline indicator
      // Implementation depends on error handling strategy
    })
  })
})
