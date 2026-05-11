(function () {
  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  ready(function () {
    var timer = document.querySelector("[data-session-timer]");
    if (!timer) return;

    var minutesInput = document.querySelector("[data-session-minutes]");
    var start = document.querySelector("[data-session-start]");
    var stop = document.querySelector("[data-session-stop]");
    var interval = null;
    var endTime = 0;

    function format(ms) {
      var total = Math.max(0, Math.ceil(ms / 1000));
      var min = Math.floor(total / 60);
      var sec = total % 60;
      return String(min).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
    }

    function tick() {
      var left = endTime - Date.now();
      timer.textContent = format(left);
      if (left <= 0) {
        clearInterval(interval);
        interval = null;
        timer.textContent = "Ferdig";
      }
    }

    start.addEventListener("click", function () {
      var minutes = parseInt(minutesInput.value || "25", 10);
      endTime = Date.now() + minutes * 60 * 1000;
      clearInterval(interval);
      interval = setInterval(tick, 500);
      tick();
    });

    stop.addEventListener("click", function () {
      clearInterval(interval);
      interval = null;
      timer.textContent = "Pause";
    });
  });
})();
