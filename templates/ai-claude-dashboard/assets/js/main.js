(function () {
  const toggles = document.querySelectorAll(".nav-toggle");

  toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const group = toggle.closest(".nav-group");
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      group.classList.toggle("expanded", !expanded);
      const children = group.querySelector(":scope > .nav-children");
      if (children) {
        children.hidden = expanded;
      }
    });
  });

  const chartElement = document.getElementById("usageChart");

  const labels = ["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"];
  const tokenData = [5.7, 6.2, 5.9, 7.1, 7.8, 8.1, 8.42];
  const costData = [0.92, 1.01, 0.96, 1.1, 1.17, 1.2, 1.284];

  function drawFallbackChart(canvas) {
    const context = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    const pixelRatio = window.devicePixelRatio || 1;
    canvas.width = rect.width * pixelRatio;
    canvas.height = rect.height * pixelRatio;
    context.scale(pixelRatio, pixelRatio);

    const width = rect.width;
    const height = rect.height;
    const padding = { top: 24, right: 22, bottom: 34, left: 42 };
    const plotWidth = width - padding.left - padding.right;
    const plotHeight = height - padding.top - padding.bottom;
    const maxValue = Math.max(...tokenData);

    context.clearRect(0, 0, width, height);
    context.fillStyle = "#faf9f5";
    context.fillRect(0, 0, width, height);

    context.strokeStyle = "rgba(109, 103, 95, 0.16)";
    context.lineWidth = 1;
    for (let i = 0; i <= 4; i += 1) {
      const y = padding.top + (plotHeight / 4) * i;
      context.beginPath();
      context.moveTo(padding.left, y);
      context.lineTo(width - padding.right, y);
      context.stroke();
    }

    function pointsFor(data, scaleToMax) {
      return data.map((value, index) => ({
        x: padding.left + (plotWidth / (data.length - 1)) * index,
        y: padding.top + plotHeight - (value / scaleToMax) * plotHeight
      }));
    }

    function drawLine(points, color) {
      context.beginPath();
      points.forEach((point, index) => {
        if (index === 0) {
          context.moveTo(point.x, point.y);
        } else {
          context.lineTo(point.x, point.y);
        }
      });
      context.strokeStyle = color;
      context.lineWidth = 3;
      context.stroke();

      points.forEach((point) => {
        context.beginPath();
        context.arc(point.x, point.y, 4, 0, Math.PI * 2);
        context.fillStyle = color;
        context.fill();
      });
    }

    const tokenPoints = pointsFor(tokenData, maxValue);
    const costPoints = pointsFor(costData.map((value) => value * 5.8), maxValue);
    drawLine(tokenPoints, "#cc785c");
    drawLine(costPoints, "#7e8a73");

    context.fillStyle = "#6d675f";
    context.font = "12px system-ui, sans-serif";
    labels.forEach((label, index) => {
      const x = padding.left + (plotWidth / (labels.length - 1)) * index;
      context.fillText(label, x - 10, height - 12);
    });

    context.fillStyle = "#504a43";
    context.fillText("Tokens", padding.left, 16);
    context.fillStyle = "#7e8a73";
    context.fillText("Cost", padding.left + 64, 16);
  }

  if (chartElement && window.Chart) {
    new Chart(chartElement, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Tokens (M)",
            data: tokenData,
            borderColor: "#cc785c",
            backgroundColor: "rgba(204, 120, 92, 0.16)",
            fill: true,
            tension: 0.38,
            pointRadius: 3,
            pointBackgroundColor: "#cc785c"
          },
          {
            label: "Cost ($K)",
            data: costData,
            borderColor: "#7e8a73",
            backgroundColor: "rgba(126, 138, 115, 0.12)",
            fill: true,
            tension: 0.38,
            pointRadius: 3,
            pointBackgroundColor: "#7e8a73"
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          intersect: false,
          mode: "index"
        },
        plugins: {
          legend: {
            labels: {
              color: "#504a43",
              boxWidth: 12,
              boxHeight: 12,
              usePointStyle: true
            }
          },
          tooltip: {
            backgroundColor: "#181715",
            titleColor: "#faf9f5",
            bodyColor: "#efe9de",
            borderColor: "rgba(239, 233, 222, 0.16)",
            borderWidth: 1
          }
        },
        scales: {
          x: {
            grid: {
              color: "rgba(109, 103, 95, 0.12)"
            },
            ticks: {
              color: "#6d675f"
            }
          },
          y: {
            beginAtZero: true,
            grid: {
              color: "rgba(109, 103, 95, 0.12)"
            },
            ticks: {
              color: "#6d675f"
            }
          }
        }
      }
    });
  } else if (chartElement) {
    drawFallbackChart(chartElement);
    window.addEventListener("resize", () => drawFallbackChart(chartElement));
  }
})();
