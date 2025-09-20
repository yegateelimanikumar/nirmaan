"use client";

import { useSession } from "@/lib/auth-client";
import { UserProfile } from "@/components/auth/user-profile";
import { SignInDialog } from "@/components/auth/sign-in-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Lock, Upload, Image as ImageIcon, Wand2, Download, Coins, Loader2, Crown, Gem, Sparkles } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const ROOM_TYPES = [
  "Grand Living Room",
  "Royal Bedroom",
  "Gourmet Kitchen",
  "Luxurious Bathroom",
  "Formal Dining Room",
  "Executive Office",
  "Elegant Study",
  "Walk-in Closet",
  "Home Theater",
  "Wine Cellar"
];

const DESIGN_THEMES = [
  "Royal Victorian",
  "Modern Elegance",
  "French Baroque",
  "Art Deco Luxury",
  "Scandinavian Minimalism",
  "Italian Renaissance",
  "Contemporary Chic",
  "Classic Traditional",
  "Bohemian Luxury",
  "Industrial Sophistication"
];

export default function DashboardPage() {
  const { data: session, isPending } = useSession();
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [roomType, setRoomType] = useState<string>("Grand Living Room");
  const [designTheme, setDesignTheme] = useState<string>("Royal Victorian");
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [credits, setCredits] = useState<number>(0);
  const [loadingCredits, setLoadingCredits] = useState(true);
  const [showSignInDialog, setShowSignInDialog] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch user credits when component mounts and session is available
  useEffect(() => {
    const fetchCredits = async () => {
      if (!session) {
        setLoadingCredits(false);
        return;
      }

      try {
        const response = await fetch('/api/credits');
        if (response.ok) {
          const data = await response.json();
          setCredits(data.credits);
        } else {
          console.error('Failed to fetch credits');
        }
      } catch (error) {
        console.error('Error fetching credits:', error);
      } finally {
        setLoadingCredits(false);
      }
    };

    fetchCredits();
  }, [session]);

  if (isPending || loadingCredits) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-8">
            <Lock className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h1 className="text-2xl font-bold mb-2">Protected Page</h1>
            <p className="text-muted-foreground mb-6">
              You need to sign in to access the design studio
            </p>
          </div>
          <UserProfile />
        </div>
      </div>
    );
  }

  const handleImageUpload = (file: File) => {
    if (!session) {
      setShowSignInDialog(true);
      return;
    }
    setSelectedImage(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const handleUploadClick = () => {
    if (!session) {
      setShowSignInDialog(true);
      return;
    }
    fileInputRef.current?.click();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type.startsWith('image/')) {
      handleImageUpload(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleImageUpload(e.target.files[0]);
    }
  };

  const handleGenerate = async () => {
    if (!selectedImage || !roomType || !designTheme || credits <= 0) return;

    setIsGenerating(true);
    setProgress(0);
    setGeneratedImage(null);

    // Progress simulation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 1000);

    try {
      // Create form data for the fal.ai API call
      const formData = new FormData();
      formData.append("image", selectedImage);
      formData.append("designStyle", designTheme);
      formData.append("designType", roomType);

      // Call the fal.ai image-edit API
      const response = await fetch("/api/image-edit", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Generation failed");
      }

      const result = await response.json();

      if (result.success && result.image) {
        setGeneratedImage(result.image);
        setProgress(100);

        // Update credits if provided in response
        if (typeof result.creditsRemaining === 'number') {
          setCredits(result.creditsRemaining);
        }
      } else {
        throw new Error("No image received from API");
      }
    } catch (error) {
      console.error('Generation failed:', error);
      // Show error to user
      alert(`Generation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsGenerating(false);
      clearInterval(progressInterval);
    }
  };

  const canGenerate = selectedImage && roomType && designTheme && credits > 0 && !isGenerating;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container mx-auto p-4 md:p-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 md:mb-12 gap-4">
          <div className="space-y-2 w-full md:w-auto">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
              <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-2xl royal-gradient royal-shadow">
                <Crown className="h-5 w-5 md:h-6 md:w-6 text-white" />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold royal-text-gradient text-center sm:text-left">Royal Design Studio</h1>
            </div>
            <p className="text-muted-foreground text-base md:text-lg text-center sm:text-left">Transform your space with the elegance of AI</p>
          </div>
          <div className="glass-effect rounded-2xl px-4 py-2 md:px-6 md:py-3 royal-shadow w-full md:w-auto">
            <Badge variant="secondary" className="flex items-center justify-center gap-2 text-base md:text-lg px-3 py-2 md:px-4 md:py-2 w-full md:w-auto">
              <Gem className="h-4 w-4 md:h-5 md:w-5 text-primary" />
              {credits} Royal Credits
            </Badge>
          </div>
        </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 md:gap-8 lg:gap-12">
        {/* Input Section */}
        <div className="space-y-6 md:space-y-8">
          {/* Image Upload */}
          <Card className="glass-effect royal-shadow hover:royal-shadow-lg transition-all duration-300 border-0">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl royal-gradient royal-shadow">
                  <Upload className="h-5 w-5 text-white" />
                </div>
                Upload Your Royal Chamber
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div
                className="border-2 border-dashed border-primary/20 rounded-2xl p-8 md:p-12 text-center hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 cursor-pointer royal-border mobile-touch-target"
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onClick={handleUploadClick}
              >
                {previewUrl ? (
                  <div className="space-y-6">
                    <div className="relative inline-block">
                      <img
                        src={previewUrl}
                        alt="Preview"
                        className="max-h-64 mx-auto rounded-2xl object-cover royal-shadow"
                      />
                      <div className="absolute -top-3 -right-3 w-8 h-8 royal-gradient rounded-full flex items-center justify-center royal-shadow">
                        <Sparkles className="h-4 w-4 text-white" />
                      </div>
                    </div>
                    <p className="text-muted-foreground font-medium">
                      ✨ Click to upload a different royal chamber
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="relative">
                      <div className="w-20 h-20 mx-auto rounded-2xl royal-gradient flex items-center justify-center royal-shadow">
                        <ImageIcon className="h-10 w-10 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-6 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <Crown className="h-3 w-3 text-white" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="font-semibold text-lg">Drop your royal chamber here</p>
                      <p className="text-muted-foreground">
                        or click to browse your elegant spaces
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Supports JPG, PNG, WebP • Max 10MB
                      </p>
                    </div>
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>
            </CardContent>
          </Card>

          {/* Room Type Selection */}
          <Card className="glass-effect royal-shadow hover:royal-shadow-lg transition-all duration-300 border-0">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl royal-gradient royal-shadow">
                  <Crown className="h-5 w-5 text-white" />
                </div>
                Chamber Type
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={roomType} onValueChange={setRoomType}>
                <SelectTrigger className="h-12 rounded-xl border-2 border-primary/20 hover:border-primary/40 transition-colors royal-border">
                  <SelectValue placeholder="Select your royal chamber" />
                </SelectTrigger>
                <SelectContent className="glass-effect border-primary/20">
                  {ROOM_TYPES.map((type) => (
                    <SelectItem key={type} value={type} className="hover:bg-primary/10 rounded-lg">
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Design Theme Selection */}
          <Card className="glass-effect royal-shadow hover:royal-shadow-lg transition-all duration-300 border-0">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl royal-gradient royal-shadow">
                  <Gem className="h-5 w-5 text-white" />
                </div>
                Royal Style
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={designTheme} onValueChange={setDesignTheme}>
                <SelectTrigger className="h-12 rounded-xl border-2 border-primary/20 hover:border-primary/40 transition-colors royal-border">
                  <SelectValue placeholder="Choose your royal aesthetic" />
                </SelectTrigger>
                <SelectContent className="glass-effect border-primary/20">
                  {DESIGN_THEMES.map((theme) => (
                    <SelectItem key={theme} value={theme} className="hover:bg-primary/10 rounded-lg">
                      {theme}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Generate Button */}
          <div className="space-y-4">
            <Button
              onClick={handleGenerate}
              disabled={!canGenerate}
              className="w-full h-12 md:h-14 text-base md:text-lg royal-gradient hover:scale-105 transition-all duration-300 royal-shadow-lg mobile-touch-target"
              size="lg"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-5 w-5 mr-3 animate-spin" />
                  Creating Royal Magic...
                </>
              ) : credits <= 0 ? (
                <>
                  <Coins className="h-5 w-5 mr-3" />
                  No Royal Credits Available
                </>
              ) : (
                <>
                  <Wand2 className="h-5 w-5 mr-3" />
                  Transform with Royal Magic (1 credit)
                </>
              )}
            </Button>

            {credits <= 0 && !isGenerating && (
              <div className="glass-effect rounded-xl p-4 text-center royal-shadow">
                <p className="text-muted-foreground">
                  You need royal credits to generate designs. Credits will be available for purchase soon.
                </p>
              </div>
            )}

          {isGenerating && (
            <div className="glass-effect rounded-xl p-6 space-y-4 royal-shadow">
              <div className="space-y-3">
                <Progress value={progress} className="h-3 rounded-full" />
                <div className="flex items-center justify-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary animate-pulse" />
                  <p className="text-center text-muted-foreground font-medium">
                    Royal AI is transforming your {roomType.toLowerCase()} with {designTheme.toLowerCase()} elegance...
                  </p>
                  <Sparkles className="h-4 w-4 text-primary animate-pulse" />
                </div>
              </div>
            </div>
          )}
          </div>
        </div>

        {/* Result Section */}
        <div className="space-y-6 md:space-y-8">
          <Card className="glass-effect royal-shadow hover:royal-shadow-lg transition-all duration-300 border-0">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl royal-gradient royal-shadow">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                Your Royal Transformation
              </CardTitle>
            </CardHeader>
            <CardContent>
              {generatedImage ? (
                <div className="space-y-6">
                  <div className="relative">
                    <img
                      src={generatedImage}
                      alt="Royal transformation"
                      className="w-full rounded-2xl object-cover royal-shadow-lg"
                    />
                    <div className="absolute -top-3 -right-3 w-10 h-10 royal-gradient rounded-full flex items-center justify-center royal-shadow">
                      <Crown className="h-5 w-5 text-white" />
                    </div>
                  </div>
                  <Button
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = generatedImage;
                      link.download = `royal-design-${Date.now()}.jpg`;
                      link.click();
                    }}
                    className="w-full h-12 royal-gradient hover:scale-105 transition-all duration-300 royal-shadow"
                    variant="outline"
                  >
                    <Download className="h-5 w-5 mr-3" />
                    Download Royal Masterpiece
                  </Button>
                </div>
              ) : (
                <div className="aspect-square bg-gradient-to-br from-muted/50 to-muted/30 rounded-2xl flex items-center justify-center royal-border">
                  <div className="text-center space-y-4">
                    <div className="relative">
                      <div className="w-16 h-16 mx-auto rounded-2xl royal-gradient opacity-50 flex items-center justify-center">
                        <ImageIcon className="h-8 w-8 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary/50 rounded-full flex items-center justify-center">
                        <Crown className="h-3 w-3 text-white" />
                      </div>
                    </div>
                    <p className="text-muted-foreground font-medium">
                      Your royal transformation will appear here
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Upload an image and select your royal style to begin
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <SignInDialog
        open={showSignInDialog}
        onOpenChange={setShowSignInDialog}
      />
      </div>
    </div>
  );
}
