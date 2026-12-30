import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export function NeuralSphere3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setFallbackMode(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 380;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 5.4;

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Fibonacci distribution for balanced geodesic neural nodes
    const nodeCount = width < 380 ? 78 : 112;
    const sphereRadius = 1.68;
    const nodePositions: THREE.Vector3[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;
      nodePositions.push(new THREE.Vector3(x * sphereRadius, y * sphereRadius, z * sphereRadius));
    }

    // Build neural connection edges between nearby nodes
    const lineVertices: number[] = [];
    const lineColors: number[] = [];
    const goldColor = new THREE.Color('#C6A66B');
    const emeraldColor = new THREE.Color('#527C69');
    const maxDistance = 0.88;

    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        const dist = nodePositions[i].distanceTo(nodePositions[j]);
        if (dist < maxDistance) {
          lineVertices.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z
          );
          const mix = (i + j) % 2 === 0 ? goldColor : emeraldColor;
          lineColors.push(mix.r, mix.g, mix.b, mix.r, mix.g, mix.b);
        }
      }
    }

    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVertices, 3));
    linesGeo.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 3));

    const linesMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.42,
    });
    const neuralWeb = new THREE.LineSegments(linesGeo, linesMat);
    rootGroup.add(neuralWeb);

    // Glowing nodes (alternating champagne gold & emerald glow)
    const goldNodeVerts: number[] = [];
    const emeraldNodeVerts: number[] = [];
    nodePositions.forEach((v, idx) => {
      if (idx % 2 === 0) {
        goldNodeVerts.push(v.x, v.y, v.z);
      } else {
        emeraldNodeVerts.push(v.x, v.y, v.z);
      }
    });

    const createGlowTexture = (inner: string, outer: string) => {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const ctx = c.getContext('2d');
      if (ctx) {
        const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
        grad.addColorStop(0, '#F5F2EA');
        grad.addColorStop(0.28, inner);
        grad.addColorStop(0.65, outer);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 64, 64);
      }
      const tex = new THREE.CanvasTexture(c);
      return tex;
    };

    const goldTex = createGlowTexture('rgba(198, 166, 107, 0.95)', 'rgba(198, 166, 107, 0.15)');
    const emeraldTex = createGlowTexture('rgba(82, 124, 105, 0.95)', 'rgba(82, 124, 105, 0.15)');

    const goldNodesGeo = new THREE.BufferGeometry();
    goldNodesGeo.setAttribute('position', new THREE.Float32BufferAttribute(goldNodeVerts, 3));
    const goldNodesMat = new THREE.PointsMaterial({
      size: 0.2,
      map: goldTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    rootGroup.add(new THREE.Points(goldNodesGeo, goldNodesMat));

    const emeraldNodesGeo = new THREE.BufferGeometry();
    emeraldNodesGeo.setAttribute('position', new THREE.Float32BufferAttribute(emeraldNodeVerts, 3));
    const emeraldNodesMat = new THREE.PointsMaterial({
      size: 0.22,
      map: emeraldTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    rootGroup.add(new THREE.Points(emeraldNodesGeo, emeraldNodesMat));

    // Inner core faint wireframe icosahedron
    const coreGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: '#527C69',
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // Subtle equatorial orbital rings matching reference screenshot
    const createOrbitRing = (radius: number, tiltX: number, tiltZ: number, opacity: number, color: string) => {
      const segments = 120;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
      const ring = new THREE.LineLoop(geo, mat);
      ring.rotation.x = tiltX;
      ring.rotation.z = tiltZ;
      return ring;
    };

    const ring1 = createOrbitRing(2.38, 1.32, 0.12, 0.35, '#C6A66B');
    const ring2 = createOrbitRing(2.65, 1.24, -0.18, 0.2, '#527C69');
    const ring3 = createOrbitRing(2.12, 0.45, 0.85, 0.22, '#C6A66B');
    scene.add(ring1, ring2, ring3);

    // Ambient stardust particles orbiting the sphere
    const dustCount = 90;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 1.9 + Math.random() * 1.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dustPositions[i * 3 + 1] = r * Math.cos(phi) * 0.65;
      dustPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.095,
      map: goldTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // Pointer interaction
    let targetX = 0;
    let targetY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetX = nx * 0.25;
      targetY = ny * 0.18;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (document.hidden) return;

      const t = clock.getElapsedTime();
      rootGroup.rotation.y = t * 0.14 + targetX;
      rootGroup.rotation.x += (targetY - rootGroup.rotation.x) * 0.04;
      coreMesh.rotation.y = -t * 0.22;
      coreMesh.rotation.z = t * 0.1;

      ring1.rotation.y = t * 0.08;
      ring2.rotation.y = -t * 0.06;
      ring3.rotation.y = t * 0.11;
      dustPoints.rotation.y = -t * 0.05;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      linesGeo.dispose();
      linesMat.dispose();
      goldNodesGeo.dispose();
      goldNodesMat.dispose();
      emeraldNodesGeo.dispose();
      emeraldNodesMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      goldTex.dispose();
      emeraldTex.dispose();
      ring1.geometry.dispose();
      ring2.geometry.dispose();
      ring3.geometry.dispose();
      renderer.dispose();
    };
  }, []);

  if (fallbackMode) {
    return (
      <div className="relative flex aspect-square w-full max-w-[440px] items-center justify-center">
        <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(82,124,105,0.28)_0%,rgba(198,166,107,0.08)_48%,transparent_72%)] blur-2xl" />
        <svg viewBox="0 0 360 360" className="relative h-full w-full" aria-label="AI Neural Sphere Graphic">
          <ellipse cx="180" cy="180" rx="160" ry="44" fill="none" stroke="#C6A66B" strokeOpacity="0.32" strokeWidth="1" />
          <ellipse cx="180" cy="180" rx="146" ry="38" fill="none" stroke="#527C69" strokeOpacity="0.35" strokeWidth="1" transform="rotate(-12 180 180)" />
          <circle cx="180" cy="180" r="108" fill="none" stroke="#C6A66B" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="180" cy="180" r="76" fill="none" stroke="#527C69" strokeOpacity="0.4" strokeWidth="1" />
          <polygon points="180,72 273,126 273,234 180,288 87,234 87,126" fill="none" stroke="#C6A66B" strokeOpacity="0.3" strokeWidth="1" />
          <line x1="180" y1="72" x2="180" y2="288" stroke="#527C69" strokeOpacity="0.3" />
          <line x1="87" y1="126" x2="273" y2="234" stroke="#C6A66B" strokeOpacity="0.25" />
          <line x1="273" y1="126" x2="87" y2="234" stroke="#C6A66B" strokeOpacity="0.25" />
          <circle cx="180" cy="180" r="5" fill="#C6A66B" />
          <circle cx="180" cy="72" r="4" fill="#C6A66B" />
          <circle cx="273" cy="126" r="4" fill="#527C69" />
          <circle cx="273" cy="234" r="4" fill="#C6A66B" />
          <circle cx="180" cy="288" r="4" fill="#527C69" />
          <circle cx="87" cy="234" r="4" fill="#C6A66B" />
          <circle cx="87" cy="126" r="4" fill="#527C69" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex aspect-square w-full max-w-[460px] items-center justify-center">
      {/* Subtle Emerald + Champagne Atmospheric Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(82,124,105,0.26)_0%,rgba(198,166,107,0.08)_46%,transparent_72%)] blur-2xl"
      />
      <div ref={containerRef} className="relative h-full w-full cursor-grab active:cursor-grabbing" />
    </div>
  );
}
