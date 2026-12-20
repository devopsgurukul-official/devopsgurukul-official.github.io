// Copy protection. This deters casual copying only: anything a browser
// displays can still be captured by a determined person.
// Set to false while editing the site locally.
const PROTECT = true;

(() => {
  if (!PROTECT) return;

  // Elements marked .allow-copy (the WhatsApp number) stay selectable
  const block = (e) => {
    const el = e.target.nodeType === 3 ? e.target.parentElement : e.target;
    if (el && el.closest && el.closest(".allow-copy")) return;
    e.preventDefault();
  };
  ["contextmenu", "selectstart", "copy", "cut", "dragstart"].forEach((type) =>
    document.addEventListener(type, block)
  );

  // Save, view-source, print, select-all, copy and developer-tools shortcuts
  document.addEventListener(
    "keydown",
    (e) => {
      const mod = e.ctrlKey || e.metaKey;
      const code = e.code;
      const blocked =
        e.key === "F12" ||
        (mod && ["KeyS", "KeyU", "KeyP", "KeyA", "KeyC", "KeyX"].includes(code)) ||
        (mod && (e.shiftKey || e.altKey) && ["KeyI", "KeyJ", "KeyC", "KeyU"].includes(code));
      const sel = window.getSelection();
      const node = sel && sel.anchorNode;
      const selEl = node && (node.nodeType === 3 ? node.parentElement : node);
      const copyingAllowed = code === "KeyC" && selEl && selEl.closest && selEl.closest(".allow-copy");
      if (blocked && !copyingAllowed) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true
  );

  // Developer tools detection: a `debugger` statement is a no-op for normal
  // visitors, but pauses when dev tools are open, so a long pause means "open".
  const html = document.documentElement;
  setInterval(() => {
    const start = performance.now();
    // eslint-disable-next-line no-debugger
    debugger;
    html.classList.toggle("dt-open", performance.now() - start > 100);
  }, 1000);
})();
