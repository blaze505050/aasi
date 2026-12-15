"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import * as THREE from "three";
import {
  Wind,
  Upload,
  Play,
  Pause,
  Download,
  Activity,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Check,
  Sparkles,
  FileCode2,
  Compass,
  Gauge,
  CreditCard,
  Brain,
} from "lucide-react";
import {
  ClientPanelSolver,
  CustomAirfoilProfile,
  PanelResult,
} from "../lib/aerodynamics/clientPanelSolver";
import {
  AirframeCategory,
  AircraftDesignSpec,
  CompiledFlightBundle,
  FlightBundleCompiler,
} from "../lib/aerodynamics/flightBundleCompiler";

export interface ActiveWingTelemetry {
  airframeName: string;
  nacaCode: string;
  aspectRatio: number;
  cruiseVelocityMs: number;
  alphaDeg: number;
  cl3d: number;
  cd3d: number;
  lOverD: number;
  stallSpeedMs: number;
  maxRangeKm: number;
  maxEnduranceMin: number;
  milF8785Rating: string;
  staticMarginPct: number;
}

interface VirtualWindTunnelStudioProps {
  apiBase?: string;
  onOpenPricing?: () => void;
  onAskCopilot?: (prompt: string) => void;
  onTelemetryUpdate?: (telemetry: ActiveWingTelemetry) => void;
}

export type AirframePreset =
  | "NACA_2412_WING"
  | "NACA_0012_SYMMETRIC"
  | "NACA_4412_ENDURANCE"
  | "ROCKET_AIRFRAME"
  | "SUPERSONIC_REENTRY"
  | "DRONE_ROTOR"
  | "CUSTOM_UPLOAD";

export const VirtualWindTunnelStudio: React.FC<VirtualWindTunnelStudioProps> = ({
  apiBase = "",
  onOpenPricing,
  onAskCopilot,
  onTelemetryUpdate,
}) => {
  // Center Workspace Sub-View
  const [centerView, setCenterView] = useState<"TUNNEL_3D" | "STABILITY_6DOF" | "CODE_BUNDLE">(
    "TUNNEL_3D"
  );

  // Airframe & Geometry State
  const [selectedPreset, setSelectedPreset] = useState<AirframePreset>("NACA_2412_WING");
  const [airframeType, setAirframeType] = useState<AirframeCategory>("vtol_quadplane");
  const [airframeName, setAirframeName] = useState("AASI_VTOL_Surveyor");
  const [nacaCode, setNacaCode] = useState("2412");
  const [customProfile, setCustomProfile] = useState<CustomAirfoilProfile | null>(null);
  const [customFileName, setCustomFileName] = useState<string | null>(null);
  const [stlInfo, setStlInfo] = useState<string | null>(null);

  // Flight & Sizing Conditions
  const [alphaDeg, setAlphaDeg] = useState(4.0);
  const [velocityMs, setVelocityMs] = useState(24.0);
  const [altitudeM, setAltitudeM] = useState(1200.0);
  const [aspectRatio, setAspectRatio] = useState(9.5);
  const [sweepDeg, setSweepDeg] = useState(4.0);
  const [dihedralDeg, setDihedralDeg] = useState(3.0);
  const [massKg, setMassKg] = useState(6.5);
  const [wingAreaM2, setWingAreaM2] = useState(0.68);
  const [cgMacRatio, setCgMacRatio] = useState(0.27);
  const [htailVolume, setHtailVolume] = useState(0.45);
  const [batteryWh, setBatteryWh] = useState(480);

  // 3D Controls & Export State
  const [isRunning, setIsRunning] = useState(true);
  const [showStreamlines, setShowStreamlines] = useState(true);
  const [showPressureContour, setShowPressureContour] = useState(true);
  const [smokeDensity] = useState(60);
  const [exporting, setExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [compiledBundle, setCompiledBundle] = useState<CompiledFlightBundle | null>(null);
  const [selectedBundleFile, setSelectedBundleFile] = useState<string>("");
  const [optimizationBanner, setOptimizationBanner] = useState<string | null>(null);

  // Live animation refs so Three.js loop never goes stale
  const liveAlphaRef = useRef(alphaDeg);
  const liveSweepRef = useRef(sweepDeg);
  const liveVelRef = useRef(velocityMs);
  const liveRunRef = useRef(isRunning);
  const liveShowStreamsRef = useRef(showStreamlines);

  useEffect(() => { liveAlphaRef.current = alphaDeg; }, [alphaDeg]);
  useEffect(() => { liveSweepRef.current = sweepDeg; }, [sweepDeg]);
  useEffect(() => { liveVelRef.current = velocityMs; }, [velocityMs]);
  useEffect(() => { liveRunRef.current = isRunning; }, [isRunning]);
  useEffect(() => { liveShowStreamsRef.current = showStreamlines; }, [showStreamlines]);

  // Three.js Refs
  const mountRef = useRef<HTMLDivElement>(null);
  const airframeMeshRef = useRef<THREE.Mesh | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const particlePositionsRef = useRef<Float32Array | null>(null);
  const particleSpeedsRef = useRef<Float32Array | null>(null);
  const animFrameIdRef = useRef<number | null>(null);

  const wingspanM = useMemo(
    () => Number(Math.sqrt(wingAreaM2 * aspectRatio).toFixed(2)),
    [wingAreaM2, aspectRatio]
  );

  // Standard Atmosphere (US Std 1976)
  const atmosphericProperties = useMemo(() => {
    const h = Math.max(0, altitudeM);
    const T0 = 288.15;
    const p0 = 101325;
    const L = 0.0065;
    const g = 9.80665;
    const R = 287.05287;
    const T = h <= 11000 ? T0 - L * h : 216.65;
    const p =
      h <= 11000
        ? p0 * Math.pow(T / T0, g / (R * L))
        : 22632.06 * Math.exp((-g * (h - 11000)) / (R * T));
    const rho = p / (R * T);
    const a = Math.sqrt(1.4 * R * T);
    const mu = (1.458e-6 * Math.pow(T, 1.5)) / (T + 110.4);
    const mach = velocityMs / a;
    const meanChord = Math.sqrt(wingAreaM2 / Math.max(1.0, aspectRatio));
    const reynolds = (rho * velocityMs * meanChord) / mu;
    const q = 0.5 * rho * velocityMs * velocityMs;

    return {
      T_k: T,
      rho_kg_m3: rho,
      mach: Number(mach.toFixed(3)),
      reynolds: Math.round(reynolds),
      dynamicPressure_pa: Number(q.toFixed(1)),
      meanChord_m: Number(meanChord.toFixed(3)),
    };
  }, [altitudeM, velocityMs, wingAreaM2, aspectRatio]);

  // Real Hess-Smith Panel Result at Current AoA
  const aeroResult: PanelResult = useMemo(() => {
    const res = ClientPanelSolver.solve(
      `NACA ${nacaCode}`,
      alphaDeg,
      atmosphericProperties.reynolds,
      atmosphericProperties.mach,
      aspectRatio,
      customProfile
    );
    const sweepRad = (sweepDeg * Math.PI) / 180.0;
    const clSwept = (res.cl_3d ?? res.cl) * Math.cos(sweepRad);
    const cdSwept = (res.cd_3d ?? res.cd) + 0.0018 * (1 - Math.cos(sweepRad));
    return {
      ...res,
      cl_3d: Number(clSwept.toFixed(4)),
      cd_3d: Number(cdSwept.toFixed(5)),
      l_over_d: Number((clSwept / Math.max(0.001, cdSwept)).toFixed(2)),
    };
  }, [nacaCode, customProfile, alphaDeg, atmosphericProperties, aspectRatio, sweepDeg]);

  // Dimensional Forces
  const forces = useMemo(() => {
    const q = atmosphericProperties.dynamicPressure_pa;
    const cl = aeroResult.cl_3d ?? aeroResult.cl;
    const cd = aeroResult.cd_3d ?? aeroResult.cd;
    const liftN = q * wingAreaM2 * cl;
    const dragN = q * wingAreaM2 * cd;
    const powerReqW = dragN * velocityMs;

    return {
      lift_n: Math.round(liftN),
      lift_kgf: (liftN / 9.80665).toFixed(2),
      drag_n: Math.round(dragN),
      drag_kgf: (dragN / 9.80665).toFixed(2),
      power_kw: (powerReqW / 1000.0).toFixed(3),
      power_w: Math.round(powerReqW),
      isStalled: Math.abs(alphaDeg) > 13.5,
    };
  }, [atmosphericProperties, wingAreaM2, aeroResult, velocityMs, alphaDeg]);

  // Compile full 6-DOF Flight Bundle whenever design spec changes
  const designSpec: AircraftDesignSpec = useMemo(
    () => ({
      airframeName,
      airframeType,
      nacaCode,
      customProfile,
      massKg,
      wingAreaM2,
      wingspanM,
      aspectRatio,
      sweepDeg,
      dihedralDeg,
      cgMacRatio,
      htailVolumeRatio: htailVolume,
      vtailVolumeRatio: 0.038,
      cruiseVelocityMs: velocityMs,
      altitudeM,
      batteryCapacityWh: batteryWh,
      propulsionEfficiency: 0.72,
      maxHoverThrustN: massKg * 9.80665 * 2.1,
    }),
    [
      airframeName,
      airframeType,
      nacaCode,
      customProfile,
      massKg,
      wingAreaM2,
      wingspanM,
      aspectRatio,
      sweepDeg,
      dihedralDeg,
      cgMacRatio,
      htailVolume,
      velocityMs,
      altitudeM,
      batteryWh,
    ]
  );

  useEffect(() => {
    let cancelled = false;
    FlightBundleCompiler.compile(designSpec).then((res) => {
      if (cancelled) return;
      setCompiledBundle(res);
      const fileKeys = Object.keys(res.files);
      setSelectedBundleFile((prev) => (prev && res.files[prev] ? prev : fileKeys[0] || ""));

      onTelemetryUpdate?.({
        airframeName: designSpec.airframeName,
        nacaCode: designSpec.nacaCode,
        aspectRatio: designSpec.aspectRatio,
        cruiseVelocityMs: designSpec.cruiseVelocityMs,
        alphaDeg,
        cl3d: aeroResult.cl_3d ?? aeroResult.cl,
        cd3d: aeroResult.cd_3d ?? aeroResult.cd,
        lOverD: aeroResult.l_over_d,
        stallSpeedMs: res.mission.stallSpeedMs,
        maxRangeKm: res.mission.maxRangeKm,
        maxEnduranceMin: res.mission.maxEnduranceMin,
        milF8785Rating: res.stability.milF8785Rating,
        staticMarginPct: res.stability.staticMarginPct,
      });
    });
    return () => {
      cancelled = true;
    };
  }, [designSpec]);

  // Initialize Three.js Scene
  useEffect(() => {
    if (centerView !== "TUNNEL_3D" || !mountRef.current) return;
    const width = mountRef.current.clientWidth || 720;
    const height = mountRef.current.clientHeight || 520;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1120);
    scene.fog = new THREE.FogExp2(0x0b1120, 0.028);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(-6.5, 3.2, 6.8);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.replaceChildren(renderer.domElement);

    const tunnelLength = 16;
    const tunnelWidth = 8;
    const tunnelHeight = 6;

    const gridHelper = new THREE.GridHelper(tunnelLength, 32, 0x334155, 0x1e293b);
    gridHelper.position.y = -tunnelHeight / 2;
    scene.add(gridHelper);

    const tunnelLine = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(tunnelLength, tunnelHeight, tunnelWidth)),
      new THREE.LineBasicMaterial({ color: 0x1e293b, transparent: true, opacity: 0.85 })
    );
    scene.add(tunnelLine);

    for (let y = -2; y <= 2; y += 2) {
      for (let z = -2.5; z <= 2.5; z += 2.5) {
        scene.add(
          new THREE.ArrowHelper(
            new THREE.Vector3(1, 0, 0),
            new THREE.Vector3(-tunnelLength / 2 + 0.5, y, z),
            1.1,
            0x94a3b8,
            0.25,
            0.1
          )
        );
      }
    }

    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.3);
    dirLight1.position.set(6, 12, 8);
    scene.add(dirLight1);
    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 0.45);
    dirLight2.position.set(-6, -4, -6);
    scene.add(dirLight2);

    // 3D Geometry from Custom Profile or NACA Code
    let airframeGeo: THREE.BufferGeometry;
    if (selectedPreset === "ROCKET_AIRFRAME") {
      airframeGeo = new THREE.CylinderGeometry(0.28, 0.42, 4.4, 32);
      airframeGeo.rotateZ(Math.PI / 2);
    } else if (selectedPreset === "SUPERSONIC_REENTRY") {
      airframeGeo = new THREE.ConeGeometry(1.3, 2.6, 32);
      airframeGeo.rotateZ(-Math.PI / 2);
    } else if (selectedPreset === "DRONE_ROTOR") {
      airframeGeo = new THREE.TorusGeometry(1.6, 0.08, 16, 64);
      airframeGeo.rotateX(Math.PI / 2);
    } else {
      const coords = customProfile
        ? { x: customProfile.x, y: customProfile.y }
        : ClientPanelSolver.generateNaca4(nacaCode, 44);
      const wingShape = new THREE.Shape();
      if (coords.x.length > 0) {
        wingShape.moveTo(coords.x[0] * 3 - 1.5, coords.y[0] * 3);
        for (let i = 1; i < coords.x.length; i++) {
          wingShape.lineTo(coords.x[i] * 3 - 1.5, coords.y[i] * 3);
        }
      }
      airframeGeo = new THREE.ExtrudeGeometry(wingShape, {
        depth: Math.min(6.4, Math.max(2.8, aspectRatio * 0.48)),
        bevelEnabled: true,
        bevelSegments: 3,
        steps: 2,
        bevelSize: 0.04,
        bevelThickness: 0.04,
      });
      airframeGeo.center();
    }

    const airframeMesh = new THREE.Mesh(
      airframeGeo,
      new THREE.MeshStandardMaterial({
        color: showPressureContour ? 0x38bdf8 : 0x64748b,
        roughness: 0.3,
        metalness: 0.78,
      })
    );
    scene.add(airframeMesh);
    airframeMeshRef.current = airframeMesh;

    // Streamline Particles
    const particleCount = smokeDensity * 35;
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const colors = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = -tunnelLength / 2 + Math.random() * tunnelLength;
      positions[i * 3 + 1] = (Math.random() - 0.5) * (tunnelHeight - 1);
      positions[i * 3 + 2] = (Math.random() - 0.5) * (tunnelWidth - 1);
      speeds[i] = 0.07 + Math.random() * 0.05;
      const isAmber = Math.random() < 0.16;
      colors[i * 3] = isAmber ? 0.96 : 0.85;
      colors[i * 3 + 1] = isAmber ? 0.62 : 0.9;
      colors[i * 3 + 2] = isAmber ? 0.05 : 0.95;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particleSystem = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({
        size: 0.06,
        vertexColors: true,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
      })
    );
    scene.add(particleSystem);
    particlesRef.current = particleSystem;
    particlePositionsRef.current = positions;
    particleSpeedsRef.current = speeds;

    // Mouse Orbit
    let isMouseDown = false;
    let prevX = 0;
    let prevY = 0;
    const onMouseDown = (e: MouseEvent) => {
      isMouseDown = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!isMouseDown) return;
      camera.position.x += (e.clientX - prevX) * 0.02;
      camera.position.y -= (e.clientY - prevY) * 0.02;
      prevX = e.clientX;
      prevY = e.clientY;
      camera.lookAt(0, 0, 0);
    };
    const onMouseUp = () => {
      isMouseDown = false;
    };
    const onWheel = (e: WheelEvent) => {
      camera.position.multiplyScalar(e.deltaY > 0 ? 1.05 : 0.95);
    };

    const dom = renderer.domElement;
    dom.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    dom.addEventListener("wheel", onWheel);

    const animate = () => {
      animFrameIdRef.current = requestAnimationFrame(animate);

      if (particlesRef.current) {
        particlesRef.current.visible = liveShowStreamsRef.current;
      }

      if (liveRunRef.current && particlePositionsRef.current && particleSpeedsRef.current) {
        const pos = particlePositionsRef.current;
        const spd = particleSpeedsRef.current;
        const velFactor = Math.max(0.5, liveVelRef.current / 24.0);
        for (let i = 0; i < particleCount; i++) {
          pos[i * 3] += spd[i] * velFactor;
          const px = pos[i * 3];
          const py = pos[i * 3 + 1];
          const pz = pos[i * 3 + 2];
          const distSq = px * px + py * py + pz * pz;
          if (distSq < 3.6 && distSq > 0.12) {
            pos[i * 3 + 1] += (py >= 0 ? 0.02 : -0.02) * (1.0 / distSq);
          }
          if (pos[i * 3] > tunnelLength / 2) {
            pos[i * 3] = -tunnelLength / 2;
            pos[i * 3 + 1] = (Math.random() - 0.5) * (tunnelHeight - 1);
            pos[i * 3 + 2] = (Math.random() - 0.5) * (tunnelWidth - 1);
          }
        }
        if (particlesRef.current) {
          particlesRef.current.geometry.attributes.position.needsUpdate = true;
        }
      }

      if (airframeMeshRef.current) {
        airframeMeshRef.current.rotation.z = -(liveAlphaRef.current * Math.PI) / 180.0;
        airframeMeshRef.current.rotation.y = (liveSweepRef.current * Math.PI) / 180.0;
      }

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!mountRef.current) return;
      const nw = mountRef.current.clientWidth;
      const nh = mountRef.current.clientHeight;
      camera.aspect = nw / Math.max(1, nh);
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      dom.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      dom.removeEventListener("wheel", onWheel);
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
      renderer.dispose();
    };
  }, [centerView, selectedPreset, nacaCode, customProfile, aspectRatio, showPressureContour]);

  // Real File Upload (.dat Selig/Lednicer + .stl 3D CAD)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCustomFileName(file.name);
    setSelectedPreset("CUSTOM_UPLOAD");
    setStlInfo(null);

    if (file.name.toLowerCase().endsWith(".stl")) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const buf = ev.target?.result as ArrayBuffer;
        if (buf) {
          const stats = ClientPanelSolver.parseStlGeometryStats(buf, file.name);
          setAspectRatio(Math.min(18, Math.max(2, stats.aspectRatio)));
          setWingAreaM2(Number((stats.estimatedSpanM * stats.estimatedChordM).toFixed(2)));
          setAirframeName(file.name.replace(/\.stl$/i, ""));
          setStlInfo(
            `STL CAD Ingested (${stats.triangleCount.toLocaleString()} tris • Span ${stats.estimatedSpanM}m • AR ${stats.aspectRatio})`
          );
        }
      };
      reader.readAsArrayBuffer(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      if (text) {
        const parsed = ClientPanelSolver.parseDatCoordinates(text, file.name.replace(/\.[^.]+$/, ""));
        setCustomProfile(parsed);
        setAirframeName(parsed.name.replace(/\s+/g, "_"));
      }
    };
    reader.readAsText(file);
  };

  // Auto-Optimize Wing + Tail + CG for Level 1 Handling & Max Range
  const handleAutoOptimize = () => {
    const prevRange = compiledBundle?.mission.maxRangeKm ?? 0;
    const prevEnd = compiledBundle?.mission.maxEnduranceMin ?? 0;
    const opt = FlightBundleCompiler.optimizeForLevel1AndRange(designSpec);
    setNacaCode(opt.nacaCode);
    setCustomProfile(null);
    setSelectedPreset("NACA_4412_ENDURANCE");
    setAspectRatio(opt.aspectRatio);
    setCgMacRatio(opt.cgMacRatio);
    setHtailVolume(opt.htailVolumeRatio);
    setDihedralDeg(opt.dihedralDeg);
    setOptimizationBanner(
      `Inverse Solver Applied NACA ${opt.nacaCode}, AR=${opt.aspectRatio}, CG=${(
        opt.cgMacRatio * 100
      ).toFixed(0)}% MAC → MIL-F-8785C Level 1 Locked (prev baseline ${prevRange} km / ${prevEnd} min)`
    );
    setTimeout(() => setOptimizationBanner(null), 9000);
  };

  // 1-Click Production ZIP Download (Client JSZip + Optional Backend Sync)
  const handleExportTurnkeyZip = async () => {
    if (!compiledBundle) return;
    setExporting(true);
    setExportSuccess(false);
    try {
      const zipBlob = await FlightBundleCompiler.buildZipBlob(compiledBundle);
      const url = window.URL.createObjectURL(zipBlob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `AASI_FlightBundle_${airframeName.replace(/[^a-zA-Z0-9_-]/g, "_")}.zip`;
      a.click();
      window.URL.revokeObjectURL(url);
      setExportSuccess(true);

      // Fire background usage tracking if backend URL configured
      if (apiBase) {
        fetch(`${apiBase}/api/v1/flight-compiler/record-export`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            airframe: airframeName,
            sha256: compiledBundle.sha256Digest,
          }),
        }).catch(() => {});
      }
    } finally {
      setExporting(false);
      setTimeout(() => setExportSuccess(false), 4000);
    }
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "315px 1fr 315px",
        height: "calc(100vh - 54px)",
        background: "var(--bg-primary, #f8fafc)",
        color: "var(--text-primary, #0f172a)",
        overflow: "hidden",
      }}
    >
      {/* ─── Left Sidebar: Airframe Geometry, CAD Upload & Controls ─── */}
      <aside
        style={{
          borderRight: "1px solid var(--border-color, #e2e8f0)",
          background: "var(--bg-secondary, #ffffff)",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          padding: "16px",
          overflowY: "auto",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "8px",
              background: "linear-gradient(135deg, #0284c7, #4f46e5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
            }}
          >
            <Wind size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: "0.92rem", fontWeight: 800, margin: 0, color: "#0f172a" }}>
              AeroForge Flight Compiler
            </h3>
            <p style={{ fontSize: "0.68rem", color: "#64748b", margin: 0 }}>
              CAD / Airfoil → 6-DOF → PX4 / OpenFOAM
            </p>
          </div>
        </div>

        {/* Airframe Platform Type */}
        <div>
          <label style={{ fontSize: "0.68rem", color: "#64748b", textTransform: "uppercase", fontWeight: 700 }}>
            Vehicle Architecture &amp; NACA Profile
          </label>
          <select
            value={airframeType}
            onChange={(e) => setAirframeType(e.target.value as AirframeCategory)}
            style={{
              width: "100%",
              marginTop: "6px",
              padding: "7px 10px",
              borderRadius: "6px",
              border: "1px solid #cbd5e1",
              background: "#ffffff",
              color: "#0f172a",
              fontSize: "0.78rem",
              fontWeight: 600,
            }}
          >
            <option value="vtol_quadplane">VTOL QuadPlane (Autopilot 13000)</option>
            <option value="fixed_wing">Fixed-Wing UAV / Glider (4001)</option>
            <option value="flying_wing">Flying Wing / Tailless</option>
            <option value="vtol_tiltrotor">eVTOL Tiltrotor</option>
          </select>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px", marginTop: "8px" }}>
            {[
              { id: "NACA_2412_WING", naca: "2412", label: "NACA 2412" },
              { id: "NACA_4412_ENDURANCE", naca: "4412", label: "NACA 4412" },
              { id: "NACA_0012_SYMMETRIC", naca: "0012", label: "NACA 0012" },
              { id: "DRONE_ROTOR", naca: "4415", label: "eVTOL 4415" },
            ].map((p) => {
              const active = !customProfile && nacaCode === p.naca && selectedPreset === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedPreset(p.id as AirframePreset);
                    setNacaCode(p.naca);
                    setCustomProfile(null);
                    setCustomFileName(null);
                    setStlInfo(null);
                  }}
                  style={{
                    padding: "6px 8px",
                    borderRadius: "6px",
                    background: active ? "#eef2ff" : "#f8fafc",
                    border: active ? "1px solid #4f46e5" : "1px solid #e2e8f0",
                    color: active ? "#4338ca" : "#334155",
                    fontSize: "0.73rem",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Real File Upload (.DAT / .STL) */}
        <div
          style={{
            border: "1px dashed #6366f1",
            borderRadius: "8px",
            padding: "11px",
            textAlign: "center",
            background: "#f8fafc",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
            <Upload size={14} color="#4f46e5" />
            <span style={{ fontSize: "0.76rem", fontWeight: 700, color: "#0f172a" }}>
              {customFileName || "Upload Custom .DAT or .STL"}
            </span>
          </div>
          {stlInfo ? (
            <div style={{ fontSize: "0.66rem", color: "#059669", fontWeight: 600, marginTop: "3px" }}>
              {stlInfo}
            </div>
          ) : (
            <div style={{ fontSize: "0.66rem", color: "#64748b", marginTop: "2px" }}>
              Selig/Lednicer .dat solved via 64-panel Hess-Smith
            </div>
          )}
          <label
            style={{
              display: "inline-block",
              marginTop: "7px",
              padding: "4px 10px",
              borderRadius: "5px",
              background: "#4f46e5",
              color: "#ffffff",
              fontSize: "0.7rem",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Choose File
            <input
              type="file"
              accept=".dat,.stl,.csv,.txt"
              style={{ display: "none" }}
              onChange={handleFileUpload}
            />
          </label>
        </div>

        {/* Sliders */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", borderTop: "1px solid #e2e8f0", paddingTop: "10px" }}>
          {[
            { label: "Angle of Attack (α)", val: `${alphaDeg.toFixed(1)}°`, min: -6, max: 18, step: 0.5, cur: alphaDeg, set: setAlphaDeg },
            { label: "Cruise Speed (U∞)", val: `${velocityMs} m/s`, min: 10, max: 90, step: 1, cur: velocityMs, set: setVelocityMs },
            { label: "Aspect Ratio (AR)", val: `${aspectRatio.toFixed(1)} (b=${wingspanM}m)`, min: 4, max: 18, step: 0.5, cur: aspectRatio, set: setAspectRatio },
            { label: "Vehicle Mass", val: `${massKg.toFixed(1)} kg`, min: 1.0, max: 50.0, step: 0.5, cur: massKg, set: setMassKg },
            { label: "Wing Area (S)", val: `${wingAreaM2.toFixed(2)} m²`, min: 0.2, max: 4.0, step: 0.04, cur: wingAreaM2, set: setWingAreaM2 },
            { label: "CG Location (% MAC)", val: `${(cgMacRatio * 100).toFixed(0)}%`, min: 0.15, max: 0.42, step: 0.01, cur: cgMacRatio, set: setCgMacRatio },
            { label: "Battery Pack", val: `${batteryWh} Wh`, min: 100, max: 2500, step: 20, cur: batteryWh, set: setBatteryWh },
          ].map((s) => (
            <div key={s.label}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.72rem" }}>
                <span style={{ color: "#475569", fontWeight: 600 }}>{s.label}</span>
                <strong style={{ color: "#0369a1", fontFamily: "var(--font-mono)" }}>{s.val}</strong>
              </div>
              <input
                type="range"
                min={s.min}
                max={s.max}
                step={s.step}
                value={s.cur}
                onChange={(e) => s.set(parseFloat(e.target.value))}
                style={{ width: "100%", marginTop: "3px", accentColor: "#4f46e5" }}
              />
            </div>
          ))}
        </div>

        {/* Inverse Auto-Optimizer + Export Bundle */}
        <div style={{ marginTop: "auto", paddingTop: "10px", borderTop: "1px solid #e2e8f0", display: "flex", flexDirection: "column", gap: "8px" }}>
          <button
            onClick={handleAutoOptimize}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              padding: "9px",
              borderRadius: "7px",
              background: "#eef2ff",
              border: "1px solid #818cf8",
              color: "#3730a3",
              fontSize: "0.76rem",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            <Sparkles size={14} />
            <span>Auto-Optimize Level 1 &amp; Range</span>
          </button>

          <button
            onClick={handleExportTurnkeyZip}
            disabled={exporting || !compiledBundle}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              padding: "11px",
              borderRadius: "8px",
              background: exportSuccess ? "#059669" : "linear-gradient(135deg, #4f46e5, #0284c7)",
              border: "none",
              color: "#ffffff",
              fontSize: "0.82rem",
              fontWeight: 700,
              cursor: exporting ? "wait" : "pointer",
              boxShadow: "0 4px 12px rgba(79, 70, 229, 0.28)",
            }}
          >
            {exportSuccess ? <Check size={16} /> : <Download size={16} />}
            <span>
              {exporting
                ? "Packing 11 Verified Files..."
                : exportSuccess
                ? "Downloaded Flight Bundle (.ZIP)"
                : "Download Flight Bundle (.ZIP)"}
            </span>
          </button>
        </div>
      </aside>

      {/* ─── Center Stage: 3 Switchable Workbench Views ─── */}
      <main style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>
        {/* Top Mode Bar */}
        <div
          style={{
            padding: "8px 16px",
            background: "#ffffff",
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            {[
              { id: "TUNNEL_3D", label: "3D Wind Tunnel & Cp", icon: <Wind size={13} /> },
              { id: "STABILITY_6DOF", label: "6-DOF Stability & MIL-F-8785C", icon: <Compass size={13} /> },
              { id: "CODE_BUNDLE", label: "PX4 / JSBSim / OpenFOAM Inspector", icon: <FileCode2 size={13} /> },
            ].map((t) => {
              const active = centerView === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setCenterView(t.id as any)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "6px 12px",
                    borderRadius: "7px",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    background: active ? "#0f172a" : "#f8fafc",
                    color: active ? "#ffffff" : "#475569",
                    border: active ? "1px solid #0f172a" : "1px solid #e2e8f0",
                  }}
                >
                  {t.icon}
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {onAskCopilot && (
              <button
                onClick={() =>
                  onAskCopilot(
                    `Analyze my ${airframeName} (NACA ${nacaCode}, AR=${aspectRatio}, U=${velocityMs} m/s) — explain its L/D=${aeroResult.l_over_d}, Static Margin=${compiledBundle?.stability.staticMarginPct}%, and how to improve range.`
                  )
                }
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  padding: "5px 10px",
                  borderRadius: "6px",
                  background: "#eef2ff",
                  border: "1px solid #c7d2fe",
                  color: "#4338ca",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                <Brain size={13} />
                <span>AI Wing Advisor</span>
              </button>
            )}
            {onOpenPricing && (
              <button
                onClick={onOpenPricing}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  padding: "5px 10px",
                  borderRadius: "6px",
                  background: "#fef3c7",
                  border: "1px solid #fcd34d",
                  color: "#92400e",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                <CreditCard size={13} />
                <span>Pro Cloud CFD</span>
              </button>
            )}
          </div>
        </div>

        {optimizationBanner && (
          <div
            style={{
              padding: "8px 16px",
              background: "#ecfdf5",
              borderBottom: "1px solid #a7f3d0",
              color: "#065f46",
              fontSize: "0.76rem",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <CheckCircle2 size={15} />
            <span>{optimizationBanner}</span>
          </div>
        )}

        {/* View 1: 3D Virtual Wind Tunnel */}
        {centerView === "TUNNEL_3D" && (
          <div style={{ position: "relative", flex: 1 }}>
            <div ref={mountRef} style={{ width: "100%", height: "100%", cursor: "grab" }} />

            <div
              style={{
                position: "absolute",
                top: "14px",
                left: "14px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                background: "rgba(15, 23, 42, 0.85)",
                padding: "7px 14px",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#e2e8f0",
                fontSize: "0.75rem",
              }}
            >
              <button
                onClick={() => setIsRunning(!isRunning)}
                style={{
                  background: "none",
                  border: "none",
                  color: isRunning ? "#34d399" : "#f59e0b",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {isRunning ? <Pause size={13} /> : <Play size={13} />}
                <span>{isRunning ? "Pause Flow" : "Resume Flow"}</span>
              </button>
              <label style={{ display: "flex", alignItems: "center", gap: "5px", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={showStreamlines}
                  onChange={(e) => setShowStreamlines(e.target.checked)}
                />
                <span>Streamlines</span>
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: "5px", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={showPressureContour}
                  onChange={(e) => setShowPressureContour(e.target.checked)}
                />
                <span>Cp Tint</span>
              </label>
            </div>

            <div
              style={{
                position: "absolute",
                bottom: "14px",
                left: "14px",
                background: "rgba(15, 23, 42, 0.88)",
                padding: "9px 14px",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#f8fafc",
                fontSize: "0.72rem",
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <span>Hess-Smith 64-Panel Boundary Element Solver</span>
              <span style={{ color: "#38bdf8", fontFamily: "var(--font-mono)" }}>
                Drag to orbit • Scroll to zoom
              </span>
            </div>
          </div>
        )}

        {/* View 2: 6-DOF Stability & MIL-F-8785C */}
        {centerView === "STABILITY_6DOF" && compiledBundle && (
          <div style={{ flex: 1, overflowY: "auto", padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div
              style={{
                padding: "14px 18px",
                borderRadius: "10px",
                background:
                  compiledBundle.stability.milF8785Rating.startsWith("LEVEL 1")
                    ? "#ecfdf5"
                    : compiledBundle.stability.milF8785Rating.startsWith("LEVEL 2")
                    ? "#fffbeb"
                    : "#fef2f2",
                border: `1px solid ${
                  compiledBundle.stability.milF8785Rating.startsWith("LEVEL 1")
                    ? "#6ee7b7"
                    : compiledBundle.stability.milF8785Rating.startsWith("LEVEL 2")
                    ? "#fcd34d"
                    : "#fca5a5"
                }`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
              }}
            >
              <div>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", color: "#475569" }}>
                  MIL-F-8785C / MIL-STD-1797 Flying Qualities Assessment
                </div>
                <div style={{ fontSize: "1.05rem", fontWeight: 800, color: "#0f172a", marginTop: "2px" }}>
                  {compiledBundle.stability.milF8785Rating} — Static Margin {compiledBundle.stability.staticMarginPct}% MAC
                </div>
                <div style={{ fontSize: "0.76rem", color: "#334155", marginTop: "2px" }}>
                  {compiledBundle.stability.handlingDiagnostic}
                </div>
              </div>
              {!compiledBundle.stability.milF8785Rating.startsWith("LEVEL 1") && (
                <button
                  onClick={handleAutoOptimize}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "7px",
                    background: "#0f172a",
                    color: "#ffffff",
                    border: "none",
                    fontSize: "0.74rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                  }}
                >
                  Auto-Fix to Level 1
                </button>
              )}
            </div>

            {/* Dynamic Modes */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
              {[
                {
                  title: "Short-Period Pitch Mode",
                  freq: `${compiledBundle.stability.shortPeriodFreqRadS} rad/s`,
                  zeta: `${compiledBundle.stability.shortPeriodDamping}`,
                  target: "Target ζ ≥ 0.35 (Level 1)",
                },
                {
                  title: "Phugoid Long-Period",
                  freq: `${compiledBundle.stability.phugoidFreqRadS} rad/s`,
                  zeta: `${compiledBundle.stability.phugoidDamping}`,
                  target: "Target ζ ≥ 0.04",
                },
                {
                  title: "Dutch Roll Lateral-Dir",
                  freq: `${compiledBundle.stability.dutchRollFreqRadS} rad/s`,
                  zeta: `${compiledBundle.stability.dutchRollDamping}`,
                  target: "Target ζ ≥ 0.08",
                },
              ].map((m) => (
                <div
                  key={m.title}
                  style={{
                    background: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "10px",
                    padding: "14px",
                  }}
                >
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#64748b" }}>{m.title}</div>
                  <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "#0f172a", marginTop: "4px", fontFamily: "var(--font-mono)" }}>
                    ζ = {m.zeta} | ω = {m.freq}
                  </div>
                  <div style={{ fontSize: "0.68rem", color: "#059669", marginTop: "3px" }}>{m.target}</div>
                </div>
              ))}
            </div>

            {/* Complete Stability Derivatives Grid */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "16px" }}>
              <div style={{ fontSize: "0.78rem", fontWeight: 800, color: "#0f172a", marginBottom: "10px" }}>
                Full 6-DOF Aerodynamic &amp; Control Derivatives (Etkin / Roskam Formulation)
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", fontSize: "0.74rem" }}>
                {[
                  { k: "CL_0", v: compiledBundle.stability.cl0 },
                  { k: "CL_alpha (/rad)", v: compiledBundle.stability.clAlphaPerRad },
                  { k: "CD_0", v: compiledBundle.stability.cd0 },
                  { k: "Induced K", v: compiledBundle.stability.oswaldK },
                  { k: "Cm_alpha (/rad)", v: compiledBundle.stability.cmAlphaPerRad },
                  { k: "Cm_q (Pitch Damp)", v: compiledBundle.stability.cmQPerRad },
                  { k: "Cm_de (Elevator)", v: compiledBundle.stability.cmDeltaEPerRad },
                  { k: "CY_beta (/rad)", v: compiledBundle.stability.cyBetaPerRad },
                  { k: "Cl_beta (Dihedral)", v: compiledBundle.stability.clBetaPerRad },
                  { k: "Cl_p (Roll Damp)", v: compiledBundle.stability.clPPerRad },
                  { k: "Cn_beta (Weathercock)", v: compiledBundle.stability.cnBetaPerRad },
                  { k: "Cn_r (Yaw Damp)", v: compiledBundle.stability.cnRPerRad },
                ].map((d) => (
                  <div key={d.k} style={{ padding: "8px 10px", background: "#f8fafc", borderRadius: "6px", border: "1px solid #e2e8f0" }}>
                    <div style={{ color: "#64748b", fontSize: "0.68rem" }}>{d.k}</div>
                    <div style={{ fontWeight: 800, color: "#0f172a", fontFamily: "var(--font-mono)" }}>{d.v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Polar Sweep Table (-8 to +22 deg) */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "16px" }}>
              <div style={{ fontSize: "0.78rem", fontWeight: 800, color: "#0f172a", marginBottom: "8px" }}>
                Full Envelope Polar Table (Viterna Post-Stall Continuous: -8° to +22°)
              </div>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.74rem", fontFamily: "var(--font-mono)" }}>
                  <thead>
                    <tr style={{ background: "#f1f5f9", color: "#334155" }}>
                      <th style={{ padding: "6px 10px", textAlign: "left" }}>Alpha (°)</th>
                      <th style={{ padding: "6px 10px", textAlign: "left" }}>CL (3D)</th>
                      <th style={{ padding: "6px 10px", textAlign: "left" }}>CD (3D)</th>
                      <th style={{ padding: "6px 10px", textAlign: "left" }}>Cm (c/4)</th>
                      <th style={{ padding: "6px 10px", textAlign: "left" }}>L/D</th>
                    </tr>
                  </thead>
                  <tbody>
                    {compiledBundle.polar.map((row) => (
                      <tr key={row.alphaDeg} style={{ borderTop: "1px solid #e2e8f0" }}>
                        <td style={{ padding: "5px 10px", fontWeight: 700 }}>{row.alphaDeg}°</td>
                        <td style={{ padding: "5px 10px", color: "#0284c7" }}>{row.cl3d}</td>
                        <td style={{ padding: "5px 10px", color: "#d97706" }}>{row.cd3d}</td>
                        <td style={{ padding: "5px 10px" }}>{row.cm}</td>
                        <td style={{ padding: "5px 10px", color: "#059669", fontWeight: 700 }}>{row.lOverD}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* View 3: Production Autopilot, JSBSim, DATCOM & OpenFOAM File Inspector */}
        {centerView === "CODE_BUNDLE" && compiledBundle && (
          <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
            <div style={{ width: "240px", borderRight: "1px solid #e2e8f0", background: "#f8fafc", padding: "12px", overflowY: "auto" }}>
              <div style={{ fontSize: "0.7rem", fontWeight: 800, color: "#64748b", textTransform: "uppercase", marginBottom: "8px" }}>
                Compiled Export Bundle ({Object.keys(compiledBundle.files).length} Files)
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                {Object.keys(compiledBundle.files).map((path) => (
                  <button
                    key={path}
                    onClick={() => setSelectedBundleFile(path)}
                    style={{
                      padding: "7px 9px",
                      borderRadius: "6px",
                      textAlign: "left",
                      fontSize: "0.71rem",
                      fontFamily: "var(--font-mono)",
                      cursor: "pointer",
                      background: selectedBundleFile === path ? "#4f46e5" : "#ffffff",
                      color: selectedBundleFile === path ? "#ffffff" : "#334155",
                      border: selectedBundleFile === path ? "1px solid #4f46e5" : "1px solid #e2e8f0",
                      wordBreak: "break-all",
                    }}
                  >
                    {path}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "#0f172a", color: "#e2e8f0" }}>
              <div style={{ padding: "10px 16px", background: "#1e293b", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.76rem" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontWeight: 700 }}>{selectedBundleFile}</span>
                <button
                  onClick={handleExportTurnkeyZip}
                  style={{
                    padding: "5px 12px",
                    borderRadius: "6px",
                    background: "#10b981",
                    color: "#ffffff",
                    border: "none",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Download All as .ZIP
                </button>
              </div>
              <pre
                style={{
                  flex: 1,
                  margin: 0,
                  padding: "16px",
                  overflow: "auto",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.74rem",
                  lineHeight: 1.5,
                }}
              >
                {compiledBundle.files[selectedBundleFile] || ""}
              </pre>
            </div>
          </div>
        )}
      </main>

      {/* ─── Right Sidebar: Live Telemetry, Mission ROI & Real ASME GCI ─── */}
      <aside
        style={{
          borderLeft: "1px solid var(--border-color, #e2e8f0)",
          background: "var(--bg-secondary, #ffffff)",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          padding: "16px",
          overflowY: "auto",
        }}
      >
        <div>
          <div style={{ fontSize: "0.7rem", color: "#64748b", textTransform: "uppercase", fontWeight: 700 }}>
            Real-Time Aerodynamics (3D)
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "8px" }}>
            {[
              { label: "Lift (CL 3D)", val: aeroResult.cl_3d?.toFixed(4), sub: `2D: ${aeroResult.cl.toFixed(3)}`, color: "#0284c7" },
              { label: "Drag (CD 3D)", val: aeroResult.cd_3d?.toFixed(5), sub: `Forces: ${forces.drag_n} N`, color: "#d97706" },
              { label: "Efficiency (L/D)", val: aeroResult.l_over_d.toFixed(1), sub: `Lift: ${forces.lift_kgf} kgf`, color: "#059669" },
              { label: "Moment (CM)", val: aeroResult.cm.toFixed(4), sub: `α = ${alphaDeg.toFixed(1)}°`, color: "#4f46e5" },
            ].map((c) => (
              <div key={c.label} style={{ background: "#f8fafc", padding: "10px", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                <div style={{ fontSize: "0.66rem", color: "#64748b", fontWeight: 600 }}>{c.label}</div>
                <div style={{ fontSize: "1.2rem", fontWeight: 800, color: c.color, fontFamily: "var(--font-mono)" }}>
                  {c.val}
                </div>
                <div style={{ fontSize: "0.64rem", color: "#64748b" }}>{c.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission Impact & Endurance */}
        {compiledBundle && (
          <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: "12px" }}>
            <div style={{ fontSize: "0.7rem", color: "#64748b", textTransform: "uppercase", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
              <Gauge size={13} color="#4f46e5" />
              <span>Mission &amp; Endurance Impact</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "8px", fontSize: "0.76rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#64748b" }}>Stall Speed (Vs):</span>
                <strong style={{ color: "#0f172a", fontFamily: "var(--font-mono)" }}>{compiledBundle.mission.stallSpeedMs} m/s</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#64748b" }}>Max Endurance:</span>
                <strong style={{ color: "#059669", fontFamily: "var(--font-mono)" }}>{compiledBundle.mission.maxEnduranceMin} min</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#64748b" }}>Max Cruise Range:</span>
                <strong style={{ color: "#0284c7", fontFamily: "var(--font-mono)" }}>{compiledBundle.mission.maxRangeKm} km</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#64748b" }}>Cruise Power Bus:</span>
                <strong style={{ color: "#0f172a", fontFamily: "var(--font-mono)" }}>{compiledBundle.mission.cruisePowerBusW} W</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#64748b" }}>Handling Qualities:</span>
                <strong
                  style={{
                    color: compiledBundle.stability.milF8785Rating.startsWith("LEVEL 1") ? "#059669" : "#d97706",
                    fontSize: "0.7rem",
                  }}
                >
                  {compiledBundle.stability.milF8785Rating.split(" ")[0]} {compiledBundle.stability.milF8785Rating.split(" ")[1]}
                </strong>
              </div>
            </div>
          </div>
        )}

        {/* Atmosphere */}
        <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: "12px" }}>
          <div style={{ fontSize: "0.7rem", color: "#64748b", textTransform: "uppercase", fontWeight: 700 }}>
            Atmosphere (US Std 1976)
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "8px", fontSize: "0.76rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "#64748b" }}>Mach Number:</span>
              <strong style={{ color: "#0f172a", fontFamily: "var(--font-mono)" }}>M = {atmosphericProperties.mach}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "#64748b" }}>Reynolds Number:</span>
              <strong style={{ color: "#0f172a", fontFamily: "var(--font-mono)" }}>{(atmosphericProperties.reynolds / 1e6).toFixed(2)} × 10⁶</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "#64748b" }}>Air Density (ρ):</span>
              <strong style={{ color: "#0f172a", fontFamily: "var(--font-mono)" }}>{atmosphericProperties.rho_kg_m3.toFixed(3)} kg/m³</strong>
            </div>
          </div>
        </div>

        {/* Genuine 3-Grid ASME V&V 20 Card */}
        {compiledBundle && (
          <div
            style={{
              marginTop: "auto",
              background: "#f0fdf4",
              border: "1px solid #bbf7d0",
              borderRadius: "10px",
              padding: "12px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#047857", fontWeight: 800, fontSize: "0.76rem" }}>
              <ShieldCheck size={15} />
              <span>Live ASME V&amp;V 20 Gate (3-Grid)</span>
            </div>
            <div style={{ fontSize: "0.7rem", color: "#334155", marginTop: "6px", lineHeight: 1.5 }}>
              Grid GCI (32/64/128): <strong style={{ color: "#047857" }}>{compiledBundle.vv20.gci_fine_pct}%</strong> • Order: <strong>p={compiledBundle.vv20.observed_order_p}</strong>
              <br />
              Richardson Exact CL: <strong>{compiledBundle.vv20.cl_richardson_exact}</strong>
              <br />
              SHA-256: <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "#475569" }}>{compiledBundle.sha256Digest.slice(0, 18)}...</span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
