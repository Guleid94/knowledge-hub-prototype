(function (global) {
  "use strict";

  const escape = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

  // Resolve the live app tree at call time, including newly added empty nodes.
  function path(nodeId) {
    if (typeof hierarchy === "undefined" || !nodeId || nodeId === hierarchy.id) return [];
    const pending = [{ node: hierarchy, ancestors: [] }];
    while (pending.length) {
      const { node, ancestors } = pending.pop();
      const current = node === hierarchy ? [] : ancestors.concat({ id: node.id, name: node.name });
      if (node.id === nodeId) return current;
      for (const child of node.children || []) pending.push({ node: child, ancestors: current });
    }
    return [];
  }

  function render(selectedPath, options = {}) {
    if (typeof hierarchy === "undefined") return "";
    const selected = path((selectedPath || []).slice(-1)[0]?.id);
    const rows = [];
    let folder = hierarchy;
    let depth = 0;
    while ((folder.children || []).length) {
      const children = folder.children;
      const chosen = children.find((child) => child.id === selected[depth]?.id);
      const label = depth === 0 ? "Top-level location" : "Location under " + folder.name;
      rows.push(`<label>${escape(label)}<select data-location-depth="${depth}" data-location-parent="${escape(folder.id)}"${options.legacyUpdate ? ` data-wf-hsel="${depth}"` : ""}><option value="">${depth === 0 ? "Choose a location" : "Keep this location (or choose a child)"}</option>${children.map((child) => `<option value="${escape(child.id)}"${child === chosen ? " selected" : ""}>${escape(child.name)}${child.level ? " - " + escape(child.level) : ""} (${(child.children || []).length} child locations)</option>`).join("")}</select></label>`);
      if (!chosen) break;
      folder = chosen;
      depth += 1;
    }
    return `<div class="location-selector" data-location-selector><div class="wf-path-line"><span class="eyebrow">Current path:</span> <span class="wf-path">${escape(selected.map((node) => node.name).join(" / ") || "Choose a location")}</span></div><div class="wf-hpick-row">${rows.join("")}</div>${selected.length && !(folder.children || []).length ? '<p class="wf-hint">No child locations. This location can receive a card.</p>' : ""}</div>`;
  }

  function bind(host, onChange) {
    host.querySelectorAll("[data-location-depth]").forEach((select) => {
      select.onchange = () => {
        const selected = path(select.value || select.dataset.locationParent);
        // Reject stale or unrelated IDs rather than silently moving a draft.
        if (select.value && (selected.length !== Number(select.dataset.locationDepth) + 1 ||
          (selected.length > 1 && selected[selected.length - 2].id !== select.dataset.locationParent))) return;
        onChange(selected, selected.slice(-1)[0]?.id || "root");
      };
    });
  }

  global.LocationSelector = { render, path, bind };
})(globalThis);
