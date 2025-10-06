import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PricingCard } from "@/components/pricing-card";
import { Button } from "@/components/ui/button";

export default function Pricing() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      description: "Perfect for trying out",
      features: [
        "5 QR codes per month",
        "Basic customization",
        "Standard analytics",
        "PNG export only",
        "Community support"
      ]
    },
    {
      name: "Pro",
      price: "$29",
      description: "Perfect for professionals",
      features: [
        "Unlimited QR codes",
        "Advanced customization",
        "AI art generation",
        "All export formats",
        "Advanced analytics",
        "Custom branding",
        "Priority support"
      ],
      isPopular: true
    },
    {
      name: "Enterprise",
      price: "$99",
      description: "For teams and businesses",
      features: [
        "Everything in Pro",
        "Team collaboration",
        "API access",
        "White-label solution",
        "Dedicated support",
        "Custom integrations",
        "SLA guarantee"
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-background">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that fits your needs. Upgrade or downgrade anytime.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <PricingCard
                key={plan.name}
                {...plan}
                onSelect={() => console.log(`${plan.name} plan selected`)}
              />
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold mb-4">Need a custom solution?</h3>
            <p className="text-muted-foreground mb-6">
              Contact us for enterprise pricing and custom features
            </p>
            <Button size="lg" data-testid="button-contact-sales">
              Contact Sales
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
