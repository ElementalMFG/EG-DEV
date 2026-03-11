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
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"
import {
  Lightbulb,
  Zap,
  Palette,
  Settings,
  Play,
  Pause,
  Square,
  RotateCw,
  Sun,
  Moon,
  Stars,
  Flame,
  Waves,
  Sparkles
} from "lucide-react"

interface FixtureControlProps {
  fixtureId: number
  fixtureName: string
  type: "wash" | "beam" | "spot" | "strobe" | "laser"
  intensity: number[]
  position: {
    pan: number[]
    tilt: number[]
  }
  color: {
    red: number[]
    green: number[]
    blue: number[]
    white: number[]
  }
  effects: {
    strobe: number[]
    rotation: number[]
    focus: number[]
  }
  isActive: boolean
  isSelected: boolean
  onIntensityChange: (value: number[]) => void
  onPositionChange: (axis: "pan" | "tilt", value: number[]) => void
  onColorChange: (color: keyof FixtureControlProps["color"], value: number[]) => void
  onEffectChange: (effect: keyof FixtureControlProps["effects"], value: number[]) => void
  onToggle: () => void
  onSelect: () => void
}

function FixtureControl({
  fixtureId,
  fixtureName,
  type,
  intensity,
  position,
  color,
  effects,
  isActive,
  isSelected,
  onIntensityChange,
  onPositionChange,
  onColorChange,
  onEffectChange,
  onToggle,
  onSelect
}: FixtureControlProps) {
  const getTypeIcon = () => {
    switch (type) {
      case "wash": return <Sun className="w-4 h-4" />
      case "beam": return <Zap className="w-4 h-4" />
      case "spot": return <Lightbulb className="w-4 h-4" />
      case "strobe": return <Sparkles className="w-4 h-4" />
      case "laser": return <Stars className="w-4 h-4" />
      default: return <Lightbulb className="w-4 h-4" />
    }
  }

  const getTypeColor = () => {
    switch (type) {
      case "wash": return "neon-yellow"
      case "beam": return "neon-blue"
      case "spot": return "neon-green"
      case "strobe": return "neon-purple"
      case "laser": return "neon-pink"
      default: return "neon-green"
    }
  }

  return (
    <Card className={cn(
      "relative bg-black/95 border transition-all duration-300 cursor-pointer",
      isSelected ? "border-neon-green shadow-neon-green" : "border-gray-700/40",
      !isActive && "opacity-60"
    )} onClick={onSelect}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {getTypeIcon()}
            <div>
              <CardTitle className="text-sm text-white">{fixtureName}</CardTitle>
              <Badge
                variant="outline"
                className={cn(
                  "text-xs mt-1",
                  `border-${getTypeColor()}/40 text-${getTypeColor()}`
                )}
              >
                {type.toUpperCase()}
              </Badge>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <Switch
              checked={isActive}
              onCheckedChange={onToggle}
              className="data-[state=checked]:bg-neon-green"
            />
            <span className="text-xs text-gray-400 font-mono">#{fixtureId}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Intensity Control */}
        <div className="space-y-2">
          <Label className="text-xs text-neon-green font-semibold">INTENSITY</Label>
          <div className="flex items-center gap-3">
            <Slider
              value={intensity}
              onValueChange={onIntensityChange}
              className="flex-1"
              min={0}
              max={100}
              step={1}
              disabled={!isActive}
            />
            <span className="text-sm font-mono text-neon-green min-w-[3rem]">
              {intensity[0]}%
            </span>
          </div>
        </div>

        {/* Position Controls */}
        <div className="space-y-3">
          <Label className="text-xs text-neon-blue font-semibold">POSITION</Label>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-xs text-neon-blue/80">PAN</span>
                <span className="text-xs font-mono text-neon-blue/60">{position.pan[0]}°</span>
              </div>
              <Slider
                value={position.pan}
                onValueChange={(value) => onPositionChange("pan", value)}
                min={0}
                max={360}
                step={1}
                disabled={!isActive}
              />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-xs text-neon-blue/80">TILT</span>
                <span className="text-xs font-mono text-neon-blue/60">{position.tilt[0]}°</span>
              </div>
              <Slider
                value={position.tilt}
                onValueChange={(value) => onPositionChange("tilt", value)}
                min={0}
                max={180}
                step={1}
                disabled={!isActive}
              />
            </div>
          </div>
        </div>

        {/* Color Controls */}
        <div className="space-y-3">
          <Label className="text-xs text-neon-purple font-semibold">COLOR</Label>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(color).map(([colorName, value]) => (
              <div key={colorName} className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-xs text-neon-purple/80 uppercase">{colorName}</span>
                  <span className="text-xs font-mono text-neon-purple/60">{value[0]}</span>
                </div>
                <Slider
                  value={value}
                  onValueChange={(newValue) => onColorChange(colorName as keyof typeof color, newValue)}
                  min={0}
                  max={255}
                  step={1}
                  disabled={!isActive}
                  className="h-2"
                />
              </div>
            ))}
          </div>
          {/* Color Preview */}
          <div
            className="w-full h-4 rounded border border-gray-600"
            style={{
              backgroundColor: `rgb(${color.red[0]}, ${color.green[0]}, ${color.blue[0]})`
            }}
          />
        </div>

        {/* Effects */}
        <div className="space-y-3">
          <Label className="text-xs text-neon-orange font-semibold">EFFECTS</Label>
          {Object.entries(effects).map(([effectName, value]) => (
            <div key={effectName} className="space-y-1">
              <div className="flex justify-between">
                <span className="text-xs text-neon-orange/80 uppercase">{effectName}</span>
                <span className="text-xs font-mono text-neon-orange/60">{value[0]}</span>
              </div>
              <Slider
                value={value}
                onValueChange={(newValue) => onEffectChange(effectName as keyof typeof effects, newValue)}
                min={0}
                max={100}
                step={1}
                disabled={!isActive}
                className="h-2"
              />
            </div>
          ))}
        </div>
      </CardContent>

      {/* Activity Indicator */}
      {isActive && (
        <div className="absolute top-2 right-2">
          <div className={cn(
            "w-2 h-2 rounded-full animate-pulse",
            `bg-${getTypeColor()}`
          )} />
        </div>
      )}
    </Card>
  )
}

interface SceneControlProps {
  scenes: Array<{
    id: number
    name: string
    isActive: boolean
    description: string
  }>
  onSceneActivate: (sceneId: number) => void
}

function SceneControl({ scenes, onSceneActivate }: SceneControlProps) {
  return (
    <Card className="bg-black/95 border-neon-green/20">
      <CardHeader>
        <CardTitle className="text-neon-green flex items-center gap-2">
          <Palette className="w-5 h-5" />
          SCENE CONTROL
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {scenes.map((scene) => (
            <Button
              key={scene.id}
              variant={scene.isActive ? "default" : "outline"}
              onClick={() => onSceneActivate(scene.id)}
              className={cn(
                "h-auto p-3 flex flex-col items-start gap-1 transition-all duration-300",
                scene.isActive
                  ? "bg-neon-green text-black hover:bg-neon-green/80"
                  : "border-neon-green/40 text-neon-green hover:bg-neon-green/10"
              )}
            >
              <span className="font-semibold text-sm">{scene.name}</span>
              <span className="text-xs opacity-80">{scene.description}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

interface ShowControlProps {
  isPlaying: boolean
  currentCue: number
  totalCues: number
  onPlay: () => void
  onPause: () => void
  onStop: () => void
  onNextCue: () => void
  onPrevCue: () => void
}

function ShowControl({
  isPlaying,
  currentCue,
  totalCues,
  onPlay,
  onPause,
  onStop,
  onNextCue,
  onPrevCue
}: ShowControlProps) {
  return (
    <Card className="bg-black/95 border-neon-blue/20">
      <CardHeader>
        <CardTitle className="text-neon-blue flex items-center gap-2">
          <Play className="w-5 h-5" />
          SHOW CONTROL
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Transport Controls */}
        <div className="flex justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onPrevCue}
            className="border-neon-blue/40 text-neon-blue hover:bg-neon-blue/10"
          >
            ←
          </Button>
          <Button
            variant={isPlaying ? "default" : "outline"}
            size="sm"
            onClick={isPlaying ? onPause : onPlay}
            className={
              isPlaying
                ? "bg-neon-blue text-black hover:bg-neon-blue/80"
                : "border-neon-blue/40 text-neon-blue hover:bg-neon-blue/10"
            }
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onStop}
            className="border-red-500/40 text-red-400 hover:bg-red-500/10"
          >
            <Square className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onNextCue}
            className="border-neon-blue/40 text-neon-blue hover:bg-neon-blue/10"
          >
            →
          </Button>
        </div>

        {/* Cue Information */}
        <div className="text-center">
          <div className="text-2xl font-mono text-neon-blue">
            {currentCue} / {totalCues}
          </div>
          <div className="text-sm text-neon-blue/60">Current Cue</div>
        </div>

        {/* Progress Bar */}
        <Progress
          value={(currentCue / totalCues) * 100}
          className="bg-black/60"
        />
      </CardContent>
    </Card>
  )
}

export function LightingControlPanel() {
  const [fixtures, setFixtures] = React.useState([
    {
      id: 1,
      name: "Main Wash L",
      type: "wash" as const,
      intensity: [85],
      position: { pan: [45], tilt: [90] },
      color: { red: [255], green: [128], blue: [0], white: [50] },
      effects: { strobe: [0], rotation: [0], focus: [100] },
      isActive: true,
      isSelected: false
    },
    {
      id: 2,
      name: "Main Wash R",
      type: "wash" as const,
      intensity: [85],
      position: { pan: [315], tilt: [90] },
      color: { red: [255], green: [128], blue: [0], white: [50] },
      effects: { strobe: [0], rotation: [0], focus: [100] },
      isActive: true,
      isSelected: false
    },
    {
      id: 3,
      name: "Spot Center",
      type: "spot" as const,
      intensity: [100],
      position: { pan: [180], tilt: [45] },
      color: { red: [255], green: [255], blue: [255], white: [255] },
      effects: { strobe: [0], rotation: [0], focus: [80] },
      isActive: true,
      isSelected: true
    },
    {
      id: 4,
      name: "Beam Left",
      type: "beam" as const,
      intensity: [60],
      position: { pan: [90], tilt: [60] },
      color: { red: [0], green: [100], blue: [255], white: [0] },
      effects: { strobe: [0], rotation: [30], focus: [60] },
      isActive: false,
      isSelected: false
    },
    {
      id: 5,
      name: "Strobe Bank",
      type: "strobe" as const,
      intensity: [0],
      position: { pan: [180], tilt: [0] },
      color: { red: [255], green: [255], blue: [255], white: [255] },
      effects: { strobe: [0], rotation: [0], focus: [100] },
      isActive: false,
      isSelected: false
    },
    {
      id: 6,
      name: "Laser Array",
      type: "laser" as const,
      intensity: [40],
      position: { pan: [270], tilt: [30] },
      color: { red: [255], green: [0], blue: [128], white: [0] },
      effects: { strobe: [0], rotation: [80], focus: [90] },
      isActive: true,
      isSelected: false
    }
  ])

  const [scenes] = React.useState([
    { id: 1, name: "House Lights", isActive: false, description: "General illumination" },
    { id: 2, name: "Stage Wash", isActive: true, description: "Performance lighting" },
    { id: 3, name: "Concert", isActive: false, description: "High energy show" },
    { id: 4, name: "Ambient", isActive: false, description: "Low mood lighting" }
  ])

  const [showControl, setShowControl] = React.useState({
    isPlaying: false,
    currentCue: 1,
    totalCues: 24
  })

  const updateFixture = (id: number, updates: Partial<typeof fixtures[0]>) => {
    setFixtures(prev => prev.map(fixture =>
      fixture.id === id ? { ...fixture, ...updates } : fixture
    ))
  }

  const selectFixture = (id: number) => {
    setFixtures(prev => prev.map(fixture => ({
      ...fixture,
      isSelected: fixture.id === id
    })))
  }

  return (
    <div className="w-full bg-gradient-to-br from-black via-gray-900 to-black p-6 rounded-xl border border-neon-green/20">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-neon-green mb-2 flex items-center gap-3">
          <Lightbulb className="w-6 h-6" />
          EG LIGHTING CONTROL SYSTEM
          <Badge className="bg-neon-green/20 text-neon-green border-neon-green/40">
            DMX 512
          </Badge>
        </h2>
        <p className="text-neon-green/60">Professional lighting control with 6 fixtures and scene management</p>
      </div>

      <Tabs defaultValue="fixtures" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-black/60 border border-neon-green/20">
          <TabsTrigger value="fixtures" className="data-[state=active]:bg-neon-green data-[state=active]:text-black">
            Fixtures
          </TabsTrigger>
          <TabsTrigger value="scenes" className="data-[state=active]:bg-neon-green data-[state=active]:text-black">
            Scenes
          </TabsTrigger>
          <TabsTrigger value="shows" className="data-[state=active]:bg-neon-green data-[state=active]:text-black">
            Show Control
          </TabsTrigger>
        </TabsList>

        <TabsContent value="fixtures" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fixtures.map((fixture) => (
              <FixtureControl
                key={fixture.id}
                fixtureId={fixture.id}
                fixtureName={fixture.name}
                type={fixture.type}
                intensity={fixture.intensity}
                position={fixture.position}
                color={fixture.color}
                effects={fixture.effects}
                isActive={fixture.isActive}
                isSelected={fixture.isSelected}
                onIntensityChange={(value) => updateFixture(fixture.id, { intensity: value })}
                onPositionChange={(axis, value) => updateFixture(fixture.id, {
                  position: { ...fixture.position, [axis]: value }
                })}
                onColorChange={(color, value) => updateFixture(fixture.id, {
                  color: { ...fixture.color, [color]: value }
                })}
                onEffectChange={(effect, value) => updateFixture(fixture.id, {
                  effects: { ...fixture.effects, [effect]: value }
                })}
                onToggle={() => updateFixture(fixture.id, { isActive: !fixture.isActive })}
                onSelect={() => selectFixture(fixture.id)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="scenes" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SceneControl
              scenes={scenes}
              onSceneActivate={(sceneId) => console.log('Activate scene:', sceneId)}
            />
            <Card className="bg-black/95 border-neon-purple/20">
              <CardHeader>
                <CardTitle className="text-neon-purple">Scene Editor</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-neon-purple/60">Scene editing controls would go here</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="shows" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ShowControl
              isPlaying={showControl.isPlaying}
              currentCue={showControl.currentCue}
              totalCues={showControl.totalCues}
              onPlay={() => setShowControl(prev => ({ ...prev, isPlaying: true }))}
              onPause={() => setShowControl(prev => ({ ...prev, isPlaying: false }))}
              onStop={() => setShowControl(prev => ({ ...prev, isPlaying: false, currentCue: 1 }))}
              onNextCue={() => setShowControl(prev => ({
                ...prev,
                currentCue: Math.min(prev.currentCue + 1, prev.totalCues)
              }))}
              onPrevCue={() => setShowControl(prev => ({
                ...prev,
                currentCue: Math.max(prev.currentCue - 1, 1)
              }))}
            />
            <Card className="bg-black/95 border-neon-yellow/20">
              <CardHeader>
                <CardTitle className="text-neon-yellow">Cue List</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-neon-yellow/60">Cue list management would go here</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}