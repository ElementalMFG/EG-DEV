/**
 * SEO & LLMO Optimization Flow
 * PHASE6.5: Search engine optimization for traditional + AI search engines
 *
 * Features:
 * - Keyword research and optimization
 * - Meta tag generation
 * - Schema markup recommendations
 * - LLMO (Large Language Model Optimization) for AI search
 * - Content structure analysis
 * - Internal linking suggestions
 */

import { defineFlow } from '@genkit-ai/flow'
import { ai } from '../core/genkit-mcp-integration'
import { evaluateConfidenceTier, logConfidenceDecision } from '../core/confidence-system'
import { z } from 'zod'

const SEOOptimizationInput = z.object({
  contentType: z.enum(['product_page', 'blog_post', 'service_page', 'category_page', 'homepage']),
  url: z.string(),
  title: z.string(),
  content: z.string(),
  currentKeywords: z.array(z.string()).optional(),
  targetAudience: z.enum(['contractors', 'event_planners', 'venues', 'general']).default('general'),
  autoApply: z.boolean().default(false)
})

const SEOOptimizationOutput = z.object({
  workflowId: z.string(),
  url: z.string(),
  status: z.enum(['recommendations_ready', 'applied', 'awaiting_approval']),
  seo: z.object({
    keywords: z.object({
      primary: z.array(z.string()),
      secondary: z.array(z.string()),
      longTail: z.array(z.string())
    }),
    metadata: z.object({
      title: z.string(),
      description: z.string(),
      ogTitle: z.string(),
      ogDescription: z.string(),
      ogImage: z.string().optional(),
      twitterCard: z.string()
    }),
    schemaMarkup: z.object({
      type: z.string(),
      json: z.string()
    }),
    headings: z.object({
      h1: z.string(),
      h2: z.array(z.string()),
      structure: z.string()
    }),
    internalLinks: z.array(z.object({
      anchorText: z.string(),
      targetUrl: z.string(),
      reason: z.string()
    })),
    contentSuggestions: z.array(z.string())
  }),
  llmo: z.object({
    optimizedFor: z.array(z.string()),
    factBasedStatements: z.array(z.string()),
    directAnswers: z.array(z.object({
      question: z.string(),
      answer: z.string()
    })),
    semanticKeywords: z.array(z.string()),
    entityReferences: z.array(z.string())
  }),
  scores: z.object({
    seoScore: z.number(),
    llmoScore: z.number(),
    readabilityScore: z.number(),
    overallScore: z.number()
  }),
  confidenceTier: z.number(),
  reasoning: z.string()
})

export type SEOOptimizationInputType = z.infer<typeof SEOOptimizationInput>
export type SEOOptimizationOutputType = z.infer<typeof SEOOptimizationOutput>

export const seoOptimizationFlow = defineFlow(
  {
    name: 'seo-optimization',
    inputSchema: SEOOptimizationInput,
    outputSchema: SEOOptimizationOutput,
  },
  async (input) => {
    const workflowId = `seo-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    try {
      // Step 1: Keyword research and analysis
      const keywordPrompt = `Perform comprehensive keyword research for an audio/visual equipment rental company page.

Content Type: ${input.contentType}
Current Title: ${input.title}
Content Preview: ${input.content.substring(0, 500)}...
Target Audience: ${input.targetAudience}
${input.currentKeywords ? `Current Keywords: ${input.currentKeywords.join(', ')}` : ''}

Industry: Professional audio, lighting, video, staging equipment rental

Generate optimized keywords in 3 categories:
1. Primary keywords (3-5): High-volume, competitive
2. Secondary keywords (5-8): Medium-volume, relevant
3. Long-tail keywords (8-12): Low-volume, high-intent

Return as JSON:
{
  "primary": ["keyword 1", "keyword 2", ...],
  "secondary": ["keyword 1", "keyword 2", ...],
  "longTail": ["long tail phrase 1", "long tail phrase 2", ...]
}`

      const keywordResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: keywordPrompt,
        config: { temperature: 0.5, maxOutputTokens: 1000 }
      })

      const keywords = JSON.parse(keywordResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Step 2: Generate optimized metadata
      const metadataPrompt = `Create SEO-optimized metadata for this page.

Title: ${input.title}
Content Type: ${input.contentType}
Primary Keywords: ${keywords.primary.join(', ')}
Target Audience: ${input.targetAudience}

Generate:
1. SEO title (50-60 characters, includes primary keyword)
2. Meta description (150-160 characters, compelling, includes keywords)
3. Open Graph title and description
4. Twitter card type

Return as JSON:
{
  "title": "...",
  "description": "...",
  "ogTitle": "...",
  "ogDescription": "...",
  "ogImage": "https://egsoundlighting.com/og-images/default.jpg",
  "twitterCard": "summary_large_image"
}`

      const metadataResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: metadataPrompt,
        config: { temperature: 0.5, maxOutputTokens: 800 }
      })

      const metadata = JSON.parse(metadataResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Step 3: Generate schema markup
      const schemaPrompt = `Generate appropriate Schema.org JSON-LD markup.

Content Type: ${input.contentType}
Page: ${input.title}
URL: ${input.url}

${input.contentType === 'product_page' ? 'Use Product schema' : ''}
${input.contentType === 'blog_post' ? 'Use Article schema' : ''}
${input.contentType === 'service_page' ? 'Use Service schema' : ''}

Return as JSON:
{
  "type": "Product|Article|Service|Organization",
  "json": "... complete JSON-LD markup as escaped string ..."
}`

      const schemaResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: schemaPrompt,
        config: { temperature: 0.3, maxOutputTokens: 1500 }
      })

      const schema = JSON.parse(schemaResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Step 4: Analyze content structure and generate heading recommendations
      const structurePrompt = `Analyze content structure and recommend SEO-optimized headings.

Current Title: ${input.title}
Content: ${input.content.substring(0, 1000)}...
Primary Keywords: ${keywords.primary.join(', ')}

Recommend:
1. H1 heading (unique, includes primary keyword)
2. 3-5 H2 headings (logical structure, includes keywords naturally)
3. Overall structure advice

Return as JSON:
{
  "h1": "Optimized H1",
  "h2": ["H2 heading 1", "H2 heading 2", ...],
  "structure": "Structure recommendations"
}`

      const structureResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: structurePrompt,
        config: { temperature: 0.6, maxOutputTokens: 1000 }
      })

      const structure = JSON.parse(structureResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Step 5: Generate internal linking suggestions
      const linkingPrompt = `Suggest strategic internal links for this page.

Content Type: ${input.contentType}
Topic: ${input.title}
Target Keywords: ${keywords.primary.join(', ')}

Suggest 5-8 internal links to:
- Related equipment pages
- Relevant blog posts
- Service pages
- Category pages

Return as JSON array:
[
  {
    "anchorText": "Natural anchor text",
    "targetUrl": "/path/to/page",
    "reason": "Why this link is valuable"
  }
]`

      const linkingResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: linkingPrompt,
        config: { temperature: 0.7, maxOutputTokens: 1500 }
      })

      const internalLinks = JSON.parse(linkingResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Step 6: LLMO (AI Search) Optimization
      const llmoPrompt = `Optimize this content for AI-powered search engines (ChatGPT, Perplexity, Gemini, Claude).

Content: ${input.content.substring(0, 1000)}...
Topic: ${input.title}
Industry: Audio/Visual Equipment Rental

Generate:
1. List of AI search engines this should target
2. 5-8 clear, fact-based statements that AI can cite
3. 3-5 direct question-answer pairs
4. Semantic keywords (entities, concepts AI associates with this topic)
5. Named entities to reference (brands, technologies, standards)

Return as JSON:
{
  "optimizedFor": ["ChatGPT", "Perplexity", "Gemini", "Claude"],
  "factBasedStatements": ["Clear fact 1", "Clear fact 2", ...],
  "directAnswers": [
    {
      "question": "What is...",
      "answer": "Direct answer"
    }
  ],
  "semanticKeywords": ["concept1", "concept2", ...],
  "entityReferences": ["Brand1", "Technology1", ...]
}`

      const llmoResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: llmoPrompt,
        config: { temperature: 0.6, maxOutputTokens: 2000 }
      })

      const llmo = JSON.parse(llmoResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Step 7: Calculate optimization scores
      const seoScore = calculateSEOScore(input, metadata, keywords, structure)
      const llmoScore = calculateLLMOScore(llmo)
      const readabilityScore = calculateReadabilityScore(input.content)
      const overallScore = Math.round((seoScore + llmoScore + readabilityScore) / 3)

      // Step 8: Generate content improvement suggestions
      const contentSuggestions = [
        keywords.primary.some((k: string) => input.content.toLowerCase().includes(k.toLowerCase()))
          ? '' : `Add primary keyword "${keywords.primary[0]}" naturally throughout content`,
        input.content.length < 1000
          ? 'Expand content to at least 1000 words for better SEO' : '',
        input.content.split('\n\n').length < 3
          ? 'Break content into shorter paragraphs for readability' : ''
      ].filter(Boolean)

      // Step 9: Evaluate confidence tier (SEO is always auto-apply for Tier 1)
      const confidenceDecision = evaluateConfidenceTier(
        'content-publishing',
        1, // Low risk, informational
        {}
      )

      logConfidenceDecision('seo-optimization', confidenceDecision, {
        url: input.url,
        contentType: input.contentType,
        overallScore
      })

      const output: SEOOptimizationOutputType = {
        workflowId,
        url: input.url,
        status: input.autoApply ? 'applied' : 'recommendations_ready',
        seo: {
          keywords,
          metadata,
          schemaMarkup: schema,
          headings: structure,
          internalLinks,
          contentSuggestions
        },
        llmo,
        scores: {
          seoScore,
          llmoScore,
          readabilityScore,
          overallScore
        },
        confidenceTier: confidenceDecision.tier,
        reasoning: confidenceDecision.reasoning
      }

      return output

    } catch (error) {
      console.error('SEO optimization flow error:', error)
      throw error
    }
  }
)

// Helper function to calculate SEO score
function calculateSEOScore(
  input: SEOOptimizationInputType,
  metadata: any,
  keywords: any,
  structure: any
): number {
  let score = 0

  // Title optimization (20 points)
  if (metadata.title.length >= 50 && metadata.title.length <= 60) score += 10
  if (keywords.primary.some((k: string) => metadata.title.toLowerCase().includes(k.toLowerCase()))) score += 10

  // Meta description (20 points)
  if (metadata.description.length >= 150 && metadata.description.length <= 160) score += 10
  if (keywords.primary.some((k: string) => metadata.description.toLowerCase().includes(k.toLowerCase()))) score += 10

  // Content length (20 points)
  if (input.content.length >= 1500) score += 20
  else if (input.content.length >= 1000) score += 15
  else if (input.content.length >= 500) score += 10

  // Keyword usage (20 points)
  const keywordCount = keywords.primary.filter((k: string) =>
    input.content.toLowerCase().includes(k.toLowerCase())
  ).length
  score += Math.min(keywordCount * 5, 20)

  // Structure (20 points)
  if (structure.h2.length >= 3) score += 20

  return Math.min(score, 100)
}

// Helper function to calculate LLMO score
function calculateLLMOScore(llmo: any): number {
  let score = 0

  // Fact-based statements (30 points)
  score += Math.min(llmo.factBasedStatements.length * 5, 30)

  // Direct Q&A pairs (30 points)
  score += Math.min(llmo.directAnswers.length * 10, 30)

  // Semantic coverage (20 points)
  score += Math.min(llmo.semanticKeywords.length * 2, 20)

  // Entity references (20 points)
  score += Math.min(llmo.entityReferences.length * 4, 20)

  return Math.min(score, 100)
}

// Helper function to calculate readability score
function calculateReadabilityScore(content: string): number {
  const words = content.split(/\s+/).length
  const sentences = content.split(/[.!?]+/).length
  const paragraphs = content.split(/\n\n+/).length

  let score = 0

  // Average sentence length (30 points)
  const avgSentenceLength = words / sentences
  if (avgSentenceLength >= 15 && avgSentenceLength <= 20) score += 30
  else if (avgSentenceLength >= 12 && avgSentenceLength <= 25) score += 20
  else score += 10

  // Paragraph structure (35 points)
  const avgParagraphLength = words / paragraphs
  if (avgParagraphLength >= 50 && avgParagraphLength <= 150) score += 35
  else if (avgParagraphLength >= 30 && avgParagraphLength <= 200) score += 25
  else score += 15

  // Content length (35 points)
  if (words >= 1000) score += 35
  else if (words >= 500) score += 25
  else score += 15

  return Math.min(score, 100)
}
