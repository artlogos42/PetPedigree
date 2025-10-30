import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Upload } from "lucide-react";
import { useState } from "react";

interface PetInfoCardProps {
  petName: string;
  setPetName: (name: string) => void;
  registrationNumber: string;
  setRegistrationNumber: (number: string) => void;
  petImage: string | null;
  setPetImage: (image: string | null) => void;
}

export default function PetInfoCard({
  petName,
  setPetName,
  registrationNumber,
  setRegistrationNumber,
  petImage,
  setPetImage,
}: PetInfoCardProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleImageUpload = (file: File) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPetImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleImageUpload(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <Card data-testid="card-pet-info">
      <CardHeader>
        <CardTitle className="text-xl">Pet Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="pet-name" className="text-sm font-medium uppercase tracking-wide">
            Pet Name
          </Label>
          <Input
            id="pet-name"
            data-testid="input-pet-name"
            placeholder="Enter your pet's name"
            value={petName}
            onChange={(e) => setPetName(e.target.value)}
            className="h-12"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="registration-number" className="text-sm font-medium uppercase tracking-wide">
            Registration Number
          </Label>
          <Input
            id="registration-number"
            data-testid="input-registration-number"
            placeholder="e.g., RKF 4873566"
            value={registrationNumber}
            onChange={(e) => setRegistrationNumber(e.target.value)}
            className="h-12"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-sm font-medium uppercase tracking-wide">Pet Photo</Label>
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`min-h-64 border-2 border-dashed rounded-md flex items-center justify-center relative transition-colors ${
              isDragging ? "border-primary bg-primary/5" : "border-border"
            }`}
            data-testid="dropzone-pet-photo"
          >
            {petImage ? (
              <div className="relative w-full h-full p-4">
                <img
                  src={petImage}
                  alt="Pet"
                  className="w-full h-full object-contain rounded-md"
                  data-testid="img-pet-preview"
                />
                <button
                  onClick={() => setPetImage(null)}
                  data-testid="button-remove-photo"
                  className="absolute top-6 right-6 bg-destructive text-destructive-foreground px-3 py-1 rounded-md text-sm hover-elevate active-elevate-2"
                >
                  Remove
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center gap-2 cursor-pointer p-8">
                <Upload className="w-12 h-12 text-muted-foreground" />
                <span className="text-sm text-muted-foreground text-center">
                  Drop an image here or click to browse
                </span>
                <span className="text-xs text-muted-foreground">JPG, PNG (max 2MB)</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleImageUpload(file);
                  }}
                  className="hidden"
                  data-testid="input-file-photo"
                />
              </label>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
