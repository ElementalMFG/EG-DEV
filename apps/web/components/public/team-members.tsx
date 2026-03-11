'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Mail,
  Award,
  Star,
  Briefcase,
  GraduationCap,
  Heart
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface TeamMember {
  id: string
  name: string
  role: string
  department: 'leadership' | 'audio' | 'lighting' | 'video' | 'operations'
  photo: string
  bio: string
  specialties: string[]
  experience: string
  certifications: string[]
  favoriteProject: string
  email?: string
  featured: boolean
  color: string
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Eric Garcia',
    role: 'Founder & CEO',
    department: 'leadership',
    photo: '/api/placeholder/400/400',
    bio: 'Founded EG Sound and Lighting in 2009 with a vision to bring professional-grade production to events of all sizes. With 20+ years in the industry, Eric has worked everything from arena tours to intimate weddings, bringing that same attention to detail to every project.',
    specialties: ['Business Strategy', 'Client Relations', 'System Design', 'Project Management'],
    experience: '20+ years',
    certifications: ['L-Acoustics Certified', 'ETCP Rigging', 'Yamaha CL/QL Certified'],
    favoriteProject: 'Transforming a local festival into a regional destination through production excellence',
    email: 'eric@egsoundlighting.com',
    featured: true,
    color: 'neon-cyan'
  },
  {
    id: '2',
    name: 'Sarah Mitchell',
    role: 'Director of Operations',
    department: 'leadership',
    photo: '/api/placeholder/400/400',
    bio: 'Sarah ensures every project runs smoothly from initial consultation through load-out. Her background in event management and technical production creates the perfect bridge between client vision and technical execution.',
    specialties: ['Operations Management', 'Client Services', 'Logistics', 'Team Coordination'],
    experience: '12+ years',
    certifications: ['PMP Certified', 'Event Management Professional', 'Safety Training'],
    favoriteProject: 'Coordinating simultaneous events across three venues for a corporate client',
    email: 'sarah@egsoundlighting.com',
    featured: true,
    color: 'neon-purple'
  },
  {
    id: '3',
    name: 'Marcus Johnson',
    role: 'Lead Audio Engineer',
    department: 'audio',
    photo: '/api/placeholder/400/400',
    bio: 'Marcus brings touring-level expertise to every event. Whether it\'s a 200-person wedding or a 5,000-person festival, he approaches each mix with the same professional standard that made him successful on national tours.',
    specialties: ['Live Sound Mixing', 'System Tuning', 'RF Coordination', 'Digital Consoles'],
    experience: '15+ years',
    certifications: ['Yamaha Rivage Certified', 'Shure Wireless Certified', 'Dante Level 3'],
    favoriteProject: 'Achieving perfect intelligibility in a challenging outdoor ceremony venue',
    featured: true,
    color: 'neon-green'
  },
  {
    id: '4',
    name: 'Jessica Chen',
    role: 'Lighting Designer',
    department: 'lighting',
    photo: '/api/placeholder/400/400',
    bio: 'Jessica creates lighting designs that enhance without overwhelming. Her theatrical background combined with event experience results in beautiful, purposeful lighting for any occasion.',
    specialties: ['Lighting Design', 'Theatrical Production', 'Architectural Lighting', 'Color Theory'],
    experience: '10+ years',
    certifications: ['ETC Eos Certified', 'Martin Professional Trained', 'USITT Member'],
    favoriteProject: 'Creating magical garden lighting that looked natural yet professionally lit',
    featured: true,
    color: 'neon-orange'
  },
  {
    id: '5',
    name: 'David Park',
    role: 'Video & LED Specialist',
    department: 'video',
    photo: '/api/placeholder/400/400',
    bio: 'David brings broadcast production expertise to corporate events, making every presentation look polished and professional. His technical knowledge ensures seamless video production for any format.',
    specialties: ['Video Production', 'LED Walls', 'Live Streaming', 'Content Management'],
    experience: '8+ years',
    certifications: ['Blackmagic Certified', 'Barco Certified', 'Disguise Certified'],
    favoriteProject: 'Successfully streaming a hybrid conference to 10,000 remote attendees',
    featured: false,
    color: 'neon-cyan'
  },
  {
    id: '6',
    name: 'Amanda Rodriguez',
    role: 'Installation Specialist',
    department: 'operations',
    photo: '/api/placeholder/400/400',
    bio: 'Amanda leads our permanent installation projects, working with churches, schools, and corporate clients to design and install systems that serve them for years to come.',
    specialties: ['System Design', 'Permanent Installations', 'Training', 'Technical Support'],
    experience: '9+ years',
    certifications: ['CTS Certified', 'Dante Certified', 'Low Voltage Licensed'],
    favoriteProject: 'Installing a complete worship center system that volunteers can operate confidently',
    featured: false,
    color: 'neon-purple'
  },
  {
    id: '7',
    name: 'Ryan Thompson',
    role: 'Stage & Rigging Manager',
    department: 'operations',
    photo: '/api/placeholder/400/400',
    bio: 'Ryan ensures all structural elements are safe, code-compliant, and professionally installed. His attention to detail and safety-first approach protects both our team and our clients.',
    specialties: ['Rigging', 'Staging', 'Safety Management', 'Load Calculations'],
    experience: '13+ years',
    certifications: ['ETCP Arena Rigger', 'OSHA 30', 'TÜV Certified'],
    favoriteProject: 'Complex truss structure for a fashion show with tight aesthetic requirements',
    featured: false,
    color: 'neon-green'
  },
  {
    id: '8',
    name: 'Lisa Wang',
    role: 'Client Success Manager',
    department: 'operations',
    photo: '/api/placeholder/400/400',
    bio: 'Lisa ensures every client feels heard, understood, and supported throughout their project. Her problem-solving skills and calm demeanor make even complex events feel manageable.',
    specialties: ['Client Relations', 'Project Coordination', 'Problem Solving', 'Communication'],
    experience: '7+ years',
    certifications: ['Event Planning Certified', 'Customer Success Professional'],
    favoriteProject: 'Helping a first-time event planner create a successful gala for 400 guests',
    featured: false,
    color: 'neon-pink'
  }
]

const DEPARTMENT_CONFIG = {
  leadership: { label: 'Leadership', color: 'neon-cyan', icon: '👔' },
  audio: { label: 'Audio', color: 'neon-green', icon: '🎵' },
  lighting: { label: 'Lighting', color: 'neon-orange', icon: '💡' },
  video: { label: 'Video', color: 'neon-purple', icon: '📹' },
  operations: { label: 'Operations', color: 'neon-pink', icon: '⚙️' }
}

export function TeamMembers() {
  const featuredTeam = TEAM_MEMBERS.filter(m => m.featured)
  const regularTeam = TEAM_MEMBERS.filter(m => !m.featured)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent">
          Meet Our Team
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Experienced professionals passionate about making your event exceptional
        </p>
      </div>

      {/* Leadership Team */}
      <div>
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Star className="h-6 w-6 text-neon-cyan fill-neon-cyan" />
          Leadership Team
        </h3>
        <div className="grid gap-8 md:grid-cols-2">
          {featuredTeam.map((member, index) => {
            const deptConfig = DEPARTMENT_CONFIG[member.department]

            return (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={cn('border-2 h-full', `border-${member.color}/30 bg-${member.color}/5 hover:border-${member.color}/60 transition-all duration-300`)}>
                  <CardContent className="p-6 space-y-6">
                    {/* Header with Photo */}
                    <div className="flex items-start gap-4">
                      <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-white/10 flex-shrink-0">
                        <Image
                          src={member.photo}
                          alt={member.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xl font-bold text-white mb-1">{member.name}</h4>
                        <p className={cn('text-sm font-medium mb-2', `text-${member.color}`)}>{member.role}</p>
                        <Badge variant="outline" className={cn('text-xs', `text-${deptConfig.color} border-${deptConfig.color}/30`)}>
                          {deptConfig.icon} {deptConfig.label}
                        </Badge>
                      </div>
                    </div>

                    {/* Bio */}
                    <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>

                    {/* Experience & Certifications */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 rounded-lg border border-gray-800 bg-gray-900">
                        <Briefcase className={cn('h-4 w-4 mb-2', `text-${member.color}`)} />
                        <div className="text-xs text-muted-foreground mb-1">Experience</div>
                        <div className="text-sm font-medium text-white">{member.experience}</div>
                      </div>
                      <div className="p-3 rounded-lg border border-gray-800 bg-gray-900">
                        <GraduationCap className={cn('h-4 w-4 mb-2', `text-${member.color}`)} />
                        <div className="text-xs text-muted-foreground mb-1">Certifications</div>
                        <div className="text-sm font-medium text-white">{member.certifications.length}</div>
                      </div>
                    </div>

                    {/* Specialties */}
                    <div>
                      <h5 className="text-xs font-semibold text-white mb-2">Specialties:</h5>
                      <div className="flex flex-wrap gap-1">
                        {member.specialties.map((specialty, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Certifications List */}
                    <div>
                      <h5 className="text-xs font-semibold text-white mb-2">Certifications:</h5>
                      <ul className="space-y-1">
                        {member.certifications.map((cert, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs">
                            <Award className={cn('h-3 w-3 flex-shrink-0 mt-0.5', `text-${member.color}`)} />
                            <span className="text-muted-foreground">{cert}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Favorite Project */}
                    <div className={cn('p-4 rounded-lg border-l-4', `border-${member.color} bg-${member.color}/5`)}>
                      <div className="flex items-start gap-2 mb-2">
                        <Heart className={cn('h-4 w-4 flex-shrink-0 mt-0.5', `text-${member.color}`)} />
                        <h5 className="text-xs font-semibold text-white">Favorite Project:</h5>
                      </div>
                      <p className="text-xs text-muted-foreground italic">{member.favoriteProject}</p>
                    </div>

                    {/* Contact */}
                    {member.email && (
                      <Button variant="outline" className="w-full" size="sm">
                        <Mail className="h-4 w-4 mr-2" />
                        Contact {member.name.split(' ')[0]}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Team Members */}
      <div>
        <h3 className="text-2xl font-bold text-white mb-6">Our Specialists</h3>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {regularTeam.map((member, index) => {
            const deptConfig = DEPARTMENT_CONFIG[member.department]

            return (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (featuredTeam.length + index) * 0.1 }}
              >
                <Card className="border-2 border-gray-800 hover:border-gray-700 transition-all duration-300 h-full">
                  <CardContent className="p-6 space-y-4">
                    {/* Photo */}
                    <div className="relative w-full aspect-square rounded-lg overflow-hidden border-2 border-white/10">
                      <Image
                        src={member.photo}
                        alt={member.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div>
                      <h4 className="font-bold text-white mb-1">{member.name}</h4>
                      <p className={cn('text-sm font-medium mb-2', `text-${member.color}`)}>{member.role}</p>
                      <Badge variant="outline" className={cn('text-xs', `text-${deptConfig.color} border-${deptConfig.color}/30`)}>
                        {deptConfig.icon} {deptConfig.label}
                      </Badge>
                    </div>

                    {/* Bio */}
                    <p className="text-xs text-muted-foreground line-clamp-3">{member.bio}</p>

                    {/* Experience */}
                    <div className="flex items-center gap-2 text-xs">
                      <Briefcase className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">{member.experience}</span>
                    </div>

                    {/* Specialties */}
                    <div className="flex flex-wrap gap-1">
                      {member.specialties.slice(0, 2).map((specialty, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                      {member.specialties.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{member.specialties.length - 2}
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Team Stats */}
      <Card className="border-2 border-neon-green/20 bg-gradient-to-br from-neon-green/5 to-transparent">
        <CardContent className="p-8">
          <div className="text-center space-y-6">
            <Award className="h-12 w-12 text-neon-green mx-auto" />
            <h3 className="text-2xl font-bold text-white">Our Team by the Numbers</h3>
            <div className="grid gap-6 md:grid-cols-4">
              {[
                { label: 'Team Members', value: '25+', color: 'neon-green' },
                { label: 'Combined Experience', value: '200+ years', color: 'neon-cyan' },
                { label: 'Industry Certifications', value: '75+', color: 'neon-purple' },
                { label: 'Average Tenure', value: '6 years', color: 'neon-orange' }
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className={cn('text-4xl font-bold mb-2', `text-${stat.color}`)}>{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Join Our Team CTA */}
      <Card className="border-2 border-neon-cyan/30 bg-gradient-to-br from-neon-cyan/10 to-transparent">
        <CardContent className="p-8 text-center space-y-4">
          <Briefcase className="h-12 w-12 text-neon-cyan mx-auto" />
          <h3 className="text-2xl font-bold text-white">Join Our Team</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We're always looking for talented, passionate professionals to join our growing team.
            If you love live events and technical production, we'd love to hear from you.
          </p>
          <Button size="lg" className="bg-neon-cyan hover:bg-neon-cyan/90 text-black">
            <Mail className="h-4 w-4 mr-2" />
            View Open Positions
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
