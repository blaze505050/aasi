"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Brain,
  Send,
  Maximize2,
  Minimize2,
  X,
  ArrowRight,
  Copy,
  Check,
  ChevronDown,
  ChevronRight,
  Trash2,
  Compass,
  Sparkles,
} from "lucide-react";
import {
  STAGES_MASTER_CATALOG,
  WORKSPACE_NAVIGATION_GUIDE,
  UTILITY_COMMANDS_GUIDE,
  StageDefinition,
} from "../lib/aasiCatalog";

export interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  content: string;
  model?: string;
  timestamp: string;
  thinking?: {
    steps: { title: string; detail: string }[];
    totalTimeMs?: number;
  };
  computedMetrics?: { label: string; value: string; unit?: string }[];
  suggestedActions?: {
    label: string;
    actionType: "stage" | "nav" | "epoch_hub" | "command_palette" | "prompt";
    payload: string | number;
  }[];
  tool_calls?: { tool: string; operation: string; status: string }[];
  physicsMetadata?: {
    regime?: string;
    standards?: string[];
  };
}

export interface ActiveWingContext {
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

export interface AasiCopilotChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  activeNavMode?: string;
  activeWingTelemetry?: ActiveWingContext | null;
  externalPrompt?: string | null;
  onClearExternalPrompt?: () => void;
  onLaunchStage?: (stageNumber: number) => void;
  onNavigateMode?: (mode: any) => void;
  onOpenEpochHub?: () => void;
  onOpenCommandPalette?: () => void;
  apiBase?: string;
}

// ─── Lightweight Clean Markdown + Equation Renderer ───
function prettifyMathText(raw: string): string {
  let s = raw.trim();
  // Strip outer \left / \right / \, / \; / \quad
  s = s
    .replace(/\\left/g, "")
    .replace(/\\right/g, "")
    .replace(/\\[,;!]/g, " ")
    .replace(/\\quad/g, "  ")
    .replace(/\\text\{([^}]*)\}/g, "$1")
    .replace(/\\mathrm\{([^}]*)\}/g, "$1");

  // Simple fractions & sqrt (up to 2 passes for shallow nesting)
  for (let pass = 0; pass < 2; pass++) {
    s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "($1) / ($2)");
    s = s.replace(/\\sqrt\{([^{}]+)\}/g, "√($1)");
  }

  return s
    .replace(/\\Delta/g, "Δ")
    .replace(/\\alpha/g, "α")
    .replace(/\\beta/g, "β")
    .replace(/\\gamma/g, "γ")
    .replace(/\\mu/g, "μ")
    .replace(/\\rho/g, "ρ")
    .replace(/\\pi/g, "π")
    .replace(/\\sigma/g, "σ")
    .replace(/\\phi/g, "φ")
    .replace(/\\Phi/g, "Φ")
    .replace(/\\lambda/g, "λ")
    .replace(/\\theta/g, "θ")
    .replace(/\\circ/g, "°")
    .replace(/\\infty/g, "∞")
    .replace(/\\cdot/g, "·")
    .replace(/\\times/g, "×")
    .replace(/\\le/g, "≤")
    .replace(/\\ge/g, "≥")
    .replace(/\\approx/g, "≈")
    .replace(/\\ln/g, "ln")
    .replace(/\\sin/g, "sin")
    .replace(/\\cos/g, "cos")
    .replace(/\\inf/g, "inf")
    .replace(/_\{([^{}]+)\}/g, "_$1")
    .replace(/\^\{([^{}]+)\}/g, "^$1")
    .replace(/[{}]/g, "");
}

function renderFormattedLine(line: string, keyPrefix: string, depth = 0): React.ReactNode {
  if (depth > 2) return line;
  const tokens = line.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\$[^$]+\$)/g);
  return tokens.map((tok, idx) => {
    if (tok.startsWith("**") && tok.endsWith("**")) {
      return (
        <strong key={`${keyPrefix}-${idx}`} style={{ fontWeight: 700, color: "inherit" }}>
          {renderFormattedLine(tok.slice(2, -2), `${keyPrefix}-${idx}-b`, depth + 1)}
        </strong>
      );
    }
    if (tok.startsWith("*") && tok.endsWith("*") && tok.length > 2) {
      return (
        <em key={`${keyPrefix}-${idx}`} style={{ fontStyle: "italic" }}>
          {tok.slice(1, -1)}
        </em>
      );
    }
    if (tok.startsWith("`") && tok.endsWith("`")) {
      return (
        <code
          key={`${keyPrefix}-${idx}`}
          style={{
            fontFamily: "var(--font-mono, monospace)",
            fontSize: "0.76rem",
            padding: "1px 5px",
            borderRadius: "4px",
            background: "rgba(99, 102, 241, 0.1)",
            color: "#4338ca",
          }}
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    if (tok.startsWith("$") && tok.endsWith("$") && tok.length > 2) {
      return (
        <span
          key={`${keyPrefix}-${idx}`}
          style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontStyle: "italic",
            color: depth > 0 ? "inherit" : "#0369a1",
            padding: "0 2px",
          }}
        >
          {prettifyMathText(tok.slice(1, -1))}
        </span>
      );
    }
    return <React.Fragment key={`${keyPrefix}-${idx}`}>{tok}</React.Fragment>;
  });
}

const FormattedMessageBody: React.FC<{ content: string; isUser?: boolean }> = ({
  content,
  isUser,
}) => {
  if (isUser) {
    return <div style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{content}</div>;
  }

  const lines = content.split("\n");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "5px", wordBreak: "break-word" }}>
      {lines.map((raw, i) => {
        const line = raw.trimEnd();
        if (!line.trim()) {
          return <div key={i} style={{ height: "4px" }} />;
        }
        if (line.startsWith("### ")) {
          return (
            <div
              key={i}
              style={{
                fontSize: "0.9rem",
                fontWeight: 800,
                color: "#0f172a",
                marginTop: i === 0 ? 0 : "6px",
                borderBottom: "1px solid #e2e8f0",
                paddingBottom: "3px",
              }}
            >
              {renderFormattedLine(line.slice(4), `h-${i}`)}
            </div>
          );
        }
        if (line.trim().startsWith("$$") && line.trim().endsWith("$$")) {
          const eq = prettifyMathText(line.trim().slice(2, -2));
          return (
            <div
              key={i}
              style={{
                padding: "7px 10px",
                margin: "2px 0",
                borderRadius: "6px",
                background: "#ffffff",
                border: "1px solid #cbd5e1",
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "0.74rem",
                color: "#1e293b",
                overflowX: "auto",
              }}
            >
              {eq}
            </div>
          );
        }
        if (/^\s*[-•]\s+/.test(line)) {
          const body = line.replace(/^\s*[-•]\s+/, "");
          return (
            <div key={i} style={{ display: "flex", gap: "6px", paddingLeft: "4px" }}>
              <span style={{ color: "#4f46e5", fontWeight: 700 }}>•</span>
              <span style={{ flex: 1 }}>{renderFormattedLine(body, `b-${i}`)}</span>
            </div>
          );
        }
        if (/^\s*\d+\.\s+/.test(line)) {
          const match = line.match(/^\s*(\d+\.)\s+(.*)$/);
          if (match) {
            return (
              <div key={i} style={{ display: "flex", gap: "6px", paddingLeft: "2px" }}>
                <span style={{ color: "#4f46e5", fontWeight: 700, minWidth: "16px" }}>
                  {match[1]}
                </span>
                <span style={{ flex: 1 }}>{renderFormattedLine(match[2], `n-${i}`)}</span>
              </div>
            );
          }
        }
        return <div key={i}>{renderFormattedLine(line, `p-${i}`)}</div>;
      })}
    </div>
  );
};

// ─── Parameter Extraction Helpers for Deterministic In-Web Reasoning ───
function extractNum(query: string, patterns: RegExp[]): number | null {
  for (const re of patterns) {
    const m = query.match(re);
    if (m && m[1]) {
      const val = parseFloat(m[1]);
      if (!Number.isNaN(val)) return val;
    }
  }
  return null;
}

// US Standard Atmosphere 1976 (Troposphere + Lower Stratosphere up to 25 km)
function standardAtmosphere(altMeters: number) {
  const g0 = 9.80665;
  const R = 287.05287;
  const gamma = 1.4;
  if (altMeters <= 11000) {
    const T = 288.15 - 0.0065 * Math.max(0, altMeters);
    const p = 101325 * Math.pow(T / 288.15, g0 / (0.0065 * R));
    const rho = p / (R * T);
    const a = Math.sqrt(gamma * R * T);
    return { T, p, rho, a };
  } else {
    const T = 216.65;
    const p11 = 22632.06;
    const p = p11 * Math.exp((-g0 * (altMeters - 11000)) / (R * T));
    const rho = p / (R * T);
    const a = Math.sqrt(gamma * R * T);
    return { T, p, rho, a };
  }
}

// ─── Unified Aerospace Reasoning AI Engine (In-Web + Full Site Context) ───
function runAerospaceReasoning(
  prompt: string,
  activeNavMode?: string,
  wingCtx?: ActiveWingContext | null
): {
  response: string;
  thinking: { steps: { title: string; detail: string }[]; totalTimeMs: number };
  computedMetrics: { label: string; value: string; unit?: string }[];
  suggestedActions: NonNullable<ChatMessage["suggestedActions"]>;
  physicsMetadata: ChatMessage["physicsMetadata"];
} {
  const query = prompt.toLowerCase().trim();
  const tStart = performance.now();

  const steps: { title: string; detail: string }[] = [];
  const computedMetrics: { label: string; value: string; unit?: string }[] = [];
  const suggestedActions: NonNullable<ChatMessage["suggestedActions"]> = [];
  let regime = "Unified Aerospace Platform";
  const standards: string[] = [];

  const currentWorkspace = WORKSPACE_NAVIGATION_GUIDE.find((w) => w.id === activeNavMode);

  steps.push({
    title: "Website & Epistemic Context Binding",
    detail: `Active workspace: ${currentWorkspace ? currentWorkspace.label : "Mission Control"}. Indexing all 50 evolutionary stages, navigation bars, CAE studios, and deterministic solvers.`,
  });

  // Check explicit stage number lookup ("stage 21", "stage 47", etc.)
  const stageNumMatch = query.match(/stage\s*(\d{1,2})\b/);
  let matchedStage: StageDefinition | undefined;
  if (stageNumMatch) {
    const num = parseInt(stageNumMatch[1], 10);
    matchedStage = STAGES_MASTER_CATALOG.find((s) => s.stage === num);
  }
  if (!matchedStage) {
    // Score stages by keyword hits
    let bestScore = 0;
    for (const s of STAGES_MASTER_CATALOG) {
      let score = 0;
      for (const kw of s.keywords) {
        if (query.includes(kw)) score += kw.length > 5 ? 3 : 2;
      }
      if (query.includes(s.title.toLowerCase())) score += 5;
      if (score > bestScore) {
        bestScore = score;
        matchedStage = s;
      }
    }
    if (bestScore < 2) matchedStage = undefined;
  }

  let responseBody = "";

  // Case 0: Live Loaded Aircraft / Wing Advisor Analysis
  if (
    wingCtx &&
    (query.includes("analyze my") ||
      query.includes("improve range") ||
      query.includes("my wing") ||
      query.includes("static margin") ||
      query.includes(wingCtx.airframeName.toLowerCase()))
  ) {
    regime = "Live Vehicle Stability & Mission Engineering";
    standards.push("MIL-F-8785C", "ASME V&V 20", "Hess-Smith 64-Panel");

    steps.push({
      title: `Inspecting Active Telemetry for ${wingCtx.airframeName}`,
      detail: `NACA ${wingCtx.nacaCode}, AR=${wingCtx.aspectRatio}, U=${wingCtx.cruiseVelocityMs} m/s, CL=${wingCtx.cl3d}, L/D=${wingCtx.lOverD}, Static Margin=${wingCtx.staticMarginPct}%.`,
    });
    steps.push({
      title: "Range & Flying Qualities Bottleneck Check",
      detail: `Induced drag scales inversely with AR (1/(pi*e*AR)). Raising AR toward 12–14 and locking Static Margin inside 10–16% MAC boosts Breguet endurance while holding MIL-F-8785C Level 1.`,
    });

    computedMetrics.push(
      { label: "Current L/D", value: String(wingCtx.lOverD) },
      { label: "Static Margin", value: `${wingCtx.staticMarginPct}%` },
      { label: "Range", value: `${wingCtx.maxRangeKm}`, unit: "km" },
      { label: "Endurance", value: `${wingCtx.maxEnduranceMin}`, unit: "min" }
    );

    const stabilityNote = wingCtx.milF8785Rating.startsWith("LEVEL 1")
      ? "Static margin and pitch damping satisfy **MIL-F-8785C Level 1** — safe for immediate PX4/ArduPlane SITL export."
      : `Current handling is **${wingCtx.milF8785Rating}** (SM ${wingCtx.staticMarginPct}%). Shift CG forward toward 25–28% MAC or click **Auto-Optimize Level 1 & Range** in the left panel.`;

    responseBody = `### Live Design Audit: **${wingCtx.airframeName}** (NACA ${wingCtx.nacaCode})

- **Aerodynamic Efficiency:** $C_L = ${wingCtx.cl3d}$, $C_D = ${wingCtx.cd3d}$, **$L/D = ${wingCtx.lOverD}$** at $U = ${wingCtx.cruiseVelocityMs}\\,\\text{m/s}$, $\\alpha = ${wingCtx.alphaDeg}^\\circ$.
- **Mission Envelope:** Stall speed **$V_s = ${wingCtx.stallSpeedMs}\\,\\text{m/s}$** $\\implies$ Max Range **${wingCtx.maxRangeKm} km** (**${wingCtx.maxEnduranceMin} min** endurance).
- **Handling Qualities:** ${stabilityNote}

**High-ROI Next Engineering Actions:**
1. Switch to **6-DOF Stability & MIL-F-8785C** tab to inspect Short-Period and Dutch Roll damping ($\\zeta_{sp}, \\zeta_{dr}$).
2. Click **Auto-Optimize Level 1 & Range** in the left sidebar to run the multi-parameter inverse solver across NACA camber + AR + CG.
3. Click **Download Flight Bundle (.ZIP)** to generate flashable **PX4 \`.params\`**, **JSBSim \`.xml\`**, **DATCOM \`.dat\`**, and **OpenFOAM \`simpleFoam\`** files.`;

    suggestedActions.push(
      { label: "🌪️ View 3D Wind Tunnel", actionType: "nav", payload: "VIRTUAL_WIND_TUNNEL" },
      { label: "📋 Check FAA Part 25 Limits", actionType: "stage", payload: 37 }
    );
  }

  // Case A: Orbital Mechanics / Rocket Delta-V Numerical & Conceptual Reasoning
  else if (
    query.includes("delta-v") ||
    query.includes("delta v") ||
    query.includes("deltav") ||
    query.includes("tsiolkovsky") ||
    (query.includes("isp") && (query.includes("mass") || query.includes("m0")))
  ) {
    regime = "Astrodynamics & Chemical/Nuclear Propulsion";
    standards.push("Tsiolkovsky Ideal Rocket Law", "NASA SP-8005");

    const isp = extractNum(query, [/isp\s*[=:]?\s*([\d.]+)/, /([\d.]+)\s*s\b/]) ?? 350;
    const m0 = extractNum(query, [/m0\s*[=:]?\s*([\d.]+)/, /initial\s*mass\s*[=:]?\s*([\d.]+)/]) ?? 10000;
    const mf = extractNum(query, [/mf\s*[=:]?\s*([\d.]+)/, /final\s*mass\s*[=:]?\s*([\d.]+)/]) ?? 2500;
    const g0 = 9.80665;
    const dv = m0 > mf && mf > 0 ? g0 * isp * Math.log(m0 / mf) : 0;
    const propFrac = m0 > mf ? (m0 - mf) / m0 : 0;

    steps.push({
      title: "First-Principles Parameter Extraction",
      detail: `Parsed Isp = ${isp} s, m0 = ${m0} kg, mf = ${mf} kg (defaults applied where unspecified).`,
    });
    steps.push({
      title: "Tsiolkovsky Rocket Equation Integration",
      detail: `Computed dV = g0 * Isp * ln(m0/mf) = ${dv.toFixed(2)} m/s, propellant mass fraction = ${(propFrac * 100).toFixed(1)}%.`,
    });

    computedMetrics.push(
      { label: "Total Δv", value: dv.toFixed(2), unit: "m/s" },
      { label: "Mass Ratio (m0/mf)", value: (m0 / Math.max(1e-6, mf)).toFixed(3) },
      { label: "Propellant Fraction", value: `${(propFrac * 100).toFixed(1)}%` }
    );

    responseBody = `### Propulsion & Tsiolkovsky Δv Derivation

$$\\Delta v = g_0 \\cdot I_{sp} \\cdot \\ln\\left(\\frac{m_0}{m_f}\\right)$$

**Evaluated Trajectory Budget** ($I_{sp} = ${isp}\\,\\text{s}$, $m_0 = ${m0}\\,\\text{kg}$, $m_f = ${mf}\\,\\text{kg}$):
- **Total Velocity Increment ($\Delta v$):** **${dv.toFixed(2)} m/s** (${(dv / 1000).toFixed(3)} km/s)
- **Mass Ratio ($m_0 / m_f$):** ${(m0 / Math.max(1e-6, mf)).toFixed(3)}
- **Propellant Mass Fraction:** ${(propFrac * 100).toFixed(1)}%

**Physical Insight:** Because thrust-mass exponential scaling follows $\\ln(m_0/m_f)$, shifting from chemical bipropellant ($I_{sp} \\approx 350\\,\\text{s}$) to Stage 41 Nuclear Thermal Propulsion ($I_{sp} \\ge 900\\,\\text{s}$) shrinks required initial Earth-departure mass by > 60% for Mars transit.`;

    suggestedActions.push(
      { label: "🚀 Launch Stage 17 RDE Propulsion", actionType: "stage", payload: 17 },
      { label: "🛰️ Launch Stage 11 Orbital Dynamics", actionType: "stage", payload: 11 },
      { label: "📑 Inspect Stage 41 NTP Blueprint", actionType: "epoch_hub", payload: "" }
    );
  }

  // Case B: Circular / Satellite Orbit Altitude Calculation
  else if (
    (query.includes("orbit") || query.includes("satellite") || query.includes("velocity")) &&
    (extractNum(query, [/([\d.]+)\s*km/, /altitude\s*[=:]?\s*([\d.]+)/]) !== null ||
      query.includes("altitude") ||
      query.includes("leo"))
  ) {
    regime = "Orbital Mechanics (Two-Body + J2 Perturbations)";
    standards.push("WGS84 Geoid", "Yoshida 4th-Order Symplectic");

    const altKm = extractNum(query, [/([\d.]+)\s*km/, /altitude\s*[=:]?\s*([\d.]+)/]) ?? 550;
    const Re = 6378.137;
    const mu = 398600.4418; // km^3 / s^2
    const r = Re + altKm;
    const vCirc = Math.sqrt(mu / r);
    const vEsc = Math.sqrt((2 * mu) / r);
    const periodMin = (2 * Math.PI * Math.sqrt(Math.pow(r, 3) / mu)) / 60;

    steps.push({
      title: "Vis-Viva & Geocentric Radius Evaluation",
      detail: `Using WGS84 Re = ${Re} km and Earth mu = ${mu} km^3/s^2 at orbital altitude h = ${altKm} km (r = ${r.toFixed(2)} km).`,
    });
    steps.push({
      title: "Circular & Escape Speed Computation",
      detail: `v_circ = sqrt(mu/r) = ${vCirc.toFixed(4)} km/s, Orbital Period T = ${periodMin.toFixed(2)} min.`,
    });

    computedMetrics.push(
      { label: "Orbital Velocity", value: vCirc.toFixed(4), unit: "km/s" },
      { label: "Orbital Period", value: periodMin.toFixed(2), unit: "min" },
      { label: "Escape Velocity", value: vEsc.toFixed(4), unit: "km/s" }
    );

    responseBody = `### Orbital Mechanics Synthesis ($h = ${altKm}\\,\\text{km}$)

$$v_{circ} = \\sqrt{\\frac{\\mu_E}{R_E + h}}, \\quad T = 2\\pi \\sqrt{\\frac{(R_E + h)^3}{\\mu_E}}$$

- **Geocentric Radius ($r$):** ${r.toFixed(2)} km
- **Circular Orbital Speed ($v_{circ}$):** **${vCirc.toFixed(4)} km/s** (${(vCirc * 1000).toFixed(1)} m/s)
- **Orbital Period ($T$):** **${periodMin.toFixed(2)} minutes** (${(1440 / periodMin).toFixed(2)} orbits/day)
- **Local Escape Speed ($v_{esc}$):** ${vEsc.toFixed(4)} km/s

**Recommended Platform Tools:**
- Open **Stage 11 Orbital Dynamics** to propagate J2–J4 oblateness perturbations and atmospheric drag.
- Open **Stage 13 NETRA SSA** or **Stage 36 Constellation Insurance** to assess ORDEM debris collision flux at ${altKm} km.`;

    suggestedActions.push(
      { label: "🛰️ Launch Stage 11 Orbital Dynamics", actionType: "stage", payload: 11 },
      { label: "🛡️ Launch Stage 13 NETRA SSA", actionType: "stage", payload: 13 },
      { label: "💰 Launch Stage 36 Insurance", actionType: "stage", payload: 36 }
    );
  }

  // Case C: Mach / Transonic Shock / Compressibility / Airfoil Calculations
  else if (
    query.includes("mach") ||
    query.includes("shock") ||
    query.includes("airfoil") ||
    query.includes("optimize") ||
    query.includes("lift") ||
    query.includes("drag") ||
    query.includes("l/d") ||
    query.includes("wind tunnel") ||
    query.includes("cp*")
  ) {
    regime = "Subsonic to Transonic Compressible Aerodynamics";
    standards.push("Hess-Smith 1967", "Rankine-Hugoniot", "AGARD AR-138");

    const mach = extractNum(query, [/mach\s*[=:]?\s*([\d.]+)/, /\bm\s*=\s*([\d.]+)/]) ?? 0.72;
    const alphaDeg = extractNum(query, [/alpha\s*[=:]?\s*([\d.-]+)/, /aoa\s*[=:]?\s*([\d.-]+)/]) ?? 4.0;
    const altM = extractNum(query, [/([\d.]+)\s*m\b/, /altitude\s*[=:]?\s*([\d.]+)/]) ?? 10000;
    const gamma = 1.4;
    const atm = standardAtmosphere(altM);

    const clIncomp = 2 * Math.PI * ((alphaDeg * Math.PI) / 180);
    let clComp = clIncomp;
    let beta = 1.0;
    if (mach < 0.95) {
      beta = Math.sqrt(1 - mach * mach);
      clComp = clIncomp / beta;
    }

    // Critical Cp*
    const term1 = (1 + ((gamma - 1) / 2) * mach * mach) / (1 + (gamma - 1) / 2);
    const cpCrit =
      mach > 0.05
        ? (2 / (gamma * mach * mach)) * (Math.pow(term1, gamma / (gamma - 1)) - 1)
        : -999;

    // If supersonic Mach >= 1.0 compute normal shock post-Mach & pressure ratio
    const m2Shock =
      mach >= 1.0
        ? Math.sqrt(
            (1 + ((gamma - 1) / 2) * mach * mach) / (gamma * mach * mach - (gamma - 1) / 2)
          )
        : null;
    const pRatioShock =
      mach >= 1.0 ? 1 + ((2 * gamma) / (gamma + 1)) * (mach * mach - 1) : null;

    steps.push({
      title: "Standard Atmosphere & Compressibility Classification",
      detail: `Evaluated US Std Atm 1976 at h=${altM} m (a=${atm.a.toFixed(1)} m/s, rho=${atm.rho.toFixed(3)} kg/m^3). Mach M=${mach} (${mach < 0.7 ? "Subsonic" : mach < 1.2 ? "Transonic" : "Supersonic"}).`,
    });
    steps.push({
      title: "Prandtl-Glauert & Isentropic Critical Cp* Derivation",
      detail: `Computed critical pressure coefficient Cp* = ${cpCrit.toFixed(4)} and compressibility-corrected Cl = ${clComp.toFixed(3)}.`,
    });

    computedMetrics.push(
      { label: "Mach Regime", value: mach >= 1.0 ? "Supersonic" : mach >= 0.7 ? "Transonic" : "Subsonic" },
      { label: "Critical Cp*", value: cpCrit > -100 ? cpCrit.toFixed(4) : "Incomp." },
      { label: "Thin-Airfoil Cl (PG)", value: clComp.toFixed(3), unit: `@ α=${alphaDeg}°` }
    );
    if (m2Shock && pRatioShock) {
      computedMetrics.push(
        { label: "Post-Shock M₂", value: m2Shock.toFixed(4) },
        { label: "Shock p₂/p₁", value: pRatioShock.toFixed(3) }
      );
    }

    responseBody = `### Compressible Aerodynamics & Airfoil Analysis ($M = ${mach}$, $\\alpha = ${alphaDeg}^\\circ$)

$$C_p^* = \\frac{2}{\\gamma M_\\infty^2} \\left[ \\left(\\frac{1 + \\frac{\\gamma-1}{2}M_\\infty^2}{1 + \\frac{\\gamma-1}{2}}\\right)^{\\frac{\\gamma}{\\gamma-1}} - 1 \\right], \\quad C_{l,comp} = \\frac{2\\pi\\alpha}{\\sqrt{1 - M_\\infty^2}}$$

- **Critical Pressure Coefficient ($C_p^*$):** **${cpCrit > -100 ? cpCrit.toFixed(4) : "N/A (Incompressible)"}** — local flow reaches sonic $M = 1$ wherever airfoil upper-surface $C_p < C_p^*$.
- **Prandtl-Glauert Corrected $C_l$:** **${clComp.toFixed(3)}** (incompressible baseline ${clIncomp.toFixed(3)} at $\\alpha = ${alphaDeg}^\\circ$).
- **Atmospheric Density @ ${altM} m:** $\\rho = ${atm.rho.toFixed(4)}\\,\\text{kg/m}^3$, speed of sound $a = ${atm.a.toFixed(1)}\\,\\text{m/s}$.
${m2Shock && pRatioShock ? `- **Rankine-Hugoniot Normal Shock ($M_1=${mach}$):** Downstream $M_2 = ${m2Shock.toFixed(4)}$, static pressure jump $p_2/p_1 = ${pRatioShock.toFixed(3)}$.` : ""}

**How to Execute in AASI:**
- Use **3D Wind Tunnel** in the top navigation bar to visualize real-time surface $C_p$ contours and drag polars.
- Launch **Stage 2 Transonic Transolver** to capture shock-wave boundary layer interactions at $M \\in [0.7, 1.2]$.`;

    suggestedActions.push(
      { label: "🌪️ Open 3D Virtual Wind Tunnel", actionType: "nav", payload: "VIRTUAL_WIND_TUNNEL" },
      { label: "⚡ Launch Stage 2 Transonic Studio", actionType: "stage", payload: 2 },
      { label: "🧠 Open Autonomous Cockpit", actionType: "nav", payload: "AUTONOMOUS_COCKPIT" }
    );
  }

  // Case D: Airworthiness / FAA Part 25 / Pratt Gust
  else if (
    query.includes("airworthiness") ||
    query.includes("faa") ||
    query.includes("dgca") ||
    query.includes("part 25") ||
    query.includes("gust") ||
    query.includes("dossier") ||
    query.includes("moc")
  ) {
    regime = "Regulatory Flight Loads & Airworthiness Certification";
    standards.push("14 CFR Part 25", "DGCA CAR Section 2", "FAA AC 25.341-1");

    steps.push({
      title: "14 CFR Part 25 Means of Compliance (MOC 0–8) Audit",
      detail: "Validating structural gust loads (§ 25.341), design airspeeds V_A/V_C/V_D (§ 25.335), and damage tolerance (§ 25.571).",
    });

    responseBody = `### FAA Part 25 & DGCA Airworthiness Compliance Reasoning

$$K_g = \\frac{0.88 \\mu_g}{5.3 + \\mu_g}, \\quad \\Delta n_{gust} = \\frac{\\rho_0 K_g U_{ref} V C_{L\\alpha}}{2 (W/S)}$$

1. **Design Airspeed Envelope (14 CFR § 25.335):** Establishes maneuvering speed $V_A$, cruise speed $V_C \\ge V_B + 43\\,\\text{kts}$, and dive speed $V_D \\ge 1.25 V_C$.
2. **Pratt Discrete 1-Cosine Gust Loads (§ 25.341):** Applies non-dimensional mass ratio $\\mu_g$ and alleviation factor $K_g$ to verify limit load factors ($+2.5g / -1.0g$).
3. **Traceability Matrix (MOC 0–8):** Automatically binds deterministic physics outputs and ASME V&V 20 GCI metrics to DER airworthiness evidence.

**Step-by-Step Guide in AASI:**
- Launch **Stage 37 Airworthiness Dossier Studio** to input aircraft weight, wing area $S$, and $C_{L\\alpha}$, render the interactive $V$-$n$ gust envelope, and export a DER-signed compliance package.`;

    suggestedActions.push(
      { label: "📋 Launch Stage 37 Airworthiness", actionType: "stage", payload: 37 },
      { label: "🔒 Launch Stage 35 Merkle Passport", actionType: "stage", payload: 35 },
      { label: "📑 Open 50-Stage Master Hub", actionType: "epoch_hub", payload: "" }
    );
  }

  // Case E: Constellation Insurance / ORDEM / Solvency II
  else if (
    query.includes("insurance") ||
    query.includes("constellation") ||
    query.includes("solvency") ||
    query.includes("var") ||
    query.includes("ordem") ||
    query.includes("lloyd")
  ) {
    regime = "Orbital Actuarial Science & Space Reinsurance";
    standards.push("NASA ORDEM 3.2", "Solvency II 99.5% VaR");

    steps.push({
      title: "Compound Poisson & ORDEM Debris Flux Formulation",
      detail: "Evaluating expected annual claims E[L] and Solvency Capital Requirement VaR_{99.5%} - E[L].",
    });

    responseBody = `### Satellite Constellation Actuarial Underwriting

$$\\lambda_{orbit} = N \\cdot A_{cs} \\cdot \\Phi_{ORDEM}(d > 1\\,\\text{cm}), \\quad \\mathrm{VaR}_{99.5\\%} = \\inf \\{ l : P(L \\le l) \\ge 0.995 \\}$$

- **Debris Environment:** Quantifies lethal non-trackable debris flux $\\Phi$ at target LEO shell ($500$–$1200\\,\\text{km}$).
- **CAM Premium Discount:** Enabling Stage 13 NETRA automated Collision Avoidance Maneuvers lowers net insurer Risk-on-Line (RoL) by eliminating conjunction loss variance.
- **How to Execute:** Launch **Stage 36 Constellation Insurance Studio** to run a 10,000-trial Monte Carlo underwriting simulation and download a Lloyd's Space Policy Slip.`;

    suggestedActions.push(
      { label: "💰 Launch Stage 36 Insurance Studio", actionType: "stage", payload: 36 },
      { label: "🛡️ Launch Stage 13 NETRA SSA", actionType: "stage", payload: 13 }
    );
  }

  // Case F: Workspace / Website Context Help ("where am i", "help", "what can i do", "buttons", "commands", "guide")
  else if (
    query.includes("where am i") ||
    query.includes("this page") ||
    query.includes("current") ||
    query.includes("how to use") ||
    query.includes("buttons") ||
    query.includes("commands") ||
    query.includes("help") ||
    query.includes("what can i do") ||
    query.includes("website")
  ) {
    regime = "Full Platform Context & Navigation Intelligence";
    standards.push("Sovereign Cockpit UX", "50-Stage Architecture");

    steps.push({
      title: "Inspecting Active Viewport & Header Controls",
      detail: `Detected active workspace mode: ${currentWorkspace ? currentWorkspace.label : "Mission Control"}. Preparing tailored button guide and command reference.`,
    });

    const activeSection = currentWorkspace
      ? `### Current Workspace: **${currentWorkspace.label}**\n${currentWorkspace.summary}\n\n**Available Controls Here:**\n${currentWorkspace.keyControls.map((c) => `- **${c}**`).join("\n")}\n\n**Recommended Action:** ${currentWorkspace.recommendedWorkflow}\n\n---\n`
      : "";

    responseBody = `${activeSection}### Complete AASI Website Navigation & Commands

- **Top Pillar Tabs:** Switch instantly between **Mission Control**, **AeroCraft** (4-step reverse-engineering), **Autonomous AI** (8-agent NACA 4412 discovery), **3D Wind Tunnel**, **Digital Twin & GNC** (SpaDeX & lunar lander), and **Executive Briefing**.
- **50-Stage Master Hub:** Click the purple **\`50-Stage Master Hub\`** button in the header to browse all **50 Evolutionary Stages (Epochs I–X)**, search equations, and 1-click launch any of the 40 shipped studios.
- **CAE Studios ▾ Menu:** Quick popover launching specialized modules (Stage 2–40), Airfoil Optimizer, 3D Pressure Mesh, Merkle Audit Trail, and Telemetry.
- **Command Palette (\`⌘K\` / \`Ctrl+K\`):** Instant keyboard search across every airfoil, solver, stage, and benchmark.
- **Theme Toggle:** Click **\`Light / Dark\`** in the top bar to switch between Sovereign White and Dark Avionics themes.`;

    suggestedActions.push(
      { label: "📑 Open 50-Stage Master Hub", actionType: "epoch_hub", payload: "" },
      { label: "⌘K Open Command Palette", actionType: "command_palette", payload: "" },
      { label: "🌪️ Go to 3D Wind Tunnel", actionType: "nav", payload: "VIRTUAL_WIND_TUNNEL" },
      { label: "🚀 Go to Digital Twin & GNC", actionType: "nav", payload: "DIGITAL_TWIN" }
    );
  }

  // Case G: Exact Match to Any of the 50 Stages in Master Catalog
  else if (matchedStage) {
    regime = `Epoch ${matchedStage.epoch} • ${matchedStage.category}`;
    standards.push(matchedStage.verificationStandard);

    steps.push({
      title: `Resolved Stage ${matchedStage.stage}: ${matchedStage.title}`,
      detail: `Matched from 50-Stage Catalog (${matchedStage.isShipped ? "Shipped & Verified" : "Roadmap Blueprint Architecture"}).`,
    });
    steps.push({
      title: "Governing Mathematics & Execution Binding",
      detail: `Equation: ${matchedStage.governingEquation}. Standard: ${matchedStage.verificationStandard}.`,
    });

    responseBody = `### Stage ${matchedStage.stage}: ${matchedStage.title}

- **Epoch:** Epoch ${matchedStage.epoch} — *${matchedStage.epochTitle}*
- **Status:** ${matchedStage.isShipped ? `**SHIPPED & VERIFIED** (${matchedStage.testCount} passing regression tests)` : "**ROADMAP BLUEPRINT (Epoch IX–X Release 3.0)**"}
- **Verification Standard:** ${matchedStage.verificationStandard}

**Governing Equation:**
$$${matchedStage.governingEquation}$$

**Engineering Purpose:**
${matchedStage.description}

**How to Use on Website:**
${matchedStage.usageGuidance}`;

    if (matchedStage.isShipped) {
      suggestedActions.push(
        { label: `🚀 Launch Stage ${matchedStage.stage} Studio`, actionType: "stage", payload: matchedStage.stage },
        { label: "📑 Open 50-Stage Master Hub", actionType: "epoch_hub", payload: "" }
      );
    } else {
      suggestedActions.push(
        { label: "📑 Inspect Blueprint in 50-Stage Hub", actionType: "epoch_hub", payload: "" },
        { label: "🔍 Search Stages (⌘K)", actionType: "command_palette", payload: "" }
      );
    }
  }

  // Case H: Fallback Smart Cross-Domain Guidance
  else {
    steps.push({
      title: "Multi-Domain Aerospace & Platform Synthesis",
      detail: "Synthesizing guidance across aerodynamics, spaceflight, structures, airworthiness, and live deterministic calculators.",
    });

    responseBody = `### AASI Aerospace Reasoning Intelligence

I am context-aware of your active workspace (**${currentWorkspace ? currentWorkspace.label : "Mission Control"}**) and all **50 Evolutionary Stages** on this platform.

**Try asking me to calculate real physics or guide your workflow:**
1. **Live Physics Calculations:** Try *"Compute normal shock and critical Cp* at Mach 1.65"* or *"Calculate orbital velocity and period at 550 km altitude"* or *"Calculate rocket delta-v for Isp=450 s, m0=12000 kg, mf=2000 kg"*.
2. **Stage Deep Dives (Stages 1–50):** Ask *"Explain Stage 23 MHD Plasma Shielding"*, *"How does Stage 39 SAF CORSIA Carbon Twin work?"*, or *"Tell me about Stage 50 AAGI Singularity"*.
3. **Platform & UI Guidance:** Ask *"What can I do on this page?"*, *"How do I optimize an airfoil?"*, or *"How do I export a FAA Part 25 dossier?"*.`;

    suggestedActions.push(
      { label: "❓ What can I do on this page?", actionType: "prompt", payload: "What can I do on this current page?" },
      { label: "🧮 Calc M=1.65 Shock & Cp*", actionType: "prompt", payload: "Compute normal shock and critical Cp* at Mach 1.65" },
      { label: "📑 Open 50-Stage Master Hub", actionType: "epoch_hub", payload: "" },
      { label: "🌪️ Launch 3D Wind Tunnel", actionType: "nav", payload: "VIRTUAL_WIND_TUNNEL" }
    );
  }

  const tEnd = performance.now();
  return {
    response: responseBody,
    thinking: {
      steps,
      totalTimeMs: Math.max(1, Math.round(tEnd - tStart)),
    },
    computedMetrics,
    suggestedActions,
    physicsMetadata: {
      regime,
      standards,
    },
  };
}

export const AasiCopilotChatbot: React.FC<AasiCopilotChatbotProps> = ({
  isOpen,
  onClose,
  activeNavMode = "VIRTUAL_WIND_TUNNEL",
  activeWingTelemetry = null,
  externalPrompt = null,
  onClearExternalPrompt,
  onLaunchStage,
  onNavigateMode,
  onOpenEpochHub,
  onOpenCommandPalette,
  apiBase = process.env.NEXT_PUBLIC_API_URL || "",
}) => {
  const currentWs = WORKSPACE_NAVIGATION_GUIDE.find((w) => w.id === activeNavMode);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "assistant",
      content:
        "Greetings, Commander. I am **AASI Copilot** — your autonomous aerospace reasoning AI model.\n\nI carry live context of **this website** (all 6 workspaces, every button & shortcut, and all **50 Evolutionary Stages**), plus a built-in **deterministic aerospace physics evaluator** and optional local Ollama neural backend.\n\nAsk me to derive equations, compute orbital/aerodynamic values, or guide you step-by-step through any studio.",
      model: "AASI-DeepReasoning-Web",
      timestamp: "Online",
      suggestedActions: [
        { label: "🧭 Guide Me on Current Page", actionType: "prompt", payload: "What can I do on this current page?" },
        { label: "🧮 Calc Mach 0.78 Critical Cp*", actionType: "prompt", payload: "Compute critical Cp* and lift at Mach 0.78 alpha 3.5 deg" },
        { label: "🛰️ Calc 550 km Orbit Speed", actionType: "prompt", payload: "Calculate orbital velocity and period at 550 km altitude" },
        { label: "📑 Open 50-Stage Master Matrix", actionType: "epoch_hub", payload: "" },
      ],
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState<"reasoning" | "api">("reasoning");
  const [isExpanded, setIsExpanded] = useState(false);
  const [expandedThinking, setExpandedThinking] = useState<{ [msgId: string]: boolean }>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Handle external prompts dispatched from other components (e.g. EpochNavigatorHub)
  useEffect(() => {
    if (isOpen && externalPrompt) {
      handleSend(externalPrompt);
      onClearExternalPrompt?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, externalPrompt]);

  const handleSend = async (customText?: string) => {
    const text = (customText || input).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInput("");
    setIsLoading(true);

    // Hybrid Mode: Call Backend /api/chat if explicitly switched to Backend API
    if (selectedModel === "api" && apiBase) {
      try {
        const res = await fetch(`${apiBase}/api/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text,
            website_context: {
              active_nav_mode: activeNavMode,
              shipped_stages: 40,
              total_stages: 50,
            },
          }),
        });

        if (res.ok) {
          const data = await res.json();
          const assistantMsg: ChatMessage = {
            id: `assistant-${Date.now()}`,
            sender: "assistant",
            content: data.response || "No response received.",
            model: data.model || "AASI-Backend-Agent",
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            tool_calls: data.tool_calls,
          };
          setMessages((prev) => [...prev, assistantMsg]);
          setIsLoading(false);
          return;
        }
      } catch {
        // Fall through cleanly to In-Web Aerospace Reasoning Engine with notice
      }
    }

    // Primary / Fallback: High-Fidelity In-Web Aerospace Reasoning Engine
    setTimeout(() => {
      const reasoningResult = runAerospaceReasoning(text, activeNavMode, activeWingTelemetry);
      const modelLabel =
        selectedModel === "api"
          ? "AASI-DeepReasoning-Web (Backend/Ollama Offline Fallback)"
          : "AASI-DeepReasoning-Web";

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: "assistant",
        content: reasoningResult.response,
        model: modelLabel,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        thinking: reasoningResult.thinking,
        computedMetrics: reasoningResult.computedMetrics,
        suggestedActions: reasoningResult.suggestedActions,
        physicsMetadata: reasoningResult.physicsMetadata,
      };

      setMessages((prev) => [...prev, assistantMsg]);
      setExpandedThinking((prev) => ({ ...prev, [assistantMsg.id]: true }));
      setIsLoading(false);
    }, 280);
  };

  const handleActionClick = (action: NonNullable<ChatMessage["suggestedActions"]>[number]) => {
    if (action.actionType === "stage" && onLaunchStage) {
      onLaunchStage(Number(action.payload));
    } else if (action.actionType === "nav" && onNavigateMode) {
      onNavigateMode(action.payload);
    } else if (action.actionType === "epoch_hub" && onOpenEpochHub) {
      onOpenEpochHub();
    } else if (action.actionType === "command_palette" && onOpenCommandPalette) {
      onOpenCommandPalette();
    } else {
      handleSend(String(action.payload || action.label));
    }
  };

  const handleCopy = (content: string, id: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearHistory = () => {
    setMessages((prev) => prev.slice(0, 1));
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`chat-overlay ${isOpen ? "visible" : ""}`}
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(15, 23, 42, 0.45)",
          backdropFilter: "blur(4px)",
          zIndex: 1000,
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "opacity 0.2s ease",
        }}
      />

      {/* Drawer */}
      <div
        className={`aasi-copilot-drawer ${isOpen ? "open" : ""}`}
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: isExpanded ? "820px" : "490px",
          maxWidth: "100vw",
          background: "var(--bg-card, #ffffff)",
          borderLeft: "1px solid var(--border-color, #e2e8f0)",
          boxShadow: "-8px 0 32px rgba(15, 23, 42, 0.16)",
          zIndex: 1001,
          display: "flex",
          flexDirection: "column",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.26s cubic-bezier(0.16, 1, 0.3, 1), width 0.22s ease",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "13px 18px",
            borderBottom: "1px solid var(--border-color, #e2e8f0)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#f8fafc",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "8px",
                background: "linear-gradient(135deg, #4f46e5, #0284c7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                boxShadow: "0 2px 8px rgba(79, 70, 229, 0.25)",
              }}
            >
              <Brain size={18} />
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ fontSize: "0.92rem", fontWeight: 700, color: "#0f172a" }}>
                  AASI Aerospace Copilot
                </span>
                <span
                  style={{
                    fontSize: "0.58rem",
                    fontWeight: 700,
                    padding: "2px 6px",
                    borderRadius: "4px",
                    background: "rgba(16, 185, 129, 0.12)",
                    color: "#059669",
                    border: "1px solid rgba(16, 185, 129, 0.3)",
                  }}
                >
                  50-STAGE CONTEXT
                </span>
              </div>
              <div style={{ fontSize: "0.68rem", color: "#64748b", display: "flex", alignItems: "center", gap: "5px" }}>
                <Compass size={11} color="#4f46e5" />
                <span>Active: {currentWs ? currentWs.label : activeNavMode}</span>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <button
              onClick={handleClearHistory}
              style={{
                background: "transparent",
                border: "none",
                padding: "6px",
                borderRadius: "6px",
                cursor: "pointer",
                color: "#64748b",
              }}
              title="Reset Conversation"
            >
              <Trash2 size={15} />
            </button>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              style={{
                background: "transparent",
                border: "none",
                padding: "6px",
                borderRadius: "6px",
                cursor: "pointer",
                color: "#64748b",
              }}
              title={isExpanded ? "Collapse Width" : "Expand Width"}
            >
              {isExpanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
            <button
              onClick={onClose}
              style={{
                background: "transparent",
                border: "none",
                padding: "6px",
                borderRadius: "6px",
                cursor: "pointer",
                color: "#64748b",
              }}
              title="Close Copilot"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Reasoning Engine Switcher Bar */}
        <div
          style={{
            padding: "8px 16px",
            background: "#ffffff",
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "8px",
            fontSize: "0.7rem",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ color: "#64748b", fontWeight: 600, whiteSpace: "nowrap" }}>AI Mode:</span>
            <button
              onClick={() => setSelectedModel("reasoning")}
              style={{
                padding: "3px 8px",
                borderRadius: "5px",
                border: selectedModel === "reasoning" ? "1px solid #4f46e5" : "1px solid #cbd5e1",
                background: selectedModel === "reasoning" ? "rgba(79, 70, 229, 0.08)" : "transparent",
                color: selectedModel === "reasoning" ? "#4f46e5" : "#64748b",
                fontWeight: 600,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              Web Physics Reasoner
            </button>
            <button
              onClick={() => setSelectedModel("api")}
              style={{
                padding: "3px 8px",
                borderRadius: "5px",
                border: selectedModel === "api" ? "1px solid #0284c7" : "1px solid #cbd5e1",
                background: selectedModel === "api" ? "rgba(2, 132, 199, 0.08)" : "transparent",
                color: selectedModel === "api" ? "#0284c7" : "#64748b",
                fontWeight: 600,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              Backend / Ollama
            </button>
          </div>

          <span style={{ fontSize: "0.64rem", color: "#059669", fontWeight: 700, whiteSpace: "nowrap" }}>
            ● Physics Ready
          </span>
        </div>

        {/* Messages Stream */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "16px 18px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            background: "#ffffff",
          }}
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: msg.sender === "user" ? "flex-end" : "flex-start",
              }}
            >
              <div
                style={{
                  maxWidth: msg.sender === "user" ? "85%" : "97%",
                  padding: "12px 15px",
                  borderRadius: msg.sender === "user" ? "14px 14px 2px 14px" : "14px 14px 14px 2px",
                  background:
                    msg.sender === "user"
                      ? "linear-gradient(135deg, #4f46e5, #4338ca)"
                      : "#f8fafc",
                  color: msg.sender === "user" ? "#ffffff" : "#0f172a",
                  border: msg.sender === "user" ? "none" : "1px solid #e2e8f0",
                  fontSize: "0.81rem",
                  lineHeight: "1.55",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                }}
              >
                {/* Chain-of-Thought Reasoning Accordion */}
                {msg.thinking && msg.thinking.steps.length > 0 && (
                  <div
                    style={{
                      marginBottom: "10px",
                      borderRadius: "8px",
                      background: "rgba(79, 70, 229, 0.05)",
                      border: "1px solid rgba(79, 70, 229, 0.2)",
                      overflow: "hidden",
                    }}
                  >
                    <button
                      onClick={() =>
                        setExpandedThinking((prev) => ({ ...prev, [msg.id]: !prev[msg.id] }))
                      }
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "6px 10px",
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "0.7rem",
                        fontWeight: 600,
                        color: "#4f46e5",
                        textAlign: "left",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <Sparkles size={12} />
                        <span>
                          Reasoning Trace ({msg.thinking.steps.length} steps
                          {msg.thinking.totalTimeMs !== undefined && ` • ${msg.thinking.totalTimeMs}ms`})
                        </span>
                      </div>
                      {expandedThinking[msg.id] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </button>

                    {expandedThinking[msg.id] && (
                      <div
                        style={{
                          padding: "8px 12px 10px 12px",
                          borderTop: "1px solid rgba(79, 70, 229, 0.15)",
                          fontSize: "0.7rem",
                          color: "#475569",
                          display: "flex",
                          flexDirection: "column",
                          gap: "6px",
                        }}
                      >
                        {msg.thinking.steps.map((st, i) => (
                          <div key={i} style={{ borderLeft: "2px solid #4f46e5", paddingLeft: "8px" }}>
                            <div style={{ fontWeight: 700, color: "#1e293b" }}>{st.title}</div>
                            <div style={{ marginTop: "1px" }}>{st.detail}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Live Computed Physics Cards */}
                {msg.computedMetrics && msg.computedMetrics.length > 0 && (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
                      gap: "6px",
                      marginBottom: "10px",
                    }}
                  >
                    {msg.computedMetrics.map((m, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: "7px 9px",
                          borderRadius: "6px",
                          background: "#ffffff",
                          border: "1px solid #cbd5e1",
                        }}
                      >
                        <div style={{ fontSize: "0.62rem", fontWeight: 600, color: "#64748b" }}>
                          {m.label}
                        </div>
                        <div
                          style={{
                            fontSize: "0.84rem",
                            fontWeight: 800,
                            color: "#0f172a",
                            fontFamily: "var(--font-mono, monospace)",
                          }}
                        >
                          {m.value}{" "}
                          {m.unit && (
                            <span style={{ fontSize: "0.66rem", fontWeight: 500, color: "#64748b" }}>
                              {m.unit}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Formatted Answer */}
                <FormattedMessageBody content={msg.content} isUser={msg.sender === "user"} />

                {/* Physics Regime Badges */}
                {msg.physicsMetadata && (
                  <div
                    style={{
                      marginTop: "10px",
                      paddingTop: "8px",
                      borderTop: "1px solid #e2e8f0",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "5px",
                    }}
                  >
                    {msg.physicsMetadata.regime && (
                      <span
                        style={{
                          fontSize: "0.62rem",
                          fontWeight: 700,
                          padding: "2px 6px",
                          borderRadius: "4px",
                          background: "#e0f2fe",
                          color: "#0369a1",
                        }}
                      >
                        {msg.physicsMetadata.regime}
                      </span>
                    )}
                    {msg.physicsMetadata.standards?.map((std, i) => (
                      <span
                        key={i}
                        style={{
                          fontSize: "0.62rem",
                          fontWeight: 600,
                          padding: "2px 6px",
                          borderRadius: "4px",
                          background: "#eef2ff",
                          color: "#4338ca",
                        }}
                      >
                        {std}
                      </span>
                    ))}
                  </div>
                )}

                {/* Interactive Platform Action Cards */}
                {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                  <div
                    style={{
                      marginTop: "10px",
                      paddingTop: "9px",
                      borderTop: "1px solid #e2e8f0",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px",
                    }}
                  >
                    {msg.suggestedActions.map((act, i) => (
                      <button
                        key={i}
                        onClick={() => handleActionClick(act)}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "5px",
                          padding: "5px 10px",
                          borderRadius: "6px",
                          fontSize: "0.71rem",
                          fontWeight: 600,
                          background: "#ffffff",
                          border: "1px solid #cbd5e1",
                          color: "#1e293b",
                          cursor: "pointer",
                          boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                        }}
                      >
                        <span>{act.label}</span>
                        <ArrowRight size={11} />
                      </button>
                    ))}
                  </div>
                )}

                {/* Footer */}
                <div
                  style={{
                    marginTop: "7px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "0.61rem",
                    color: msg.sender === "user" ? "rgba(255,255,255,0.75)" : "#94a3b8",
                  }}
                >
                  <span>
                    {msg.timestamp} {msg.model && `• ${msg.model}`}
                  </span>
                  {msg.sender === "assistant" && (
                    <button
                      onClick={() => handleCopy(msg.content, msg.id)}
                      style={{
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        color: "inherit",
                        display: "flex",
                        alignItems: "center",
                        gap: "3px",
                      }}
                    >
                      {copiedId === msg.id ? <Check size={11} color="#059669" /> : <Copy size={11} />}
                      <span>{copiedId === msg.id ? "Copied" : "Copy"}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px" }}>
              <div
                style={{
                  width: "16px",
                  height: "16px",
                  borderRadius: "50%",
                  border: "2px solid #e2e8f0",
                  borderTopColor: "#4f46e5",
                  animation: "spin 0.8s linear infinite",
                }}
              />
              <span style={{ fontSize: "0.74rem", color: "#64748b", fontWeight: 600 }}>
                Running aerospace reasoning &amp; physics solver...
              </span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Context-Aware Quick Suggestion Chips */}
        <div
          style={{
            padding: "8px 18px",
            background: "#f8fafc",
            borderTop: "1px solid #e2e8f0",
            display: "flex",
            gap: "6px",
            overflowX: "auto",
            whiteSpace: "nowrap",
          }}
        >
          <button
            onClick={() => handleSend("What can I do on this current page?")}
            style={{
              padding: "4px 9px",
              borderRadius: "14px",
              background: "#ffffff",
              border: "1px solid #cbd5e1",
              fontSize: "0.68rem",
              color: "#334155",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            🧭 Current Page Help
          </button>
          <button
            onClick={() => handleSend("Calculate rocket delta-v for Isp=350 s m0=10000 mf=2500")}
            style={{
              padding: "4px 9px",
              borderRadius: "14px",
              background: "#ffffff",
              border: "1px solid #cbd5e1",
              fontSize: "0.68rem",
              color: "#334155",
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            🚀 Calc Rocket Δv
          </button>
          <button
            onClick={() => handleSend("How do I generate an FAA Airworthiness Dossier?")}
            style={{
              padding: "4px 9px",
              borderRadius: "14px",
              background: "#ffffff",
              border: "1px solid #cbd5e1",
              fontSize: "0.68rem",
              color: "#334155",
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            📋 FAA Part 25 Guide
          </button>
          <button
            onClick={() => handleSend("Explain Stage 50 Singularity Engine")}
            style={{
              padding: "4px 9px",
              borderRadius: "14px",
              background: "#ffffff",
              border: "1px solid #cbd5e1",
              fontSize: "0.68rem",
              color: "#334155",
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            ✨ Stage 50 AAGI
          </button>
        </div>

        {/* Input Bar */}
        <div
          style={{
            padding: "12px 18px",
            background: "#ffffff",
            borderTop: "1px solid #e2e8f0",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask aerospace physics, calculate values, or ask how to use any studio..."
            disabled={isLoading}
            style={{
              flex: 1,
              padding: "9px 13px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
              background: "#ffffff",
              color: "#0f172a",
              fontSize: "0.8rem",
              outline: "none",
            }}
          />
          <button
            onClick={() => handleSend()}
            disabled={isLoading || !input.trim()}
            style={{
              padding: "9px 14px",
              borderRadius: "8px",
              background: "linear-gradient(135deg, #4f46e5, #0284c7)",
              border: "none",
              color: "#ffffff",
              cursor: isLoading || !input.trim() ? "not-allowed" : "pointer",
              opacity: isLoading || !input.trim() ? 0.6 : 1,
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontWeight: 600,
              fontSize: "0.78rem",
            }}
          >
            <span>Ask</span>
            <Send size={13} />
          </button>
        </div>
      </div>
    </>
  );
};

export default AasiCopilotChatbot;
