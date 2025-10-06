import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { Card } from "./ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Upload, Square, Circle, Heart, Hexagon } from "lucide-react";
import { Button } from "./ui/button";

export function CustomizationPanel() {
  const [foregroundColor, setForegroundColor] = useState("#000000");
  const [backgroundColor, setBackgroundColor] = useState("#FFFFFF");
  const [shape, setShape] = useState("square");

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': [] },
    maxFiles: 1,
    onDrop: (acceptedFiles) => {
      console.log("Logo uploaded:", acceptedFiles);
    }
  });

  const shapes = [
    { value: "square", icon: Square, label: "Square" },
    { value: "circle", icon: Circle, label: "Circle" },
    { value: "heart", icon: Heart, label: "Heart" },
    { value: "hexagon", icon: Hexagon, label: "Hexagon" },
  ];

  return (
    <Card className="p-6 space-y-6">
      <h3 className="text-2xl font-semibold">Customization</h3>
      
      <div>
        <Label>Upload Logo</Label>
        <div
          {...getRootProps()}
          className={`mt-2 border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all hover-elevate ${
            isDragActive ? "border-primary bg-primary/5" : "border-border"
          }`}
          data-testid="dropzone-logo"
        >
          <input {...getInputProps()} />
          <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            {isDragActive ? "Drop your logo here" : "Drag & drop logo, or click to select"}
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="fg-color">Foreground Color</Label>
          <div className="flex gap-2 mt-2">
            <Input
              id="fg-color"
              type="color"
              value={foregroundColor}
              onChange={(e) => setForegroundColor(e.target.value)}
              className="w-16 h-12 p-1 cursor-pointer"
              data-testid="input-fg-color"
            />
            <Input
              type="text"
              value={foregroundColor}
              onChange={(e) => setForegroundColor(e.target.value)}
              className="flex-1"
              data-testid="input-fg-color-hex"
            />
          </div>
        </div>
        
        <div>
          <Label htmlFor="bg-color">Background Color</Label>
          <div className="flex gap-2 mt-2">
            <Input
              id="bg-color"
              type="color"
              value={backgroundColor}
              onChange={(e) => setBackgroundColor(e.target.value)}
              className="w-16 h-12 p-1 cursor-pointer"
              data-testid="input-bg-color"
            />
            <Input
              type="text"
              value={backgroundColor}
              onChange={(e) => setBackgroundColor(e.target.value)}
              className="flex-1"
              data-testid="input-bg-color-hex"
            />
          </div>
        </div>
      </div>
      
      <div>
        <Label>QR Shape</Label>
        <div className="grid grid-cols-4 gap-2 mt-2">
          {shapes.map(({ value, icon: Icon, label }) => (
            <Button
              key={value}
              variant={shape === value ? "default" : "outline"}
              onClick={() => setShape(value)}
              className="flex-col h-auto py-3 gap-2"
              data-testid={`button-shape-${value}`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs">{label}</span>
            </Button>
          ))}
        </div>
      </div>
      
      <div>
        <Label htmlFor="frame-style">Frame Style</Label>
        <Select defaultValue="none">
          <SelectTrigger id="frame-style" className="mt-2" data-testid="select-frame">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">No Frame</SelectItem>
            <SelectItem value="rounded">Rounded</SelectItem>
            <SelectItem value="sharp">Sharp</SelectItem>
            <SelectItem value="decorative">Decorative</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </Card>
  );
}
