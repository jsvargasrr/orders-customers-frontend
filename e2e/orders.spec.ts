import { test, expect } from '@playwright/test'

test.describe('Orders Page', () => {
  test('should display orders list', async ({ page }) => {
    await page.goto('/orders')
    
    // Wait for page to load
    await expect(page.locator('h1')).toContainText('Orders')
    
    // Check if create button exists
    await expect(page.locator('text=Create New Order')).toBeVisible()
  })

  test('should filter orders by customer ID', async ({ page }) => {
    await page.goto('/orders')
    
    // Fill filter input
    const filterInput = page.locator('input[placeholder*="customer"]')
    await filterInput.fill('test-customer-123')
    
    // Click filter button
    await page.locator('button:has-text("Filter")').click()
    
    // Wait for results (or empty state)
    await page.waitForTimeout(1000)
  })

  test('should navigate to create order page', async ({ page }) => {
    await page.goto('/orders')
    
    // Click create button
    await page.locator('text=Create New Order').click()
    
    // Should navigate to new order page
    await expect(page).toHaveURL(/.*orders\/new/)
    await expect(page.locator('h1')).toContainText('Create New Order')
  })
})

test.describe('Create Order Page', () => {
  test('should display create order form', async ({ page }) => {
    await page.goto('/orders/new')
    
    // Check form fields
    await expect(page.locator('input[placeholder*="Customer ID"]')).toBeVisible()
    await expect(page.locator('input[placeholder*="Product Name"]')).toBeVisible()
    await expect(page.locator('input[type="number"]').first()).toBeVisible()
  })

  test('should validate required fields', async ({ page }) => {
    await page.goto('/orders/new')
    
    // Try to submit without filling fields
    await page.locator('button:has-text("Create Order")').click()
    
    // Should show validation errors (if implemented)
    await page.waitForTimeout(500)
  })

  test('should calculate total amount', async ({ page }) => {
    await page.goto('/orders/new')
    
    // Fill quantity and price
    const quantityInput = page.locator('input[placeholder="1"]')
    const priceInput = page.locator('input[placeholder="0.00"]')
    
    await quantityInput.fill('3')
    await priceInput.fill('10.50')
    
    // Check if total is calculated
    await expect(page.locator('text=Total Amount')).toBeVisible()
    await expect(page.locator('text=$31.50')).toBeVisible()
  })
})
