'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, MapPin, Users, Star, ExternalLink, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useState } from 'react'

interface PortfolioProject {
  id: string
  title: string
  description: string
  projectType: string
  eventDate: string
  venue: string
  attendees: number
  images: string[]
  videoUrl?: string
  featured: boolean
  clientName: string
  equipmentUsed: string[]
  clientRating: number
  challenges?: string[]
  results?: string[]
}

// Mock data - in production this would come from Supabase portfolio_projects table
const MOCK_PROJECTS: PortfolioProject[] = [
  {
    id: '1',
    title: 'Austin Music Festival 2024',
    description: 'Large-scale outdoor music festival featuring 50+ artists across 3 stages with complete audio, lighting, and video production.',
    projectType: 'Festival',
    eventDate: '2024-09-15',
    venue: 'Zilker Park, Austin TX',
    attendees: 15000,
    images: ['/api/placeholder/800/600', '/api/placeholder/800/600'],
    videoUrl: 'https://example.com/video',
    featured: true,
    clientName: 'Austin Events Group',
    equipmentUsed: ['L-Acoustics K2', 'Martin MAC Quantum', 'LED Video Wall'],
    clientRating: 5.0,
    challenges: ['Outdoor weather conditions', 'Multi-stage synchronization'],
    results: ['Zero technical issues', '98% client satisfaction', 'Repeat booking secured'],
  },
  {
    id: '2',
    title: 'Corporate Annual Conference',
    description: 'Multi-day corporate conference with keynote presentations, breakout sessions, and evening entertainment.',
    projectType: 'Corporate',
    eventDate: '2024-08-22',
    venue: 'Austin Convention Center',
    attendees: 2500,
    images: ['/api/placeholder/800/600', '/api/placeholder/800/600'],
    featured: true,
    clientName: 'Tech Innovations Inc.',
    equipmentUsed: ['Yamaha QL5', 'QSC KW Series', 'Projectors & Screens'],
    clientRating: 4.9,
    results: ['Seamless AV transitions', 'Live streaming to 5000+ online viewers'],
  },
  {
    id: '3',
    title: 'Wedding at The Driskill Hotel',
    description: 'Elegant wedding ceremony and reception with premium audio, uplighting, and DJ services.',
    projectType: 'Wedding',
    eventDate: '2024-07-14',
    venue: 'The Driskill Hotel, Austin TX',
    attendees: 250,
    images: ['/api/placeholder/800/600'],
    featured: false,
    clientName: 'Sarah & Michael',
    equipmentUsed: ['QSC K12.2', 'LED Uplighting', 'Pioneer CDJ Setup'],
    clientRating: 5.0,
  },
  {
    id: '4',
    title: 'Charity Gala & Auction',
    description: 'High-profile charity event with live performances, silent auction, and video presentations.',
    projectType: 'Gala',
    eventDate: '2024-06-10',
    venue: 'Four Seasons Austin',
    attendees: 500,
    images: ['/api/placeholder/800/600', '/api/placeholder/800/600'],
    featured: true,
    clientName: 'Austin Charities Foundation',
    equipmentUsed: ['Complete Audio System', 'Intelligent Lighting', 'Video Production'],
    clientRating: 4.8,
  },
  {
    id: '5',
    title: 'Concert at Moody Theater',
    description: 'Live concert recording for national touring artist with multi-camera production.',
    projectType: 'Concert',
    eventDate: '2024-05-20',
    venue: 'Moody Theater, Austin TX',
    attendees: 3000,
    images: ['/api/placeholder/800/600'],
    featured: false,
    clientName: 'Confidential Artist',
    equipmentUsed: ['L-Acoustics X8', 'Robe Moving Heads', 'Multi-camera Setup'],
    clientRating: 5.0,
  },
  {
    id: '6',
    title: 'University Graduation Ceremony',
    description: 'Large-scale graduation with multiple ceremonies, live streaming, and family viewing areas.',
    projectType: 'Ceremony',
    eventDate: '2024-05-15',
    venue: 'University of Texas Stadium',
    attendees: 8000,
    images: ['/api/placeholder/800/600'],
    featured: false,
    clientName: 'University of Texas',
    equipmentUsed: ['Line Array System', 'LED Screens', 'Broadcast Equipment'],
    clientRating: 4.9,
  },
]

const PROJECT_TYPE_CONFIG: Record<string, { color: string; icon: string }> = {
  Festival: { color: 'neon-purple', icon: '🎪' },
  Corporate: { color: 'neon-cyan', icon: '💼' },
  Wedding: { color: 'neon-pink', icon: '💒' },
  Concert: { color: 'neon-orange', icon: '🎸' },
  Gala: { color: 'neon-green', icon: '🎭' },
  Ceremony: { color: 'neon-blue', icon: '🎓' },
}

interface EventGalleryProps {
  filterType?: string
  limit?: number
}

export function EventGallery({ filterType, limit }: EventGalleryProps) {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null)

  let filteredProjects = MOCK_PROJECTS
  if (filterType && filterType !== 'all') {
    filteredProjects = filteredProjects.filter(p => p.projectType === filterType)
  }
  if (limit) {
    filteredProjects = filteredProjects.slice(0, limit)
  }

  const featuredProjects = filteredProjects.filter(p => p.featured)
  const regularProjects = filteredProjects.filter(p => !p.featured)

  return (
    <div className="space-y-8">
      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-6">
            <Star className="h-5 w-5 text-neon-orange fill-neon-orange" />
            <h3 className="text-2xl font-bold text-white">Featured Projects</h3>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {featuredProjects.map((project, index) => {
              const typeConfig = PROJECT_TYPE_CONFIG[project.projectType]
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="group border-2 border-neon-green/30 bg-neon-green/5 hover:border-neon-green/60 transition-all duration-300 overflow-hidden">
                    {/* Image */}
                    <div className="relative h-72 bg-gray-900">
                      <Image
                        src={project.images[0]}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                      {/* Badges */}
                      <div className="absolute top-4 left-4 flex gap-2">
                        <Badge className="bg-neon-green text-black">Featured</Badge>
                        <Badge variant="outline" className={cn('bg-black/50 backdrop-blur', `text-${typeConfig.color} border-${typeConfig.color}/30`)}>
                          <span className="mr-1">{typeConfig.icon}</span>
                          {project.projectType}
                        </Badge>
                      </div>

                      {/* Video Play Button */}
                      {project.videoUrl && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Button
                            size="lg"
                            className="rounded-full w-16 h-16 bg-neon-green/90 hover:bg-neon-green text-black"
                          >
                            <Play className="h-8 w-8 fill-current" />
                          </Button>
                        </div>
                      )}

                      {/* Bottom Info */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                        <div className="flex flex-wrap gap-3 text-sm">
                          <div className="flex items-center gap-1 text-gray-300">
                            <Calendar className="h-4 w-4" />
                            {new Date(project.eventDate).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-1 text-gray-300">
                            <MapPin className="h-4 w-4" />
                            {project.venue.split(',')[0]}
                          </div>
                          <div className="flex items-center gap-1 text-gray-300">
                            <Users className="h-4 w-4" />
                            {project.attendees.toLocaleString()} attendees
                          </div>
                        </div>
                      </div>
                    </div>

                    <CardContent className="p-6 space-y-4">
                      <p className="text-muted-foreground line-clamp-2">{project.description}</p>

                      {/* Rating */}
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={cn(
                                'h-4 w-4',
                                i < Math.floor(project.clientRating)
                                  ? 'fill-neon-orange text-neon-orange'
                                  : 'text-gray-700'
                              )}
                            />
                          ))}
                        </div>
                        <span className="text-sm font-medium text-white">{project.clientRating}</span>
                        <span className="text-xs text-muted-foreground">by {project.clientName}</span>
                      </div>

                      {/* Equipment Tags */}
                      <div className="flex flex-wrap gap-2">
                        {project.equipmentUsed.slice(0, 3).map((equipment, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {equipment}
                          </Badge>
                        ))}
                        {project.equipmentUsed.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{project.equipmentUsed.length - 3} more
                          </Badge>
                        )}
                      </div>

                      <Button variant="outline" className="w-full group">
                        View Full Case Study
                        <ExternalLink className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      )}

      {/* Regular Projects Grid */}
      {regularProjects.length > 0 && (
        <div>
          {featuredProjects.length > 0 && (
            <h3 className="text-2xl font-bold text-white mb-6">More Projects</h3>
          )}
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
                  <Card className="group border-2 border-gray-800 hover:border-gray-700 transition-all duration-300 overflow-hidden">
                    <div className="relative h-48 bg-gray-900">
                      <Image
                        src={project.images[0]}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                      <Badge
                        variant="outline"
                        className={cn('absolute top-3 left-3 bg-black/50 backdrop-blur', `text-${typeConfig.color} border-${typeConfig.color}/30`)}
                      >
                        <span className="mr-1">{typeConfig.icon}</span>
                        {project.projectType}
                      </Badge>

                      <div className="absolute bottom-3 left-3 right-3">
                        <h4 className="text-lg font-bold text-white line-clamp-1">{project.title}</h4>
                      </div>
                    </div>

                    <CardContent className="p-4 space-y-3">
                      <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>

                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1 text-gray-400">
                          <Users className="h-3 w-3" />
                          {project.attendees.toLocaleString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-neon-orange text-neon-orange" />
                          <span className="text-white font-medium">{project.clientRating}</span>
                        </div>
                      </div>

                      <Button variant="outline" size="sm" className="w-full">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
