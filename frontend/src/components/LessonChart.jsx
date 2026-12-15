import { useEffect, useRef } from "react";
import Highcharts from "highcharts";
import "highcharts/modules/accessibility";
import "./LessonChart.css";

// The "Quarterly sales" chart from the lesson reader in Figma.
// The categories and data are the same as in the code examples in the lesson.
const chartOptions = {
  chart: { type: "column", height: 268, backgroundColor: "transparent" },
  title: {
    text: "Quarterly sales",
    align: "left",
    style: { fontSize: "14px", fontWeight: "500", color: "var(--color-text-primary)" },
  },
  xAxis: {
    categories: ["Q1", "Q2", "Q3", "Q4"],
    labels: { style: { color: "var(--color-text-secondary)" } },
  },
  yAxis: {
    title: { text: "Units", style: { color: "var(--color-text-secondary)" } },
    labels: { style: { color: "var(--color-text-secondary)" } },
    gridLineColor: "var(--color-border-default)",
  },
  legend: {
    align: "left",
    itemStyle: { color: "var(--color-text-secondary)", fontWeight: "400" },
  },
  series: [{ name: "Last year", data: [1, 4, 3, 5], color: "var(--color-brand-500)" }],
};

function LessonChart() {
  // Points to the div where Highcharts draws the chart
  const chartRef = useRef(null);

  useEffect(() => {
    const chart = Highcharts.chart(chartRef.current, chartOptions);

    // Remove the chart when we leave the page
    return () => chart.destroy();
  }, []);

  return <div ref={chartRef} className="lesson-chart"></div>;
}

export default LessonChart;