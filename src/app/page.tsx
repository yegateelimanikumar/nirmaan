"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SignInButton } from "@/components/auth/sign-in-button";
import { Wand2, Upload, Download, Sparkles, Crown, Gem } from "lucide-react";

export default function Home() {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 royal-gradient-light opacity-50"></div>
        <div className="container mx-auto px-4 py-12 md:py-24 text-center relative">
          <div className="max-w-5xl mx-auto space-y-8 md:space-y-12">
            <div className="space-y-6 md:space-y-8">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 mb-6 md:mb-8">
                <div className="relative">
                  <div className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-3xl royal-gradient royal-shadow-lg">
                    <Crown className="h-8 w-8 md:h-10 md:w-10 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 md:-top-2 md:-right-2 w-5 h-5 md:w-6 md:h-6 royal-gradient rounded-full flex items-center justify-center">
                    <Gem className="h-2 w-2 md:h-3 md:w-3 text-white" />
                  </div>
                </div>
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight royal-text-gradient">
                  Nirmaan
                </h1>
              </div>
              <div className="glass-effect rounded-2xl md:rounded-3xl p-6 md:p-8 mx-auto max-w-3xl royal-shadow">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                  Royal AI Design Studio
                </h2>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground leading-relaxed">
                  Transform your living spaces with the sophistication of AI. Upload a photo of your room and let our intelligent design assistant reimagine it with <span className="font-semibold text-primary">stunning royal themes</span> and elegant styles.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center w-full max-w-md sm:max-w-none mx-auto">
              <SignInButton size="lg" className="w-full sm:w-auto royal-shadow hover:royal-shadow-lg transition-all duration-300 mobile-touch-target" />
              <Button variant="outline" size="lg" asChild className="w-full sm:w-auto glass-effect hover:bg-primary/5 transition-all duration-300 mobile-touch-target">
                <Link href="#features" className="flex items-center justify-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Discover Magic
                </Link>
              </Button>
            </div>
            
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium mb-6">
              <Crown className="h-4 w-4" />
              Royal Process
            </div>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 royal-text-gradient">
              How Nirmaan Works
            </h3>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Transform your room with our <span className="font-semibold text-primary">three-step royal process</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="relative group">
              <div className="glass-effect rounded-3xl p-8 text-center space-y-6 royal-shadow hover:royal-shadow-lg transition-all duration-500 group-hover:scale-105">
                <div className="relative">
                  <div className="flex items-center justify-center w-20 h-20 rounded-3xl royal-gradient mx-auto royal-shadow">
                    <Upload className="h-10 w-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-6 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                    1
                  </div>
                </div>
                <h4 className="text-2xl font-bold text-foreground">Upload Your Sanctuary</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Elegantly drag and drop or upload a photo of your room. Our sophisticated AI works with any room type - from grand living rooms to intimate bedrooms.
                </p>
              </div>
            </div>

            <div className="relative group">
              <div className="glass-effect rounded-3xl p-8 text-center space-y-6 royal-shadow hover:royal-shadow-lg transition-all duration-500 group-hover:scale-105">
                <div className="relative">
                  <div className="flex items-center justify-center w-20 h-20 rounded-3xl royal-gradient mx-auto royal-shadow">
                    <Wand2 className="h-10 w-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-6 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                    2
                  </div>
                </div>
                <h4 className="text-2xl font-bold text-foreground">Choose Your Royal Style</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Select from our curated collection of design themes - from modern elegance to vintage royalty, each crafted to match your refined vision.
                </p>
              </div>
            </div>

            <div className="relative group">
              <div className="glass-effect rounded-3xl p-8 text-center space-y-6 royal-shadow hover:royal-shadow-lg transition-all duration-500 group-hover:scale-105">
                <div className="relative">
                  <div className="flex items-center justify-center w-20 h-20 rounded-3xl royal-gradient mx-auto royal-shadow">
                    <Download className="h-10 w-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-6 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                    3
                  </div>
                </div>
                <h4 className="text-2xl font-bold text-foreground">Download & Admire</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Receive your AI-transformed masterpiece instantly. Download high-quality images to share your elegant transformation or use as refined inspiration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Styles Showcase */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Design Themes</h3>
            <p className="text-muted-foreground text-lg">
              Choose from our carefully curated collection of interior design themes
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              "Modern", "Tropical", "Vintage", "Industrial",
              "Coastal", "Professional", "Neoclassic", "Tribal"
            ].map((theme) => (
              <div key={theme} className="p-4 border rounded-lg text-center hover:border-primary/50 transition-colors">
                <Sparkles className="h-6 w-6 mx-auto mb-2 text-primary" />
                <span className="font-medium">{theme}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary/5 py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h3 className="text-3xl font-bold">Ready to Transform Your Space?</h3>
            <p className="text-muted-foreground text-lg">
              
            </p>
            <SignInButton size="lg" />
            <p className="text-sm text-muted-foreground">
              Sign in with Google to start designing
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
