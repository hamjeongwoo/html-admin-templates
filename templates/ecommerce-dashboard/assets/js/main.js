const salesChart = document.querySelector("#salesChart");

if (salesChart && window.Chart) {
  new Chart(salesChart, {
    type: "line",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      datasets: [{
        label: "Sales",
        data: [42, 46, 48, 52, 57, 61, 66, 70, 74, 78, 81, 84],
        borderColor: "#ff385c",
        backgroundColor: "rgba(255, 56, 92, 0.10)",
        tension: 0.38,
        fill: true,
        pointRadius: 3,
        pointBackgroundColor: "#ff385c"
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
          ticks: { color: "#6a6a6a" }
        },
        y: {
          border: { display: false },
          grid: { color: "#ebebeb" },
          ticks: {
            color: "#6a6a6a",
            callback: (value) => `$${value}K`
          }
        }
      }
    }
  });
}
