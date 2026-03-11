/**
 * EG Sound and Lighting - Genkit AI Configuration
 * Unified AI foundation using Gemini 2.5 Flash for multimodal operations
 */

import { genkit } from 'genkit'
import { googleAI } from '@genkit-ai/google-genai'
import { z } from 'zod'

// Configure Genkit with Google AI for EG Sound and Lighting
export const ai = genkit({
  plugins: [
    googleAI({
      apiKey: process.env.GOOGLE_AI_API_KEY,
    })
  ],
  model: 'googleai/gemini-2.0-flash-exp', // Primary: All multimodal tasks (text, image, audio, video)
})

// Export for backward compatibility
export { ai as genkit }

// Type definitions for business operations
export const LeadScoringInput = z.object({
  budget: z.number().optional(),
  timeline: z.enum(['immediate', 'within_month', 'within_quarter', 'future']).optional(),
  companySize: z.string().optional(),
  industry: z.string().optional(),
  previousCustomer: z.boolean().default(false),
  source: z.string(),
  message: z.string(),
  contactInfo: z.object({
    email: z.string().email(),
    phone: z.string().optional(),
    company: z.string().optional()
  })
})

export const LeadScoringOutput = z.object({
  score: z.number().min(0).max(100),
  tier: z.enum(['enterprise', 'vip', 'contractor', 'retail']),
  confidence: z.number().min(0).max(1),
  recommendations: z.array(z.string()),
  estimatedValue: z.number(),
  conversionProbability: z.number().min(0).max(1),
  reasoning: z.string(),
  nextActions: z.array(z.string()),
  priorityLevel: z.enum(['low', 'medium', 'high', 'urgent'])
})

export const ContentGenerationInput = z.object({
  type: z.enum(['blog_post', 'product_description', 'social_media', 'email_content', 'seo_copy', 'marketing_copy']),
  topic: z.string(),
  keywords: z.array(z.string()).optional(),
  targetAudience: z.string().optional(),
  tone: z.enum(['professional', 'casual', 'technical', 'marketing', 'educational']).default('professional'),
  length: z.enum(['short', 'medium', 'long']).default('medium'),
  includeImages: z.boolean().default(false),
  brandGuidelines: z.string().optional()
})

export const ContentGenerationOutput = z.object({
  content: z.string(),
  title: z.string(),
  summary: z.string(),
  seoKeywords: z.array(z.string()),
  readabilityScore: z.number(),
  estimatedReadTime: z.number(),
  imagePrompts: z.array(z.string()).optional(),
  socialMediaVariants: z.object({
    twitter: z.string().optional(),
    linkedin: z.string().optional(),
    facebook: z.string().optional()
  }).optional()
})

export const ProductRecommendationInput = z.object({
  customerProfile: z.object({
    industry: z.string().optional(),
    eventType: z.string().optional(),
    budget: z.number().optional(),
    attendeeCount: z.number().optional(),
    venue: z.string().optional()
  }),
  requirements: z.string(),
  preferences: z.array(z.string()).optional(),
  previousRentals: z.array(z.string()).optional()
})

export const ProductRecommendationOutput = z.object({
  recommendations: z.array(z.object({
    productId: z.string(),
    productName: z.string(),
    category: z.enum(['audio', 'lighting', 'stage', 'dj', 'video']),
    confidence: z.number(),
    reasoning: z.string(),
    estimatedCost: z.number(),
    alternatives: z.array(z.string())
  })),
  totalEstimatedCost: z.number(),
  packageDiscount: z.number().optional(),
  deliveryRecommendations: z.string(),
  setupRequirements: z.string()
})

export type LeadScoringInputType = z.infer<typeof LeadScoringInput>
export type LeadScoringOutputType = z.infer<typeof LeadScoringOutput>
export type ContentGenerationInputType = z.infer<typeof ContentGenerationInput>
export type ContentGenerationOutputType = z.infer<typeof ContentGenerationOutput>
export type ProductRecommendationInputType = z.infer<typeof ProductRecommendationInput>
export type ProductRecommendationOutputType = z.infer<typeof ProductRecommendationOutput>