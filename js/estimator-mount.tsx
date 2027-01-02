import React from "react";
import { createRoot } from "react-dom/client";
import { BuildSomethingInteractive } from "@/components/ui/build-something-interactive";
import "../styles/tailwind.css";

function ScopeSection() {
  return (
    <div className="w-full relative py-8 md:py-16">
      <BuildSomethingInteractive />
    </div>
  );
}

const rootEl = document.getElementById("react-estimator-root");
if (rootEl) {
  createRoot(rootEl).render(
    <React.StrictMode>
      <ScopeSection />
    </React.StrictMode>
  );
}
