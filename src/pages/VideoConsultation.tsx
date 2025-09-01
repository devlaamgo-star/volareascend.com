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
import { toast } from '@/components/ui/use-toast';
import { 
  Video, 
  Calendar as CalendarIcon,
  Clock,
  Heart,
  Star,
  User,
  CreditCard,
  Shield,
  CheckCircle,
  ArrowLeft
} from 'lucide-react';
import { format } from 'date-fns';
import { useNavigate } from 'react-router-dom';

// Form validation schema
const videoConsultationSchema = z.object({
  petName: z.string().min(1, 'Pet name is required'),
  petType: z.string().min(1, 'Please select pet type'),
  petBreed: z.string().optional(),
  petAge: z.string().min(1, 'Pet age is required'),
  urgency: z.string().min(1, 'Please select urgency level'),
  symptoms: z.string().min(10, 'Please describe symptoms (minimum 10 characters)'),
  preferredDate: z.string().min(1, 'Please select a date'),
  preferredTime: z.string().min(1, 'Please select a time'),
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  location: z.string().min(1, 'Location is required'),
});

type VideoConsultationFormData = z.infer<typeof videoConsultationSchema>;

const VideoConsultation = () => {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<VideoConsultationFormData>({
    resolver: zodResolver(videoConsultationSchema),
    mode: 'onChange',
  });

  const onSubmit = (data: VideoConsultationFormData) => {
    navigate('/checkout', { 
      state: { 
        type: 'Video Consultation',
        price: 49,
        formData: data
      } 
    });
  };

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
        <title>Video Consultation with Licensed Veterinarians | VolarPet's - $49</title>
        <meta name="description" content="Book a face-to-face video consultation with licensed veterinarians. Get professional pet care advice, diagnosis, and treatment plans through secure video calls. Starting at $49." />
        <meta name="keywords" content="video consultation, online vet appointment, pet video call, veterinary telehealth, licensed vet consultation, pet diagnosis video" />
        <meta property="og:title" content="Video Consultation with Licensed Veterinarians - VolarPet's" />
        <meta property="og:description" content="Connect face-to-face with licensed veterinarians through secure video calls. Professional pet care from home starting at $49." />
        <meta property="og:type" content="service" />
        <link rel="canonical" href="https://volarpets.com/video-consultation" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "name": "Video Consultation",
              "description": "Face-to-face video consultation with licensed veterinarians",
              "provider": {
                "@type": "Organization",
                "name": "VolarPet's"
              },
              "offers": {
                "@type": "Offer",
                "price": "49",
                "priceCurrency": "USD",
                "description": "15-30 minute video consultation with licensed veterinarian"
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
              <Video className="w-4 h-4 mr-2" />
              Video Consultation
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-secondary-foreground mb-4">
              Book Your Video Consultation
            </h1>
            <p className="text-xl text-secondary-foreground/90 max-w-2xl mx-auto">
              Face-to-face consultation with licensed veterinarians. See your pet's condition in real-time.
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
                    <Video className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">Video Consultation</CardTitle>
                    <CardDescription>15-30 minute session with a licensed veterinarian for professional advice</CardDescription>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary">$45</div>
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
                      Face-to-face video consultation
                    </li>
                    <li className="flex items-center text-sm">
                      <CheckCircle className="w-4 h-4 text-accent-green mr-2" />
                      Real-time visual examination
                    </li>
                    <li className="flex items-center text-sm">
                      <CheckCircle className="w-4 h-4 text-accent-green mr-2" />
                      Professional assessment and advice
                    </li>
                    <li className="flex items-center text-sm">
                      <CheckCircle className="w-4 h-4 text-accent-green mr-2" />
                      Prescription if needed
                    </li>
                    <li className="flex items-center text-sm">
                      <CheckCircle className="w-4 h-4 text-accent-green mr-2" />
                      Follow-up care guidance
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Best For:</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Visible symptoms or conditions</li>
                    <li>• Behavioral assessments</li>
                    <li>• Post-treatment check-ups</li>
                    <li>• Skin conditions</li>
                    <li>• Wound evaluation</li>
                    <li>• General health concerns</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Booking Form */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Schedule Your Video Consultation</CardTitle>
              <CardDescription>Fill in the details below to book your appointment</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Pet Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center">
                    <Heart className="w-5 h-5 mr-2" />
                    Pet Information
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Pet's Name *</Label>
                      <Input 
                        placeholder="Enter your pet's name"
                        {...register('petName')}
                        className={errors.petName ? 'border-red-500' : ''}
                      />
                      {errors.petName && (
                        <p className="text-sm text-red-500 mt-1">{errors.petName.message}</p>
                      )}
                    </div>
                    <div>
                      <Label>Pet Type *</Label>
                      <Select onValueChange={(value) => setValue('petType', value)}>
                        <SelectTrigger className={errors.petType ? 'border-red-500' : ''}>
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
                      {errors.petType && (
                        <p className="text-sm text-red-500 mt-1">{errors.petType.message}</p>
                      )}
                    </div>
                    <div>
                      <Label>Breed</Label>
                      <Input 
                        placeholder="Enter breed"
                        {...register('petBreed')}
                      />
                    </div>
                    <div>
                      <Label>Age *</Label>
                      <Input 
                        placeholder="e.g., 2 years, 6 months"
                        {...register('petAge')}
                        className={errors.petAge ? 'border-red-500' : ''}
                      />
                      {errors.petAge && (
                        <p className="text-sm text-red-500 mt-1">{errors.petAge.message}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Urgency Level */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">How urgent is your concern? *</h3>
                  <RadioGroup onValueChange={(value) => setValue('urgency', value)}>
                    {urgencyLevels.map((level) => (
                      <div key={level.value} className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-accent/50">
                        <RadioGroupItem value={level.value} id={level.value} className="mt-1" />
                        <div className="space-y-1">
                          <Label htmlFor={level.value} className="font-medium">
                            {level.label}
                          </Label>
                          <p className="text-sm text-muted-foreground">{level.description}</p>
                        </div>
                      </div>
                    ))}
                  </RadioGroup>
                  {errors.urgency && (
                    <p className="text-sm text-red-500">{errors.urgency.message}</p>
                  )}
                </div>

                {/* Symptoms/Concerns */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Describe your pet's symptoms or concerns *</h3>
                  <Textarea 
                    placeholder="Please describe what you've noticed about your pet's behavior, symptoms, or any concerns you have. This will help the veterinarian prepare for your video call."
                    className={`min-h-[120px] ${errors.symptoms ? 'border-red-500' : ''}`}
                    {...register('symptoms')}
                  />
                  {errors.symptoms && (
                    <p className="text-sm text-red-500">{errors.symptoms.message}</p>
                  )}
                </div>

                {/* Schedule */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center">
                    <CalendarIcon className="w-5 h-5 mr-2" />
                    Select Date & Time
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label>Preferred Date *</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button 
                            variant="outline" 
                            className={`w-full justify-start ${errors.preferredDate ? 'border-red-500' : ''}`}
                          >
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
                              if (date) {
                                setValue('preferredDate', format(date, 'yyyy-MM-dd'));
                              }
                            }}
                            disabled={(date) => date < new Date()}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      {errors.preferredDate && (
                        <p className="text-sm text-red-500 mt-1">{errors.preferredDate.message}</p>
                      )}
                    </div>
                    <div>
                      <Label>Preferred Time *</Label>
                      <Select onValueChange={(value) => setValue('preferredTime', value)}>
                        <SelectTrigger className={errors.preferredTime ? 'border-red-500' : ''}>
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
                      {errors.preferredTime && (
                        <p className="text-sm text-red-500 mt-1">{errors.preferredTime.message}</p>
                      )}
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
                      <Label>Full Name *</Label>
                      <Input 
                        placeholder="Enter your full name"
                        {...register('fullName')}
                        className={errors.fullName ? 'border-red-500' : ''}
                      />
                      {errors.fullName && (
                        <p className="text-sm text-red-500 mt-1">{errors.fullName.message}</p>
                      )}
                    </div>
                    <div>
                      <Label>Email Address *</Label>
                      <Input 
                        type="email" 
                        placeholder="Enter your email"
                        {...register('email')}
                        className={errors.email ? 'border-red-500' : ''}
                      />
                      {errors.email && (
                        <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
                      )}
                    </div>
                    <div>
                      <Label>Phone Number *</Label>
                      <Input 
                        placeholder="Enter your phone number"
                        {...register('phone')}
                        className={errors.phone ? 'border-red-500' : ''}
                      />
                      {errors.phone && (
                        <p className="text-sm text-red-500 mt-1">{errors.phone.message}</p>
                      )}
                    </div>
                    <div>
                      <Label>Location *</Label>
                      <Input 
                        placeholder="City, State"
                        {...register('location')}
                        className={errors.location ? 'border-red-500' : ''}
                      />
                      {errors.location && (
                        <p className="text-sm text-red-500 mt-1">{errors.location.message}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <div className="pt-6 border-t space-y-4">
                  <MedicalDisclaimer />
                  <Button 
                    type="submit"
                    variant="hero" 
                    size="lg" 
                    className="w-full"
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    Book Video Consultation - $49
                  </Button>
                  <p className="text-xs text-muted-foreground text-center mt-3">
                    All fields marked with * are required
                  </p>
                </div>
              </form>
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

export default VideoConsultation;
