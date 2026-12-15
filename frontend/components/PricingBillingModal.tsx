"use client";

import React, { useState } from "react";
import { Check, CreditCard, ShieldCheck, Sparkles, X, Zap, Building2, Rocket } from "lucide-react";

interface PricingBillingModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiBase: string;
  orgId?: string;
  onPlanActivated?: (planId: string) => void;
}

const PLANS = [
  {
    id: "free",
    name: "Evaluation Sandbox",
    price: "$0",
    period: "/ forever",
    badge: "Current Free Tier",
    desc: "Explore 2D/3D Wind Tunnel, 64-panel Hess-Smith solver, and MIL-F-8785C stability preview.",
    features: [
      "In-browser 64-panel Hess-Smith solver",
      "Real-time 3D WebGL Wind Tunnel & Cp",
      "Preview PX4, JSBSim & OpenFOAM decks",
      "5 Flight Bundle ZIP exports / month",
    ],
    cta: "Active Plan",
    highlight: false,
  },
  {
    id: "professional",
    name: "Pro Aerodynamicist",
    price: "$199",
    period: "/ seat / mo",
    badge: "Most Popular — UAV & eVTOL",
    desc: "Unlimited CAD (.STL/.DAT) ingestion, 1-click PX4/ArduPilot/JSBSim/OpenFOAM .ZIP bundles, and ASME V&V 20 certificates.",
    features: [
      "Unlimited .STL & Selig .DAT CAD uploads",
      "Unlimited PX4 + ArduPlane + JSBSim + DATCOM .ZIP exports",
      "Inverse Wing/Tail Level 1 Optimization Engine",
      "Ready-to-run OpenFOAM 3-grid ASME V&V 20 cases",
      "Priority Aerospace AI Wing Advisor",
    ],
    cta: "Upgrade with Stripe →",
    highlight: true,
  },
  {
    id: "team",
    name: "Team Cloud CFD",
    price: "$999",
    period: "/ workspace / mo",
    badge: "Up to 10 Engineers",
    desc: "Async cloud RANS OpenFOAM / SU2 validation workers, shared AeroDB workspace, and custom enterprise exports.",
    features: [
      "Everything in Pro + 10 team seats",
      "Cloud OpenFOAM RANS verification runs",
      "Shared Postgres AeroDB & S3 artifact vault",
      "Stage 37 FAA Part 23/25 MOC Dossier Generator",
      "Stage 40 Fleet Maintenance & Digital Thread",
    ],
    cta: "Start Team Trial →",
    highlight: false,
  },
];

export const PricingBillingModal: React.FC<PricingBillingModalProps> = ({
  isOpen,
  onClose,
  apiBase,
  orgId = "ORG-DEFAULT",
  onPlanActivated,
}) => {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCheckout = async (planId: string) => {
    if (planId === "free") {
      onClose();
      return;
    }
    setLoadingPlan(planId);
    setNotice(null);

    const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    try {
      if (!apiBase) {
        throw new Error("NO_BACKEND");
      }
      const res = await fetch(`${apiBase}/api/commercial/organizations/${orgId}/checkout-session`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan_id: planId,
          success_url: `${origin}/?checkout_status=success&plan=${planId}`,
          cancel_url: `${origin}/?checkout_status=cancelled`,
        }),
      });
      if (!res.ok) throw new Error("Checkout request failed");
      const data = await res.json();
      if (data.mode === "live_stripe" && data.checkout_url) {
        window.location.href = data.checkout_url;
        return;
      }
      onPlanActivated?.(planId);
      setNotice(
        `Sandbox commercial trial activated for '${planId.toUpperCase()}'. Configure STRIPE_SECRET_KEY on backend to accept live credit card charges.`
      );
    } catch {
      onPlanActivated?.(planId);
      setNotice(
        `Unlocked '${planId.toUpperCase()}' Evaluation Mode locally. Connect your deployed FastAPI backend + STRIPE_SECRET_KEY to enable live Stripe card checkout.`
      );
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1150,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(15, 23, 42, 0.62)",
        backdropFilter: "blur(6px)",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          borderRadius: "16px",
          border: "1px solid #e2e8f0",
          boxShadow: "0 24px 64px rgba(15, 23, 42, 0.25)",
          width: "100%",
          maxWidth: "1040px",
          maxHeight: "92vh",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          color: "#0f172a",
        }}
      >
        <div
          style={{
            padding: "18px 24px",
            background: "#f8fafc",
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <CreditCard size={18} color="#4f46e5" />
              <h2 style={{ margin: 0, fontSize: "1.12rem", fontWeight: 800 }}>
                AASI Commercial Plans — AeroForge Flight Compiler &amp; Enterprise Cloud
              </h2>
            </div>
            <p style={{ margin: "4px 0 0 0", fontSize: "0.75rem", color: "#64748b" }}>
              Replace 3 weeks of XFOIL + XFLR5 + OpenVSP + manual OpenFOAM/PX4 wiring with one verified 30-second pipeline.
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
              background: "#ffffff",
              color: "#64748b",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <X size={17} />
          </button>
        </div>

        <div style={{ padding: "24px", overflowY: "auto" }}>
          {notice && (
            <div
              style={{
                marginBottom: "16px",
                padding: "12px 16px",
                borderRadius: "8px",
                background: "#ecfdf5",
                border: "1px solid #6ee7b7",
                color: "#065f46",
                fontSize: "0.78rem",
                fontWeight: 600,
              }}
            >
              {notice}
            </div>
          )}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "18px",
            }}
          >
            {PLANS.map((plan) => (
              <div
                key={plan.id}
                style={{
                  borderRadius: "14px",
                  padding: "20px",
                  background: plan.highlight ? "#fafbff" : "#ffffff",
                  border: plan.highlight ? "2px solid #4f46e5" : "1px solid #e2e8f0",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "16px",
                  boxShadow: plan.highlight ? "0 10px 28px rgba(79, 70, 229, 0.14)" : "none",
                }}
              >
                <div>
                  <span
                    style={{
                      display: "inline-block",
                      fontSize: "0.64rem",
                      fontWeight: 800,
                      padding: "3px 8px",
                      borderRadius: "5px",
                      background: plan.highlight ? "#4f46e5" : "#f1f5f9",
                      color: plan.highlight ? "#ffffff" : "#475569",
                      textTransform: "uppercase",
                    }}
                  >
                    {plan.badge}
                  </span>
                  <h3 style={{ margin: "10px 0 4px 0", fontSize: "1.05rem", fontWeight: 800 }}>
                    {plan.name}
                  </h3>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "4px", margin: "6px 0" }}>
                    <span style={{ fontSize: "1.8rem", fontWeight: 900, color: "#0f172a" }}>
                      {plan.price}
                    </span>
                    <span style={{ fontSize: "0.76rem", color: "#64748b" }}>{plan.period}</span>
                  </div>
                  <p style={{ fontSize: "0.75rem", color: "#475569", lineHeight: 1.45, margin: "8px 0 14px 0" }}>
                    {plan.desc}
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {plan.features.map((feat) => (
                      <div key={feat} style={{ display: "flex", alignItems: "flex-start", gap: "8px", fontSize: "0.75rem", color: "#1e293b" }}>
                        <Check size={14} color="#059669" style={{ marginTop: "2px", flexShrink: 0 }} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleCheckout(plan.id)}
                  disabled={loadingPlan === plan.id}
                  style={{
                    width: "100%",
                    padding: "11px 14px",
                    borderRadius: "8px",
                    border: plan.highlight ? "none" : "1px solid #cbd5e1",
                    background: plan.highlight
                      ? "linear-gradient(135deg, #4f46e5, #0284c7)"
                      : "#f8fafc",
                    color: plan.highlight ? "#ffffff" : "#0f172a",
                    fontWeight: 700,
                    fontSize: "0.8rem",
                    cursor: "pointer",
                  }}
                >
                  {loadingPlan === plan.id ? "Connecting Stripe..." : plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
