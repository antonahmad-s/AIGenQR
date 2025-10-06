import { QrCode, Github, Twitter, Linkedin } from "lucide-react";
import { Link } from "wouter";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export function Footer() {
  const handleSubscribe = () => {
    console.log("Newsletter subscription");
  };

  return (
    <footer className="border-t bg-card">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-xl mb-4">
              <QrCode className="h-6 w-6 text-primary" />
              <span>QR AI</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Create stunning AI-powered QR codes with advanced customization and analytics.
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/generator" className="text-muted-foreground hover:text-foreground cursor-pointer">Generator</Link></li>
              <li><Link href="/analytics" className="text-muted-foreground hover:text-foreground cursor-pointer">Analytics</Link></li>
              <li><Link href="/templates" className="text-muted-foreground hover:text-foreground cursor-pointer">Templates</Link></li>
              <li><Link href="/pricing" className="text-muted-foreground hover:text-foreground cursor-pointer">Pricing</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-foreground">About</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Blog</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Careers</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Get the latest updates and tips
            </p>
            <div className="flex gap-2">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1"
                data-testid="input-newsletter"
              />
              <Button onClick={handleSubscribe} data-testid="button-subscribe">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© 2025 QR AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
