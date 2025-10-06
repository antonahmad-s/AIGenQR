import { PricingCard } from "../pricing-card";

export default function PricingCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <PricingCard
        name="Pro"
        price="$29"
        description="Perfect for professionals"
        features={[
          "Unlimited QR codes",
          "Advanced analytics",
          "AI art generation",
          "Custom branding",
          "Priority support"
        ]}
        isPopular={true}
        onSelect={() => console.log("Pro plan selected")}
      />
    </div>
  );
}
