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

    const drawMultilineText = (text: string, x: number, y: number, fontSize: number, maxChars: number = 14) => {
      ctx.font = `400 ${fontSize}px Inter, sans-serif`;
      ctx.fillStyle = "#000000";
      ctx.textAlign = "center";
      
      if (text.length <= maxChars) {
        ctx.fillText(text, x, y);
      } else {
        const words = text.split(' ');
        let line1 = '';
        let line2 = '';
        
        for (let i = 0; i < words.length; i++) {
          const testLine = line1 + (line1 ? ' ' : '') + words[i];
          if (testLine.length <= maxChars) {
            line1 = testLine;
          } else {
            line2 = words.slice(i).join(' ');
            break;
          }
        }
        
        if (!line2 && line1.length > maxChars) {
          line2 = line1.substring(maxChars);
          line1 = line1.substring(0, maxChars);
        }
        
        ctx.fillText(line1, x, y - 16);
        ctx.fillText(line2, x, y + 16);
      }
    };

    const drawAncestor = (member: FamilyMember, x: number, y: number) => {
      if (member.name) {
        drawMultilineText(member.name.toUpperCase(), x, y, 28);
      }
      if (member.registrationNumber) {
        const regY = member.name && member.name.length > 14 ? y + 54 : y + 38;
        drawText(member.registrationNumber, x, regY, 24, false);
      }
    };

    const leftParentX = 570;
    const rightParentX = 2280;
    const parentY = 720;
    
    const grandparentSpacing = 760;
    const leftGrandparentX = leftParentX - grandparentSpacing;
    const leftCenterGrandparentX = leftParentX + grandparentSpacing;
    const rightCenterGrandparentX = rightParentX - grandparentSpacing;
    const rightGrandparentX = rightParentX + grandparentSpacing;
    const grandparentY = 180;

    const photoWidth = 825;
    const photoHeight = 675;
    const photoY = 630;

    const petTextY = 1380;

    drawAncestor(maternalGrandfather, leftGrandparentX, grandparentY);
    drawAncestor(maternalGrandmother, leftCenterGrandparentX, grandparentY);
    drawAncestor(paternalGrandfather, rightCenterGrandparentX, grandparentY);
    drawAncestor(paternalGrandmother, rightGrandparentX, grandparentY);

    drawAncestor(father, leftParentX, parentY);
    drawAncestor(mother, rightParentX, parentY);

    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 2.5;

    const lineStartY = grandparentY + 90;
    const parentLineEndY = parentY - 60;
    const splitPointY = parentLineEndY - (parentLineEndY - lineStartY) * 0.25;

    ctx.beginPath();
    ctx.moveTo(leftParentX, parentLineEndY);
    ctx.lineTo(leftParentX, splitPointY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(leftParentX, splitPointY);
    ctx.lineTo(leftGrandparentX, lineStartY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(leftParentX, splitPointY);
    ctx.lineTo(leftCenterGrandparentX, lineStartY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(rightParentX, parentLineEndY);
    ctx.lineTo(rightParentX, splitPointY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(rightParentX, splitPointY);
    ctx.lineTo(rightCenterGrandparentX, lineStartY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(rightParentX, splitPointY);
    ctx.lineTo(rightGrandparentX, lineStartY);
    ctx.stroke();

    const parentLineStartY = parentY + 90;
    const petLineEndY = petTextY - 70;

    ctx.beginPath();
    ctx.moveTo(leftParentX, parentLineStartY);
    ctx.lineTo(centerX - 250, petLineEndY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(rightParentX, parentLineStartY);
    ctx.lineTo(centerX + 250, petLineEndY);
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
