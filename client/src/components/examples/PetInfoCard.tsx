import PetInfoCard from "../PetInfoCard";
import { useState } from "react";

export default function PetInfoCardExample() {
  const [petName, setPetName] = useState("Franklin");
  const [registrationNumber, setRegistrationNumber] = useState("RKF 4873566");
  const [petImage, setPetImage] = useState<string | null>(null);

  return (
    <PetInfoCard
      petName={petName}
      setPetName={setPetName}
      registrationNumber={registrationNumber}
      setRegistrationNumber={setRegistrationNumber}
      petImage={petImage}
      setPetImage={setPetImage}
    />
  );
}
