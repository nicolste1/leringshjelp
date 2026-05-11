(function () {
  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch];
    });
  }

  function list(items, tag) {
    return "<" + tag + ">" + items.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") + "</" + tag + ">";
  }

  function article(q) {
    return '<article class="open-q" data-q="' + esc(q.id) + '" data-chapter="' + esc(q.chapter) + '" data-source="' + esc(q.source) + '" data-difficulty="' + esc(q.difficulty) + '" data-task="' + esc(q.task) + '" data-concepts="' + esc(q.concepts.join(",")) + '">' +
      '<header class="q-meta">' +
      '<span class="tag tag-source">' + esc(q.source) + '</span>' +
      '<span class="tag tag-diff">' + esc(q.difficulty) + '</span>' +
      '<span class="tag tag-task">' + esc(q.task) + '</span>' +
      '<span class="tag tag-due" data-due>' + esc(window.TDT4237_SRS.dueLabel(q.id)) + '</span>' +
      '</header>' +
      '<div class="q-text">' + esc(q.prompt) + '</div>' +
      '<textarea class="q-answer" rows="6" placeholder="Skriv et forsøk først. Det gjør fasiten mer lærerik."></textarea>' +
      '<div class="q-levels">' +
      '<button class="lvl-btn" data-lvl="hint">Hint</button>' +
      '<button class="lvl-btn" data-lvl="outline">Skisse</button>' +
      '<button class="lvl-btn" data-lvl="full">Full løsning</button>' +
      '</div>' +
      '<div class="q-warning" hidden>Skriv gjerne et forsøk først. Du kan åpne full løsning likevel, men læringseffekten blir bedre etter egen generering.</div>' +
      '<div class="q-solution" data-lvl="hint" hidden>' + esc(q.hint) + '</div>' +
      '<div class="q-solution" data-lvl="outline" hidden>' + list(q.outline, "ul") + '</div>' +
      '<div class="q-solution" data-lvl="full" hidden>' + list(q.full, "ol") + '</div>' +
      '<footer class="q-grade">' +
      '<span class="grade-label">Hvordan gikk det?</span>' +
      '<button class="grade-btn grade-red" data-grade="red">Klarte ikke</button>' +
      '<button class="grade-btn grade-yellow" data-grade="yellow">Usikker</button>' +
      '<button class="grade-btn grade-green" data-grade="green">Kunne</button>' +
      '</footer>' +
      '</article>';
  }

  function currentQuestions() {
    var root = document.querySelector("[data-practice-root]");
    if (!root) return [];
    var chapter = root.getAttribute("data-chapter-filter");
    var mode = root.getAttribute("data-mode");
    var qs = (window.TDT4237_QUESTIONS || []).slice();

    if (chapter && chapter !== "all") {
      qs = qs.filter(function (q) { return q.chapter === chapter; });
    }
    if (mode === "due") {
      qs = qs.filter(function (q) { return window.TDT4237_SRS.isDue(q.id); });
    }
    if (mode === "mixed") {
      qs = interleave(qs.filter(function (q) { return window.TDT4237_SRS.isDue(q.id); }));
    }
    return qs;
  }

  function interleave(qs) {
    var out = [];
    var remaining = qs.slice();
    var last = "";
    while (remaining.length) {
      var idx = remaining.findIndex(function (q) { return q.chapter !== last; });
      if (idx < 0) idx = 0;
      var next = remaining.splice(idx, 1)[0];
      out.push(next);
      last = next.chapter;
    }
    return out;
  }

  function render() {
    var root = document.querySelector("[data-practice-root]");
    if (!root || !window.TDT4237_QUESTIONS || !window.TDT4237_SRS) return;
    var qs = currentQuestions();
    var limit = parseInt(root.getAttribute("data-limit") || "", 10);
    if (limit > 0) qs = qs.slice(0, limit);
    root.innerHTML = qs.length ? qs.map(article).join("") : '<div class="empty-state">Ingen spørsmål er klare akkurat nå. Velg alle spørsmål eller marker noen som røde/gule.</div>';
    bind(root);
    updateSummary(qs);
  }

  function updateSummary(qs) {
    var el = document.querySelector("[data-practice-count]");
    if (el) el.textContent = String(qs.length);
  }

  function bind(root) {
    root.querySelectorAll(".lvl-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var q = btn.closest(".open-q");
        var lvl = btn.getAttribute("data-lvl");
        var textarea = q.querySelector(".q-answer");
        var warning = q.querySelector(".q-warning");
        if (lvl === "full" && textarea && !textarea.value.trim() && warning) {
          warning.hidden = false;
        }
        q.querySelectorAll('.q-solution[data-lvl="' + lvl + '"]').forEach(function (solution) {
          solution.hidden = !solution.hidden;
        });
      });
    });

    root.querySelectorAll(".grade-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var q = btn.closest(".open-q");
        var id = q.getAttribute("data-q");
        var result = window.TDT4237_SRS.grade(id, btn.getAttribute("data-grade"));
        q.querySelector("[data-due]").textContent = "Neste: " + result.due;
        q.querySelectorAll(".grade-btn").forEach(function (b) { b.classList.remove("selected"); });
        btn.classList.add("selected");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", render);
  window.TDT4237_RENDER_PRACTICE = render;
})();
