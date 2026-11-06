import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  createGhostMaterial,
  createTargetGlowShellMaterial,
  createTargetOpaqueMaterial,
} from "./aether-shaders";
import type { AetherDeckManifest } from "./decks-manifest";
import { loadDeckGeometry, type DecodedDeckModel } from "./model-loader";

export interface AetherViewport3DProps {
  deck: AetherDeckManifest;
  activeTermIndex: number;
  wordProgressRatio: number;
  resetTrigger?: number;
}

interface PartNodes {
  partIndex: number;
  ghostMesh: THREE.Mesh;
  targetMesh: THREE.Mesh;
  glowMesh: THREE.Mesh;
  centroid: THREE.Vector3;
}

function shortestAngleDelta(from: number, to: number): number {
  let diff = ((to - from + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

export function AetherViewport3D({
  deck,
  activeTermIndex,
  wordProgressRatio,
  resetTrigger = 0,
}: AetherViewport3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [meshStats, setMeshStats] = useState<{
    parts: number;
    verts: number;
  } | null>(null);

  // Store mutable interaction & rotation state in a ref so RAF runs at 60/120fps without React re-renders
  const stateRef = useRef({
    yaw: 0.35,
    pitch: 0.14,
    velYaw: 0,
    velPitch: 0,
    targetYaw: 0.35,
    targetPitch: 0.14,
    autoAlignActive: true,
    isDragging: false,
    lastPointerX: 0,
    lastPointerY: 0,
    zoomDistance: 1.55,
    pulseIntensity: 0,
    activeParts: new Set<number>(),
    partNodes: [] as PartNodes[],
  });

  // Update active target parts and compute auto-alignment angles whenever deck or activeTermIndex changes
  useEffect(() => {
    const st = stateRef.current;
    const term = deck.terms[activeTermIndex];
    const nextSet = new Set<number>(term ? term.parts : []);
    st.activeParts = nextSet;

    // Update visibility of ghost vs target + glow shell
    for (const node of st.partNodes) {
      const isTarget = nextSet.has(node.partIndex);
      node.targetMesh.visible = isTarget;
      node.glowMesh.visible = isTarget;
      node.ghostMesh.visible = !isTarget;
    }

    // Compute combined centroid of all parts belonging to this anatomical term
    if (term && term.parts.length > 0) {
      let cx = 0;
      let cy = 0;
      let cz = 0;
      let count = 0;
      for (const pIdx of term.parts) {
        const meta = deck.parts[pIdx];
        if (meta && meta.c) {
          cx += meta.c[0];
          cy += meta.c[1];
          cz += meta.c[2];
          count++;
        }
      }
      if (count > 0) {
        cx /= count;
        cy /= count;
        cz /= count;
        const horiz = Math.hypot(cx, cz);
        // Aim the front (+Z camera at [0, 0, dist]) toward the part centroid by rotating the anatomical group
        const desiredYaw =
          horiz > 0.025 ? -Math.atan2(cx, cz) : 0.28;
        const desiredPitch = Math.max(
          -0.52,
          Math.min(0.55, Math.atan2(cy, Math.max(horiz, 0.18)) * 0.65)
        );
        st.targetYaw = desiredYaw;
        st.targetPitch = desiredPitch;
        st.velYaw = 0;
        st.velPitch = 0;
        st.autoAlignActive = true;
        st.pulseIntensity = 1.0;
      }
    }
  }, [deck, activeTermIndex, resetTrigger]);

  // Boost subtle target glow as letters are typed
  useEffect(() => {
    stateRef.current.pulseIntensity = Math.min(1.0, 0.35 + wordProgressRatio * 0.65);
  }, [wordProgressRatio]);

  // Load 3D binary/Base64 model and wire Three.js dual-viewport renderer
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let cancelled = false;
    let rafId = 0;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.autoClear = false;

    const scene = new THREE.Scene();
    const anatomyGroup = new THREE.Group();
    scene.add(anatomyGroup);

    // Subtle radiological spatial reference ring at base
    const ringGeo = new THREE.RingGeometry(0.46, 0.465, 64);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x8494a8,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
    });
    const baseRing = new THREE.Mesh(ringGeo, ringMat);
    baseRing.position.y = -0.52;
    scene.add(baseRing);

    const mainCamera = new THREE.PerspectiveCamera(34, 1, 0.1, 20);
    mainCamera.position.set(0, 0.02, 1.58);
    mainCamera.lookAt(0, 0, 0);

    const sideCamera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
    sideCamera.position.set(0, 0.02, 1.62);
    sideCamera.lookAt(0, 0, 0);

    const ghostMaterial = createGhostMaterial();
    const targetMaterial = createTargetOpaqueMaterial();
    const glowMaterial = createTargetGlowShellMaterial();

    const resize = () => {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      renderer.setSize(w, h, false);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    setLoading(true);
    setLoadError(null);

    loadDeckGeometry(deck)
      .then((decoded: DecodedDeckModel) => {
        if (cancelled) return;

        // Clear any prior children
        while (anatomyGroup.children.length > 0) {
          anatomyGroup.remove(anatomyGroup.children[0]);
        }

        const nodes: PartNodes[] = [];
        let totalVerts = 0;

        for (const part of decoded.parts) {
          const posAttr = part.geometry.getAttribute("position");
          if (posAttr) totalVerts += posAttr.count;

          const ghostMesh = new THREE.Mesh(part.geometry, ghostMaterial);
          ghostMesh.renderOrder = 1;

          const targetMesh = new THREE.Mesh(part.geometry, targetMaterial);
          targetMesh.renderOrder = 2;

          const glowMesh = new THREE.Mesh(part.geometry, glowMaterial);
          glowMesh.renderOrder = 3;

          const isTarget = stateRef.current.activeParts.has(part.partIndex);
          targetMesh.visible = isTarget;
          glowMesh.visible = isTarget;
          ghostMesh.visible = !isTarget;

          anatomyGroup.add(ghostMesh);
          anatomyGroup.add(targetMesh);
          anatomyGroup.add(glowMesh);

          nodes.push({
            partIndex: part.partIndex,
            ghostMesh,
            targetMesh,
            glowMesh,
            centroid: part.centroid,
          });
        }

        stateRef.current.partNodes = nodes;
        setMeshStats({ parts: decoded.parts.length, verts: totalVerts });
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setLoadError(
          err instanceof Error ? err.message : "Modell konnte nicht geladen werden"
        );
        setLoading(false);
      });

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let clock = performance.now();

    const animate = (now: number) => {
      if (cancelled) return;
      const dt = Math.min(0.05, (now - clock) / 1000);
      clock = now;

      const st = stateRef.current;

      if (!st.isDragging) {
        if (st.autoAlignActive) {
          const dYaw = shortestAngleDelta(st.yaw, st.targetYaw);
          const dPitch = st.targetPitch - st.pitch;
          const lerpFactor = reduceMotion ? 1.0 : Math.min(1, dt * 6.5);
          st.yaw += dYaw * lerpFactor;
          st.pitch += dPitch * lerpFactor;
          if (Math.abs(dYaw) < 0.002 && Math.abs(dPitch) < 0.002) {
            st.autoAlignActive = false;
          }
        } else {
          // Apply rotational inertia after drag release
          st.yaw += st.velYaw;
          st.pitch = Math.max(
            -1.15,
            Math.min(1.15, st.pitch + st.velPitch)
          );
          st.velYaw *= 0.93;
          st.velPitch *= 0.93;
          // Gentle micro-idle drift when completely still so the X-ray feels alive
          if (
            !reduceMotion &&
            Math.abs(st.velYaw) < 0.0001 &&
            Math.abs(st.velPitch) < 0.0001
          ) {
            st.yaw += dt * 0.045;
          }
        }
      }

      // Decay target highlight pulse smoothly
      st.pulseIntensity = Math.max(0, st.pulseIntensity - dt * 0.9);
      targetMaterial.uniforms.uPulse.value = st.pulseIntensity;
      glowMaterial.uniforms.uIntensity.value =
        0.48 + 0.24 * Math.sin(now * 0.0032) + st.pulseIntensity * 0.28;

      const canvasWidth = canvas.clientWidth || 1;
      const canvasHeight = canvas.clientHeight || 1;

      renderer.clear();
      renderer.setScissorTest(true);

      // 1. Primary Viewport (Full Zone 1 area)
      anatomyGroup.rotation.set(st.pitch, st.yaw, 0, "XYZ");
      mainCamera.position.z = st.zoomDistance;
      mainCamera.aspect = canvasWidth / canvasHeight;
      mainCamera.updateProjectionMatrix();

      renderer.setViewport(0, 0, canvasWidth, canvasHeight);
      renderer.setScissor(0, 0, canvasWidth, canvasHeight);
      renderer.render(scene, mainCamera);

      // 2. Secondary Perspective (+90° yaw) on the right edge per AETHER spec:
      // "Zweitperspektive (90°) am rechten Rand"
      const isCompact = canvasWidth < 640;
      const pipWidth = isCompact
        ? Math.round(Math.min(118, canvasWidth * 0.28))
        : Math.round(Math.min(188, canvasWidth * 0.22));
      const pipHeight = isCompact
        ? Math.round(Math.min(148, canvasHeight * 0.36))
        : Math.round(Math.min(228, canvasHeight * 0.48));
      const pipRightMargin = isCompact ? 12 : 20;
      const pipX = canvasWidth - pipWidth - pipRightMargin;
      const pipY = Math.round((canvasHeight - pipHeight) * 0.5);

      if (pipX > 40 && pipHeight > 60) {
        anatomyGroup.rotation.set(
          st.pitch,
          st.yaw + Math.PI * 0.5,
          0,
          "XYZ"
        );
        sideCamera.position.z = st.zoomDistance * 1.06;
        sideCamera.aspect = pipWidth / pipHeight;
        sideCamera.updateProjectionMatrix();

        renderer.setViewport(pipX, pipY, pipWidth, pipHeight);
        renderer.setScissor(pipX, pipY, pipWidth, pipHeight);
        renderer.clearDepth();
        renderer.render(scene, sideCamera);
      }

      renderer.setScissorTest(false);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      ringGeo.dispose();
      ringMat.dispose();
      ghostMaterial.dispose();
      targetMaterial.dispose();
      glowMaterial.dispose();
      renderer.dispose();
    };
  }, [deck]);

  // Pointer drag + wheel zoom handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = stateRef.current;
    st.isDragging = true;
    st.autoAlignActive = false;
    st.lastPointerX = e.clientX;
    st.lastPointerY = e.clientY;
    st.velYaw = 0;
    st.velPitch = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = stateRef.current;
    if (!st.isDragging) return;
    const dx = e.clientX - st.lastPointerX;
    const dy = e.clientY - st.lastPointerY;
    st.lastPointerX = e.clientX;
    st.lastPointerY = e.clientY;

    const sensitivity = 0.0075;
    st.velYaw = dx * sensitivity;
    st.velPitch = dy * sensitivity;
    st.yaw += st.velYaw;
    st.pitch = Math.max(-1.15, Math.min(1.15, st.pitch + st.velPitch));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = stateRef.current;
    if (!st.isDragging) return;
    st.isDragging = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    // Allow normal page scroll unless user holds Shift or zooms directly inside fullscreen canvas
    if (!e.shiftKey) return;
    e.preventDefault();
    const st = stateRef.current;
    st.zoomDistance = Math.max(
      0.95,
      Math.min(2.35, st.zoomDistance + e.deltaY * 0.0012)
    );
  };

  const handleRealignTarget = () => {
    const st = stateRef.current;
    st.autoAlignActive = true;
    st.pulseIntensity = 1.0;
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      className="aether-zone1-stage relative w-full h-full select-none cursor-grab active:cursor-grabbing overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
        aria-label={`3D Röntgen-Ansicht: ${deck.title} (${deck.de})`}
      />

      {/* Secondary 90-degree viewport HUD frame on the right edge */}
      <div
        aria-hidden="true"
        className="aether-pip-hud pointer-events-none absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-[118px] h-[148px] sm:w-[188px] sm:h-[228px] rounded-xl flex flex-col justify-between p-2.5"
      >
        <div className="flex items-center justify-between text-[10px] font-mono tracking-widest uppercase aether-text-muted">
          <span>ORTHO +90°</span>
          <span className="aether-pip-dot" />
        </div>
        <div className="flex items-center justify-between text-[9px] font-mono aether-text-muted opacity-75">
          <span>LAT. PROJ.</span>
          <span>SYNC</span>
        </div>
      </div>

      {/* Bottom-left micro telemetry & auto-align trigger */}
      <div className="absolute left-3 sm:left-5 bottom-2.5 flex items-center gap-2 z-10">
        <button
          type="button"
          onClick={handleRealignTarget}
          onPointerDown={(e) => e.stopPropagation()}
          className="aether-realign-btn px-2.5 py-1 rounded-md text-[11px] font-mono tracking-wider uppercase transition-transform active:scale-95"
          title="Kamera auf Zielstruktur zentrieren"
        >
          [ ZIEL ZENTRIEREN ]
        </button>
        {meshStats ? (
          <span className="hidden md:inline-block text-[10px] font-mono aether-text-muted opacity-70">
            {meshStats.parts} PARTS · {meshStats.verts.toLocaleString("de-DE")}{" "}
            VERTS · DRAG TO ROTATE
          </span>
        ) : null}
      </div>

      {/* Loading & error states */}
      {loading ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none aether-loading-scrim">
          <div className="aether-skeleton-ring mb-3" />
          <p className="text-xs font-mono tracking-widest uppercase aether-text-muted">
            LADE BODYPARTS3D MESH · {deck.title.toUpperCase()}...
          </p>
        </div>
      ) : null}

      {loadError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center aether-loading-scrim">
          <p className="text-sm font-mono aether-text-ink mb-2">
            FEHLER BEIM LADEN DER 3D-STRUKTUR
          </p>
          <p className="text-xs aether-text-muted max-w-md">{loadError}</p>
        </div>
      ) : null}
    </div>
  );
}
