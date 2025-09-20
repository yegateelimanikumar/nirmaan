"use client";

import { signIn, useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

interface SignInButtonProps {
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
}

export function SignInButton({ size = "default", className }: SignInButtonProps) {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return <Button disabled size={size}>Loading...</Button>;
  }

  if (session) {
    return null;
  }

  return (
    <Button
      size={size}
      className={className}
      onClick={async () => {
        await signIn.social({
          provider: "google",
          callbackURL: "/dashboard",
        });
      }}
    >
      Sign In / Sign Up
    </Button>
  );
}
