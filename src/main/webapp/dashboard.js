(function () {
  const STATES = [
    ["failed", "Failed", (color) => color.startsWith("red")],
    ["unstable", "Unstable", (color) => color.startsWith("yellow")],
    ["running", "Running", (color) => color.endsWith("_anime")],
    ["passed", "Passed", (color) => color.startsWith("blue")],
  ];
  const MAX_LINKS = 3;
  const JOB_FIELDS = "name,displayName,url,color";
  const JOBS_TREE = `jobs[${JOB_FIELDS},jobs[${JOB_FIELDS},jobs[${JOB_FIELDS}]]]`;

  function element(tag, className, ...children) {
    const node = document.createElement(tag);
    node.className = className;
    node.append(...children);
    return node;
  }

  const leaves = (item) => (item.jobs ? item.jobs.flatMap(leaves) : [item]);
  const statesOf = (color) => STATES.filter(([, , matches]) => matches(color)).map(([id]) => id);

  function setUp(table) {
    const rows = [...table.querySelectorAll(":scope > tbody > tr[id^='job_']")];
    if (!rows.length) {
      return;
    }

    const entries = new Map(
      rows.map((row) => {
        const name = row.id.slice("job_".length);
        const label = row.querySelector("a.jenkins-table__link")?.textContent ?? "";
        const color = row.className.match(/job-status-(\S+)/)?.[1] ?? "";
        return [name, { row, text: `${name} ${label}`.toLowerCase(), states: new Set(statesOf(color)) }];
      }),
    );
    let active = "all";

    const search = element("input", "jenkins-input job-filter__search");
    search.type = "search";
    search.placeholder = "Filter jobs by name";
    search.setAttribute("aria-label", search.placeholder);
    const chips = element("div", "job-filter__chips");
    const empty = element("p", "job-filter__empty");
    empty.setAttribute("role", "status");

    function apply() {
      const text = search.value.trim().toLowerCase();
      let shown = 0;
      entries.forEach((entry) => {
        entry.row.hidden = !((active === "all" || entry.states.has(active)) && entry.text.includes(text));
        shown += entry.row.hidden ? 0 : 1;
      });
      empty.textContent = shown ? "" : "No jobs match this filter.";
    }

    function renderChips() {
      const all = [...entries.values()];
      const options = [["all", "All", all.length]].concat(
        STATES.map(([id, label]) => [id, label, all.filter((entry) => entry.states.has(id)).length]),
      );
      chips.replaceChildren(
        ...options
          .filter(([, , count]) => count)
          .map(([id, label, count]) => {
            const chip = element(
              "button",
              `job-filter__chip job-filter__chip--${id}`,
              label,
              element("span", "", String(count)),
            );
            chip.type = "button";
            chip.setAttribute("aria-pressed", String(id === active));
            chip.addEventListener("click", () => {
              active = id;
              [...chips.children].forEach((other) => other.setAttribute("aria-pressed", String(other === chip)));
              apply();
            });
            return chip;
          }),
      );
    }

    function summarize(entry, folder) {
      const jobs = leaves(folder);
      const summary = element("div", "folder-summary");
      STATES.forEach(([id, label, matches]) => {
        const matching = jobs.filter((job) => matches(job.color ?? ""));
        if (!matching.length) {
          return;
        }
        entry.states.add(id);
        const part = element("span", `folder-summary__state folder-summary__state--${id}`);
        part.append(`${matching.length} ${label.toLowerCase()}`);
        summary.append(part);
        if (id !== "passed") {
          matching.slice(0, MAX_LINKS).forEach((job) => {
            const link = element("a", "folder-summary__job", job.displayName || job.name);
            // Stay on the current host even if the configured Jenkins URL differs.
            link.href = new URL(job.url).pathname;
            summary.append(link);
          });
          if (matching.length > MAX_LINKS) {
            summary.append(element("span", "", `+${matching.length - MAX_LINKS} more`));
          }
        }
      });
      if (!summary.childElementCount) {
        summary.append(jobs.length ? `${jobs.length} not built yet` : "Empty folder");
      }

      const nameCell = entry.row.querySelector("a.jenkins-table__link")?.closest("td");
      if (!nameCell) {
        return;
      }
      entry.text += ` ${jobs.map((job) => `${job.name} ${job.displayName ?? ""}`).join(" ")}`.toLowerCase();
      entry.row.classList.toggle("folder-row--failed", entry.states.has("failed"));
      // Folders have no builds, so their build columns only say "N/A": show the summary across them.
      // The spare cells stay in the row, hidden, because column sorting looks cells up by index.
      const [first, ...spare] = [...entry.row.cells]
        .slice(nameCell.cellIndex + 1)
        .filter((cell) => !cell.childElementCount && cell.textContent.trim());
      if (!first) {
        nameCell.append(summary);
        return;
      }
      first.replaceChildren(summary);
      first.colSpan = spare.length + 1;
      spare.forEach((cell) => {
        cell.hidden = true;
      });
    }

    async function loadFolders() {
      try {
        const response = await fetch(new URL(`api/json?tree=${JOBS_TREE}`, location.origin + location.pathname));
        if (!response.ok) {
          return;
        }
        (await response.json()).jobs?.forEach((item) => {
          const entry = entries.get(item.name);
          if (entry && item.jobs) {
            summarize(entry, item);
          }
        });
        renderChips();
        apply();
      } catch (e) {
        console.warn("Folder summaries are unavailable", e);
      }
    }

    search.addEventListener("input", apply);
    renderChips();
    table.parentElement.before(element("div", "job-filter", chips, search));
    table.parentElement.after(empty);
    // Rows without a status of their own are folders.
    if (rows.some((row) => /job-status-(\s|$)/.test(row.className))) {
      loadFolders();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const table = document.querySelector("#main-panel .dashboard table#projectstatus");
    if (table) {
      setUp(table);
    }
  });
})();
