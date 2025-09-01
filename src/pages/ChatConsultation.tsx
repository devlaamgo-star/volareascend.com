import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MedicalDisclaimer, EmergencyBanner } from '@/components/ui/medical-disclaimer';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Navigation } from '@/components/ui/navigation';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { 
  MessageCircle, 
  Calendar as CalendarIcon,
  Clock,
  Heart,
  Star,
  User,
  CreditCard,
  Shield,
  CheckCircle,
  ArrowLeft,
  Camera,
  Zap
} from 'lucide-react';
import { format } from 'date-fns';
import { useNavigate } from 'react-router-dom';

const chatSchema = z.object({
  petName: z.string().min(1, "Pet's name is required"),
  petType: z.string().min(1, "Pet type is required"),
  breed: z.string().min(1, "Breed is required"),
  age: z.string().min(1, "Age is required"),
  urgency: z.string().min(1, "Urgency level is required"),
  symptoms: z.string().min(1, "Symptoms/concerns are required"),
  date: z.date({ required_error: "Date is required" }),
  time: z.string().min(1, "Preferred time is required"),
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(1, "Phone number is required"),
  location: z.string().min(1, "Location is required"),
});

type ChatFormData = z.infer<typeof chatSchema>;

const ChatConsultation = () => {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const navigate = useNavigate();
  
  const { register, handleSubmit, setValue, formState: { errors, isValid } } = useForm<ChatFormData>({
    resolver: zodResolver(chatSchema),
    mode: "onChange",
  });

  const urgencyLevels = [
    { value: 'routine', label: 'Routine Check-up', description: 'General wellness, vaccinations, preventive care' },
    { value: 'concern', label: 'Health Concern', description: 'Behavioral changes, minor symptoms' },
    { value: 'urgent', label: 'Urgent Care', description: 'Persistent symptoms, pain, discomfort' },
    { value: 'emergency', label: 'Emergency', description: 'Severe symptoms, life-threatening conditions' }
  ];

  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM'
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Chat Consultation with Licensed Veterinarians | VolarPet's - $29</title>
        <meta name="description" content="Quick text-based chat consultation with licensed veterinarians. Share photos, get professional advice, and receive written care plans. Starting at $29." />
        <meta name="keywords" content="chat consultation, online vet chat, pet text consultation, veterinary messaging, quick vet advice, pet chat support" />
        <meta property="og:title" content="Chat Consultation with Licensed Veterinarians - VolarPet's" />
        <meta property="og:description" content="Get quick professional advice through text-based chat with photo sharing. Licensed veterinarians available 24/7 starting at $29." />
        <meta property="og:type" content="service" />
        <link rel="canonical" href="https://volarpets.com/chat-consultation" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "name": "Chat Consultation",
              "description": "Text-based consultation with licensed veterinarians with photo sharing",
              "provider": {
                "@type": "Organization",
                "name": "VolarPet's"
              },
              "offers": {
                "@type": "Offer",
                "price": "29",
                "priceCurrency": "USD",
                "description": "10-20 minute chat consultation with licensed veterinarian"
              },
              "areaServed": {
                "@type": "Country",
                "name": "United States"
              }
            }
          `}
        </script>
      </Helmet>
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-8 px-4 bg-gradient-care">
        <div className="container mx-auto">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/book-consultation')}
            className="mb-4 text-secondary-foreground hover:text-secondary-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Consultation Options
          </Button>
          
          <div className="text-center">
            <Badge variant="secondary" className="mx-auto mb-4">
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat Consultation
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-secondary-foreground mb-4">
              Book Your Chat Consultation
            </h1>
            <p className="text-xl text-secondary-foreground/90 max-w-2xl mx-auto">
              Quick and convenient text-based consultation with photo sharing capabilities.
            </p>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-4xl">
          <EmergencyBanner />
          
          <Card className="mb-8 border-primary/20">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 gradient-primary rounded-xl flex items-center justify-center">
                    <MessageCircle className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">Chat Consultation</CardTitle>
                    <CardDescription>10-20 minute text-based session with a licensed veterinarian for professional advice</CardDescription>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary">$25</div>
                  <div className="text-sm text-muted-foreground">per session</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">What's Included:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center text-sm">
                      <CheckCircle className="w-4 h-4 text-accent-green mr-2" />
                      Text-based consultation
                    </li>
                    <li className="flex items-center text-sm">
                      <CheckCircle className="w-4 h-4 text-accent-green mr-2" />
                      Photo sharing capability
                    </li>
                    <li className="flex items-center text-sm">
                      <CheckCircle className="w-4 h-4 text-accent-green mr-2" />
                      Quick professional advice
                    </li>
                    <li className="flex items-center text-sm">
                      <CheckCircle className="w-4 h-4 text-accent-green mr-2" />
                      Follow-up support
                    </li>
                    <li className="flex items-center text-sm">
                      <CheckCircle className="w-4 h-4 text-accent-green mr-2" />
                      Written care plan
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Best For:</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Quick questions and concerns</li>
                    <li>• Medication inquiries</li>
                    <li>• Behavioral questions</li>
                    <li>• Feeding and nutrition advice</li>
                    <li>• Follow-up consultations</li>
                    <li>• Non-urgent concerns</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Special Features */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <Card className="border-accent-green/20">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-accent-green/10 rounded-lg flex items-center justify-center">
                    <Camera className="w-5 h-5 text-accent-green" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Photo Sharing</h4>
                    <p className="text-xs text-muted-foreground">Share photos of symptoms or conditions</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-secondary/20">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                    <Zap className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Quick Response</h4>
                    <p className="text-xs text-muted-foreground">Get answers within minutes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Form */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Schedule Your Chat Consultation</CardTitle>
              <CardDescription>Fill in the details below to start your chat session</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Pet Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center">
                  <Heart className="w-5 h-5 mr-2" />
                  Pet Information
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Pet's Name</Label>
                    <Input placeholder="Enter your pet's name" {...register("petName")} />
                    {errors.petName && <p className="text-red-500 text-sm">{errors.petName.message}</p>}
                  </div>
                  <div>
                    <Label>Pet Type</Label>
                    <Select onValueChange={(val) => setValue("petType", val, { shouldValidate: true })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select pet type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dog">Dog</SelectItem>
                        <SelectItem value="cat">Cat</SelectItem>
                        <SelectItem value="bird">Bird</SelectItem>
                        <SelectItem value="rabbit">Rabbit</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.petType && <p className="text-red-500 text-sm">{errors.petType.message}</p>}
                  </div>
                  <div>
                    <Label>Breed</Label>
                    <Input placeholder="Enter breed" {...register("breed")} />
                    {errors.breed && <p className="text-red-500 text-sm">{errors.breed.message}</p>}
                  </div>
                  <div>
                    <Label>Age</Label>
                    <Input placeholder="Enter age" {...register("age")} />
                    {errors.age && <p className="text-red-500 text-sm">{errors.age.message}</p>}
                  </div>
                </div>
              </div>

              {/* Urgency Level */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">How urgent is your concern?</h3>
                <RadioGroup onValueChange={(val) => setValue("urgency", val, { shouldValidate: true })}>
                  {urgencyLevels.map((level) => (
                    <div key={level.value} className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-accent/50">
                      <RadioGroupItem value={level.value} id={level.value} className="mt-1" />
                      <div className="space-y-1">
                        <Label htmlFor={level.value} className="font-medium">
                          {level.label}
                        </Label>
                        <p className="text-sm text-muted-foreground">{level.description}</p>
                        {errors.urgency && <p className="text-red-500 text-sm">{errors.urgency.message}</p>}
              </div>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Symptoms/Concerns */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Describe your pet's symptoms or concerns</h3>
                <Textarea 
                  placeholder="Please describe what you've noticed about your pet's behavior, symptoms, or any concerns you have."
                  className="min-h-[120px]"
                  {...register("symptoms")}
                />
                {errors.symptoms && <p className="text-red-500 text-sm">{errors.symptoms.message}</p>}
                <p className="text-sm text-muted-foreground">
                  💡 Tip: You'll be able to share photos during your chat session
                </p>
              </div>

              {/* Schedule */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center">
                  <CalendarIcon className="w-5 h-5 mr-2" />
                  Select Date & Time
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label>Preferred Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start">
                          <CalendarIcon className="w-4 h-4 mr-2" />
                          {selectedDate ? format(selectedDate, 'PPP') : 'Pick a date'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={(date) => {
                            setSelectedDate(date);
                            if (date) setValue("date", date, { shouldValidate: true });
                          }}
                          initialFocus
                        />
                        {errors.date && <p className="text-red-500 text-sm">{errors.date.message}</p>}
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div>
                    <Label>Preferred Time</Label>
                    <Select onValueChange={(val) => setValue("time", val, { shouldValidate: true })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select time slot" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((time) => (
                          <SelectItem key={time} value={time}>
                            {time}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.time && <p className="text-red-500 text-sm">{errors.time.message}</p>}
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Your Information
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Full Name</Label>
                    <Input placeholder="Enter your full name" {...register("fullName")} />
                    {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName.message}</p>}
                  </div>
                  <div>
                    <Label>Email Address</Label>
                    <Input type="email" placeholder="Enter your email" {...register("email")} />
                    {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                  </div>
                  <div>
                    <Label>Phone Number</Label>
                    <Input placeholder="Enter your phone number" {...register("phone")} />
                    {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
                  </div>
                  <div>
                    <Label>Location</Label>
                    <Input placeholder="City, State" {...register("location")} />
                    {errors.location && <p className="text-red-500 text-sm">{errors.location.message}</p>}
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="pt-6 border-t space-y-4">
                <MedicalDisclaimer />
                <form
                  onSubmit={handleSubmit((data) => {
                    navigate('/checkout', { state: { type: 'Chat Consultation', price: 29, formData: data } });
                  })}
                >
                  <Button 
                    variant="hero" 
                    size="lg" 
                    className="w-full"
                    type="submit"
                    disabled={!isValid}
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    Book Chat Consultation - $29
                  </Button>
                </form>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 px-4 bg-accent/30">
        <div className="container mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-8 text-center">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-accent-green" />
              <span className="text-sm font-medium">256-bit SSL Encrypted</span>
            </div>
            <div className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium">Licensed Veterinarians</span>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-secondary" />
              <span className="text-sm font-medium">4.9★ Average Rating</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-care" />
              <span className="text-sm font-medium">Available 24/7</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ChatConsultation;
