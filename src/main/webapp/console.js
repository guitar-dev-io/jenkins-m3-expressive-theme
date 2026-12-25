(function () {
  if (!window.CSS?.highlights) {
    return;
  }

  const CONSOLE = "pre#out, pre.console-output";
  // First match wins.
  const RULES = [
    ["m3-command", /^\+ /],
    ["m3-trace", /^\s+at .+\(.*\)\s*$/],
    [
      "m3-error",
      /(^|[^\w.])(?<!\b0 )(ERROR|FATAL|SEVERE|FAILED|FAILURE)(?=\W|$)|\b\w+(Exception|Error)(?=:|\s*$)|^\s*(error|fatal)(:|\[)/,
    ],
    ["m3-warning", /(^|\W)(WARN|WARNING|UNSTABLE)(?=\W|$)|^\s*warning:/],
    ["m3-success", /\bBUILD SUCCESS(FUL)?\b|^Finished: SUCCESS/],
  ];

  const highlights = {};
  for (const [name] of RULES) {
    highlights[name] = new Highlight();
    CSS.highlights.set(name, highlights[name]);
  }

  const scanned = new WeakSet();

  function scanText(node) {
    if (scanned.has(node) || node.parentElement?.closest(".pipeline-new-node")) {
      return;
    }
    scanned.add(node);
    const text = node.data;
    let start = 0;
    while (start < text.length) {
      let end = text.indexOf("\n", start);
      if (end === -1) {
        end = text.length;
      }
      const line = text.slice(start, end);
      const rule = RULES.find(([, pattern]) => pattern.test(line));
      if (rule) {
        const range = new StaticRange({
          startContainer: node,
          startOffset: start,
          endContainer: node,
          endOffset: end,
        });
        highlights[rule[0]].add(range);
      }
      start = end + 1;
    }
  }

  function scan(root) {
    if (root.nodeType === Node.TEXT_NODE) {
      scanText(root);
      return;
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      scanText(walker.currentNode);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(CONSOLE).forEach((output) => {
      scan(output);
      new MutationObserver((mutations) => {
        mutations.forEach((mutation) => mutation.addedNodes.forEach(scan));
      }).observe(output, { childList: true, subtree: true });
    });
  });
})();
