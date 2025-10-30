import { useState } from "react";
import PetInfoCard from "@/components/PetInfoCard";
import AncestorCard from "@/components/AncestorCard";
import FamilyTreeCanvas from "@/components/FamilyTreeCanvas";
import PetTypeSelector from "@/components/PetTypeSelector";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const { toast } = useToast();
  const [petType, setPetType] = useState<"dog" | "cat" | "horse">("dog");
  const [petName, setPetName] = useState("");
  const [petRegistration, setPetRegistration] = useState("");
  const [petImage, setPetImage] = useState<string | null>(null);

  const [fatherName, setFatherName] = useState("");
  const [fatherReg, setFatherReg] = useState("");
  const [motherName, setMotherName] = useState("");
  const [motherReg, setMotherReg] = useState("");

  const [paternalGFName, setPaternalGFName] = useState("");
  const [paternalGFReg, setPaternalGFReg] = useState("");
  const [paternalGMName, setPaternalGMName] = useState("");
  const [paternalGMReg, setPaternalGMReg] = useState("");

  const [maternalGFName, setMaternalGFName] = useState("");
  const [maternalGFReg, setMaternalGFReg] = useState("");
  const [maternalGMName, setMaternalGMName] = useState("");
  const [maternalGMReg, setMaternalGMReg] = useState("");

  const handleDownload = () => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return;

    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${petName || "pet"}-family-tree.png`;
      link.click();
      URL.revokeObjectURL(url);
      
      toast({
        title: "Download Complete",
        description: "Your family tree has been downloaded successfully.",
      });
    });
  };

  const handleReset = () => {
    setPetName("");
    setPetRegistration("");
    setPetImage(null);
    setFatherName("");
    setFatherReg("");
    setMotherName("");
    setMotherReg("");
    setPaternalGFName("");
    setPaternalGFReg("");
    setPaternalGMName("");
    setPaternalGMReg("");
    setMaternalGFName("");
    setMaternalGFReg("");
    setMaternalGMName("");
    setMaternalGMReg("");
    
    toast({
      title: "Form Reset",
      description: "All fields have been cleared.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <h1 className="text-3xl font-semibold text-center">Pet Family Tree Generator</h1>
          <p className="text-center text-muted-foreground mt-2">
            Create beautiful pedigree charts for your beloved pets
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="mb-8">
          <PetTypeSelector selectedType={petType} onTypeChange={setPetType} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <PetInfoCard
              petName={petName}
              setPetName={setPetName}
              registrationNumber={petRegistration}
              setRegistrationNumber={setPetRegistration}
              petImage={petImage}
              setPetImage={setPetImage}
            />

            <div>
              <h2 className="text-xl font-semibold mb-4">Parents</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <AncestorCard
                  title="Father"
                  name={fatherName}
                  setName={setFatherName}
                  registrationNumber={fatherReg}
                  setRegistrationNumber={setFatherReg}
                  testIdPrefix="father"
                />
                <AncestorCard
                  title="Mother"
                  name={motherName}
                  setName={setMotherName}
                  registrationNumber={motherReg}
                  setRegistrationNumber={setMotherReg}
                  testIdPrefix="mother"
                />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-4">Grandparents</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                    Paternal Side
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AncestorCard
                      title="Grandfather"
                      name={paternalGFName}
                      setName={setPaternalGFName}
                      registrationNumber={paternalGFReg}
                      setRegistrationNumber={setPaternalGFReg}
                      testIdPrefix="paternal-grandfather"
                    />
                    <AncestorCard
                      title="Grandmother"
                      name={paternalGMName}
                      setName={setPaternalGMName}
                      registrationNumber={paternalGMReg}
                      setRegistrationNumber={setPaternalGMReg}
                      testIdPrefix="paternal-grandmother"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                    Maternal Side
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AncestorCard
                      title="Grandfather"
                      name={maternalGFName}
                      setName={setMaternalGFName}
                      registrationNumber={maternalGFReg}
                      setRegistrationNumber={setMaternalGFReg}
                      testIdPrefix="maternal-grandfather"
                    />
                    <AncestorCard
                      title="Grandmother"
                      name={maternalGMName}
                      setName={setMaternalGMName}
                      registrationNumber={maternalGMReg}
                      setRegistrationNumber={setMaternalGMReg}
                      testIdPrefix="maternal-grandmother"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-4">Preview</h2>
              <FamilyTreeCanvas
                petName={petName}
                petRegistration={petRegistration}
                petImage={petImage}
                father={{ name: fatherName, registrationNumber: fatherReg }}
                mother={{ name: motherName, registrationNumber: motherReg }}
                paternalGrandfather={{ name: paternalGFName, registrationNumber: paternalGFReg }}
                paternalGrandmother={{ name: paternalGMName, registrationNumber: paternalGMReg }}
                maternalGrandfather={{ name: maternalGFName, registrationNumber: maternalGFReg }}
                maternalGrandmother={{ name: maternalGMName, registrationNumber: maternalGMReg }}
              />
            </div>

            <div className="flex gap-4 justify-center">
              <Button
                onClick={handleDownload}
                data-testid="button-download"
                size="lg"
                className="flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download Family Tree
              </Button>
              <Button
                onClick={handleReset}
                data-testid="button-reset"
                variant="outline"
                size="lg"
              >
                Clear All
              </Button>
            </div>

            <div className="text-center text-sm text-muted-foreground">
              <p>Image size optimized for standard mug printing (9.5" × 8")</p>
              <p className="mt-1">High resolution: 2850 × 2400 pixels at 300 DPI</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
