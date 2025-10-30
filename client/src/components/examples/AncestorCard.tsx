import AncestorCard from "../AncestorCard";
import { useState } from "react";

export default function AncestorCardExample() {
  const [name, setName] = useState("БЕБАН-ДО АЗЗАРО ЛОРИС");
  const [registrationNumber, setRegistrationNumber] = useState("РКФ 3897914");

  return (
    <AncestorCard
      title="Father"
      name={name}
      setName={setName}
      registrationNumber={registrationNumber}
      setRegistrationNumber={setRegistrationNumber}
      testIdPrefix="father"
    />
  );
}
