"use client";

import { useState } from "react";
import { signIn } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Crown, Gem, Sparkles } from "lucide-react";

interface SignInDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SignInDialog({ open, onOpenChange }: SignInDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async () => {
    setIsLoading(true);
    try {
      await signIn.social({
        provider: "google",
        callbackURL: "/dashboard",
      });
    } catch (error) {
      console.error("Sign in error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md glass-effect royal-shadow-lg border-0">
        <DialogHeader className="text-center space-y-6">
          <div className="flex justify-center">
            <div className="relative">
              <div className="flex items-center justify-center w-20 h-20 rounded-3xl royal-gradient royal-shadow-lg">
                <Crown className="h-10 w-10 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 royal-gradient rounded-full flex items-center justify-center royal-shadow">
                <Gem className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <DialogTitle className="text-2xl md:text-3xl font-bold royal-text-gradient">
              Welcome to Royal Nirmaan
            </DialogTitle>
            <DialogDescription className="text-base text-muted-foreground leading-relaxed">
              Sign in to access your royal design studio and transform your spaces with the elegance of AI.
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="space-y-6 pt-4">
          <div className="glass-effect rounded-xl p-4 royal-shadow">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">What you get:</span>
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <ul className="text-sm text-muted-foreground space-y-2 text-center">
              <li>✨ 30 free royal credits</li>
              <li>👑 Access to premium design themes</li>
              <li>🎨 AI-powered room transformations</li>
              <li>💎 High-quality image downloads</li>
            </ul>
          </div>

          <Button
            onClick={handleSignIn}
            disabled={isLoading}
            className="w-full h-12 text-lg royal-gradient hover:scale-105 transition-all duration-300 royal-shadow-lg"
            size="lg"
          >
            {isLoading ? (
              <>
                <div className="animate-spin h-5 w-5 mr-3 border-2 border-white border-t-transparent rounded-full" />
                Signing in...
              </>
            ) : (
              <>
                <Crown className="h-5 w-5 mr-3" />
                Sign In / Sign Up with Google
              </>
            )}
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            By signing in, you agree to our terms of service and privacy policy.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}