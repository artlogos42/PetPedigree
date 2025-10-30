import FamilyTreeCanvas from "../FamilyTreeCanvas";

export default function FamilyTreeCanvasExample() {
  return (
    <FamilyTreeCanvas
      petName="ФРАНКЛИН"
      petRegistration="RKF 4873566"
      petImage={null}
      father={{
        name: "БЕБАН-ДО АЗЗАРО ЛОРИС",
        registrationNumber: "РКФ 3897914"
      }}
      mother={{
        name: "АНГЕЛЫ ЧАРЛИ АЙВОРИ",
        registrationNumber: "RKF 4321501"
      }}
      paternalGrandfather={{
        name: "GOLD LINE'S COME ON LOVER BOY",
        registrationNumber: "PKФ 1776221"
      }}
      paternalGrandmother={{
        name: "ВАЛСИ ВИВЬЕН ВЕСТВУД",
        registrationNumber: "РКФ 3489102"
      }}
      maternalGrandfather={{
        name: "FONTEPOSCA'S YOU ARE MY SANSHINE",
        registrationNumber: "РКФ 4109532"
      }}
      maternalGrandmother={{
        name: "ПРАЙД ОФ ГОД'С ЛИЛУ",
        registrationNumber: "РКФ 3768038"
      }}
    />
  );
}
