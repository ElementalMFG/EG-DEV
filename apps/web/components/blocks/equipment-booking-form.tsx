"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, useFieldArray } from "react-hook-form"
import * as z from "zod"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import {
  CalendarIcon,
  Plus,
  Trash2,
  Save,
  Send,
  FileText,
  Users,
  MapPin,
  Clock,
  DollarSign,
  AlertCircle,
  CheckCircle,
  Music,
  Lightbulb,
  Monitor,
  Mic
} from "lucide-react"

// Equipment categories and items
const EQUIPMENT_CATEGORIES = {
  audio: {
    name: "Audio Equipment",
    icon: <Music className="w-4 h-4" />,
    items: [
      { id: "mixer-32ch", name: "32-Channel Digital Mixer", price: 150, unit: "day" },
      { id: "speakers-main", name: "Main PA Speakers (Pair)", price: 200, unit: "day" },
      { id: "monitors-stage", name: "Stage Monitors (4x)", price: 100, unit: "day" },
      { id: "microphones-wireless", name: "Wireless Microphone System", price: 50, unit: "day" },
      { id: "di-boxes", name: "DI Box Set (8x)", price: 30, unit: "day" },
      { id: "cables-audio", name: "Audio Cable Package", price: 25, unit: "day" }
    ]
  },
  lighting: {
    name: "Lighting Equipment",
    icon: <Lightbulb className="w-4 h-4" />,
    items: [
      { id: "wash-lights", name: "LED Wash Lights (12x)", price: 180, unit: "day" },
      { id: "beam-lights", name: "Moving Beam Lights (6x)", price: 250, unit: "day" },
      { id: "spot-lights", name: "LED Spot Lights (8x)", price: 120, unit: "day" },
      { id: "controller-dmx", name: "DMX Lighting Controller", price: 100, unit: "day" },
      { id: "haze-machine", name: "Haze Machine", price: 75, unit: "day" },
      { id: "cables-lighting", name: "Lighting Cable Package", price: 40, unit: "day" }
    ]
  },
  video: {
    name: "Video Equipment",
    icon: <Monitor className="w-4 h-4" />,
    items: [
      { id: "projector-4k", name: "4K Projector", price: 300, unit: "day" },
      { id: "screens-projection", name: "Projection Screens", price: 100, unit: "day" },
      { id: "cameras-live", name: "Live Camera Setup (3x)", price: 400, unit: "day" },
      { id: "switcher-video", name: "Video Switcher", price: 200, unit: "day" },
      { id: "monitors-video", name: "Video Monitors", price: 80, unit: "day" }
    ]
  },
  staging: {
    name: "Staging & Rigging",
    icon: <Users className="w-4 h-4" />,
    items: [
      { id: "stage-portable", name: "Portable Stage Sections", price: 150, unit: "day" },
      { id: "truss-lighting", name: "Lighting Truss System", price: 200, unit: "day" },
      { id: "backdrop-black", name: "Black Backdrop", price: 50, unit: "day" },
      { id: "barriers-crowd", name: "Crowd Barriers", price: 30, unit: "day" }
    ]
  }
}

// Form schema with comprehensive validation
const bookingFormSchema = z.object({
  // Event Details
  eventName: z.string().min(2, "Event name must be at least 2 characters"),
  eventType: z.string().min(1, "Please select an event type"),
  description: z.string().optional(),

  // Client Information
  clientName: z.string().min(2, "Client name is required"),
  clientEmail: z.string().email("Please enter a valid email address"),
  clientPhone: z.string().min(10, "Please enter a valid phone number"),
  clientCompany: z.string().optional(),

  // Event Schedule
  setupDate: z.date({
    required_error: "Setup date is required"
  }),
  eventDate: z.date({
    required_error: "Event date is required"
  }),
  strikeDate: z.date({
    required_error: "Strike date is required"
  }),
  setupTime: z.string().min(1, "Setup time is required"),
  eventStartTime: z.string().min(1, "Event start time is required"),
  eventEndTime: z.string().min(1, "Event end time is required"),

  // Venue Information
  venue: z.object({
    name: z.string().min(1, "Venue name is required"),
    address: z.string().min(1, "Venue address is required"),
    contactPerson: z.string().optional(),
    contactPhone: z.string().optional(),
    powerAvailable: z.string().min(1, "Please specify available power"),
    accessNotes: z.string().optional()
  }),

  // Equipment Selection
  equipment: z.array(z.object({
    categoryId: z.string(),
    itemId: z.string(),
    quantity: z.number().min(1, "Quantity must be at least 1"),
    duration: z.number().min(1, "Duration must be at least 1 day"),
    specialRequests: z.string().optional()
  })),

  // Services
  services: z.object({
    needCrew: z.boolean().default(false),
    crewSize: z.number().optional(),
    needDelivery: z.boolean().default(false),
    deliveryAddress: z.string().optional(),
    needTechnicalSupport: z.boolean().default(false),
    supportHours: z.number().optional()
  }),

  // Additional Details
  budget: z.number().optional(),
  specialRequirements: z.string().optional(),
  emergencyContact: z.object({
    name: z.string().optional(),
    phone: z.string().optional(),
    relation: z.string().optional()
  }).optional(),

  // Terms and Conditions
  agreeToTerms: z.boolean().refine(val => val === true, {
    message: "You must agree to the terms and conditions"
  }),
  agreeToInsurance: z.boolean().default(false),
  agreeToCancellation: z.boolean().default(false)
})

type BookingFormValues = z.infer<typeof bookingFormSchema>

export function EquipmentBookingForm() {
  const [currentStep, setCurrentStep] = React.useState("event")
  const [totalCost, setTotalCost] = React.useState(0)

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      eventName: "",
      eventType: "",
      description: "",
      clientName: "",
      clientEmail: "",
      clientPhone: "",
      clientCompany: "",
      venue: {
        name: "",
        address: "",
        contactPerson: "",
        contactPhone: "",
        powerAvailable: "",
        accessNotes: ""
      },
      equipment: [],
      services: {
        needCrew: false,
        needDelivery: false,
        needTechnicalSupport: false
      },
      specialRequirements: "",
      emergencyContact: {},
      agreeToTerms: false,
      agreeToInsurance: false,
      agreeToCancellation: false
    }
  })

  const { fields: equipmentFields, append: appendEquipment, remove: removeEquipment } = useFieldArray({
    control: form.control,
    name: "equipment"
  })

  // Calculate total cost
  React.useEffect(() => {
    const equipment = form.watch("equipment")
    const services = form.watch("services")

    let cost = 0

    // Equipment costs
    equipment?.forEach(item => {
      const category = Object.values(EQUIPMENT_CATEGORIES).find(cat =>
        cat.items.some(equip => equip.id === item.itemId)
      )
      const equipmentItem = category?.items.find(equip => equip.id === item.itemId)
      if (equipmentItem) {
        cost += equipmentItem.price * item.quantity * item.duration
      }
    })

    // Service costs
    if (services?.needCrew && services.crewSize) {
      cost += services.crewSize * 200 // $200 per crew member per day
    }
    if (services?.needDelivery) {
      cost += 150 // Delivery fee
    }
    if (services?.needTechnicalSupport && services.supportHours) {
      cost += services.supportHours * 100 // $100 per hour of tech support
    }

    setTotalCost(cost)
  }, [form.watch("equipment"), form.watch("services")])

  const addEquipmentItem = (categoryId: string, itemId: string) => {
    appendEquipment({
      categoryId,
      itemId,
      quantity: 1,
      duration: 1,
      specialRequests: ""
    })
  }

  const onSubmit = (values: BookingFormValues) => {
    console.log("Form submitted:", values)
    // Handle form submission
  }

  const steps = [
    { id: "event", title: "Event Details", icon: <FileText className="w-4 h-4" /> },
    { id: "client", title: "Client Info", icon: <Users className="w-4 h-4" /> },
    { id: "venue", title: "Venue", icon: <MapPin className="w-4 h-4" /> },
    { id: "equipment", title: "Equipment", icon: <Mic className="w-4 h-4" /> },
    { id: "services", title: "Services", icon: <Clock className="w-4 h-4" /> },
    { id: "review", title: "Review", icon: <CheckCircle className="w-4 h-4" /> }
  ]

  return (
    <div className="w-full bg-gradient-to-br from-black via-gray-900 to-black p-6 rounded-xl border border-neon-green/20">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-neon-green mb-2 flex items-center gap-3">
          <FileText className="w-6 h-6" />
          EQUIPMENT BOOKING REQUEST
          <Badge className="bg-neon-green/20 text-neon-green border-neon-green/40">
            PROFESSIONAL
          </Badge>
        </h2>
        <p className="text-neon-green/60">Complete equipment rental booking form for your event</p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all duration-300",
                  currentStep === step.id
                    ? "bg-neon-green/20 text-neon-green border border-neon-green/40"
                    : "bg-black/40 text-gray-400 border border-gray-700/40 hover:bg-gray-800/60"
                )}
                onClick={() => setCurrentStep(step.id)}
              >
                {step.icon}
                <span className="text-sm font-medium hidden sm:block">{step.title}</span>
              </div>
              {index < steps.length - 1 && (
                <div className="flex-1 h-px bg-gray-700/40 mx-2" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

          {/* Event Details Step */}
          {currentStep === "event" && (
            <Card className="bg-black/95 border-neon-green/20">
              <CardHeader>
                <CardTitle className="text-neon-green">Event Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="eventName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-neon-green">Event Name *</FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-black/60 border-gray-700" placeholder="Summer Concert Series" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="eventType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-neon-green">Event Type *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-black/60 border-gray-700">
                              <SelectValue placeholder="Select event type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="concert">Concert</SelectItem>
                            <SelectItem value="conference">Conference</SelectItem>
                            <SelectItem value="wedding">Wedding</SelectItem>
                            <SelectItem value="corporate">Corporate Event</SelectItem>
                            <SelectItem value="festival">Festival</SelectItem>
                            <SelectItem value="theater">Theater Performance</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neon-green">Event Description</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          className="bg-black/60 border-gray-700"
                          placeholder="Describe your event, audience size, special requirements..."
                          rows={3}
                        />
                      </FormControl>
                      <FormDescription className="text-gray-400">
                        Provide details about your event to help us recommend the right equipment
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="setupDate"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-neon-green">Setup Date *</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant="outline"
                                className={cn(
                                  "bg-black/60 border-gray-700 pl-3 text-left font-normal",
                                  !field.value && "text-muted-foreground"
                                )}
                              >
                                {field.value ? format(field.value, "PPP") : "Pick a date"}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={field.value}
                              onSelect={field.onChange}
                              disabled={(date) => date < new Date()}
                            />
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="eventDate"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-neon-green">Event Date *</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant="outline"
                                className={cn(
                                  "bg-black/60 border-gray-700 pl-3 text-left font-normal",
                                  !field.value && "text-muted-foreground"
                                )}
                              >
                                {field.value ? format(field.value, "PPP") : "Pick a date"}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={field.value}
                              onSelect={field.onChange}
                              disabled={(date) => date < new Date()}
                            />
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="strikeDate"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="text-neon-green">Strike Date *</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant="outline"
                                className={cn(
                                  "bg-black/60 border-gray-700 pl-3 text-left font-normal",
                                  !field.value && "text-muted-foreground"
                                )}
                              >
                                {field.value ? format(field.value, "PPP") : "Pick a date"}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={field.value}
                              onSelect={field.onChange}
                              disabled={(date) => date < new Date()}
                            />
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="setupTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-neon-green">Setup Time *</FormLabel>
                        <FormControl>
                          <Input {...field} type="time" className="bg-black/60 border-gray-700" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="eventStartTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-neon-green">Event Start *</FormLabel>
                        <FormControl>
                          <Input {...field} type="time" className="bg-black/60 border-gray-700" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="eventEndTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-neon-green">Event End *</FormLabel>
                        <FormControl>
                          <Input {...field} type="time" className="bg-black/60 border-gray-700" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Equipment Selection Step */}
          {currentStep === "equipment" && (
            <Card className="bg-black/95 border-neon-green/20">
              <CardHeader>
                <CardTitle className="text-neon-green flex items-center justify-between">
                  Equipment Selection
                  <Badge className="bg-neon-green/20 text-neon-green">
                    Total: ${totalCost.toLocaleString()}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="catalog" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 bg-black/60 border border-neon-green/20">
                    <TabsTrigger value="catalog">Equipment Catalog</TabsTrigger>
                    <TabsTrigger value="selected">Selected Items ({equipmentFields.length})</TabsTrigger>
                  </TabsList>

                  <TabsContent value="catalog" className="space-y-6">
                    {Object.entries(EQUIPMENT_CATEGORIES).map(([categoryId, category]) => (
                      <div key={categoryId}>
                        <h3 className="text-lg font-semibold text-neon-blue mb-3 flex items-center gap-2">
                          {category.icon}
                          {category.name}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {category.items.map((item) => (
                            <div
                              key={item.id}
                              className="p-3 bg-black/40 rounded border border-gray-700/50 hover:border-neon-green/40 transition-colors"
                            >
                              <div className="flex justify-between items-start mb-2">
                                <h4 className="font-medium text-white text-sm">{item.name}</h4>
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="outline"
                                  onClick={() => addEquipmentItem(categoryId, item.id)}
                                  className="h-8 px-2 border-neon-green/40 text-neon-green hover:bg-neon-green/10"
                                >
                                  <Plus className="w-3 h-3" />
                                </Button>
                              </div>
                              <p className="text-neon-green font-mono text-sm">
                                ${item.price}/{item.unit}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="selected" className="space-y-4">
                    {equipmentFields.length === 0 ? (
                      <div className="text-center py-8 text-gray-400">
                        <Mic className="w-12 h-12 mx-auto mb-2 opacity-40" />
                        <p>No equipment selected yet</p>
                        <p className="text-sm">Switch to the catalog tab to add items</p>
                      </div>
                    ) : (
                      equipmentFields.map((field, index) => {
                        const categoryId = form.watch(`equipment.${index}.categoryId`)
                        const itemId = form.watch(`equipment.${index}.itemId`)
                        const category = EQUIPMENT_CATEGORIES[categoryId as keyof typeof EQUIPMENT_CATEGORIES]
                        const item = category?.items.find(i => i.id === itemId)

                        return (
                          <div key={field.id} className="p-4 bg-black/40 rounded border border-gray-700/50">
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="font-medium text-white">{item?.name}</h4>
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => removeEquipment(index)}
                                className="text-red-400 hover:bg-red-500/10"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                              <FormField
                                control={form.control}
                                name={`equipment.${index}.quantity`}
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel className="text-neon-green text-sm">Quantity</FormLabel>
                                    <FormControl>
                                      <Input
                                        {...field}
                                        type="number"
                                        min="1"
                                        className="bg-black/60 border-gray-700"
                                        onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                                      />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />

                              <FormField
                                control={form.control}
                                name={`equipment.${index}.duration`}
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel className="text-neon-green text-sm">Duration (days)</FormLabel>
                                    <FormControl>
                                      <Input
                                        {...field}
                                        type="number"
                                        min="1"
                                        className="bg-black/60 border-gray-700"
                                        onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                                      />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />

                              <div className="flex flex-col justify-end">
                                <p className="text-sm text-gray-400">Subtotal</p>
                                <p className="text-lg font-mono text-neon-green">
                                  ${((item?.price || 0) * form.watch(`equipment.${index}.quantity`) * form.watch(`equipment.${index}.duration`)).toLocaleString()}
                                </p>
                              </div>
                            </div>

                            <FormField
                              control={form.control}
                              name={`equipment.${index}.specialRequests`}
                              render={({ field }) => (
                                <FormItem className="mt-3">
                                  <FormLabel className="text-neon-green text-sm">Special Requests</FormLabel>
                                  <FormControl>
                                    <Textarea
                                      {...field}
                                      className="bg-black/60 border-gray-700"
                                      placeholder="Any special configuration or requirements..."
                                      rows={2}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                        )
                      })
                    )}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                const currentIndex = steps.findIndex(step => step.id === currentStep)
                if (currentIndex > 0) {
                  setCurrentStep(steps[currentIndex - 1].id)
                }
              }}
              disabled={currentStep === steps[0].id}
              className="border-gray-600 text-gray-300 hover:bg-gray-800"
            >
              Previous
            </Button>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                className="border-neon-blue/40 text-neon-blue hover:bg-neon-blue/10"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Draft
              </Button>

              {currentStep === steps[steps.length - 1].id ? (
                <Button
                  type="submit"
                  className="bg-neon-green text-black hover:bg-neon-green/80"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Submit Request
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={() => {
                    const currentIndex = steps.findIndex(step => step.id === currentStep)
                    if (currentIndex < steps.length - 1) {
                      setCurrentStep(steps[currentIndex + 1].id)
                    }
                  }}
                  className="bg-neon-green text-black hover:bg-neon-green/80"
                >
                  Next
                </Button>
              )}
            </div>
          </div>
        </form>
      </Form>
    </div>
  )
}