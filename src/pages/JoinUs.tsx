import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Navigation } from '@/components/ui/navigation';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Stethoscope, Heart, Globe, Users, Clock, Star, MapPin, GraduationCap, FileText, Upload, CheckCircle, Shield, TrendingUp, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
const JoinUs = () => {
  const [applicationStep, setApplicationStep] = useState(1);
  const navigate = useNavigate();
  const benefits = [{
    icon: TrendingUp,
    title: "Competitive Compensation",
    description: "Earn $80-150 per hour with flexible scheduling that fits your lifestyle"
  }, {
    icon: Clock,
    title: "Flexible Hours",
    description: "Work when you want, from anywhere. Set your own schedule and availability"
  }, {
    icon: Users,
    title: "Growing Patient Base",
    description: "Access to thousands of pet owners seeking quality veterinary care"
  }, {
    icon: Shield,
    title: "Malpractice Coverage",
    description: "Full professional liability insurance coverage provided"
  }, {
    icon: Award,
    title: "Professional Development",
    description: "Continuing education opportunities and career advancement support"
  }, {
    icon: Heart,
    title: "Make a Difference",
    description: "Help pet owners provide the best care for their beloved companions"
  }];
  const requirements = ["Licensed veterinarian in good standing", "Minimum 2 years of clinical experience", "Strong communication skills", "Reliable internet connection", "Quiet, professional workspace"];
  const specialties = ["General Practice", "Internal Medicine", "Dermatology", "Cardiology", "Oncology", "Behavioral Medicine", "Emergency Medicine", "Exotic Animals", "Nutrition", "Surgery"];
  return <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 px-4 bg-gradient-care">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mx-auto mb-4">
            <Stethoscope className="w-4 h-4 mr-2" />
            Join Our Team
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold text-secondary-foreground mb-6">
            Shape the Future of 
            <span className="block text-primary">Veterinary Care</span>
          </h1>
          <p className="text-xl text-secondary-foreground/90 max-w-3xl mx-auto mb-8">
            Join thousands of veterinarians providing accessible, high-quality care through telemedicine. 
            Make a meaningful impact while enjoying the flexibility you deserve.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" className="animate-fade-in hover-scale" onClick={() => document.getElementById('application')?.scrollIntoView({
            behavior: 'smooth'
          })}>
              Apply Now
            </Button>
            
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in">
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Veterinarians</div>
            </div>
            <div className="animate-fade-in">
              <div className="text-4xl font-bold text-secondary mb-2">50k+</div>
              <div className="text-muted-foreground">Consultations</div>
            </div>
            <div className="animate-fade-in">
              <div className="text-4xl font-bold text-care mb-2">98%</div>
              <div className="text-muted-foreground">Satisfaction Rate</div>
            </div>
            <div className="animate-fade-in">
              <div className="text-4xl font-bold text-accent-green mb-2">24/7</div>
              <div className="text-muted-foreground">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Join Our Platform?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the benefits of modern veterinary practice with the support you need to succeed
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => <Card key={index} className="group hover:shadow-large transition-smooth hover-scale">
                <CardHeader>
                  <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mb-4">
                    <benefit.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>)}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Requirements</h2>
            <p className="text-xl text-muted-foreground">
              We're looking for experienced, dedicated veterinarians who share our mission
            </p>
          </div>

          <Card className="border-primary/20">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 flex items-center">
                    <GraduationCap className="w-5 h-5 mr-2" />
                    Basic Requirements
                  </h3>
                  <ul className="space-y-3">
                    {requirements.map((requirement, index) => <li key={index} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                        <span>{requirement}</span>
                      </li>)}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4 flex items-center">
                    <Star className="w-5 h-5 mr-2" />
                    Preferred Qualifications
                  </h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li>• Board certification in specialty</li>
                    <li>• Experience with telemedicine</li>
                    <li>• Additional language proficiency</li>
                    <li>• Teaching or mentoring experience</li>
                    <li>• Strong technology skills</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Application Form */}
      <section id="application" className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Apply to Join Our Team</h2>
            <p className="text-xl text-muted-foreground">
              Take the first step towards a rewarding career in telemedicine
            </p>
          </div>

          <Card className="shadow-large">
            <CardHeader>
              <CardTitle className="text-2xl">Veterinarian Application</CardTitle>
              <CardDescription>
                Please fill out this application form. Our team will review your submission and contact you within 48 hours.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  Personal Information
                </h3>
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
                  <div>
                    <Label>Current Location</Label>
                    <Input placeholder="City, State" />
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
              </div>

              {/* Professional Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center">
                  <Stethoscope className="w-5 h-5 mr-2" />
                  Professional Information
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>License Number</Label>
                    <Input placeholder="Enter your license number" />
                  </div>
                  <div>
                    <Label>License State</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ca">California</SelectItem>
                        <SelectItem value="tx">Texas</SelectItem>
                        <SelectItem value="fl">Florida</SelectItem>
                        <SelectItem value="ny">New York</SelectItem>
                        {/* Add more states */}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Years of Experience</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select experience" />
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
                    <Label>Primary Specialty</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select specialty" />
                      </SelectTrigger>
                      <SelectContent>
                        {specialties.map(specialty => <SelectItem key={specialty} value={specialty.toLowerCase().replace(' ', '-')}>
                            {specialty}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <Label>Current Practice/Institution</Label>
                  <Input placeholder="Enter your current workplace" />
                </div>
              </div>

              {/* Experience */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Experience & Background
                </h3>
                <div>
                  <Label>Brief Professional Summary</Label>
                  <Textarea placeholder="Tell us about your veterinary experience, specialties, and what motivates you to join telemedicine..." className="min-h-[120px]" />
                </div>
                <div>
                  <Label>Telemedicine Experience</Label>
                  <Textarea placeholder="Describe any previous telemedicine or virtual consultation experience..." className="min-h-[80px]" />
                </div>
              </div>

              {/* Availability */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  Availability
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Preferred Hours per Week</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select hours" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5-10">5-10 hours</SelectItem>
                        <SelectItem value="10-20">10-20 hours</SelectItem>
                        <SelectItem value="20-30">20-30 hours</SelectItem>
                        <SelectItem value="30+">30+ hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Start Date</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="When can you start?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediately">Immediately</SelectItem>
                        <SelectItem value="1-week">Within 1 week</SelectItem>
                        <SelectItem value="2-weeks">Within 2 weeks</SelectItem>
                        <SelectItem value="1-month">Within 1 month</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Document Upload */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center">
                  <Upload className="w-5 h-5 mr-2" />
                  Required Documents
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="p-4 border-dashed border-2 border-muted-foreground/25 hover:border-primary/50 transition-colors cursor-pointer">
                    <div className="text-center">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                      <div className="text-sm font-medium">CV/Resume</div>
                      <div className="text-xs text-muted-foreground">PDF, DOC, or DOCX</div>
                    </div>
                  </Card>
                  <Card className="p-4 border-dashed border-2 border-muted-foreground/25 hover:border-primary/50 transition-colors cursor-pointer">
                    <div className="text-center">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                      <div className="text-sm font-medium">License Copy</div>
                      <div className="text-xs text-muted-foreground">PDF or image file</div>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Terms Agreement */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Checkbox id="terms" />
                  <div>
                    <Label htmlFor="terms" className="text-sm">
                      I agree to the terms and conditions and privacy policy. I confirm that all information provided is accurate and complete.
                    </Label>
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t">
                <Button variant="outline" className="flex-1">
                  Save as Draft
                </Button>
                <Button variant="hero" size="lg" className="flex-1 hover-scale" onClick={() => navigate('/application-confirmation')}>
                  Submit Application
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Questions About Joining?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our team is here to help you understand the opportunities and answer any questions about working with us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" onClick={() => navigate('/schedule-call')}>
              <Globe className="w-5 h-5 mr-2" />
              Schedule a Call
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/contact')}>
              <MapPin className="w-5 h-5 mr-2" />
              Contact Recruitment
            </Button>
          </div>
        </div>
      </section>
    </div>;
};
export default JoinUs;