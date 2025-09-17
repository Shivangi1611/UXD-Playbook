// postcss.config.js
module.exports = {
  plugins: [
    require("@tailwindcss/postcss"), // Use the separate plugin
    require("autoprefixer"),
  ],
};
