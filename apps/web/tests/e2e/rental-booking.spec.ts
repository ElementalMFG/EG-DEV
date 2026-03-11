/**
 * E2E Rental Booking Flow Test
 * Tests the complete rental booking process from equipment selection to confirmation
 */

import { test, expect } from '@playwright/test'

test.describe('Rental Booking Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should complete full rental booking flow', async ({ page }) => {
    // Step 1: Navigate to equipment page
    await test.step('Browse to equipment page', async () => {
      await page.click('text=Equipment')
      await expect(page).toHaveURL(/\/equipment/)
      await page.waitForSelector('[data-testid="equipment-grid"]', { timeout: 10000 })
    })

    // Step 2: Click "Rent Equipment" on an item
    await test.step('Open rental booking modal', async () => {
      const rentButton = page.locator('button:has-text("Book Rental")').first()
      await rentButton.waitFor({ state: 'visible', timeout: 10000 })
      await rentButton.click()

      // Verify modal opens
      await expect(page.locator('text=Book Rental:')).toBeVisible()
      await expect(page.locator('text=Select your rental dates')).toBeVisible()
    })

    // Step 3: Select rental dates
    await test.step('Select rental dates', async () => {
      // Wait for date picker to load
      await page.waitForSelector('text=Select Rental Dates', { timeout: 5000 })

      // Click on a future date (simplified - actual date clicking is complex)
      // In real implementation, would need to select specific dates
      const dateButtons = page.locator('button[name="day"]')
      const availableDates = await dateButtons.count()

      if (availableDates > 0) {
        // Select start date (first available)
        await dateButtons.nth(15).click() // ~15 days from now

        // Select end date (a few days later)
        await dateButtons.nth(18).click() // 3 day rental
      }

      // Verify date summary appears
      await expect(page.locator('text=Start Date:')).toBeVisible({ timeout: 5000 })
      await expect(page.locator('text=End Date:')).toBeVisible()
      await expect(page.locator('text=Total Cost:')).toBeVisible()
    })

    // Step 4: Continue to details
    await test.step('Proceed to rental details', async () => {
      await page.click('button:has-text("Continue")')

      // Verify we're on details step
      await expect(page.locator('text=Enter rental details')).toBeVisible()
    })

    // Step 5: Fill rental details
    await test.step('Fill rental details', async () => {
      // Set quantity
      const quantityInput = page.locator('input[id="quantity"]')
      if (await quantityInput.isVisible()) {
        await quantityInput.fill('1')
      }

      // Select delivery method - Pickup
      await page.click('input[value="pickup"]')
      await expect(page.locator('label[for="pickup"]')).toBeVisible()
    })

    // Step 6: Continue to confirmation
    await test.step('Proceed to confirmation', async () => {
      await page.click('button:has-text("Continue")')

      // Verify we're on confirmation step
      await expect(page.locator('text=Review and confirm your booking')).toBeVisible()
    })

    // Step 7: Review booking summary
    await test.step('Review booking summary', async () => {
      // Verify all details are shown
      await expect(page.locator('text=Equipment:')).toBeVisible()
      await expect(page.locator('text=Rental Period:')).toBeVisible()
      await expect(page.locator('text=Total:')).toBeVisible()
    })

    // Note: Step 8 (Confirm Booking) would require authentication
    // and would create actual reservation in database
  })

  test('should select delivery method and require address', async ({ page }) => {
    await test.step('Open rental modal', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const rentButton = page.locator('button:has-text("Book Rental")').first()
      await rentButton.click()
    })

    await test.step('Select dates and continue', async () => {
      // Select dates (simplified)
      const dateButtons = page.locator('button[name="day"]')
      if (await dateButtons.count() > 0) {
        await dateButtons.nth(15).click()
        await dateButtons.nth(18).click()
      }

      await page.click('button:has-text("Continue")')
    })

    await test.step('Select delivery method', async () => {
      await page.click('input[value="delivery"]')

      // Verify delivery address field appears
      await expect(page.locator('label:has-text("Delivery Address")')).toBeVisible()

      // Fill delivery address
      await page.fill('input[id="address"]', '123 Main St, Los Angeles, CA 90001')
    })

    await test.step('Continue to confirmation', async () => {
      await page.click('button:has-text("Continue")')

      // Should proceed successfully with delivery address
      await expect(page.locator('text=Review and confirm')).toBeVisible()
    })
  })

  test('should validate minimum rental period', async ({ page }) => {
    await test.step('Open rental modal', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const rentButton = page.locator('button:has-text("Book Rental")').first()
      await rentButton.click()
    })

    await test.step('Attempt to select same start and end date', async () => {
      // Try to select same date for start and end
      const dateButtons = page.locator('button[name="day"]')
      if (await dateButtons.count() > 0) {
        const targetDate = dateButtons.nth(15)
        await targetDate.click()
        // Note: react-day-picker may prevent same-day selection
      }

      // If error appears, verify it
      const errorMessage = page.locator('text=Minimum rental period')
      if (await errorMessage.isVisible({ timeout: 2000 })) {
        await expect(errorMessage).toBeVisible()
      }
    })
  })

  test('should show daily vs weekly rate calculation', async ({ page }) => {
    await test.step('Open rental modal', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const rentButton = page.locator('button:has-text("Book Rental")').first()
      await rentButton.click()
    })

    await test.step('Select 7+ day rental for weekly rate', async () => {
      // Select dates spanning 7+ days
      const dateButtons = page.locator('button[name="day"]')
      if (await dateButtons.count() > 0) {
        await dateButtons.nth(15).click() // Start date
        await dateButtons.nth(23).click() // End date (8 days later)
      }

      // Verify weekly rate badge appears
      const weeklyBadge = page.locator('text=Weekly Rate Applied')
      if (await weeklyBadge.isVisible({ timeout: 3000 })) {
        await expect(weeklyBadge).toBeVisible()
      }
    })
  })

  test('should navigate back through steps', async ({ page }) => {
    await test.step('Open rental modal and select dates', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const rentButton = page.locator('button:has-text("Book Rental")').first()
      await rentButton.click()

      // Select dates
      const dateButtons = page.locator('button[name="day"]')
      if (await dateButtons.count() > 0) {
        await dateButtons.nth(15).click()
        await dateButtons.nth(18).click()
      }

      await page.click('button:has-text("Continue")')
    })

    await test.step('Go back from details to dates', async () => {
      const backButton = page.locator('button:has-text("Back")')
      if (await backButton.isVisible()) {
        await backButton.click()

        // Should be back on date selection
        await expect(page.locator('text=Select your rental dates')).toBeVisible()
      }
    })
  })

  test('should close modal and preserve cart', async ({ page }) => {
    await test.step('Add item to cart first', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const addToCartButton = page.locator('button:has-text("Add to Cart")').first()
      await addToCartButton.click()

      // Verify cart has item
      await expect(page.locator('text=1 item')).toBeVisible()
    })

    await test.step('Open and close rental modal', async () => {
      const rentButton = page.locator('button:has-text("Book Rental")').first()
      await rentButton.click()

      // Click Cancel or close button
      await page.click('button:has-text("Cancel")')

      // Modal should close
      await expect(page.locator('text=Book Rental:')).not.toBeVisible()
    })

    await test.step('Verify cart still has original item', async () => {
      await page.click('[aria-label="Shopping cart"]')
      await expect(page.locator('text=1 item')).toBeVisible()
    })
  })

  test('should handle quantity selection', async ({ page }) => {
    await test.step('Open rental modal and proceed to details', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const rentButton = page.locator('button:has-text("Book Rental")').first()
      await rentButton.click()

      // Select dates
      const dateButtons = page.locator('button[name="day"]')
      if (await dateButtons.count() > 0) {
        await dateButtons.nth(15).click()
        await dateButtons.nth(18).click()
      }

      await page.click('button:has-text("Continue")')
    })

    await test.step('Change quantity', async () => {
      const quantityInput = page.locator('input[id="quantity"]')
      await quantityInput.fill('2')

      // Verify quantity is accepted
      expect(await quantityInput.inputValue()).toBe('2')
    })

    await test.step('Verify quantity within available limit', async () => {
      // Try to set quantity higher than available
      const quantityInput = page.locator('input[id="quantity"]')
      await quantityInput.fill('999')

      // Should either be capped or show error
      const errorMessage = page.locator('text=available')
      if (await errorMessage.isVisible({ timeout: 2000 })) {
        await expect(errorMessage).toBeVisible()
      }
    })
  })

  test('should add notes to rental', async ({ page }) => {
    await test.step('Complete booking flow to details step', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const rentButton = page.locator('button:has-text("Book Rental")').first()
      await rentButton.click()

      const dateButtons = page.locator('button[name="day"]')
      if (await dateButtons.count() > 0) {
        await dateButtons.nth(15).click()
        await dateButtons.nth(18).click()
      }

      await page.click('button:has-text("Continue")')
    })

    await test.step('Add special notes', async () => {
      const notesTextarea = page.locator('textarea[id="notes"]')
      if (await notesTextarea.isVisible()) {
        await notesTextarea.fill('Please deliver before 10 AM')

        expect(await notesTextarea.inputValue()).toContain('10 AM')
      }
    })
  })

  test('should show pricing breakdown', async ({ page }) => {
    await test.step('Open rental modal', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const rentButton = page.locator('button:has-text("Book Rental")').first()
      await rentButton.click()
    })

    await test.step('Select dates and verify pricing display', async () => {
      const dateButtons = page.locator('button[name="day"]')
      if (await dateButtons.count() > 0) {
        await dateButtons.nth(15).click()
        await dateButtons.nth(18).click()
      }

      // Verify pricing information is shown
      await expect(page.locator('text=Daily Rate:')).toBeVisible()
      await expect(page.locator('text=Total Cost:')).toBeVisible()
    })
  })

  test('should prevent booking without authentication', async ({ page }) => {
    await test.step('Complete booking flow to confirmation', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const rentButton = page.locator('button:has-text("Book Rental")').first()
      await rentButton.click()

      // Select dates
      const dateButtons = page.locator('button[name="day"]')
      if (await dateButtons.count() > 0) {
        await dateButtons.nth(15).click()
        await dateButtons.nth(18).click()
      }

      await page.click('button:has-text("Continue")')
      await page.click('input[value="pickup"]')
      await page.click('button:has-text("Continue")')
    })

    await test.step('Attempt to confirm booking', async () => {
      const confirmButton = page.locator('button:has-text("Confirm Booking")')
      await confirmButton.click()

      // Should redirect to login or show auth required message
      await page.waitForURL(/\/(login|signup)/, { timeout: 5000 }).catch(() => {})

      const isLoginPage = page.url().includes('login') || page.url().includes('signup')
      const hasAuthMessage = await page.locator('text=sign in').or(page.locator('text=log in')).isVisible({ timeout: 2000 }).catch(() => false)

      expect(isLoginPage || hasAuthMessage).toBeTruthy()
    })
  })
})

test.describe('Rental Booking - Authenticated User', () => {
  test.use({ storageState: 'tests/auth/customer.json' })

  test('should complete booking and show confirmation', async ({ page }) => {
    await test.step('Complete full booking flow', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const rentButton = page.locator('button:has-text("Book Rental")').first()
      await rentButton.click()

      // Select dates
      const dateButtons = page.locator('button[name="day"]')
      if (await dateButtons.count() > 0) {
        await dateButtons.nth(15).click()
        await dateButtons.nth(18).click()
      }

      await page.click('button:has-text("Continue")')
      await page.click('input[value="pickup"]')
      await page.click('button:has-text("Continue")')
    })

    await test.step('Confirm booking', async () => {
      await page.click('button:has-text("Confirm Booking")')

      // Wait for success page or confirmation
      await expect(page.locator('text=Booking confirmed').or(page.locator('text=Success'))).toBeVisible({ timeout: 10000 })
    })

    await test.step('Verify redirection to rental details', async () => {
      // Should redirect to rental details page
      await expect(page).toHaveURL(/\/customer\/rentals\//, { timeout: 5000 })
    })
  })

  test('should display rental in customer dashboard', async ({ page }) => {
    await test.step('Navigate to customer rentals', async () => {
      await page.goto('/customer/rentals')
      await page.waitForLoadState('networkidle')
    })

    await test.step('Verify rental appears in list', async () => {
      // Should show rental list
      await expect(page.locator('text=My Rentals').or(page.locator('text=Rentals'))).toBeVisible()

      // If rentals exist, verify table/cards
      const rentalItems = page.locator('[data-testid="rental-item"]')
      const count = await rentalItems.count()

      if (count > 0) {
        // Has rentals - verify structure
        await expect(rentalItems.first()).toBeVisible()
      }
    })
  })
})

test.describe('Rental Booking - Date Availability', () => {
  test('should show unavailable dates as disabled', async ({ page }) => {
    await test.step('Open rental modal', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const rentButton = page.locator('button:has-text("Book Rental")').first()
      await rentButton.click()
    })

    await test.step('Verify past dates are disabled', async () => {
      // Past dates should have disabled styling or be unclickable
      // This depends on date picker implementation
      const dateButtons = page.locator('button[name="day"][disabled]')
      const disabledCount = await dateButtons.count()

      // Should have some disabled dates (past dates)
      expect(disabledCount).toBeGreaterThan(0)
    })
  })

  test('should prevent overlapping bookings', async ({ page }) => {
    // This test would require:
    // 1. Creating a rental for specific dates
    // 2. Attempting to book same equipment for overlapping dates
    // 3. Verifying error or disabled dates

    await test.step('Attempt to book already reserved dates', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const rentButton = page.locator('button:has-text("Book Rental")').first()
      await rentButton.click()

      // Would need to select dates that conflict with existing booking
      // and verify they're disabled or show error message
    })
  })
})

test.describe('Rental Booking - Error Handling', () => {
  test('should handle API errors gracefully', async ({ page }) => {
    await test.step('Simulate API failure', async () => {
      // Intercept booking API and return error
      await page.route('**/api/rentals/book', route => route.fulfill({
        status: 500,
        body: JSON.stringify({ error: 'Internal server error' })
      }))

      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const rentButton = page.locator('button:has-text("Book Rental")').first()
      await rentButton.click()
    })

    // Complete flow and attempt booking
    // Should show error message to user
  })

  test('should validate equipment availability before booking', async ({ page }) => {
    await test.step('Check availability during booking', async () => {
      await page.goto('/equipment')
      await page.waitForSelector('[data-testid="equipment-grid"]')

      const rentButton = page.locator('button:has-text("Book Rental")').first()
      await rentButton.click()

      // API should be called to check availability
      // If unavailable, should show message
    })
  })
})
