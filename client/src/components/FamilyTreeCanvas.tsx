import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";

interface FamilyMember {
  name: string;
  registrationNumber: string;
}

interface FamilyTreeCanvasProps {
  petName: string;
  petRegistration: string;
  petImage: string | null;
  father: FamilyMember;
  mother: FamilyMember;
  paternalGrandfather: FamilyMember;
  paternalGrandmother: FamilyMember;
  maternalGrandfather: FamilyMember;
  maternalGrandmother: FamilyMember;
}

export default function FamilyTreeCanvas({
  petName,
  petRegistration,
  petImage,
  father,
  mother,
  paternalGrandfather,
  paternalGrandmother,
  maternalGrandfather,
  maternalGrandmother,
}: FamilyTreeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = 2850;
    const height = 2400;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 2;

    const centerX = width / 2;
    const centerY = height / 2;

    const parentX = 850;
    const grandparentX = 350;
    const parentYOffset = 250;
    const grandparentYTop = 350;
    const grandparentYBottom = 1050;

    ctx.beginPath();
    ctx.moveTo(centerX - 200, centerY);
    ctx.lineTo(centerX - parentX, centerY - parentYOffset);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(centerX - 200, centerY);
    ctx.lineTo(centerX - parentX, centerY + parentYOffset);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(centerX + 200, centerY);
    ctx.lineTo(centerX + parentX, centerY - parentYOffset);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(centerX + 200, centerY);
    ctx.lineTo(centerX + parentX, centerY + parentYOffset);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(centerX - parentX, centerY - parentYOffset);
    ctx.lineTo(centerX - grandparentX, grandparentYTop);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(centerX - parentX, centerY - parentYOffset);
    ctx.lineTo(centerX - grandparentX, grandparentYBottom);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(centerX + parentX, centerY - parentYOffset);
    ctx.lineTo(centerX + grandparentX, grandparentYTop);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(centerX + parentX, centerY - parentYOffset);
    ctx.lineTo(centerX + grandparentX, grandparentYBottom);
    ctx.stroke();

    const drawText = (text: string, x: number, y: number, fontSize: number, isBold: boolean = false) => {
      ctx.font = `${isBold ? '600' : '400'} ${fontSize}px Inter, sans-serif`;
      ctx.fillStyle = "#000000";
      ctx.textAlign = "center";
      ctx.fillText(text, x, y);
    };

    const drawAncestor = (member: FamilyMember, x: number, y: number) => {
      if (member.name) {
        drawText(member.name.toUpperCase(), x, y, 32, false);
      }
      if (member.registrationNumber) {
        drawText(member.registrationNumber, x, y + 40, 28, false);
      }
    };

    if (petImage) {
      const img = new Image();
      img.onload = () => {
        const imageSize = 400;
        const imageX = centerX - imageSize / 2;
        const imageY = centerY - imageSize / 2 - 100;

        ctx.save();
        ctx.beginPath();
        ctx.arc(centerX, centerY - 100, imageSize / 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(img, imageX, imageY, imageSize, imageSize);
        ctx.restore();

        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(centerX, centerY - 100, imageSize / 2, 0, Math.PI * 2);
        ctx.stroke();
      };
      img.src = petImage;
    }

    if (petName) {
      drawText(petName.toUpperCase(), centerX, centerY + 380, 56, true);
    }
    if (petRegistration) {
      drawText(petRegistration, centerX, centerY + 440, 40, false);
    }

    drawAncestor(father, centerX - parentX, centerY - parentYOffset + 30);
    drawAncestor(mother, centerX - parentX, centerY + parentYOffset + 30);
    drawAncestor(paternalGrandfather, centerX + parentX, centerY - parentYOffset + 30);
    drawAncestor(paternalGrandmother, centerX + parentX, centerY + parentYOffset + 30);

    drawAncestor(maternalGrandfather, centerX - grandparentX, grandparentYTop + 30);
    drawAncestor(maternalGrandmother, centerX - grandparentX, grandparentYBottom + 30);
    drawAncestor({ name: paternalGrandfather.name, registrationNumber: paternalGrandfather.registrationNumber }, centerX + grandparentX, grandparentYTop + 30);
    drawAncestor({ name: paternalGrandmother.name, registrationNumber: paternalGrandmother.registrationNumber }, centerX + grandparentX, grandparentYBottom + 30);

  }, [petName, petRegistration, petImage, father, mother, paternalGrandfather, paternalGrandmother, maternalGrandfather, maternalGrandmother]);

  return (
    <Card className="p-6" data-testid="card-canvas-preview">
      <canvas
        ref={canvasRef}
        className="w-full h-auto border border-border rounded-md"
        data-testid="canvas-family-tree"
      />
    </Card>
  );
}
