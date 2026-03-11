/**
 * EG Sound and Lighting - AI Operations React Hooks
 * Custom hooks for integrating AI capabilities into React components
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

// Type definitions
interface LeadQualificationData {
  leadId: string
  leadData: {
    name: string
    email: string
    phone?: string
    company?: string
    message: string
    source: string
    budget?: number
    timeline?: 'immediate' | 'within_month' | 'within_quarter' | 'future'
    eventType?: string
    eventDate?: string
  }
}

interface ContentGenerationData {
  type: 'blog_post' | 'product_description' | 'social_media' | 'email_content' | 'seo_copy'
  topic: string
  keywords?: string[]
  targetAudience?: string
  tone?: 'professional' | 'casual' | 'technical' | 'marketing'
  length?: 'short' | 'medium' | 'long'
}

interface CustomerSupportData {
  customerId?: string
  customerEmail: string
  subject: string
  message: string
  category?: 'technical' | 'billing' | 'equipment' | 'general'
  priority?: 'low' | 'medium' | 'high' | 'urgent'
}

interface AIResponse<T> {
  success: boolean
  operation: string
  result: T
  timestamp: string
}

interface LeadQualificationResult {
  score: number
  tier: string
  priorityLevel: string
  estimatedValue: number
  nextActions: string[]
  suggestedResponse: string
}

interface ContentGenerationResult {
  title: string
  content: string
  estimatedReadTime: number
  seoKeywords: string[]
  socialVariants?: Array<{ platform: string; content: string }>
}

interface CustomerSupportResult {
  response: string
  suggestedActions: string[]
  suggestedResponse: string
  followUpActions: string[]
  priority: string
  category: string
  escalationRequired: boolean
  estimatedResolutionTime: string
}

// Generic AI operation function
async function callAI<T>(operation: string, data: any): Promise<AIResponse<T>> {
  const response = await fetch('/api/ai', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ operation, data }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || 'AI operation failed')
  }

  return response.json()
}

/**
 * Hook for lead qualification AI operations
 */
export function useLeadQualification() {
  const [isGeneratingResponse, setIsGeneratingResponse] = useState(false)

  const mutation = useMutation<AIResponse<LeadQualificationResult>, Error, LeadQualificationData>({
    mutationFn: async (data: LeadQualificationData) => {
      setIsGeneratingResponse(true)
      try {
        const result = await callAI<LeadQualificationResult>('lead-qualification', data)
        return result
      } finally {
        setIsGeneratingResponse(false)
      }
    },
    onError: (error) => {
      console.error('Lead qualification error:', error)
    }
  })

  return {
    qualifyLead: mutation.mutate,
    qualifyLeadAsync: mutation.mutateAsync,
    isLoading: mutation.isPending,
    isGeneratingResponse,
    error: mutation.error,
    data: mutation.data,
    isSuccess: mutation.isSuccess,
    reset: mutation.reset
  }
}

/**
 * Hook for content generation AI operations
 */
export function useContentGeneration() {
  const [generationProgress, setGenerationProgress] = useState<{
    stage: string
    progress: number
  } | null>(null)

  const mutation = useMutation<AIResponse<ContentGenerationResult>, Error, ContentGenerationData>({
    mutationFn: async (data: ContentGenerationData) => {
      setGenerationProgress({ stage: 'Analyzing topic...', progress: 20 })

      try {
        setGenerationProgress({ stage: 'Generating content...', progress: 60 })
        const result = await callAI<ContentGenerationResult>('content-generation', data)

        setGenerationProgress({ stage: 'Finalizing...', progress: 90 })
        return result
      } finally {
        setGenerationProgress(null)
      }
    },
    onError: (error) => {
      console.error('Content generation error:', error)
      setGenerationProgress(null)
    }
  })

  return {
    generateContent: mutation.mutate,
    generateContentAsync: mutation.mutateAsync,
    isLoading: mutation.isPending,
    generationProgress,
    error: mutation.error,
    data: mutation.data,
    isSuccess: mutation.isSuccess,
    reset: mutation.reset
  }
}

/**
 * Hook for customer support AI operations
 */
export function useCustomerSupport() {
  const mutation = useMutation<AIResponse<CustomerSupportResult>, Error, CustomerSupportData>({
    mutationFn: async (data: CustomerSupportData) => {
      return callAI<CustomerSupportResult>('customer-support', data)
    },
    onError: (error) => {
      console.error('Customer support AI error:', error)
    }
  })

  return {
    analyzeSupport: mutation.mutate,
    analyzeSupportAsync: mutation.mutateAsync,
    isLoading: mutation.isPending,
    error: mutation.error,
    data: mutation.data,
    isSuccess: mutation.isSuccess,
    reset: mutation.reset
  }
}

/**
 * Hook for AI metrics and monitoring
 */
export function useAIMetrics(timeframe: '1h' | '24h' | '7d' | '30d' = '24h') {
  return useQuery({
    queryKey: ['ai-metrics', timeframe],
    queryFn: async () => {
      const response = await fetch(`/api/ai?timeframe=${timeframe}`)
      if (!response.ok) {
        throw new Error('Failed to fetch AI metrics')
      }
      return response.json()
    },
    refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
    staleTime: 2 * 60 * 1000, // Consider data stale after 2 minutes
  })
}

/**
 * Hook for batch AI operations (useful for processing multiple leads)
 */
export function useBatchAI() {
  const [batchProgress, setBatchProgress] = useState<{
    completed: number
    total: number
    currentOperation: string
  } | null>(null)

  const processBatch = async <T>(
    operation: string,
    items: any[],
    onItemComplete?: (result: any, index: number) => void
  ): Promise<T[]> => {
    const results: T[] = []
    setBatchProgress({ completed: 0, total: items.length, currentOperation: operation })

    for (let i = 0; i < items.length; i++) {
      try {
        const result = await callAI<T>(operation, items[i])
        results.push(result.result)

        if (onItemComplete) {
          onItemComplete(result.result, i)
        }

        setBatchProgress({
          completed: i + 1,
          total: items.length,
          currentOperation: `${operation} (${i + 1}/${items.length})`
        })

        // Small delay to prevent overwhelming the API
        if (i < items.length - 1) {
          await new Promise(resolve => setTimeout(resolve, 500))
        }
      } catch (error) {
        console.error(`Batch operation failed for item ${i}:`, error)
        // Continue with next item instead of failing entire batch
      }
    }

    setBatchProgress(null)
    return results
  }

  return {
    processBatch,
    batchProgress,
    isProcessing: batchProgress !== null
  }
}

/**
 * Hook for AI-powered search and recommendations
 */
export function useAISearch() {
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const searchWithAI = async (query: string, context?: string) => {
    setIsSearching(true)
    try {
      // This would integrate with your vector search/RAG system
      // For now, we'll simulate the search
      const response = await fetch('/api/ai/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, context })
      })

      if (response.ok) {
        const results = await response.json()
        setSearchResults(results.data || [])
      }
    } catch (error) {
      console.error('AI search error:', error)
    } finally {
      setIsSearching(false)
    }
  }

  return {
    searchWithAI,
    searchResults,
    isSearching,
    clearResults: () => setSearchResults([])
  }
}

/**
 * Hook for AI cost monitoring and budget alerts
 */
export function useAICostMonitoring() {
  const queryClient = useQueryClient()

  const { data: costData } = useQuery({
    queryKey: ['ai-costs'],
    queryFn: async () => {
      const response = await fetch('/api/ai?operation=costs')
      if (!response.ok) throw new Error('Failed to fetch cost data')
      return response.json()
    },
    refetchInterval: 10 * 60 * 1000 // Refetch every 10 minutes
  })

  const checkBudgetAlert = (monthlyBudgetCents: number) => {
    if (!costData?.metrics) return null

    const currentMonth = new Date().getMonth()
    const monthlyCosts = costData.metrics.totalCostCents || 0
    const percentUsed = (monthlyCosts / monthlyBudgetCents) * 100

    if (percentUsed >= 90) {
      return { level: 'critical', message: 'AI budget 90% used this month' }
    } else if (percentUsed >= 75) {
      return { level: 'warning', message: 'AI budget 75% used this month' }
    } else if (percentUsed >= 50) {
      return { level: 'info', message: 'AI budget 50% used this month' }
    }

    return null
  }

  return {
    costData,
    checkBudgetAlert,
    refreshCosts: () => queryClient.invalidateQueries({ queryKey: ['ai-costs'] })
  }
}

/**
 * Hook for real-time AI operation status
 */
export function useAIStatus() {
  const [status, setStatus] = useState<'operational' | 'degraded' | 'down'>('operational')
  const [lastCheck, setLastCheck] = useState<Date>(new Date())

  const checkAIStatus = async () => {
    try {
      const response = await fetch('/api/ai/health')
      if (response.ok) {
        const data = await response.json()
        setStatus(data.status)
      } else {
        setStatus('degraded')
      }
    } catch (error) {
      setStatus('down')
    }
    setLastCheck(new Date())
  }

  // Auto-check status every 5 minutes
  useState(() => {
    const interval = setInterval(checkAIStatus, 5 * 60 * 1000)
    checkAIStatus() // Initial check
    return () => clearInterval(interval)
  })

  return {
    status,
    lastCheck,
    checkStatus: checkAIStatus,
    isHealthy: status === 'operational'
  }
}