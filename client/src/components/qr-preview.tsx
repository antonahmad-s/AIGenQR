import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Download, Share2, Copy } from "lucide-react";

interface QRPreviewProps {
  content?: string;
  color?: string;
  bgColor?: string;
}

export function QRPreview({ 
  content = "https://example.com", 
  color = "#000000",
  bgColor = "#FFFFFF"
}: QRPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [scanLinePosition, setScanLinePosition] = useState(0);

  useEffect(() => {
    if (canvasRef.current) {
      QRCode.toCanvas(canvasRef.current, content, {
        width: 300,
        margin: 2,
        color: {
          dark: color,
          light: bgColor
        }
      });
    }
  }, [content, color, bgColor]);

  useEffect(() => {
    const interval = setInterval(() => {
      setScanLinePosition((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  const handleDownload = () => {
    console.log("Download QR code");
  };

  const handleShare = () => {
    console.log("Share QR code");
  };

  const handleCopy = () => {
    console.log("Copy QR code");
  };

  return (
    <Card className="p-6 sticky top-4">
      <h3 className="text-2xl font-semibold mb-6">Live Preview</h3>
      
      <div className="relative aspect-square rounded-2xl border-4 border-dashed border-border mb-6 overflow-hidden bg-muted/30 flex items-center justify-center">
        <canvas ref={canvasRef} className="max-w-full max-h-full" />
        <div 
          className="absolute left-0 right-0 h-1 bg-primary/50"
          style={{ top: `${scanLinePosition}%` }}
        />
      </div>
      
      <div className="grid grid-cols-3 gap-2">
        <Button 
          variant="outline" 
          onClick={handleDownload}
          className="gap-2"
          data-testid="button-download-qr"
        >
          <Download className="h-4 w-4" />
          Download
        </Button>
        <Button 
          variant="outline" 
          onClick={handleShare}
          className="gap-2"
          data-testid="button-share-qr"
        >
          <Share2 className="h-4 w-4" />
          Share
        </Button>
        <Button 
          variant="outline" 
          onClick={handleCopy}
          className="gap-2"
          data-testid="button-copy-qr"
        >
          <Copy className="h-4 w-4" />
          Copy
        </Button>
      </div>
    </Card>
  );
}
