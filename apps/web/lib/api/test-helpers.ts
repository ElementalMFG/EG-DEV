/**
 * API Testing Helpers
 * Utilities for testing and debugging API endpoints
 */

/**
 * Sample API requests for testing endpoints
 * Use these with curl, Postman, or browser console
 */

export const API_TEST_EXAMPLES = {
  // Customers
  customers: {
    list: 'GET /api/customers?limit=10',
    withTier: 'GET /api/customers?tier=platinum&limit=5',
  },

  // Equipment
  equipment: {
    list: 'GET /api/equipment?limit=20',
    byCategory: 'GET /api/equipment?category=audio&limit=10',
    available: 'GET /api/equipment?status=available',
  },

  // Leads
  leads: {
    list: 'GET /api/leads?limit=10',
    byStatus: 'GET /api/leads?status=hot',
  },

  // Blog/Content
  blog: {
    list: 'GET /api/blog?limit=10',
    published: 'GET /api/blog?status=published',
    drafts: 'GET /api/blog?status=draft',
  },

  // Schedule
  schedule: {
    next48h: 'GET /api/schedule',
  },

  // Rentals
  rentals: {
    customer: 'GET /api/rentals/customer?status=active',
    admin: 'GET /api/rentals/admin',
  },

  // AI Operations (stubs)
  ai: {
    operations: 'GET /api/ai/operations',
    approvals: 'GET /api/ai/approvals',
  },
}

/**
 * Fetch helper with better error messages
 */
export async function testApiEndpoint(
  endpoint: string,
  options?: RequestInit
): Promise<any> {
  try {
    console.log(`🧪 Testing: ${endpoint}`)
    const response = await fetch(endpoint, options)

    if (!response.ok) {
      const error = await response.json()
      console.error('❌ Error:', error)
      throw new Error(error.error || 'Request failed')
    }

    const data = await response.json()
    console.log('✅ Success:', data)
    return data
  } catch (error) {
    console.error('❌ Failed:', error)
    throw error
  }
}

/**
 * Browser console helper
 * Open browser console and run: testAPI.customers.list()
 */
export const testAPI = {
  customers: {
    list: () => testApiEndpoint('/api/customers?limit=10'),
    byTier: (tier: string) => testApiEndpoint(`/api/customers?tier=${tier}`),
  },
  equipment: {
    list: () => testApiEndpoint('/api/equipment?limit=20'),
    byCategory: (category: string) => testApiEndpoint(`/api/equipment?category=${category}`),
    available: () => testApiEndpoint('/api/equipment?status=available'),
  },
  leads: {
    list: () => testApiEndpoint('/api/leads?limit=10'),
    byStatus: (status: string) => testApiEndpoint(`/api/leads?status=${status}`),
  },
  blog: {
    list: () => testApiEndpoint('/api/blog?limit=10'),
    published: () => testApiEndpoint('/api/blog?status=published'),
  },
  schedule: {
    next48h: () => testApiEndpoint('/api/schedule'),
  },
  rentals: {
    customer: () => testApiEndpoint('/api/rentals/customer?status=active'),
    admin: () => testApiEndpoint('/api/rentals/admin'),
  },
}

/**
 * Performance monitoring
 */
export async function benchmarkEndpoint(
  endpoint: string,
  iterations: number = 10
): Promise<{
  avg: number
  min: number
  max: number
  total: number
}> {
  const times: number[] = []

  for (let i = 0; i < iterations; i++) {
    const start = performance.now()
    await fetch(endpoint)
    const end = performance.now()
    times.push(end - start)
  }

  return {
    avg: times.reduce((a, b) => a + b, 0) / times.length,
    min: Math.min(...times),
    max: Math.max(...times),
    total: times.reduce((a, b) => a + b, 0),
  }
}

/**
 * cURL command generator
 */
export function generateCurl(endpoint: string, method: string = 'GET'): string {
  return `curl -X ${method} "http://localhost:3000${endpoint}" \\
  -H "Content-Type: application/json"`
}

/**
 * Generate all cURL commands for documentation
 */
export function generateAllCurls(): void {
  console.log('=== API Test Commands ===\n')

  Object.entries(API_TEST_EXAMPLES).forEach(([category, endpoints]) => {
    console.log(`## ${category.toUpperCase()}`)
    Object.entries(endpoints).forEach(([name, example]) => {
      const [method, endpoint] = (example as string).split(' ')
      console.log(`# ${name}`)
      console.log(generateCurl(endpoint, method))
      console.log('')
    })
  })
}
