import { useEffect, useRef } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

export default function InteractiveSphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const points: Point3D[] = [];
    const pointCount = 100;
    const radius = Math.min(width, height) * 0.38;

    // Generate random points on a sphere using spherical coordinates
    for (let i = 0; i < pointCount; i++) {
      const theta = Math.acos(Math.random() * 2 - 1);
      const phi = Math.random() * Math.PI * 2;

      points.push({
        x: radius * Math.sin(theta) * Math.cos(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(theta),
      });
    }

    let angleX = 0.0015;
    let angleY = 0.002;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left - width / 2;
      const y = e.clientY - rect.top - height / 2;
      mouseX = x * 0.00008;
      mouseY = y * 0.00008;
    };

    canvas.addEventListener("mousemove", handleMouseMove);

    const rotatePoint = (point: Point3D, ax: number, ay: number) => {
      // Rotate X
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y1 = point.y * cosX - point.z * sinX;
      const z1 = point.y * sinX + point.z * cosX;

      // Rotate Y
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x2 = point.x * cosY - z1 * sinY;
      const z2 = point.x * sinY + z1 * cosY;

      point.x = x2;
      point.y = y1;
      point.z = z2;
    };

    let animationFrameId: number;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const fov = 400;
      const cx = width / 2;
      const cy = height / 2;

      const currentAngleX = angleX + mouseY;
      const currentAngleY = angleY + mouseX;

      const projectedPoints = points.map((p) => {
        rotatePoint(p, currentAngleX, currentAngleY);

        const scale = fov / (fov + p.z);
        const sx = cx + p.x * scale;
        const sy = cy + p.y * scale;

        return { x: sx, y: sy, scale, z: p.z };
      });

      // Connect nodes with proximity meshes
      ctx.lineWidth = 0.5;
      for (let i = 0; i < projectedPoints.length; i++) {
        const p1 = projectedPoints[i];
        for (let j = i + 1; j < projectedPoints.length; j++) {
          const p2 = projectedPoints[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 60 && p1.z > -10 && p2.z > -10) {
            const alpha = (1 - dist / 60) * 0.15 * p1.scale;
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Draw vector vertices
      projectedPoints.forEach((p) => {
        const opacity = (p.z + radius) / (2 * radius);
        const alpha = Math.max(0.1, opacity) * p.scale;
        
        ctx.fillStyle = p.z > 0 ? `rgba(61, 129, 227, ${alpha})` : `rgba(139, 92, 246, ${alpha * 0.4})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.z > 0 ? 2 * p.scale : 1 * p.scale, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (canvas) {
        canvas.removeEventListener("mousemove", handleMouseMove);
      }
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[380px] lg:min-h-[480px] flex items-center justify-center">
      {/* Ambient center orb glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-brand-primary/10 blur-[90px] pointer-events-none animate-glow-pulse" />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block cursor-crosshair z-10"
      />
    </div>
  );
}
