// src/pages/AlertsPage.jsx
import React from "react";
import Alerts from "../Components/Alerts";
import { color } from "chart.js/helpers";

export default function AlertsPage() {
  return (
    <div className="container" style={{ paddingTop: 18 }}>
      <div className="alerts-page">
        <header style={{ marginBottom: 18 }}>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 600, }}>Price Alerts</h1>
          <p className="small-muted" style={{ marginTop: 8 }}>
          </p>
        </header>

        <main>
          <Alerts />
        </main>
      </div>
    </div>
  );
}
