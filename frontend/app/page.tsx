"use client";

import React, { useState, useEffect } from "react";
import { InvestigationWorkspace } from "../components/InvestigationWorkspace";
import { ChatPanel } from "../components/ChatPanel";
import { MissionControlSidebar, WorkspaceNavMode } from "../components/MissionControlSidebar";
import { CommandPaletteModal, CommandItem } from "../components/CommandPaletteModal";
import {
  Search,
  Command,
  FileText,
  HelpCircle,
  Activity,
  ShieldCheck,
  Layers,
  Cpu,
  Database,
  Terminal,
  Zap,
  Compass,
  Wind,
  ArrowLeftRight,
  CreditCard,
  User as UserIcon,
  Lock,
  Box,
  Sparkles,
  Rocket,
  Brain,
  Globe,
  Sun,
  Moon,
  Waves,
  ShieldAlert,
  Shield,
  Flame,
  FileCheck2,
  Orbit,
  Target,
  Navigation,
  Microscope,
  Award,
  Radio,
  Users,
  Crosshair,
  Fuel,
  DollarSign,
} from "lucide-react";
import { AuthModal, AuthUser } from "../components/AuthModal";
import { AuditTrailModal } from "../components/AuditTrailModal";
import { EnterpriseOverviewModal } from "../components/EnterpriseOverviewModal";
import { ThreeDimensionalPressureMesh } from "../components/ThreeDimensionalPressureMesh";
import { AirfoilOptimizationStudio } from "../components/AirfoilOptimizationStudio";
import { EnterpriseTelemetryDashboard } from "../components/EnterpriseTelemetryDashboard";
import { GovernorTaskHarnessPanel } from "../components/GovernorTaskHarnessPanel";
import { DigitalTwinStudio } from "../components/DigitalTwinStudio";
import { AeroDbPanel } from "../components/AeroDbPanel";
import { EpistemicRadarPanel } from "../components/EpistemicRadarPanel";
import { SubdomainBenchmarkModal } from "../components/SubdomainBenchmarkModal";
import { AasiPublicShowcase } from "../components/AasiPublicShowcase";
import { VirtualWindTunnelStudio, ActiveWingTelemetry } from "../components/VirtualWindTunnelStudio";
import { PricingBillingModal } from "../components/PricingBillingModal";
import { resolveApiBase } from "../lib/apiConfig";
import { IsroNasaMissionStudio } from "../components/IsroNasaMissionStudio";
import { AutonomousResearchCockpit } from "../components/AutonomousResearchCockpit";
import { SovereignMissionControlDashboard } from "../components/SovereignMissionControlDashboard";
import { AeroCraftStudio } from "../components/AeroCraftStudio";
import { TransonicTransolverStudio } from "../components/TransonicTransolverStudio";
import TurbulenceSciMLStudio from "../components/TurbulenceSciMLStudio";
import EquivariantGNNStudio from "../components/EquivariantGNNStudio";
import ConformalUncertaintyStudio from "../components/ConformalUncertaintyStudio";
import HypersonicAerothermoStudio from "../components/HypersonicAerothermoStudio";
import FSIFlutterStudio from "../components/FSIFlutterStudio";
import InverseDiffusionStudio from "../components/InverseDiffusionStudio";
import ActiveFlowControlStudio from "../components/ActiveFlowControlStudio";
import AsmeCertificationDossierStudio from "../components/AsmeCertificationDossierStudio";
import OrbitalDynamicsStudio from "../components/OrbitalDynamicsStudio";
import SpadexDockingStudio from "../components/SpadexDockingStudio";
import ProjectNetraSSAStudio from "../components/ProjectNetraSSAStudio";
import NeuralLyapunovStudio from "../components/NeuralLyapunovStudio";
import CatfmAirspaceStudio from "../components/CatfmAirspaceStudio";
import PopperianDiscoveryStudio from "../components/PopperianDiscoveryStudio";
import RotatingDetonationStudio from "../components/RotatingDetonationStudio";
import CertifiedCodeSynthesizerStudio from "../components/CertifiedCodeSynthesizerStudio";
import AvionicsHILTestbedStudio from "../components/AvionicsHILTestbedStudio";
import LandmarkPublicationStudio from "../components/LandmarkPublicationStudio";
import CislunarManifoldStudio from "../components/CislunarManifoldStudio";
import PlanetaryEdlStudio from "../components/PlanetaryEdlStudio";
import MhdPlasmaShieldStudio from "../components/MhdPlasmaShieldStudio";
import NeuromorphicSsaStudio from "../components/NeuromorphicSsaStudio";
import OpticalQkdStudio from "../components/OpticalQkdStudio";
import SwarmCoordinatorStudio from "../components/SwarmCoordinatorStudio";
import HypersonicInterceptorStudio from "../components/HypersonicInterceptorStudio";
import MetamaterialRcsStudio from "../components/MetamaterialRcsStudio";
import PostQuantumBusStudio from "../components/PostQuantumBusStudio";
import AerialRefuelingStudio from "../components/AerialRefuelingStudio";
import GenerativeMdoStudio from "../components/GenerativeMdoStudio";
import AdditiveMeltPoolStudio from "../components/AdditiveMeltPoolStudio";
import AcousticNdtStudio from "../components/AcousticNdtStudio";
import CompositeFractureStudio from "../components/CompositeFractureStudio";
import DigitalThreadPassportStudio from "../components/DigitalThreadPassportStudio";
import ConstellationInsuranceStudio from "../components/ConstellationInsuranceStudio";
import AirworthinessDossierStudio from "../components/AirworthinessDossierStudio";
import SovereignGatewayStudio from "../components/SovereignGatewayStudio";
import SafCarbonTwinStudio from "../components/SafCarbonTwinStudio";
import TurbofanFleetRulStudio from "../components/TurbofanFleetRulStudio";
import EpochNavigatorHub from "../components/EpochNavigatorHub";

export default function AASIApp() {
  const [API_BASE, setApiBase] = useState<string>("");
  const [chatOpen, setChatOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [activeNavMode, setActiveNavMode] = useState<WorkspaceNavMode>("VIRTUAL_WIND_TUNNEL");
  const [toolsMenuOpen, setToolsMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [enterpriseModalOpen, setEnterpriseModalOpen] = useState(false);
  const [mesh3DOpen, setMesh3DOpen] = useState(false);
  const [optStudioOpen, setOptStudioOpen] = useState(false);
  const [transonicStudioOpen, setTransonicStudioOpen] = useState(false);
  const [turbulenceStudioOpen, setTurbulenceStudioOpen] = useState(false);
  const [egnnStudioOpen, setEgnnStudioOpen] = useState(false);
  const [conformalStudioOpen, setConformalStudioOpen] = useState(false);
  const [hypersonicStudioOpen, setHypersonicStudioOpen] = useState(false);
  const [flutterStudioOpen, setFlutterStudioOpen] = useState(false);
  const [diffusionStudioOpen, setDiffusionStudioOpen] = useState(false);
  const [afcStudioOpen, setAfcStudioOpen] = useState(false);
  const [asmeStudioOpen, setAsmeStudioOpen] = useState(false);
  const [orbitalStudioOpen, setOrbitalStudioOpen] = useState(false);
  const [spadexStudioOpen, setSpadexStudioOpen] = useState(false);
  const [netraStudioOpen, setNetraStudioOpen] = useState(false);
  const [lyapunovStudioOpen, setLyapunovStudioOpen] = useState(false);
  const [catfmStudioOpen, setCatfmStudioOpen] = useState(false);
  const [discoveryStudioOpen, setDiscoveryStudioOpen] = useState(false);
  const [rdeStudioOpen, setRdeStudioOpen] = useState(false);
  const [certifiedCodeStudioOpen, setCertifiedCodeStudioOpen] = useState(false);
  const [hilStudioOpen, setHilStudioOpen] = useState(false);
  const [publicationStudioOpen, setPublicationStudioOpen] = useState(false);
  const [cislunarStudioOpen, setCislunarStudioOpen] = useState(false);
  const [edlStudioOpen, setEdlStudioOpen] = useState(false);
  const [mhdStudioOpen, setMhdStudioOpen] = useState(false);
  const [ssaStudioOpen, setSsaStudioOpen] = useState(false);
  const [qkdStudioOpen, setQkdStudioOpen] = useState(false);
  const [swarmStudioOpen, setSwarmStudioOpen] = useState(false);
  const [interceptorStudioOpen, setInterceptorStudioOpen] = useState(false);
  const [rcsStudioOpen, setRcsStudioOpen] = useState(false);
  const [pqcStudioOpen, setPqcStudioOpen] = useState(false);
  const [refuelingStudioOpen, setRefuelingStudioOpen] = useState(false);
  const [mdoStudioOpen, setMdoStudioOpen] = useState(false);
  const [meltpoolStudioOpen, setMeltpoolStudioOpen] = useState(false);
  const [ndtStudioOpen, setNdtStudioOpen] = useState(false);
  const [compositeStudioOpen, setCompositeStudioOpen] = useState(false);
  const [digitalThreadStudioOpen, setDigitalThreadStudioOpen] = useState(false);
  const [insuranceStudioOpen, setInsuranceStudioOpen] = useState(false);
  const [airworthinessStudioOpen, setAirworthinessStudioOpen] = useState(false);
  const [gatewayStudioOpen, setGatewayStudioOpen] = useState(false);
  const [safStudioOpen, setSafStudioOpen] = useState(false);
  const [fleetRulStudioOpen, setFleetRulStudioOpen] = useState(false);
  const [epochHubOpen, setEpochHubOpen] = useState(false);
  const [copilotExternalPrompt, setCopilotExternalPrompt] = useState<string | null>(null);
  const [pricingModalOpen, setPricingModalOpen] = useState(false);
  const [activePlanId, setActivePlanId] = useState<string>("free");
  const [activeWingTelemetry, setActiveWingTelemetry] = useState<ActiveWingTelemetry | null>(null);
  const [telemetryOpen, setTelemetryOpen] = useState(false);
  const [subdomainBenchmarkOpen, setSubdomainBenchmarkOpen] = useState(false);
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [hardwareStatus, setHardwareStatus] = useState<{ protected: boolean; ram_free_gb?: number }>({
    protected: true,
  });
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Sync theme with document attribute on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("aasi_theme") as "light" | "dark" | null;
      const initial = stored || "light";
      setTheme(initial);
      document.documentElement.setAttribute("data-theme", initial);
    } catch {
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, []);

  const handleLaunchStageFromHub = (stageNumber: number) => {
    switch (stageNumber) {
      case 1: setActiveNavMode("VIRTUAL_WIND_TUNNEL"); break;
      case 2: setTransonicStudioOpen(true); break;
      case 3: setTurbulenceStudioOpen(true); break;
      case 4: setEgnnStudioOpen(true); break;
      case 5: setConformalStudioOpen(true); break;
      case 6: setHypersonicStudioOpen(true); break;
      case 7: setFlutterStudioOpen(true); break;
      case 8: setDiffusionStudioOpen(true); break;
      case 9: setAfcStudioOpen(true); break;
      case 10: setAsmeStudioOpen(true); break;
      case 11: setOrbitalStudioOpen(true); break;
      case 12: setSpadexStudioOpen(true); break;
      case 13: setNetraStudioOpen(true); break;
      case 14: setLyapunovStudioOpen(true); break;
      case 15: setCatfmStudioOpen(true); break;
      case 16: setDiscoveryStudioOpen(true); break;
      case 17: setRdeStudioOpen(true); break;
      case 18: setCertifiedCodeStudioOpen(true); break;
      case 19: setHilStudioOpen(true); break;
      case 20: setPublicationStudioOpen(true); break;
      case 21: setCislunarStudioOpen(true); break;
      case 22: setEdlStudioOpen(true); break;
      case 23: setMhdStudioOpen(true); break;
      case 24: setSsaStudioOpen(true); break;
      case 25: setQkdStudioOpen(true); break;
      case 26: setSwarmStudioOpen(true); break;
      case 27: setInterceptorStudioOpen(true); break;
      case 28: setRcsStudioOpen(true); break;
      case 29: setPqcStudioOpen(true); break;
      case 30: setRefuelingStudioOpen(true); break;
      case 31: setMdoStudioOpen(true); break;
      case 32: setMeltpoolStudioOpen(true); break;
      case 33: setNdtStudioOpen(true); break;
      case 34: setCompositeStudioOpen(true); break;
      case 35: setDigitalThreadStudioOpen(true); break;
      case 36: setInsuranceStudioOpen(true); break;
      case 37: setAirworthinessStudioOpen(true); break;
      case 38: setGatewayStudioOpen(true); break;
      case 39: setSafStudioOpen(true); break;
      case 40: setFleetRulStudioOpen(true); break;
      default: break;
    }
  };

  const handleToggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("aasi_theme", next);
    } catch {
      /* ignore */
    }
  };

  // Resolve API base URL and check stored auth session on startup
  useEffect(() => {
    const resolved = resolveApiBase();
    setApiBase(resolved);

    try {
      const stored = localStorage.getItem("aasi_user");
      if (stored) {
        setAuthUser(JSON.parse(stored));
      }
      const storedPlan = localStorage.getItem("aasi_active_plan");
      if (storedPlan) {
        setActivePlanId(storedPlan);
      }

      if (resolved) {
        fetch(`${resolved}/api/datasets/safety-status`)
          .then((res) => (res.ok ? res.json() : null))
          .then((data) => {
            if (data && data.metrics) {
              setHardwareStatus({
                protected: data.safe_operating_mode,
                ram_free_gb: data.metrics.ram_free_gb,
              });
            }
          })
          .catch(() => {});
      }

      // Deep-linking via query parameter (e.g. ?mode=showcase, ?mode=windtunnel)
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        const modeParam = params.get("mode");
        if (modeParam) {
          const upper = modeParam.toUpperCase();
          if (
            upper === "SHOWCASE" ||
            upper === "SOVEREIGN_MISSION_CONTROL" ||
            upper === "SOVEREIGN" ||
            upper === "AEROCRAFT_STUDIO" ||
            upper === "AEROCRAFT" ||
            upper === "CRAFT" ||
            upper === "NETRA" ||
            upper === "CATFM" ||
            upper === "AUTONOMOUS_COCKPIT" ||
            upper === "COCKPIT" ||
            upper === "VIRTUAL_WIND_TUNNEL" ||
            upper === "WINDTUNNEL" ||
            upper === "ISRO_NASA_MISSION" ||
            upper === "MISSION" ||
            upper === "DIGITAL_TWIN" ||
            upper === "AERODB"
          ) {
            if (upper === "WINDTUNNEL") setActiveNavMode("VIRTUAL_WIND_TUNNEL");
            else if (upper === "MISSION") setActiveNavMode("ISRO_NASA_MISSION");
            else if (upper === "COCKPIT") setActiveNavMode("AUTONOMOUS_COCKPIT");
            else if (upper === "AEROCRAFT" || upper === "CRAFT") setActiveNavMode("AEROCRAFT_STUDIO");
            else if (upper === "SOVEREIGN" || upper === "NETRA" || upper === "CATFM")
              setActiveNavMode("SOVEREIGN_MISSION_CONTROL");
            else setActiveNavMode(upper as WorkspaceNavMode);
          }
        }
      }
    } catch {
      /* ignore */
    }
  }, []);

  // Global Keyboard Shortcuts (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Command palette catalog
  const commands: CommandItem[] = [
    {
      id: "cmd-inquiry-1",
      category: "Inquiries",
      title: "NACA 0012 Subsonic Cruise Audit (α=6°)",
      description: "Reconcile verified RANS CFD (CL=0.6480) with ML surrogate (CL=0.6363).",
      badge: "EXP 1",
      icon: <Compass size={16} />,
      action: () => setActiveNavMode("INVESTIGATION"),
    },
    {
      id: "cmd-inquiry-2",
      category: "Inquiries",
      title: "NACA 4412 Post-Stall Detachment (α=20°)",
      description: "Severe post-stall detachment audit with divergence mitigation.",
      badge: "EXP 2",
      icon: <Activity size={16} />,
      action: () => setActiveNavMode("INVESTIGATION"),
    },
    {
      id: "cmd-inquiry-3",
      category: "Inquiries",
      title: "Inviscid Potential vs. Viscous RANS Contradiction",
      description: "d'Alembert paradox attribution & shear stress decomposition.",
      badge: "EXP 3",
      icon: <Zap size={16} />,
      action: () => setActiveNavMode("INVESTIGATION"),
    },
    {
      id: "cmd-ai-copilot",
      category: "Actions",
      title: "Open AASI Aerospace Reasoning AI Copilot",
      description: "Ask physics questions, get step-by-step reasoning, and dispatch platform actions across all 50 stages.",
      badge: "Aerospace AI",
      icon: <Brain size={16} />,
      action: () => setChatOpen(true),
    },
    {
      id: "cmd-ws-epoch-hub",
      category: "Workspaces",
      title: "Launch 50-Stage Evolutionary Master Hub & Architecture Matrix (Epochs I–X)",
      description: "Interactive 50-stage matrix, domain filtering, first-principles physics formulas, and 1-click studio launcher.",
      badge: "50 Stages",
      icon: <Sparkles size={16} />,
      action: () => setEpochHubOpen(true),
    },
    {
      id: "cmd-ws-transonic",
      category: "Workspaces",
      title: "Launch Transonic Shock-Capturing Neural Operator (Stage 2)",
      description: "Continuous-space Transolver-3D / FNO, Rankine-Hugoniot jump relations, and AGARD AR-138 benchmarks.",
      badge: "Stage 2 Breakthrough",
      icon: <Zap size={16} />,
      action: () => setTransonicStudioOpen(true),
    },
    {
      id: "cmd-ws-turbulence",
      category: "Workspaces",
      title: "Launch High-Reynolds Turbulence SciML Studio (Stage 3)",
      description: "Pope's 10-tensor integrity basis, Lumley realizability projection, Menter k-omega SST coupling, and boundary layer separation marching.",
      badge: "Stage 3 SciML",
      icon: <Waves size={16} />,
      action: () => setTurbulenceStudioOpen(true),
    },
    {
      id: "cmd-ws-egnn",
      category: "Workspaces",
      title: "Launch SE(3)-Equivariant 3D Airframe GNN Studio (Stage 4)",
      description: "Continuous Lie Group SO(3) ⋉ ℝ³ equivariance, arbitrary 3D airframe geometry, exact force & moment vectors, and NASA CRM benchmarks.",
      badge: "Stage 4 Lie Group",
      icon: <Compass size={16} />,
      action: () => setEgnnStudioOpen(true),
    },
    {
      id: "cmd-ws-conformal",
      category: "Workspaces",
      title: "Launch Epistemic Conformal Uncertainty Studio (Stage 5)",
      description: "Split conformal prediction bounds P(y in C) >= 1 - alpha, Mahalanobis latent OOD screening, and ASTM F3269-21 RTA failsafe.",
      badge: "Stage 5 RTA",
      icon: <ShieldAlert size={16} />,
      action: () => setConformalStudioOpen(true),
    },
    {
      id: "cmd-ws-hypersonic",
      category: "Workspaces",
      title: "Launch Hypersonic Aerothermodynamics Studio (Stage 6)",
      description: "Mach 5 to 25 planetary re-entry, Park 7-species reacting chemistry, Fay-Riddell heat flux, and plasma blackout envelope.",
      badge: "Stage 6 Hypersonic",
      icon: <Flame size={16} />,
      action: () => setHypersonicStudioOpen(true),
    },
    {
      id: "cmd-ws-aerocraft",
      category: "Workspaces",
      title: "Launch AeroCraft Reverse-Engineering Studio",
      description: "Clean-room 4-step loop (Study -> Build -> Check -> Ready), ASME V&V 20 Richardson GCI, and ASTM F3269-21 RTA flight approval cards.",
      badge: "Sovereign CAE",
      icon: <Cpu size={16} />,
      action: () => setActiveNavMode("AEROCRAFT_STUDIO"),
    },
    {
      id: "cmd-ws-flutter",
      category: "Workspaces",
      title: "Launch FSI & Transonic Flutter Studio (Stage 7)",
      description: "Iterative p-k eigenvalue method, V-g/V-f stability curves, transonic dip, and FAR 25.629 clearance.",
      badge: "Stage 7 SciML",
      icon: <Wind size={16} />,
      action: () => setFlutterStudioOpen(true),
    },
    {
      id: "cmd-ws-diffusion",
      category: "Workspaces",
      title: "Launch Inverse Generative Diffusion Studio (Stage 8)",
      description: "Score-based reverse SDE sampler for transonic shock-free supercritical airfoils and wings.",
      badge: "Stage 8 SciML",
      icon: <Sparkles size={16} />,
      action: () => setDiffusionStudioOpen(true),
    },
    {
      id: "cmd-ws-afc",
      category: "Workspaces",
      title: "Launch Active Flow Control Studio (Stage 9)",
      description: "Closed-loop ZNMF synthetic jet actuation, dynamic stall delay > 6 deg, and COP energy balance.",
      badge: "Stage 9 SciML",
      icon: <Zap size={16} />,
      action: () => setAfcStudioOpen(true),
    },
    {
      id: "cmd-ws-asme-vv20",
      category: "Workspaces",
      title: "Launch ASME V&V 20 & NASA CAS Certification Studio (Stage 10)",
      description: "3-grid Richardson extrapolation, Roache GCI fine/medium, NASA-STD-7009B CAS 8-factor score, and SHA-256 Merkle root signing.",
      badge: "Stage 10 Turnkey",
      icon: <FileCheck2 size={16} />,
      action: () => setAsmeStudioOpen(true),
    },
    {
      id: "cmd-ws-orbital-dynamics",
      category: "Workspaces",
      title: "Launch High-Precision Orbital Dynamics & Gravity Studio (Stage 11)",
      description: "Symplectic Yoshida Hamiltonian propagation, J2-J4 geopotential, dynamic atmospheric drag, and ISRO presets (Gaganyaan, SpaDeX).",
      badge: "Stage 11 Sovereign",
      icon: <Orbit size={16} />,
      action: () => setOrbitalStudioOpen(true),
    },
    {
      id: "cmd-ws-spadex-docking",
      category: "Workspaces",
      title: "Launch NavIC & SpaDeX Autonomous Docking Studio (Stage 12)",
      description: "6-DOF Clohessy-Wiltshire proximity operations, LAMBDA 1.8cm ambiguity fix, and ASTM F3269-21 corridor enforcement.",
      badge: "Stage 12 Sovereign",
      icon: <Target size={16} />,
      action: () => setSpadexStudioOpen(true),
    },
    {
      id: "cmd-ws-netra-ssa",
      category: "Workspaces",
      title: "Launch Project NETRA Orbital SSA & CAM Synthesizer (Stage 13)",
      description: "2D B-plane encounter risk, Foster Pc integral, and optimal impulsive collision avoidance burn dispatcher.",
      badge: "Stage 13 Sovereign",
      icon: <ShieldAlert size={16} />,
      action: () => setNetraStudioOpen(true),
    },
    {
      id: "cmd-ws-neural-lyapunov",
      category: "Workspaces",
      title: "Launch Neural Lyapunov Flight Envelope & RTA Studio (Stage 14)",
      description: "Control Barrier Functions, CBF-QP safety filter, ASTM F3269-21 Tri-Level RTA, and DO-178C Level A recovery shield.",
      badge: "Stage 14 Sovereign",
      icon: <ShieldCheck size={16} />,
      action: () => setLyapunovStudioOpen(true),
    },
    {
      id: "cmd-ws-catfm-airspace",
      category: "Workspaces",
      title: "Launch Sovereign Airspace 4D Trajectory & C-ATFM Studio (Stage 15)",
      description: "AAI C-ATFM Controlled Time of Arrival (CTA) slot optimizer, ICAO wake vortex separation, and AAM vertiport coordination.",
      badge: "Stage 15 Sovereign",
      icon: <Navigation size={16} />,
      action: () => setCatfmStudioOpen(true),
    },
    {
      id: "cmd-ws-popperian-discovery",
      category: "Workspaces",
      title: "Launch Autonomous Popperian Hypothesis Discovery Studio (Stage 16)",
      description: "4-Agent closed-loop scientific discovery, ASME V&V 20 Richardson GCI, adversarial shock flutter testing, and Bayesian model evidence.",
      badge: "Stage 16 Sovereign",
      icon: <Microscope size={16} />,
      action: () => setDiscoveryStudioOpen(true),
    },
    {
      id: "cmd-ws-rde-propulsion",
      category: "Workspaces",
      title: "Launch Cryogenic & Rotating Detonation Engine Studio (Stage 17)",
      description: "Continuous detonation wave tracking, Chapman-Jouguet physics, pressure-gain combustion, and regenerative cooling.",
      badge: "Stage 17 Sovereign",
      icon: <Flame size={16} />,
      action: () => setRdeStudioOpen(true),
    },
    {
      id: "cmd-ws-certified-code",
      category: "Workspaces",
      title: "Launch DO-178C Level A Flight Code Synthesizer (Stage 18)",
      description: "MISRA-C:2012 Amendment 2, Safe-Rust no_std, Lean-4 machine proofs, and 100% MC/DC verification.",
      badge: "Stage 18 Sovereign",
      icon: <FileCheck2 size={16} />,
      action: () => setCertifiedCodeStudioOpen(true),
    },
    {
      id: "cmd-ws-hil-avionics",
      category: "Workspaces",
      title: "Launch Hardware-in-the-Loop 1000 Hz Avionics Testbed (Stage 19)",
      description: "Real-time 1000 Hz neural plant, MAVLink v2 & CAN-Aerospace bus, and fault injection verification.",
      badge: "Stage 19 Sovereign",
      icon: <Cpu size={16} />,
      action: () => setHilStudioOpen(true),
    },
    {
      id: "cmd-ws-landmark-publication",
      category: "Workspaces",
      title: "Launch Autonomous Discovery Machine: Landmark Publication (Stage 20)",
      description: "Clean-sheet supercritical airframe (AASI-Apex-S1), ASME V&V 20 multi-grid GCI, and Nature/Science LaTeX manuscript.",
      badge: "Stage 20 Flagship",
      icon: <Award size={16} />,
      action: () => setPublicationStudioOpen(true),
    },
    {
      id: "cmd-ws-cislunar-manifold",
      category: "Workspaces",
      title: "Launch Autonomous Cislunar & Halo Orbit Manifold Navigator (Stage 21)",
      description: "Earth-Moon CR3BP synodic dynamics, Jacobi constant invariant, 3D Halo & NRHO orbits, and invariant manifold tubes.",
      badge: "Stage 21 Sovereign",
      icon: <Orbit size={16} />,
      action: () => setCislunarStudioOpen(true),
    },
    {
      id: "cmd-ws-planetary-edl",
      category: "Workspaces",
      title: "Launch Relativistic Planetary EDL & Optical TRN Studio (Stage 22)",
      description: "Post-Newtonian PPN gravity, Sutton-Graves stagnation heat flux, supersonic parachute, and Optical TRN sub-5m precision.",
      badge: "Stage 22 Sovereign",
      icon: <Flame size={16} />,
      action: () => setEdlStudioOpen(true),
    },
    {
      id: "cmd-ws-mhd-plasma",
      category: "Workspaces",
      title: "Launch MHD Hypersonic Plasma Shielding Studio (Stage 23)",
      description: "Lorentz J×B shock standoff extension, aerothermal heat mitigation, Whistler RF blackout window, and Faraday power generation.",
      badge: "Stage 23 Sovereign",
      icon: <Zap size={16} />,
      action: () => setMhdStudioOpen(true),
    },
    {
      id: "cmd-ws-neuromorphic-ssa",
      category: "Workspaces",
      title: "Launch Neuromorphic Event-Camera SSA Tracker (Stage 24)",
      description: "Microsecond asynchronous DVS event stream, spacetime Hough streak extraction, and Gauss-Laplace IOD orbit determination.",
      badge: "Stage 24 Sovereign",
      icon: <Target size={16} />,
      action: () => setSsaStudioOpen(true),
    },
    {
      id: "cmd-ws-optical-qkd",
      category: "Workspaces",
      title: "Launch Deep Space Optical Comms & QKD Studio (Stage 25)",
      description: "Sub-nanoradian FSM pointing, PPM-256 gigabit link budget, Kolmogorov AO Strehl ratio, and decoy-state BB84 QKD security.",
      badge: "Stage 25 Sovereign",
      icon: <Radio size={16} />,
      action: () => setQkdStudioOpen(true),
    },
    {
      id: "cmd-ws-swarm-coordinator",
      category: "Workspaces",
      title: "Launch Heterogeneous UAV Swarm Coordinator (Stage 26)",
      description: "Control Barrier Functions (CBF) zero-collision QP, Byzantine consensus under EW jamming, and aerodynamic V-formation wake upwash.",
      badge: "Stage 26 Sovereign",
      icon: <Users size={16} />,
      action: () => setSwarmStudioOpen(true),
    },
    {
      id: "cmd-ws-hypersonic-interceptor",
      category: "Workspaces",
      title: "Launch Hypersonic Interceptor Guidance Studio (Stage 27)",
      description: "Mach 8+ Zero Effort Miss (ZEM) differential games, Sutton-Graves aerothermo, 35g structural limit, and DACS divert pulses.",
      badge: "Stage 27 Sovereign",
      icon: <Crosshair size={16} />,
      action: () => setInterceptorStudioOpen(true),
    },
    {
      id: "cmd-ws-metamaterial-rcs",
      category: "Workspaces",
      title: "Launch Metamaterial RCS & Stealth Synthesizer (Stage 28)",
      description: "Physical Optics RCS polar backscatter, Salisbury resonant screen absorber, and phase gradient metasurface steering.",
      badge: "Stage 28 Sovereign",
      icon: <Shield size={16} />,
      action: () => setRcsStudioOpen(true),
    },
    {
      id: "cmd-ws-post-quantum-bus",
      category: "Workspaces",
      title: "Launch Post-Quantum Spacecraft Bus Security Studio (Stage 29)",
      description: "CRYSTALS-Kyber-1024 KEM, CRYSTALS-Dilithium-5 signatures, anti-replay sliding window, and adversarial telecommand firewall.",
      badge: "Stage 29 Sovereign",
      icon: <Lock size={16} />,
      action: () => setPqcStudioOpen(true),
    },
    {
      id: "cmd-ws-aerial-refueling",
      category: "Workspaces",
      title: "Launch Autonomous Aerial Refueling & CBF Studio (Stage 30)",
      description: "Hallock-Burnham heavy wake vortex downwash, receiver bow wave lift, and CBF-QP docking cone and breakaway corridor.",
      badge: "Stage 30 Sovereign",
      icon: <Fuel size={16} />,
      action: () => setRefuelingStudioOpen(true),
    },
    {
      id: "cmd-ws-generative-mdo",
      category: "Workspaces",
      title: "Launch Generative Topology Optimization & LPBF Studio (Stage 31)",
      description: "SIMP compliance minimization, self-supporting overhang constraints, and direct neural-implicit LPBF toolpath compiler.",
      badge: "Stage 31 Sovereign",
      icon: <Box size={16} />,
      action: () => setMdoStudioOpen(true),
    },
    {
      id: "cmd-ws-lpbf-meltpool",
      category: "Workspaces",
      title: "Launch In-Situ LPBF Melt-Pool PINN Digital Twin (Stage 32)",
      description: "Rosenthal 3D thermal field, King normalized enthalpy, Marangoni flow, and 100 kHz coaxial pyrometer closed loop.",
      badge: "Stage 32 Sovereign",
      icon: <Flame size={16} />,
      action: () => setMeltpoolStudioOpen(true),
    },
    {
      id: "cmd-ws-acoustic-ndt",
      category: "Workspaces",
      title: "Launch Autonomous Ultrasonic & X-Ray CT NDT Studio (Stage 33)",
      description: "Elastodynamic pulse-echo, Micro-CT Beer-Lambert inpainting, and MIL-HDBK-1823A POD reliability curves.",
      badge: "Stage 33 Sovereign",
      icon: <Radio size={16} />,
      action: () => setNdtStudioOpen(true),
    },
    {
      id: "cmd-ws-composite-fracture",
      category: "Workspaces",
      title: "Launch Composite Layup & Fracture Mechanics Twin (Stage 34)",
      description: "Classical Laminate Theory ABD matrix, 3D Tsai-Wu failure envelopes, and Bilinear CZM mixed-mode delamination.",
      badge: "Stage 34 Sovereign",
      icon: <Layers size={16} />,
      action: () => setCompositeStudioOpen(true),
    },
    {
      id: "cmd-ws-digital-thread",
      category: "Workspaces",
      title: "Launch Digital Thread Merkle Lineage & AS9100D Passport (Stage 35)",
      description: "SHA-256 Merkle-DAG lifecycle traceability, AS9100D Six-Sigma Cpk quality audit, and FAA Form 8130-3 certification.",
      badge: "Epoch VII Capstone",
      icon: <ShieldCheck size={16} />,
      action: () => setDigitalThreadStudioOpen(true),
    },
    {
      id: "cmd-ws-insurance-risk",
      category: "Workspaces",
      title: "Launch Constellation Insurance & Actuarial Underwriter (Stage 36)",
      description: "NASA ORDEM debris flux, Poisson compound claims, Solvency II 99.5% VaR/CVaR, and commercial policy slip pricing.",
      badge: "Stage 36 Sovereign",
      icon: <DollarSign size={16} />,
      action: () => setInsuranceStudioOpen(true),
    },
    {
      id: "cmd-ws-airworthiness",
      category: "Workspaces",
      title: "Launch FAA Part 23/25 & DGCA Airworthiness Dossier Synthesizer (Stage 37)",
      description: "Autonomous Means of Compliance (MOC) RTM, 14 CFR § 25.335 airspeeds, Pratt discrete gust envelope, and DER seals.",
      badge: "Stage 37 Sovereign",
      icon: <FileCheck2 size={16} />,
      action: () => setAirworthinessStudioOpen(true),
    },
    {
      id: "cmd-ws-sovereign-gateway",
      category: "Workspaces",
      title: "Launch Sovereign SaaS Gateway & Token Metering Studio (Stage 38)",
      description: "Continuous token-bucket rate limiting, micro-invoicing consumption ledger, and air-gapped ITAR/EAR export vault.",
      badge: "Stage 38 Sovereign",
      icon: <Zap size={16} />,
      action: () => setGatewayStudioOpen(true),
    },
    {
      id: "cmd-ws-saf-carbon",
      category: "Workspaces",
      title: "Launch Sustainable Aviation Fuel & ICAO CORSIA Twin (Stage 39)",
      description: "ASTM D7566 drop-in fuel kinetics, LHV payload benefits, non-CO2 contrail mitigation, and CEF carbon credit monetization.",
      badge: "Stage 39 Sovereign",
      icon: <Fuel size={16} />,
      action: () => setSafStudioOpen(true),
    },
    {
      id: "cmd-ws-fleet-rul",
      category: "Workspaces",
      title: "Launch Turbofan Fleet Predictive Maintenance & RUL Digital Twin (Stage 40 Capstone)",
      description: "NASA C-MAPSS EGT margin erosion, Paris-Erdogan LCF crack growth, and Weibull hazard survival for commercial fleet AOG prevention.",
      badge: "Epoch VIII Capstone",
      icon: <Flame size={16} />,
      action: () => setFleetRulStudioOpen(true),
    },
    {
      id: "cmd-ws-cockpit",
      category: "Workspaces",
      title: "Launch Autonomous Aerospace Cockpit",
      description: "AASI 2.0 8-agent intelligence core, NACA 4412 flagship loop, CFD boundary layer lab, and FNO neural operators.",
      badge: "Flagship AI",
      icon: <Brain size={16} />,
      action: () => setActiveNavMode("AUTONOMOUS_COCKPIT"),
    },
    {
      id: "cmd-ws-showcase",
      category: "Workspaces",
      title: "Open Executive Platform Showcase",
      description: "Overview of AASI autonomous aerospace intelligence, benchmarks, and problem statement.",
      badge: "Executive",
      icon: <Sparkles size={16} />,
      action: () => setActiveNavMode("SHOWCASE"),
    },
    {
      id: "cmd-ws-windtunnel",
      category: "Workspaces",
      title: "Launch 3D Virtual Wind Tunnel",
      description: "SimScale/Airshaper automated CAE: drag-and-drop CAD, real-time WebGL flowfield, surface Cp, and forces.",
      badge: "Turnkey CAE",
      icon: <Wind size={16} />,
      action: () => setActiveNavMode("VIRTUAL_WIND_TUNNEL"),
    },
    {
      id: "cmd-ws-isronasa",
      category: "Workspaces",
      title: "Launch ISRO & NASA Mission Architecture Deck",
      description: "Launch vehicle ascent, dynamic pressure Max-Q, aerothermal heating, and satellite orbit decay lifetime.",
      badge: "Mission Grade",
      icon: <Rocket size={16} />,
      action: () => setActiveNavMode("ISRO_NASA_MISSION"),
    },
    {
      id: "cmd-ws-digitaltwin",
      category: "Workspaces",
      title: "Launch Aerospace Digital Twin Studio",
      description: "Interactive 3D simulation for Rocket, Drone/eVTOL, Commercial Jet, and Satellite with real-time fault injection.",
      badge: "Flagship",
      icon: <Rocket size={16} />,
      action: () => setActiveNavMode("DIGITAL_TWIN"),
    },
    {
      id: "cmd-ws-pipeline",
      category: "Workspaces",
      title: "Switch to Connected Pipeline Workspace",
      description: "Launch end-to-end 6-stage autonomous aerodynamic workflow.",
      badge: "Automated",
      icon: <Zap size={16} />,
      action: () => setActiveNavMode("CONNECTED_PIPELINE"),
    },
    {
      id: "cmd-ws-modelzoo",
      category: "Workspaces",
      title: "Explore Neural Model Zoo (15 Architectures)",
      description: "Inspect MeshGraphNet, Transolver, DPOT, and DoMINO neural operators.",
      badge: "Model Zoo",
      icon: <Layers size={16} />,
      action: () => setActiveNavMode("MODEL_ZOO"),
    },
    {
      id: "cmd-ws-aerodb",
      category: "Workspaces",
      title: "Search Universal CFD & Polar Catalog",
      description: "12 verified aerospace benchmarks, 1,500+ airfoil polars, NASA TMR & AGARD.",
      badge: "Oracle",
      icon: <Database size={16} />,
      action: () => setActiveNavMode("AERODB"),
    },
    {
      id: "cmd-ws-polarstudio",
      category: "Workspaces",
      title: "Open Polar & Flowfield Studio",
      description: "Interactive SVG polar curves, live operating points, and streamline flowfields.",
      badge: "Vector Studio",
      icon: <Wind size={16} />,
      action: () => setActiveNavMode("POLAR_STUDIO"),
    },
    {
      id: "cmd-ws-comparison",
      category: "Workspaces",
      title: "Open Portfolio Comparison Matrix",
      description: "Multi-airfoil differential comparison across NACA and supercritical sections.",
      badge: "Comparison",
      icon: <ArrowLeftRight size={16} />,
      action: () => setActiveNavMode("COMPARISON"),
    },
    {
      id: "cmd-ws-enterprise",
      category: "Workspaces",
      title: "Commercial Tier & Enterprise Quotas",
      description: "Manage subscription plans, API credit usage, and ASME V&V 20 signoffs.",
      badge: "Enterprise",
      icon: <CreditCard size={16} />,
      action: () => setActiveNavMode("ENTERPRISE"),
    },
    {
      id: "cmd-action-export",
      category: "Actions",
      title: "Export ASME V&V 20 Certification Dossier",
      description: "Generate compliant aerospace engineering report (HTML/PDF/JSON).",
      badge: "ASME V&V 20",
      icon: <FileText size={16} />,
      action: () => setExportOpen(true),
    },
    {
      id: "cmd-action-tour",
      category: "Actions",
      title: "Open Guided System Tour",
      description: "Interactive onboarding walkthrough of AASI autonomous aerospace intelligence.",
      badge: "Guide",
      icon: <HelpCircle size={16} />,
      action: () => setTourOpen(true),
    },
  ];

  return (
    <div className="mission-control-layout">
      {/* ─── Mission Control Collapsible Sidebar ─── */}
      <MissionControlSidebar
        activeMode={activeNavMode}
        onSelectMode={(mode) => setActiveNavMode(mode)}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenTour={() => setTourOpen(true)}
        onOpenExport={() => setExportOpen(true)}
        hardwareSafe={hardwareStatus.protected}
        defaultCollapsed={true}
      />

      {/* ─── Main Viewport Area ─── */}
      <div className="mission-control-viewport">
        {/* ─── Top Mission Control Bar (SpaceX + Apple Glassmorphic Flight Deck) ─── */}
        <header className="spacex-flight-deck">
          {/* Left: Mission Identity & Real-Time Telemetry */}
          <div style={{ display: "flex", alignItems: "center", gap: "14px", minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "6px",
                  background: "rgba(56, 189, 248, 0.12)",
                  border: "1px solid rgba(56, 189, 248, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Globe size={18} color="#38bdf8" />
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "1.05rem",
                      fontWeight: 800,
                      color: "#f8fafc",
                      letterSpacing: "0.12em",
                    }}
                  >
                    AASI
                  </span>
                  <span
                    style={{
                      fontSize: "0.62rem",
                      padding: "1px 6px",
                      borderRadius: "4px",
                      background: "rgba(16, 185, 129, 0.12)",
                      color: "#10b981",
                      border: "1px solid rgba(16, 185, 129, 0.25)",
                      fontFamily: "var(--font-mono)",
                      fontWeight: 700,
                    }}
                  >
                    SOVEREIGN V2.0
                  </span>
                </div>
                <div
                  className="header-breadcrumb-sub"
                  style={{
                    fontSize: "0.62rem",
                    color: "#64748b",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                  }}
                >
                  BHARATIYA AUTONOMOUS AEROSPACE INTELLIGENCE
                </div>
              </div>
            </div>
          </div>

          {/* Center: Wedge 1 Flagship + Enterprise Modules Navigation */}
          <nav className="flight-tools-capsule" aria-label="Aerospace Pillars Deck">
            <button
              onClick={() => setActiveNavMode("VIRTUAL_WIND_TUNNEL")}
              className={`flight-tool-btn ${activeNavMode === "VIRTUAL_WIND_TUNNEL" ? "active" : ""}`}
              title="Flagship AeroForge Flight Compiler: CAD/Airfoil -> 6-DOF Stability -> PX4 / JSBSim / DATCOM / OpenFOAM .ZIP"
            >
              <Wind size={13} color={activeNavMode === "VIRTUAL_WIND_TUNNEL" ? "#0284c7" : "#94a3b8"} />
              <span className="flight-tool-label">Flight Compiler &amp; Tunnel</span>
            </button>

            <button
              onClick={() => setActiveNavMode("AUTONOMOUS_COCKPIT")}
              className={`flight-tool-btn ${activeNavMode === "AUTONOMOUS_COCKPIT" ? "active" : ""}`}
              title="8 Autonomous Aerospace Agents, Flagship NACA 4412 Investigation, Neural Operator Surrogates"
            >
              <Brain size={13} color={activeNavMode === "AUTONOMOUS_COCKPIT" ? "#f59e0b" : "#94a3b8"} />
              <span className="flight-tool-label">Autonomous AI</span>
            </button>

            <button
              onClick={() => setActiveNavMode("AEROCRAFT_STUDIO")}
              className={`flight-tool-btn ${activeNavMode === "AEROCRAFT_STUDIO" ? "active" : ""}`}
              title="AASI-Craft: Clean-Room Reverse-Engineering, 4-Step Loop (Study->Build->Check->Ready), ASME V&V 20"
            >
              <Cpu size={13} color={activeNavMode === "AEROCRAFT_STUDIO" ? "#38bdf8" : "#94a3b8"} />
              <span className="flight-tool-label">AeroCraft</span>
            </button>

            <button
              onClick={() => setActiveNavMode("DIGITAL_TWIN")}
              className={`flight-tool-btn ${activeNavMode === "DIGITAL_TWIN" ? "active" : ""}`}
              title="Enterprise Space & GNC Digital Twin (SpaDeX, Chandrayaan-4, 6-DOF Dynamics)"
            >
              <Rocket size={13} color={activeNavMode === "DIGITAL_TWIN" ? "#10b981" : "#94a3b8"} />
              <span className="flight-tool-label">Space &amp; GNC</span>
            </button>

            <button
              onClick={() => setActiveNavMode("SOVEREIGN_MISSION_CONTROL")}
              className={`flight-tool-btn ${activeNavMode === "SOVEREIGN_MISSION_CONTROL" ? "active" : ""}`}
              title="Enterprise Defense & Airspace Module (NETRA SSA, AAI C-ATFM, RTA)"
            >
              <Globe size={13} color={activeNavMode === "SOVEREIGN_MISSION_CONTROL" ? "#38bdf8" : "#94a3b8"} />
              <span className="flight-tool-label">Enterprise Ops</span>
            </button>

            <button
              onClick={() => setActiveNavMode("SHOWCASE")}
              className={`flight-tool-btn ${activeNavMode === "SHOWCASE" ? "active" : ""}`}
              title="Executive Platform Briefing, ASME V&V 20 & RTCA DO-178C Certification Matrices"
            >
              <FileText size={13} color={activeNavMode === "SHOWCASE" ? "#38bdf8" : "#94a3b8"} />
              <span className="flight-tool-label">Executive Briefing</span>
            </button>
          </nav>

          {/* Right: Tools Dropdown, Command Palette, Analysis Console, Clearance */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", position: "relative" }}>
            {/* 50-Stage Master Hub Trigger */}
            <button
              onClick={() => setEpochHubOpen(true)}
              className="flight-action-btn"
              style={{
                borderColor: "rgba(99, 102, 241, 0.4)",
                background: "rgba(99, 102, 241, 0.12)",
                color: "#6366f1",
                fontWeight: 600,
              }}
              title="Explore All 50 Evolutionary Aerospace Stages (Epochs I–X Architecture Matrix)"
            >
              <Sparkles size={12} color="#6366f1" />
              <span className="flight-tool-label">50-Stage Master Hub</span>
              <span style={{ fontSize: "0.58rem", background: "#6366f1", color: "#fff", padding: "1px 5px", borderRadius: "3px", fontWeight: 700 }}>50 STAGES</span>
            </button>

            {/* Quick Tools Dropdown */}
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setToolsMenuOpen(!toolsMenuOpen)}
                className="flight-action-btn"
                style={{
                  borderColor: toolsMenuOpen ? "rgba(56, 189, 248, 0.4)" : "rgba(255, 255, 255, 0.08)",
                  background: toolsMenuOpen ? "rgba(56, 189, 248, 0.12)" : "rgba(18, 26, 44, 0.6)",
                  color: toolsMenuOpen ? "#38bdf8" : "#cbd5e1",
                }}
                title="Secondary Aerospace Studios & Turnkey Utilities"
              >
                <Layers size={12} color="#38bdf8" />
                <span className="flight-tool-label">CAE Studios ▾</span>
              </button>

              {/* Tools Popover Menu */}
              {toolsMenuOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "calc(100% + 8px)",
                    right: 0,
                    width: "280px",
                    background: "var(--bg-card, #ffffff)",
                    border: "1px solid var(--border-color, #e2e8f0)",
                    borderRadius: "10px",
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.12)",
                    zIndex: 200,
                    padding: "6px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                  }}
                >
                  <button
                    onClick={() => {
                      setEpochHubOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(99, 102, 241, 0.12)",
                      border: "1px solid rgba(99, 102, 241, 0.4)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                      marginBottom: "4px",
                    }}
                  >
                    <Sparkles size={14} color="#6366f1" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>50-Stage Master Matrix</span>
                        <span style={{ fontSize: "0.6rem", background: "#6366f1", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>EPOCHS I–X</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>All 50 Evolutionary Aerospace Studios</div>
                    </div>
                  </button>
                  <button
                    onClick={() => {
                      setTransonicStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(2, 132, 199, 0.08)",
                      border: "1px solid rgba(2, 132, 199, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Zap size={14} color="var(--accent-cyan, #0284c7)" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Transonic Transolver 3D</span>
                        <span style={{ fontSize: "0.6rem", background: "#0284c7", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 2</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Rankine-Hugoniot Shock Capturing FNO</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setTurbulenceStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(13, 148, 136, 0.08)",
                      border: "1px solid rgba(13, 148, 136, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Waves size={14} color="#0d9488" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Turbulence SciML Studio</span>
                        <span style={{ fontSize: "0.6rem", background: "#0d9488", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 3</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>TBNN • Lumley Realizability • SST</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setEgnnStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(99, 102, 241, 0.08)",
                      border: "1px solid rgba(99, 102, 241, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Compass size={14} color="#6366f1" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>SE(3)-Equivariant 3D GNN</span>
                        <span style={{ fontSize: "0.6rem", background: "#6366f1", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 4</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Continuous Lie Group SO(3) ⋉ ℝ³</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setConformalStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(217, 119, 6, 0.08)",
                      border: "1px solid rgba(217, 119, 6, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <ShieldAlert size={14} color="#d97706" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Conformal Safety Studio</span>
                        <span style={{ fontSize: "0.6rem", background: "#d97706", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 5</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>ASTM F3269 RTA • OOD Screening</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setHypersonicStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(234, 88, 12, 0.08)",
                      border: "1px solid rgba(234, 88, 12, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Flame size={14} color="#ea580c" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Hypersonic Aerothermo</span>
                        <span style={{ fontSize: "0.6rem", background: "#ea580c", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 6</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Mach 5-25 • Park 7-Species • Blackout</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setFlutterStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(14, 165, 233, 0.08)",
                      border: "1px solid rgba(14, 165, 233, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Wind size={14} color="#0ea5e9" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>FSI &amp; Transonic Flutter</span>
                        <span style={{ fontSize: "0.6rem", background: "#0ea5e9", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 7</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>p-k Method • V-g Curves • FAR 25.629</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setDiffusionStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(147, 51, 234, 0.08)",
                      border: "1px solid rgba(147, 51, 234, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Sparkles size={14} color="#9333ea" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Inverse Generative Diffusion</span>
                        <span style={{ fontSize: "0.6rem", background: "#9333ea", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 8</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Shock-Free Rooftop • SDE • Wave Drag</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setAfcStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(13, 148, 136, 0.08)",
                      border: "1px solid rgba(13, 148, 136, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Zap size={14} color="#0d9488" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Active Flow Control (AFC)</span>
                        <span style={{ fontSize: "0.6rem", background: "#0d9488", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 9</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>ZNMF Synthetic Jet • Stall Delay &gt; 6° • COP</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setAsmeStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(37, 99, 235, 0.08)",
                      border: "1px solid rgba(37, 99, 235, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <FileCheck2 size={14} color="#2563eb" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>ASME V&amp;V 20 Flight Dossier</span>
                        <span style={{ fontSize: "0.6rem", background: "#2563eb", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 10</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Richardson GCI • NASA CAS Level 4 • Merkle</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setOrbitalStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(2, 132, 199, 0.08)",
                      border: "1px solid rgba(2, 132, 199, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Orbit size={14} color="#0284c7" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Orbital Dynamics &amp; Gravity</span>
                        <span style={{ fontSize: "0.6rem", background: "#0284c7", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 11</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>J2-J4 Gravity • Symplectic Yoshida • ISRO Presets</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setSpadexStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(5, 150, 105, 0.08)",
                      border: "1px solid rgba(5, 150, 105, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Target size={14} color="#059669" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>SpaDeX Autonomous Docking</span>
                        <span style={{ fontSize: "0.6rem", background: "#059669", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 12</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>NavIC LAMBDA Fix • 6-DOF ARPO • ASTM F3269</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setNetraStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(220, 38, 38, 0.08)",
                      border: "1px solid rgba(220, 38, 38, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <ShieldAlert size={14} color="#dc2626" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Project NETRA SSA &amp; CAM</span>
                        <span style={{ fontSize: "0.6rem", background: "#dc2626", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 13</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>B-Plane Foster Pc • Optimal Impulsive CAM • IADC</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setLyapunovStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(16, 185, 129, 0.08)",
                      border: "1px solid rgba(16, 185, 129, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <ShieldCheck size={14} color="#10b981" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Neural Lyapunov &amp; RTA</span>
                        <span style={{ fontSize: "0.6rem", background: "#10b981", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 14</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Control Barrier Functions • ASTM F3269-21 • DO-178C</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setCatfmStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(79, 70, 229, 0.08)",
                      border: "1px solid rgba(79, 70, 229, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Navigation size={14} color="#4f46e5" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>AAI C-ATFM Airspace</span>
                        <span style={{ fontSize: "0.6rem", background: "#4f46e5", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 15</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>4D Trajectory • CTA Slot Metering • ICAO Wake</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setDiscoveryStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(147, 51, 234, 0.08)",
                      border: "1px solid rgba(147, 51, 234, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Microscope size={14} color="#9333ea" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Popperian Scientific Discovery</span>
                        <span style={{ fontSize: "0.6rem", background: "#9333ea", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 16</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>4-Agent Loop • ASME GCI • Bayesian Model Selection</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setRdeStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(234, 88, 12, 0.08)",
                      border: "1px solid rgba(234, 88, 12, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Flame size={14} color="#ea580c" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Rotating Detonation Engine</span>
                        <span style={{ fontSize: "0.6rem", background: "#ea580c", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 17</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Pressure-Gain Combustion • CJ Detonation • CE-20 Cryo</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setCertifiedCodeStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(37, 99, 235, 0.08)",
                      border: "1px solid rgba(37, 99, 235, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <FileCheck2 size={14} color="#2563eb" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>DO-178C Code Synthesizer</span>
                        <span style={{ fontSize: "0.6rem", background: "#2563eb", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 18</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>MISRA-C • Safe-Rust no_std • Lean-4 Machine Proofs</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setHilStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(217, 119, 6, 0.08)",
                      border: "1px solid rgba(217, 119, 6, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Cpu size={14} color="#d97706" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>1000 Hz Avionics HIL Testbed</span>
                        <span style={{ fontSize: "0.6rem", background: "#d97706", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 19</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Hard Real-Time • MAVLink v2 • Pixhawk 6X / STM32H7</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setPublicationStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(124, 58, 237, 0.08)",
                      border: "1px solid rgba(124, 58, 237, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Award size={14} color="#7c3aed" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Landmark Publication Synthesizer</span>
                        <span style={{ fontSize: "0.6rem", background: "#7c3aed", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 20</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Nature / Science • AASI-Apex-S1 • ASME V&V 20 GCI</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setCislunarStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(99, 102, 241, 0.08)",
                      border: "1px solid rgba(99, 102, 241, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Orbit size={14} color="#6366f1" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Cislunar &amp; Halo Orbit Manifold Navigator</span>
                        <span style={{ fontSize: "0.6rem", background: "#6366f1", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 21</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>CR3BP • Earth-Moon L1–L5 • Wˢ/Wᵘ Manifolds • Gateway NRHO</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setEdlStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(244, 63, 94, 0.08)",
                      border: "1px solid rgba(244, 63, 94, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Flame size={14} color="#f43f5e" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Relativistic Planetary EDL &amp; Optical TRN</span>
                        <span style={{ fontSize: "0.6rem", background: "#f43f5e", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 22</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>PPN Relativistic • Sutton-Graves • Optical TRN &lt; 5m • Skycrane</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setMhdStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(6, 182, 212, 0.08)",
                      border: "1px solid rgba(6, 182, 212, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Zap size={14} color="#06b6d4" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>MHD Hypersonic Plasma Shielding</span>
                        <span style={{ fontSize: "0.6rem", background: "#06b6d4", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 23</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Lorentz J×B • Whistler RF Window • -50% Heat Flux • 220 kW</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setSsaStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(139, 92, 246, 0.08)",
                      border: "1px solid rgba(139, 92, 246, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Target size={14} color="#8b5cf6" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Neuromorphic SSA &amp; Debris Tracker</span>
                        <span style={{ fontSize: "0.6rem", background: "#8b5cf6", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 24</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>1.0 µs DVS Events • Hough Streak IOD • &lt;10m Covariance • Foster Pc</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setQkdStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(2, 132, 199, 0.08)",
                      border: "1px solid rgba(2, 132, 199, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Radio size={14} color="#0284c7" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Deep Space Optical Comms &amp; QKD</span>
                        <span style={{ fontSize: "0.6rem", background: "#0284c7", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 25</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>PPM-256 Gigabit • Decoy-State BB84 • Sub-nrad FSM • Strehl AO</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setSwarmStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(16, 185, 129, 0.08)",
                      border: "1px solid rgba(16, 185, 129, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Users size={14} color="#10b981" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Autonomous UAV Swarm Coordinator</span>
                        <span style={{ fontSize: "0.6rem", background: "#10b981", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 26</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Control Barrier Functions • Byzantine Quorum • -16% Wake Drag</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setInterceptorStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(225, 29, 72, 0.08)",
                      border: "1px solid rgba(225, 29, 72, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Crosshair size={14} color="#e11d48" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Hypersonic Interceptor Guidance</span>
                        <span style={{ fontSize: "0.6rem", background: "#e11d48", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 27</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Mach 8+ Hit-to-Kill • ZEM Differential Games • Sutton-Graves</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setRcsStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(13, 148, 136, 0.08)",
                      border: "1px solid rgba(13, 148, 136, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Shield size={14} color="#0d9488" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Metamaterial RCS & Stealth</span>
                        <span style={{ fontSize: "0.6rem", background: "#0d9488", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 28</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Physical Optics 360° Polar • Salisbury Resonant RAM • Metasurface Phase</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setPqcStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(5, 150, 105, 0.08)",
                      border: "1px solid rgba(5, 150, 105, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Lock size={14} color="#059669" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Post-Quantum Bus Security</span>
                        <span style={{ fontSize: "0.6rem", background: "#059669", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 29</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>CRYSTALS-Kyber-1024 • Dilithium-5 Signatures • Anti-Replay Firewall</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setRefuelingStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(37, 99, 235, 0.08)",
                      border: "1px solid rgba(37, 99, 235, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Fuel size={14} color="#2563eb" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Aerial Refueling & Docking CBF</span>
                        <span style={{ fontSize: "0.6rem", background: "#2563eb", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 30</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Hallock-Burnham Wake Downwash • Bow Wave Lift • CBF Funnel & Breakaway</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setMdoStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(2, 132, 199, 0.08)",
                      border: "1px solid rgba(2, 132, 199, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Box size={14} color="#0284c7" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Generative MDO & LPBF Slicer</span>
                        <span style={{ fontSize: "0.6rem", background: "#0284c7", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 31</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>SIMP Compliance Optimization • Self-Supporting Overhangs • Direct LPBF Vectors</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setMeltpoolStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(245, 158, 11, 0.08)",
                      border: "1px solid rgba(245, 158, 11, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Flame size={14} color="#f59e0b" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>In-Situ LPBF Melt-Pool PINN Twin</span>
                        <span style={{ fontSize: "0.6rem", background: "#f59e0b", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 32</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Rosenthal 3D Thermal • Marangoni Flow • 100 kHz Pyrometry & Power Feedforward</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setNdtStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(99, 102, 241, 0.08)",
                      border: "1px solid rgba(99, 102, 241, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Radio size={14} color="#6366f1" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Acoustic & X-Ray CT NDT Studio</span>
                        <span style={{ fontSize: "0.6rem", background: "#6366f1", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 33</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Pulse-Echo A-Scan • B-Scan Echogram • Micro-CT Inpainting • MIL-HDBK-1823A POD</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setCompositeStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(13, 148, 136, 0.08)",
                      border: "1px solid rgba(13, 148, 136, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Layers size={14} color="#0d9488" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Composite Layup & Fracture Twin</span>
                        <span style={{ fontSize: "0.6rem", background: "#0d9488", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 34</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>CLT ABD Matrices • 3D Tsai-Wu Criteria • Bilinear CZM B-K Delamination</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setDigitalThreadStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(16, 185, 129, 0.08)",
                      border: "1px solid rgba(16, 185, 129, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <ShieldCheck size={14} color="#10b981" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Digital Thread & AS9100D Passport</span>
                        <span style={{ fontSize: "0.6rem", background: "#10b981", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 35</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>SHA-256 Merkle DAG • AS9100D Cpk Six-Sigma • FAA Form 8130-3 Tag</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setInsuranceStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(124, 58, 237, 0.08)",
                      border: "1px solid rgba(124, 58, 237, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <DollarSign size={14} color="#7c3aed" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Constellation Insurance Underwriter</span>
                        <span style={{ fontSize: "0.6rem", background: "#7c3aed", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 36</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>NASA ORDEM Flux • Solvency II 99.5% VaR • Lloyd's Space Policy Slip</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setAirworthinessStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(79, 70, 229, 0.08)",
                      border: "1px solid rgba(79, 70, 229, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <FileCheck2 size={14} color="#4f46e5" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>FAA/DGCA Airworthiness Dossier</span>
                        <span style={{ fontSize: "0.6rem", background: "#4f46e5", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 37</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>14 CFR § 25.335 Speeds • Pratt Gust Envelope • MOC Traceability</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setGatewayStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(2, 132, 199, 0.08)",
                      border: "1px solid rgba(2, 132, 199, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Zap size={14} color="#0284c7" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Sovereign SaaS Gateway & Metering</span>
                        <span style={{ fontSize: "0.6rem", background: "#0284c7", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 38</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Token Bucket Limiter • Micro-Invoicing • ITAR Export Vault</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setSafStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(16, 185, 129, 0.08)",
                      border: "1px solid rgba(16, 185, 129, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Fuel size={14} color="#10b981" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>SAF & ICAO CORSIA Carbon Twin</span>
                        <span style={{ fontSize: "0.6rem", background: "#10b981", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 39</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>ASTM D7566 Kinetics • Contrail Cooling • CORSIA CEF Credits</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setFleetRulStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "rgba(245, 158, 11, 0.08)",
                      border: "1px solid rgba(245, 158, 11, 0.3)",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Flame size={14} color="#f59e0b" />
                    <div>
                      <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>Turbofan Fleet RUL & Maintenance</span>
                        <span style={{ fontSize: "0.6rem", background: "#f59e0b", color: "#fff", padding: "1px 4px", borderRadius: "3px" }}>STAGE 40</span>
                      </div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>NASA C-MAPSS • Paris-Erdogan LCF • AOG Cost Savings</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setMesh3DOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "transparent",
                      border: "none",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Box size={14} color="var(--accent-cyan, #0284c7)" />
                    <div>
                      <div style={{ fontWeight: 600 }}>3D Surface Pressure (Cp)</div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Interactive WebGL pressure grid</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setOptStudioOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "transparent",
                      border: "none",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Sparkles size={14} color="#d97706" />
                    <div>
                      <div style={{ fontWeight: 600 }}>Airfoil Shape Optimizer</div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Genetic algorithm L/D maximizing</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setActiveNavMode("AERODB");
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "transparent",
                      border: "none",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Database size={14} color="var(--accent-cyan, #0284c7)" />
                    <div>
                      <div style={{ fontWeight: 600 }}>Aero Database &amp; Exporter</div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Turnkey ArduPilot / PX4 param tables</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setSubdomainBenchmarkOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "transparent",
                      border: "none",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Compass size={14} color="#059669" />
                    <div>
                      <div style={{ fontWeight: 600 }}>Subdomain Benchmark Hub</div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>NASA CRM, UIUC, CMAPSS cases</div>
                    </div>
                  </button>

                  <div style={{ height: "1px", background: "var(--border-color, #e2e8f0)", margin: "4px 0" }} />

                  <button
                    onClick={() => {
                      setExportOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "transparent",
                      border: "none",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <FileText size={14} color="#059669" />
                    <div>
                      <div style={{ fontWeight: 600 }}>ASME V&amp;V 20 Dossier</div>
                      <div style={{ fontSize: "0.66rem", color: "var(--text-secondary, #64748b)" }}>Export certification evidence package</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setAuditModalOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "transparent",
                      border: "none",
                      color: "var(--text-primary, #0f172a)",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Lock size={14} color="#38bdf8" />
                    <div>
                      <div style={{ fontWeight: 600 }}>SHA-256 Merkle Audit Trail</div>
                      <div style={{ fontSize: "0.66rem", color: "#64748b" }}>Immutable cryptographic execution logs</div>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setTelemetryOpen(true);
                      setToolsMenuOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      background: "transparent",
                      border: "none",
                      color: "#f8fafc",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <Activity size={14} color="#10b981" />
                    <div>
                      <div style={{ fontWeight: 600 }}>Engine Telemetry &amp; Health</div>
                      <div style={{ fontSize: "0.66rem", color: "#64748b" }}>P50/P95 latency &amp; memory metrics</div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Quick Command Trigger (Cmd+K) */}
            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="flight-action-btn"
              title="Search commands, benchmarks, or airfoils (Cmd+K)"
            >
              <Search size={12} color="#38bdf8" />
              <span className="flight-tool-label">Search</span>
              <kbd
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.62rem",
                  padding: "1px 4px",
                  borderRadius: "4px",
                  background: "rgba(255, 255, 255, 0.08)",
                  color: "#94a3b8",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              >
                ⌘K
              </kbd>
            </button>

            {/* Theme Switcher: White & Light Mode / Dark Avionics */}
            <button
              onClick={handleToggleTheme}
              className="flight-action-btn"
              title={`Switch to ${theme === "light" ? "Dark Avionics" : "Sovereign White"} Mode`}
              style={{
                borderColor: theme === "light" ? "#e2e8f0" : "rgba(255, 255, 255, 0.12)",
              }}
            >
              {theme === "light" ? <Sun size={13} color="#d97706" /> : <Moon size={13} color="#38bdf8" />}
              <span className="flight-tool-label">
                {theme === "light" ? "Light" : "Dark"}
              </span>
            </button>

            {/* Analysis Console & AI Copilot Trigger */}
            <button
              onClick={() => setChatOpen(true)}
              className="flight-action-btn"
              title="Open AASI Aerospace Reasoning AI Copilot"
              style={{
                borderColor: "rgba(99, 102, 241, 0.4)",
                background: "rgba(99, 102, 241, 0.12)",
                color: "#6366f1",
                fontWeight: 600,
              }}
            >
              <Brain size={12} color="#6366f1" />
              <span className="flight-tool-label">AI Copilot</span>
              <span style={{ fontSize: "0.58rem", background: "#10b981", color: "#fff", padding: "1px 4px", borderRadius: "3px", fontWeight: 700 }}>AI</span>
            </button>

            {/* Plans & Self-Serve Billing Trigger */}
            <button
              onClick={() => setPricingModalOpen(true)}
              className="flight-action-btn"
              title="Upgrade to Pro Aerodynamicist or Team Cloud CFD"
              style={{
                borderColor: "rgba(217, 119, 6, 0.4)",
                background: "rgba(254, 243, 199, 0.7)",
                color: "#92400e",
                fontWeight: 700,
              }}
            >
              <CreditCard size={12} color="#d97706" />
              <span className="flight-tool-label">
                {activePlanId === "free" ? "Upgrade Pro" : `${activePlanId.toUpperCase()}`}
              </span>
            </button>

            {/* User Clearance / Auth Modal */}
            <button
              onClick={() => setAuthModalOpen(true)}
              className="flight-action-btn"
              style={{
                borderColor: authUser ? "rgba(16, 185, 129, 0.3)" : "rgba(148, 163, 184, 0.3)",
                background: authUser ? "rgba(16, 185, 129, 0.08)" : "rgba(241, 245, 249, 0.9)",
              }}
              title="Manage authentication session and organization workspace"
            >
              <UserIcon size={12} color={authUser ? "#059669" : "#475569"} />
              <span style={{ fontSize: "0.72rem", color: authUser ? "#059669" : "#334155", fontWeight: 600 }}>
                {authUser ? authUser.username : "Sign In"}
              </span>
            </button>
          </div>
        </header>

        {/* ─── Main Content Canvas ─── */}
        <main
          className={
            activeNavMode === "SHOWCASE" ||
            activeNavMode === "SOVEREIGN_MISSION_CONTROL" ||
            activeNavMode === "AEROCRAFT_STUDIO" ||
            activeNavMode === "AUTONOMOUS_COCKPIT" ||
            activeNavMode === "VIRTUAL_WIND_TUNNEL" ||
            activeNavMode === "ISRO_NASA_MISSION"
              ? "mission-control-main-full"
              : "mission-control-main"
          }
        >
          {activeNavMode === "SHOWCASE" ? (
            <AasiPublicShowcase
              onLaunchCockpit={() => setActiveNavMode("SOVEREIGN_MISSION_CONTROL")}
              onOpenWindTunnel={() => setActiveNavMode("VIRTUAL_WIND_TUNNEL")}
              onOpenDigitalTwin={() => setActiveNavMode("DIGITAL_TWIN")}
              onOpenMissionPlanner={() => setActiveNavMode("ISRO_NASA_MISSION")}
              onOpenAeroDb={() => setActiveNavMode("AERODB")}
            />
          ) : activeNavMode === "SOVEREIGN_MISSION_CONTROL" ? (
            <SovereignMissionControlDashboard apiBase={API_BASE} />
          ) : activeNavMode === "AEROCRAFT_STUDIO" ? (
            <AeroCraftStudio />
          ) : activeNavMode === "AUTONOMOUS_COCKPIT" ? (
            <AutonomousResearchCockpit
              apiBase={API_BASE}
              onOpenWindTunnel={() => setActiveNavMode("VIRTUAL_WIND_TUNNEL")}
              onOpenDigitalTwin={() => setActiveNavMode("DIGITAL_TWIN")}
              onOpenMissionPlanner={() => setActiveNavMode("ISRO_NASA_MISSION")}
            />
          ) : activeNavMode === "VIRTUAL_WIND_TUNNEL" ? (
            <VirtualWindTunnelStudio
              apiBase={API_BASE}
              onOpenPricing={() => setPricingModalOpen(true)}
              onAskCopilot={(q) => {
                setCopilotExternalPrompt(q);
                setChatOpen(true);
              }}
              onTelemetryUpdate={setActiveWingTelemetry}
            />
          ) : activeNavMode === "ISRO_NASA_MISSION" ? (
            <IsroNasaMissionStudio apiBase={API_BASE} />
          ) : activeNavMode === "GOVERNOR_HARNESS" ? (
            <div className="p-6 max-w-7xl mx-auto w-full">
              <GovernorTaskHarnessPanel />
            </div>
          ) : activeNavMode === "DIGITAL_TWIN" ? (
            <DigitalTwinStudio apiBase={API_BASE} />
          ) : activeNavMode === "AERODB" ? (
            <div className="p-6 max-w-7xl mx-auto w-full" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <EpistemicRadarPanel apiBase={API_BASE} />
              <AeroDbPanel apiBase={API_BASE} />
            </div>
          ) : (
            <InvestigationWorkspace
              apiBase={API_BASE}
              externalMode={activeNavMode}
              onModeChange={(mode) => setActiveNavMode(mode)}
              externalExportOpen={exportOpen}
              onExportClose={() => setExportOpen(false)}
              externalTourOpen={tourOpen}
              onTourClose={() => setTourOpen(false)}
            />
          )}
        </main>

        {/* ─── Footer Telemetry Notice ─── */}
        <footer
          style={{
            borderTop: "1px solid rgba(255, 255, 255, 0.06)",
            padding: "12px 24px",
            background: "rgba(7, 10, 18, 0.9)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            fontSize: "0.7rem",
            color: "#64748b",
          }}
        >
          <div>
            <strong style={{ color: "#94a3b8" }}>AASI Mission Control v1.0 Enterprise:</strong>{" "}
            Multi-fidelity epistemic validation • Zero numerical fabrication • ASME V&amp;V 20 Principles
          </div>
          <div style={{ display: "flex", gap: "16px", fontFamily: "var(--font-mono)" }}>
            <span>ORACLE: ACTIVE (12 BENCHMARKS)</span>
            <span>MEMORY: CANONICAL</span>
            <span>COMPUTE: READY</span>
          </div>
        </footer>
      </div>

      {/* ─── Command Palette Modal ─── */}
      <CommandPaletteModal
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        commands={commands}
      />

      {/* ─── Floating Chat Assistant & Aerospace Reasoning Copilot ─── */}
      <ChatPanel
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        activeNavMode={activeNavMode}
        activeWingTelemetry={activeWingTelemetry}
        externalPrompt={copilotExternalPrompt}
        onClearExternalPrompt={() => setCopilotExternalPrompt(null)}
        onLaunchStage={handleLaunchStageFromHub}
        onNavigateMode={(mode) => setActiveNavMode(mode)}
        onOpenEpochHub={() => setEpochHubOpen(true)}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        apiBase={API_BASE}
      />

      {/* ─── Self-Serve Pricing & Stripe Billing Modal ─── */}
      <PricingBillingModal
        isOpen={pricingModalOpen}
        onClose={() => setPricingModalOpen(false)}
        apiBase={API_BASE}
        orgId={authUser?.org_id || "ORG-DEFAULT"}
        onPlanActivated={(plan) => {
          setActivePlanId(plan);
          try {
            localStorage.setItem("aasi_active_plan", plan);
          } catch {}
        }}
      />

      {/* ─── Persistent Floating AI Copilot Trigger ─── */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          style={{
            position: "fixed",
            bottom: "22px",
            right: "22px",
            height: "44px",
            padding: "0 18px",
            borderRadius: "22px",
            background: "linear-gradient(135deg, #4f46e5, #0284c7)",
            color: "#ffffff",
            border: "1px solid rgba(255, 255, 255, 0.3)",
            boxShadow: "0 6px 20px rgba(79, 70, 229, 0.35)",
            zIndex: 999,
            display: "flex",
            alignItems: "center",
            gap: "9px",
            cursor: "pointer",
            fontWeight: 700,
            fontSize: "0.82rem",
            transition: "transform 0.18s ease, box-shadow 0.18s ease",
          }}
          title="Open AASI Aerospace Reasoning AI Copilot"
        >
          <Brain size={16} />
          <span>Aerospace AI Copilot</span>
          <span
            style={{
              fontSize: "0.62rem",
              background: "rgba(255, 255, 255, 0.25)",
              padding: "2px 6px",
              borderRadius: "10px",
            }}
          >
            50 Stages
          </span>
        </button>
      )}

      {/* ─── User Authentication Modal ─── */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        apiBase={API_BASE}
        currentUser={authUser}
        onAuthSuccess={(user, token) => setAuthUser(user)}
        onLogout={() => setAuthUser(null)}
      />

      {/* ─── Cryptographic Audit Trail Modal ─── */}
      <AuditTrailModal
        isOpen={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
        orgId={authUser?.org_id || "default"}
        apiBase={API_BASE}
      />

      {/* ─── Enterprise Overview & V&V Certification Modal ─── */}
      <EnterpriseOverviewModal
        isOpen={enterpriseModalOpen}
        onClose={() => setEnterpriseModalOpen(false)}
      />

      {/* ─── 3D Surface Pressure & Mesh Contour Visualizer Modal ─── */}
      <ThreeDimensionalPressureMesh
        isOpen={mesh3DOpen}
        onClose={() => setMesh3DOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 2: Transonic Shock-Capturing Neural Operator Studio Modal ─── */}
      <TransonicTransolverStudio
        isOpen={transonicStudioOpen}
        onClose={() => setTransonicStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 3: High-Reynolds Turbulence SciML Studio Modal ─── */}
      <TurbulenceSciMLStudio
        isOpen={turbulenceStudioOpen}
        onClose={() => setTurbulenceStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 4: SE(3)-Equivariant 3D Airframe GNN Studio Modal ─── */}
      <EquivariantGNNStudio
        isOpen={egnnStudioOpen}
        onClose={() => setEgnnStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 5: Epistemic Uncertainty & Conformal Prediction Studio Modal ─── */}
      <ConformalUncertaintyStudio
        isOpen={conformalStudioOpen}
        onClose={() => setConformalStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 6: Hypersonic Non-Equilibrium Aerothermodynamics Studio Modal ─── */}
      <HypersonicAerothermoStudio
        isOpen={hypersonicStudioOpen}
        onClose={() => setHypersonicStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 7: FSI & Transonic Flutter Prediction Studio Modal ─── */}
      <FSIFlutterStudio
        isOpen={flutterStudioOpen}
        onClose={() => setFlutterStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 8: Inverse Generative Diffusion Studio Modal ─── */}
      <InverseDiffusionStudio
        isOpen={diffusionStudioOpen}
        onClose={() => setDiffusionStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 9: Deep RL Closed-Loop Active Flow Control Studio Modal ─── */}
      <ActiveFlowControlStudio
        isOpen={afcStudioOpen}
        onClose={() => setAfcStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 10: Automated ASME V&V 20 & NASA-STD-7009B CAS Dossier Studio Modal ─── */}
      <AsmeCertificationDossierStudio
        isOpen={asmeStudioOpen}
        onClose={() => setAsmeStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 11: High-Precision Orbital Dynamics Studio Modal ─── */}
      <OrbitalDynamicsStudio
        isOpen={orbitalStudioOpen}
        onClose={() => setOrbitalStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 12: NavIC & SpaDeX Autonomous Docking Studio Modal ─── */}
      <SpadexDockingStudio
        isOpen={spadexStudioOpen}
        onClose={() => setSpadexStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 13: Project NETRA Swarm CAM Synthesizer Studio Modal ─── */}
      <ProjectNetraSSAStudio
        isOpen={netraStudioOpen}
        onClose={() => setNetraStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 14: Neural Lyapunov Flight Envelope & RTA Studio Modal ─── */}
      <NeuralLyapunovStudio
        isOpen={lyapunovStudioOpen}
        onClose={() => setLyapunovStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 15: Sovereign Airspace 4D Trajectory & C-ATFM Studio Modal ─── */}
      <CatfmAirspaceStudio
        isOpen={catfmStudioOpen}
        onClose={() => setCatfmStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 16: Autonomous Popperian Hypothesis Discovery Studio Modal ─── */}
      <PopperianDiscoveryStudio
        isOpen={discoveryStudioOpen}
        onClose={() => setDiscoveryStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 17: Cryogenic & Rotating Detonation Engine Studio Modal ─── */}
      <RotatingDetonationStudio
        isOpen={rdeStudioOpen}
        onClose={() => setRdeStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 18: Formally Verified DO-178C Level A Flight Code Synthesizer Studio Modal ─── */}
      <CertifiedCodeSynthesizerStudio
        isOpen={certifiedCodeStudioOpen}
        onClose={() => setCertifiedCodeStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 19: Hardware-in-the-Loop 1000 Hz Avionics Testbed Studio Modal ─── */}
      <AvionicsHILTestbedStudio
        isOpen={hilStudioOpen}
        onClose={() => setHilStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 20: The Autonomous Discovery Machine & Landmark Publication Studio Modal ─── */}
      <LandmarkPublicationStudio
        isOpen={publicationStudioOpen}
        onClose={() => setPublicationStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 21: Autonomous Cislunar & Lagrange Point Halo Orbit Manifold Studio Modal ─── */}
      <CislunarManifoldStudio
        isOpen={cislunarStudioOpen}
        onClose={() => setCislunarStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 22: Relativistic Planetary EDL & Optical TRN Studio Modal ─── */}
      <PlanetaryEdlStudio
        isOpen={edlStudioOpen}
        onClose={() => setEdlStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 23: MHD Hypersonic Plasma Shielding Studio Modal ─── */}
      <MhdPlasmaShieldStudio
        isOpen={mhdStudioOpen}
        onClose={() => setMhdStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 24: Neuromorphic Event-Camera SSA Tracker Modal ─── */}
      <NeuromorphicSsaStudio
        isOpen={ssaStudioOpen}
        onClose={() => setSsaStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 25: Deep Space Optical Comms & QKD Studio Modal ─── */}
      <OpticalQkdStudio
        isOpen={qkdStudioOpen}
        onClose={() => setQkdStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 26: Autonomous UAV Swarm Coordinator Modal ─── */}
      <SwarmCoordinatorStudio
        isOpen={swarmStudioOpen}
        onClose={() => setSwarmStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 27: Hypersonic Interceptor Guidance Studio Modal ─── */}
      <HypersonicInterceptorStudio
        isOpen={interceptorStudioOpen}
        onClose={() => setInterceptorStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 28: Metamaterial RCS & Inverse Stealth Synthesizer Modal ─── */}
      <MetamaterialRcsStudio
        isOpen={rcsStudioOpen}
        onClose={() => setRcsStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 29: Zero-Trust Post-Quantum Spacecraft Bus Security Modal ─── */}
      <PostQuantumBusStudio
        isOpen={pqcStudioOpen}
        onClose={() => setPqcStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 30: Autonomous Aerial Refueling & Docking CBF Modal ─── */}
      <AerialRefuelingStudio
        isOpen={refuelingStudioOpen}
        onClose={() => setRefuelingStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 31: Multidisciplinary Topology Optimization to LPBF Modal ─── */}
      <GenerativeMdoStudio
        isOpen={mdoStudioOpen}
        onClose={() => setMdoStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 32: In-Situ LPBF Melt-Pool PINN Digital Twin Modal ─── */}
      <AdditiveMeltPoolStudio
        isOpen={meltpoolStudioOpen}
        onClose={() => setMeltpoolStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 33: Autonomous Ultrasonic & X-Ray CT NDT Studio Modal ─── */}
      <AcousticNdtStudio
        isOpen={ndtStudioOpen}
        onClose={() => setNdtStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 34: Composite Layup & Fracture Mechanics Twin Modal ─── */}
      <CompositeFractureStudio
        isOpen={compositeStudioOpen}
        onClose={() => setCompositeStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 35: Digital Thread Merkle Lineage & AS9100D Passport Modal ─── */}
      <DigitalThreadPassportStudio
        isOpen={digitalThreadStudioOpen}
        onClose={() => setDigitalThreadStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 36: Constellation Insurance & Actuarial Risk Engine Modal ─── */}
      <ConstellationInsuranceStudio
        isOpen={insuranceStudioOpen}
        onClose={() => setInsuranceStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 37: FAA Part 23/25 & DGCA Airworthiness Dossier Synthesizer Modal ─── */}
      <AirworthinessDossierStudio
        isOpen={airworthinessStudioOpen}
        onClose={() => setAirworthinessStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 38: Sovereign SaaS Gateway & Token Metering Modal ─── */}
      <SovereignGatewayStudio
        isOpen={gatewayStudioOpen}
        onClose={() => setGatewayStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 39: SAF & ICAO CORSIA Carbon Twin Modal ─── */}
      <SafCarbonTwinStudio
        isOpen={safStudioOpen}
        onClose={() => setSafStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Stage 40: Turbofan Fleet RUL & Predictive Maintenance Modal ─── */}
      <TurbofanFleetRulStudio
        isOpen={fleetRulStudioOpen}
        onClose={() => setFleetRulStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Autonomous Airfoil Shape Optimization Studio Modal ─── */}
      <AirfoilOptimizationStudio
        isOpen={optStudioOpen}
        onClose={() => setOptStudioOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Mission Telemetry & Observability Modal ─── */}
      <EnterpriseTelemetryDashboard
        isOpen={telemetryOpen}
        onClose={() => setTelemetryOpen(false)}
        apiBase={API_BASE}
      />

      {/* ─── Aerospace Subdomain Benchmark Hub Modal ─── */}
      <SubdomainBenchmarkModal
        isOpen={subdomainBenchmarkOpen}
        onClose={() => setSubdomainBenchmarkOpen(false)}
      />

      {/* ─── 50-Stage Master Hub & Architecture Matrix (Epochs I–X) ─── */}
      <EpochNavigatorHub
        isOpen={epochHubOpen}
        onClose={() => setEpochHubOpen(false)}
        onLaunchStage={handleLaunchStageFromHub}
        onAskCopilot={(q) => {
          setCopilotExternalPrompt(q);
          setChatOpen(true);
        }}
      />
    </div>
  );
}
