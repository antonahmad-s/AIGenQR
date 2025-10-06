import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import heroImage from "@assets/generated_images/Hero_background_QR_holographic_ccd83697.png";

export function HeroSection() {
  const handleGetStarted = () => {
    console.log("Get Started clicked");
  };

  const handleWatchDemo = () => {
    console.log("Watch Demo clicked");
  };

  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="AI-powered QR codes"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6">
          <Sparkles className="h-4 w-4" />
          <span className="text-sm font-medium">AI-Powered QR Generation</span>
        </div>
        
        <h1 className="text-6xl font-bold tracking-tight mb-6">
          Create Stunning QR Codes
          <br />
          <span className="text-primary-foreground">with AI Magic</span>
        </h1>
        
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Transform ordinary QR codes into artistic masterpieces. Advanced customization, 
          real-time analytics, and AI-powered design — all in one platform.
        </p>
        
        <div className="flex gap-4 justify-center flex-wrap">
          <Button
            size="lg"
            onClick={handleGetStarted}
            className="gap-2"
            data-testid="button-get-started"
          >
            Get Started Free
            <ArrowRight className="h-5 w-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={handleWatchDemo}
            className="bg-white/20 backdrop-blur-md border-white/40 text-white hover:bg-white/30"
            data-testid="button-watch-demo"
          >
            Watch Demo
          </Button>
        </div>
      </div>
    </section>
  );
}
