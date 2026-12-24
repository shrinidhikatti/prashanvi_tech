import { useEffect, useRef } from 'react';

// A projected torus mesh. Its shape is drawn locally; no video or 3D asset is downloaded.
export function DigitalCore({ paused, reduced }) {
  const canvasRef = useRef(null);
  const elapsedRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return undefined;
    const host = canvas.parentElement;
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;
    let elapsed = elapsedRef.current;
    let visible = true;
    let pointerX = 0;
    let pointerY = 0;
    const moving = !paused && !reduced;

    const resize = () => {
      width = host.clientWidth;
      height = host.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(elapsed);
    };

    const project = (u, v, time, size) => {
      const tube = 0.27 + Math.sin(u * 3 + time * 0.35) * 0.035;
      let x = (0.76 + tube * Math.cos(v)) * Math.cos(u);
      let y = (0.76 + tube * Math.cos(v)) * Math.sin(u);
      let z = tube * Math.sin(v);
      const ax = 0.78 + Math.sin(time * 0.1) * 0.22 + pointerY * 0.12;
      const ay = time * 0.095 + pointerX * 0.15;
      const yy = y * Math.cos(ax) - z * Math.sin(ax);
      z = y * Math.sin(ax) + z * Math.cos(ax);
      y = yy;
      const xx = x * Math.cos(ay) + z * Math.sin(ay);
      z = -x * Math.sin(ay) + z * Math.cos(ay);
      x = xx;
      const angle = -0.45;
      const px = x * Math.cos(angle) - y * Math.sin(angle);
      const py = x * Math.sin(angle) + y * Math.cos(angle);
      const depth = 3.5 / (3.5 - z);
      return [width / 2 + px * size * depth, height / 2 + py * size * depth, z];
    };

    function draw(time) {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);
      const size = Math.min(width * 0.41, height * 0.4);
      const glow = context.createRadialGradient(width / 2, height / 2, size * 0.2, width / 2, height / 2, size * 1.5);
      glow.addColorStop(0, 'rgba(109,159,230,0.04)');
      glow.addColorStop(0.55, 'rgba(101,151,222,0.09)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      const rings = width < 500 ? 24 : 40;
      // Long luminous filaments wrap around the central opening.
      for (let ring = 0; ring < rings; ring++) {
        const v = ring / rings * Math.PI * 2;
        context.beginPath();
        for (let step = 0; step <= 100; step++) {
          const u = step / 100 * Math.PI * 2;
          const [x, y] = project(u, v, time, size);
          if (!step) context.moveTo(x, y); else context.lineTo(x, y);
        }
        const bright = (Math.sin(v + time * 0.3) + 1) / 2;
        context.strokeStyle = `rgba(${32 + bright * 24}, ${79 + bright * 26}, ${154 + bright * 40}, ${0.18 + bright * 0.4})`;
        context.lineWidth = ring % 6 === 0 ? 1.15 : 0.65;
        context.stroke();
      }
      // Fine cross-sections give the object depth and an engineered structure.
      for (let ring = 0; ring < 56; ring++) {
        const u = ring / 56 * Math.PI * 2;
        context.beginPath();
        for (let step = 0; step <= 32; step++) {
          const [x, y] = project(u, step / 32 * Math.PI * 2, time, size);
          if (!step) context.moveTo(x, y); else context.lineTo(x, y);
        }
        context.strokeStyle = 'rgba(53,102,167,0.14)';
        context.lineWidth = 0.6;
        context.stroke();
      }
      for (let i = 0; i < 8; i++) {
        const [x, y, z] = project(time * 0.2 + i * Math.PI / 4, i * 1.7, time, size);
        context.beginPath();
        context.arc(x, y, z > 0 ? 2.4 : 1.5, 0, Math.PI * 2);
        context.fillStyle = 'rgba(36,88,175,0.95)';
        context.shadowColor = '#6b9de8';
        context.shadowBlur = 12;
        context.fill();
        context.shadowBlur = 0;
      }
    }

    const animate = (timestamp) => {
      frame = requestAnimationFrame(animate);
      if (!visible || document.hidden) { lastTime = timestamp; return; }
      if (timestamp - lastTime < 32) return;
      elapsed += Math.min((timestamp - lastTime) / 1000, 0.05);
      elapsedRef.current = elapsed;
      lastTime = timestamp;
      draw(elapsed);
    };
    const pointerMove = (event) => {
      const bounds = host.getBoundingClientRect();
      pointerX = (event.clientX - bounds.left) / bounds.width - 0.5;
      pointerY = (event.clientY - bounds.top) / bounds.height - 0.5;
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    intersection.observe(host);
    if (moving) {
      frame = requestAnimationFrame(animate);
      host.addEventListener('pointermove', pointerMove);
    }
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      intersection.disconnect();
      host.removeEventListener('pointermove', pointerMove);
    };
  }, [paused, reduced]);

  return <canvas ref={canvasRef} className="core-canvas" aria-hidden="true" />;
}
