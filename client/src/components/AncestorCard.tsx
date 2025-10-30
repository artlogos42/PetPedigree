import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface AncestorCardProps {
  title: string;
  name: string;
  setName: (name: string) => void;
  registrationNumber: string;
  setRegistrationNumber: (number: string) => void;
  testIdPrefix: string;
}

export default function AncestorCard({
  title,
  name,
  setName,
  registrationNumber,
  setRegistrationNumber,
  testIdPrefix,
}: AncestorCardProps) {
  return (
    <Card data-testid={`card-${testIdPrefix}`}>
      <CardContent className="p-6 space-y-4">
        <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
          {title}
        </h3>
        <div className="space-y-2">
          <Label htmlFor={`${testIdPrefix}-name`} className="text-sm">
            Name
          </Label>
          <Input
            id={`${testIdPrefix}-name`}
            data-testid={`input-${testIdPrefix}-name`}
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-12"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${testIdPrefix}-reg`} className="text-sm">
            Registration Number
          </Label>
          <Input
            id={`${testIdPrefix}-reg`}
            data-testid={`input-${testIdPrefix}-registration`}
            placeholder="e.g., PKФ 1234567"
            value={registrationNumber}
            onChange={(e) => setRegistrationNumber(e.target.value)}
            className="h-12"
          />
        </div>
      </CardContent>
    </Card>
  );
}
