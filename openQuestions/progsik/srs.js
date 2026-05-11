(function () {
  var KEY = "tdt4237-practice";

  function today() {
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }

  function addDays(days) {
    var d = today();
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }

  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function save(state) {
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  function grade(id, value) {
    var state = load();
    var previous = state[id] || { interval: 0, streak: 0, attempts: 0 };
    var interval = 0;
    var streak = 0;

    if (value === "red") {
      interval = 0;
      streak = 0;
    } else if (value === "yellow") {
      interval = 2;
      streak = 0;
    } else {
      streak = (previous.streak || 0) + 1;
      interval = previous.interval && previous.interval >= 6 ? Math.min(previous.interval * 2, 48) : 6;
    }

    state[id] = {
      grade: value,
      interval: interval,
      streak: streak,
      attempts: (previous.attempts || 0) + 1,
      last: addDays(0),
      due: addDays(interval)
    };
    save(state);
    return state[id];
  }

  function status(id) {
    return load()[id] || null;
  }

  function isDue(id) {
    var s = status(id);
    if (!s || !s.due) return true;
    return s.due <= addDays(0);
  }

  function dueLabel(id) {
    var s = status(id);
    if (!s) return "Ny";
    if (isDue(id)) return "Klar";
    return "Neste: " + s.due;
  }

  window.TDT4237_SRS = {
    load: load,
    save: save,
    grade: grade,
    status: status,
    isDue: isDue,
    dueLabel: dueLabel
  };
})();
