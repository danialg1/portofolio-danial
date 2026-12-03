import React, { useEffect, useRef } from 'react';

// Geographic polygons [lon, lat] for recognizable Indonesia & Kalimantan 3D globe rendering
const KALIMANTAN_POLY = [
  [108.9, 1.9], [109.7, 2.0], [110.5, 1.6], [111.4, 2.2], [112.9, 3.0],
  [114.2, 4.4], [115.6, 5.9], [116.8, 6.9], [117.6, 6.6], [118.9, 5.2],
  [118.6, 4.2], [117.7, 3.8], [117.9, 2.2], [118.9, 1.0], [117.5, 0.2],
  [116.5, -1.2], [116.2, -3.2], [115.8, -4.1], [114.6, -3.5], [113.2, -3.4],
  [111.7, -3.1], [110.2, -2.9], [109.9, -1.5], [109.2, -0.3], [108.9, 0.8],
  [108.9, 1.9],
];

const SUMATRA_POLY = [
  [95.3, 5.5], [97.5, 5.2], [99.8, 3.5], [102.2, 1.6], [104.2, -0.8],
  [105.9, -3.0], [105.8, -5.9], [104.4, -5.8], [102.2, -4.0], [100.3, -1.0],
  [98.2, 1.5], [96.2, 3.8], [95.3, 5.5],
];

const JAVA_POLY = [
  [105.4, -6.1], [107.8, -6.2], [110.5, -6.6], [113.0, -7.2], [114.5, -7.8],
  [114.2, -8.7], [111.5, -8.3], [108.5, -7.7], [106.2, -7.3], [105.4, -6.1],
];

const SULAWESI_POLY = [
  [119.3, -5.6], [119.8, -3.5], [120.5, -1.2], [122.0, 1.0], [125.1, 1.6],
  [124.8, 0.5], [122.8, 0.3], [122.2, -1.5], [123.0, -3.5], [122.0, -4.8],
  [120.6, -4.5], [120.4, -2.6], [119.5, -3.8], [119.3, -5.6],
];

const MALAY_POLY = [
  [100.2, 6.5], [102.2, 6.2], [103.5, 4.0], [104.2, 1.4], [102.5, 2.0],
  [100.8, 4.2], [100.2, 6.5],
];

const PAPUA_POLY = [
  [131.0, -1.5], [134.5, -2.5], [138.0, -2.2], [141.0, -2.6], [141.0, -8.5],
  [138.0, -8.2], [135.5, -5.2], [132.5, -4.0], [131.0, -1.5],
];

const AUSTRALIA_POLY = [
  [114.0, -22.0], [122.0, -17.0], [130.5, -12.0], [136.5, -12.5], [142.5, -11.0],
  [146.0, -18.0], [153.0, -26.0], [150.0, -37.0], [138.0, -35.5], [129.0, -32.0],
  [115.0, -34.0], [113.5, -26.0], [114.0, -22.0],
];

// Pontianak coordinates (Kota Khatulistiwa)
const PONTIANAK = { lon: 109.3425, lat: -0.0263 };

// Connection hubs from Pontianak
const HUBS = [
  { lon: 106.8456, lat: -6.2088, name: 'Jakarta' },
  { lon: 103.8198, lat: 1.3521, name: 'Singapore' },
  { lon: 139.6917, lat: 35.6895, name: 'Tokyo' },
  { lon: -122.4194, lat: 37.7749, name: 'San Francisco' },
];

const deg2rad = (d) => (d * Math.PI) / 180;

function projectPoint(lon, lat, rotLon, rotLat, radius, cx, cy) {
  const lambda = deg2rad(lon - rotLon);
  const phi = deg2rad(lat);
  const phi0 = deg2rad(rotLat);

  const cosPhi = Math.cos(phi);
  const sinPhi = Math.sin(phi);
  const cosPhi0 = Math.cos(phi0);
  const sinPhi0 = Math.sin(phi0);
  const cosLambda = Math.cos(lambda);
  const sinLambda = Math.sin(lambda);

  // 3D coordinates on unit sphere after rotation
  const x = cosPhi * sinLambda;
  const y = cosPhi0 * sinPhi - sinPhi0 * cosPhi * cosLambda;
  const z = sinPhi0 * sinPhi + cosPhi0 * cosPhi * cosLambda;

  // Perspective projection
  const perspective = 2.6 / (2.6 - z * 0.45);
  return {
    x: cx + x * radius * perspective,
    y: cy - y * radius * perspective,
    z,
    visible: z > -0.15,
  };
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

const Pontianak3DScene = ({
  mode = 'background', // 'background' | 'interactive'
  focusPreset = null,  // 'globe' | 'kalimantan' | 'pontianak' | null
  className = '',
}) => {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    rotLon: 109.34,
    rotLat: 0,
    zoom: 1,
    offsetX: 0.22,
    offsetY: 0,
    dragLonOffset: 0,
    dragLatOffset: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    scrollProgress: 0,
  });

  useEffect(() => {
    if (mode !== 'background') return;
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      stateRef.current.scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let time = 0;

    // Generate 3D starfield
    const stars = Array.from({ length: mode === 'background' ? 110 : 80 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.2 + Math.random() * 0.8,
      r: 0.6 + Math.random() * 1.5,
      twinkle: Math.random() * Math.PI * 2,
    }));

    // 3D Sphere Surface Dot Grid (Fibonacci lattice for holographic 3D depth)
    const sphereDots = [];
    const totalDots = 240;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < totalDots; i++) {
      const y = 1 - (i / (totalDots - 1)) * 2;
      const lat = (Math.asin(y) * 180) / Math.PI;
      const lon = (((i * goldenAngle) * 180) / Math.PI) % 360;
      sphereDots.push([lon > 180 ? lon - 360 : lon, lat]);
    }

    const resize = () => {
      const parent = canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = mode === 'background' ? window.innerWidth : parent?.clientWidth || 600;
      const h = mode === 'background' ? window.innerHeight : parent?.clientHeight || 420;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawPolygon = (poly, rotLon, rotLat, radius, cx, cy, fill, stroke, lineWidth = 1.2) => {
      const pts = poly.map(([lon, lat]) => projectPoint(lon, lat, rotLon, rotLat, radius, cx, cy));
      const anyVisible = pts.some((p) => p.z > 0);
      if (!anyVisible) return;

      ctx.beginPath();
      let started = false;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (!started) {
          ctx.moveTo(p.x, p.y);
          started = true;
        } else {
          ctx.lineTo(p.x, p.y);
        }
      }
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      }
    };

    const render = () => {
      time += 0.016;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const s = stateRef.current;

      // Determine target camera based on mode, scrollProgress, or focusPreset
      let targetLon = 109.34;
      let targetLat = 0;
      let targetZoom = 1;
      let targetOffsetX = 0;
      let targetOffsetY = 0;

      if (mode === 'background') {
        const p = s.scrollProgress;
        if (p < 0.22) {
          // Hero: Full globe floating on the right, gently rotating
          const local = p / 0.22;
          targetLon = 95 + time * 4 + local * 14;
          targetLat = lerp(12, 4, local);
          targetZoom = lerp(1.0, 1.35, local);
          targetOffsetX = lerp(0.26, 0.2, local);
          targetOffsetY = lerp(0.02, -0.04, local);
        } else if (p < 0.5) {
          // About -> Education -> Projects: Pan & zoom toward Kalimantan
          const local = (p - 0.22) / 0.28;
          targetLon = lerp(109.34 + 10, 112.5, local);
          targetLat = lerp(4, -1.0, local);
          targetZoom = lerp(1.35, 2.2, local);
          targetOffsetX = lerp(0.2, -0.22, local);
          targetOffsetY = lerp(-0.04, 0.04, local);
        } else if (p < 0.78) {
          // Stack -> GitHub -> Pontianak Focus: Zoom in to Pontianak on the Equator!
          const local = (p - 0.5) / 0.28;
          targetLon = lerp(112.5, PONTIANAK.lon, local);
          targetLat = lerp(-1.0, PONTIANAK.lat, local);
          targetZoom = lerp(2.2, 3.1, local);
          targetOffsetX = lerp(-0.22, 0.18, local);
          targetOffsetY = lerp(0.04, 0.0, local);
        } else {
          // WorldCup -> Contact: Pull back slightly with global arcs
          const local = (p - 0.78) / 0.22;
          targetLon = lerp(PONTIANAK.lon, 114 + Math.sin(time * 0.4) * 6, local);
          targetLat = lerp(PONTIANAK.lat, 5, local);
          targetZoom = lerp(3.1, 1.85, local);
          targetOffsetX = lerp(0.18, -0.18, local);
          targetOffsetY = lerp(0.0, 0.05, local);
        }
      } else {
        // Interactive Showcase presets
        if (focusPreset === 'globe') {
          targetLon = 109.34 + time * 6 + s.dragLonOffset;
          targetLat = 6 + s.dragLatOffset;
          targetZoom = 1.05;
        } else if (focusPreset === 'kalimantan') {
          targetLon = 113.5 + s.dragLonOffset;
          targetLat = 0.5 + s.dragLatOffset;
          targetZoom = 2.4;
        } else {
          // 'pontianak' (default interactive zoom)
          targetLon = PONTIANAK.lon + s.dragLonOffset;
          targetLat = PONTIANAK.lat + s.dragLatOffset;
          targetZoom = 3.55;
        }
      }

      s.rotLon = lerp(s.rotLon, targetLon, 0.06);
      s.rotLat = lerp(s.rotLat, targetLat, 0.06);
      s.zoom = lerp(s.zoom, targetZoom, 0.06);
      s.offsetX = lerp(s.offsetX, targetOffsetX, 0.06);
      s.offsetY = lerp(s.offsetY, targetOffsetY, 0.06);

      // Draw 3D Parallax Starfield
      stars.forEach((star) => {
        const px = ((star.x * w + (s.rotLon * 1.5 * star.z)) % w + w) % w;
        const py = ((star.y * h - (s.rotLat * 1.2 * star.z)) % h + h) % h;
        const alpha = 0.25 + 0.45 * Math.sin(time * 1.6 + star.twinkle);
        ctx.beginPath();
        ctx.arc(px, py, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 232, 240, ${Math.max(0.08, alpha)})`;
        ctx.fill();
      });

      const baseRadius = Math.min(w, h) * (mode === 'background' ? 0.28 : 0.34);
      const radius = baseRadius * s.zoom;
      const cx = w * 0.5 + w * s.offsetX;
      const cy = h * 0.5 + h * s.offsetY;

      // Outer Atmosphere Glow & 3D Orbital Rings (behind sphere)
      const atmosGrad = ctx.createRadialGradient(cx, cy, radius * 0.82, cx, cy, radius * 1.35);
      atmosGrad.addColorStop(0, 'rgba(249, 115, 22, 0.16)');
      atmosGrad.addColorStop(0.45, 'rgba(6, 182, 212, 0.12)');
      atmosGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.35, 0, Math.PI * 2);
      ctx.fillStyle = atmosGrad;
      ctx.fill();

      // Tilted 3D Orbital Ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.35 + Math.sin(time * 0.25) * 0.06);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.24, radius * 0.34, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Orbiting Satellite Node on Ring
      const satAngle = time * 0.7;
      const satX = Math.cos(satAngle) * radius * 1.24;
      const satY = Math.sin(satAngle) * radius * 0.34;
      ctx.beginPath();
      ctx.arc(satX, satY, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = '#f97316';
      ctx.fill();
      ctx.restore();

      // Globe Sphere Base with 3D Specular & Fresnel Rim
      const sphereGrad = ctx.createRadialGradient(
        cx - radius * 0.32,
        cy - radius * 0.32,
        radius * 0.08,
        cx,
        cy,
        radius
      );
      sphereGrad.addColorStop(0, 'rgba(38, 56, 94, 0.92)');
      sphereGrad.addColorStop(0.55, 'rgba(13, 20, 36, 0.96)');
      sphereGrad.addColorStop(0.88, 'rgba(6, 10, 20, 0.98)');
      sphereGrad.addColorStop(1, 'rgba(56, 189, 248, 0.28)');

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.clip();

      // Holographic 3D Surface Dot Matrix
      sphereDots.forEach(([lon, lat]) => {
        const dp = projectPoint(lon, lat, s.rotLon, s.rotLat, radius, cx, cy);
        if (dp.z > 0.05) {
          ctx.beginPath();
          ctx.arc(dp.x, dp.y, 0.9 + dp.z * 0.7, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(148, 163, 184, ${0.08 + dp.z * 0.16})`;
          ctx.fill();
        }
      });

      // 3D Latitude / Longitude Grid Lines
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
      ctx.lineWidth = 0.8;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let first = true;
        for (let lon = -180; lon <= 180; lon += 6) {
          const p = projectPoint(lon, lat, s.rotLon, s.rotLat, radius, cx, cy);
          if (p.z > 0) {
            if (first) {
              ctx.moveTo(p.x, p.y);
              first = false;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            first = true;
          }
        }
        ctx.stroke();
      }
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let first = true;
        for (let lat = -84; lat <= 84; lat += 6) {
          const p = projectPoint(lon, lat, s.rotLon, s.rotLat, radius, cx, cy);
          if (p.z > 0) {
            if (first) {
              ctx.moveTo(p.x, p.y);
              first = false;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            first = true;
          }
        }
        ctx.stroke();
      }

      // Draw Equator Line (Garis Khatulistiwa - 0° Lat) passing through Pontianak!
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.45)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      let eqFirst = true;
      for (let lon = -180; lon <= 180; lon += 4) {
        const p = projectPoint(lon, 0, s.rotLon, s.rotLat, radius, cx, cy);
        if (p.z > 0) {
          if (eqFirst) {
            ctx.moveTo(p.x, p.y);
            eqFirst = false;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        } else {
          eqFirst = true;
        }
      }
      ctx.stroke();
      ctx.restore();

      // Draw Surrounding Continents & Indonesian Archipelago
      const landFill = 'rgba(30, 41, 59, 0.85)';
      const landStroke = 'rgba(100, 116, 139, 0.45)';
      drawPolygon(AUSTRALIA_POLY, s.rotLon, s.rotLat, radius, cx, cy, landFill, landStroke, 1);
      drawPolygon(MALAY_POLY, s.rotLon, s.rotLat, radius, cx, cy, landFill, landStroke, 1);
      drawPolygon(SUMATRA_POLY, s.rotLon, s.rotLat, radius, cx, cy, 'rgba(30, 58, 74, 0.8)', 'rgba(56, 189, 248, 0.4)', 1.2);
      drawPolygon(JAVA_POLY, s.rotLon, s.rotLat, radius, cx, cy, 'rgba(30, 58, 74, 0.8)', 'rgba(56, 189, 248, 0.4)', 1.2);
      drawPolygon(SULAWESI_POLY, s.rotLon, s.rotLat, radius, cx, cy, 'rgba(30, 58, 74, 0.8)', 'rgba(56, 189, 248, 0.4)', 1.2);
      drawPolygon(PAPUA_POLY, s.rotLon, s.rotLat, radius, cx, cy, 'rgba(30, 58, 74, 0.8)', 'rgba(56, 189, 248, 0.4)', 1.2);

      // Highlight Pulau Kalimantan (Borneo) with glowing emerald + orange border!
      drawPolygon(
        KALIMANTAN_POLY,
        s.rotLon,
        s.rotLat,
        radius,
        cx,
        cy,
        'rgba(16, 185, 129, 0.25)',
        'rgba(249, 115, 22, 0.9)',
        2.2
      );

      // Connection Arcs from Pontianak to Global Hubs
      const pt = projectPoint(PONTIANAK.lon, PONTIANAK.lat, s.rotLon, s.rotLat, radius, cx, cy);
      if (pt.z > 0) {
        HUBS.forEach((hub, idx) => {
          const hp = projectPoint(hub.lon, hub.lat, s.rotLon, s.rotLat, radius, cx, cy);
          if (hp.z > 0) {
            const midX = (pt.x + hp.x) / 2;
            const midY = (pt.y + hp.y) / 2 - Math.hypot(pt.x - hp.x, pt.y - hp.y) * 0.22;
            ctx.beginPath();
            ctx.moveTo(pt.x, pt.y);
            ctx.quadraticCurveTo(midX, midY, hp.x, hp.y);
            ctx.strokeStyle = 'rgba(249, 115, 22, 0.35)';
            ctx.lineWidth = 1.2;
            ctx.stroke();

            // Animated traveling packet along arc
            const tPacket = (time * 0.45 + idx * 0.25) % 1;
            const px = (1 - tPacket) * (1 - tPacket) * pt.x + 2 * (1 - tPacket) * tPacket * midX + tPacket * tPacket * hp.x;
            const py = (1 - tPacket) * (1 - tPacket) * pt.y + 2 * (1 - tPacket) * tPacket * midY + tPacket * tPacket * hp.y;
            ctx.beginPath();
            ctx.arc(px, py, 2.3, 0, Math.PI * 2);
            ctx.fillStyle = '#38bdf8';
            ctx.fill();
          }
        });

        // Pulsing 3D Beacon at Pontianak
        const pulse1 = (time * 1.4) % 1;
        const pulse2 = (time * 1.4 + 0.5) % 1;
        [pulse1, pulse2].forEach((pVal) => {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 4 + pVal * 26, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(249, 115, 22, ${(1 - pVal) * 0.85})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        });

        // Core Beacon Dot
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#f97316';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Pontianak HUD Label when zoomed in or in interactive mode
        if (s.zoom > 1.7 || mode === 'interactive') {
          ctx.font = 'bold 12px ui-monospace, SFMono-Regular, Menlo, monospace';
          const label = '📍 PONTIANAK (0.02°S, 109.34°E)';
          const textW = ctx.measureText(label).width;
          const bx = pt.x + 12;
          const by = pt.y - 24;

          ctx.fillStyle = 'rgba(9, 9, 11, 0.82)';
          ctx.strokeStyle = 'rgba(249, 115, 22, 0.7)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(bx, by, textW + 14, 24, 6);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#f8fafc';
          ctx.fillText(label, bx + 7, by + 16);
        }
      }

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [mode, focusPreset]);

  const handlePointerDown = (e) => {
    if (mode !== 'interactive') return;
    stateRef.current.isDragging = true;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
  };

  const handlePointerMove = (e) => {
    if (mode !== 'interactive' || !stateRef.current.isDragging) return;
    const dx = e.clientX - stateRef.current.lastX;
    const dy = e.clientY - stateRef.current.lastY;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
    stateRef.current.dragLonOffset -= dx * 0.25;
    stateRef.current.dragLatOffset = Math.max(-45, Math.min(45, stateRef.current.dragLatOffset + dy * 0.25));
  };

  const handlePointerUp = () => {
    stateRef.current.isDragging = false;
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className={className}
    />
  );
};

export default Pontianak3DScene;
