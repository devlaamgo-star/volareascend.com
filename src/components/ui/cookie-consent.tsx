import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { Cookie, X, Shield, Settings } from 'lucide-react';

export const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true, // Always required
    analytics: false,
    marketing: false,
    functional: false,
  });

  useEffect(() => {
    const consent = localStorage.getItem('volarPets-cookie-consent');
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const acceptAll = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      marketing: true,
      functional: true,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem('volarPets-cookie-consent', JSON.stringify(allAccepted));
    setShowBanner(false);
    
    // Initialize analytics and marketing scripts here
    initializeTracking(allAccepted);
  };

  const acceptSelected = () => {
    const selectedPrefs = {
      ...preferences,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem('volarPets-cookie-consent', JSON.stringify(selectedPrefs));
    setShowBanner(false);
    setShowSettings(false);
    
    initializeTracking(selectedPrefs);
  };

  const rejectAll = () => {
    const rejected = {
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem('volarPets-cookie-consent', JSON.stringify(rejected));
    setShowBanner(false);
  };

  const initializeTracking = (prefs: any) => {
    // Initialize Google Analytics if analytics are accepted
    if (prefs.analytics) {
      // Add GA4 script initialization here
      console.log('Analytics tracking initialized');
    }
    
    // Initialize marketing pixels if marketing is accepted
    if (prefs.marketing) {
      // Add Facebook Pixel, Google Ads, etc. here
      console.log('Marketing tracking initialized');
    }
    
    // Initialize functional cookies if accepted
    if (prefs.functional) {
      // Add chat widgets, preference storage, etc.
      console.log('Functional cookies initialized');
    }
  };

  if (!showBanner) return null;

  return (
    <>
      {/* Cookie Banner */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-background/95 backdrop-blur-md border-t shadow-lg">
        <div className="container mx-auto max-w-6xl">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                    <Cookie className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">We value your privacy</h3>
                      <Badge variant="outline" className="text-xs">GDPR Compliant</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      We use cookies to enhance your experience, analyze site usage, and provide personalized veterinary care recommendations. 
                      By continuing, you consent to our use of cookies in accordance with our{' '}
                      <Link to="/privacy-policy" className="underline text-primary hover:text-primary/80">
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3 min-w-fit">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowSettings(true)}
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    Customize
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={rejectAll}
                  >
                    Reject All
                  </Button>
                  <Button 
                    variant="hero" 
                    size="sm"
                    onClick={acceptAll}
                  >
                    Accept All
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Cookie Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Cookie Preferences</h2>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setShowSettings(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="space-y-6">
                <p className="text-sm text-muted-foreground">
                  Manage your cookie preferences. You can enable or disable different types of cookies below.
                </p>

                {/* Necessary Cookies */}
                <div className="flex items-start justify-between p-4 border rounded-lg bg-accent/30">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold">Necessary Cookies</h3>
                      <Badge variant="secondary" className="text-xs">Required</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Essential for the website to function properly. These cannot be disabled.
                    </p>
                  </div>
                  <div className="ml-4">
                    <div className="w-12 h-6 bg-primary rounded-full flex items-center justify-end px-1">
                      <div className="w-4 h-4 bg-white rounded-full" />
                    </div>
                  </div>
                </div>

                {/* Analytics Cookies */}
                <div className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Analytics Cookies</h3>
                    <p className="text-sm text-muted-foreground">
                      Help us understand how visitors interact with our website to improve user experience.
                    </p>
                  </div>
                  <div className="ml-4">
                    <button
                      onClick={() => setPreferences(prev => ({ ...prev, analytics: !prev.analytics }))}
                      className={`w-12 h-6 rounded-full flex items-center px-1 transition-colors ${
                        preferences.analytics ? 'bg-primary justify-end' : 'bg-gray-300 justify-start'
                      }`}
                    >
                      <div className="w-4 h-4 bg-white rounded-full" />
                    </button>
                  </div>
                </div>

                {/* Marketing Cookies */}
                <div className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Marketing Cookies</h3>
                    <p className="text-sm text-muted-foreground">
                      Used to deliver personalized advertisements and track advertising campaign performance.
                    </p>
                  </div>
                  <div className="ml-4">
                    <button
                      onClick={() => setPreferences(prev => ({ ...prev, marketing: !prev.marketing }))}
                      className={`w-12 h-6 rounded-full flex items-center px-1 transition-colors ${
                        preferences.marketing ? 'bg-primary justify-end' : 'bg-gray-300 justify-start'
                      }`}
                    >
                      <div className="w-4 h-4 bg-white rounded-full" />
                    </button>
                  </div>
                </div>

                {/* Functional Cookies */}
                <div className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Functional Cookies</h3>
                    <p className="text-sm text-muted-foreground">
                      Remember your preferences and settings to provide enhanced functionality.
                    </p>
                  </div>
                  <div className="ml-4">
                    <button
                      onClick={() => setPreferences(prev => ({ ...prev, functional: !prev.functional }))}
                      className={`w-12 h-6 rounded-full flex items-center px-1 transition-colors ${
                        preferences.functional ? 'bg-primary justify-end' : 'bg-gray-300 justify-start'
                      }`}
                    >
                      <div className="w-4 h-4 bg-white rounded-full" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <Button variant="outline" onClick={() => setShowSettings(false)} className="flex-1">
                  Cancel
                </Button>
                <Button variant="hero" onClick={acceptSelected} className="flex-1">
                  Save Preferences
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
};

export default CookieConsent;
