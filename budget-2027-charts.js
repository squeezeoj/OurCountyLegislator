/* Broome County 2027 Recommended Budget — source figures in dollars.
 * Funding: Summary by Fund p.8, sales tax account 1110 p.101.
 * Departmental: Appropriation Summary by Department pp.715-716.
 * Important: departmental total ($552,745,767) includes internal entries and
 * must NOT be presented as another split of the $531,559,206 budget.
 */
(() => {
  "use strict";
  const funding = [
    {label: "Sales and use tax", amount: 127882841, color: "#244a77"},
    {label: "Other estimated revenue", amount: 301753573, color: "#7294b0"},
    {label: "Property tax support", amount: 76519572, color: "#ad3046"},
    {label: "Appropriated fund balance", amount: 25403220, color: "#c3a46e"}
  ];
  // All 40 departmental rows included exactly once; see chart legend and README.
  const spending = [
    {label: "Health & human services", amount: 208990593, color: "#244a77"},
    {label: "Internal services & other", amount: 133012254, color: "#a7afb9"},
    {label: "Public safety & justice", amount: 97676090, color: "#ad3046"},
    {label: "Public works & infrastructure", amount: 41382386, color: "#528c86"},
    {label: "General government", amount: 35462268, color: "#798caf"},
    {label: "Transportation & aviation", amount: 21871955, color: "#d19b62"},
    {label: "Community & recreation", amount: 14350221, color: "#a383ab"}
  ];
  const formatMillions = value => "$" + (value / 1000000).toFixed(1) + "M";
  const formatPercent = (value, total) => (100 * value / total).toFixed(1) + "%";
  const budgetChart = (id, items, centerTotal) => {
    const canvas = document.getElementById(id);
    if (!canvas || typeof Chart === "undefined") return; // The data legend remains visible offline.
    const total = items.reduce((sum,item) => sum + item.amount, 0);
    const centerLabelPlugin = {
      id: "centerTotal_" + id,
      afterDraw(chart) {
        const arc = chart.getDatasetMeta(0).data[0];
        if (!arc) return;
        const {ctx} = chart;
        ctx.save();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#17345d";
        ctx.font = "bold 23px Georgia, serif";
        ctx.fillText(centerTotal, arc.x, arc.y - 7);
        ctx.fillStyle = "#5f7287";
        ctx.font = "11px Arial, sans-serif";
        ctx.fillText("2027 budget", arc.x, arc.y + 19);
        ctx.restore();
      }
    };
    new Chart(canvas, {
      type: "doughnut",
      data: {labels: items.map(d => d.label), datasets: [{data: items.map(d => d.amount), backgroundColor: items.map(d => d.color), borderColor: "#ffffff", borderWidth: 3, hoverOffset: 5}]},
      options: {
        responsive: true, maintainAspectRatio: false, cutout: "70%",
        animation: {duration: 400},
        plugins: {legend: {display: false}, tooltip: {callbacks: {label: c => `${c.label}: ${formatMillions(c.parsed)} (${formatPercent(c.parsed, total)})`}}}
      },
      plugins: [centerLabelPlugin]
    });
  };
  budgetChart("budgetRevenueChart", funding, "$531.6M");
  budgetChart("budgetSpendingChart", spending, "$552.7M");
})();
