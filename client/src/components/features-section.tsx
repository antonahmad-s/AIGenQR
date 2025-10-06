import { Sparkles, Palette, BarChart3, Download, Shield, Zap } from "lucide-react";
import { FeatureCard } from "./feature-card";

export function FeaturesSection() {
  const features = [
    {
      icon: Sparkles,
      title: "AI-Powered Design",
      description: "Generate artistic QR codes using advanced AI algorithms and multiple style presets"
    },
    {
      icon: Palette,
      title: "Full Customization",
      description: "Custom colors, shapes, logos, and frames. Make your QR code uniquely yours"
    },
    {
      icon: BarChart3,
      title: "Smart Analytics",
      description: "Track scans in real-time with device, location, and performance insights"
    },
    {
      icon: Download,
      title: "Multiple Formats",
      description: "Export in PNG, SVG, or PDF. Perfect for print and digital use"
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Enterprise-grade security with data encryption and privacy protection"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Generate and customize QR codes instantly with real-time preview"
    }
  ];

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to create, customize, and track professional QR codes
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
