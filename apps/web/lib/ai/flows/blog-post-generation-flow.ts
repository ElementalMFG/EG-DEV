/**
 * Blog Post Generation Flow
 * PHASE6.3: Autonomous blog post creation with SEO optimization
 *
 * Features:
 * - Trending topic identification
 * - Full post generation (1500-2500 words)
 * - SEO optimization (keywords, meta tags)
 * - LLMO optimization (AI search engines)
 * - Confidence-based approval system
 */

import { defineFlow } from '@genkit-ai/flow'
import { ai } from '../core/genkit-mcp-integration'
import { evaluateConfidenceTier, logConfidenceDecision, shouldProceedAutonomously } from '../core/confidence-system'
import { z } from 'zod'

const BlogPostInput = z.object({
  topic: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  targetAudience: z.enum(['contractors', 'event_planners', 'venues', 'general']).default('general'),
  contentType: z.enum(['product_description', 'industry_news', 'how_to', 'case_study', 'thought_leadership']),
  autoPublish: z.boolean().default(false)
})

const BlogPostOutput = z.object({
  workflowId: z.string(),
  status: z.enum(['draft', 'published', 'awaiting_approval']),
  post: z.object({
    title: z.string(),
    slug: z.string(),
    content: z.string(),
    excerpt: z.string(),
    metaTitle: z.string(),
    metaDescription: z.string(),
    keywords: z.array(z.string()),
    category: z.string(),
    tags: z.array(z.string()),
    readingTime: z.number(),
    seoScore: z.number(),
    llmoOptimized: z.boolean()
  }),
  confidenceTier: z.number(),
  requiresApproval: z.boolean(),
  publishedAt: z.date().optional(),
  reasoning: z.string()
})

export type BlogPostInputType = z.infer<typeof BlogPostInput>
export type BlogPostOutputType = z.infer<typeof BlogPostOutput>

export const blogPostGenerationFlow = defineFlow(
  {
    name: 'blog-post-generation',
    inputSchema: BlogPostInput,
    outputSchema: BlogPostOutput,
  },
  async (input) => {
    const workflowId = `blog-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    try {
      // Step 1: Generate or validate topic
      let topic = input.topic
      if (!topic) {
        const topicResponse = await ai.generate({
          model: 'googleai/gemini-2.0-flash-exp',
          prompt: `Generate a compelling blog post topic for the audio/visual equipment rental industry.
Target audience: ${input.targetAudience}
Content type: ${input.contentType}
Industry focus: Professional audio, lighting, and stage equipment

Provide a single topic that would be valuable to ${input.targetAudience}.`,
          config: { temperature: 0.8, maxOutputTokens: 200 }
        })
        topic = topicResponse.text.trim()
      }

      // Step 2: Generate keyword research
      const keywordPrompt = `Given the blog post topic: "${topic}"
Content type: ${input.contentType}
Target audience: ${input.targetAudience}

Generate 10 SEO keywords that would help this post rank well.
Focus on: audio visual equipment, event production, lighting, sound systems.

Return as JSON array: ["keyword1", "keyword2", ...]`

      const keywordResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: keywordPrompt,
        config: { temperature: 0.5, maxOutputTokens: 300 }
      })

      const keywords = input.keywords || JSON.parse(keywordResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Step 3: Generate full blog post
      const contentPrompt = `Write a comprehensive, professional blog post for an audio/visual equipment rental company.

Topic: ${topic}
Content Type: ${input.contentType}
Target Audience: ${input.targetAudience}
Keywords to include naturally: ${keywords.slice(0, 5).join(', ')}

Requirements:
- Length: 1500-2500 words
- Tone: Professional but accessible
- Include: Introduction, main points with subheadings, practical examples, conclusion
- SEO optimized: Use keywords naturally, include semantic variations
- LLMO optimized: Structure for AI search engines (clear facts, direct answers)
- Brand voice: Expert, helpful, customer-focused

Format as structured content with:
## Headings
### Subheadings
- Bullet points
**Bold emphasis**

Write engaging, valuable content that establishes authority in the AV industry.`

      const contentResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: contentPrompt,
        config: { temperature: 0.7, maxOutputTokens: 4000 }
      })

      const content = contentResponse.text

      // Step 4: Generate title and meta data
      const metaPrompt = `Given this blog post content, generate SEO-optimized metadata:

Content preview: ${content.substring(0, 500)}...
Topic: ${topic}
Keywords: ${keywords.slice(0, 5).join(', ')}

Generate:
1. Title (compelling, 50-60 characters, includes main keyword)
2. Meta description (compelling summary, 150-160 characters)
3. Meta title (optimized for search, may differ from main title)
4. Excerpt (first 2-3 sentences summary, 150 words)
5. Category (one of: Equipment Guides, Industry News, How-To, Case Studies, Thought Leadership)
6. Tags (5 relevant tags)
7. URL slug (lowercase, hyphens, no special characters)

Return as JSON:
{
  "title": "...",
  "metaTitle": "...",
  "metaDescription": "...",
  "excerpt": "...",
  "category": "...",
  "tags": ["..."],
  "slug": "..."
}`

      const metaResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: metaPrompt,
        config: { temperature: 0.5, maxOutputTokens: 800 }
      })

      const metadata = JSON.parse(metaResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Step 5: Calculate metrics
      const wordCount = content.split(/\s+/).length
      const readingTime = Math.ceil(wordCount / 200) // 200 words per minute

      // SEO Score calculation (0-100)
      let seoScore = 0
      if (wordCount >= 1500) seoScore += 20
      if (metadata.title.length >= 50 && metadata.title.length <= 60) seoScore += 15
      if (metadata.metaDescription.length >= 150 && metadata.metaDescription.length <= 160) seoScore += 15
      if (keywords.filter((k: string) => content.toLowerCase().includes(k.toLowerCase())).length >= 3) seoScore += 20
      if (content.includes('##') && content.includes('###')) seoScore += 15 // Has structure
      if (content.includes('**')) seoScore += 10 // Has emphasis
      seoScore += 5 // Base score

      // Step 6: Evaluate confidence tier
      const confidenceDecision = evaluateConfidenceTier(
        'content-publishing',
        input.contentType === 'product_description' ? 1 :
        input.contentType === 'industry_news' ? 2 :
        input.contentType === 'how_to' ? 2 :
        input.contentType === 'case_study' ? 2 : 3, // thought_leadership = 3
        { previousSuccessRate: seoScore > 80 ? 0.9 : 0.7 }
      )

      logConfidenceDecision('blog-post-generation', confidenceDecision, {
        topic,
        contentType: input.contentType,
        wordCount,
        seoScore,
        autoPublish: input.autoPublish
      })

      // Step 7: Determine publication status
      let status: 'draft' | 'published' | 'awaiting_approval' = 'draft'
      let publishedAt: Date | undefined = undefined

      if (input.autoPublish && shouldProceedAutonomously(confidenceDecision)) {
        status = 'published'
        publishedAt = new Date()
      } else if (confidenceDecision.requiresApproval) {
        status = 'awaiting_approval'
      }

      // Step 8: Package output
      const output: BlogPostOutputType = {
        workflowId,
        status,
        post: {
          title: metadata.title,
          slug: metadata.slug,
          content,
          excerpt: metadata.excerpt,
          metaTitle: metadata.metaTitle,
          metaDescription: metadata.metaDescription,
          keywords,
          category: metadata.category,
          tags: metadata.tags,
          readingTime,
          seoScore,
          llmoOptimized: true // Always optimize for AI search
        },
        confidenceTier: confidenceDecision.tier,
        requiresApproval: confidenceDecision.requiresApproval,
        publishedAt,
        reasoning: confidenceDecision.reasoning
      }

      return output

    } catch (error) {
      console.error('Blog post generation flow error:', error)
      throw error
    }
  }
)
