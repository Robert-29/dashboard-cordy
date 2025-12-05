const styles = getComputedStyle(document.documentElement);
const colorPrimary   = styles.getPropertyValue("--chart-primary").trim();
const colorSecondary = styles.getPropertyValue("--chart-secondary").trim();

new Chart(document.getElementById("chart-dau-mau"), {
  type: "line",
  data: {
    labels: meses,
    datasets: [
      { label: "DAU", data: dau, borderColor: colorPrimary,   backgroundColor: colorPrimary + "33", fill: true },
      { label: "MAU", data: mau, borderColor: colorSecondary, backgroundColor: colorSecondary + "33", fill: true },
    ]
  },
  options: {
    scales: {
      x: { grid: { color: styles.getPropertyValue("--chart-grid").trim() }, ticks: { color: styles.getPropertyValue("--chart-axis").trim() } },
      y: { grid: { color: styles.getPropertyValue("--chart-grid").trim() }, ticks: { color: styles.getPropertyValue("--chart-axis").trim() } }
    }
  }
});
