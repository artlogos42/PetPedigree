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

    const centerX = width / 2;
    const centerY = height / 2;

    const drawText = (text: string, x: number, y: number, fontSize: number, isBold: boolean = false) => {
      ctx.font = `${isBold ? '600' : '400'} ${fontSize}px Inter, sans-serif`;
      ctx.fillStyle = "#000000";
      ctx.textAlign = "center";
      ctx.fillText(text, x, y);
    };

    const drawAncestor = (member: FamilyMember, x: number, y: number) => {
      if (member.name) {
        drawText(member.name.toUpperCase(), x, y, 28, false);
      }
      if (member.registrationNumber) {
        drawText(member.registrationNumber, x, y + 38, 24, false);
      }
    };

    const leftGrandparentX = 380;
    const leftCenterGrandparentX = 760;
    const rightCenterGrandparentX = 2090;
    const rightGrandparentX = 2470;
    const grandparentY = 180;

    const leftParentX = 570;
    const rightParentX = 2280;
    const parentY = 720;

    const photoWidth = 550;
    const photoHeight = 450;
    const photoY = 630;

    const petTextY = 1150;

    drawAncestor(maternalGrandfather, leftGrandparentX, grandparentY);
    drawAncestor(maternalGrandmother, leftCenterGrandparentX, grandparentY);
    drawAncestor(paternalGrandfather, rightCenterGrandparentX, grandparentY);
    drawAncestor(paternalGrandmother, rightGrandparentX, grandparentY);

    drawAncestor(father, leftParentX, parentY);
    drawAncestor(mother, rightParentX, parentY);

    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 2.5;

    const lineStartY = grandparentY + 70;
    const parentLineEndY = parentY - 40;

    ctx.beginPath();
    ctx.moveTo(leftGrandparentX, lineStartY);
    ctx.lineTo(leftParentX, parentLineEndY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(leftCenterGrandparentX, lineStartY);
    ctx.lineTo(leftParentX, parentLineEndY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(rightCenterGrandparentX, lineStartY);
    ctx.lineTo(rightParentX, parentLineEndY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(rightGrandparentX, lineStartY);
    ctx.lineTo(rightParentX, parentLineEndY);
    ctx.stroke();

    const parentLineStartY = parentY + 70;
    const petLineEndY = petTextY - 50;

    ctx.beginPath();
    ctx.moveTo(leftParentX, parentLineStartY);
    ctx.lineTo(centerX - 100, petLineEndY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(rightParentX, parentLineStartY);
    ctx.lineTo(centerX + 100, petLineEndY);
    ctx.stroke();

    if (petImage) {
      const img = new Image();
      img.onload = () => {
        const imgAspect = img.width / img.height;
        const boxAspect = photoWidth / photoHeight;
        
        let drawWidth, drawHeight, drawX, drawY;
        
        if (imgAspect > boxAspect) {
          drawWidth = photoWidth;
          drawHeight = photoWidth / imgAspect;
          drawX = centerX - drawWidth / 2;
          drawY = photoY + (photoHeight - drawHeight) / 2;
        } else {
          drawHeight = photoHeight;
          drawWidth = photoHeight * imgAspect;
          drawX = centerX - drawWidth / 2;
          drawY = photoY;
        }
        
        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
      };
      img.src = petImage;
    }

    if (petName) {
      drawText(petName.toUpperCase(), centerX, petTextY, 64, true);
    }
    if (petRegistration) {
      drawText(petRegistration, centerX, petTextY + 70, 48, false);
    }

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
