import { useState } from "react";
import { Card } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Link, FileText, Wifi, User, Sparkles } from "lucide-react";

export function QRGeneratorPanel() {
  const [inputType, setInputType] = useState("url");
  const [content, setContent] = useState("");
  const [aiPrompt, setAiPrompt] = useState("");

  const handleGenerate = () => {
    console.log("Generate QR code with:", { inputType, content, aiPrompt });
  };

  return (
    <Card className="p-6">
      <h3 className="text-2xl font-semibold mb-6">Generate QR Code</h3>
      
      <Tabs value={inputType} onValueChange={setInputType} className="mb-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="url" data-testid="tab-url">
            <Link className="h-4 w-4 mr-2" />
            URL
          </TabsTrigger>
          <TabsTrigger value="text" data-testid="tab-text">
            <FileText className="h-4 w-4 mr-2" />
            Text
          </TabsTrigger>
          <TabsTrigger value="wifi" data-testid="tab-wifi">
            <Wifi className="h-4 w-4 mr-2" />
            WiFi
          </TabsTrigger>
          <TabsTrigger value="vcard" data-testid="tab-vcard">
            <User className="h-4 w-4 mr-2" />
            vCard
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="url" className="space-y-4">
          <div>
            <Label htmlFor="url-input">Enter URL</Label>
            <Input
              id="url-input"
              type="url"
              placeholder="https://example.com"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              data-testid="input-url"
            />
          </div>
        </TabsContent>
        
        <TabsContent value="text" className="space-y-4">
          <div>
            <Label htmlFor="text-input">Enter Text</Label>
            <Textarea
              id="text-input"
              placeholder="Enter your text here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              data-testid="input-text"
            />
          </div>
        </TabsContent>
        
        <TabsContent value="wifi" className="space-y-4">
          <div>
            <Label htmlFor="wifi-ssid">Network Name (SSID)</Label>
            <Input
              id="wifi-ssid"
              placeholder="My WiFi Network"
              data-testid="input-wifi-ssid"
            />
          </div>
          <div>
            <Label htmlFor="wifi-password">Password</Label>
            <Input
              id="wifi-password"
              type="password"
              placeholder="Enter password"
              data-testid="input-wifi-password"
            />
          </div>
          <div>
            <Label htmlFor="wifi-encryption">Encryption</Label>
            <Select defaultValue="WPA">
              <SelectTrigger id="wifi-encryption" data-testid="select-wifi-encryption">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="WPA">WPA/WPA2</SelectItem>
                <SelectItem value="WEP">WEP</SelectItem>
                <SelectItem value="nopass">None</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </TabsContent>
        
        <TabsContent value="vcard" className="space-y-4">
          <div>
            <Label htmlFor="vcard-name">Full Name</Label>
            <Input
              id="vcard-name"
              placeholder="John Doe"
              data-testid="input-vcard-name"
            />
          </div>
          <div>
            <Label htmlFor="vcard-email">Email</Label>
            <Input
              id="vcard-email"
              type="email"
              placeholder="john@example.com"
              data-testid="input-vcard-email"
            />
          </div>
          <div>
            <Label htmlFor="vcard-phone">Phone</Label>
            <Input
              id="vcard-phone"
              type="tel"
              placeholder="+1234567890"
              data-testid="input-vcard-phone"
            />
          </div>
        </TabsContent>
      </Tabs>
      
      <div className="space-y-4 mb-6">
        <div>
          <Label htmlFor="ai-prompt" className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            AI Art Prompt (Optional)
          </Label>
          <Textarea
            id="ai-prompt"
            placeholder="Describe the artistic style you want... (e.g., watercolor flowers, cyberpunk neon, minimal geometric)"
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            className="mt-2"
            data-testid="input-ai-prompt"
          />
        </div>
      </div>
      
      <Button 
        onClick={handleGenerate} 
        className="w-full gap-2" 
        size="lg"
        data-testid="button-generate-qr"
      >
        <Sparkles className="h-5 w-5" />
        Generate QR Code
      </Button>
    </Card>
  );
}
