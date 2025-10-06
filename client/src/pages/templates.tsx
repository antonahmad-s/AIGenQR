import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";

export default function Templates() {
  const templates = [
    { id: 1, name: "Business Card", category: "Business", scans: "2.3k" },
    { id: 2, name: "Product Label", category: "Retail", scans: "5.1k" },
    { id: 3, name: "Event Ticket", category: "Events", scans: "8.7k" },
    { id: 4, name: "Restaurant Menu", category: "Food", scans: "3.2k" },
    { id: 5, name: "Social Media", category: "Marketing", scans: "12.5k" },
    { id: 6, name: "WiFi Access", category: "Utility", scans: "6.8k" },
    { id: 7, name: "App Download", category: "Tech", scans: "9.2k" },
    { id: 8, name: "Contact Info", category: "Personal", scans: "4.1k" },
  ];

  const categories = ["All", "Business", "Retail", "Events", "Food", "Marketing", "Utility"];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">QR Templates</h1>
            <p className="text-muted-foreground">
              Start with professionally designed templates
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search templates..."
                className="pl-10"
                data-testid="input-search-templates"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant="outline"
                  onClick={() => console.log(`Filter: ${category}`)}
                  data-testid={`button-filter-${category.toLowerCase()}`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {templates.map((template) => (
              <Card 
                key={template.id} 
                className="overflow-hidden hover-elevate transition-all cursor-pointer"
                onClick={() => console.log(`Template ${template.name} selected`)}
                data-testid={`card-template-${template.id}`}
              >
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <div className="h-32 w-32 bg-foreground/10 rounded-lg" />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold">{template.name}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {template.scans}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {template.category}
                  </p>
                  <Button 
                    size="sm" 
                    className="w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      console.log(`Use template ${template.name}`);
                    }}
                    data-testid={`button-use-template-${template.id}`}
                  >
                    Use Template
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
