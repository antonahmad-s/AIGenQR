import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { QRGeneratorPanel } from "@/components/qr-generator-panel";
import { QRPreview } from "@/components/qr-preview";
import { CustomizationPanel } from "@/components/customization-panel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings, Sparkles } from "lucide-react";

export default function Generator() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">QR Code Generator</h1>
            <p className="text-muted-foreground">
              Create and customize your QR code with AI-powered design
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <QRGeneratorPanel />
              
              <Tabs defaultValue="customize" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="customize">
                    <Settings className="h-4 w-4 mr-2" />
                    Customize
                  </TabsTrigger>
                  <TabsTrigger value="ai-styles">
                    <Sparkles className="h-4 w-4 mr-2" />
                    AI Styles
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="customize" className="mt-6">
                  <CustomizationPanel />
                </TabsContent>
                <TabsContent value="ai-styles" className="mt-6">
                  <div className="p-6 border rounded-lg">
                    <h3 className="text-xl font-semibold mb-4">AI Style Presets</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {["Watercolor", "Geometric", "Cyberpunk", "Minimalist", "Vintage", "Abstract"].map((style) => (
                        <button
                          key={style}
                          onClick={() => console.log(`${style} style selected`)}
                          className="p-4 border rounded-lg hover-elevate active-elevate-2 transition-all text-center"
                          data-testid={`button-style-${style.toLowerCase()}`}
                        >
                          <div className="h-24 bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg mb-2" />
                          <span className="text-sm font-medium">{style}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
            
            <div className="lg:col-span-1">
              <QRPreview />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
