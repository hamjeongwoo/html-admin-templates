const chartTarget = document.querySelector("#mrrChart");

if (chartTarget && window.Chart) {
  new Chart(chartTarget, {
    type: "line",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      datasets: [{
        label: "MRR",
        data: [72, 78, 82, 88, 92, 96, 104, 109, 115, 119, 123, 128],
        borderColor: "#111111",
        backgroundColor: "rgba(17, 17, 17, 0.08)",
        tension: 0.38,
        fill: true,
        pointRadius: 3,
        pointBackgroundColor: "#111111"
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (context) => `$${context.raw}K`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: "#6b7280" }
        },
        y: {
          border: { display: false },
          grid: { color: "#e5e7eb" },
          ticks: {
            color: "#6b7280",
            callback: (value) => `$${value}K`
          }
        }
      }
    }
  });
}
