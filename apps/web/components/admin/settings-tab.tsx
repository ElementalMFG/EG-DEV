'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Building, Bell, Users, Shield, Mail, MessageSquare, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState } from 'react'

interface TeamMember {
  id: string
  name: string
  email: string
  role: 'owner' | 'admin' | 'manager' | 'viewer'
  status: 'active' | 'invited' | 'inactive'
  lastActive: string
}

const TEAM_MEMBERS: TeamMember[] = [
  { id: '1', name: 'Dylan (You)', email: 'dylan@egsoundlighting.com', role: 'owner', status: 'active', lastActive: 'Now' },
  { id: '2', name: 'Sarah Johnson', email: 'sarah@egsoundlighting.com', role: 'admin', status: 'active', lastActive: '2 hours ago' },
  { id: '3', name: 'Mike Chen', email: 'mike@egsoundlighting.com', role: 'manager', status: 'active', lastActive: '1 day ago' },
  { id: '4', name: 'Emma Wilson', email: 'emma@egsoundlighting.com', role: 'viewer', status: 'invited', lastActive: 'Never' },
]

const ROLE_CONFIG = {
  owner: { label: 'Owner', color: 'neon-purple', permissions: 'Full access + billing' },
  admin: { label: 'Admin', color: 'neon-green', permissions: 'Full access' },
  manager: { label: 'Manager', color: 'neon-cyan', permissions: 'Manage operations' },
  viewer: { label: 'Viewer', color: 'gray-400', permissions: 'Read-only access' },
}

const STATUS_CONFIG = {
  active: { label: 'Active', color: 'neon-green' },
  invited: { label: 'Invited', color: 'neon-orange' },
  inactive: { label: 'Inactive', color: 'gray-500' },
}

export function SettingsTab() {
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [smsNotifications, setSmsNotifications] = useState(true)
  const [marketingEmails, setMarketingEmails] = useState(false)
  const [aiApprovals, setAiApprovals] = useState(true)

  return (
    <div className="space-y-6">
      {/* Business Information */}
      <Card className="border-2 border-neon-green/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="h-5 w-5 text-neon-green" />
            Business Information
          </CardTitle>
          <CardDescription>
            Update your business details and contact information
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="business-name">Business Name</Label>
              <Input
                id="business-name"
                defaultValue="EG Sound and Lighting"
                className="bg-gray-900 border-gray-800"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="business-email">Business Email</Label>
              <Input
                id="business-email"
                type="email"
                defaultValue="info@egsoundlighting.com"
                className="bg-gray-900 border-gray-800"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="business-phone">Business Phone</Label>
              <Input
                id="business-phone"
                type="tel"
                defaultValue="+1 (555) 123-4567"
                className="bg-gray-900 border-gray-800"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="business-website">Website</Label>
              <Input
                id="business-website"
                type="url"
                defaultValue="https://egsoundlighting.com"
                className="bg-gray-900 border-gray-800"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="business-address">Business Address</Label>
              <Input
                id="business-address"
                defaultValue="123 Event Boulevard, Suite 200, Austin, TX 78701"
                className="bg-gray-900 border-gray-800"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <Button className="bg-neon-green hover:bg-neon-green/90 text-black">
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card className="border-2 border-neon-cyan/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-neon-cyan" />
            Notification Preferences
          </CardTitle>
          <CardDescription>
            Configure how you receive notifications and alerts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Email Notifications */}
            <div className="flex items-center justify-between p-4 rounded-lg border border-gray-800 bg-gray-900">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-neon-cyan mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-white mb-1">Email Notifications</div>
                  <p className="text-xs text-muted-foreground">
                    Receive email alerts for important events, new orders, and system updates
                  </p>
                </div>
              </div>
              <Switch
                checked={emailNotifications}
                onCheckedChange={setEmailNotifications}
              />
            </div>

            {/* SMS Notifications */}
            <div className="flex items-center justify-between p-4 rounded-lg border border-gray-800 bg-gray-900">
              <div className="flex items-start gap-3">
                <MessageSquare className="h-5 w-5 text-neon-purple mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-white mb-1">SMS Notifications</div>
                  <p className="text-xs text-muted-foreground">
                    Get text messages for urgent alerts and delivery updates
                  </p>
                </div>
              </div>
              <Switch
                checked={smsNotifications}
                onCheckedChange={setSmsNotifications}
              />
            </div>

            {/* AI Approval Notifications */}
            <div className="flex items-center justify-between p-4 rounded-lg border border-gray-800 bg-gray-900">
              <div className="flex items-start gap-3">
                <Bell className="h-5 w-5 text-neon-green mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-white mb-1">AI Approval Requests</div>
                  <p className="text-xs text-muted-foreground">
                    Notify me when AI agents need approval for high-value actions
                  </p>
                </div>
              </div>
              <Switch
                checked={aiApprovals}
                onCheckedChange={setAiApprovals}
              />
            </div>

            {/* Marketing Emails */}
            <div className="flex items-center justify-between p-4 rounded-lg border border-gray-800 bg-gray-900">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-neon-orange mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-white mb-1">Marketing Updates</div>
                  <p className="text-xs text-muted-foreground">
                    Receive tips, feature updates, and industry news from EG Sound & Lighting
                  </p>
                </div>
              </div>
              <Switch
                checked={marketingEmails}
                onCheckedChange={setMarketingEmails}
              />
            </div>

            {/* Notification Frequency */}
            <div className="p-4 rounded-lg border border-gray-800 bg-gray-900">
              <div className="flex items-start gap-3 mb-3">
                <Clock className="h-5 w-5 text-neon-cyan mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-white mb-1">Notification Frequency</div>
                  <p className="text-xs text-muted-foreground mb-3">
                    How often should we send digest emails?
                  </p>
                </div>
              </div>
              <Select defaultValue="realtime">
                <SelectTrigger className="w-full bg-gray-950 border-gray-800">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="realtime">Real-time (immediate)</SelectItem>
                  <SelectItem value="hourly">Hourly digest</SelectItem>
                  <SelectItem value="daily">Daily digest</SelectItem>
                  <SelectItem value="weekly">Weekly digest</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Team Management */}
      <Card className="border-2 border-neon-purple/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-neon-purple" />
                Team Members
              </CardTitle>
              <CardDescription>
                Manage team access and permissions
              </CardDescription>
            </div>
            <Button size="sm" className="bg-neon-purple hover:bg-neon-purple/90 text-black">
              Invite Member
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between p-4 rounded-lg border border-gray-800 bg-gray-900"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-sm font-medium text-white">{member.name}</span>
                    <Badge
                      variant="outline"
                      className={cn(
                        'text-xs',
                        `bg-${ROLE_CONFIG[member.role].color}/10 text-${ROLE_CONFIG[member.role].color} border-${ROLE_CONFIG[member.role].color}/30`
                      )}
                    >
                      {ROLE_CONFIG[member.role].label}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={cn(
                        'text-xs',
                        `bg-${STATUS_CONFIG[member.status].color}/10 text-${STATUS_CONFIG[member.status].color} border-${STATUS_CONFIG[member.status].color}/30`
                      )}
                    >
                      {STATUS_CONFIG[member.status].label}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{member.email}</span>
                    <span>Last active: {member.lastActive}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {member.role !== 'owner' && (
                    <>
                      <Select defaultValue={member.role}>
                        <SelectTrigger className="w-[140px] h-8 text-xs bg-gray-950 border-gray-800">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admin">Admin</SelectItem>
                          <SelectItem value="manager">Manager</SelectItem>
                          <SelectItem value="viewer">Viewer</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button size="sm" variant="outline">
                        Remove
                      </Button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Security & Permissions */}
      <Card className="border-2 border-neon-orange/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-neon-orange" />
            Security & Permissions
          </CardTitle>
          <CardDescription>
            Role-based access control and security settings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(ROLE_CONFIG).map(([role, config]) => (
              <div
                key={role}
                className="p-4 rounded-lg border border-gray-800 bg-gray-900"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={cn('w-3 h-3 rounded-full', `bg-${config.color}`)} />
                    <span className="text-sm font-medium text-white">{config.label}</span>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {TEAM_MEMBERS.filter(m => m.role === role).length} member{TEAM_MEMBERS.filter(m => m.role === role).length !== 1 ? 's' : ''}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{config.permissions}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
