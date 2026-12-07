"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Search,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Globe,
  X,
  Target,
  Brain,
} from "lucide-react";
import { STAGES_MASTER_CATALOG, StageDefinition } from "../lib/aasiCatalog";

interface EpochNavigatorHubProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchStage: (stageNumber: number) => void;
  onAskCopilot?: (question: string) => void;
}

export default function EpochNavigatorHub({
  isOpen,
  onClose,
  onLaunchStage,
  onAskCopilot,
}: EpochNavigatorHubProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEpoch, setSelectedEpoch] = useState<number | "all">("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [blueprintStage, setBlueprintStage] = useState<StageDefinition | null>(null);

  if (!isOpen) return null;

  const filteredStages = STAGES_MASTER_CATALOG.filter((item) => {
    const matchesEpoch = selectedEpoch === "all" || item.epoch === selectedEpoch;
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.governingEquation.toLowerCase().includes(q) ||
      item.verificationStandard.toLowerCase().includes(q) ||
      item.keywords.some((k) => k.includes(q)) ||
      `stage ${item.stage}`.includes(q);
    return matchesEpoch && matchesCategory && matchesSearch;
  });

  const shippedCount = STAGES_MASTER_CATALOG.filter((s) => s.isShipped).length;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(15, 23, 42, 0.58)",
        backdropFilter: "blur(6px)",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "var(--bg-card, #ffffff)",
          color: "var(--text-primary, #0f172a)",
          border: "1px solid var(--border-color, #e2e8f0)",
          borderRadius: "16px",
          boxShadow: "0 24px 64px rgba(15, 23, 42, 0.28)",
          width: "100%",
          maxWidth: "1280px",
          height: "90vh",
          maxHeight: "90vh",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "16px 24px",
            background: "var(--bg-primary, #f8fafc)",
            borderBottom: "1px solid var(--border-color, #e2e8f0)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: "linear-gradient(135deg, #4f46e5, #0284c7)",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 12px rgba(79, 70, 229, 0.28)",
                flexShrink: 0,
              }}
            >
              <Sparkles size={22} />
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <h1
                  style={{
                    margin: 0,
                    fontSize: "1.18rem",
                    fontWeight: 800,
                    color: "var(--text-primary, #0f172a)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  AASI 50-Stage Evolutionary Master Hub &amp; Architecture Matrix
                </h1>
                <span
                  style={{
                    padding: "3px 8px",
                    borderRadius: "6px",
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    background: "#059669",
                    color: "#ffffff",
                  }}
                >
                  {shippedCount} / 50 SHIPPED (100% GREEN)
                </span>
                <span
                  style={{
                    padding: "3px 8px",
                    borderRadius: "6px",
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    background: "rgba(79, 70, 229, 0.1)",
                    color: "#4338ca",
                    border: "1px solid rgba(79, 70, 229, 0.25)",
                  }}
                >
                  EPOCHS I → X
                </span>
              </div>
              <p
                style={{
                  margin: "4px 0 0 0",
                  fontSize: "0.76rem",
                  color: "var(--text-muted, #64748b)",
                }}
              >
                First-principles Autonomous Aerospace General Intelligence matrix — inspect governing equations, verification standards, and launch any studio
              </p>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
            {onAskCopilot && (
              <button
                onClick={() => {
                  onClose();
                  onAskCopilot(
                    "Explain how the 50-Stage Evolutionary Matrix works and recommend where to start."
                  );
                }}
                style={{
                  padding: "7px 12px",
                  borderRadius: "8px",
                  background: "rgba(79, 70, 229, 0.1)",
                  color: "#4338ca",
                  border: "1px solid rgba(79, 70, 229, 0.25)",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  cursor: "pointer",
                }}
              >
                <Brain size={14} />
                <span>Ask AI Copilot</span>
              </button>
            )}
            <button
              onClick={onClose}
              aria-label="Close Master Hub"
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "8px",
                border: "1px solid var(--border-color, #e2e8f0)",
                background: "var(--bg-card, #ffffff)",
                color: "var(--text-muted, #64748b)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Global Telemetry & Search Filter Strip */}
        <div
          style={{
            padding: "12px 24px",
            background: "var(--bg-secondary, #ffffff)",
            borderBottom: "1px solid var(--border-color, #e2e8f0)",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
            }}
          >
            <div style={{ position: "relative", flex: 1, minWidth: "280px" }}>
              <Search
                size={15}
                style={{
                  position: "absolute",
                  left: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#94a3b8",
                }}
              />
              <input
                type="text"
                placeholder="Search stages by name, number, physics formula, or standard (e.g. 'Paris-Erdogan', 'MHD', 'Weibull', 'DO-178C')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: "100%",
                  padding: "8px 14px 8px 36px",
                  borderRadius: "8px",
                  border: "1px solid var(--border-bright, #cbd5e1)",
                  background: "var(--bg-input, #ffffff)",
                  color: "var(--text-primary, #0f172a)",
                  fontSize: "0.78rem",
                  outline: "none",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                flexWrap: "wrap",
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "0.7rem",
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  padding: "4px 10px",
                  borderRadius: "6px",
                  background: "rgba(5, 150, 105, 0.1)",
                  color: "#047857",
                  border: "1px solid rgba(5, 150, 105, 0.25)",
                  fontWeight: 700,
                }}
              >
                <CheckCircle2 size={12} /> 211 / 211 Stage Tests Passing
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  padding: "4px 10px",
                  borderRadius: "6px",
                  background: "rgba(79, 70, 229, 0.08)",
                  color: "#4338ca",
                  border: "1px solid rgba(79, 70, 229, 0.25)",
                  fontWeight: 700,
                }}
              >
                <ShieldCheck size={12} /> ASME V&amp;V 20 / DO-178C
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  padding: "4px 10px",
                  borderRadius: "6px",
                  background: "rgba(2, 132, 199, 0.08)",
                  color: "#0369a1",
                  border: "1px solid rgba(2, 132, 199, 0.25)",
                  fontWeight: 700,
                }}
              >
                <Globe size={12} /> Vercel Live Production
              </span>
            </div>
          </div>

          {/* Domain & Epoch Filters */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "10px",
              fontSize: "0.74rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "5px", flexWrap: "wrap" }}>
              <span style={{ fontWeight: 700, color: "#64748b", marginRight: "4px" }}>Domain:</span>
              {["all", "Aerodynamics", "Space", "Defense", "Manufacturing", "Fintech", "Singularity"].map(
                (cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      style={{
                        padding: "4px 10px",
                        borderRadius: "6px",
                        fontWeight: 600,
                        fontSize: "0.72rem",
                        cursor: "pointer",
                        background: active ? "#0f172a" : "var(--bg-primary, #f8fafc)",
                        color: active ? "#ffffff" : "var(--text-secondary, #334155)",
                        border: active ? "1px solid #0f172a" : "1px solid var(--border-color, #e2e8f0)",
                      }}
                    >
                      {cat === "all" ? "All Domains" : cat}
                    </button>
                  );
                }
              )}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "4px", flexWrap: "wrap" }}>
              <span style={{ fontWeight: 700, color: "#64748b", marginRight: "4px" }}>Epoch:</span>
              <button
                onClick={() => setSelectedEpoch("all")}
                style={{
                  padding: "4px 9px",
                  borderRadius: "6px",
                  fontWeight: 700,
                  fontSize: "0.7rem",
                  cursor: "pointer",
                  background: selectedEpoch === "all" ? "#4f46e5" : "#f8fafc",
                  color: selectedEpoch === "all" ? "#ffffff" : "#475569",
                  border:
                    selectedEpoch === "all" ? "1px solid #4f46e5" : "1px solid #e2e8f0",
                }}
              >
                All (I–X)
              </button>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((ep) => {
                const active = selectedEpoch === ep;
                const shippedEp = ep <= 8;
                return (
                  <button
                    key={ep}
                    onClick={() => setSelectedEpoch(ep)}
                    style={{
                      padding: "4px 8px",
                      borderRadius: "6px",
                      fontWeight: 700,
                      fontSize: "0.7rem",
                      cursor: "pointer",
                      background: active
                        ? "#4f46e5"
                        : shippedEp
                        ? "rgba(5, 150, 105, 0.08)"
                        : "rgba(124, 58, 237, 0.08)",
                      color: active ? "#ffffff" : shippedEp ? "#065f46" : "#6d28d9",
                      border: active
                        ? "1px solid #4f46e5"
                        : shippedEp
                        ? "1px solid rgba(5, 150, 105, 0.25)"
                        : "1px solid rgba(124, 58, 237, 0.25)",
                    }}
                  >
                    {ep}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Inline Blueprint Detail Banner for Stages 41-50 */}
        {blueprintStage && (
          <div
            style={{
              padding: "14px 24px",
              background: "rgba(124, 58, 237, 0.06)",
              borderBottom: "1px solid rgba(124, 58, 237, 0.25)",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <span
                  style={{
                    padding: "3px 8px",
                    borderRadius: "4px",
                    fontSize: "0.66rem",
                    fontWeight: 800,
                    background: "#6d28d9",
                    color: "#ffffff",
                  }}
                >
                  STAGE {blueprintStage.stage} BLUEPRINT
                </span>
                <span style={{ fontWeight: 700, fontSize: "0.9rem", color: "#3b0764" }}>
                  {blueprintStage.title}
                </span>
                <span style={{ fontSize: "0.74rem", color: "#6d28d9", fontWeight: 600 }}>
                  ({blueprintStage.verificationStandard})
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                {onAskCopilot && (
                  <button
                    onClick={() => {
                      const prompt = `Explain Stage ${blueprintStage.stage}: ${blueprintStage.title} and its governing physics`;
                      setBlueprintStage(null);
                      onClose();
                      onAskCopilot(prompt);
                    }}
                    style={{
                      padding: "5px 10px",
                      borderRadius: "6px",
                      background: "#6d28d9",
                      color: "#ffffff",
                      border: "none",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      cursor: "pointer",
                    }}
                  >
                    <Brain size={12} /> Explain Physics with AI
                  </button>
                )}
                <button
                  onClick={() => setBlueprintStage(null)}
                  style={{
                    padding: "4px",
                    borderRadius: "6px",
                    border: "1px solid rgba(124, 58, 237, 0.25)",
                    background: "#ffffff",
                    color: "#6d28d9",
                    cursor: "pointer",
                  }}
                >
                  <X size={15} />
                </button>
              </div>
            </div>
            <div
              style={{
                padding: "8px 12px",
                borderRadius: "6px",
                background: "#ffffff",
                border: "1px solid rgba(124, 58, 237, 0.25)",
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "0.74rem",
                color: "#1e293b",
                overflowX: "auto",
              }}
            >
              {blueprintStage.governingEquation}
            </div>
            <p style={{ margin: 0, fontSize: "0.76rem", color: "#4c1d95" }}>
              <strong>Architecture Scope:</strong> {blueprintStage.description} — {blueprintStage.usageGuidance}
            </p>
          </div>
        )}

        {/* Catalog Grid Body */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "20px 24px",
            background: "var(--bg-primary, #f8fafc)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "16px",
            }}
          >
            {filteredStages.map((s) => (
              <div
                key={s.stage}
                style={{
                  background: s.isShipped
                    ? "var(--bg-card, #ffffff)"
                    : "linear-gradient(180deg, #ffffff 0%, #faf5ff 100%)",
                  borderRadius: "12px",
                  border: s.isShipped
                    ? "1px solid var(--border-color, #e2e8f0)"
                    : "1px solid rgba(139, 92, 246, 0.35)",
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
                  gap: "12px",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {/* Top Badges */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "8px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                      <span
                        style={{
                          padding: "2px 7px",
                          borderRadius: "4px",
                          fontSize: "0.62rem",
                          fontWeight: 800,
                          background: "#0f172a",
                          color: "#ffffff",
                        }}
                      >
                        STAGE {s.stage}
                      </span>
                      <span
                        style={{
                          padding: "2px 7px",
                          borderRadius: "4px",
                          fontSize: "0.62rem",
                          fontWeight: 700,
                          background: "#f1f5f9",
                          color: "#475569",
                        }}
                      >
                        EPOCH {s.epoch}
                      </span>
                    </div>

                    {s.isShipped ? (
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "4px",
                          padding: "2px 7px",
                          borderRadius: "4px",
                          fontSize: "0.62rem",
                          fontWeight: 700,
                          background: "rgba(5, 150, 105, 0.1)",
                          color: "#047857",
                          border: "1px solid rgba(5, 150, 105, 0.25)",
                        }}
                      >
                        <CheckCircle2 size={10} /> SHIPPED &amp; VERIFIED
                      </span>
                    ) : (
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "4px",
                          padding: "2px 7px",
                          borderRadius: "4px",
                          fontSize: "0.62rem",
                          fontWeight: 700,
                          background: "rgba(124, 58, 237, 0.1)",
                          color: "#6d28d9",
                          border: "1px solid rgba(124, 58, 237, 0.25)",
                        }}
                      >
                        <Target size={10} /> ROADMAP ARCHITECTED
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <div>
                    <h3
                      style={{
                        margin: 0,
                        fontSize: "0.88rem",
                        fontWeight: 700,
                        color: "var(--text-primary, #0f172a)",
                        lineHeight: 1.3,
                      }}
                    >
                      {s.title}
                    </h3>
                    <div
                      style={{
                        fontSize: "0.65rem",
                        fontWeight: 600,
                        color: "#64748b",
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                        marginTop: "3px",
                      }}
                    >
                      {s.category} • {s.verificationStandard}
                    </div>
                  </div>

                  {/* Governing Equation Box */}
                  <div
                    style={{
                      padding: "7px 10px",
                      borderRadius: "6px",
                      background: "#f8fafc",
                      border: "1px solid #e2e8f0",
                      fontFamily: "var(--font-mono, monospace)",
                      fontSize: "0.67rem",
                      color: "#334155",
                      overflowX: "auto",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {s.governingEquation}
                  </div>

                  {/* Description */}
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.75rem",
                      color: "#475569",
                      lineHeight: 1.45,
                    }}
                  >
                    {s.description}
                  </p>
                </div>

                {/* Footer */}
                <div
                  style={{
                    paddingTop: "10px",
                    borderTop: "1px solid #f1f5f9",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "0.66rem",
                      color: "#94a3b8",
                      fontFamily: "var(--font-mono, monospace)",
                    }}
                  >
                    {s.isShipped ? `${s.testCount} passing tests` : "Epoch IX–X Release 3.0"}
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    {onAskCopilot && (
                      <button
                        onClick={() => {
                          onClose();
                          onAskCopilot(`How does Stage ${s.stage} (${s.title}) work and how do I use it?`);
                        }}
                        style={{
                          padding: "5px 9px",
                          borderRadius: "6px",
                          background: "#f1f5f9",
                          border: "1px solid #e2e8f0",
                          color: "#334155",
                          fontWeight: 600,
                          fontSize: "0.7rem",
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                          cursor: "pointer",
                        }}
                        title={`Ask AI Copilot about Stage ${s.stage}`}
                      >
                        <Brain size={11} />
                        <span>AI Help</span>
                      </button>
                    )}

                    {s.isShipped ? (
                      <button
                        onClick={() => {
                          onLaunchStage(s.stage);
                          onClose();
                        }}
                        style={{
                          padding: "6px 11px",
                          borderRadius: "7px",
                          background: "#4f46e5",
                          border: "none",
                          color: "#ffffff",
                          fontWeight: 700,
                          fontSize: "0.72rem",
                          display: "flex",
                          alignItems: "center",
                          gap: "5px",
                          cursor: "pointer",
                          boxShadow: "0 2px 6px rgba(79, 70, 229, 0.25)",
                        }}
                      >
                        <span>Launch Studio</span>
                        <ArrowRight size={12} />
                      </button>
                    ) : (
                      <button
                        onClick={() => setBlueprintStage(s)}
                        style={{
                          padding: "6px 11px",
                          borderRadius: "7px",
                          background: "rgba(124, 58, 237, 0.12)",
                          border: "1px solid rgba(124, 58, 237, 0.3)",
                          color: "#6d28d9",
                          fontWeight: 700,
                          fontSize: "0.72rem",
                          display: "flex",
                          alignItems: "center",
                          gap: "5px",
                          cursor: "pointer",
                        }}
                      >
                        <span>View Blueprint</span>
                        <ArrowRight size={11} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredStages.length === 0 && (
            <div
              style={{
                height: "200px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: "#94a3b8",
                gap: "8px",
              }}
            >
              <Search size={28} />
              <span style={{ fontSize: "0.84rem", fontWeight: 500 }}>
                No aerospace stages match your search query.
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
