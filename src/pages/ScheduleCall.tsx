import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Navigation } from '@/components/ui/navigation';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Clock, Phone, Video, Users, Globe, CheckCircle, Star, Stethoscope } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ScheduleCall = () => {
  const navigate = useNavigate();
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');

  const timeSlots = [
    '9:00 AM - 9:30 AM',
    '10:00 AM - 10:30 AM', 
    '11:00 AM - 11:30 AM',
    '1:00 PM - 1:30 PM',
    '2:00 PM - 2:30 PM',
    '3:00 PM - 3:30 PM',
    '4:00 PM - 4:30 PM'
  ];

  const benefits = [
    "Learn about our competitive compensation structure",
    "Understand our flexible scheduling system",
    "Discover professional development opportunities",
    "Get answers to all your questions",
    "Meet our recruitment team"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 px-4 bg-gradient-care">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mx-auto mb-4">
            <Phone className="w-4 h-4 mr-2" />
            Schedule Your Call
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold text-secondary-foreground mb-6">
            Let's Discuss Your 
            <span className="block text-primary">Veterinary Career</span>
          </h1>
          <p className="text-xl text-secondary-foreground/90 max-w-3xl mx-auto mb-8">
            Schedule a personalized 30-minute call with our recruitment team to learn about 
            opportunities, compensation, and how you can make a difference in telemedicine.
          </p>
        </div>
      </section>

      {/* What to Expect Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">What to Expect</h2>
            <p className="text-xl text-muted-foreground">
              Our 30-minute conversation will cover everything you need to know
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="group hover:shadow-large transition-smooth">
              <CardHeader>
                <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle>Meet Our Team</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Connect with our recruitment specialists who understand the veterinary field 
                  and can answer your specific questions.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-large transition-smooth">
              <CardHeader>
                <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mb-4">
                  <Stethoscope className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle>Platform Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Learn how our telemedicine platform works, the technology we use, 
                  and the support we provide to our veterinarians.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-primary/20">
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold mb-4">During our call, we'll discuss:</h3>
              <ul className="space-y-3">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Scheduling Form */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto max-w-2xl">
          <Card className="shadow-large">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center">
                <Calendar className="w-6 h-6 mr-2" />
                Schedule Your Call
              </CardTitle>
              <CardDescription>
                Choose a convenient time for your 30-minute consultation call
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Contact Information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>First Name</Label>
                    <Input placeholder="Enter your first name" />
                  </div>
                  <div>
                    <Label>Last Name</Label>
                    <Input placeholder="Enter your last name" />
                  </div>
                  <div>
                    <Label>Email Address</Label>
                    <Input type="email" placeholder="Enter your email" />
                  </div>
                  <div>
                    <Label>Phone Number</Label>
                    <Input placeholder="Enter your phone number" />
                  </div>
                </div>
              </div>

              {/* Call Preferences */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Call Preferences</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Preferred Date</Label>
                    <Input type="date" />
                  </div>
                  <div>
                    <Label>Time Zone</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select time zone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="est">Eastern Time (EST)</SelectItem>
                        <SelectItem value="cst">Central Time (CST)</SelectItem>
                        <SelectItem value="mst">Mountain Time (MST)</SelectItem>
                        <SelectItem value="pst">Pacific Time (PST)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <Label>Preferred Time Slot</Label>
                  <Select value={selectedTimeSlot} onValueChange={setSelectedTimeSlot}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a time slot" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((slot) => (
                        <SelectItem key={slot} value={slot}>
                          {slot}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Call Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select call type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="phone">
                        <div className="flex items-center">
                          <Phone className="w-4 h-4 mr-2" />
                          Phone Call
                        </div>
                      </SelectItem>
                      <SelectItem value="video">
                        <div className="flex items-center">
                          <Video className="w-4 h-4 mr-2" />
                          Video Call (Zoom)
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Additional Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Additional Information</h3>
                <div>
                  <Label>Years of Experience</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select experience level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2-5">2-5 years</SelectItem>
                      <SelectItem value="5-10">5-10 years</SelectItem>
                      <SelectItem value="10-15">10-15 years</SelectItem>
                      <SelectItem value="15+">15+ years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Specific Questions or Topics (Optional)</Label>
                  <Textarea 
                    placeholder="Let us know if there are specific topics you'd like to discuss during our call..." 
                    className="min-h-[100px]" 
                  />
                </div>
              </div>

              {/* Submit */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t">
                <Button variant="outline" className="flex-1">
                  <Clock className="w-4 h-4 mr-2" />
                  Request Different Time
                </Button>
                <Button 
                  variant="hero" 
                  size="lg" 
                  className="flex-1 hover-scale"
                  onClick={() => navigate('/schedule-confirmation')}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Confirm Schedule
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Alternative */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Prefer a Different Approach?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            If none of these times work for you, or if you have urgent questions, 
            feel free to reach out directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" onClick={() => navigate('/contact')}>
              <Globe className="w-5 h-5 mr-2" />
              Contact Us Directly
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/join-us')}>
              <Star className="w-5 h-5 mr-2" />
              View Application Form
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ScheduleCall;