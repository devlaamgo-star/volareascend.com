import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ArrowLeft, Phone, Calendar as CalendarIcon, Clock, User, MessageSquare, CheckCircle, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { format } from "date-fns";

const ScheduleInfoCall = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    currentRole: "",
    experience: "",
    preferredDate: undefined as Date | undefined,
    preferredTime: "",
    timezone: "",
    questions: "",
    agreeContact: false
  });

  const [date, setDate] = useState<Date>();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Information call scheduled:", formData);
  };

  const timeSlots = [
    "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
  ];

  const benefits = [
    "Learn about our platform and technology",
    "Understand earning potential and flexibility",
    "Ask questions about the application process",
    "Discover how telehealth can fit your schedule",
    "Connect with our veterinary team"
  ];

  const testimonials = [
    {
      name: "Dr. Sarah Chen",
      role: "Small Animal Veterinarian",
      quote: "The information call answered all my questions. The team was incredibly helpful and transparent about expectations.",
      rating: 5
    },
    {
      name: "Dr. Michael Rodriguez",
      role: "Emergency Veterinarian", 
      quote: "I was skeptical about telehealth, but the call helped me understand how it complements traditional practice perfectly.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link to="/for-vets" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to For Veterinarians
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              Free Information Call
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">
              Schedule Your Information Call
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Speak with our veterinary recruitment team to learn more about joining our telehealth platform. No commitment required.
            </p>
            
            {/* What You'll Learn */}
            <div className="bg-card border rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold mb-4">What You'll Learn During This Call</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2 text-left">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Scheduling Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-elegant">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    Schedule Your Call
                  </CardTitle>
                  <CardDescription>
                    Choose a convenient time to speak with our team (30 minutes)
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Information */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input
                            id="firstName"
                            placeholder="Enter your first name"
                            value={formData.firstName}
                            onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                            required
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input
                            id="lastName"
                            placeholder="Enter your last name"
                            value={formData.lastName}
                            onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="your.email@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                            required
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number *</Label>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="(555) 123-4567"
                            value={formData.phone}
                            onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Professional Background */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Professional Background</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="currentRole">Current Role</Label>
                          <Select value={formData.currentRole} onValueChange={(value) => setFormData(prev => ({ ...prev, currentRole: value }))}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select your role" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="practicing">Practicing Veterinarian</SelectItem>
                              <SelectItem value="recent-graduate">Recent Graduate</SelectItem>
                              <SelectItem value="retired">Retired Veterinarian</SelectItem>
                              <SelectItem value="locum">Locum Veterinarian</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="experience">Years of Experience</Label>
                          <Select value={formData.experience} onValueChange={(value) => setFormData(prev => ({ ...prev, experience: value }))}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select experience" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="0-2">0-2 years</SelectItem>
                              <SelectItem value="2-5">2-5 years</SelectItem>
                              <SelectItem value="5-10">5-10 years</SelectItem>
                              <SelectItem value="10-20">10-20 years</SelectItem>
                              <SelectItem value="20+">20+ years</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Scheduling */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Preferred Schedule</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label>Preferred Date *</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                className="w-full justify-start text-left font-normal"
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date ? format(date, "PPP") : "Pick a date"}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                initialFocus
                                disabled={(date) => date < new Date()}
                              />
                            </PopoverContent>
                          </Popover>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="preferredTime">Preferred Time *</Label>
                          <Select value={formData.preferredTime} onValueChange={(value) => setFormData(prev => ({ ...prev, preferredTime: value }))}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select time" />
                            </SelectTrigger>
                            <SelectContent>
                              {timeSlots.map((time) => (
                                <SelectItem key={time} value={time}>
                                  {time}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="timezone">Timezone *</Label>
                          <Select value={formData.timezone} onValueChange={(value) => setFormData(prev => ({ ...prev, timezone: value }))}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select timezone" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="eastern">Eastern (EST/EDT)</SelectItem>
                              <SelectItem value="central">Central (CST/CDT)</SelectItem>
                              <SelectItem value="mountain">Mountain (MST/MDT)</SelectItem>
                              <SelectItem value="pacific">Pacific (PST/PDT)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Questions */}
                    <div className="space-y-2">
                      <Label htmlFor="questions">Questions or Topics You'd Like to Discuss</Label>
                      <textarea
                        id="questions"
                        className="w-full min-h-[100px] p-3 border border-input rounded-md bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                        placeholder="Tell us what you'd like to learn about telehealth, our platform, or any specific concerns you have..."
                        value={formData.questions}
                        onChange={(e) => setFormData(prev => ({ ...prev, questions: e.target.value }))}
                      />
                    </div>

                    {/* Agreement */}
                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="agreeContact"
                        checked={formData.agreeContact}
                        onCheckedChange={(checked) => setFormData(prev => ({ ...prev, agreeContact: !!checked }))}
                      />
                      <Label htmlFor="agreeContact" className="text-sm">
                        I agree to be contacted by the veterinary recruitment team for this information call *
                      </Label>
                    </div>

                    <Button
                      type="submit"
                      variant="hero"
                      size="lg"
                      className="w-full shadow-large"
                      disabled={!formData.agreeContact || !formData.firstName || !formData.lastName || !formData.email || !date || !formData.preferredTime}
                    >
                      <CalendarIcon className="w-5 h-5 mr-2" />
                      Schedule My Information Call
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Call Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Call Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-primary" />
                    <div>
                      <p className="font-semibold text-sm">Duration</p>
                      <p className="text-xs text-muted-foreground">30 minutes</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-primary" />
                    <div>
                      <p className="font-semibold text-sm">Format</p>
                      <p className="text-xs text-muted-foreground">Phone or video call</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <User className="w-4 h-4 text-primary" />
                    <div>
                      <p className="font-semibold text-sm">Who You'll Meet</p>
                      <p className="text-xs text-muted-foreground">Veterinary recruitment specialist</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Testimonials */}
              <Card>
                <CardHeader>
                  <CardTitle>What Veterinarians Say</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {testimonials.map((testimonial, index) => (
                    <div key={index} className="border-l-2 border-primary pl-4">
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">"{testimonial.quote}"</p>
                      <div>
                        <p className="text-xs font-semibold">{testimonial.name}</p>
                        <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* FAQ */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick FAQ</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="font-semibold text-sm mb-1">Is there any cost?</p>
                    <p className="text-xs text-muted-foreground">No, the information call is completely free with no obligation.</p>
                  </div>
                  
                  <div>
                    <p className="font-semibold text-sm mb-1">What if I can't make my scheduled time?</p>
                    <p className="text-xs text-muted-foreground">You can easily reschedule up to 24 hours before your call.</p>
                  </div>
                  
                  <div>
                    <p className="font-semibold text-sm mb-1">Will I be pressured to join?</p>
                    <p className="text-xs text-muted-foreground">Absolutely not. This is purely informational to help you make an informed decision.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleInfoCall;