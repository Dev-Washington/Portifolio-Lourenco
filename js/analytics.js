(() => {
  "use strict";

  // Keep local development and preview deployments out of production metrics.
  if (window.location.hostname !== "portifolio-lourenco.vercel.app") return;
  if (document.querySelector("script[data-portfolio-analytics]")) return;

  // Vercel's HTML integration: the service records page views and referrers.
  // Web Analytics must also be enabled in the project's Vercel dashboard.
  window.va = window.va || function () {
    (window.vaq = window.vaq || []).push(arguments);
  };

  const script = document.createElement("script");
  script.src = "/_vercel/insights/script.js";
  script.defer = true;
  script.dataset.portfolioAnalytics = "true";
  document.head.appendChild(script);
})();
