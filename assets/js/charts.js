(function (P) {
  var chart = null;

  function getVar(name) {
    return window.getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function build() {
    var canvas = document.getElementById("learning-chart");
    if (!canvas || !window.Chart) {
      return;
    }

    if (chart) {
      chart.destroy();
      chart = null;
    }

    var context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    var primary = getVar("--primary") || "#4169e1";
    var primaryRgb = getVar("--primary-rgb") || "65, 105, 225";
    var accent = getVar("--accent") || "#ffc72c";
    var textMuted = getVar("--text-muted") || "#475569";
    var border = getVar("--border") || "rgba(65, 105, 225, 0.16)";
    var fill = context.createLinearGradient(0, 0, 0, 260);

    fill.addColorStop(0, "rgba(" + primaryRgb + ", 0.35)");
    fill.addColorStop(1, "rgba(" + primaryRgb + ", 0.02)");

    chart = new window.Chart(context, {
      type: "line",
      data: {
        labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6"],
        datasets: [{
          label: "Sample focus hours",
          data: [4, 6, 5, 8, 7, 9],
          borderColor: primary,
          backgroundColor: fill,
          fill: true,
          tension: 0.4,
          borderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointBackgroundColor: accent,
          pointBorderColor: primary,
          pointBorderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
          duration: 800
        },
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          x: {
            grid: {
              display: false
            },
            border: {
              display: false
            },
            ticks: {
              color: textMuted,
              font: {
                family: "Manrope",
                size: 11
              }
            }
          },
          y: {
            beginAtZero: true,
            suggestedMax: 10,
            grid: {
              color: border
            },
            border: {
              display: false
            },
            ticks: {
              color: textMuted,
              stepSize: 2,
              font: {
                family: "Manrope",
                size: 11
              }
            }
          }
        }
      }
    });
  }

  function init() {
    var canvas = document.getElementById("learning-chart");
    if (!canvas) {
      return;
    }

    if (window.Chart) {
      build();
    }

    document.addEventListener("themechange", function () {
      if (chart) {
        build();
      }
    });
  }

  P.charts = {
    init: init
  };
})(window.Portfolio);
