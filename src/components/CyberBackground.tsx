import { useEffect, useRef } from 'react';

interface CyberBackgroundProps {
  enabled?: boolean;
}

interface NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  pulseOffset: number;
}

interface PacketPulse {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  color: string;
}

interface RainDrop {
  x: number;
  y: number;
  speed: number;
  token: string;
  opacity: number;
}

const CYBER_TOKENS = [
  '0xA4', '0x7F', 'SYN', 'ACK', 'TLS', 'SHA', 'AES', '01', '10', 'FF',
  'K-5', 'PID', 'SIG', 'RSA', 'HEX', 'SSH', 'EOF', '0x1B', 'LOG', 'NET',
];

export function CyberBackground({ enabled = true }: CyberBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !enabled) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animId = 0;

    const pointer = { x: -9999, y: -9999, active: false };

    const nodeCount = Math.min(38, Math.max(18, Math.floor((width * height) / 42000)));
    const nodes: NetworkNode[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      radius: 1.4 + Math.random() * 1.4,
      pulseOffset: Math.random() * Math.PI * 2,
    }));

    const columnStep = width < 640 ? 92 : 76;
    const colCount = Math.max(6, Math.floor(width / columnStep));
    const drops: RainDrop[] = Array.from({ length: colCount }, (_, idx) => ({
      x: idx * columnStep + 18 + Math.random() * 24,
      y: Math.random() * height,
      speed: 0.45 + Math.random() * 0.85,
      token: CYBER_TOKENS[Math.floor(Math.random() * CYBER_TOKENS.length)],
      opacity: 0.05 + Math.random() * 0.08,
    }));

    const pulses: PacketPulse[] = [];
    const maxDistance = width < 640 ? 135 : 175;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    let frameTick = 0;

    const render = (now: number) => {
      frameTick++;
      ctx.clearRect(0, 0, width, height);

      // 1. Sparse cyber glyph rain (hex / protocol tokens)
      ctx.font = '11px "JetBrains Mono", monospace';
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        ctx.fillStyle = `rgba(16, 185, 129, ${d.opacity})`;
        ctx.fillText(d.token, d.x, d.y);

        // Faint trailing glyph above
        ctx.fillStyle = `rgba(34, 211, 238, ${d.opacity * 0.45})`;
        ctx.fillText('·', d.x + 6, d.y - 14);

        d.y += d.speed;
        if (d.y > height + 24) {
          d.y = -20 - Math.random() * 80;
          d.token = CYBER_TOKENS[Math.floor(Math.random() * CYBER_TOKENS.length)];
        }
      }

      // 2. Update network nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Subtle pointer attraction/repulsion aura
        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) {
            n.x += (dx / dist) * 0.22;
            n.y += (dy / dist) * 0.22;
          }
        }
      }

      // 3. Draw network links & spawn packet pulses
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.17;
            ctx.strokeStyle = `rgba(16, 185, 129, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            if (frameTick % 28 === 0 && pulses.length < 14 && Math.random() < 0.08) {
              pulses.push({
                fromIdx: i,
                toIdx: j,
                progress: 0,
                speed: 0.015 + Math.random() * 0.02,
                color: Math.random() > 0.35 ? '#10b981' : '#22d3ee',
              });
            }
          }
        }
      }

      // 4. Draw pointer proximity links
      if (pointer.active) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          const dist = Math.hypot(pointer.x - n.x, pointer.y - n.y);
          if (dist < 170) {
            const alpha = (1 - dist / 170) * 0.22;
            ctx.strokeStyle = `rgba(52, 211, 153, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }
      }

      // 5. Draw moving packet pulses along edges
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.progress += p.speed;
        if (p.progress >= 1) {
          pulses.splice(i, 1);
          continue;
        }
        const a = nodes[p.fromIdx];
        const b = nodes[p.toIdx];
        const px = a.x + (b.x - a.x) * p.progress;
        const py = a.y + (b.y - a.y) * p.progress;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // 6. Draw nodes with subtle heartbeat pulse
      const t = now * 0.002;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const glow = 0.24 + 0.14 * Math.sin(t + n.pulseOffset);
        ctx.fillStyle = `rgba(52, 211, 153, ${glow.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-90"
    />
  );
}
