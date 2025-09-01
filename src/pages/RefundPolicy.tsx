import { Navigation } from '@/components/ui/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { RefreshCw, Clock, DollarSign, Phone, Mail, CheckCircle, AlertCircle, Shield, Calendar, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RefundPolicy = () => {
  const navigate = useNavigate();

  const cancellationTimeframes = [
    {
      time: "24+ hours before",
      policy: "Full refund",
      description: "Cancel up to 24 hours before your scheduled consultation for a complete refund",
      icon: CheckCircle,
      color: "text-accent-green"
    },
    {
      time: "6-24 hours before",
      policy: "50% refund",
      description: "Cancellations within this window receive a partial refund",
      icon: AlertCircle,
      color: "text-yellow-500"
    },
    {
      time: "Less than 6 hours",
      policy: "No refund",
      description: "Late cancellations cannot be refunded due to scheduling commitments",
      icon: AlertCircle,
      color: "text-destructive"
    }
  ];

  const refundReasons = [
    "Technical issues preventing consultation",
    "Veterinarian unavailability",
    "Service quality concerns",
    "Billing errors or duplicate charges",
    "Medical emergency situations"
  ];

  const processingTimelines = [
    {
      method: "Credit Card",
      timeframe: "3-5 business days",
      description: "Refunds to credit cards typically appear within 3-5 business days"
    },
    {
      method: "Debit Card",
      timeframe: "5-7 business days",
      description: "Debit card refunds may take slightly longer to process"
    },
    {
      method: "PayPal",
      timeframe: "1-3 business days",
      description: "PayPal refunds are usually processed quickly"
    },
    {
      method: "Bank Transfer",
      timeframe: "5-10 business days",
      description: "Direct bank transfers may take longer depending on your bank"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 px-4 bg-gradient-care">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mx-auto mb-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refund & Cancellation Policy
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold text-secondary-foreground mb-6">
            Transparent & Fair
            <span className="block text-primary">Refund Policy</span>
          </h1>
          <p className="text-xl text-secondary-foreground/90 max-w-3xl mx-auto mb-8">
            We believe in fair and transparent policies. Learn about our cancellation timeframes, 
            refund processes, and how we protect your investment in veterinary care.
          </p>
        </div>
      </section>

      {/* Quick Overview */}
      <section className="py-12 px-4 bg-accent/30">
        <div className="container mx-auto max-w-4xl">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center">
                <Shield className="w-6 h-6 mr-2" />
                Our Commitment to You
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg mb-4">
                We stand behind our services and want you to be completely satisfied with your veterinary consultation experience. 
                Our refund and cancellation policies are designed to be fair to both our clients and veterinary professionals.
              </p>
              <div className="bg-accent/30 p-4 rounded-lg">
                <p className="font-semibold text-primary">100% Satisfaction Guarantee:</p>
                <p className="text-sm mt-1">
                  If you're not satisfied with your consultation quality, we'll work with you to make it right or provide a full refund.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Cancellation Policy */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Cancellation Timeframes</h2>
            <p className="text-xl text-muted-foreground">
              Our cancellation policy is based on advance notice to ensure fair scheduling for all parties
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {cancellationTimeframes.map((timeframe, index) => (
              <Card key={index} className="group hover:shadow-large transition-smooth">
                <CardHeader>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mr-4">
                      <timeframe.icon className={`w-6 h-6 ${timeframe.color}`} />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{timeframe.time}</CardTitle>
                      <p className={`font-semibold ${timeframe.color}`}>{timeframe.policy}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{timeframe.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 p-6 bg-accent/30 rounded-lg">
            <h3 className="font-semibold mb-3 flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              How to Cancel Your Appointment
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-medium mb-2">Online Cancellation:</p>
                <ul className="space-y-1 ml-4">
                  <li>• Log into your account dashboard</li>
                  <li>• Find your upcoming appointment</li>
                  <li>• Click "Cancel Appointment"</li>
                  <li>• Confirm cancellation</li>
                </ul>
              </div>
              <div>
                <p className="font-medium mb-2">Contact Support:</p>
                <ul className="space-y-1 ml-4">
                  <li>• Call: 1-800-VET-CARE</li>
                  <li>• Email: support@vetcare.com</li>
                  <li>• Live chat on our website</li>
                  <li>• Available 24/7 for cancellations</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Refund Process */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Refund Process</h2>
            <p className="text-xl text-muted-foreground">
              Understanding how and when refunds are processed
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <DollarSign className="w-5 h-5 mr-2" />
                  Eligible Refund Reasons
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {refundReasons.map((reason, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-accent-green mr-3 mt-0.5" />
                      <span className="text-sm">{reason}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Processing Timeframes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {processingTimelines.map((timeline, index) => (
                    <div key={index} className="border-l-2 border-primary/20 pl-4">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-sm">{timeline.method}</span>
                        <span className="text-xs text-primary">{timeline.timeframe}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{timeline.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-primary/20">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4 flex items-center">
                <CreditCard className="w-5 h-5 mr-2" />
                Refund Processing Steps
              </h3>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="w-8 h-8 gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold mx-auto mb-2">1</div>
                  <p className="text-sm font-medium">Request Submitted</p>
                  <p className="text-xs text-muted-foreground">Refund request received and logged</p>
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold mx-auto mb-2">2</div>
                  <p className="text-sm font-medium">Review Process</p>
                  <p className="text-xs text-muted-foreground">Request reviewed within 24-48 hours</p>
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold mx-auto mb-2">3</div>
                  <p className="text-sm font-medium">Approval</p>
                  <p className="text-xs text-muted-foreground">Approved refunds processed immediately</p>
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold mx-auto mb-2">4</div>
                  <p className="text-sm font-medium">Completion</p>
                  <p className="text-xs text-muted-foreground">Funds returned to original payment method</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Special Circumstances */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Special Circumstances</h2>
            <p className="text-xl text-muted-foreground">
              We understand that unexpected situations can arise
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-destructive">Emergency Situations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm">
                  If you need to cancel due to a medical emergency involving you or your pet, 
                  we will work with you regardless of the cancellation timeframe.
                </p>
                <div className="bg-destructive/10 p-4 rounded-lg">
                  <p className="font-semibold text-destructive text-sm mb-2">What we need:</p>
                  <ul className="text-xs space-y-1 ml-4">
                    <li>• Contact us as soon as possible</li>
                    <li>• Explain the emergency situation</li>
                    <li>• Provide documentation if requested</li>
                    <li>• We'll prioritize your case for review</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-primary">Technical Issues</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm">
                  If technical problems prevent your consultation from taking place, 
                  you'll receive a full refund or free rescheduling.
                </p>
                <div className="bg-primary/10 p-4 rounded-lg">
                  <p className="font-semibold text-primary text-sm mb-2">Covered technical issues:</p>
                  <ul className="text-xs space-y-1 ml-4">
                    <li>• Platform outages or downtime</li>
                    <li>• Veterinarian connection problems</li>
                    <li>• Audio/video quality issues</li>
                    <li>• App or website malfunctions</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact and Support */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Need Help with Cancellations or Refunds?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our customer support team is here to help you with any questions about our policies 
            or to assist with cancellations and refund requests.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-8">
            <Card className="p-6 bg-background">
              <Phone className="w-8 h-8 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-2">Phone Support</h3>
              <p className="text-sm text-muted-foreground mb-2">1-800-VET-CARE</p>
              <p className="text-xs text-muted-foreground">Available 24/7</p>
            </Card>
            <Card className="p-6 bg-background">
              <Mail className="w-8 h-8 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-2">Email Support</h3>
              <p className="text-sm text-muted-foreground mb-2">support@vetcare.com</p>
              <p className="text-xs text-muted-foreground">Response within 24 hours</p>
            </Card>
            <Card className="p-6 bg-background">
              <CheckCircle className="w-8 h-8 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-2">Live Chat</h3>
              <p className="text-sm text-muted-foreground mb-2">Website chat widget</p>
              <p className="text-xs text-muted-foreground">Instant assistance</p>
            </Card>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" className="hover-scale" onClick={() => navigate('/contact')}>
              Contact Support
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/book-consultation')}>
              Book Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Policy Updates */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <Card className="border-muted">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3">Policy Updates</h3>
              <p className="text-sm text-muted-foreground mb-4">
                We may update this refund and cancellation policy from time to time. 
                Any changes will be posted on this page with an updated effective date.
              </p>
              <p className="text-xs text-muted-foreground">
                Last updated: {new Date().toLocaleDateString()} | Effective: {new Date().toLocaleDateString()}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default RefundPolicy;