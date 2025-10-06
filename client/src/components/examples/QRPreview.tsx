import { QRPreview } from "../qr-preview";

export default function QRPreviewExample() {
  return (
    <div className="p-8 max-w-md">
      <QRPreview content="https://example.com" />
    </div>
  );
}
