import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ShieldCheck, PartyPopper } from "lucide-react";
import { useLocation } from "wouter";

interface AgeVerificationProps {
  open: boolean;
  onVerified: () => void;
}

export function AgeVerification({ open, onVerified }: AgeVerificationProps) {
  const [, setLocation] = useLocation();

  const handleUnderage = () => {
    // Redirect to info page instead of verifying
    setLocation("/info");
  };

  return (
    <Dialog open={open}>
      <DialogContent className="sm:max-w-md border-t-8 border-t-primary gap-6">
        <DialogHeader className="space-y-4">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-2">
            <ShieldCheck className="w-8 h-8 text-primary" />
          </div>
          <DialogTitle className="text-center text-2xl font-display font-bold">
            Verify Your Age
          </DialogTitle>
          <DialogDescription className="text-center text-base">
            This voting tracker is intended for Frisco residents who are eligible to vote in the upcoming special election.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3 py-2">
          <p className="text-center font-semibold text-foreground">
            Are you 18 years of age or older?
          </p>
          <div className="flex gap-4 w-full">
            <Button 
              variant="outline" 
              className="flex-1 h-12 text-base hover:bg-muted"
              onClick={handleUnderage}
            >
              No, I'm under 18
            </Button>
            <Button 
              className="flex-1 h-12 text-base font-bold bg-primary hover:bg-primary/90"
              onClick={onVerified}
            >
              Yes, I am 18+
            </Button>
          </div>
        </div>
        
        <DialogFooter className="sm:justify-center">
          <p className="text-xs text-muted-foreground text-center">
            Under 18? You can still view election info and share with eligible friends!
          </p>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
