module.exports = {
  content: ["_site/**/*.html", "_site/**/*.js"],
  css: ["_site/assets/css/*.css"],
  output: "_site/assets/css/",
  skippedContentGlobs: ["_site/assets/**/*.html"],
  safelist: {
    standard: [
      "is-open",
      "is-active",
      "is-copied",
      "is-hidden",
      "is-visible",
      "active",
      "open",
      "dark",
      "light",
    ],
    deep: [/^ed-/, /^lightbox/, /^modal/, /^wechat/, /^mobile-nav/],
    greedy: [/data-theme/],
  },
};
