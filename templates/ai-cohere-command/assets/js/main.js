(function () {
  var navToggle = document.querySelector(".nav-toggle");
  var primaryNav = document.querySelector(".primary-nav");
  var menuButtons = document.querySelectorAll(".has-menu > button");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  menuButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var item = button.closest(".has-menu");
      if (!item) {
        return;
      }

      document.querySelectorAll(".has-menu.is-open").forEach(function (openItem) {
        if (openItem !== item) {
          openItem.classList.remove("is-open");
        }
      });

      item.classList.toggle("is-open");
    });
  });

  var chartCanvas = document.getElementById("volumeChart");
  if (chartCanvas && window.Chart) {
    new Chart(chartCanvas, {
      type: "line",
      data: {
        labels: ["00", "03", "06", "09", "12", "15", "18", "21"],
        datasets: [
          {
            label: "Inference volume",
            data: [3.2, 3.8, 5.4, 7.9, 8.7, 8.2, 6.9, 5.6],
            borderColor: "#003c33",
            backgroundColor: "rgba(0, 60, 51, 0.08)",
            borderWidth: 2,
            pointRadius: 0,
            tension: 0.35,
            fill: true
          },
          {
            label: "Policy reviewed",
            data: [2.8, 3.2, 4.9, 7.1, 8.1, 7.5, 6.2, 5.1],
            borderColor: "#ff7759",
            borderWidth: 2,
            pointRadius: 0,
            tension: 0.35
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            labels: {
              boxWidth: 10,
              color: "#17171c",
              font: {
                family: "Arial"
              }
            }
          }
        },
        scales: {
          x: {
            grid: {
              color: "#d9ddd9"
            },
            ticks: {
              color: "#5f6469"
            }
          },
          y: {
            grid: {
              color: "#d9ddd9"
            },
            ticks: {
              color: "#5f6469",
              callback: function (value) {
                return value + "M";
              }
            }
          }
        }
      }
    });
  }
})();
