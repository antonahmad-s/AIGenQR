import { Sparkles } from "lucide-react";
import { FeatureCard } from "../feature-card";

export default function FeatureCardExample() {
  return (
    <div className="p-8">
      <FeatureCard
        icon={Sparkles}
        title="AI-Powered Design"
        description="Generate artistic QR codes using advanced AI algorithms and multiple style presets"
      />
    </div>
  );
}
