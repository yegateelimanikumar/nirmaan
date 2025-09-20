import Link from "next/link";
import { UserProfile } from "@/components/auth/user-profile";
import { ModeToggle } from "./ui/mode-toggle";
import { Crown, Gem } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="glass-effect border-b border-primary/20 sticky top-0 z-50 royal-shadow">
      <div className="container mx-auto px-4 py-3 md:py-4 flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold">
          <Link
            href="/"
            className="flex items-center gap-2 md:gap-3 hover:scale-105 transition-all duration-300 group"
          >
            <div className="relative">
              <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-2xl royal-gradient royal-shadow group-hover:royal-shadow-lg transition-all duration-300">
                <Crown className="h-5 w-5 md:h-6 md:w-6 text-white" />
              </div>
              <div className="absolute -top-0.5 -right-0.5 md:-top-1 md:-right-1 w-3 h-3 md:w-4 md:h-4 royal-gradient rounded-full flex items-center justify-center">
                <Gem className="h-1.5 w-1.5 md:h-2 md:w-2 text-white" />
              </div>
            </div>
            <span className="text-2xl md:text-3xl royal-text-gradient">
              Nirmaan
            </span>
          </Link>
        </h1>
        <div className="flex items-center gap-3 md:gap-6">
          <UserProfile />
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
