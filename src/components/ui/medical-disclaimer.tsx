import { AlertTriangle, Phone } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export const MedicalDisclaimer = () => {
  return (
    <div className="space-y-4">
      {/* Emergency Banner */}
      <Alert className="border-red-500 bg-red-50">
        <AlertTriangle className="h-4 w-4 text-red-600" />
        <AlertDescription className="text-red-800">
          <strong>Emergency Situations:</strong> If your pet is experiencing severe symptoms, difficulty breathing, 
          loss of consciousness, or life-threatening conditions, contact your local emergency veterinary clinic 
          immediately or call the Pet Emergency Hotline: <span className="font-semibold">(555) PET-HELP</span>
        </AlertDescription>
      </Alert>

      {/* Medical Disclaimer */}
      <Alert className="border-amber-500 bg-amber-50">
        <Phone className="h-4 w-4 text-amber-600" />
        <AlertDescription className="text-amber-800 text-sm">
          <strong>Medical Disclaimer:</strong> VolarPet's consultations are for informational and educational purposes only. 
          Our veterinarians provide professional advice and guidance, but consultations do not replace in-person veterinary 
          examinations or emergency care. Always consult with a local veterinarian for comprehensive physical examinations, 
          laboratory tests, and urgent medical situations.
        </AlertDescription>
      </Alert>
    </div>
  );
};

export const EmergencyBanner = () => {
  return (
    <Alert className="border-red-500 bg-red-50 mb-6">
      <AlertTriangle className="h-4 w-4 text-red-600" />
      <AlertDescription className="text-red-800">
        <strong>Not for Emergencies:</strong> If your pet needs immediate medical attention, 
        contact your local emergency vet clinic. Our consultations provide professional advice for non-emergency situations.
      </AlertDescription>
    </Alert>
  );
};
