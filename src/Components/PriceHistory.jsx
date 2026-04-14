import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function PriceHistory({ series = [] }) {
  const labels = series.map(p => p.date);
  const data = {
    labels,
    datasets: [
      {
        label: "Price (PKR)",
        data: series.map(p => p.price),
        fill: false,
        tension: 0.2,
      }
    ]
  };

  return (
    <div className="card">
      <div style={{fontWeight:600, marginBottom:8}}>Price history</div>
      <div style={{height:300}}>
        <Line data={data} />
      </div>
    </div>
  );
}
