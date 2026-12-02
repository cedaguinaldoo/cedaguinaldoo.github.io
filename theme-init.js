/* Runs before first paint so the saved theme applies without a flash. */
(function () {
  "use strict";
  try {
    if (localStorage.getItem("theme") === "light") {
      document.documentElement.classList.remove("dark");
    }
  } catch (e) {
    /* storage unavailable: keep the default dark theme */
  }
})();
