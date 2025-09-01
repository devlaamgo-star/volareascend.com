import { Navigation } from '@/components/ui/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Shield, Award, CheckCircle, Search, Globe, FileText, Users, MapPin, Clock, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const VeterinaryLicense = () => {
  const navigate = useNavigate();

  const licensingBenefits = [
    {
      icon: Shield,
      title: "Verified Credentials",
      description: "All veterinarians undergo thorough license verification before joining our platform"
    },
    {
      icon: Award,
      title: "Professional Standards",
      description: "Licensed professionals maintain continuing education and ethical standards"
    },
    {
      icon: CheckCircle,
      title: "Quality Assurance",
      description: "Regular monitoring ensures all practitioners maintain active, valid licenses"
    },
    {
      icon: Globe,
      title: "Multi-State Coverage",
      description: "Our veterinarians hold licenses across multiple states for broader accessibility"
    }
  ];

  const verificationSteps = [
    {
      step: 1,
      title: "License Verification",
      description: "We verify active veterinary licenses with state boards"
    },
    {
      step: 2,
      title: "Background Check",
      description: "Comprehensive background and disciplinary history review"
    },
    {
      step: 3,
      title: "Credential Review",
      description: "Education, training, and specialty certifications validated"
    },
    {
      step: 4,
      title: "Ongoing Monitoring",
      description: "Continuous monitoring of license status and renewals"
    }
  ];

  const states = [
    "California", "Texas", "Florida", "New York", "Pennsylvania", "Illinois",
    "Ohio", "Georgia", "North Carolina", "Michigan", "New Jersey", "Virginia",
    "Washington", "Arizona", "Massachusetts", "Tennessee", "Indiana", "Missouri"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 px-4 bg-gradient-care">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mx-auto mb-4">
            <Shield className="w-4 h-4 mr-2" />
            Veterinary Licensing
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold text-secondary-foreground mb-6">
            Licensed & Verified
            <span className="block text-primary">Veterinary Professionals</span>
          </h1>
          <p className="text-xl text-secondary-foreground/90 max-w-3xl mx-auto mb-8">
            Every veterinarian on our platform maintains active professional licenses and 
            undergoes rigorous verification to ensure the highest standards of care.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in">
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">Licensed Veterinarians</div>
            </div>
            <div className="animate-fade-in">
              <div className="text-4xl font-bold text-secondary mb-2">50+</div>
              <div className="text-muted-foreground">States Covered</div>
            </div>
            <div className="animate-fade-in">
              <div className="text-4xl font-bold text-care mb-2">24/7</div>
              <div className="text-muted-foreground">License Monitoring</div>
            </div>
            <div className="animate-fade-in">
              <div className="text-4xl font-bold text-accent-green mb-2">99.9%</div>
              <div className="text-muted-foreground">Compliance Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Licensing Matters</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Professional licensing ensures you receive care from qualified, accountable veterinary professionals
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {licensingBenefits.map((benefit, index) => (
              <Card key={index} className="group hover:shadow-large transition-smooth hover-scale">
                <CardHeader>
                  <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mb-4">
                    <benefit.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Verification Process */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Verification Process</h2>
            <p className="text-xl text-muted-foreground">
              We maintain rigorous standards to ensure every veterinarian meets professional requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {verificationSteps.map((step, index) => (
              <Card key={index} className="relative">
                <CardHeader>
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold mr-4">
                      {step.step}
                    </div>
                    <CardTitle className="text-xl">{step.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* State Coverage */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">State Coverage</h2>
            <p className="text-xl text-muted-foreground">
              Our veterinarians hold licenses across multiple states to serve you wherever you are
            </p>
          </div>

          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                Licensed in These States
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {states.map((state, index) => (
                  <div key={index} className="flex items-center p-2 bg-accent/20 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-accent-green mr-2" />
                    <span className="text-sm">{state}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-accent/30 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> License requirements vary by state. Some consultations may be limited 
                  based on state regulations and the veterinarian's licensing jurisdiction.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Licensing Requirements</h2>
            <p className="text-xl text-muted-foreground">
              All our veterinarians meet stringent professional and educational standards
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="w-5 h-5 mr-2" />
                  Educational Requirements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                  <span className="text-sm">Doctor of Veterinary Medicine (DVM) degree</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                  <span className="text-sm">Graduation from accredited veterinary school</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                  <span className="text-sm">Completion of clinical training</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                  <span className="text-sm">Continuing education requirements</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Professional Standards
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                  <span className="text-sm">Active state veterinary license</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                  <span className="text-sm">Clean disciplinary record</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                  <span className="text-sm">Professional liability insurance</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                  <span className="text-sm">Adherence to veterinary ethics</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Verification Tools */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Verify Our Veterinarians</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            You can independently verify the licensing status of any veterinarian on our platform 
            through state licensing boards.
          </p>
          
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <div className="space-y-6">
                <div className="flex items-center justify-center">
                  <Search className="w-8 h-8 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">License Verification Tools</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-auto p-4 flex flex-col">
                    <Globe className="w-6 h-6 mb-2" />
                    <span className="font-semibold">State Board Lookup</span>
                    <span className="text-xs text-muted-foreground">Check with state licensing boards</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col">
                    <FileText className="w-6 h-6 mb-2" />
                    <span className="font-semibold">Credential Verification</span>
                    <span className="text-xs text-muted-foreground">Verify educational credentials</span>
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  We encourage transparency and provide all necessary information for independent verification.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Trust in Licensed Professionals</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Experience peace of mind knowing you're consulting with fully licensed, verified veterinary professionals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" className="hover-scale" onClick={() => navigate('/book-consultation')}>
              <Star className="w-5 h-5 mr-2" />
              Book Consultation
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/for-vets')}>
              <Users className="w-5 h-5 mr-2" />
              Join Our Team
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VeterinaryLicense;