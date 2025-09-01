import { Navigation } from '@/components/ui/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, Shield, Users, Award, Globe, Clock, CheckCircle, ArrowRight, Building, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LearnMoreAboutUs() {
  const milestones = [
    {
      year: "2023",
      title: "VolarPet's Founded",
      description: "Founded with a mission to make veterinary care accessible to every pet owner"
    },
    {
      year: "2024", 
      title: "Licensed in UK",
      description: "Officially licensed to provide veterinary telemedicine services across the United Kingdom"
    },
    {
      year: "2024",
      title: "2,000+ Consultations",
      description: "Successfully completed over 2,000 remote veterinary consultations"
    },
    {
      year: "2025",
      title: "Expanding Services",
      description: "Continuously growing our team of licensed veterinarians and expanding service offerings"
    }
  ];

  const teamValues = [
    {
      icon: Heart,
      title: "Compassionate Care",
      description: "Every pet deserves love, attention, and professional medical care"
    },
    {
      icon: Shield,
      title: "Trust & Security", 
      description: "Your pet's health information is protected with enterprise-grade security"
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Licensed veterinarians with years of experience in animal care"
    },
    {
      icon: Globe,
      title: "Accessibility",
      description: "Making professional veterinary care available anywhere, anytime"
    }
  ];

  const achievements = [
    "Licensed veterinary telemedicine provider in the UK",
    "4.9/5 average rating from over 2,000 pet owners",
    "24/7 availability with same-day appointments",
    "HIPAA-compliant platform ensuring data security",
    "Partnerships with leading veterinary professionals",
    "Affordable pricing starting from £29 per consultation"
  ];

  const leadership = [
    {
      name: "Dr. Sarah Mitchell",
      role: "Chief Veterinary Officer",
      credentials: "BVSc, MRCVS",
      experience: "15+ years in veterinary medicine",
      specialization: "Small animal medicine and emergency care"
    },
    {
      name: "Dr. James Thompson", 
      role: "Senior Veterinarian",
      credentials: "BVetMed, MRCVS",
      experience: "12+ years in clinical practice", 
      specialization: "Internal medicine and diagnostics"
    },
    {
      name: "Dr. Emma Wilson",
      role: "Veterinary Consultant",
      credentials: "BVSc, MRCVS",
      experience: "10+ years in animal healthcare",
      specialization: "Preventive care and nutrition"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center">
              <Building className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About VolarPet's
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Learn more about our mission, values, and the dedicated team of veterinary professionals 
            committed to revolutionizing pet healthcare through technology.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <Card className="p-12">
            <h2 className="text-3xl font-bold text-foreground mb-6 text-center">Our Story</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="mb-6">
                VolarPet's was born from a simple yet powerful observation: pet owners often struggle to access 
                timely, professional veterinary care for their beloved companions. Whether it's after-hours 
                emergencies, travel constraints, or simply the stress of clinic visits for anxious pets, 
                traditional veterinary care doesn't always meet the needs of modern pet families.
              </p>
              <p className="mb-6">
                Founded by a team of experienced veterinarians and technology professionals, VolarPet's bridges 
                the gap between pet owners and professional veterinary care through innovative telemedicine 
                solutions. Our platform connects pet owners with licensed veterinarians 24/7, providing 
                convenient, affordable, and professional care from the comfort of home.
              </p>
              <p>
                As part of VOLAREASCEND LTD (Company Number: 16633497), we're committed to transforming 
                how pet healthcare is delivered while maintaining the highest standards of veterinary medicine 
                and data security.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Our Mission & Values */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at VolarPet's
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamValues.map((value, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-elegant transition-smooth">
                <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Journey</h2>
            <p className="text-muted-foreground">
              Key milestones in VolarPet's growth and development
            </p>
          </div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-start space-x-6">
                <Badge variant="secondary" className="mt-1 px-3 py-1 font-semibold">
                  {milestone.year}
                </Badge>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Meet Our Veterinary Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Licensed professionals dedicated to providing exceptional care for your pets
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((member, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-elegant transition-smooth">
                <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-10 h-10 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-2">{member.role}</p>
                <Badge variant="outline" className="mb-3">{member.credentials}</Badge>
                <p className="text-sm text-muted-foreground mb-2">{member.experience}</p>
                <p className="text-sm text-muted-foreground">{member.specialization}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Achievements</h2>
            <p className="text-muted-foreground">
              What sets VolarPet's apart in the veterinary telemedicine space
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-foreground">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Information */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto max-w-4xl">
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Company Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-foreground mb-4">Legal Entity</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p><strong>Company Name:</strong> VOLAREASCEND LTD</p>
                  <p><strong>Company Number:</strong> 16633497</p>
                  <p><strong>Registered Address:</strong> 2 Frederick Street, Kings Cross, London, UK, WC1X 0ND</p>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-4">Contact Information</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                    <Phone className="w-4 h-4" />
                    <span>+44 7457 423054</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                    <Mail className="w-4 h-4" />
                    <span>contact@volareascend.com</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <Card className="p-12 gradient-primary text-primary-foreground">
            <h2 className="text-3xl font-bold mb-4">Ready to Experience VolarPet's?</h2>
            <p className="text-lg mb-8 opacity-90">
              Join thousands of pet owners who trust our licensed veterinarians for their pet's health and well-being.
            </p>
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
              <Link to="/start-your-journey">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                  <Heart className="w-5 h-5 mr-2" />
                  Start Your Journey
                </Button>
              </Link>
              <Link to="/contact">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-black hover:bg-white/10"
                >
                  Contact Our Team
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
