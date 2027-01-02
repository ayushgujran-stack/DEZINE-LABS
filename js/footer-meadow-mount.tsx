import React from "react";
import { createRoot } from "react-dom/client";
import MeadowBlush from "@/components/originkit/ui/still-sunset-meadow";

const rootEl = document.getElementById("react-footer-meadow-root");
if (rootEl) {
  createRoot(rootEl).render(
    <React.StrictMode>
      <MeadowBlush
        day={{ cycle: false, time: 18, length: 90 }}
        sky={{ top: "#E2A8AE", glow: "#FFCB8C", horizon: "#F8A68E" }}
        horizon={52}
        style={{ width: "100%", height: "100%" }}
      />
    </React.StrictMode>,
  );
}
