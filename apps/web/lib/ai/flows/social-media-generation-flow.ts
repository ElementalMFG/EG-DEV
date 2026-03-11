/**
 * Social Media Post Generation Flow
 * PHASE6.4: Multi-platform social content generation
 *
 * Features:
 * - Platform-specific content (Instagram, Facebook, LinkedIn, Twitter)
 * - Optimal posting time recommendations
 * - Hashtag generation
 * - Content type variety (showcase, tips, promotions, behind-scenes)
 * - Confidence-based approval
 */

import { defineFlow } from '@genkit-ai/flow'
import { ai } from '../core/genkit-mcp-integration'
import { evaluateConfidenceTier, logConfidenceDecision, shouldProceedAutonomously } from '../core/confidence-system'
import { z } from 'zod'

const SocialMediaInput = z.object({
  contentType: z.enum(['equipment_showcase', 'project_highlight', 'tips_tutorial', 'behind_scenes', 'promotion', 'industry_news']),
  platforms: z.array(z.enum(['instagram', 'facebook', 'linkedin', 'twitter'])).default(['instagram', 'facebook']),
  equipmentName: z.string().optional(),
  projectDetails: z.string().optional(),
  promotionDetails: z.object({
    discount: z.number().optional(),
    validUntil: z.date().optional()
  }).optional(),
  autoPost: z.boolean().default(false),
  scheduledFor: z.date().optional()
})

const SocialMediaOutput = z.object({
  workflowId: z.string(),
  status: z.enum(['draft', 'scheduled', 'published', 'awaiting_approval']),
  posts: z.object({
    instagram: z.object({
      caption: z.string(),
      hashtags: z.array(z.string()),
      imagePrompt: z.string().optional(),
      optimalTime: z.string()
    }).optional(),
    facebook: z.object({
      text: z.string(),
      link: z.string().optional(),
      imagePrompt: z.string().optional(),
      optimalTime: z.string()
    }).optional(),
    linkedin: z.object({
      text: z.string(),
      tone: z.string(),
      hashtags: z.array(z.string()),
      optimalTime: z.string()
    }).optional(),
    twitter: z.object({
      text: z.string(),
      hashtags: z.array(z.string()),
      thread: z.array(z.string()).optional(),
      optimalTime: z.string()
    }).optional()
  }),
  confidenceTier: z.number(),
  requiresApproval: z.boolean(),
  scheduledFor: z.date().optional(),
  reasoning: z.string()
})

export type SocialMediaInputType = z.infer<typeof SocialMediaInput>
export type SocialMediaOutputType = z.infer<typeof SocialMediaOutput>

export const socialMediaGenerationFlow = defineFlow(
  {
    name: 'social-media-generation',
    inputSchema: SocialMediaInput,
    outputSchema: SocialMediaOutput,
  },
  async (input) => {
    const workflowId = `social-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    try {
      const posts: any = {}

      // Generate platform-specific content
      for (const platform of input.platforms) {
        if (platform === 'instagram') {
          const igPrompt = `Create an Instagram post for an audio/visual equipment rental company.

Content Type: ${input.contentType}
${input.equipmentName ? `Equipment: ${input.equipmentName}` : ''}
${input.projectDetails ? `Project: ${input.projectDetails}` : ''}
${input.promotionDetails ? `Promotion: ${input.promotionDetails.discount}% off` : ''}

Requirements:
- Engaging caption (2-3 paragraphs, conversational tone)
- Call-to-action
- 20-30 relevant hashtags (mix of popular and niche)
- Image description for AI generation
- Optimal posting time for AV industry

Return as JSON:
{
  "caption": "...",
  "hashtags": ["nohashtag1", "nohashtag2", ...],
  "imagePrompt": "...",
  "optimalTime": "Tuesday 10:00 AM EST"
}`

          const igResponse = await ai.generate({
            model: 'googleai/gemini-2.0-flash-exp',
            prompt: igPrompt,
            config: { temperature: 0.8, maxOutputTokens: 1000 }
          })

          posts.instagram = JSON.parse(igResponse.text.replace(/```json\n?|\n?```/g, ''))
        }

        if (platform === 'facebook') {
          const fbPrompt = `Create a Facebook post for an audio/visual equipment rental company.

Content Type: ${input.contentType}
${input.equipmentName ? `Equipment: ${input.equipmentName}` : ''}
${input.projectDetails ? `Project: ${input.projectDetails}` : ''}
${input.promotionDetails ? `Promotion: ${input.promotionDetails.discount}% off until ${input.promotionDetails.validUntil}` : ''}

Requirements:
- Longer text format (3-5 paragraphs)
- Professional but friendly tone
- Include link placeholder if relevant
- Image description
- Optimal posting time

Return as JSON:
{
  "text": "...",
  "link": "https://egsoundlighting.com/...",
  "imagePrompt": "...",
  "optimalTime": "Wednesday 1:00 PM EST"
}`

          const fbResponse = await ai.generate({
            model: 'googleai/gemini-2.0-flash-exp',
            prompt: fbPrompt,
            config: { temperature: 0.7, maxOutputTokens: 1000 }
          })

          posts.facebook = JSON.parse(fbResponse.text.replace(/```json\n?|\n?```/g, ''))
        }

        if (platform === 'linkedin') {
          const liPrompt = `Create a LinkedIn post for an audio/visual equipment rental company.

Content Type: ${input.contentType}
${input.equipmentName ? `Equipment: ${input.equipmentName}` : ''}
${input.projectDetails ? `Project: ${input.projectDetails}` : ''}

Requirements:
- Professional tone, industry insights
- 2-4 paragraphs
- Focus on business value, ROI, professionalism
- 5-10 professional hashtags
- Optimal posting time for B2B audience

Return as JSON:
{
  "text": "...",
  "tone": "professional, insightful",
  "hashtags": ["EventProduction", "AVTechnology", ...],
  "optimalTime": "Tuesday 8:00 AM EST"
}`

          const liResponse = await ai.generate({
            model: 'googleai/gemini-2.0-flash-exp',
            prompt: liPrompt,
            config: { temperature: 0.6, maxOutputTokens: 800 }
          })

          posts.linkedin = JSON.parse(liResponse.text.replace(/```json\n?|\n?```/g, ''))
        }

        if (platform === 'twitter') {
          const twPrompt = `Create a Twitter/X post for an audio/visual equipment rental company.

Content Type: ${input.contentType}
${input.equipmentName ? `Equipment: ${input.equipmentName}` : ''}
${input.projectDetails ? `Project: ${input.projectDetails}` : ''}

Requirements:
- Main tweet: 280 characters max
- Concise, engaging, clear
- 3-5 relevant hashtags
- Optional: thread (2-3 additional tweets for complex topics)
- Optimal posting time

Return as JSON:
{
  "text": "...",
  "hashtags": ["AVRental", "EventTech", ...],
  "thread": ["tweet 2...", "tweet 3..."],
  "optimalTime": "Monday 9:00 AM EST"
}`

          const twResponse = await ai.generate({
            model: 'googleai/gemini-2.0-flash-exp',
            prompt: twPrompt,
            config: { temperature: 0.8, maxOutputTokens: 600 }
          })

          posts.twitter = JSON.parse(twResponse.text.replace(/```json\n?|\n?```/g, ''))
        }
      }

      // Evaluate confidence tier
      const confidenceValue =
        input.contentType === 'equipment_showcase' ? 1 :
        input.contentType === 'project_highlight' ? 1 :
        input.contentType === 'tips_tutorial' ? 2 :
        input.contentType === 'behind_scenes' ? 2 :
        input.contentType === 'promotion' ? 2 : 3 // industry_news

      const confidenceDecision = evaluateConfidenceTier(
        'content-publishing',
        confidenceValue,
        {}
      )

      logConfidenceDecision('social-media-generation', confidenceDecision, {
        contentType: input.contentType,
        platforms: input.platforms,
        autoPost: input.autoPost
      })

      // Determine status
      let status: 'draft' | 'scheduled' | 'published' | 'awaiting_approval' = 'draft'
      let scheduledFor: Date | undefined = input.scheduledFor

      if (input.autoPost && shouldProceedAutonomously(confidenceDecision)) {
        if (scheduledFor) {
          status = 'scheduled'
        } else {
          status = 'published'
        }
      } else if (confidenceDecision.requiresApproval) {
        status = 'awaiting_approval'
      }

      const output: SocialMediaOutputType = {
        workflowId,
        status,
        posts,
        confidenceTier: confidenceDecision.tier,
        requiresApproval: confidenceDecision.requiresApproval,
        scheduledFor,
        reasoning: confidenceDecision.reasoning
      }

      return output

    } catch (error) {
      console.error('Social media generation flow error:', error)
      throw error
    }
  }
)
