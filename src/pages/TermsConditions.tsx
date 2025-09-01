import { Navigation } from '@/components/ui/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FileText, Scale, Shield, Users, Globe, Clock, AlertTriangle, Phone, Mail, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TermsConditions = () => {
  const navigate = useNavigate();

  const keyTerms = [
    {
      icon: Users,
      title: "User Responsibilities",
      description: "Your obligations when using our telemedicine services"
    },
    {
      icon: Shield,
      title: "Privacy & Security",
      description: "How we protect your personal and medical information"
    },
    {
      icon: Scale,
      title: "Service Limitations",
      description: "Understanding what our service can and cannot provide"
    },
    {
      icon: Clock,
      title: "Payment Terms",
      description: "Billing, refunds, and subscription information"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 px-4 bg-gradient-care">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mx-auto mb-4">
            <FileText className="w-4 h-4 mr-2" />
            Terms & Conditions
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold text-secondary-foreground mb-6">
            Terms & Conditions
            <span className="block text-primary">of Service</span>
          </h1>
          <p className="text-xl text-secondary-foreground/90 max-w-3xl mx-auto mb-8">
            Please read these terms carefully before using our veterinary telemedicine services. 
            By using our platform, you agree to be bound by these terms and conditions.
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

      {/* Key Terms Overview */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Key Terms Overview</h2>
            <p className="text-xl text-muted-foreground">
              Understanding the most important aspects of our service agreement
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {keyTerms.map((term, index) => (
              <Card key={index} className="group hover:shadow-large transition-smooth">
                <CardHeader>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mr-4">
                      <term.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-lg">{term.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{term.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto max-w-4xl space-y-8">
          
          {/* Acceptance of Terms */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">1. Acceptance of Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                By accessing or using our veterinary telemedicine platform ("Service"), you agree to be bound by these Terms and Conditions ("Terms"). 
                If you do not agree to these Terms, you may not use our Service.
              </p>
              <div className="bg-accent/30 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Important Notes:</h4>
                <ul className="space-y-2 text-sm">
                  <li>• These Terms apply to all users of our platform</li>
                  <li>• You must be at least 18 years old to use our Service</li>
                  <li>• Minors may use the Service only with parental consent</li>
                  <li>• We may update these Terms from time to time</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Service Description */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">2. Service Description</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                Our platform provides veterinary telemedicine consultation services, connecting pet owners with licensed veterinarians 
                through video, audio, and text-based communications.
              </p>
              <div className="space-y-3">
                <h4 className="font-semibold">Services We Provide:</h4>
                <ul className="space-y-2 text-sm ml-4">
                  <li>• Video consultations with licensed veterinarians</li>
                  <li>• Phone consultations for urgent questions</li>
                  <li>• Text-based chat consultations</li>
                  <li>• General health guidance and advice</li>
                  <li>• Follow-up consultations and care plans</li>
                </ul>
                
                <h4 className="font-semibold text-destructive">Services We Do NOT Provide:</h4>
                <ul className="space-y-2 text-sm ml-4">
                  <li>• Emergency veterinary care</li>
                  <li>• Physical examinations or procedures</li>
                  <li>• Prescriptions for controlled substances</li>
                  <li>• Surgical procedures</li>
                  <li>• Diagnostic testing (X-rays, blood work, etc.)</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* User Responsibilities */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">3. User Responsibilities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                By using our Service, you agree to the following responsibilities and obligations:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Information Accuracy:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Provide accurate and complete information about your pet</li>
                    <li>• Update your account information when changes occur</li>
                    <li>• Report any errors in your medical records</li>
                    <li>• Maintain confidentiality of your account credentials</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Appropriate Use:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Use the Service only for legitimate veterinary purposes</li>
                    <li>• Respect veterinarians' time and expertise</li>
                    <li>• Follow all veterinary recommendations</li>
                    <li>• Seek emergency care when appropriate</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Privacy and Data Protection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">4. Privacy and Data Protection</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                We take your privacy seriously and are committed to protecting your personal and medical information.
              </p>
              <div className="space-y-3">
                <h4 className="font-semibold">Data Collection:</h4>
                <ul className="space-y-2 text-sm ml-4">
                  <li>• Pet health information and medical history</li>
                  <li>• Contact information and account details</li>
                  <li>• Consultation recordings for quality assurance</li>
                  <li>• Payment and billing information</li>
                </ul>
                
                <h4 className="font-semibold">Data Use:</h4>
                <ul className="space-y-2 text-sm ml-4">
                  <li>• Providing veterinary consultations and services</li>
                  <li>• Improving service quality and user experience</li>
                  <li>• Billing and payment processing</li>
                  <li>• Communication about your pet's care</li>
                </ul>
              </div>
              <div className="bg-primary/10 p-4 rounded-lg">
                <p className="text-sm">
                  <strong>Note:</strong> For complete details about our privacy practices, 
                  please review our separate Privacy Policy document.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Payment Terms */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">5. Payment Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                All fees for our services are due at the time of booking unless otherwise specified.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Payment Policies:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Payment required before consultation</li>
                    <li>• Multiple payment methods accepted</li>
                    <li>• Subscription plans available</li>
                    <li>• All prices include applicable taxes</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Refund Policy:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Cancellations 24+ hours: Full refund</li>
                    <li>• Cancellations 6-24 hours: 50% refund</li>
                    <li>• Late cancellations: No refund</li>
                    <li>• Technical issues: Full refund</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Service Limitations */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">6. Service Limitations and Disclaimers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-destructive/10 p-4 rounded-lg border border-destructive/20">
                <div className="flex items-center mb-2">
                  <AlertTriangle className="w-5 h-5 text-destructive mr-2" />
                  <h4 className="font-semibold text-destructive">Important Medical Disclaimer</h4>
                </div>
                <p className="text-sm">
                  Our telemedicine services are not a substitute for emergency veterinary care or in-person examinations. 
                  In case of emergency, contact your local emergency veterinary clinic immediately.
                </p>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Service Limitations:</h4>
                <ul className="space-y-2 text-sm ml-4">
                  <li>• Cannot replace hands-on physical examinations</li>
                  <li>• Limited ability to diagnose complex conditions</li>
                  <li>• Cannot perform diagnostic tests or procedures</li>
                  <li>• Dependent on quality of internet connection</li>
                  <li>• Subject to technical limitations and outages</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Liability and Warranties */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">7. Limitation of Liability</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                To the fullest extent permitted by law, our liability for any claims arising from your use of our services 
                is limited to the amount you paid for the specific service in question.
              </p>
              <div className="space-y-3">
                <h4 className="font-semibold">Warranty Disclaimer:</h4>
                <p className="text-sm">
                  Our services are provided "as is" without warranties of any kind, either express or implied. 
                  We do not guarantee specific outcomes from veterinary consultations.
                </p>
                
                <h4 className="font-semibold">User Acknowledgment:</h4>
                <ul className="space-y-2 text-sm ml-4">
                  <li>• You understand the limitations of telemedicine</li>
                  <li>• You agree to seek appropriate in-person care when needed</li>
                  <li>• You will not rely solely on our service for serious conditions</li>
                  <li>• You understand that technical issues may occur</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Prohibited Uses */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">8. Prohibited Uses</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                You agree not to use our Service for any of the following prohibited purposes:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Prohibited Activities:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Providing false or misleading information</li>
                    <li>• Attempting to obtain controlled substances</li>
                    <li>• Harassment or inappropriate behavior</li>
                    <li>• Sharing account credentials with others</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibli mb-3">Technical Violations:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Attempting to hack or breach security</li>
                    <li>• Recording consultations without consent</li>
                    <li>• Reverse engineering our platform</li>
                    <li>• Using automated systems or bots</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Termination */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">9. Account Termination</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                We reserve the right to terminate or suspend your account at our discretion if you violate these Terms.
              </p>
              <div className="space-y-3">
                <h4 className="font-semibold">Grounds for Termination:</h4>
                <ul className="space-y-2 text-sm ml-4">
                  <li>• Violation of these Terms and Conditions</li>
                  <li>• Fraudulent or inappropriate behavior</li>
                  <li>• Failure to pay for services</li>
                  <li>• Misuse of the platform or services</li>
                </ul>
                
                <h4 className="font-semibold">Your Rights:</h4>
                <ul className="space-y-2 text-sm ml-4">
                  <li>• You may terminate your account at any time</li>
                  <li>• You'll receive notice before termination when possible</li>
                  <li>• You can request a copy of your data before termination</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Changes to Terms */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">10. Changes to Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                We may update these Terms from time to time to reflect changes in our services or legal requirements.
              </p>
              <div className="bg-accent/30 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">When We Update Terms:</h4>
                <ul className="space-y-2 text-sm">
                  <li>• We'll post the updated Terms on this page</li>
                  <li>• We'll update the "Last Modified" date</li>
                  <li>• For significant changes, we'll notify you via email</li>
                  <li>• Continued use constitutes acceptance of new Terms</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">11. Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                If you have questions about these Terms and Conditions, please contact us:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 mr-3 text-primary" />
                    <div>
                      <p className="font-semibold">Phone</p>
                      <p className="text-sm text-muted-foreground">1-800-VET-CARE</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-5 h-5 mr-3 text-primary" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-sm text-muted-foreground">legal@vetcare.com</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Globe className="w-5 h-5 mr-3 text-primary" />
                    <div>
                      <p className="font-semibold">Business Hours</p>
                      <p className="text-sm text-muted-foreground">Monday - Friday, 9 AM - 6 PM EST</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <FileText className="w-5 h-5 mr-3 text-primary" />
                    <div>
                      <p className="font-semibold">Legal Department</p>
                      <p className="text-sm text-muted-foreground">For formal legal matters</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Agreement Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <Card className="border-primary/20">
            <CardContent className="p-8">
              <CheckCircle className="w-12 h-12 mx-auto mb-4 text-accent-green" />
              <h3 className="text-2xl font-bold mb-4">Agreement Acknowledgment</h3>
              <p className="text-muted-foreground mb-6">
                By using our services, you acknowledge that you have read, understood, 
                and agree to be bound by these Terms and Conditions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="lg" className="hover-scale" onClick={() => navigate('/book-consultation')}>
                  Book Consultation
                </Button>
                <Button variant="outline" size="lg" onClick={() => navigate('/contact')}>
                  Contact Support
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default TermsConditions;