import PetTypeSelector from "../PetTypeSelector";
import { useState } from "react";

export default function PetTypeSelectorExample() {
  const [selectedType, setSelectedType] = useState<"dog" | "cat" | "horse">("dog");

  return (
    <PetTypeSelector
      selectedType={selectedType}
      onTypeChange={setSelectedType}
    />
  );
}
