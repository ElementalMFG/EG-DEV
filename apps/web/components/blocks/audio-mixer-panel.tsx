"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import {
  Volume2,
  VolumeX,
  Headphones,
  Mic,
  Settings,
  Power,
  Waves,
  Zap,
  AudioLines
} from "lucide-react"

interface ChannelStripProps {
  channelNumber: number
  channelName: string
  gain: number[]
  eq: {
    high: number[]
    mid: number[]
    low: number[]
  }
  effects: {
    reverb: number[]
    delay: number[]
    chorus: number[]
  }
  isMuted: boolean
  isSolo: boolean
  isActive: boolean
  onGainChange: (value: number[]) => void
  onEqChange: (band: 'high' | 'mid' | 'low', value: number[]) => void
  onEffectChange: (effect: 'reverb' | 'delay' | 'chorus', value: number[]) => void
  onMuteToggle: () => void
  onSoloToggle: () => void
}

function ChannelStrip({
  channelNumber,
  channelName,
  gain,
  eq,
  effects,
  isMuted,
  isSolo,
  isActive,
  onGainChange,
  onEqChange,
  onEffectChange,
  onMuteToggle,
  onSoloToggle
}: ChannelStripProps) {
  return (
    <Card className={cn(
      "relative w-24 bg-black/95 border-neon-green/20 transition-all duration-300",
      isActive && "shadow-neon-green border-neon-green/60",
      isMuted && "opacity-60"
    )}>
      <CardHeader className="pb-2 pt-3">
        <div className="flex flex-col items-center space-y-1">
          <Badge
            variant="outline"
            className={cn(
              "text-xs font-mono bg-black/80 border-neon-green/40",
              isActive && "border-neon-green text-neon-green"
            )}
          >
            CH {channelNumber}
          </Badge>
          <span className="text-xs text-neon-green font-medium truncate w-full text-center">
            {channelName}
          </span>
        </div>
      </CardHeader>

      <CardContent className="px-2 pb-3">
        <div className="space-y-4">
          {/* Gain Control */}
          <div className="space-y-2">
            <Label className="text-xs text-neon-green/80">GAIN</Label>
            <div className="flex justify-center">
              <Slider
                value={gain}
                onValueChange={onGainChange}
                orientation="vertical"
                className="h-16 w-4"
                min={0}
                max={100}
                step={1}
              />
            </div>
            <div className="text-xs font-mono text-center text-neon-green/60">
              {gain[0]}dB
            </div>
          </div>

          <Separator className="bg-neon-green/20" />

          {/* EQ Section */}
          <div className="space-y-3">
            <Label className="text-xs text-neon-blue">EQ</Label>
            {Object.entries(eq).map(([band, value]) => (
              <div key={band} className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-neon-blue/80 uppercase">{band}</span>
                  <span className="text-xs font-mono text-neon-blue/60">{value[0]}</span>
                </div>
                <Slider
                  value={value}
                  onValueChange={(newValue) => onEqChange(band as keyof typeof eq, newValue)}
                  className="w-full h-2"
                  min={-20}
                  max={20}
                  step={0.5}
                />
              </div>
            ))}
          </div>

          <Separator className="bg-neon-purple/20" />

          {/* Effects Section */}
          <div className="space-y-3">
            <Label className="text-xs text-neon-purple">FX</Label>
            {Object.entries(effects).map(([effect, value]) => (
              <div key={effect} className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-neon-purple/80 uppercase">{effect}</span>
                  <span className="text-xs font-mono text-neon-purple/60">{value[0]}%</span>
                </div>
                <Slider
                  value={value}
                  onValueChange={(newValue) => onEffectChange(effect as keyof typeof effects, newValue)}
                  className="w-full h-2"
                  min={0}
                  max={100}
                  step={1}
                />
              </div>
            ))}
          </div>

          <Separator className="bg-neon-green/20" />

          {/* Control Buttons */}
          <div className="space-y-2">
            <Button
              variant={isSolo ? "default" : "outline"}
              size="sm"
              onClick={onSoloToggle}
              className={cn(
                "w-full text-xs h-7",
                isSolo
                  ? "bg-neon-yellow text-black hover:bg-neon-yellow/80"
                  : "border-neon-yellow/40 text-neon-yellow hover:bg-neon-yellow/10"
              )}
            >
              SOLO
            </Button>

            <Button
              variant={isMuted ? "default" : "outline"}
              size="sm"
              onClick={onMuteToggle}
              className={cn(
                "w-full text-xs h-7",
                isMuted
                  ? "bg-red-500 text-white hover:bg-red-600"
                  : "border-red-500/40 text-red-400 hover:bg-red-500/10"
              )}
            >
              {isMuted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
            </Button>
          </div>

          {/* Level Meter */}
          <div className="space-y-1">
            <Label className="text-xs text-green-400">LEVEL</Label>
            <div className="space-y-1">
              <Progress
                value={isActive ? Math.random() * 100 : 0}
                className="h-2 bg-black/60"
              />
              <Progress
                value={isActive ? Math.random() * 100 : 0}
                className="h-2 bg-black/60"
              />
            </div>
          </div>
        </div>
      </CardContent>

      {/* Activity Indicator */}
      {isActive && (
        <div className="absolute top-2 right-2">
          <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
        </div>
      )}
    </Card>
  )
}

interface MasterSectionProps {
  masterGain: number[]
  crossfader: number[]
  masterEq: {
    high: number[]
    mid: number[]
    low: number[]
  }
  onMasterGainChange: (value: number[]) => void
  onCrossfaderChange: (value: number[]) => void
  onMasterEqChange: (band: string, value: number[]) => void
}

function MasterSection({
  masterGain,
  crossfader,
  masterEq,
  onMasterGainChange,
  onCrossfaderChange,
  onMasterEqChange
}: MasterSectionProps) {
  return (
    <Card className="bg-black/95 border-neon-green/20 shadow-neon-green/20">
      <CardHeader>
        <CardTitle className="text-neon-green text-lg font-bold flex items-center gap-2">
          <AudioLines className="w-5 h-5" />
          MASTER CONTROL
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Master Gain */}
        <div className="space-y-3">
          <Label className="text-neon-green font-semibold">MASTER GAIN</Label>
          <div className="flex items-center justify-center">
            <Slider
              value={masterGain}
              onValueChange={onMasterGainChange}
              orientation="vertical"
              className="h-32 w-6"
              min={0}
              max={100}
              step={1}
            />
          </div>
          <div className="text-center">
            <span className="text-xl font-mono text-neon-green">{masterGain[0]}dB</span>
          </div>
        </div>

        <Separator className="bg-neon-green/30" />

        {/* Crossfader */}
        <div className="space-y-3">
          <Label className="text-neon-blue font-semibold">CROSSFADER</Label>
          <Slider
            value={crossfader}
            onValueChange={onCrossfaderChange}
            className="w-full h-4"
            min={0}
            max={100}
            step={1}
          />
          <div className="flex justify-between text-xs text-neon-blue/80">
            <span>A</span>
            <span className="font-mono">{crossfader[0]}%</span>
            <span>B</span>
          </div>
        </div>

        <Separator className="bg-neon-blue/30" />

        {/* Master EQ */}
        <div className="space-y-4">
          <Label className="text-neon-purple font-semibold">MASTER EQ</Label>
          {Object.entries(masterEq).map(([band, value]) => (
            <div key={band} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-neon-purple uppercase font-semibold">{band}</span>
                <span className="text-sm font-mono text-neon-purple/80">{value[0]}dB</span>
              </div>
              <Slider
                value={value}
                onValueChange={(newValue) => onMasterEqChange(band, newValue)}
                className="w-full h-3"
                min={-20}
                max={20}
                step={0.5}
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export function AudioMixerPanel() {
  const [channels, setChannels] = React.useState([
    {
      id: 1,
      name: "MIC 1",
      gain: [75],
      eq: { high: [0], mid: [0], low: [0] },
      effects: { reverb: [20], delay: [0], chorus: [0] },
      isMuted: false,
      isSolo: false,
      isActive: true
    },
    {
      id: 2,
      name: "MUSIC",
      gain: [60],
      eq: { high: [2], mid: [-1], low: [3] },
      effects: { reverb: [15], delay: [25], chorus: [10] },
      isMuted: false,
      isSolo: false,
      isActive: true
    },
    {
      id: 3,
      name: "DRUMS",
      gain: [80],
      eq: { high: [-2], mid: [1], low: [5] },
      effects: { reverb: [5], delay: [0], chorus: [0] },
      isMuted: false,
      isSolo: false,
      isActive: true
    },
    {
      id: 4,
      name: "BASS",
      gain: [70],
      eq: { high: [-5], mid: [0], low: [8] },
      effects: { reverb: [10], delay: [15], chorus: [5] },
      isMuted: false,
      isSolo: false,
      isActive: false
    }
  ])

  const [masterControls, setMasterControls] = React.useState({
    masterGain: [85],
    crossfader: [50],
    masterEq: { high: [1], mid: [0], low: [2] }
  })

  const updateChannel = (id: number, updates: Partial<typeof channels[0]>) => {
    setChannels(prev => prev.map(ch => ch.id === id ? { ...ch, ...updates } : ch))
  }

  return (
    <div className="w-full bg-gradient-to-br from-black via-gray-900 to-black p-6 rounded-xl border border-neon-green/20">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-neon-green mb-2 flex items-center gap-3">
          <Waves className="w-6 h-6" />
          EG SOUND MIXING CONSOLE
          <Badge className="bg-neon-green/20 text-neon-green border-neon-green/40">
            PROFESSIONAL
          </Badge>
        </h2>
        <p className="text-neon-green/60">Professional 4-channel audio mixer with advanced EQ and effects</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
        {/* Channel Strips */}
        <div className="lg:col-span-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {channels.map((channel) => (
              <ChannelStrip
                key={channel.id}
                channelNumber={channel.id}
                channelName={channel.name}
                gain={channel.gain}
                eq={channel.eq}
                effects={channel.effects}
                isMuted={channel.isMuted}
                isSolo={channel.isSolo}
                isActive={channel.isActive}
                onGainChange={(value) => updateChannel(channel.id, { gain: value })}
                onEqChange={(band, value) => updateChannel(channel.id, {
                  eq: { ...channel.eq, [band]: value }
                })}
                onEffectChange={(effect, value) => updateChannel(channel.id, {
                  effects: { ...channel.effects, [effect]: value }
                })}
                onMuteToggle={() => updateChannel(channel.id, { isMuted: !channel.isMuted })}
                onSoloToggle={() => updateChannel(channel.id, { isSolo: !channel.isSolo })}
              />
            ))}
          </div>
        </div>

        {/* Master Section */}
        <div className="lg:col-span-2">
          <MasterSection
            masterGain={masterControls.masterGain}
            crossfader={masterControls.crossfader}
            masterEq={masterControls.masterEq}
            onMasterGainChange={(value) => setMasterControls(prev => ({ ...prev, masterGain: value }))}
            onCrossfaderChange={(value) => setMasterControls(prev => ({ ...prev, crossfader: value }))}
            onMasterEqChange={(band, value) => setMasterControls(prev => ({
              ...prev,
              masterEq: { ...prev.masterEq, [band]: value }
            }))}
          />
        </div>
      </div>

      {/* Transport Controls */}
      <div className="mt-6 flex justify-center">
        <div className="flex gap-4 bg-black/60 p-4 rounded-lg border border-neon-green/20">
          <Button
            variant="outline"
            className="border-neon-green/40 text-neon-green hover:bg-neon-green/10"
          >
            <Power className="w-4 h-4 mr-2" />
            POWER
          </Button>
          <Button
            variant="outline"
            className="border-neon-blue/40 text-neon-blue hover:bg-neon-blue/10"
          >
            <Headphones className="w-4 h-4 mr-2" />
            MONITOR
          </Button>
          <Button
            variant="outline"
            className="border-neon-purple/40 text-neon-purple hover:bg-neon-purple/10"
          >
            <Settings className="w-4 h-4 mr-2" />
            SETTINGS
          </Button>
        </div>
      </div>
    </div>
  )
}