(function () {
  const FETCH_INTERVAL = 5000;
  const RUNNING = ["IN_PROGRESS", "PAUSED_PENDING_INPUT"];

  function formatDuration(ms) {
    const seconds = Math.round(ms / 1000);
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours) {
      return `${hours}h ${minutes}m`;
    }
    return minutes ? `${minutes}m ${seconds % 60}s` : `${seconds}s`;
  }

  function setUp(container, url) {
    let runs = new Map();
    let lastFetch = 0;
    let timer = null;

    const rows = () => [...container.querySelectorAll("tr.job[data-runid]")];

    function render() {
      rows().forEach((row) => {
        const names = [...row.closest("table").querySelectorAll("tr.header th:not(.stage-start)")];
        row.querySelectorAll("td.stage-cell").forEach((cell, i) => {
          const name = names[i]?.textContent.trim() ?? "";
          const wrapper = cell.querySelector(".stage-wrapper");
          if (wrapper) {
            wrapper.dataset.stage = name;
          }
          cell.title = name;
        });
        const run = runs.get(row.dataset.runid);
        if (run) {
          row.dataset.total = formatDuration(run.durationMillis);
        }
      });
    }

    async function load() {
      timer = null;
      lastFetch = Date.now();
      try {
        const response = await fetch(url);
        if (response.ok) {
          runs = new Map((await response.json()).map((run) => [String(run.id), run]));
          render();
        }
      } catch (e) {
        console.warn("Total run times are unavailable", e);
      }
    }

    function update() {
      render();
      const stale = rows().some((row) => {
        const run = runs.get(row.dataset.runid);
        return !run || RUNNING.includes(run.status);
      });
      if (stale && timer === null) {
        timer = setTimeout(load, Math.max(0, lastFetch + FETCH_INTERVAL - Date.now()));
      }
    }

    container.classList.add("stage-flow");
    new MutationObserver(update).observe(container, { childList: true, subtree: true });
    update();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".cbwf-stage-view").forEach((container) => {
      const objectUrl = container.querySelector("[objecturl]")?.getAttribute("objecturl");
      if (objectUrl) {
        setUp(container, `${objectUrl.replace(/\/?$/, "/")}wfapi/runs`);
      }
    });
  });
})();
