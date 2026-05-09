import { useState } from "react";

const charts = {
  "Polar Scatter": "/polar_scatter.html",
  "Polar Line": "/polar_line.html",
  "Polar Bar": "/polar_bar.html",
};

export const PolarChartsViewer = () => {
  const [selectedChart, setSelectedChart] = useState("/polar_scatter.html");

  return (
    <div>
      <h1>Climate Polar Visualizations</h1>

      <select
        onChange={(e) => setSelectedChart(e.target.value)}
        value={selectedChart}
      >
        {Object.entries(charts).map(([label, path]) => (
          <option key={path} value={path}>
            {label}
          </option>
        ))}
      </select>

      <br />
      <br />

      <iframe
        title="Polar Chart"
        src={selectedChart}
        width="1000"
        height="600"
      />
    </div>
  );
};