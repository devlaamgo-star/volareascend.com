import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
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
  FileText,
  CreditCard,
  Shield,
  CheckCircle
} from 'lucide-react';
import { format } from 'date-fns';

// Form validation schema
const bookingSchema = z.object({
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
  consultationType: z.string().min(1, 'Please select consultation type'),
});

type BookingFormData = z.infer<typeof bookingSchema>;

const BookConsultation = () => {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    setValue,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    mode: 'onChange',
  });

  const onSubmit = (data: BookingFormData) => {
    navigate('/checkout', { 
      state: { 
        type: data.consultationType,
        price: data.consultationType === 'Video Consultation' ? 49 : data.consultationType === 'Phone Consultation' ? 39 : 29,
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

  const consultationTypes = [
    {
      type: 'video',
      title: 'Video Consultation',
      price: '$49',
      duration: '15-30 min',
      features: ['Face-to-face consultation', 'Screen your pet', 'Real-time diagnosis', 'Prescription if needed']
    },
    {
      type: 'chat',
      title: 'Chat with Vet',
      price: '$29',
      duration: '10-20 min',
      features: ['Text-based consultation', 'Photo sharing', 'Quick advice', 'Follow-up support']
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-8 px-4 bg-gradient-care">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mx-auto mb-4">
            <Video className="w-4 h-4 mr-2" />
            Book Consultation
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-secondary-foreground mb-4">
            Get expert veterinary care for your pet
          </h1>
          <p className="text-xl text-secondary-foreground/90 max-w-2xl mx-auto">
            Connect with licensed veterinarians in minutes. Professional care from the comfort of your home.
          </p>
        </div>
      </section>

      {/* Consultation Types */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">Choose your consultation type</h2>
            <p className="text-muted-foreground">Select the best option for you and your pet</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {consultationTypes.map((consultation, index) => (
              <Card key={index} className="group hover:shadow-large transition-smooth cursor-pointer border-2 hover:border-primary">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center">
                      {consultation.type === 'video' ? (
                        <Video className="w-6 h-6 text-primary-foreground" />
                      ) : (
                        <FileText className="w-6 h-6 text-primary-foreground" />
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{consultation.price}</div>
                      <div className="text-sm text-muted-foreground">{consultation.duration}</div>
                    </div>
                  </div>
                  <CardTitle className="text-xl">{consultation.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {consultation.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 text-accent-green mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full mt-4" 
                    variant="hero"
                    onClick={() => navigate(consultation.type === 'video' ? '/video-consultation' : '/chat-consultation')}
                  >
                    Select {consultation.title}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Booking Form */}
          <Card className="max-w-3xl mx-auto">
            <CardHeader>
              <CardTitle className="text-xl">Book Your Consultation</CardTitle>
              <CardDescription>Fill in the details below to schedule your appointment</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Consultation Type Selection */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Consultation Type *</h3>
                  <Select onValueChange={(value) => setValue('consultationType', value)}>
                    <SelectTrigger className={errors.consultationType ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Select consultation type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Video Consultation">Video Consultation - $49</SelectItem>
                      <SelectItem value="Chat Consultation">Chat Consultation - $29</SelectItem>
                      <SelectItem value="Phone Consultation">Phone Consultation - $39</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.consultationType && (
                    <p className="text-sm text-red-500">{errors.consultationType.message}</p>
                  )}
                </div>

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
                    placeholder="Please describe what you've noticed about your pet's behavior, symptoms, or any concerns you have..."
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
                <div className="pt-6 border-t">
                  <Button 
                    type="submit" 
                    variant="hero" 
                    size="lg" 
                    className="w-full"
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    Continue to Checkout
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

export default BookConsultation;
