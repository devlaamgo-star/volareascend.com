import { Navigation } from '@/components/ui/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Shield, Clock, Phone, MapPin, Heart } from 'lucide-react';

const MedicalDisclaimer = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 px-4 bg-gradient-care">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mx-auto mb-4">
            <Shield className="w-4 h-4 mr-2" />
            Medical Disclaimer
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold text-secondary-foreground mb-6">
            Important Medical
            <span className="block text-primary">Information</span>
          </h1>
          <p className="text-xl text-secondary-foreground/90 max-w-3xl mx-auto mb-8">
            Please read this medical disclaimer carefully before using our telemedicine services. 
            Your safety and well-being are our top priorities.
          </p>
        </div>
      </section>

      {/* Emergency Notice */}
      <section className="py-12 px-4 bg-destructive/10 border-y border-destructive/20">
        <div className="container mx-auto max-w-4xl">
          <Card className="border-destructive/30 bg-destructive/5">
            <CardHeader>
              <CardTitle className="text-2xl text-destructive flex items-center">
                <AlertTriangle className="w-6 h-6 mr-2" />
                Emergency Situations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg font-semibold">
                If you or your pet are experiencing a medical emergency, DO NOT use our telemedicine service.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">For Human Emergencies:</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Call 911 immediately</li>
                    <li>• Go to your nearest emergency room</li>
                    <li>• Contact your primary care physician</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">For Pet Emergencies:</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Contact your local emergency veterinary clinic</li>
                    <li>• Call your regular veterinarian</li>
                    <li>• Visit the nearest animal hospital</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Main Disclaimer Content */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl space-y-8">
          
          {/* Service Limitations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                Service Limitations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                Our telemedicine consultations are intended for non-emergency situations and general health guidance. 
                These services have inherent limitations compared to in-person examinations.
              </p>
              <div className="space-y-3">
                <h4 className="font-semibold">What Our Service Cannot Provide:</h4>
                <ul className="space-y-2 text-sm ml-4">
                  <li>• Physical examination or hands-on assessment</li>
                  <li>• Laboratory tests, X-rays, or diagnostic procedures</li>
                  <li>• Surgical procedures or invasive treatments</li>
                  <li>• Prescription of controlled substances</li>
                  <li>• Emergency medical care</li>
                  <li>• Definitive diagnosis without proper examination</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Not a Substitute */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="w-5 h-5 mr-2" />
                Not a Substitute for In-Person Care
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                Our telemedicine services are designed to complement, not replace, traditional veterinary care. 
                We strongly recommend maintaining a relationship with a local veterinarian for your pet's ongoing health needs.
              </p>
              <div className="space-y-3">
                <h4 className="font-semibold">When to Seek In-Person Care:</h4>
                <ul className="space-y-2 text-sm ml-4">
                  <li>• Annual wellness examinations and vaccinations</li>
                  <li>• Dental procedures and surgeries</li>
                  <li>• Serious or worsening symptoms</li>
                  <li>• Conditions requiring physical examination</li>
                  <li>• Follow-up care for ongoing treatments</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Professional Responsibility */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                Professional Responsibility
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                All consultations are provided by licensed veterinarians who maintain professional standards 
                and ethical obligations. However, the remote nature of telemedicine presents certain limitations.
              </p>
              <div className="bg-accent/30 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Important Notes:</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Advice is based on information you provide</li>
                  <li>• Veterinarians cannot guarantee outcomes</li>
                  <li>• Follow-up care may be necessary</li>
                  <li>• Local regulations may apply</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* User Responsibilities */}
          <Card>
            <CardHeader>
              <CardTitle>Your Responsibilities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                To ensure the best possible care for your pet, you have certain responsibilities when using our service:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Before the Consultation:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Provide accurate and complete information</li>
                    <li>• Have clear photos/videos ready if needed</li>
                    <li>• Prepare list of current medications</li>
                    <li>• Ensure stable internet connection</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">After the Consultation:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Follow all veterinary recommendations</li>
                    <li>• Seek in-person care if advised</li>
                    <li>• Monitor your pet's condition closely</li>
                    <li>• Contact us if symptoms worsen</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Technical Limitations */}
          <Card>
            <CardHeader>
              <CardTitle>Technical Considerations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                Technology limitations may affect the quality of our consultations. We strive to provide 
                the best possible service within these constraints.
              </p>
              <div className="space-y-3">
                <h4 className="font-semibold">Potential Technical Issues:</h4>
                <ul className="space-y-2 text-sm ml-4">
                  <li>• Internet connectivity problems</li>
                  <li>• Audio or video quality issues</li>
                  <li>• Platform technical difficulties</li>
                  <li>• Device compatibility limitations</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Privacy and Records */}
          <Card>
            <CardHeader>
              <CardTitle>Privacy and Medical Records</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                We maintain strict confidentiality and privacy standards for all consultations and medical information.
              </p>
              <div className="bg-accent/30 p-4 rounded-lg">
                <ul className="space-y-2 text-sm">
                  <li>• All consultations are recorded for quality assurance</li>
                  <li>• Medical records are maintained securely</li>
                  <li>• Information may be shared with your local veterinarian (with consent)</li>
                  <li>• We comply with all applicable privacy regulations</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Liability Limitations */}
          <Card>
            <CardHeader>
              <CardTitle>Limitations of Liability</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                While we strive to provide high-quality veterinary guidance, there are inherent limitations 
                to remote consultations that may affect outcomes.
              </p>
              <div className="text-sm space-y-2">
                <p>
                  <strong>By using our service, you acknowledge that:</strong>
                </p>
                <ul className="ml-4 space-y-1">
                  <li>• Telemedicine has limitations compared to in-person care</li>
                  <li>• You understand the risks and benefits</li>
                  <li>• You will seek appropriate follow-up care when recommended</li>
                  <li>• Emergency situations require immediate in-person attention</li>
                </ul>
              </div>
            </CardContent>
          </Card>

        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 px-4 bg-accent/30">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Questions or Concerns?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            If you have questions about this disclaimer or our services, please don't hesitate to contact us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Card className="p-4 bg-background">
              <div className="flex items-center justify-center">
                <Phone className="w-5 h-5 mr-2" />
                <span className="font-semibold">1-800-VET-CARE</span>
              </div>
            </Card>
            <Card className="p-4 bg-background">
              <div className="flex items-center justify-center">
                <MapPin className="w-5 h-5 mr-2" />
                <span className="font-semibold">support@vetcare.com</span>
              </div>
            </Card>
          </div>
          <p className="text-sm text-muted-foreground mt-6">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </section>
    </div>
  );
};

export default MedicalDisclaimer;