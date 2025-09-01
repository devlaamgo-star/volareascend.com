import { Navigation } from '@/components/ui/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Shield, Lock, Eye, Database, Users, Globe, Phone, Mail, CheckCircle, AlertTriangle, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PrivacyPolicy = () => {
  const navigate = useNavigate();

  const privacyPrinciples = [
    {
      icon: Shield,
      title: "Data Protection",
      description: "We use industry-standard security measures to protect your personal information"
    },
    {
      icon: Lock,
      title: "Secure Storage",
      description: "All data is encrypted and stored on secure, HIPAA-compliant servers"
    },
    {
      icon: Eye,
      title: "Transparency",
      description: "We clearly explain what data we collect and how we use it"
    },
    {
      icon: Users,
      title: "User Control",
      description: "You have control over your data and can request access, updates, or deletion"
    }
  ];

  const dataTypes = [
    {
      category: "Personal Information",
      items: [
        "Name, email address, phone number",
        "Billing and payment information",
        "Account credentials and preferences",
        "Communication preferences"
      ]
    },
    {
      category: "Pet Information",
      items: [
        "Pet names, breeds, ages, and descriptions",
        "Medical history and health records",
        "Photos and videos of your pets",
        "Vaccination records and medications"
      ]
    },
    {
      category: "Technical Data",
      items: [
        "IP address and device information",
        "Browser type and operating system",
        "Usage patterns and app interactions",
        "Log files and error reports"
      ]
    },
    {
      category: "Consultation Data",
      items: [
        "Consultation recordings and transcripts",
        "Veterinarian notes and recommendations",
        "Treatment plans and follow-up instructions",
        "Appointment history and scheduling data"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 px-4 bg-gradient-care">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mx-auto mb-4">
            <Shield className="w-4 h-4 mr-2" />
            Privacy Policy
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold text-secondary-foreground mb-6">
            Your Privacy
            <span className="block text-primary">Is Our Priority</span>
          </h1>
          <p className="text-xl text-secondary-foreground/90 max-w-3xl mx-auto mb-8">
            We are committed to protecting your privacy and maintaining the security of your personal 
            and medical information. Learn how we collect, use, and safeguard your data.
          </p>
        </div>
      </section>

      {/* Last Updated */}
      <section className="py-8 px-4 bg-accent/30">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-sm text-muted-foreground">
            <strong>Last Updated:</strong> {new Date().toLocaleDateString()} | 
            <strong> Effective Date:</strong> {new Date().toLocaleDateString()}
          </p>
        </div>
      </section>

      {/* Privacy Principles */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Privacy Principles</h2>
            <p className="text-xl text-muted-foreground">
              These core principles guide how we handle your personal information
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {privacyPrinciples.map((principle, index) => (
              <Card key={index} className="group hover:shadow-large transition-smooth">
                <CardHeader>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mr-4">
                      <principle.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-lg">{principle.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{principle.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Information We Collect */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Information We Collect</h2>
            <p className="text-xl text-muted-foreground">
              Understanding what information we collect and why
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {dataTypes.map((type, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Database className="w-5 h-5 mr-2" />
                    {type.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {type.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <CheckCircle className="w-4 h-4 text-accent-green mr-2 mt-0.5" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How We Use Information */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">How We Use Your Information</h2>
            <p className="text-xl text-muted-foreground">
              We use your information only for legitimate business purposes
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Primary Uses</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Service Delivery:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Providing veterinary consultations</li>
                    <li>• Scheduling and managing appointments</li>
                    <li>• Facilitating communication with veterinarians</li>
                    <li>• Processing payments and billing</li>
                    <li>• Maintaining medical records</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Service Improvement:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Enhancing user experience</li>
                    <li>• Improving platform functionality</li>
                    <li>• Quality assurance and training</li>
                    <li>• Customer support and assistance</li>
                    <li>• Technical troubleshooting</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Communication</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                We may use your contact information to communicate with you about:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Service-Related:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Appointment confirmations and reminders</li>
                    <li>• Follow-up care instructions</li>
                    <li>• Account and billing notifications</li>
                    <li>• Technical updates and maintenance</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Optional Communications:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Health tips and educational content</li>
                    <li>• New service announcements</li>
                    <li>• Promotional offers and discounts</li>
                    <li>• Newsletter and updates</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Information Sharing */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto max-w-4xl space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Information Sharing</h2>
            <p className="text-xl text-muted-foreground">
              When and with whom we share your information
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-accent-green">When We Share Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="bg-accent-green/10 p-4 rounded-lg border border-accent-green/20">
                  <h4 className="font-semibold text-accent-green mb-2">With Your Consent:</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Sharing records with your local veterinarian</li>
                    <li>• Referrals to specialists</li>
                    <li>• Emergency contacts when necessary</li>
                  </ul>
                </div>
                
                <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
                  <h4 className="font-semibold text-primary mb-2">Service Providers:</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Payment processing companies</li>
                    <li>• Cloud storage and hosting services</li>
                    <li>• Customer support platforms</li>
                    <li>• Analytics and performance monitoring</li>
                  </ul>
                </div>
                
                <div className="bg-yellow-500/10 p-4 rounded-lg border border-yellow-500/20">
                  <h4 className="font-semibold text-yellow-600 mb-2">Legal Requirements:</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Compliance with legal obligations</li>
                    <li>• Court orders or legal processes</li>
                    <li>• Protection of rights and safety</li>
                    <li>• Prevention of fraud or abuse</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-destructive">When We DON'T Share Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-destructive/10 p-4 rounded-lg border border-destructive/20">
                <ul className="space-y-2 text-sm">
                  <li>• We never sell your personal information to third parties</li>
                  <li>• We don't share data for marketing purposes without consent</li>
                  <li>• Medical information is not shared with employers or insurance companies</li>
                  <li>• We don't provide data to data brokers or advertising networks</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Data Security */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Data Security & Protection</h2>
            <p className="text-xl text-muted-foreground">
              How we keep your information safe and secure
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Lock className="w-5 h-5 mr-2" />
                  Technical Safeguards
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                  <span className="text-sm">End-to-end encryption for all communications</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                  <span className="text-sm">HIPAA-compliant data storage and handling</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                  <span className="text-sm">Regular security audits and penetration testing</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                  <span className="text-sm">Multi-factor authentication options</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                  <span className="text-sm">Secure backup and disaster recovery systems</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  Operational Safeguards
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                  <span className="text-sm">Employee training on privacy and security</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                  <span className="text-sm">Role-based access controls</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                  <span className="text-sm">Regular staff background checks</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                  <span className="text-sm">Incident response and breach notification procedures</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                  <span className="text-sm">Data retention and deletion policies</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Your Rights */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Your Privacy Rights</h2>
            <p className="text-xl text-muted-foreground">
              You have control over your personal information
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Access & Control</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start">
                  <Eye className="w-5 h-5 text-primary mr-3 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Access Your Data</p>
                    <p className="text-xs text-muted-foreground">Request a copy of all personal information we have about you</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <FileText className="w-5 h-5 text-primary mr-3 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Update Information</p>
                    <p className="text-xs text-muted-foreground">Correct or update any inaccurate personal information</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <AlertTriangle className="w-5 h-5 text-primary mr-3 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Delete Your Data</p>
                    <p className="text-xs text-muted-foreground">Request deletion of your personal information (subject to legal requirements)</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Communication Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start">
                  <Mail className="w-5 h-5 text-primary mr-3 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Opt-Out of Marketing</p>
                    <p className="text-xs text-muted-foreground">Unsubscribe from promotional emails and communications</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="w-5 h-5 text-primary mr-3 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Limit Data Processing</p>
                    <p className="text-xs text-muted-foreground">Restrict how we process your personal information</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Globe className="w-5 h-5 text-primary mr-3 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Data Portability</p>
                    <p className="text-xs text-muted-foreground">Receive your data in a structured, commonly used format</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-8">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3">How to Exercise Your Rights</h3>
              <p className="text-sm text-muted-foreground mb-4">
                To exercise any of these rights, please contact our privacy team using the information below. 
                We will respond to your request within 30 days.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="outline" size="sm">
                  <Mail className="w-4 h-4 mr-2" />
                  privacy@vetcare.com
                </Button>
                <Button variant="outline" size="sm">
                  <Phone className="w-4 h-4 mr-2" />
                  1-800-VET-CARE
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Cookies and Tracking */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Cookies and Tracking Technologies</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                We use cookies and similar tracking technologies to enhance your experience and understand how you use our platform.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Essential Cookies</h4>
                  <p className="text-sm text-muted-foreground">
                    Required for basic site functionality, authentication, and security. 
                    These cannot be disabled.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Analytics Cookies</h4>
                  <p className="text-sm text-muted-foreground">
                    Help us understand how users interact with our platform to improve performance and user experience.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Preference Cookies</h4>
                  <p className="text-sm text-muted-foreground">
                    Remember your settings and preferences to provide a personalized experience.
                  </p>
                </div>
              </div>
              <div className="bg-accent/30 p-4 rounded-lg">
                <p className="text-sm">
                  <strong>Cookie Control:</strong> You can manage cookie preferences through your browser settings 
                  or our cookie consent banner when you first visit our site.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Privacy Questions or Concerns?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our privacy team is here to help you understand our policies and exercise your rights.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-8">
            <Card className="p-6 bg-background">
              <Mail className="w-8 h-8 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-2">Privacy Team</h3>
              <p className="text-sm text-muted-foreground mb-2">privacy@vetcare.com</p>
              <p className="text-xs text-muted-foreground">Response within 24 hours</p>
            </Card>
            <Card className="p-6 bg-background">
              <Phone className="w-8 h-8 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-2">Phone Support</h3>
              <p className="text-sm text-muted-foreground mb-2">1-800-VET-CARE</p>
              <p className="text-xs text-muted-foreground">Monday - Friday, 9 AM - 6 PM EST</p>
            </Card>
            <Card className="p-6 bg-background">
              <FileText className="w-8 h-8 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-2">Data Protection Officer</h3>
              <p className="text-sm text-muted-foreground mb-2">dpo@vetcare.com</p>
              <p className="text-xs text-muted-foreground">For formal privacy matters</p>
            </Card>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" className="hover-scale" onClick={() => navigate('/contact')}>
              Contact Privacy Team
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/book-consultation')}>
              Book Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;