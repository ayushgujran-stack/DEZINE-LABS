import React from "react";
import { createRoot } from "react-dom/client";
import { ServicesAccordion } from "@/components/ui/services-accordion";
import "../styles/tailwind.css";

const rootEl = document.getElementById("react-services-root");
if (rootEl) {
  createRoot(rootEl).render(
    <React.StrictMode>
      <ServicesAccordion />
    </React.StrictMode>
  );
}
