import React, { useEffect, useRef, useState } from 'react';
import { CONTINENT_POLYGONS, FLIGHT_ROUTES, GLOBE_HUBS } from '../data/worldGeoData';
import { DESTINATIONS } from '../data/travelData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { formatPrice } from '../utils/currency';
import SmartImage from './SmartImage';
import { Icon } from './Icons';

const DEG2RAD = Math.PI / 180;

function latLonToVec(lat, lon) {
  const phi = lat * DEG2RAD;
  const lambda = lon * DEG2RAD;
  const cosPhi = Math.cos(phi);
  return {
    x: cosPhi * Math.sin(lambda),
    y: Math.sin(phi),
    z: cosPhi * Math.cos(lambda)
  };
}

function rotatePoint(vec, yaw, pitch) {
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const x1 = vec.x * cosY + vec.z * sinY;
  const z1 = -vec.x * sinY + vec.z * cosY;
  const y1 = vec.y;

  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);
  const y2 = y1 * cosP - z1 * sinP;
  const z2 = y1 * sinP + z1 * cosP;

  return { x: x1, y: y2, z: z2 };
}

function slerpVec(a, b, t) {
  const dot = Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y + a.z * b.z));
  const omega = Math.acos(dot);
  if (omega < 0.0001) {
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      z: a.z + (b.z - a.z) * t
    };
  }
  const sinOmega = Math.sin(omega);
  const wa = Math.sin((1 - t) * omega) / sinOmega;
  const wb = Math.sin(t * omega) / sinOmega;
  return {
    x: a.x * wa + b.x * wb,
    y: a.y * wa + b.y * wb,
    z: a.z * wa + b.z * wb
  };
}

function normalizeAngle(rad) {
  let a = rad;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

const STARS = Array.from({ length: 70 }, (_, i) => ({
  x: ((i * 73 + 19) % 100) / 100,
  y: ((i * 41 + 7) % 100) / 100,
  r: i % 3 === 0 ? 1.45 : 0.85,
  phase: i * 0.7
}));

const ORBIT_PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  angle: (i / 16) * Math.PI * 2,
  speed: 0.00018 + (i % 4) * 0.00004,
  radiusMult: 1.07 + (i % 5) * 0.025,
  size: i % 3 === 0 ? 2 : 1.25
}));

export default function InteractiveGlobeSection({ currency = 'USD', onSelectDestination }) {
  const [sectionRef, isVisible] = useScrollReveal();
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const inViewRef = useRef(true);

  const [selectedRouteId, setSelectedRouteId] = useState('r0');
  const [customFrom, setCustomFrom] = useState('dubai');
  const [customTo, setCustomTo] = useState('manali');
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [activeHubId, setActiveHubId] = useState('manali');
  const [showHubPopup, setShowHubPopup] = useState(true);

  const stateRef = useRef({
    yaw: -1.25,
    pitch: 0.42,
    targetYaw: null,
    targetPitch: null,
    velYaw: 0,
    velPitch: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    dragDistance: 0,
    autoRotate: true,
    activeRouteFrom: 'dubai',
    activeRouteTo: 'manali',
    activeHubId: 'manali',
    projectedHubs: []
  });

  const activeRoute = isCustomMode
    ? {
        id: 'custom',
        from: customFrom,
        to: customTo,
        duration: 'Live Custom Arc',
        distance: 'Great-Circle Flight',
        aircraft: 'SUVVIHAR Global Charter',
        price: 'Concierge Quote'
      }
    : FLIGHT_ROUTES.find((r) => r.id === selectedRouteId) || FLIGHT_ROUTES[0];

  const fromHub = GLOBE_HUBS.find((h) => h.id === activeRoute.from) || GLOBE_HUBS[0];
  const toHub = GLOBE_HUBS.find((h) => h.id === activeRoute.to) || GLOBE_HUBS[1];
  const focusedHub = GLOBE_HUBS.find((h) => h.id === activeHubId) || toHub;
  const matchingDestination = DESTINATIONS.find((d) => d.id === focusedHub.id);

  useEffect(() => {
    stateRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    stateRef.current.activeRouteFrom = activeRoute.from;
    stateRef.current.activeRouteTo = activeRoute.to;
  }, [activeRoute.from, activeRoute.to]);

  useEffect(() => {
    stateRef.current.activeHubId = activeHubId;
  }, [activeHubId]);

  // Pause 60fps Canvas loop whenever globe is scrolled out of viewport
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const focusOnLatLon = (lat, lon) => {
    stateRef.current.targetYaw = normalizeAngle(-lon * DEG2RAD);
    stateRef.current.targetPitch = Math.max(-0.9, Math.min(0.9, lat * DEG2RAD * 0.8));
  };

  const handleSelectPresetRoute = (route) => {
    setIsCustomMode(false);
    setSelectedRouteId(route.id);
    setActiveHubId(route.to);
    setShowHubPopup(true);
    const destHub = GLOBE_HUBS.find((h) => h.id === route.to);
    const srcHub = GLOBE_HUBS.find((h) => h.id === route.from);
    if (destHub && srcHub) {
      const midLat = (destHub.lat + srcHub.lat) / 2;
      let midLon = (destHub.lon + srcHub.lon) / 2;
      if (Math.abs(destHub.lon - srcHub.lon) > 180) {
        midLon += 180;
      }
      focusOnLatLon(midLat, midLon);
    }
  };

  const handleLaunchCustomFlight = (e) => {
    e.preventDefault();
    if (customFrom === customTo) return;
    setIsCustomMode(true);
    setActiveHubId(customTo);
    setShowHubPopup(true);
    const destHub = GLOBE_HUBS.find((h) => h.id === customTo);
    if (destHub) focusOnLatLon(destHub.lat, destHub.lon);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animId;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawPlaneIcon = (x, y, angle, scale, color) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(scale, scale);

      ctx.shadowColor = color;
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(11, 0);
      ctx.lineTo(3, -2.3);
      ctx.lineTo(-2, -10);
      ctx.lineTo(-4.5, -10);
      ctx.lineTo(-1.5, -2.3);
      ctx.lineTo(-7.5, -1.7);
      ctx.lineTo(-10, -4.5);
      ctx.lineTo(-11.5, -4.5);
      ctx.lineTo(-10, 0);
      ctx.lineTo(-11.5, 4.5);
      ctx.lineTo(-10, 4.5);
      ctx.lineTo(-7.5, 1.7);
      ctx.lineTo(-1.5, 2.3);
      ctx.lineTo(-4.5, 10);
      ctx.lineTo(-2, 10);
      ctx.lineTo(3, 2.3);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = (time) => {
      if (!inViewRef.current) {
        animId = requestAnimationFrame(render);
        return;
      }

      const s = stateRef.current;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.39;

      if (!s.isDragging) {
        if (s.targetYaw !== null && s.targetPitch !== null) {
          const dyaw = normalizeAngle(s.targetYaw - s.yaw);
          const dpitch = s.targetPitch - s.pitch;
          s.yaw += dyaw * 0.08;
          s.pitch += dpitch * 0.08;
          if (Math.abs(dyaw) < 0.008 && Math.abs(dpitch) < 0.008) {
            s.targetYaw = null;
            s.targetPitch = null;
          }
        } else {
          s.yaw += s.velYaw;
          s.pitch = Math.max(-1.05, Math.min(1.05, s.pitch + s.velPitch));
          s.velYaw *= 0.94;
          s.velPitch *= 0.94;
          if (s.autoRotate && Math.abs(s.velYaw) < 0.001) {
            s.yaw += 0.002;
          }
        }
      }

      ctx.clearRect(0, 0, w, h);

      // 1. Twinkling starfield
      STARS.forEach((star) => {
        const alpha = 0.25 + 0.45 * Math.abs(Math.sin(time * 0.0012 + star.phase));
        ctx.fillStyle = `rgba(224, 242, 254, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(star.x * w, star.y * h, star.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Outer atmospheric halo + orbiting particles
      const haloGrad = ctx.createRadialGradient(cx, cy, R * 0.84, cx, cy, R * 1.26);
      haloGrad.addColorStop(0, 'rgba(56, 189, 248, 0.26)');
      haloGrad.addColorStop(0.55, 'rgba(251, 146, 60, 0.08)');
      haloGrad.addColorStop(1, 'rgba(6, 17, 36, 0)');
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.26, 0, Math.PI * 2);
      ctx.fill();

      ORBIT_PARTICLES.forEach((p, idx) => {
        const a = p.angle + time * p.speed;
        const ox = cx + Math.cos(a) * R * p.radiusMult;
        const oy = cy + Math.sin(a) * R * (p.radiusMult * 0.92);
        const alpha = 0.35 + 0.35 * Math.sin(time * 0.002 + idx);
        ctx.fillStyle =
          idx % 2 === 0 ? `rgba(253, 186, 116, ${alpha})` : `rgba(125, 211, 252, ${alpha})`;
        ctx.beginPath();
        ctx.arc(ox, oy, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // 3. Ocean Sphere Body
      const sphereGrad = ctx.createRadialGradient(
        cx - R * 0.36,
        cy - R * 0.34,
        R * 0.08,
        cx,
        cy,
        R
      );
      sphereGrad.addColorStop(0, '#1d4f82');
      sphereGrad.addColorStop(0.55, '#0e294b');
      sphereGrad.addColorStop(1, '#061226');

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();
      ctx.clip();

      // 4. Graticule
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.1)';
      ctx.lineWidth = 0.8;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let penDown = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const pt = rotatePoint(latLonToVec(lat, lon), s.yaw, s.pitch);
          if (pt.z > 0) {
            const px = cx + pt.x * R;
            const py = cy - pt.y * R;
            if (!penDown) {
              ctx.moveTo(px, py);
              penDown = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            penDown = false;
          }
        }
        ctx.stroke();
      }
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let penDown = false;
        for (let lat = -84; lat <= 84; lat += 6) {
          const pt = rotatePoint(latLonToVec(lat, lon), s.yaw, s.pitch);
          if (pt.z > 0) {
            const px = cx + pt.x * R;
            const py = cy - pt.y * R;
            if (!penDown) {
              ctx.moveTo(px, py);
              penDown = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            penDown = false;
          }
        }
        ctx.stroke();
      }

      // 5. Continents
      CONTINENT_POLYGONS.forEach((ring) => {
        const densePoints = [];
        for (let i = 0; i < ring.length - 1; i++) {
          const [lon1, lat1] = ring[i];
          const [lon2, lat2] = ring[i + 1];
          const steps = 4;
          for (let k = 0; k < steps; k++) {
            const t = k / steps;
            const lon = lon1 + (lon2 - lon1) * t;
            const lat = lat1 + (lat2 - lat1) * t;
            densePoints.push(rotatePoint(latLonToVec(lat, lon), s.yaw, s.pitch));
          }
        }

        if (!densePoints.some((p) => p.z > 0.02)) return;

        ctx.beginPath();
        let started = false;
        densePoints.forEach((p) => {
          let x = p.x;
          let y = p.y;
          if (p.z < 0) {
            const len = Math.hypot(x, y) || 1;
            x /= len;
            y /= len;
          }
          const px = cx + x * R;
          const py = cy - y * R;
          if (!started) {
            ctx.moveTo(px, py);
            started = true;
          } else {
            ctx.lineTo(px, py);
          }
        });
        ctx.closePath();
        ctx.fillStyle = 'rgba(20, 110, 128, 0.72)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(253, 186, 116, 0.55)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      });

      const innerRim = ctx.createRadialGradient(cx, cy, R * 0.78, cx, cy, R);
      innerRim.addColorStop(0, 'rgba(56, 189, 248, 0)');
      innerRim.addColorStop(1, 'rgba(56, 189, 248, 0.24)');
      ctx.fillStyle = innerRim;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      ctx.restore();

      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // 6. Flight Routes & Animated Airplanes
      const allRoutesToDraw = [
        ...FLIGHT_ROUTES.map((r) => ({
          ...r,
          isPrimary: r.from === s.activeRouteFrom && r.to === s.activeRouteTo
        }))
      ];
      if (!allRoutesToDraw.some((r) => r.isPrimary)) {
        allRoutesToDraw.push({
          id: 'custom-active',
          from: s.activeRouteFrom,
          to: s.activeRouteTo,
          isPrimary: true
        });
      }

      allRoutesToDraw.forEach((route, idx) => {
        const src = GLOBE_HUBS.find((h) => h.id === route.from);
        const dst = GLOBE_HUBS.find((h) => h.id === route.to);
        if (!src || !dst) return;

        const vA = latLonToVec(src.lat, src.lon);
        const vB = latLonToVec(dst.lat, dst.lon);
        const arcPeak = route.isPrimary ? 0.17 : 0.085;
        const segments = 48;

        ctx.beginPath();
        let drawing = false;
        for (let i = 0; i <= segments; i++) {
          const t = i / segments;
          const base = slerpVec(vA, vB, t);
          const lift = 1 + Math.sin(Math.PI * t) * arcPeak;
          const rot = rotatePoint(
            { x: base.x * lift, y: base.y * lift, z: base.z * lift },
            s.yaw,
            s.pitch
          );

          if (rot.z > -0.05) {
            const px = cx + rot.x * R;
            const py = cy - rot.y * R;
            if (!drawing) {
              ctx.moveTo(px, py);
              drawing = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            drawing = false;
          }
        }

        if (route.isPrimary) {
          ctx.strokeStyle = 'rgba(253, 186, 116, 0.95)';
          ctx.lineWidth = 2.4;
          ctx.setLineDash([6, 4]);
          ctx.lineDashOffset = -(time * 0.025);
          ctx.stroke();
          ctx.setLineDash([]);
        } else {
          ctx.strokeStyle = 'rgba(125, 211, 252, 0.25)';
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }

        if (route.isPrimary || idx % 3 === 0) {
          const speed = route.isPrimary ? 0.00018 : 0.00011;
          const tPlane = (time * speed + idx * 0.27) % 1;
          const tAhead = Math.min(1, tPlane + 0.02);

          if (route.isPrimary) {
            ctx.beginPath();
            let wakeDraw = false;
            const wakeStart = Math.max(0, tPlane - 0.18);
            for (let k = 0; k <= 12; k++) {
              const tw = wakeStart + ((tPlane - wakeStart) * k) / 12;
              const bw = slerpVec(vA, vB, tw);
              const lw = 1 + Math.sin(Math.PI * tw) * arcPeak;
              const rw = rotatePoint({ x: bw.x * lw, y: bw.y * lw, z: bw.z * lw }, s.yaw, s.pitch);
              if (rw.z > 0) {
                const wx = cx + rw.x * R;
                const wy = cy - rw.y * R;
                if (!wakeDraw) {
                  ctx.moveTo(wx, wy);
                  wakeDraw = true;
                } else {
                  ctx.lineTo(wx, wy);
                }
              }
            }
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
            ctx.lineWidth = 3;
            ctx.stroke();
          }

          const bNow = slerpVec(vA, vB, tPlane);
          const lNow = 1 + Math.sin(Math.PI * tPlane) * arcPeak;
          const pNow = rotatePoint(
            { x: bNow.x * lNow, y: bNow.y * lNow, z: bNow.z * lNow },
            s.yaw,
            s.pitch
          );

          const bNext = slerpVec(vA, vB, tAhead);
          const lNext = 1 + Math.sin(Math.PI * tAhead) * arcPeak;
          const pNext = rotatePoint(
            { x: bNext.x * lNext, y: bNext.y * lNext, z: bNext.z * lNext },
            s.yaw,
            s.pitch
          );

          if (pNow.z > 0.02) {
            const sx = cx + pNow.x * R;
            const sy = cy - pNow.y * R;
            const nx = cx + pNext.x * R;
            const ny = cy - pNext.y * R;
            const angle = Math.atan2(ny - sy, nx - sx);
            drawPlaneIcon(
              sx,
              sy,
              angle,
              route.isPrimary ? 1.15 : 0.72,
              route.isPrimary ? '#fdba74' : '#7dd3fc'
            );
          }
        }
      });

      // 7. Destination Markers
      const projectedList = [];
      GLOBE_HUBS.forEach((hub, index) => {
        const rot = rotatePoint(latLonToVec(hub.lat, hub.lon), s.yaw, s.pitch);
        if (rot.z <= 0.04) return;

        const sx = cx + rot.x * R;
        const sy = cy - rot.y * R;
        const isSelected =
          hub.id === s.activeHubId || hub.id === s.activeRouteFrom || hub.id === s.activeRouteTo;
        projectedList.push({ id: hub.id, sx, sy });

        const pulse = (time * 0.0018 + index * 0.4) % 1;
        ctx.beginPath();
        ctx.arc(sx, sy, 4 + pulse * (isSelected ? 15 : 9), 0, Math.PI * 2);
        ctx.strokeStyle = isSelected
          ? `rgba(253, 186, 116, ${(1 - pulse) * 0.85})`
          : `rgba(125, 211, 252, ${(1 - pulse) * 0.5})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(sx, sy, isSelected ? 5.4 : 3.6, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? '#fb923c' : '#7dd3fc';
        ctx.fill();
        ctx.strokeStyle = '#061226';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.font = isSelected
          ? '600 12px "Plus Jakarta Sans", sans-serif'
          : '500 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = isSelected ? '#ffffff' : 'rgba(224, 242, 254, 0.88)';
        ctx.fillText(hub.name, sx + 9, sy + 4);
      });
      s.projectedHubs = projectedList;

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handlePointerDown = (e) => {
    const s = stateRef.current;
    s.isDragging = true;
    s.targetYaw = null;
    s.targetPitch = null;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    s.dragDistance = 0;
  };

  const handlePointerMove = (e) => {
    const s = stateRef.current;
    if (!s.isDragging) return;
    const dx = e.clientX - s.lastX;
    const dy = e.clientY - s.lastY;
    s.dragDistance += Math.hypot(dx, dy);
    s.yaw += dx * 0.0065;
    s.pitch = Math.max(-1.05, Math.min(1.05, s.pitch + dy * 0.0065));
    s.velYaw = dx * 0.003;
    s.velPitch = dy * 0.003;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
  };

  const handlePointerUp = (e) => {
    const s = stateRef.current;
    s.isDragging = false;

    if (s.dragDistance < 6 && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      let nearest = null;
      let minDist = 28;
      s.projectedHubs.forEach((hub) => {
        const d = Math.hypot(hub.sx - x, hub.sy - y);
        if (d < minDist) {
          minDist = d;
          nearest = hub;
        }
      });
      if (nearest) {
        setActiveHubId(nearest.id);
        setShowHubPopup(true);
        const hubObj = GLOBE_HUBS.find((h) => h.id === nearest.id);
        if (hubObj) focusOnLatLon(hubObj.lat, hubObj.lon);
      }
    }
  };

  return (
    <section id="globe" className="section-band bg-surface-aqua">
      <div className="container">
        <div
          ref={sectionRef}
          className={`row align-items-end mb-4 reveal-block ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="col-lg-7">
            <span className="eyebrow-pill mb-2">
              <Icon name="globe" size={13} /> Interactive 3D Flight Atlas
            </span>
            <h2 className="section-heading mb-2">
              Spin the Earth. Follow <em>Every Flight Arc.</em>
            </h2>
            <p className="text-body-muted mb-0" style={{ maxWidth: '610px' }}>
              Drag the 3D globe in any direction, tap a glowing city beacon to reveal its preview
              card, or launch a custom flight corridor across continents.
            </p>
          </div>
          <div className="col-lg-5 text-lg-end mt-3 mt-lg-0">
            <button
              type="button"
              className="btn-outline-navy"
              onClick={() => setAutoRotate((prev) => !prev)}
            >
              <Icon name="compass" size={16} />
              {autoRotate ? 'Pause Auto-Spin' : 'Resume Auto-Spin'}
            </button>
          </div>
        </div>

        <div className="row g-4 align-items-stretch">
          {/* Interactive 3D Canvas Globe */}
          <div className="col-lg-7">
            <div ref={wrapperRef} className="globe-canvas-wrapper h-100 d-flex flex-column justify-content-between">
              <div className="globe-overlay-top">
                <div className="globe-route-chip d-flex align-items-center gap-2">
                  <span className="text-warning">
                    <Icon name="plane" size={14} />
                  </span>
                  <span>
                    <strong>{fromHub.code}</strong> → <strong>{toHub.code}</strong> •{' '}
                    {activeRoute.duration}
                  </span>
                </div>
                <div className="globe-route-chip text-white text-opacity-75">
                  Drag to rotate • Click any city beacon
                </div>
              </div>

              <canvas
                ref={canvasRef}
                data-cursor="DRAG"
                className="globe-canvas"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={() => {
                  stateRef.current.isDragging = false;
                }}
              />

              {/* White Floating Destination Quick-Popup */}
              {showHubPopup && matchingDestination && (
                <div className="globe-floating-popup" key={matchingDestination.id}>
                  <button
                    type="button"
                    className="globe-popup-close"
                    onClick={() => setShowHubPopup(false)}
                    aria-label="Dismiss globe destination preview"
                  >
                    <Icon name="close" size={13} />
                  </button>
                  <div className="d-flex align-items-center gap-3">
                    <SmartImage
                      src={matchingDestination.image}
                      alt={matchingDestination.name}
                      width="64"
                      height="64"
                      className="rounded-3 object-fit-cover flex-shrink-0"
                    />
                    <div className="overflow-hidden flex-grow-1">
                      <div className="small text-teal-accent fw-bold" style={{ fontSize: '0.68rem' }}>
                        {matchingDestination.country} • {matchingDestination.code}
                      </div>
                      <div className="fw-bold text-ink text-truncate">
                        {matchingDestination.name}
                      </div>
                      <div className="small text-body-muted text-truncate">
                        {matchingDestination.flightTime} •{' '}
                        <span className="text-coral-accent fw-bold">
                          {formatPrice(matchingDestination.startingPrice, currency)}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="btn-brand py-0 px-3 mt-1"
                        style={{ fontSize: '0.72rem' }}
                        onClick={() => onSelectDestination(matchingDestination)}
                      >
                        Full Itinerary →
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Telemetry Strip */}
              <div className="p-3 border-top border-light border-opacity-10 d-flex flex-wrap align-items-center justify-content-between gap-2 bg-black bg-opacity-25 text-white">
                <div>
                  <span className="text-warning small text-uppercase fw-semibold d-block">
                    Focused Beacon
                  </span>
                  <span className="fw-semibold">
                    {focusedHub.name}, {focusedHub.country} ({focusedHub.code})
                  </span>
                </div>
                {matchingDestination && (
                  <button
                    type="button"
                    className="btn-brand py-1 px-3 small"
                    onClick={() => onSelectDestination(matchingDestination)}
                  >
                    Open {focusedHub.name} Popup <Icon name="arrow-right" size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Light Editorial Route Controls */}
          <div className="col-lg-5 d-flex flex-column gap-3">
            <form onSubmit={handleLaunchCustomFlight} className="globe-control-card">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <span className="text-teal-accent small text-uppercase fw-bold">
                  Launch Custom Flight Path
                </span>
                <Icon name="sparkles" size={16} className="text-coral-accent" />
              </div>
              <div className="row g-2 align-items-end">
                <div className="col-5">
                  <label className="form-label small text-body-muted mb-1">From Hub</label>
                  <select
                    className="form-select form-select-sm"
                    value={customFrom}
                    onChange={(e) => setCustomFrom(e.target.value)}
                  >
                    {GLOBE_HUBS.map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.name} ({h.code})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-5">
                  <label className="form-label small text-body-muted mb-1">To Destination</label>
                  <select
                    className="form-select form-select-sm"
                    value={customTo}
                    onChange={(e) => setCustomTo(e.target.value)}
                  >
                    {GLOBE_HUBS.map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.name} ({h.code})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-2 d-grid">
                  <button
                    type="submit"
                    className="btn-brand py-1 px-2"
                    title="Fly Route"
                    aria-label="Fly custom route"
                  >
                    <Icon name="plane" size={15} />
                  </button>
                </div>
              </div>
            </form>

            <div className="globe-control-card flex-grow-1 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h3 className="h5 font-display fw-bold mb-0 text-ink">Curated Sky Corridors</h3>
                  <span className="small text-teal-accent fw-semibold">{activeRoute.aircraft}</span>
                </div>

                <div className="d-flex flex-column gap-2">
                  {FLIGHT_ROUTES.slice(0, 5).map((route) => {
                    const src = GLOBE_HUBS.find((h) => h.id === route.from);
                    const dst = GLOBE_HUBS.find((h) => h.id === route.to);
                    const isActive = !isCustomMode && selectedRouteId === route.id;
                    return (
                      <button
                        key={route.id}
                        type="button"
                        className={`route-select-item ${isActive ? 'is-active' : ''}`}
                        onClick={() => handleSelectPresetRoute(route)}
                      >
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="fw-bold">
                            {src?.name} <span className="text-coral-accent mx-1">→</span>{' '}
                            {dst?.name}
                          </span>
                          <span className="route-stop-chip">{route.price}</span>
                        </div>
                        <div className="small text-body-muted mt-1 d-flex justify-content-between">
                          <span>{route.aircraft}</span>
                          <span>
                            {route.distance} • {route.duration}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-3 pt-2 border-top d-flex justify-content-between align-items-center small text-body-muted">
                <span>Great-circle animated paths</span>
                <span className="text-teal-accent fw-bold">{activeRoute.distance}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
