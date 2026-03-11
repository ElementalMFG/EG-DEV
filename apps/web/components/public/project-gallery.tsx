'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Star,
  Calendar,
  MapPin,
  Users,
  Award,
  Eye,
  ArrowRight,
  Search,
  Filter
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import Image from 'next/image'

// This would come from Supabase portfolio_projects table in production
interface Project {
  id: string
  title: string
  slug: string
  description: string
  shortDescription: string
  projectType: 'corporate_event' | 'wedding' | 'concert' | 'theater' | 'conference' | 'trade_show' | 'festival' | 'private_party' | 'installation' | 'rental'
  projectCategory: string
  projectSize: 'small' | 'medium' | 'large' | 'enterprise'
  complexityLevel: 'simple' | 'medium' | 'complex' | 'advanced'
  eventDate: string
  venueName: string
  venueType: string
  venueCapacity: number
  attendees?: number
  servicesProvided: string[]
  equipmentHighlights: string[]
  challengesOvercome: string[]
  innovativeSolutions: string[]
  featuredImageUrl: string
  imageUrls: string[]
  videoUrl?: string
  clientName: string
  clientCompany?: string
  clientIndustry?: string
  clientRating: number
  clientFeedback?: string
  budgetRange: string
  featured: boolean
  featuredOrder?: number
  viewCount: number
  tags: string[]
}

const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Annual Technology Summit 2024',
    slug: 'tech-summit-2024',
    description: 'Complete audiovisual production for three-day technology conference with 2,000+ attendees, including main stage, breakout rooms, and expo hall coverage',
    shortDescription: 'Three-day tech conference with full AV production',
    projectType: 'conference',
    projectCategory: 'Corporate Technology',
    projectSize: 'enterprise',
    complexityLevel: 'advanced',
    eventDate: '2024-09-15',
    venueName: 'San Francisco Convention Center',
    venueType: 'Convention Center',
    venueCapacity: 5000,
    attendees: 2200,
    servicesProvided: ['Audio Engineering', 'Lighting Design', 'Video Production', 'Live Streaming', 'Stage Management'],
    equipmentHighlights: ['L-Acoustics K2 Line Array', 'Yamaha Rivage PM10', 'Martin MAC Quantum', 'Blackmagic ATEM Production'],
    challengesOvercome: [
      'Multi-room audio distribution with zero latency',
      'Live streaming to 10,000+ virtual attendees',
      'Complex lighting cues synchronized with presentations'
    ],
    innovativeSolutions: [
      'Dante audio network spanning 15 rooms',
      'Custom lighting control integrated with presentation software',
      'Redundant streaming setup with automatic failover'
    ],
    featuredImageUrl: '/api/placeholder/1200/800',
    imageUrls: ['/api/placeholder/800/600', '/api/placeholder/800/600', '/api/placeholder/800/600'],
    videoUrl: 'https://youtube.com/watch?v=example',
    clientName: 'TechVision Global',
    clientCompany: 'TechVision Global Inc.',
    clientIndustry: 'Technology',
    clientRating: 5,
    clientFeedback: 'Exceptional execution on a complex multi-room production. The team handled everything flawlessly.',
    budgetRange: '$100,000 - $250,000',
    featured: true,
    featuredOrder: 1,
    viewCount: 3420,
    tags: ['Corporate', 'Conference', 'Live Streaming', 'Multi-Room', 'Large Scale']
  },
  {
    id: '2',
    title: 'Elegant Garden Wedding',
    slug: 'garden-wedding-thompson',
    description: 'Intimate outdoor wedding ceremony and reception with elegant uplighting, wireless audio, and custom lighting design for 180 guests',
    shortDescription: 'Outdoor wedding with elegant lighting and audio',
    projectType: 'wedding',
    projectCategory: 'Luxury Wedding',
    projectSize: 'medium',
    complexityLevel: 'medium',
    eventDate: '2024-08-20',
    venueName: 'Rosewood Estate Gardens',
    venueType: 'Outdoor Venue',
    venueCapacity: 250,
    attendees: 180,
    servicesProvided: ['Ceremony Audio', 'Reception Sound', 'Uplighting', 'DJ Services', 'Custom Lighting Design'],
    equipmentHighlights: ['QSC K12.2', 'Shure Wireless Mics', 'Chauvet Professional Uplighting', 'Pioneer DJ Setup'],
    challengesOvercome: [
      'Weather-resistant setup for outdoor ceremony',
      'Seamless audio transition from ceremony to reception',
      'Custom lighting to enhance natural garden ambiance'
    ],
    innovativeSolutions: [
      'Battery-powered wireless ceremony audio',
      'Color-matched uplighting to wedding theme',
      'Hidden cable management for aesthetic requirements'
    ],
    featuredImageUrl: '/api/placeholder/1200/800',
    imageUrls: ['/api/placeholder/800/600', '/api/placeholder/800/600'],
    clientName: 'Sarah & Michael Thompson',
    clientRating: 5,
    clientFeedback: 'They made our dream wedding come to life. The lighting was absolutely magical!',
    budgetRange: '$10,000 - $25,000',
    featured: true,
    featuredOrder: 2,
    viewCount: 1850,
    tags: ['Wedding', 'Outdoor', 'Elegant', 'Garden', 'DJ']
  },
  {
    id: '3',
    title: 'Summer Music Festival Main Stage',
    slug: 'summer-fest-main-stage',
    description: 'Main stage production for two-day outdoor music festival featuring 12 artists with professional touring-grade audio, lighting, and video',
    shortDescription: 'Two-day festival with touring-grade production',
    projectType: 'festival',
    projectCategory: 'Music Festival',
    projectSize: 'large',
    complexityLevel: 'advanced',
    eventDate: '2024-07-15',
    venueName: 'Riverside Amphitheater',
    venueType: 'Outdoor Amphitheater',
    venueCapacity: 8000,
    attendees: 7500,
    servicesProvided: ['Main Stage Audio', 'Festival Lighting', 'LED Video Wall', 'Backline Rental', 'Technical Management'],
    equipmentHighlights: ['L-Acoustics K1/K2', 'Martin MAC Viper', 'ROE Visual LED Wall', 'Yamaha CL5'],
    challengesOvercome: [
      'Quick changeovers between 12 artists',
      'Weather monitoring and contingency planning',
      'High SPL requirements for outdoor venue'
    ],
    innovativeSolutions: [
      'Dual console setup for seamless transitions',
      'Weather-resistant LED wall installation',
      'Optimized PA hang for maximum coverage'
    ],
    featuredImageUrl: '/api/placeholder/1200/800',
    imageUrls: ['/api/placeholder/800/600', '/api/placeholder/800/600', '/api/placeholder/800/600', '/api/placeholder/800/600'],
    videoUrl: 'https://youtube.com/watch?v=example2',
    clientName: 'SummerBeats Productions',
    clientCompany: 'SummerBeats LLC',
    clientIndustry: 'Entertainment',
    clientRating: 5,
    clientFeedback: 'Professional crew, touring-quality sound, and perfect execution throughout the entire festival.',
    budgetRange: '$150,000 - $300,000',
    featured: true,
    featuredOrder: 3,
    viewCount: 5230,
    tags: ['Festival', 'Concert', 'Outdoor', 'Large Scale', 'Multi-Artist']
  },
  {
    id: '4',
    title: 'Corporate Product Launch Gala',
    slug: 'product-launch-gala',
    description: 'High-end product launch event with theatrical lighting, branded content displays, and immersive audio for 500 VIP guests',
    shortDescription: 'VIP product launch with immersive production',
    projectType: 'corporate_event',
    projectCategory: 'Product Launch',
    projectSize: 'large',
    complexityLevel: 'complex',
    eventDate: '2024-10-05',
    venueName: 'Metropolitan Grand Ballroom',
    venueType: 'Hotel Ballroom',
    venueCapacity: 800,
    attendees: 500,
    servicesProvided: ['Audio Engineering', 'Theatrical Lighting', 'Video Production', 'Content Management', 'Show Calling'],
    equipmentHighlights: ['d&b audiotechnik V-Series', 'ETC ColorSource', 'Barco Projectors', 'Disguise Media Server'],
    challengesOvercome: [
      'Complex lighting cues synchronized with video content',
      'Brand-specific color matching requirements',
      'Multiple presentation formats and live demos'
    ],
    innovativeSolutions: [
      'Pre-programmed show timeline with backup systems',
      'Custom branded content integration',
      'Wireless presentation system with seamless switching'
    ],
    featuredImageUrl: '/api/placeholder/1200/800',
    imageUrls: ['/api/placeholder/800/600', '/api/placeholder/800/600'],
    clientName: 'Innovation Labs',
    clientCompany: 'Innovation Labs Inc.',
    clientIndustry: 'Technology',
    clientRating: 5,
    clientFeedback: 'The production quality exceeded our expectations. Our product looked incredible!',
    budgetRange: '$75,000 - $150,000',
    featured: true,
    featuredOrder: 4,
    viewCount: 2680,
    tags: ['Corporate', 'Product Launch', 'Theatrical', 'VIP', 'Brand Event']
  },
  {
    id: '5',
    title: 'University Theater Production',
    slug: 'university-theater',
    description: 'Complete lighting and audio design for university musical theater production with 15 performances',
    shortDescription: 'Musical theater with professional lighting and audio',
    projectType: 'theater',
    projectCategory: 'Performing Arts',
    projectSize: 'medium',
    complexityLevel: 'complex',
    eventDate: '2024-11-01',
    venueName: 'University Performing Arts Center',
    venueType: 'Theater',
    venueCapacity: 600,
    attendees: 450,
    servicesProvided: ['Lighting Design', 'Audio Design', 'Wireless Microphones', 'Sound Effects', 'Technical Direction'],
    equipmentHighlights: ['ETC Eos Console', 'Sennheiser IEM Systems', 'Shure Wireless Mics', 'QLab Playback'],
    challengesOvercome: [
      'Complex lighting cues for scene changes',
      '18-channel wireless microphone coordination',
      'Integration with existing house systems'
    ],
    innovativeSolutions: [
      'Automated lighting scenes programmed in advance',
      'Wireless mic frequency coordination to avoid interference',
      'Student crew training and support'
    ],
    featuredImageUrl: '/api/placeholder/1200/800',
    imageUrls: ['/api/placeholder/800/600', '/api/placeholder/800/600'],
    clientName: 'State University Theater Department',
    clientCompany: 'State University',
    clientIndustry: 'Education',
    clientRating: 5,
    clientFeedback: 'Professional support that helped our students create a truly memorable production.',
    budgetRange: '$25,000 - $50,000',
    featured: false,
    viewCount: 980,
    tags: ['Theater', 'Education', 'Musical', 'Performing Arts']
  },
  {
    id: '6',
    title: 'Trade Show Booth Installation',
    slug: 'trade-show-booth',
    description: 'Custom AV installation for technology company trade show booth including LED walls, interactive displays, and branded lighting',
    shortDescription: 'Trade show booth with LED walls and interactive displays',
    projectType: 'trade_show',
    projectCategory: 'Exhibition',
    projectSize: 'medium',
    complexityLevel: 'medium',
    eventDate: '2024-09-28',
    venueName: 'Las Vegas Convention Center',
    venueType: 'Convention Center',
    venueCapacity: 2000,
    servicesProvided: ['LED Wall Installation', 'Interactive Displays', 'Branded Lighting', 'Audio System', 'Content Playback'],
    equipmentHighlights: ['ROE Visual CB5', 'Samsung Commercial Displays', 'QSC Speakers', 'BrightSign Players'],
    challengesOvercome: [
      'Quick 8-hour installation timeline',
      'Integration with existing booth structure',
      'Content loop synchronization across multiple displays'
    ],
    innovativeSolutions: [
      'Modular LED wall configuration for easy setup',
      'Centralized content management system',
      'Wireless control for on-the-fly adjustments'
    ],
    featuredImageUrl: '/api/placeholder/1200/800',
    imageUrls: ['/api/placeholder/800/600'],
    clientName: 'NexGen Solutions',
    clientCompany: 'NexGen Solutions Corp.',
    clientIndustry: 'Technology',
    clientRating: 4,
    clientFeedback: 'Quick installation and the LED wall drew significant attention to our booth.',
    budgetRange: '$15,000 - $35,000',
    featured: false,
    viewCount: 750,
    tags: ['Trade Show', 'Exhibition', 'LED Wall', 'Interactive']
  }
]

const PROJECT_TYPE_CONFIG = {
  corporate_event: { label: 'Corporate Event', color: 'neon-cyan', icon: '🏢' },
  wedding: { label: 'Wedding', color: 'neon-pink', icon: '💒' },
  concert: { label: 'Concert', color: 'neon-purple', icon: '🎸' },
  theater: { label: 'Theater', color: 'neon-orange', icon: '🎭' },
  conference: { label: 'Conference', color: 'neon-blue', icon: '🎤' },
  trade_show: { label: 'Trade Show', color: 'neon-green', icon: '🏛️' },
  festival: { label: 'Festival', color: 'neon-purple', icon: '🎪' },
  private_party: { label: 'Private Party', color: 'neon-pink', icon: '🎉' },
  installation: { label: 'Installation', color: 'neon-cyan', icon: '🔧' },
  rental: { label: 'Equipment Rental', color: 'neon-green', icon: '📦' }
}

export function ProjectGallery() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState<string>('all')
  const [selectedSize, setSelectedSize] = useState<string>('all')

  const filteredProjects = MOCK_PROJECTS.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesType = selectedType === 'all' || project.projectType === selectedType
    const matchesSize = selectedSize === 'all' || project.projectSize === selectedSize

    return matchesSearch && matchesType && matchesSize
  })

  const featuredProjects = filteredProjects.filter(p => p.featured).sort((a, b) => (a.featuredOrder || 0) - (b.featuredOrder || 0))
  const regularProjects = filteredProjects.filter(p => !p.featured)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent">
          Portfolio Projects
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore our recent projects and see how we've helped clients create memorable events and successful installations
        </p>
      </div>

      {/* Filters */}
      <Card className="border-2 border-gray-800 bg-gray-900">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Type Filter */}
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Project Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="corporate_event">Corporate Event</SelectItem>
                <SelectItem value="wedding">Wedding</SelectItem>
                <SelectItem value="concert">Concert</SelectItem>
                <SelectItem value="theater">Theater</SelectItem>
                <SelectItem value="conference">Conference</SelectItem>
                <SelectItem value="trade_show">Trade Show</SelectItem>
                <SelectItem value="festival">Festival</SelectItem>
                <SelectItem value="installation">Installation</SelectItem>
              </SelectContent>
            </Select>

            {/* Size Filter */}
            <Select value={selectedSize} onValueChange={setSelectedSize}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Project Size" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sizes</SelectItem>
                <SelectItem value="small">Small</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="large">Large</SelectItem>
                <SelectItem value="enterprise">Enterprise</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Active Filters Summary */}
          {(searchQuery || selectedType !== 'all' || selectedSize !== 'all') && (
            <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <span>Showing {filteredProjects.length} of {MOCK_PROJECTS.length} projects</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedType('all')
                  setSelectedSize('all')
                }}
                className="h-6 px-2 text-xs"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <div>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Award className="h-6 w-6 text-neon-orange" />
            Featured Projects
          </h3>
          <div className="grid gap-8 md:grid-cols-2">
            {featuredProjects.map((project, index) => {
              const typeConfig = PROJECT_TYPE_CONFIG[project.projectType]

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="border-2 border-neon-orange/30 bg-gradient-to-br from-neon-orange/5 to-transparent hover:border-neon-orange/60 transition-all duration-300 overflow-hidden group">
                    {/* Image */}
                    <div className="relative h-80 bg-gray-900">
                      <Image
                        src={project.featuredImageUrl}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                      {/* Badges */}
                      <div className="absolute top-4 left-4 flex gap-2">
                        <Badge className="bg-neon-orange text-black">
                          <Award className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                        <Badge variant="outline" className={cn('bg-black/50 backdrop-blur', `text-${typeConfig.color} border-${typeConfig.color}/30`)}>
                          {typeConfig.icon} {typeConfig.label}
                        </Badge>
                      </div>

                      {/* Stats */}
                      <div className="absolute top-4 right-4 flex flex-col gap-2">
                        <Badge variant="outline" className="bg-black/50 backdrop-blur">
                          <Eye className="h-3 w-3 mr-1" />
                          {project.viewCount.toLocaleString()}
                        </Badge>
                      </div>

                      {/* Title */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-300">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(project.eventDate).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {project.venueName}
                          </span>
                          {project.attendees && (
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              {project.attendees.toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <CardContent className="p-6 space-y-4">
                      <p className="text-muted-foreground">{project.shortDescription}</p>

                      {/* Client Rating */}
                      <div className="flex items-center gap-2">
                        <div className="flex">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={cn(
                                'h-4 w-4',
                                i < project.clientRating ? 'fill-neon-orange text-neon-orange' : 'text-gray-600'
                              )}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {project.clientName}
                        </span>
                      </div>

                      {/* Equipment Highlights */}
                      <div>
                        <h4 className="text-xs font-semibold text-white mb-2">Equipment Used:</h4>
                        <div className="flex flex-wrap gap-1">
                          {project.equipmentHighlights.slice(0, 3).map((equipment, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {equipment}
                            </Badge>
                          ))}
                          {project.equipmentHighlights.length > 3 && (
                            <Badge variant="secondary" className="text-xs">
                              +{project.equipmentHighlights.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* CTA */}
                      <Button className="w-full bg-neon-orange hover:bg-neon-orange/90 text-black">
                        View Full Case Study
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      )}

      {/* Regular Projects */}
      {regularProjects.length > 0 && (
        <div>
          <h3 className="text-2xl font-bold text-white mb-6">
            {featuredProjects.length > 0 ? 'More Projects' : 'All Projects'}
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {regularProjects.map((project, index) => {
              const typeConfig = PROJECT_TYPE_CONFIG[project.projectType]

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (featuredProjects.length + index) * 0.1 }}
                >
                  <Card className="border-2 border-gray-800 hover:border-gray-700 transition-all duration-300 overflow-hidden h-full group">
                    {/* Image */}
                    <div className="relative h-56 bg-gray-900">
                      <Image
                        src={project.featuredImageUrl}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                      {/* Badge */}
                      <div className="absolute top-3 left-3">
                        <Badge variant="outline" className={cn('bg-black/50 backdrop-blur text-xs', `text-${typeConfig.color} border-${typeConfig.color}/30`)}>
                          {typeConfig.icon} {typeConfig.label}
                        </Badge>
                      </div>

                      {/* View Count */}
                      <div className="absolute top-3 right-3">
                        <Badge variant="outline" className="bg-black/50 backdrop-blur text-xs">
                          <Eye className="h-3 w-3 mr-1" />
                          {project.viewCount}
                        </Badge>
                      </div>

                      {/* Title */}
                      <div className="absolute bottom-3 left-3 right-3">
                        <h4 className="text-lg font-bold text-white mb-1">{project.title}</h4>
                      </div>
                    </div>

                    <CardContent className="p-4 space-y-3">
                      <p className="text-sm text-muted-foreground line-clamp-2">{project.shortDescription}</p>

                      {/* Info */}
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(project.eventDate).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {project.venueName}
                        </div>
                        {project.attendees && (
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {project.attendees.toLocaleString()} attendees
                          </div>
                        )}
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              'h-3 w-3',
                              i < project.clientRating ? 'fill-neon-orange text-neon-orange' : 'text-gray-600'
                            )}
                          />
                        ))}
                      </div>

                      {/* CTA */}
                      <Button variant="outline" size="sm" className="w-full">
                        View Details
                        <ArrowRight className="h-3 w-3 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      )}

      {/* No Results */}
      {filteredProjects.length === 0 && (
        <Card className="border-2 border-gray-800">
          <CardContent className="p-12 text-center space-y-4">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-white">No Projects Found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filters to find what you're looking for
            </p>
            <Button
              onClick={() => {
                setSearchQuery('')
                setSelectedType('all')
                setSelectedSize('all')
              }}
            >
              Clear All Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
