import { Dog, Cat, Rabbit } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PetTypeSelectorProps {
  selectedType: "dog" | "cat" | "horse";
  onTypeChange: (type: "dog" | "cat" | "horse") => void;
}

export default function PetTypeSelector({ selectedType, onTypeChange }: PetTypeSelectorProps) {
  return (
    <div className="flex gap-2 justify-center" data-testid="selector-pet-type">
      <Button
        variant={selectedType === "dog" ? "default" : "outline"}
        onClick={() => onTypeChange("dog")}
        data-testid="button-type-dog"
        className="flex items-center gap-2"
      >
        <Dog className="w-5 h-5" />
        Dog
      </Button>
      <Button
        variant={selectedType === "cat" ? "default" : "outline"}
        onClick={() => onTypeChange("cat")}
        data-testid="button-type-cat"
        className="flex items-center gap-2"
      >
        <Cat className="w-5 h-5" />
        Cat
      </Button>
      <Button
        variant={selectedType === "horse" ? "default" : "outline"}
        onClick={() => onTypeChange("horse")}
        data-testid="button-type-horse"
        className="flex items-center gap-2"
      >
        <Rabbit className="w-5 h-5" />
        Rabbit
      </Button>
    </div>
  );
}
