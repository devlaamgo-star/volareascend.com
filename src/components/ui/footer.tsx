import { Link } from 'react-router-dom';
import { Dog, Phone, Mail, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
                <Dog className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-gradient-primary">VolarPet's</span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              Professional veterinary care from the comfort of your home. Connect with licensed veterinarians 24/7 for your pet's health needs.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>+44 7457 423054</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span>contact@volareascend.com</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>2 Frederick Street, Kings Cross, London, UK, WC1X 0ND</span>
              </div>
            </div>
            <div className="mt-4 text-xs text-muted-foreground">
              <p>VOLAREASCEND LTD</p>
              <p>Company Number: 16633497</p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/for-pet-owners" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  For Pet Owners
                </Link>
              </li>
              <li>
                <Link to="/for-vets" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  For Veterinarians
                </Link>
              </li>
              <li>
                <a href="/services" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  Dog Consultation Services
                </a>
              </li>
              <li>
                <Link to="/how-it-works" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <a href="/privacy-policy" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms-and-conditions" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="/refund-policy" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  Refund & Cancellation Policy
                </a>
              </li>
              <li>
                <a href="/medical-disclaimer" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  Medical Disclaimer
                </a>
              </li>
              <li>
                <a href="/veterinary-license" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  Veterinary License
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Additional Links Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 pt-8 border-t border-border">
          <div>
            <h3 className="font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <a href="/about" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  About Us
                </a>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="/dog-care-tips" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  Dog Care Tips
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-4">Security</h3>
            <ul className="space-y-2">
              <li>
                <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                  Secure Payments via Stripe
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Payment Methods & Security */}
        <div className="border-t border-border mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* SSL Protection */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-5 h-5 bg-green-600 rounded flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span>SSL Protected • 256-bit Encryption</span>
            </div>
            
            {/* Payment Methods */}
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground mr-2">We Accept:</span>
              <div className="flex items-center gap-2">
                {/* Visa */}
                <div className="bg-white rounded p-1 shadow-sm border">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" 
                    alt="Visa" 
                    className="h-3 w-auto"
                  />
                </div>
                
                {/* Mastercard */}
                <div className="bg-white rounded p-1 shadow-sm border">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" 
                    alt="Mastercard" 
                    className="h-3 w-auto"
                  />
                </div>
                
                {/* Apple Pay */}
                <div className="bg-white rounded p-1 shadow-sm border">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg" 
                    alt="Apple Pay" 
                    className="h-3 w-auto"
                  />
                </div>
                
                {/* PayPal */}
                <div className="bg-white rounded p-1 shadow-sm border">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" 
                    alt="PayPal" 
                    className="h-3 w-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © 2025 VOLAREASCEND LTD. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground mt-2 md:mt-0">
            Licensed veterinary professionals • HIPAA compliant
          </p>
        </div>
      </div>
    </footer>
  );
};
