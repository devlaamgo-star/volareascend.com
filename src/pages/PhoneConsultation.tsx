import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Navigation } from '@/components/ui/navigation';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Phone, 
  Clock, 
  Heart, 
  Shield, 
  CheckCircle,
  ArrowLeft,
  CalendarIcon,
  Mic,
  Volume2,
  User,
  Zap
} from 'lucide-react';
import { format } from 'date-fns';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Helmet } from 'react-helmet';
import { MedicalDisclaimer, EmergencyBanner } from '@/components/ui/medical-disclaimer';

const phoneSchema = z.object({
  petName: z.string().min(1, "Pet's name is required"),
  petType: z.string().min(1, "Pet type is required"),
  breed: z.string().min(1, "Breed is required"),
  age: z.string().min(1, "Age is required"),
  weight: z.string().min(1, "Weight is required"),
  urgency: z.string().min(1, "Urgency is required"),
  symptoms: z.string().min(1, "Symptoms are required"),
  history: z.string().min(1, "Medical history is required"),
  date: z.date({ required_error: "Date is required" }),
  time: z.string().min(1, "Time is required"),
  phone: z.string().min(1, "Phone number is required"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
});

type PhoneFormData = z.infer<typeof phoneSchema>;

const PhoneConsultation = () => {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const navigate = useNavigate();

  const { register, handleSubmit, setValue, formState: { errors, isValid } } = useForm<PhoneFormData>({
    resolver: zodResolver(phoneSchema),
    mode: "onChange"
  });

  const urgencyLevels = [
    { value: 'routine', label: 'Routine Check-up', description: 'General wellness, vaccinations, preventive care' },
    { value: 'concern', label: 'Health Concern', description: 'Behavioral changes, minor symptoms' },
    { value: 'urgent', label: 'Urgent Care', description: 'Persistent symptoms, pain, discomfort' },
    { value: 'emergency', label: 'Emergency', description: 'Severe symptoms, life-threatening conditions' }
  ];

  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM'
  ];

  const benefits = [
    {
      icon: Volume2,
      title: 'Crystal Clear Audio',
      description: 'High-quality voice calls with noise cancellation for clear communication'
    },
    {
      icon: Clock,
      title: 'Convenient & Quick',
      description: 'No video setup needed - just pick up your phone and connect with a vet'
    },
    {
      icon: Mic,
      title: 'Call Recording',
      description: 'All consultations are recorded for your records and future reference'
    },
    {
      icon: Shield,
      title: 'Licensed Professionals',
      description: 'Speak directly with licensed veterinarians with years of experience'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Phone Consultation with Licensed Veterinarians | VolarPet's - $39</title>
        <meta name="description" content="Talk to licensed veterinarians over the phone. Get professional pet care advice, treatment recommendations, and prescriptions. No video setup needed. Starting at $39." />
        <meta name="keywords" content="phone consultation, vet phone call, pet phone advice, veterinary phone service, talk to vet, phone vet consultation" />
        <meta property="og:title" content="Phone Consultation with Licensed Veterinarians - VolarPet's" />
        <meta property="og:description" content="Direct phone consultation with licensed veterinarians. Professional pet care advice without video setup. Available 24/7 starting at $39." />
        <meta property="og:type" content="service" />
        <link rel="canonical" href="https://volarpets.com/phone-consultation" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "name": "Phone Consultation",
              "description": "Voice-only consultation with licensed veterinarians",
              "provider": {
                "@type": "Organization",
                "name": "VolarPet's"
              },
              "offers": {
                "@type": "Offer",
                "price": "39",
                "priceCurrency": "USD",
                "description": "15-20 minute phone consultation with licensed veterinarian"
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
      
      {/* Header */}
      <section className="pt-20 pb-8 px-4">
        <div className="container mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
          
          <div className="text-center space-y-4">
            <Badge variant="secondary" className="w-fit mx-auto">
              <Phone className="w-4 h-4 mr-2" />
              Phone Consultation
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold">
              Talk to a vet over <span className="text-gradient-primary">phone</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Sometimes a simple phone call is all you need. Connect with licensed veterinarians 
              for professional advice without the need for video.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-16">
        <EmergencyBanner />
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Pet Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-secondary" />
                  Pet Information
                </CardTitle>
                <CardDescription>
                  Tell us about your pet so our veterinarian can be prepared
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="petName">Pet's Name</Label>
                    <Input id="petName" placeholder="e.g., Buddy" {...register("petName")} />
                    {errors.petName && <p className="text-red-500 text-sm">{errors.petName.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="petType">Pet Type</Label>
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
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="breed">Breed</Label>
                    <Input id="breed" placeholder="e.g., Golden Retriever" {...register("breed")} />
                    {errors.breed && <p className="text-red-500 text-sm">{errors.breed.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" placeholder="e.g., 3 years" {...register("age")} />
                    {errors.age && <p className="text-red-500 text-sm">{errors.age.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight</Label>
                    <Input id="weight" placeholder="e.g., 25 lbs" {...register("weight")} />
                    {errors.weight && <p className="text-red-500 text-sm">{errors.weight.message}</p>}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Consultation Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-secondary" />
                  Consultation Details
                </CardTitle>
                <CardDescription>
                  Describe your pet's condition and urgency level
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="urgency">Urgency Level</Label>
                  <Select onValueChange={(val) => setValue("urgency", val, { shouldValidate: true })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select urgency level" />
                    </SelectTrigger>
                    <SelectContent>
                      {urgencyLevels.map((level) => (
                        <SelectItem key={level.value} value={level.value}>
                          <div>
                            <div className="font-medium">{level.label}</div>
                            <div className="text-sm text-muted-foreground">{level.description}</div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.urgency && <p className="text-red-500 text-sm">{errors.urgency.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="symptoms">Symptoms & Concerns</Label>
                  <Textarea 
                    id="symptoms"
                    placeholder="Describe your pet's symptoms, behavior changes, or concerns in detail..."
                    className="min-h-[120px]"
                    {...register("symptoms")}
                  />
                  {errors.symptoms && <p className="text-red-500 text-sm">{errors.symptoms.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="history">Medical History</Label>
                  <Textarea 
                    id="history"
                    placeholder="Any relevant medical history, current medications, or previous treatments..."
                    className="min-h-[80px]"
                    {...register("history")}
                  />
                  {errors.history && <p className="text-red-500 text-sm">{errors.history.message}</p>}
                </div>
              </CardContent>
            </Card>

            {/* Schedule Call */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5 text-secondary" />
                  Schedule Your Call
                </CardTitle>
                <CardDescription>
                  Choose your preferred date and time for the phone consultation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Select Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left font-normal">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={(date) => {
                            setSelectedDate(date);
                            if (date) setValue("date", date, { shouldValidate: true });
                          }}
                          disabled={(date) => date < new Date()}
                          initialFocus
                        />
                        {errors.date && <p className="text-red-500 text-sm">{errors.date.message}</p>}
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label>Select Time</Label>
                    <Select onValueChange={(val) => setValue("time", val, { shouldValidate: true })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose time slot" />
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

                <div className="space-y-2">
                  <Label htmlFor="phone">Your Phone Number</Label>
                  <Input 
                    id="phone" 
                    type="tel" 
                    placeholder="+1 (555) 123-4567"
                    className="font-mono"
                    {...register("phone")}
                  />
                  {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
                  <p className="text-sm text-muted-foreground">
                    We'll call you at this number at your scheduled time
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5 text-secondary" />
                  Your Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" {...register("firstName")} />
                    {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" {...register("lastName")} />
                    {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName.message}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@example.com" {...register("email")} />
                  {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <MedicalDisclaimer />
              <form
                onSubmit={handleSubmit((data) =>
                  navigate("/checkout", { state: { type: "Phone Consultation", price: 39, formData: data } })
                )}
              >
                <Button 
                  className="w-full py-6 text-lg" 
                  variant="hero"
                  type="submit"
                  disabled={!isValid}
                >
                  Book Phone Consultation - $39
                </Button>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pricing Card */}
            <Card className="border-primary/20 bg-gradient-subtle">
              <CardHeader className="text-center">
                <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl">Phone Consultation</CardTitle>
                <div className="text-4xl font-bold text-primary">$39</div>
                <CardDescription>15-20 minute call with licensed vet</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {[
                    'Direct phone consultation',
                    'Professional veterinary guidance',
                    'Care recommendations',
                    'Prescription services',
                    'Call recording included',
                    'Follow-up support'
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-accent-green flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Benefits */}
            <Card>
              <CardHeader>
                <CardTitle>Why Choose Phone Consultation?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-10 h-10 gradient-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-5 h-5 text-secondary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">{benefit.title}</h4>
                      <p className="text-xs text-muted-foreground">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Alternative Options */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Other Consultation Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link to="/video-consultation">
                    <Shield className="w-4 h-4 mr-2" />
                    Video Consultation - $49
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link to="/chat-consultation">
                    <Clock className="w-4 h-4 mr-2" />
                    Chat Consultation - $29
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneConsultation;
